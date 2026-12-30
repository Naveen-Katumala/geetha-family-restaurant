import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  Map as MapIcon,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Satellite,
  Send,
} from 'lucide-react';
import { RESTAURANT } from '../config/restaurant';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { OrnamentDivider } from './Ornament';

interface ContactSectionProps {
  highlightCallNote?: boolean;
}

interface InquiryFormState {
  name: string;
  contact: string;
  guests: string;
  occasion: string;
  date: string;
  message: string;
}

const INITIAL_FORM: InquiryFormState = {
  name: '',
  contact: '',
  guests: '4–6 Guests',
  occasion: 'Family Dinner',
  date: '',
  message: '',
};

export function ContactSection({ highlightCallNote = false }: ContactSectionProps) {
  const { ref, visible } = useScrollReveal();
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [mapView, setMapView] = useState<'interactive' | 'snapshot'>('interactive');

  const hasPhone = Boolean(RESTAURANT.phone);
  const hasWhatsapp = Boolean(RESTAURANT.whatsapp);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative bg-cream-200/75 py-20 sm:py-24 lg:py-28 border-t border-cream-400/50"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-gold-700">
            <MapPin className="h-4 w-4 text-forest-700" />
            <span>Visit &amp; Connect</span>
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-forest-900 sm:text-4xl lg:text-5xl">
            Plan Your <span className="italic font-medium text-gold-700">Visit</span>
          </h2>
          <OrnamentDivider className="my-5" />
          <p className="text-base leading-relaxed text-espresso-600 sm:text-lg">
            Find us on <strong className="font-semibold text-espresso-800">NH 167AG, Sattenapalle</strong>{' '}
            for family dining, Geetha Gardens seating, and party garden gatherings.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Forest-green Contact Card */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-gold-500/35 bg-forest-900 p-7 text-cream-50 shadow-warm-lg sm:p-9 lg:col-span-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-300">
                {RESTAURANT.name}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                {RESTAURANT.gardenName} &amp; Dining
              </h3>
              <p className="mt-1 text-xs font-medium text-gold-200/85">
                {RESTAURANT.addressLocal}
              </p>
              <p className="mt-2 text-sm text-cream-200/80">
                Indian · Chinese · Tandoori · Party Gardens · Games
              </p>

              <div className="mt-7 space-y-4">
                {/* Address */}
                <div className="flex items-start gap-4 rounded-2xl border border-gold-400/25 bg-forest-800/65 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/20 text-gold-300">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      Address &amp; Landmark
                    </p>
                    <p className="mt-0.5 text-sm font-semibold leading-relaxed text-cream-50">
                      {RESTAURANT.address}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-cream-200/75">
                      {RESTAURANT.addressNote}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div
                  className={`flex items-start gap-4 rounded-2xl border p-4 transition-all ${
                    highlightCallNote
                      ? 'border-gold-300 bg-forest-800 ring-2 ring-gold-400/50'
                      : 'border-gold-400/20 bg-forest-800/60'
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/20 text-gold-300">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      Phone Number
                    </p>
                    {RESTAURANT.phoneDisplay ? (
                      <a
                        href={`tel:${RESTAURANT.phone}`}
                        className="mt-0.5 block text-base font-semibold text-cream-50 hover:text-gold-200"
                      >
                        {RESTAURANT.phoneDisplay}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-cream-200/85">
                        Not provided yet — add your official phone number in{' '}
                        <code className="rounded bg-forest-950/70 px-1.5 py-0.5 text-[11px] text-gold-200">
                          src/config/restaurant.ts
                        </code>
                        .
                      </p>
                    )}
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4 rounded-2xl border border-gold-400/20 bg-forest-800/60 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/20 text-gold-300">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      Opening Hours
                    </p>
                    {RESTAURANT.hours ? (
                      <p className="mt-0.5 text-sm text-cream-100">{RESTAURANT.hours}</p>
                    ) : (
                      <p className="mt-0.5 text-sm text-cream-200/85">
                        To be confirmed by the owner before launch.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3">
              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-forest-950 shadow-gold transition hover:bg-gold-400"
              >
                <Navigation className="h-4 w-4" />
                <span>Google Maps Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                {hasPhone ? (
                  <a
                    href={`tel:${RESTAURANT.phone}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/45 bg-forest-800/80 px-4 py-2.5 text-xs font-semibold text-cream-50 transition hover:border-gold-300 hover:bg-forest-800"
                  >
                    <Phone className="h-4 w-4 text-gold-300" />
                    <span>Call Now</span>
                  </a>
                ) : (
                  <a
                    href="#inquiry-form"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/35 bg-forest-800/60 px-4 py-2.5 text-xs font-semibold text-cream-100 transition hover:border-gold-300 hover:bg-forest-800"
                  >
                    <Phone className="h-4 w-4 text-gold-300" />
                    <span>Request Callback</span>
                  </a>
                )}

                {hasWhatsapp ? (
                  <a
                    href={`https://wa.me/${RESTAURANT.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/45 bg-forest-800/80 px-4 py-2.5 text-xs font-semibold text-cream-50 transition hover:border-gold-300 hover:bg-forest-800"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-300" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <a
                    href="#inquiry-form"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/35 bg-forest-800/60 px-4 py-2.5 text-xs font-semibold text-cream-100 transition hover:border-gold-300 hover:bg-forest-800"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-300" />
                    <span>Send Inquiry</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Interactive Inquiry Card */}
          <div
            id="inquiry-form"
            className="flex flex-col rounded-3xl border border-gold-500/30 bg-cream-50 p-7 shadow-warm sm:p-9 lg:col-span-7"
          >
            <div className="mb-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold-700">
                Table &amp; Party Garden Inquiry
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-forest-900 sm:text-3xl">
                Plan a Family Meal or Celebration
              </h3>
              <p className="mt-1.5 text-sm text-espresso-600">
                Share your dining details below. Ready to connect directly to the
                restaurant&apos;s WhatsApp or phone once added.
              </p>
            </div>

            {submitted ? (
              <div className="my-auto rounded-2xl border border-forest-700/25 bg-forest-50 p-7 text-center animate-fade-in">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-800 text-gold-300">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h4 className="mt-4 font-display text-2xl font-bold text-forest-900">
                  Inquiry Prepared
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-espresso-600">
                  Thank you, <strong>{form.name}</strong>. Your{' '}
                  <strong>{form.occasion}</strong> inquiry for{' '}
                  <strong>{form.guests}</strong>
                  {form.date ? ` on ${form.date}` : ''} has been formatted in this demo.
                  Once the owner&apos;s phone/WhatsApp is connected, this form will send
                  directly to the restaurant.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setSubmitted(false);
                  }}
                  className="mt-6 rounded-full bg-forest-800 px-6 py-2.5 text-sm font-semibold text-cream-50 transition hover:bg-forest-900"
                >
                  Prepare Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-espresso-700"
                  >
                    Your Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-cream-400 bg-cream-100/60 px-4 py-3 text-sm text-espresso-800 placeholder:text-espresso-400 focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-contact"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-espresso-700"
                  >
                    Phone or Email *
                  </label>
                  <input
                    id="inq-contact"
                    type="text"
                    required
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    placeholder="Your contact number or email"
                    className="w-full rounded-xl border border-cream-400 bg-cream-100/60 px-4 py-3 text-sm text-espresso-800 placeholder:text-espresso-400 focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-occasion"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-espresso-700"
                  >
                    Occasion
                  </label>
                  <select
                    id="inq-occasion"
                    value={form.occasion}
                    onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                    className="w-full rounded-xl border border-cream-400 bg-cream-100/60 px-4 py-3 text-sm text-espresso-800 focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                  >
                    <option>Family Dinner</option>
                    <option>Geetha Gardens Seating</option>
                    <option>Birthday / Celebration</option>
                    <option>Group / Party Garden Booking</option>
                    <option>Takeaway / Family Pack Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-guests"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-espresso-700"
                  >
                    Guest Count
                  </label>
                  <select
                    id="inq-guests"
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full rounded-xl border border-cream-400 bg-cream-100/60 px-4 py-3 text-sm text-espresso-800 focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                  >
                    <option>2–3 Guests</option>
                    <option>4–6 Guests</option>
                    <option>7–12 Guests</option>
                    <option>12–25 Guests</option>
                    <option>25+ Guests (Party Garden)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="inq-date"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-espresso-700"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="inq-date"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-cream-400 bg-cream-100/60 px-4 py-3 text-sm text-espresso-800 focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="inq-message"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-espresso-700"
                  >
                    Notes or Dish Requests
                  </label>
                  <textarea
                    id="inq-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Preferred seating (Indoor or Geetha Gardens), menu notes, or party requirements..."
                    className="w-full resize-none rounded-xl border border-cream-400 bg-cream-100/60 px-4 py-3 text-sm text-espresso-800 placeholder:text-espresso-400 focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-700/15"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-espresso-500">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-700" />
                    <span>
                      Demo mode: no data leaves your browser until connected to a live contact channel.
                    </span>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest-800 px-7 py-3 text-sm font-bold uppercase tracking-wider text-cream-50 shadow-warm transition hover:bg-forest-900"
                  >
                    <Send className="h-4 w-4 text-gold-300" />
                    <span>Submit Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Full-Width Google Maps Location Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border-2 border-gold-500/35 bg-cream-50 shadow-warm-lg">
          <div className="flex flex-col gap-4 border-b border-cream-300 bg-forest-900 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/20 text-gold-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-cream-50 sm:text-xl">
                  Location Map — {RESTAURANT.city}
                </h3>
                <p className="text-xs text-gold-200/90">
                  {RESTAURANT.address}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full border border-gold-400/30 bg-forest-950/70 p-1">
                <button
                  type="button"
                  onClick={() => setMapView('interactive')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    mapView === 'interactive'
                      ? 'bg-gold-500 text-forest-950'
                      : 'text-cream-100/80 hover:text-gold-200'
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" />
                  <span>Live Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMapView('snapshot')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    mapView === 'snapshot'
                      ? 'bg-gold-500 text-forest-950'
                      : 'text-cream-100/80 hover:text-gold-200'
                  }`}
                >
                  <Satellite className="h-3.5 w-3.5" />
                  <span>Satellite Pin</span>
                </button>
              </div>

              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-forest-800 px-4 py-2 text-xs font-semibold text-gold-200 transition hover:bg-gold-500 hover:text-forest-950"
              >
                <span>Open Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full bg-forest-950 sm:aspect-[21/9]">
            {mapView === 'interactive' ? (
              <iframe
                title="Geetha Family Restaurant, NH 167AG, Sattenapalle Google Maps location"
                src={RESTAURANT.mapsEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full w-full"
                title="Click to open location in Google Maps"
              >
                <img
                  src={RESTAURANT.mapSnapshot}
                  alt="Satellite map showing Geetha Family Restaurant pinned on NH 167AG near Nirmala Nagar in Sattenapalle"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.01]"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-forest-950/90 via-forest-950/45 to-transparent px-5 pt-10 pb-4">
                  <span className="text-xs font-semibold text-cream-50 sm:text-sm">
                    Pinned on NH 167AG, Near Nirmala Nagar, Sattenapalle
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-950">
                    <span>Directions</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
