import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  Ban,
  Camera,
  Cpu,
  Globe,
  Laptop,
  Network,
  Router,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Users,
  Wifi,
} from 'lucide-react';

const FLOW_NODES = [
  {
    icon: Globe,
    title: 'ISP (Vendor)',
    sub: { th: 'Fiber / WAN Uplink', en: 'Fiber / WAN Uplink' },
    tone: 'bg-slate-900 text-white border-slate-900',
    iconTone: 'text-sky-300',
  },
  {
    icon: Shield,
    title: 'Firewall',
    sub: { th: 'ACL, NAT, Dest-IP Rules', en: 'ACL, NAT, Dest-IP Rules' },
    tone: 'bg-white text-slate-900 border-rose-300',
    iconTone: 'text-rose-600',
  },
  {
    icon: Router,
    title: 'Router',
    sub: { th: 'Inter-VLAN Routing', en: 'Inter-VLAN Routing' },
    tone: 'bg-white text-slate-900 border-sky-300',
    iconTone: 'text-sky-600',
  },
  {
    icon: Wifi,
    title: 'Switch / AP',
    sub: { th: 'VLAN Tagging & PPSK', en: 'VLAN Tagging & PPSK' },
    tone: 'bg-white text-slate-900 border-emerald-300',
    iconTone: 'text-emerald-600',
  },
  {
    icon: Laptop,
    title: 'Devices',
    sub: { th: 'PC, PLC, IoT, CCTV', en: 'PC, PLC, IoT, CCTV' },
    tone: 'bg-slate-50 text-slate-900 border-slate-300',
    iconTone: 'text-slate-700',
  },
];

const VLAN_CARDS = [
  {
    vlan: 'VLAN 10',
    name: 'Management',
    icon: ShieldCheck,
    badge: { th: 'Full Access', en: 'Full Access' },
    badgeStyle: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    cardStyle: 'border-emerald-200 bg-emerald-50/40',
    internet: { th: 'ออก Internet ได้', en: 'Internet: Allowed', ok: true },
    interVlan: {
      th: 'เข้าถึงได้ทุกวง (VLAN 20/30/40/50/120)',
      en: 'Accesses ALL VLANs (20/30/40/50/120)',
    },
    bandwidth: { th: 'ไม่จำกัด (Admin)', en: 'Unlimited (Admin)' },
    note: {
      th: 'สำหรับทีม IT / Admin ดูแล Switch, Router, Server และ Firewall',
      en: 'For IT/Admin managing Switches, Routers, Servers, and Firewall.',
    },
  },
  {
    vlan: 'VLAN 20, 30, 40',
    name: 'Office / Dept Users',
    icon: Users,
    badge: { th: 'BW Limit 10 Mbps', en: 'BW Limit 10 Mbps' },
    badgeStyle: 'bg-sky-100 text-sky-800 border-sky-200',
    cardStyle: 'border-sky-200 bg-sky-50/40',
    internet: { th: 'ออก Internet ได้ (จำกัด 10 Mbps)', en: 'Internet: Allowed (10 Mbps cap)', ok: true },
    interVlan: {
      th: 'VLAN 20 ↔ 30 ↔ 40 เข้าถึงกันได้',
      en: 'VLAN 20 ↔ 30 ↔ 40 can communicate',
    },
    bandwidth: { th: 'จำกัดที่ 10 Mbps', en: 'Capped at 10 Mbps' },
    note: {
      th: 'แบ่งตามแผนก คุมความเร็วกันคอขวด และไม่ให้เข้าวง Management/CCTV',
      en: 'Segmented by department to prevent congestion; blocked from Mgmt/CCTV.',
    },
  },
  {
    vlan: 'VLAN 50',
    name: 'PLC / IIoT',
    icon: Cpu,
    badge: { th: 'No Internet', en: 'No Internet' },
    badgeStyle: 'bg-amber-100 text-amber-800 border-amber-200',
    cardStyle: 'border-amber-200 bg-amber-50/40',
    internet: {
      th: 'ไม่สามารถออก Internet ได้',
      en: 'Internet: BLOCKED',
      ok: false,
    },
    interVlan: {
      th: 'สื่อสารเฉพาะ Local Server (MQTT / SQLite)',
      en: 'Local server only (MQTT / SQLite)',
    },
    bandwidth: { th: 'Local LAN Only', en: 'Local LAN Only' },
    note: {
      th: 'วงเครื่องจักร PLC, ESP32 และเซ็นเซอร์ ป้องกันภัยคุกคามจากภายนอก',
      en: 'Dedicated to PLCs, ESP32s, and sensors; isolated from external threats.',
    },
  },
  {
    vlan: 'VLAN 120',
    name: 'CCTV',
    icon: Camera,
    badge: { th: 'Strict Isolation', en: 'Strict Isolation' },
    badgeStyle: 'bg-rose-100 text-rose-800 border-rose-200',
    cardStyle: 'border-rose-200 bg-rose-50/40',
    internet: {
      th: 'ไม่สามารถออก Internet ได้',
      en: 'Internet: BLOCKED',
      ok: false,
    },
    interVlan: {
      th: 'ไม่ยุ่งกับใครเลย (แยกขาดทุกวง)',
      en: 'Completely isolated (no other VLANs)',
    },
    bandwidth: { th: 'Isolated Switch/NVR', en: 'Isolated Switch/NVR' },
    note: {
      th: 'สื่อสารเฉพาะกล้อง IP Camera ↔ NVR เท่านั้น (ยกเว้น Admin VLAN 10)',
      en: 'IP Cameras ↔ NVR traffic only (manageable strictly from VLAN 10).',
    },
  },
];

export default function NetworkFlowDiagram({ lang = 'th' }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Network className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'th'
                ? 'แผนผังสถาปัตยกรรมเครือข่าย & การแบ่ง VLAN (Flow Chart)'
                : 'Plant Network Topology & VLAN Segmentation Flow Chart'}
            </h3>
            <p className="font-mono text-[11px] text-slate-500">
              ISP (Vendor) → Firewall → Router → Switch / AP → Devices (VLAN 10 / 20-40 / 50 / 120)
            </p>
          </div>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600">
          {lang === 'th' ? 'Zero-Trust Segmentation' : 'Zero-Trust Segmentation'}
        </span>
      </div>

      {/* Main Horizontal Network Flow */}
      <div className="mt-6 flex flex-col items-stretch gap-2 md:flex-row md:items-center md:justify-between">
        {FLOW_NODES.map((node, idx) => {
          const Icon = node.icon;
          return (
            <React.Fragment key={node.title}>
              <div
                className={`flex flex-1 flex-col items-center justify-center rounded-xl border-2 px-3 py-3.5 text-center shadow-sm ${node.tone}`}
              >
                <Icon className={`h-5 w-5 ${node.iconTone}`} />
                <span className="mt-2 font-mono text-xs font-bold leading-tight">{node.title}</span>
                <span
                  className={`mt-0.5 text-[11px] leading-tight ${
                    idx === 0 ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {node.sub[lang]}
                </span>
              </div>
              {idx < FLOW_NODES.length - 1 && (
                <div className="flex items-center justify-center text-slate-400">
                  <ArrowRight className="hidden h-5 w-5 shrink-0 md:block" />
                  <ArrowDown className="h-4 w-4 shrink-0 md:hidden" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Connector Line down to VLAN Policy Matrix */}
      <div className="my-4 flex items-center justify-center">
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-slate-600 shadow-sm">
          <ArrowDown className="h-3.5 w-3.5 text-sky-600" />
          {lang === 'th'
            ? 'VLAN Segmentation & Firewall Policy Rules'
            : 'VLAN Segmentation & Firewall Policy Rules'}
        </div>
      </div>

      {/* VLAN Cards Grid */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {VLAN_CARDS.map((v) => {
          const Icon = v.icon;
          return (
            <div
              key={v.vlan}
              className={`flex flex-col rounded-xl border p-4 shadow-sm transition hover:shadow-md ${v.cardStyle}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-slate-800" />
                  <span className="font-mono text-sm font-bold text-slate-900">{v.vlan}</span>
                </div>
                <span
                  className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${v.badgeStyle}`}
                >
                  {v.badge[lang]}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-700">{v.name}</p>

              <div className="mt-3 space-y-1.5 border-t border-slate-200/70 pt-3 text-[11px] text-slate-700">
                <div className="flex items-start gap-1.5">
                  {v.internet.ok ? (
                    <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  ) : (
                    <Ban className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                  )}
                  <span className={v.internet.ok ? 'font-medium text-emerald-800' : 'font-semibold text-rose-700'}>
                    {v.internet[lang]}
                  </span>
                </div>
                <div className="flex items-start gap-1.5">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                  <span>{v.interVlan[lang]}</span>
                </div>
                <div className="font-mono text-[10px] text-slate-500">
                  BW: <strong className="text-slate-700">{v.bandwidth[lang]}</strong>
                </div>
              </div>

              <p className="mt-2.5 flex-1 text-[11px] leading-relaxed text-slate-600">
                {v.note[lang]}
              </p>
            </div>
          );
        })}
      </div>

      {/* Quick Access Policy Matrix */}
      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[560px] text-left font-mono text-[11px]">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
            <tr>
              <th className="px-3 py-2">From \ To</th>
              <th className="px-3 py-2">VLAN 10 (Mgmt)</th>
              <th className="px-3 py-2">VLAN 20/30/40</th>
              <th className="px-3 py-2">VLAN 50 (PLC/IoT)</th>
              <th className="px-3 py-2">VLAN 120 (CCTV)</th>
              <th className="px-3 py-2">Internet (WAN)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-3 py-2 font-bold text-slate-900">VLAN 10 (Mgmt)</td>
              <td className="px-3 py-2 text-emerald-700">✓ Allow</td>
              <td className="px-3 py-2 font-semibold text-emerald-700">✓ Allow All</td>
              <td className="px-3 py-2 font-semibold text-emerald-700">✓ Allow All</td>
              <td className="px-3 py-2 font-semibold text-emerald-700">✓ Allow All</td>
              <td className="px-3 py-2 text-emerald-700">✓ Allow</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-bold text-slate-900">VLAN 20 / 30 / 40</td>
              <td className="px-3 py-2 text-rose-600">✕ Deny</td>
              <td className="px-3 py-2 font-semibold text-sky-700">✓ Mutual (10 Mbps)</td>
              <td className="px-3 py-2 text-rose-600">✕ Deny</td>
              <td className="px-3 py-2 text-rose-600">✕ Deny</td>
              <td className="px-3 py-2 text-sky-700">✓ 10 Mbps Cap</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-bold text-slate-900">VLAN 50 (PLC/IoT)</td>
              <td className="px-3 py-2 text-rose-600">✕ Deny</td>
              <td className="px-3 py-2 text-rose-600">✕ Deny</td>
              <td className="px-3 py-2 text-emerald-700">✓ Local Only</td>
              <td className="px-3 py-2 text-rose-600">✕ Deny</td>
              <td className="px-3 py-2 font-bold text-rose-700">✕ NO Internet</td>
            </tr>
            <tr>
              <td className="px-3 py-2 font-bold text-slate-900">VLAN 120 (CCTV)</td>
              <td className="px-3 py-2 text-rose-600">✕ Deny</td>
              <td className="px-3 py-2 text-rose-600">✕ Deny</td>
              <td className="px-3 py-2 text-rose-600">✕ Deny</td>
              <td className="px-3 py-2 text-emerald-700">✓ Isolated</td>
              <td className="px-3 py-2 font-bold text-rose-700">✕ Isolated</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
