import type { DietType } from '../data/menu';

interface OrnamentProps {
  tone?: 'gold' | 'forest' | 'cream';
  className?: string;
}

export function OrnamentDivider({ tone = 'gold', className = '' }: OrnamentProps) {
  const lineClass =
    tone === 'cream'
      ? 'from-transparent via-gold-300/70 to-transparent'
      : tone === 'forest'
        ? 'from-transparent via-forest-700/50 to-transparent'
        : 'from-transparent via-gold-500/70 to-transparent';

  const diamondClass =
    tone === 'cream'
      ? 'border-gold-300 bg-gold-300/20'
      : tone === 'forest'
        ? 'border-forest-700 bg-forest-700/15'
        : 'border-gold-500 bg-gold-500/20';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-12 sm:w-16 bg-gradient-to-r ${lineClass}`} />
      <span className={`h-2 w-2 rotate-45 border ${diamondClass}`} />
      <span className={`h-2.5 w-2.5 rotate-45 border-2 ${diamondClass}`} />
      <span className={`h-2 w-2 rotate-45 border ${diamondClass}`} />
      <span className={`h-px w-12 sm:w-16 bg-gradient-to-r ${lineClass}`} />
    </div>
  );
}

interface CrestProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function GeethaCrest({ size = 'md', className = '' }: CrestProps) {
  const dims =
    size === 'sm'
      ? 'h-9 w-9 text-lg rounded-lg'
      : size === 'lg'
        ? 'h-14 w-14 text-3xl rounded-2xl'
        : 'h-11 w-11 text-2xl rounded-xl';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center border border-gold-400/70 bg-forest-900 font-display font-bold text-gold-300 shadow-inner ${dims} ${className}`}
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute inset-1 rounded-[inherit] border border-gold-400/30" />
      <span className="leading-none">G</span>
    </div>
  );
}

interface DietaryBadgeProps {
  diet: DietType;
  showLabel?: boolean;
}

export function DietaryBadge({ diet, showLabel = false }: DietaryBadgeProps) {
  const isVeg = diet === 'veg';
  const isEgg = diet === 'egg';

  const borderColor = isVeg ? 'border-veg' : isEgg ? 'border-amber-600' : 'border-nonveg';
  const dotColor = isVeg ? 'bg-veg' : isEgg ? 'bg-amber-600' : 'bg-nonveg';
  const label = isVeg ? 'Veg' : isEgg ? 'Egg' : 'Non-Veg';

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5" title={label}>
      <span
        className={`flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border-[1.5px] ${borderColor}`}
        aria-label={label}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      </span>
      {showLabel && (
        <span className="text-[11px] font-semibold uppercase tracking-wider text-espresso-500">
          {label}
        </span>
      )}
    </span>
  );
}
