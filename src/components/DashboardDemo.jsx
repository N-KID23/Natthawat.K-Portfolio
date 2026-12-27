import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ComposedChart,
  Line,
  ReferenceLine,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Droplets,
  Thermometer,
  Layers,
  Database,
  ExternalLink,
} from 'lucide-react';
import {
  ENV_SPECS,
  ngCaseMeta,
  sampleDailyProduction,
  sampleEnvZones,
  sampleMachines,
} from '../data/portfolio';
import ProductionLine3D from './ProductionLine3D';
import NgCaseModal from './NgCaseModal';
import CountUp from './CountUp';

const LINES = ['A', 'B', 'C'];

function sumCases(cases) {
  return Object.values(cases).reduce((acc, v) => acc + v, 0);
}

function getLineMetrics(dayEntry, lineFilter) {
  if (lineFilter !== 'ALL') {
    const d = dayEntry.lines[lineFilter];
    const ng = sumCases(d.cases);
    const yieldPct = ((d.output - ng) / d.output) * 100;
    return {
      output: d.output,
      ng,
      good: d.output - ng,
      yield: Number(yieldPct.toFixed(2)),
      oee: d.oee,
      downtime: d.downtime,
      cases: { ...d.cases },
    };
  }

  let output = 0;
  let ng = 0;
  let oeeSum = 0;
  let downtime = 0;
  const cases = { scratch: 0, dimension: 0, burr: 0, dent: 0, missing: 0 };

  LINES.forEach((ln) => {
    const d = dayEntry.lines[ln];
    output += d.output;
    ng += sumCases(d.cases);
    oeeSum += d.oee;
    downtime += d.downtime;
    Object.keys(cases).forEach((k) => {
      cases[k] += d.cases[k] || 0;
    });
  });

  const yieldPct = ((output - ng) / output) * 100;
  return {
    output,
    ng,
    good: output - ng,
    yield: Number(yieldPct.toFixed(2)),
    oee: Number((oeeSum / LINES.length).toFixed(1)),
    downtime,
    cases,
  };
}

export default function DashboardDemo({ text, lang }) {
  const [tab, setTab] = useState('outputNg');
  const [lineFilter, setLineFilter] = useState('ALL');
  const [selectedDay, setSelectedDay] = useState('Wed');
  const [modalDayData, setModalDayData] = useState(null);
  const [envZone, setEnvZone] = useState('point2');

  const chartData = useMemo(() => {
    return sampleDailyProduction.map((dayEntry) => {
      const m = getLineMetrics(dayEntry, lineFilter);
      const lineA = getLineMetrics(dayEntry, 'A');
      const lineB = getLineMetrics(dayEntry, 'B');
      const lineC = getLineMetrics(dayEntry, 'C');
      return {
        day: dayEntry.day,
        ...m,
        lineA,
        lineB,
        lineC,
      };
    });
  }, [lineFilter]);

  const totals = useMemo(() => {
    const output = chartData.reduce((s, d) => s + d.output, 0);
    const ng = chartData.reduce((s, d) => s + d.ng, 0);
    const downtime = chartData.reduce((s, d) => s + d.downtime, 0);
    const avgOee = chartData.reduce((s, d) => s + d.oee, 0) / chartData.length;
    const avgYield = ((output - ng) / output) * 100;
    return {
      output,
      ng,
      downtime,
      avgOee: avgOee.toFixed(1),
      avgYield: avgYield.toFixed(2),
    };
  }, [chartData]);

  const selectedDayData = useMemo(() => {
    if (selectedDay === 'ALL') {
      const cases = { scratch: 0, dimension: 0, burr: 0, dent: 0, missing: 0 };
      let output = 0;
      let ng = 0;
      chartData.forEach((d) => {
        output += d.output;
        ng += d.ng;
        Object.keys(cases).forEach((k) => {
          cases[k] += d.cases[k] || 0;
        });
      });
      return {
        label: lang === 'th' ? 'รวม 7 วัน' : '7-Day Total',
        output,
        ng,
        yield: (((output - ng) / output) * 100).toFixed(2),
        cases,
      };
    }
    const found = chartData.find((d) => d.day === selectedDay) || chartData[0];
    return {
      label: found.day,
      output: found.output,
      ng: found.ng,
      yield: found.yield.toFixed(2),
      cases: found.cases,
    };
  }, [selectedDay, chartData, lang]);

  const activeEnv = sampleEnvZones[envZone];
  const latestEnv = activeEnv.series[activeEnv.series.length - 1];
  const peakTemp = Math.max(...activeEnv.series.map((p) => p.temp));
  const peakHum = Math.max(...activeEnv.series.map((p) => p.humidity));

  const sortedNgCases = useMemo(() => {
    return ngCaseMeta
      .map((meta) => ({
        ...meta,
        count: selectedDayData.cases[meta.key] || 0,
      }))
      .sort((a, b) => b.count - a.count);
  }, [selectedDayData]);

  return (
    <section id="demo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      {/* Dashboard #1: Production % Yield, OEE & Downtime */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
            {text.demo.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {text.demo.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            {text.demo.subtitle}
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-xs font-medium text-amber-800">
          <AlertTriangle className="h-3.5 w-3.5" />
          {text.demo.sampleBadge}
        </span>
      </div>

      {/* KPI Row */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-slate-500">
            Average Yield ({lineFilter === 'ALL' ? 'All' : `Line ${lineFilter}`})
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            <CountUp value={Number(totals.avgYield)} decimals={2} suffix="%" />
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Output {totals.output.toLocaleString()} • NG {totals.ng.toLocaleString()}{' '}
            {lang === 'th' ? 'ตัว' : 'pcs'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-slate-500">
            Average OEE
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            <CountUp value={Number(totals.avgOee)} decimals={1} suffix="%" />
          </p>
          <p className="mt-1 text-xs text-slate-500">Availability × Perf × Quality</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-slate-500">
            Total Downtime
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            <CountUp value={totals.downtime} suffix=" min" />
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {lang === 'th' ? 'รอบ 7 วัน (ข้อมูลจำลอง)' : '7-day sample window'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-slate-500">
            Mockup Demo DB
          </p>
          <p className="mt-2 flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900">
            <Database className="h-5 w-5 text-sky-600" />
            SQLite
          </p>
          <p className="mt-1 text-xs text-slate-500">WAL Mode (Mockup Only)</p>
        </div>
      </div>

      {/* Main Production Chart Panel */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-600">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span>production.sqlite / line-telemetry</span>
            </div>

            {/* Line Filter */}
            <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-mono">
              <span className="px-1.5 text-slate-400">
                <Layers className="h-3.5 w-3.5" />
              </span>
              {['ALL', 'A', 'B', 'C'].map((ln) => (
                <button
                  key={ln}
                  type="button"
                  onClick={() => setLineFilter(ln)}
                  className={`rounded-md px-2 py-1 font-semibold transition ${
                    lineFilter === ln
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {ln === 'ALL' ? (lang === 'th' ? 'รวม' : 'All') : `Line ${ln}`}
                </button>
              ))}
            </div>
          </div>

          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
            {[
              { id: 'outputNg', label: text.demo.tabs.outputNg },
              { id: 'oee', label: text.demo.tabs.oee },
              { id: 'downtime', label: text.demo.tabs.downtime },
              { id: 'lines', label: text.demo.tabs.lines },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-md px-3 py-1.5 transition ${
                  tab === item.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {tab === 'outputNg' && (
            <div className="space-y-6">
              {/* Bar Chart comparing Output vs NG per Day */}
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={chartData}
                    margin={{ top: 10, right: 16, left: -12, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} />
                    <YAxis
                      yAxisId="left"
                      tick={{ fontSize: 12, fill: '#64748b' }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      domain={[92, 100]}
                      unit="%"
                      tick={{ fontSize: 12, fill: '#0284c7' }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '10px',
                        borderColor: '#e2e8f0',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar
                      yAxisId="left"
                      dataKey="output"
                      name="Output (pcs)"
                      fill="#cbd5e1"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      yAxisId="left"
                      dataKey="ng"
                      name="NG (pcs)"
                      fill="#ef4444"
                      radius={[4, 4, 0, 0]}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="yield"
                      name="% Yield"
                      stroke="#0284c7"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: '#0284c7' }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              {/* Output / NG = % Yield Table split by Line A, B, C */}
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600">
                    {lang === 'th'
                      ? 'ยอด Output / NG = % Yield รายวัน แยก Line A, B, C (กดที่แถวเพื่อเปิด Modal NG Case)'
                      : 'Daily Output / NG = % Yield by Line A, B, C (Click row to open NG Case Modal)'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDay('ALL');
                      const cases = { scratch: 0, dimension: 0, burr: 0, dent: 0, missing: 0 };
                      let output = 0;
                      let ng = 0;
                      chartData.forEach((d) => {
                        output += d.output;
                        ng += d.ng;
                        Object.keys(cases).forEach((k) => {
                          cases[k] += d.cases[k] || 0;
                        });
                      });
                      setModalDayData({
                        label: lang === 'th' ? 'สรุปรวม 7 วัน' : '7-Day Total',
                        output,
                        ng,
                        yield: (((output - ng) / output) * 100).toFixed(2),
                        cases,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-medium text-white transition hover:bg-slate-800"
                  >
                    <ExternalLink className="h-3 w-3" />
                    {lang === 'th' ? 'เปิด Modal รวม 7 วัน' : 'Open 7-Day Modal'}
                  </button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-[680px] text-left text-xs">
                    <thead className="bg-slate-50 font-mono text-[11px] uppercase text-slate-500">
                      <tr className="border-b border-slate-200">
                        <th className="px-3 py-2.5">Day</th>
                        <th className="px-3 py-2.5">Line A (Out / NG = %)</th>
                        <th className="px-3 py-2.5">Line B (Out / NG = %)</th>
                        <th className="px-3 py-2.5">Line C (Out / NG = %)</th>
                        <th className="px-3 py-2.5 text-right">
                          {lineFilter === 'ALL' ? 'Total % Yield' : `Line ${lineFilter} % Yield`}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {chartData.map((d) => {
                        const isSelected = selectedDay === d.day;
                        return (
                          <tr
                            key={d.day}
                            onClick={() => {
                              setSelectedDay(d.day);
                              setModalDayData({
                                label: d.day,
                                output: d.output,
                                ng: d.ng,
                                yield: d.yield.toFixed(2),
                                cases: d.cases,
                              });
                            }}
                            className={`cursor-pointer transition ${
                              isSelected ? 'bg-sky-50/80' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="px-3 py-2.5 font-mono font-bold text-slate-900">
                              {d.day}
                              {isSelected && (
                                <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-sky-600" />
                              )}
                            </td>
                            {['lineA', 'lineB', 'lineC'].map((lk) => {
                              const ld = d[lk];
                              const isLow = ld.yield < 96;
                              return (
                                <td key={lk} className="px-3 py-2.5 font-mono text-slate-700">
                                  <span>{ld.output.toLocaleString()}</span>
                                  <span className="mx-1 text-slate-300">/</span>
                                  <span className="font-semibold text-rose-600">{ld.ng}</span>
                                  <span className="mx-1 text-slate-400">=</span>
                                  <span
                                    className={`font-bold ${
                                      isLow ? 'text-rose-700' : 'text-emerald-700'
                                    }`}
                                  >
                                    {ld.yield.toFixed(2)}%
                                  </span>
                                </td>
                              );
                            })}
                            <td className="px-3 py-2.5 text-right font-mono font-bold text-slate-900">
                              {d.output.toLocaleString()} /{' '}
                              <span className="text-rose-600">{d.ng}</span> ={' '}
                              <span
                                className={d.yield < 96 ? 'text-rose-700' : 'text-emerald-700'}
                              >
                                {d.yield.toFixed(2)}%
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* NG Case Breakdown Panel */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {lang === 'th'
                        ? `รายละเอียด NG Case (${selectedDayData.label} • ${
                            lineFilter === 'ALL' ? 'รวมทุก Line' : `Line ${lineFilter}`
                          })`
                        : `NG Case Breakdown (${selectedDayData.label} • ${
                            lineFilter === 'ALL' ? 'All Lines' : `Line ${lineFilter}`
                          })`}
                    </h4>
                    <p className="mt-0.5 font-mono text-xs text-slate-500">
                      Output: {selectedDayData.output.toLocaleString()} | NG:{' '}
                      <span className="font-semibold text-rose-600">
                        {selectedDayData.ng.toLocaleString()}
                      </span>{' '}
                      {lang === 'th' ? 'ตัว' : 'pcs'} | % Yield:{' '}
                      <span className="font-semibold text-emerald-700">
                        {selectedDayData.yield}%
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalDayData(selectedDayData)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-3 py-1 font-mono text-xs font-semibold text-white transition hover:bg-rose-700"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Total NG: {selectedDayData.ng.toLocaleString()}{' '}
                    {lang === 'th' ? 'ตัว (เปิด Modal)' : 'pcs (Modal)'}
                  </button>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {sortedNgCases.map((c) => {
                    const share =
                      selectedDayData.ng > 0
                        ? ((c.count / selectedDayData.ng) * 100).toFixed(1)
                        : '0.0';
                    return (
                      <div
                        key={c.key}
                        className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm"
                      >
                        <p className="text-xs font-semibold text-slate-700">
                          {lang === 'th' ? c.th : c.en}
                        </p>
                        <div className="mt-2 flex items-baseline justify-between">
                          <span className="font-mono text-xl font-bold text-slate-900">
                            {c.count}
                            <span className="ml-1 text-[11px] font-normal text-slate-500">
                              {lang === 'th' ? 'ตัว' : 'pcs'}
                            </span>
                          </span>
                          <span className="font-mono text-[11px] text-slate-500">{share}%</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{ width: `${share}%`, backgroundColor: c.color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'oee' && (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="yieldGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0f172a" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#0f172a" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="oeeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis domain={[70, 100]} tick={{ fontSize: 12, fill: '#64748b' }} unit="%" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '10px',
                      borderColor: '#e2e8f0',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area
                    type="monotone"
                    dataKey="yield"
                    name="% Yield"
                    stroke="#0f172a"
                    strokeWidth={2}
                    fill="url(#yieldGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="oee"
                    name="% OEE"
                    stroke="#0284c7"
                    strokeWidth={2}
                    fill="url(#oeeGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          {tab === 'downtime' && (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} unit="m" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '10px',
                      borderColor: '#e2e8f0',
                      fontSize: '12px',
                    }}
                  />
                  <Bar
                    dataKey="downtime"
                    name="Downtime (min)"
                    fill="#334155"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {tab === 'lines' && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 font-mono text-xs uppercase text-slate-500">
                    <th className="py-2.5 pr-4">Machine</th>
                    <th className="py-2.5 pr-4">Line</th>
                    <th className="py-2.5 pr-4">IIoT Node</th>
                    <th className="py-2.5 pr-4">Status</th>
                    <th className="py-2.5 pr-4">Sample Yield</th>
                    <th className="py-2.5">Temp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sampleMachines.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50">
                      <td className="py-3 pr-4 font-mono font-semibold text-slate-900">{m.id}</td>
                      <td className="py-3 pr-4 text-slate-600">{m.line}</td>
                      <td className="py-3 pr-4 font-mono text-xs text-slate-600">{m.node}</td>
                      <td className="py-3 pr-4">
                        {m.status === 'running' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" /> Running
                          </span>
                        )}
                        {m.status === 'warning' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                            <Activity className="h-3 w-3" /> Check Temp
                          </span>
                        )}
                        {m.status === 'idle' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                            <Clock className="h-3 w-3" /> Idle
                          </span>
                        )}
                      </td>
                      <td className="py-3 pr-4 font-mono text-slate-800">{m.yield}</td>
                      <td className="py-3 font-mono text-slate-600">{m.temp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Dashboard #2: Real-time Temperature & Humidity */}
      <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
            {text.demo.env.eyebrow}
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {text.demo.env.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{text.demo.env.subtitle}</p>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono text-xs font-medium text-sky-800">
          <Thermometer className="h-3.5 w-3.5" />
          {text.demo.env.badge}
        </span>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-600">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-500" />
            </span>
            <span>env-monitor.sqlite / {activeEnv.sensor}</span>
          </div>

          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
            {Object.entries(text.demo.env.zones).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setEnvZone(key)}
                className={`rounded-md px-3 py-1.5 transition ${
                  envZone === key
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 p-4 sm:p-6">
          {/* Interactive Three.js 3D Production Line Layout */}
          <ProductionLine3D
            zones={sampleEnvZones}
            activeZone={envZone}
            onSelectZone={setEnvZone}
            lang={lang}
          />

          {/* Env KPI Row */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-slate-500">
                <Thermometer className="h-3.5 w-3.5 text-rose-500" />
                {text.demo.env.currentTemp}
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
                {latestEnv.temp.toFixed(1)}°C
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                Peak 24h: {peakTemp.toFixed(1)}°C
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-slate-500">
                <Droplets className="h-3.5 w-3.5 text-sky-500" />
                {text.demo.env.currentHumidity}
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900">
                {latestEnv.humidity}% RH
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                Peak 24h: {peakHum}% RH
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="font-mono text-[11px] uppercase text-slate-500">
                {text.demo.env.targetRange}
              </p>
              <p className="mt-2 font-mono text-sm font-bold text-rose-700">
                Temp: {ENV_SPECS.tempMin}–{ENV_SPECS.tempMax}°C
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-sky-700">
                Hum: {ENV_SPECS.humMin}–{ENV_SPECS.humMax}% RH
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <p className="font-mono text-[11px] uppercase text-slate-500">
                {text.demo.env.statusLabel}
              </p>
              <div className="mt-2">
                {activeEnv.status === 'normal' ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {text.demo.env.normal}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {text.demo.env.warning}
                  </span>
                )}
              </div>
              <p className="mt-1.5 font-mono text-[11px] text-slate-500">
                {activeEnv.station[lang]}
              </p>
            </div>
          </div>

          {/* TWO Separate Charts: Temperature vs Humidity (Different Specs for Rust Prevention) */}
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Chart 1: Temperature (18–26°C) */}
            <div className="rounded-xl border border-rose-200/80 bg-rose-50/20 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-rose-600" />
                  <h4 className="text-sm font-bold text-slate-900">
                    Temperature (°C) — {activeEnv.shortLabel}
                  </h4>
                </div>
                <span className="rounded-md bg-rose-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-rose-800">
                  Spec: Min {ENV_SPECS.tempMin}°C / Max {ENV_SPECS.tempMax}°C
                </span>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={activeEnv.series}
                    margin={{ top: 10, right: 14, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis
                      domain={[15, 29]}
                      unit="°C"
                      tick={{ fontSize: 11, fill: '#e11d48' }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '10px',
                        borderColor: '#e2e8f0',
                        fontSize: '12px',
                      }}
                    />
                    <ReferenceLine
                      y={ENV_SPECS.tempMax}
                      stroke="#dc2626"
                      strokeDasharray="4 4"
                      label={{
                        value: `Max ${ENV_SPECS.tempMax}°C`,
                        position: 'insideTopRight',
                        fill: '#dc2626',
                        fontSize: 10,
                      }}
                    />
                    <ReferenceLine
                      y={ENV_SPECS.tempMin}
                      stroke="#0284c7"
                      strokeDasharray="4 4"
                      label={{
                        value: `Min ${ENV_SPECS.tempMin}°C`,
                        position: 'insideBottomRight',
                        fill: '#0284c7',
                        fontSize: 10,
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="temp"
                      name="Temperature (°C)"
                      stroke="#e11d48"
                      strokeWidth={2.5}
                      dot={{ r: 3.5, fill: '#e11d48' }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Humidity (45–75% RH — Rust Prevention) */}
            <div className="rounded-xl border border-sky-200/80 bg-sky-50/20 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-sky-600" />
                  <h4 className="text-sm font-bold text-slate-900">
                    Humidity (%RH) — {activeEnv.shortLabel}
                  </h4>
                </div>
                <span className="rounded-md bg-sky-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800">
                  Spec: Min {ENV_SPECS.humMin}% / Max {ENV_SPECS.humMax}% RH
                </span>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={activeEnv.series}
                    margin={{ top: 10, right: 14, left: -16, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="humOnlyGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0284c7" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#0284c7" stopOpacity={0.03} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis
                      domain={[35, 85]}
                      unit="%"
                      tick={{ fontSize: 11, fill: '#0284c7' }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '10px',
                        borderColor: '#e2e8f0',
                        fontSize: '12px',
                      }}
                    />
                    <ReferenceLine
                      y={ENV_SPECS.humMax}
                      stroke="#dc2626"
                      strokeDasharray="4 4"
                      label={{
                        value: `Max ${ENV_SPECS.humMax}% (Rust Risk)`,
                        position: 'insideTopRight',
                        fill: '#dc2626',
                        fontSize: 10,
                      }}
                    />
                    <ReferenceLine
                      y={ENV_SPECS.humMin}
                      stroke="#0f766e"
                      strokeDasharray="4 4"
                      label={{
                        value: `Min ${ENV_SPECS.humMin}%`,
                        position: 'insideBottomRight',
                        fill: '#0f766e',
                        fontSize: 10,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="humidity"
                      name="Humidity (%RH)"
                      stroke="#0284c7"
                      strokeWidth={2.5}
                      fill="url(#humOnlyGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* NG Case Detail Modal (Sorted by Qty DESC) */}
      <NgCaseModal
        data={modalDayData}
        lineFilter={lineFilter}
        lang={lang}
        onClose={() => setModalDayData(null)}
      />
    </section>
  );
}
