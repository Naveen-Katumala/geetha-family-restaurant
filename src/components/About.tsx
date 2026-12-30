import { Flame, Gamepad2, PartyPopper, Trees, Utensils } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { OrnamentDivider } from './Ornament';

const OFFERING_DETAILS = [
  { label: 'Indian', icon: Utensils },
  { label: 'Chinese', icon: Flame },
  { label: 'Tandoori', icon: Flame },
  { label: 'Party Gardens', icon: PartyPopper },
  { label: 'Games', icon: Gamepad2 },
];

export function About() {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      id="about"
      className="relative bg-heritage-pattern py-20 sm:py-24 lg:py-28"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Arched Editorial Gallery */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-5 items-end">
              {/* Tall arched lion mural */}
              <div className="col-span-7">
                <figure className="group overflow-hidden arch-frame rounded-b-3xl border-2 border-gold-500/40 bg-forest-900 shadow-warm-lg">
                  <img
                    src="/images/lion-mural.jpg"
                    alt="Signature roaring lion wall mural inside Geetha Family Restaurant"
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <figcaption className="bg-forest-900 px-4 py-3 text-center">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                      Interior Artwork
                    </p>
                    <p className="mt-0.5 font-display text-sm font-medium text-cream-50">
                      Signature Lion Wall Mural
                    </p>
                  </figcaption>
                </figure>
              </div>

              {/* Stacked right column: Garden Gate & Bamboo interior */}
              <div className="col-span-5 flex flex-col gap-4 sm:gap-5">
                <figure className="group overflow-hidden rounded-2xl border border-gold-500/40 bg-cream-50 shadow-warm">
                  <img
                    src="/images/garden-gate.jpg"
                    alt="Geetha Gardens wooden emblem entrance gate"
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <figcaption className="px-3 py-2 text-center text-[11px] font-semibold text-forest-800">
                    Geetha Gardens Gate
                  </figcaption>
                </figure>

                <figure className="group overflow-hidden rounded-2xl border border-gold-500/40 bg-cream-50 shadow-warm">
                  <img
                    src="/images/bamboo-interior.jpg"
                    alt="Hand-painted green bamboo mural wall with dual marble washbasins"
                    className="aspect-[4/4] w-full object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <figcaption className="px-3 py-2 text-center text-[11px] font-semibold text-forest-800">
                    Bamboo Wall &amp; Wash Area
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-gold-700">
              <Trees className="h-4 w-4 text-forest-700" />
              <span>About Our Restaurant</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-forest-900 sm:text-4xl lg:text-[2.65rem]">
              Where Families Gather for{' '}
              <span className="italic font-medium text-gold-700">Energy and Taste</span>
            </h2>

            <OrnamentDivider className="mt-5 mb-6 justify-start" />

            <p className="text-base leading-relaxed text-espresso-600 sm:text-lg">
              Designed as a welcoming destination for families, friends, and celebratory
              groups, <strong className="font-semibold text-espresso-800">Geetha Family Restaurant</strong>{' '}
              blends expressive indoor mural artistry with the relaxed charm of{' '}
              <strong className="font-semibold text-espresso-800">Geetha Gardens</strong> —
              our spacious open-air dining lawn.
            </p>

            <p className="mt-4 text-base leading-relaxed text-espresso-600">
              From hand-painted hummingbird, roaring lion, and green bamboo murals to
              circular granite garden tables framed by palm trees and colorful seating,
              every corner is arranged for unhurried meals and lively togetherness.
            </p>

            {/* Offerings straight from the storefront sign */}
            <div className="mt-8 rounded-2xl border border-gold-500/30 bg-cream-50/90 p-5 shadow-sm sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest-800">
                Featured on Our Storefront
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {OFFERING_DETAILS.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-xl border border-forest-800/10 bg-forest-50/70 px-3 py-2.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-forest-800 text-gold-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold text-forest-900 sm:text-sm">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex items-center justify-center rounded-full bg-forest-800 px-6 py-3 text-sm font-semibold text-cream-50 shadow-warm transition hover:bg-forest-900"
              >
                Browse Digital Menu
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-forest-800/30 px-6 py-3 text-sm font-semibold text-forest-900 transition hover:border-gold-600 hover:text-gold-700"
              >
                Party Garden Inquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
