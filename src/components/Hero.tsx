import { ArrowDownRight, Compass, Sparkles, Trees, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT } from '../config/restaurant';
import { TOTAL_MENU_ITEMS } from '../data/menu';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-forest-pattern pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Decorative soft ambient glows */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-forest-600/35 blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle golden side frame accent */}
      <div
        className="pointer-events-none absolute inset-x-4 top-24 bottom-6 hidden rounded-3xl border border-gold-400/15 lg:block xl:inset-x-8"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-900/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300 shadow-inner">
            <Sparkles className="h-3.5 w-3.5 text-gold-400" />
            <span>{RESTAURANT.tagline}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-cream-50 sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
            Geetha Family{' '}
            <span className="italic font-medium text-gold-300">Restaurant</span>
          </h1>

          <p className="mt-3 font-accent text-xl italic tracking-wide text-gold-200/90 sm:text-2xl">
            &amp; {RESTAURANT.gardenName} — Open-Air Dining &amp; Celebrations
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream-100/80 sm:text-lg lg:mx-0">
            Gather with family and friends beneath open skies for aromatic biryanis,
            rich Indian curries, signature thalis, and warm hospitality surrounded by
            hand-painted murals and vibrant garden seating.
          </p>

          {/* Storefront verified offering chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {RESTAURANT.offerings.map((item) => (
              <span
                key={item}
                className="rounded-full border border-cream-100/20 bg-forest-900/55 px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-cream-100/90"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
            <a
              href="#menu"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-forest-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400 sm:w-auto"
            >
              <UtensilsCrossed className="h-4 w-4" />
              <span>Explore Menu</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#gallery"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-400/50 bg-forest-900/50 px-6 py-3.5 text-sm font-semibold tracking-wide text-cream-50 transition-all duration-300 hover:border-gold-300 hover:bg-forest-800/80 sm:w-auto"
            >
              <Trees className="h-4 w-4 text-gold-300" />
              <span>View Garden &amp; Gallery</span>
            </a>
          </div>

          {/* Grounded quick facts (strictly from real supplied files) */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-gold-400/20 pt-6 sm:gap-6">
            <div>
              <p className="font-display text-2xl font-bold text-gold-300 tabular-nums sm:text-3xl">
                {TOTAL_MENU_ITEMS}
              </p>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-cream-200/75 sm:text-xs">
                Menu Dishes Listed
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-gold-300 tabular-nums sm:text-3xl">
                8
              </p>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-cream-200/75 sm:text-xs">
                Menu Categories
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-gold-300 sm:text-3xl">
                Open-Air
              </p>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-cream-200/75 sm:text-xs">
                Party Gardens
              </p>
            </div>
          </div>
        </div>

        {/* Right Editorial Collage (frames real 743px photos crisply!) */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            {/* Golden corner frame offset */}
            <div
              className="pointer-events-none absolute -top-3 -right-3 hidden h-full w-full rounded-3xl border border-gold-400/40 sm:block"
              aria-hidden="true"
            />

            {/* Main hero photograph */}
            <figure className="relative overflow-hidden rounded-3xl border-2 border-gold-400/45 bg-forest-900 shadow-warm-lg">
              <img
                src="/images/exterior.jpg"
                alt="Geetha Family Restaurant front exterior building with Energy and Taste signage and hummingbird mural"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                loading="eager"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-forest-950/90 via-forest-950/55 to-transparent px-5 pt-10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300">
                    NH 167AG · Sattenapalle
                  </p>
                  <p className="font-display text-base font-semibold text-cream-50 sm:text-lg">
                    Geetha Family Restaurant
                  </p>
                </div>
                <a
                  href={RESTAURANT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-300/60 bg-forest-900/80 text-gold-300 transition hover:bg-gold-500 hover:text-forest-950"
                  title="Find Geetha Family Restaurant in Sattenapalle on Google Maps"
                  aria-label="Open Google Maps"
                >
                  <Compass className="h-4 w-4" />
                </a>
              </figcaption>
            </figure>

            {/* Secondary crisp inset cards */}
            <div className="mt-4 grid grid-cols-2 gap-4">
              <figure className="group overflow-hidden rounded-2xl border border-gold-400/35 bg-forest-900 shadow-warm">
                <div className="overflow-hidden">
                  <img
                    src="/images/garden-dining.jpg"
                    alt="Geetha Gardens open-air dining area with circular raised platforms and granite round tables"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="eager"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-xs font-medium text-cream-100/90">
                  Geetha Gardens Seating
                </figcaption>
              </figure>

              <figure className="group overflow-hidden rounded-2xl border border-gold-400/35 bg-forest-900 shadow-warm">
                <div className="overflow-hidden">
                  <img
                    src="/images/dining-experience.jpg"
                    alt="Family dining with naan and curry served in copper bowl at Geetha Gardens"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="eager"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-xs font-medium text-cream-100/90">
                  Copper Handi Dining
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
