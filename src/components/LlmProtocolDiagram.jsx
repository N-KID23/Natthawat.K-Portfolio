import React from 'react';
import {
  ArrowDown,
  Database,
  Lock,
  Mail,
  Server,
  Sparkles,
} from 'lucide-react';

const LAYERS = [
  {
    step: '01',
    from: 'PostgreSQL / MySQL / Kintone',
    to: 'FastAPI Backend',
    icon: Database,
    protocol: 'SQL over TCP (5432 / 3306) • REST/HTTPS',
    format: 'Parameterized Query → Structured JSON Rows',
    color: 'border-sky-200 bg-sky-50/60',
    badge: 'bg-sky-100 text-sky-800',
    detail: {
      th: 'ดึงประวัติ Fault Log, Downtime และข้อมูลการผลิตล่าสุดจาก PostgreSQL / MySQL (ผ่าน SQLAlchemy แบบ Read-only) และซิงก์ข้อมูลเคสจาก Kintone REST API (API Token)',
      en: 'Reads recent fault logs, downtime, and production events from PostgreSQL / MySQL (read-only SQLAlchemy pool) and syncs case records via Kintone REST API (API Token).',
    },
  },
  {
    step: '02',
    from: 'FastAPI (On-Premise Gateway)',
    to: 'Prompt Builder (C.T.A.R.)',
    icon: Server,
    protocol: 'Internal Python Service • Pydantic Validation',
    format: 'Sanitized Dict → C.T.A.R. Prompt Template',
    color: 'border-slate-200 bg-slate-50/80',
    badge: 'bg-slate-200 text-slate-800',
    detail: {
      th: 'ตรวจสอบรูปแบบข้อมูล (Schema Validation), ตัดข้อมูลส่วนบุคคล/รหัสลับออก (Sanitization) แล้วประกอบเป็น Prompt แบบ C.T.A.R. (Context, Task, Action, Result) เพื่อลดอาการหลอนของโมเดล',
      en: 'Validates schema with Pydantic, strips sensitive identifiers, and wraps aggregated logs into a C.T.A.R. (Context, Task, Action, Result) prompt template for consistent reasoning.',
    },
  },
  {
    step: '03',
    from: 'FastAPI Client',
    to: 'Local LLM Server (Ollama / vLLM)',
    icon: Sparkles,
    protocol: 'HTTP/1.1 POST /api/generate (localhost:11434)',
    format: 'JSON Payload → Streamed JSON / SSE Response',
    color: 'border-violet-200 bg-violet-50/60',
    badge: 'bg-violet-100 text-violet-800',
    detail: {
      th: 'ส่งคำขอภายในเครื่อง/วง LAN เท่านั้น (No External Cloud Egress) โมเดลประมวลผลและตอบกลับเป็นลำดับสาเหตุที่เป็นไปได้ (Root Cause Ranking) + ข้อแนะนำการตรวจเช็ก',
      en: 'Communicates strictly over local loopback/internal LAN (zero cloud egress). Returns ranked likely root causes and actionable inspection steps as structured JSON/SSE.',
    },
  },
  {
    step: '04',
    from: 'Alert Dispatcher',
    to: 'Maintenance Team & Dashboard',
    icon: Mail,
    protocol: 'SMTP + TLS (Port 587) • Webhook / WebSocket',
    format: 'Summary Report → Email / Live UI Event',
    color: 'border-emerald-200 bg-emerald-50/60',
    badge: 'bg-emerald-100 text-emerald-800',
    detail: {
      th: 'เมื่อตรวจพบสัญญาณเสี่ยงซ้ำเกินเกณฑ์ ระบบส่งอีเมลแจ้งเตือนผ่าน SMTP/TLS พร้อมยิง Webhook เข้าห้องแชตทีมซ่อมบำรุงและอัปเดตสถานะขึ้น Dashboard แบบ Real-time',
      en: 'When anomaly thresholds trigger, dispatches alerts via SMTP/TLS email, team webhooks, and pushes live updates to the monitoring dashboard via WebSocket.',
    },
  },
];

export default function LlmProtocolDiagram({ lang = 'th' }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h5 className="text-sm font-bold text-slate-900">
            {lang === 'th'
              ? 'การสื่อสารระหว่าง Layer และ Protocol (Protocol Stack)'
              : 'Layer-by-Layer Protocol Communication Flow'}
          </h5>
          <p className="mt-0.5 text-xs text-slate-500">
            {lang === 'th'
              ? 'อธิบายว่าแต่ละชั้นส่งข้อมูลหากันด้วยโปรโตคอลและรูปแบบข้อมูลอะไร'
              : 'How each component exchanges data, protocols, and security boundaries.'}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-800">
          <Lock className="h-3 w-3" />
          100% On-Premise • No Cloud Data Leak
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {LAYERS.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <React.Fragment key={layer.step}>
              <div className={`rounded-xl border p-3.5 ${layer.color}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                      L{layer.step}
                    </span>
                    <Icon className="h-4 w-4 text-slate-700" />
                    <span className="font-mono text-xs font-bold text-slate-900">
                      {layer.from} → {layer.to}
                    </span>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${layer.badge}`}
                  >
                    {layer.protocol}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {layer.detail[lang]}
                </p>
                <p className="mt-1.5 font-mono text-[10px] text-slate-500">
                  Payload: <span className="font-semibold text-slate-700">{layer.format}</span>
                </p>
              </div>
              {idx < LAYERS.length - 1 && (
                <div className="flex justify-center text-slate-400">
                  <ArrowDown className="h-4 w-4" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
