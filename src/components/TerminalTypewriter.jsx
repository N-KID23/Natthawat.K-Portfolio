import React, { useEffect, useMemo, useState } from 'react';

export default function TerminalTypewriter({ title, location }) {
  const lines = useMemo(
    () => [
      { text: '$ whoami', className: 'text-slate-400' },
      { text: 'natthawat.k — Staff Engineer (Manufacturing IT)', className: 'text-emerald-400' },
      { text: '$ stack --core', className: 'pt-2 text-slate-400' },
      { text: 'web: React, Next.js, Vite, FastAPI, GAS', className: 'text-slate-200' },
      { text: 'db : PostgreSQL, MySQL, Kintone, Grafana', className: 'text-slate-200' },
      { text: 'net: Linux, Docker, VLAN, Firewall, PPSK', className: 'text-slate-200' },
      { text: 'iot: ESP32/8266, MQTT, Node-RED, Local LLM', className: 'text-slate-200' },
      { text: '$ location', className: 'pt-2 text-slate-400' },
      { text: location, className: 'text-sky-300' },
    ],
    [location]
  );

  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisibleCount(lines.length);
      return undefined;
    }

    if (visibleCount >= lines.length) return undefined;
    const isCommand = lines[visibleCount - 1]?.text.startsWith('$');
    const delay = isCommand ? 260 : 150;
    const timer = setTimeout(() => {
      setVisibleCount((v) => v + 1);
    }, delay);
    return () => clearTimeout(timer);
  }, [visibleCount, lines]);

  return (
    <div className="animate-float overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 shadow-lg">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[11px] text-slate-400">{title}</span>
      </div>
      <div className="min-h-[214px] space-y-2 p-5 font-mono text-xs leading-relaxed">
        {lines.slice(0, visibleCount).map((line, idx) => (
          <p key={`${line.text}-${idx}`} className={`term-line ${line.className}`}>
            {line.text}
            {idx === visibleCount - 1 && (
              <span className="animate-cursor" aria-hidden="true" />
            )}
          </p>
        ))}
      </div>
    </div>
  );
}
