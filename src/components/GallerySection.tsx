import { useMemo, useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/gallery';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { OrnamentDivider } from './Ornament';

interface GallerySectionProps {
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const { ref, visible } = useScrollReveal(0.08);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="gallery"
      className="relative bg-forest-pattern py-20 sm:py-24 lg:py-28"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-gold-300">
            <Camera className="h-4 w-4" />
            <span>Actual Restaurant Photography</span>
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-cream-50 sm:text-4xl lg:text-5xl">
            Ambience &amp; <span className="italic font-medium text-gold-300">Gallery</span>
          </h2>
          <OrnamentDivider tone="cream" className="my-5" />
          <p className="text-base leading-relaxed text-cream-100/80 sm:text-lg">
            Step inside Geetha Family Restaurant and Geetha Gardens — real photographs
            of our open-air seating, hand-painted murals, dining moments, and original menu cards.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {GALLERY_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition sm:px-5 ${
                  active
                    ? 'border-gold-400 bg-gold-500 text-forest-950 shadow-gold'
                    : 'border-gold-400/25 bg-forest-900/60 text-cream-100/85 hover:border-gold-300/60 hover:text-gold-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry-style Card Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, index) => {
            const isWide = photo.id === 'dining-experience' && activeCategory === 'All';
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(filteredPhotos, index)}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-gold-400/30 bg-forest-900 text-left shadow-warm transition-all duration-500 hover:-translate-y-1 hover:border-gold-400/80 ${
                  isWide ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="relative w-full overflow-hidden bg-forest-950">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      isWide
                        ? 'aspect-[16/9] sm:aspect-[21/10]'
                        : photo.aspect === 'portrait'
                          ? 'aspect-[4/5]'
                          : 'aspect-[4/3]'
                    } ${photo.category === 'Menu Cards' ? 'object-top' : 'object-center'}`}
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                  {/* Expand icon */}
                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-300/60 bg-forest-950/75 text-gold-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>

                  {/* Caption overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="inline-block rounded-full border border-gold-400/35 bg-forest-900/75 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
                      {photo.category}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-cream-50 sm:text-xl">
                      {photo.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-cream-200/80">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
