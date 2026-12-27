import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import ArchitectureDiagram from './ArchitectureDiagram';
import NetworkFlowDiagram from './NetworkFlowDiagram';
import LlmProtocolDiagram from './LlmProtocolDiagram';

export default function ProjectModal({ project, lang, labels, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="animate-modal-in max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{project.title[lang]}</h3>
            <p className="mt-0.5 text-sm text-slate-600">{project.subtitle[lang]}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
              {labels.architecture}
            </h4>
            {project.diagramType === 'network' ? (
              <NetworkFlowDiagram lang={lang} />
            ) : project.diagramType === 'llm' ? (
              <div className="space-y-4">
                <ArchitectureDiagram type="llm" />
                <LlmProtocolDiagram lang={lang} />
              </div>
            ) : (
              <ArchitectureDiagram type={project.diagramType} />
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                {labels.problem}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{project.problem[lang]}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                {labels.solution}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{project.solution[lang]}</p>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
              {labels.result}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-emerald-950">{project.result[lang]}</p>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
              {labels.stack}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <p className="border-t border-slate-100 pt-4 text-xs text-slate-500">{labels.note}</p>
        </div>
      </div>
    </div>
  );
}
