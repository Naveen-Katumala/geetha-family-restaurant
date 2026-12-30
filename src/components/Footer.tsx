import { ArrowUp, Compass, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, RESTAURANT } from '../config/restaurant';
import { GeethaCrest } from './Ornament';

interface FooterProps {
  onSelectMenuCategory: (categoryId: string) => void;
}

const MENU_SHORTCUTS = [
  { label: 'Biryanis Non Veg', id: 'biryanis-non-veg' },
  { label: 'Mutton Biryani', id: 'mutton-biryani' },
  { label: 'Biryanis Veg', id: 'biryanis-veg' },
  { label: 'Chicken Curries', id: 'chicken-curries' },
  { label: 'Sea Food Curries', id: 'sea-food-curries' },
  { label: 'Curries (Veg)', id: 'curries-veg' },
];

export function Footer({ onSelectMenuCategory }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-forest-950 text-cream-100 border-t border-gold-500/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3.5">
              <GeethaCrest size="lg" />
              <div>
                <p className="font-display text-xl font-bold text-cream-50">
                  {RESTAURANT.name}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                  {RESTAURANT.tagline}
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-200/75">
              Home of <strong className="font-semibold text-cream-50">{RESTAURANT.gardenName}</strong>{' '}
              — open-air family dining, expressive mural artistry, biryanis, curries,
              and party garden gatherings.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {RESTAURANT.offerings.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gold-400/25 bg-forest-900/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-200/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-base font-bold text-gold-300">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream-200/80 transition hover:text-gold-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Shortcuts */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-base font-bold text-gold-300">
              Menu Sections
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MENU_SHORTCUTS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectMenuCategory(item.id)}
                    className="text-left text-cream-200/80 transition hover:text-gold-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-base font-bold text-gold-300">
              Contact Details
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-cream-200/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                {RESTAURANT.phoneDisplay ? (
                  <a
                    href={`tel:${RESTAURANT.phone}`}
                    className="hover:text-gold-300"
                  >
                    {RESTAURANT.phoneDisplay}
                  </a>
                ) : (
                  <span>Phone: To be confirmed by owner</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>
                  {RESTAURANT.address}
                </span>
              </li>
            </ul>

            <a
              href={RESTAURANT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold-400/45 bg-forest-900 px-4 py-2 text-xs font-semibold text-gold-200 transition hover:bg-gold-500 hover:text-forest-950"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Find on Google Maps</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold-400/15 pt-6 text-xs text-cream-200/65 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {RESTAURANT.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-forest-900/70 px-4 py-1.5 font-semibold text-gold-200 transition hover:border-gold-300 hover:text-gold-300"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
