import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_HISTORY,
  PROFILE,
  TEACHING_EXPERIENCES,
  WEB_PROJECTS,
} from '../data/zulhamData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0d12]/60 backdrop-blur-xs p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-100">
          <p className="text-sm font-bold text-[#0f1115]">Ringkasan Daftar Riwayat Hidup</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#dc1c28] hover:bg-[#b91520] rounded-full transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Cetak / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup ringkasan CV"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div id="cv-printable-area" className="p-8 md:p-10 space-y-7 text-[#0f1115]">
          <div className="border-b-2 border-[#0f1115] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 id="cv-modal-title" className="text-3xl font-extrabold tracking-tight">
                {PROFILE.firstName} <span className="text-[#dc1c28]">{PROFILE.lastName}</span>
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-600">{PROFILE.roleLabel}</p>
            </div>
            <div className="text-xs text-slate-600 space-y-1 sm:text-right">
              <p>{PROFILE.email}</p>
              <p>{PROFILE.location}</p>
            </div>
          </div>

          <section className="space-y-2">
            <h3 className="text-xs font-bold text-[#dc1c28]">Tentang Saya</h3>
            <p className="text-xs leading-relaxed text-slate-700">{PROFILE.aboutParagraph}</p>
          </section>

          <section className="space-y-3">
            <h3 className="text-xs font-bold text-[#dc1c28] border-b border-slate-100 pb-1.5">
              Riwayat Pendidikan
            </h3>
            <div className="space-y-3">
              {EDUCATION_HISTORY.map((edu) => (
                <div key={edu.id} className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-5">
                  <p className="text-xs font-semibold text-slate-500 tabular-nums">{edu.period}</p>
                  <div>
                    <p className="text-sm font-bold text-[#0f1115]">{edu.institution}</p>
                    <p className="text-xs text-slate-600">{edu.major}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-xs font-bold text-[#dc1c28] border-b border-slate-100 pb-1.5">
              Sertifikasi &amp; Lisensi
            </h3>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-5">
                <p className="text-xs font-semibold text-slate-500 tabular-nums">{cert.year}</p>
                <div>
                  <p className="text-sm font-bold text-[#0f1115]">{cert.title}</p>
                  <p className="text-xs text-slate-600">{cert.program}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{cert.organizer}</p>
                </div>
              </div>
            ))}
          </section>

          <section className="space-y-3">
            <h3 className="text-xs font-bold text-[#dc1c28] border-b border-slate-100 pb-1.5">
              Pengalaman Mengajar &amp; Pendampingan
            </h3>
            <div className="space-y-3">
              {TEACHING_EXPERIENCES.map((exp) => (
                <div key={exp.id} className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-5">
                  <p className="text-xs font-semibold text-slate-500 tabular-nums">{exp.period}</p>
                  <div>
                    <p className="text-sm font-bold text-[#0f1115]">{exp.role}</p>
                    <p className="text-xs text-slate-600">{exp.context}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2.5">
            <h3 className="text-xs font-bold text-[#dc1c28] border-b border-slate-100 pb-1.5">
              History Proyek Website ({WEB_PROJECTS.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-slate-700">
              {WEB_PROJECTS.map((proj) => (
                <p key={proj.id}>• {proj.title}</p>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
