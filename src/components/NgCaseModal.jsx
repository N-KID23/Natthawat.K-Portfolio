import React, { useEffect, useMemo } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { ngCaseMeta } from '../data/portfolio';

export default function NgCaseModal({ data, lineFilter, lang, onClose }) {
  useEffect(() => {
    if (!data) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [data, onClose]);

  const sortedCases = useMemo(() => {
    if (!data) return [];
    const list = ngCaseMeta
      .map((meta) => ({
        ...meta,
        count: data.cases[meta.key] || 0,
      }))
      .sort((a, b) => b.count - a.count);

    let cumulative = 0;
    return list.map((item, idx) => {
      const share = data.ng > 0 ? (item.count / data.ng) * 100 : 0;
      cumulative += share;
      return {
        ...item,
        rank: idx + 1,
        share: share.toFixed(1),
        cumulative: Math.min(100, cumulative).toFixed(1),
      };
    });
  }, [data]);

  if (!data) return null;

  const scopeLabel =
    lineFilter === 'ALL'
      ? lang === 'th'
        ? 'รวมทุก Line (A, B, C)'
        : 'All Lines (A, B, C)'
      : `Line ${lineFilter}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="animate-modal-in max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-rose-700">
                <AlertTriangle className="h-3 w-3" />
                NG Case Detail
              </span>
              <span className="font-mono text-xs text-slate-500">
                Sorted by Qty (DESC)
              </span>
            </div>
            <h3 className="mt-1.5 text-lg font-bold text-slate-900">
              {data.label} — {scopeLabel}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
            aria-label="Close NG modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Summary Strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="font-mono text-[11px] uppercase text-slate-500">Output</p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                {data.output.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-center">
              <p className="font-mono text-[11px] uppercase text-rose-600">Total NG</p>
              <p className="mt-1 font-mono text-xl font-bold text-rose-700">
                {data.ng.toLocaleString()}
                <span className="ml-1 text-xs font-normal">
                  {lang === 'th' ? 'ตัว' : 'pcs'}
                </span>
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-center">
              <p className="font-mono text-[11px] uppercase text-emerald-700">% Yield</p>
              <p className="mt-1 font-mono text-xl font-bold text-emerald-800">
                {data.yield}%
              </p>
            </div>
          </div>

          {/* Sorted NG Case Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="px-3 py-2.5">Rank</th>
                  <th className="px-3 py-2.5">
                    {lang === 'th' ? 'ประเภท NG Case' : 'NG Case'}
                  </th>
                  <th className="px-3 py-2.5 text-right">Qty ↓</th>
                  <th className="px-3 py-2.5 text-right">% Share</th>
                  <th className="px-3 py-2.5 text-right">Cum. %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedCases.map((c) => (
                  <tr key={c.key} className="hover:bg-slate-50">
                    <td className="px-3 py-3 font-mono font-bold text-slate-500">
                      #{c.rank}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: c.color }}
                        />
                        <span className="font-semibold text-slate-900">
                          {lang === 'th' ? c.th : c.en}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${c.share}%`, backgroundColor: c.color }}
                        />
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-sm font-bold text-slate-900">
                      {c.count.toLocaleString()}{' '}
                      <span className="text-[11px] font-normal text-slate-500">
                        {lang === 'th' ? 'ตัว' : 'pcs'}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-slate-700">
                      {c.share}%
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-slate-500">
                      {c.cumulative}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="font-mono text-[11px] text-slate-400">
            {lang === 'th'
              ? '* ข้อมูลจำลองทั้งหมด (Simulated Sample Data • Mockup stored in SQLite WAL)'
              : '* Simulated Sample Data • Mockup stored in SQLite WAL'}
          </p>
        </div>
      </div>
    </div>
  );
}
