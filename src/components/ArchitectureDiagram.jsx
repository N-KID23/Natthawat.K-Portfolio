import React from 'react';
import {
  ArrowRight,
  Cpu,
  Database,
  LayoutDashboard,
  Mail,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Wifi,
  FileSpreadsheet,
  Globe,
} from 'lucide-react';

const FLOW_MAP = {
  aidx: [
    { icon: FileSpreadsheet, label: 'Paper / Forms', sub: 'Shop-floor Input' },
    { icon: Globe, label: 'React / Next.js', sub: 'Vite + GAS App' },
    { icon: Database, label: 'PostgreSQL / MySQL', sub: '+ Kintone Sync' },
    { icon: LayoutDashboard, label: 'Web Report', sub: 'Search & History' },
  ],
  dashboard: [
    { icon: Database, label: 'PostgreSQL / MySQL', sub: '+ Kintone Sync' },
    { icon: Server, label: 'Docker on Linux', sub: 'Git Version Control' },
    { icon: LayoutDashboard, label: 'Live Dashboard', sub: '% Yield, OEE & Temp' },
    { icon: Mail, label: 'Email Alert', sub: 'Threshold Trigger' },
  ],
  network: [
    { icon: Globe, label: 'ISP (Vendor)', sub: 'WAN Uplink' },
    { icon: ShieldCheck, label: 'Firewall', sub: 'Policy & Rules' },
    { icon: Network, label: 'Router / AP', sub: 'VLAN 10–120' },
    { icon: Wifi, label: 'Devices', sub: 'Mgmt, Office, PLC, CCTV' },
  ],
  iiot: [
    { icon: Cpu, label: 'ESP32 / ESP8266', sub: 'Machine & SHT31' },
    { icon: Network, label: 'MQTT + Node-RED', sub: 'FastAPI (Python)' },
    { icon: Database, label: 'PostgreSQL / MySQL', sub: 'Time-series Logs' },
    { icon: LayoutDashboard, label: 'Grafana / Looker', sub: 'Downtime & Env' },
  ],
  llm: [
    { icon: Database, label: 'Fault Logs', sub: 'PostgreSQL / MySQL' },
    { icon: Server, label: 'FastAPI Layer', sub: 'REST / JSON Gateway' },
    { icon: Sparkles, label: 'Local LLM', sub: 'C.T.A.R. (HTTP/SSE)' },
    { icon: Mail, label: 'Early Alert', sub: 'SMTP / Webhook' },
  ],
};

export default function ArchitectureDiagram({ type, compact = false }) {
  const steps = FLOW_MAP[type] || FLOW_MAP.iiot;

  return (
    <div
      className={`w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50/90 ${
        compact ? 'p-3' : 'p-4 sm:p-5'
      }`}
    >
      <div
        className={`flex items-stretch ${
          compact ? 'gap-1.5 overflow-x-auto pb-0.5' : 'flex-col gap-2 sm:flex-row sm:items-center sm:gap-2'
        }`}
      >
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <React.Fragment key={step.label}>
              <div
                className={`flex flex-1 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white text-center shadow-sm ${
                  compact ? 'min-w-[88px] px-2 py-2' : 'min-w-[110px] px-3 py-3'
                }`}
              >
                <Icon className={`${compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} text-slate-700`} />
                <span
                  className={`mt-1.5 font-mono font-semibold leading-tight text-slate-900 ${
                    compact ? 'text-[10px]' : 'text-xs'
                  }`}
                >
                  {step.label}
                </span>
                {!compact && (
                  <span className="mt-0.5 text-[11px] leading-tight text-slate-500">{step.sub}</span>
                )}
              </div>
              {idx < steps.length - 1 && (
                <div className="flex items-center justify-center text-slate-400">
                  <ArrowRight
                    className={`${
                      compact ? 'h-3 w-3 shrink-0' : 'h-4 w-4 rotate-90 sm:rotate-0'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
