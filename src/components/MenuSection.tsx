import { useMemo, useState } from 'react';
import {
  BookOpen,
  Image as ImageIcon,
  Info,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  formatINR,
  MENU_CATEGORIES,
  TOTAL_MENU_ITEMS,
  type MenuItem,
} from '../data/menu';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { DietaryBadge, OrnamentDivider } from './Ornament';

type DietFilter = 'all' | 'veg' | 'non-veg' | 'specials';
type ViewMode = 'digital' | 'cards';

interface MenuSectionProps {
  selectedCategoryId: string;
  onCategoryChange: (id: string) => void;
  onOpenMenuPhoto: (photoId: string) => void;
}

const MENU_PHOTO_CARDS = [
  {
    id: 'menu-biryanis',
    src: '/images/menu-biryanis.jpg',
    title: 'Biryanis & Thalis Menu Card',
    subtitle: 'Biryanis Non Veg · Mutton Biryani · Biryanis Veg · Geetha Special Thalis',
  },
  {
    id: 'menu-curries',
    src: '/images/menu-curries.jpg',
    title: 'Fries & Curries Menu Card',
    subtitle: 'Chicken Curries · Mutton Curries · Egg Curries · Sea Food Curries · Curries (Veg)',
  },
];

function isSpecialItem(item: MenuItem): boolean {
  return Boolean(
    item.badge ||
      item.name.toLowerCase().includes('thali') ||
      item.name.toLowerCase().includes('family pack')
  );
}

export function MenuSection({
  selectedCategoryId,
  onCategoryChange,
  onOpenMenuPhoto,
}: MenuSectionProps) {
  const { ref, visible } = useScrollReveal(0.06);
  const [viewMode, setViewMode] = useState<ViewMode>('digital');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return MENU_CATEGORIES.filter((cat) =>
      selectedCategoryId === 'all' ? true : cat.id === selectedCategoryId
    )
      .map((cat) => {
        const items = cat.items.filter((item) => {
          if (dietFilter === 'veg' && item.diet !== 'veg') return false;
          if (dietFilter === 'non-veg' && item.diet === 'veg') return false;
          if (dietFilter === 'specials' && !isSpecialItem(item)) return false;
          if (q) {
            const haystack = `${item.name} ${item.description ?? ''} ${cat.title} ${cat.section}`.toLowerCase();
            return haystack.includes(q);
          }
          return true;
        });
        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategoryId, dietFilter, searchQuery]);

  const matchingCount = useMemo(
    () => filteredCategories.reduce((sum, c) => sum + c.items.length, 0),
    [filteredCategories]
  );

  const resetFilters = () => {
    setDietFilter('all');
    setSearchQuery('');
    onCategoryChange('all');
  };

  return (
    <section
      id="menu"
      className="relative bg-cream-200/70 py-20 sm:py-24 lg:py-28 border-b border-cream-400/50"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-gold-700">
            <UtensilsCrossed className="h-4 w-4 text-forest-700" />
            <span>Digital Menu</span>
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest-900 sm:text-4xl lg:text-5xl">
            From Our <span className="italic font-medium text-gold-700">Kitchen</span>
          </h2>
          <OrnamentDivider className="my-5" />
          <p className="text-base leading-relaxed text-espresso-600 sm:text-lg">
            Every dish and price below is transcribed directly from our supplied{' '}
            <strong className="font-semibold text-espresso-800">Biryanis</strong> and{' '}
            <strong className="font-semibold text-espresso-800">Fries &amp; Curries</strong>{' '}
            menu cards — {TOTAL_MENU_ITEMS} authentic dishes across 8 categories.
          </p>
        </div>

        {/* Mode Toggle: Digital Menu vs Original Menu Cards */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-full border border-gold-500/35 bg-cream-50 p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('digital')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition sm:text-sm ${
                viewMode === 'digital'
                  ? 'bg-forest-800 text-gold-200 shadow-sm'
                  : 'text-espresso-600 hover:text-forest-900'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Interactive Menu</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition sm:text-sm ${
                viewMode === 'cards'
                  ? 'bg-forest-800 text-gold-200 shadow-sm'
                  : 'text-espresso-600 hover:text-forest-900'
              }`}
            >
              <ImageIcon className="h-4 w-4" />
              <span>Original Menu Cards</span>
            </button>
          </div>
        </div>

        {viewMode === 'cards' ? (
          /* Original Photographed Menu Cards View */
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {MENU_PHOTO_CARDS.map((card) => (
              <div
                key={card.id}
                className="group overflow-hidden rounded-3xl border-2 border-gold-500/30 bg-cream-50 shadow-warm transition hover:border-gold-500/60"
              >
                <button
                  type="button"
                  onClick={() => onOpenMenuPhoto(card.id)}
                  className="block w-full overflow-hidden bg-espresso-900/5 text-left"
                >
                  <img
                    src={card.src}
                    alt={card.title}
                    className="w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </button>
                <div className="flex items-center justify-between gap-4 border-t border-cream-300 px-6 py-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-forest-900">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-espresso-500">{card.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenMenuPhoto(card.id)}
                    className="shrink-0 rounded-full border border-forest-800/25 bg-forest-50 px-4 py-2 text-xs font-semibold text-forest-900 transition hover:bg-forest-800 hover:text-cream-50"
                  >
                    Zoom
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Interactive Filterable Digital Menu */
          <>
            {/* Search & Dietary Controls */}
            <div className="mt-10 rounded-3xl border border-gold-500/25 bg-cream-50/95 p-4 shadow-warm sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {/* Search input */}
                <div className="relative w-full lg:max-w-sm">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search biryani, paneer, gongura, prawns..."
                    className="w-full rounded-full border border-cream-400 bg-cream-100/70 py-2.5 pl-11 pr-10 text-sm text-espresso-800 placeholder:text-espresso-400 focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                    aria-label="Search menu dishes"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-espresso-400 hover:bg-cream-300 hover:text-espresso-800"
                      aria-label="Clear search"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Diet Filter Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: 'all', label: 'All Dishes' },
                      { id: 'veg', label: 'Veg Only' },
                      { id: 'non-veg', label: 'Non-Veg & Egg' },
                      { id: 'specials', label: 'Specials & Thalis' },
                    ] as const
                  ).map((option) => {
                    const active = dietFilter === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setDietFilter(option.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                          active
                            ? 'border-forest-800 bg-forest-800 text-cream-50 shadow-sm'
                            : 'border-cream-400 bg-cream-100/60 text-espresso-700 hover:border-gold-500 hover:text-forest-900'
                        }`}
                      >
                        {option.id === 'veg' && <DietaryBadge diet="veg" />}
                        {option.id === 'non-veg' && <DietaryBadge diet="non-veg" />}
                        {option.id === 'specials' && (
                          <Sparkles className="h-3.5 w-3.5 text-gold-400" />
                        )}
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Category Filter Pills (scrollable on mobile) */}
              <div className="mt-4 border-t border-cream-300 pt-4">
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:flex-wrap">
                  <button
                    type="button"
                    onClick={() => onCategoryChange('all')}
                    className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition ${
                      selectedCategoryId === 'all'
                        ? 'bg-gold-500 text-forest-950 shadow-sm'
                        : 'bg-cream-200/80 text-espresso-700 hover:bg-cream-300'
                    }`}
                  >
                    All Categories ({TOTAL_MENU_ITEMS})
                  </button>
                  {MENU_CATEGORIES.map((cat) => {
                    const active = selectedCategoryId === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => onCategoryChange(cat.id)}
                        className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition ${
                          active
                            ? 'bg-gold-500 text-forest-950 shadow-sm'
                            : 'bg-cream-200/80 text-espresso-700 hover:bg-cream-300'
                        }`}
                      >
                        {cat.title} ({cat.items.length})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Result count line */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-espresso-500">
                <span>
                  Showing <strong className="font-semibold text-forest-900">{matchingCount}</strong>{' '}
                  {matchingCount === 1 ? 'dish' : 'dishes'} across{' '}
                  <strong className="font-semibold text-forest-900">
                    {filteredCategories.length}
                  </strong>{' '}
                  {filteredCategories.length === 1 ? 'category' : 'categories'}
                </span>
                {(dietFilter !== 'all' || searchQuery || selectedCategoryId !== 'all') && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="font-semibold text-gold-700 underline underline-offset-2 hover:text-forest-900"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            </div>

            {/* Menu Category Cards Grid */}
            {filteredCategories.length === 0 ? (
              <div className="mt-10 rounded-3xl border border-dashed border-gold-500/45 bg-cream-50 px-6 py-16 text-center">
                <p className="font-display text-2xl font-semibold text-forest-900">
                  No matching dishes found
                </p>
                <p className="mt-2 text-sm text-espresso-600">
                  Try another search term or switch back to all categories.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 rounded-full bg-forest-800 px-6 py-2.5 text-sm font-semibold text-cream-50 transition hover:bg-forest-900"
                >
                  Show Full Menu
                </button>
              </div>
            ) : (
              <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-7">
                {filteredCategories.map((category) => (
                  <article
                    key={category.id}
                    className="flex flex-col overflow-hidden rounded-3xl border border-gold-500/30 bg-cream-50 shadow-warm transition duration-300 hover:border-gold-500/55"
                  >
                    {/* Category Card Header */}
                    <div className="flex items-start justify-between gap-4 border-b border-gold-400/25 bg-forest-900 px-6 py-5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-300">
                          {category.section}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-bold text-cream-50">
                          {category.title}
                        </h3>
                        <p className="mt-1 text-xs text-cream-200/75">{category.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenMenuPhoto(
                            category.section === 'Biryanis' ? 'menu-biryanis' : 'menu-curries'
                          )
                        }
                        className="shrink-0 rounded-full border border-gold-400/35 bg-forest-800/80 px-3 py-1.5 text-[11px] font-semibold text-gold-200 transition hover:border-gold-300 hover:bg-gold-500 hover:text-forest-950"
                        title="View original printed menu photo"
                      >
                        Photo
                      </button>
                    </div>

                    {/* Items List */}
                    <ul className="divide-y divide-cream-200 px-5 py-3 sm:px-6">
                      {category.items.map((item) => (
                        <li
                          key={item.id}
                          className="py-3.5 transition-colors hover:bg-cream-100/70 -mx-2 px-2 rounded-xl"
                        >
                          <div className="flex items-baseline gap-2">
                            <span className="mt-1 shrink-0 self-start">
                              <DietaryBadge diet={item.diet} />
                            </span>

                            <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-1">
                              <span className="text-sm font-semibold text-espresso-800 sm:text-[15px]">
                                {item.name}
                              </span>
                              {item.badge && (
                                <span className="inline-flex items-center rounded-full border border-gold-500/40 bg-gold-100/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-700">
                                  {item.badge}
                                </span>
                              )}
                            </div>

                            <span className="menu-leader hidden sm:block" aria-hidden="true" />

                            {item.price !== null ? (
                              <span className="shrink-0 font-display text-base font-bold text-forest-800 tabular-nums sm:text-lg">
                                {formatINR(item.price)}
                              </span>
                            ) : (
                              <span className="shrink-0 rounded-full border border-cream-400 bg-cream-200/80 px-2.5 py-0.5 text-[11px] font-medium text-espresso-600">
                                Ask at counter
                              </span>
                            )}
                          </div>

                          {item.description && (
                            <p className="mt-1.5 pl-5 text-xs leading-relaxed text-espresso-500">
                              {item.description}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>

                    {category.footnote && (
                      <div className="mt-auto border-t border-cream-300 bg-cream-100/80 px-6 py-3.5">
                        <p className="flex items-start gap-2 text-xs leading-relaxed text-espresso-600">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700" />
                          <span>{category.footnote}</span>
                        </p>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* Honest menu scope notice */}
            <div className="mt-10 rounded-2xl border border-gold-500/30 bg-cream-50/90 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-forest-800 text-gold-300">
                  <Info className="h-4 w-4" />
                </span>
                <div>
                  <h4 className="font-display text-base font-bold text-forest-900">
                    More Offerings at the Restaurant
                  </h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-espresso-600 sm:text-sm">
                    Our exterior signage also highlights <strong>Chinese</strong> and{' '}
                    <strong>Tandoori</strong> dishes alongside Indian cuisine. Only the
                    supplied Biryanis and Fries &amp; Curries menu pages are listed digitally
                    above — please verify any additional items and trimmed Veg Curry prices
                    directly at the restaurant.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className="mt-4 shrink-0 rounded-full border border-forest-800/25 bg-cream-100 px-4 py-2 text-xs font-semibold text-forest-900 transition hover:bg-forest-800 hover:text-cream-50 sm:mt-0"
              >
                Inspect Menu Photos
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
