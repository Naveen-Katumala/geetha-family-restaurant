import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { NAV_LINKS, RESTAURANT } from '../config/restaurant';
import { GeethaCrest } from './Ornament';

interface NavbarProps {
  onCallAction: () => void;
}

export function Navbar({ onCallAction }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const sectionIds = ['home', 'about', 'menu', 'gallery', 'contact'];
      const offset = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= offset) {
          setActiveHash(`#${sectionIds[i]}`);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCall = () => {
    setMobileOpen(false);
    if (RESTAURANT.phone) {
      window.location.href = `tel:${RESTAURANT.phone}`;
    } else {
      onCallAction();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold-500/25 bg-forest-900/95 py-2.5 shadow-warm-lg backdrop-blur-md'
          : 'border-b border-gold-400/15 bg-forest-950/90 py-3.5 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-lg"
          aria-label={`${RESTAURANT.name} home`}
        >
          <GeethaCrest
            size="md"
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-wide text-cream-50 sm:text-xl">
              {RESTAURANT.shortName}
              <span className="hidden text-gold-300 sm:inline"> Family</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300/90 sm:text-[11px]">
              {RESTAURANT.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-gold-300'
                    : 'text-cream-100/85 hover:text-gold-200'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-gold-400 transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCall}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/60 bg-gold-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-forest-950 shadow-gold transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 sm:px-5 sm:py-2.5 sm:text-xs"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call Now</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/35 bg-forest-800/80 text-cream-100 transition hover:border-gold-400 hover:text-gold-300 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden border-t border-gold-400/20 bg-forest-950/98 transition-all duration-300 ease-out lg:hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                  isActive
                    ? 'bg-forest-800 text-gold-300 border border-gold-500/30'
                    : 'text-cream-100/90 hover:bg-forest-800/60 hover:text-gold-200'
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="h-2 w-2 rounded-full bg-gold-400" />}
              </a>
            );
          })}
          <div className="mt-2 pt-3 border-t border-gold-400/15">
            <a
              href={RESTAURANT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="flex w-full items-center justify-center rounded-xl border border-gold-400/40 bg-forest-800/70 px-4 py-2.5 text-sm font-semibold text-gold-200 transition hover:bg-forest-800"
            >
              Get Google Maps Directions
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
