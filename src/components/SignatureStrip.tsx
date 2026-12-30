import { ArrowRight, Sparkles } from 'lucide-react';
import { formatINR, SIGNATURE_HIGHLIGHTS } from '../data/menu';
import { DietaryBadge } from './Ornament';

interface SignatureStripProps {
  onSelectCategory: (categoryId: string) => void;
}

export function SignatureStrip({ onSelectCategory }: SignatureStripProps) {
  return (
    <section className="relative bg-forest-900 py-14 sm:py-16 border-y border-gold-500/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>House Centerpieces</span>
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-cream-50 sm:text-3xl">
              Thalis &amp; Family Specials
            </h2>
          </div>
          <a
            href="#menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 transition hover:text-gold-200"
          >
            <span>See all dishes &amp; prices</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_HIGHLIGHTS.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => onSelectCategory(item.categoryId)}
              className="group flex h-full flex-col justify-between rounded-2xl border border-gold-400/25 bg-forest-800/75 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/70 hover:bg-forest-800"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <DietaryBadge diet={item.diet} showLabel />
                  <span className="font-display text-xl font-bold text-gold-300 tabular-nums">
                    {formatINR(item.price)}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-cream-50 group-hover:text-gold-200">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-cream-200/75">
                  {item.detail}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gold-300/90 transition-transform group-hover:translate-x-1">
                <span>View in menu</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
