import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { WebProjectItem } from '../data/zulhamData';
import { ProjectMockup } from './ProjectMockup';

interface ProjectModalProps {
  project: WebProjectItem | null;
  projects: WebProjectItem[];
  onClose: () => void;
  onSelect: (project: WebProjectItem) => void;
}

export function ProjectModal({ project, projects, onClose, onSelect }: ProjectModalProps) {
  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < projects.length - 1;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasPrev) {
        onSelect(projects[currentIndex - 1]);
      } else if (event.key === 'ArrowRight' && hasNext) {
        onSelect(projects[currentIndex + 1]);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, projects, currentIndex, hasPrev, hasNext, onClose, onSelect]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0d12]/60 backdrop-blur-xs p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-100">
          <span className="text-xs font-semibold text-[#dc1c28]">{project.categoryLabel}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="h-44 md:h-52 w-full overflow-hidden rounded-xl border border-slate-200">
            <ProjectMockup theme={project.theme} title={project.title} />
          </div>

          <div>
            <h3
              id="project-modal-title"
              className="text-xl md:text-2xl font-bold text-[#0f1115] tracking-tight text-balance"
            >
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{project.shortSubtitle}</p>
          </div>

          <p className="text-[15px] leading-relaxed text-slate-700">{project.description}</p>

          <div className="space-y-2.5">
            <p className="text-xs font-bold text-slate-900">Fitur &amp; Cakupan Utama</p>
            <ul className="space-y-2">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#dc1c28] mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#f7f8fa] border border-slate-200/80">
            <p className="text-xs font-bold text-slate-500 mb-1">Relevansi Pembelajaran TIK</p>
            <p className="text-sm text-slate-800 leading-relaxed">{project.tikRelevance}</p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => hasPrev && onSelect(projects[currentIndex - 1])}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#dc1c28] disabled:text-slate-300 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Sebelumnya
            </button>
            <span className="text-xs text-slate-500 tabular-nums">
              {currentIndex + 1} / {projects.length}
            </span>
            <button
              type="button"
              disabled={!hasNext}
              onClick={() => hasNext && onSelect(projects[currentIndex + 1])}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#dc1c28] disabled:text-slate-300 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              Berikutnya
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
