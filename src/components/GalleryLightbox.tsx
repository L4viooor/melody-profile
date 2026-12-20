import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/zulhamData';
import { EditorialImage } from './EditorialImage';

interface GalleryLightboxProps {
  photo: GalleryPhoto | null;
  photos: GalleryPhoto[];
  onClose: () => void;
  onSelect: (photo: GalleryPhoto) => void;
}

export function GalleryLightbox({ photo, photos, onClose, onSelect }: GalleryLightboxProps) {
  const index = photo ? photos.findIndex((p) => p.id === photo.id) : -1;
  const hasPrev = index > 0;
  const hasNext = index >= 0 && index < photos.length - 1;

  useEffect(() => {
    if (!photo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onSelect(photos[index - 1]);
      if (e.key === 'ArrowRight' && hasNext) onSelect(photos[index + 1]);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [photo, photos, index, hasPrev, hasNext, onClose, onSelect]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0d12]/85 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <p className="text-xs font-semibold text-slate-500 tabular-nums">
            Dokumentasi {index + 1} / {photos.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup galeri foto"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-[16/10] w-full bg-slate-100">
          <EditorialImage
            src={photo.src}
            alt={photo.alt}
            fallbackTitle={photo.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 id="gallery-lightbox-title" className="text-base font-bold text-[#0f1115]">
              {photo.title}
            </h3>
            <p className="text-sm text-slate-600 mt-1">{photo.caption}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => hasPrev && onSelect(photos[index - 1])}
              aria-label="Foto sebelumnya"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-700 hover:border-[#dc1c28] hover:text-[#dc1c28] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={() => hasNext && onSelect(photos[index + 1])}
              aria-label="Foto berikutnya"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-700 hover:border-[#dc1c28] hover:text-[#dc1c28] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
