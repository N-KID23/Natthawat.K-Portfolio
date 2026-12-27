import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ArchitectureDiagram from './ArchitectureDiagram';

const BADGE_LABELS = {
  fullstack: 'Full-Stack & DB',
  network: 'IT Network',
  iiot: 'IIoT & AI',
};

export default function ProjectCard({ project, lang, viewDetailLabel, onSelect }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      onMouseMove={handleMouseMove}
      className="card-hover spotlight-card group flex h-full w-full min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700">
          {BADGE_LABELS[project.category]}
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition group-hover:text-slate-900">
          {viewDetailLabel}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
        {project.title[lang]}
      </h3>
      <p className="mt-1 text-sm font-medium text-slate-600">{project.subtitle[lang]}</p>

      <div className="mt-4">
        <ArchitectureDiagram type={project.diagramType} compact />
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
        {project.summary[lang]}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
        {project.stack.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600"
          >
            {tech}
          </span>
        ))}
        {project.stack.length > 5 && (
          <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-500">
            +{project.stack.length - 5}
          </span>
        )}
      </div>
    </button>
  );
}
