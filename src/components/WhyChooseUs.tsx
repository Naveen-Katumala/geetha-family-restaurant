import {
  ChefHat,
  Flame,
  Gamepad2,
  Palette,
  Sparkles,
  Trees,
  Users,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { OrnamentDivider } from './Ornament';

const HIGHLIGHTS = [
  {
    icon: Trees,
    title: 'Open-Air Geetha Gardens',
    description:
      'Circular raised dining platforms fitted with granite round tables, vibrant chairs, palm trees, and mural-lined walls for relaxed outdoor meals.',
  },
  {
    icon: Flame,
    title: 'Indian, Chinese & Tandoori',
    description:
      'A multi-cuisine family destination highlighted on our storefront signage, paired with our digital Biryanis, Thalis, and Curries menu.',
  },
  {
    icon: ChefHat,
    title: 'Signature Regional Biryanis',
    description:
      'Dedicated menu varieties including Chicken Gongura Biryani, Ulavacharu Chicken Biryani, Chicken & Mutton Pot Biryanis, and Prawns Biryani.',
  },
  {
    icon: Users,
    title: 'Family Packs & Complete Thalis',
    description:
      'Designed for group dining with the Chicken Family Pack Biryani, Geetha Spl Non Veg Thali, and Geetha Spl Veg Thali.',
  },
  {
    icon: Gamepad2,
    title: 'Party Gardens & Games',
    description:
      'Space thoughtfully designated for gatherings, celebrations, and family outings with Party Gardens and Games featured at the venue.',
  },
  {
    icon: Palette,
    title: 'Expressive Hand-Painted Art',
    description:
      'Distinctive hummingbird, roaring lion, and bamboo murals throughout the premises, complemented by a dual-basin granite wash area.',
  },
];

export function WhyChooseUs() {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="relative bg-heritage-pattern py-20 sm:py-24 lg:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-gold-700">
            <Sparkles className="h-4 w-4 text-forest-700" />
            <span>Why Choose Us</span>
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest-900 sm:text-4xl lg:text-5xl">
            Crafted for <span className="italic font-medium text-gold-700">Memorable</span>{' '}
            Dining
          </h2>
          <OrnamentDivider className="my-5" />
          <p className="text-base leading-relaxed text-espresso-600 sm:text-lg">
            Every highlight below reflects what you genuinely see on our menu cards,
            storefront, and garden premises.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group relative flex flex-col rounded-3xl border border-gold-500/25 bg-cream-50 p-7 shadow-warm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60"
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-400/35 bg-forest-900 text-gold-300 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-forest-950">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-xl font-bold text-forest-900">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-espresso-600">
                {description}
              </p>
              <span
                className="mt-6 block h-0.5 w-12 rounded-full bg-gold-500/50 transition-all duration-300 group-hover:w-20 group-hover:bg-forest-800"
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
