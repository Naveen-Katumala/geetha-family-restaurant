import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/gallery';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || !activePhoto || currentIndex === null) return null;

  const goPrev = () => onNavigate((currentIndex - 1 + photos.length) % photos.length);
  const goNext = () => onNavigate((currentIndex + 1) % photos.length);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso-900/95 p-4 backdrop-blur-md animate-fade-in sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-10 flex items-center justify-between px-4 py-4 sm:px-6">
        <span className="pointer-events-auto rounded-full border border-gold-400/35 bg-forest-950/85 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-gold-300 tabular-nums">
          {currentIndex + 1} / {photos.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/40 bg-forest-950/85 text-cream-50 transition hover:bg-gold-500 hover:text-forest-950"
          aria-label="Close lightbox"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Content */}
      <div
        className="relative flex max-h-[88vh] w-full max-w-4xl flex-col items-center justify-center animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={activePhoto.src}
          alt={activePhoto.alt}
          className="max-h-[70vh] w-auto max-w-full rounded-2xl border border-gold-400/35 object-contain shadow-warm-lg"
        />

        <div className="mt-4 w-full max-w-2xl rounded-2xl border border-gold-400/20 bg-forest-950/80 px-5 py-3.5 text-center backdrop-blur-sm">
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-300">
            {activePhoto.category}
          </span>
          <h3 className="mt-1 font-display text-lg font-semibold text-cream-50 sm:text-xl">
            {activePhoto.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-cream-200/80 sm:text-sm">
            {activePhoto.caption}
          </p>
        </div>

        {/* Navigation Buttons */}
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-0 top-[35%] -translate-y-1/2 -translate-x-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/45 bg-forest-950/85 text-cream-50 shadow-lg transition hover:bg-gold-500 hover:text-forest-950 sm:-translate-x-14 sm:h-12 sm:w-12"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-0 top-[35%] -translate-y-1/2 translate-x-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/45 bg-forest-950/85 text-cream-50 shadow-lg transition hover:bg-gold-500 hover:text-forest-950 sm:translate-x-14 sm:h-12 sm:w-12"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
