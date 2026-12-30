/**
 * Centralized restaurant profile & contact details.
 *
 * Verified from the supplied project photographs and Google Maps satellite screenshot.
 * Fields set to `null` were not present in the provided files — the owner
 * can enter their exact phone number, WhatsApp number, and opening hours here
 * to activate direct dialing and WhatsApp actions immediately.
 */
export const RESTAURANT = {
  name: 'Geetha Family Restaurant',
  shortName: 'Geetha',
  gardenName: 'Geetha Gardens',
  tagline: 'Energy and Taste',
  offerings: ['Indian', 'Chinese', 'Tandoori', 'Party Gardens', 'Games'] as const,
  /** Enter phone with country code, e.g. '+919876543210' */
  phone: null as string | null,
  /** Enter human-readable phone number, e.g. '+91 98765 43210' */
  phoneDisplay: null as string | null,
  /** Enter WhatsApp digits without +, e.g. '919876543210' */
  whatsapp: null as string | null,
  /** Location verified from the supplied Google Maps satellite image */
  address: 'NH 167AG, Near Nirmala Nagar, Sattenapalle, Andhra Pradesh',
  addressNote: 'On NH 167AG, just northwest of Spice of Palnadu & near the fuel station in Sattenapalle.',
  addressLocal: 'గీత ఫ్యామిలీ రెస్టారెంట్ · సత్తెనపల్లి',
  city: 'Sattenapalle',
  /** Enter opening hours when confirmed by the owner */
  hours: null as string | null,
  /** Direct Google Maps search link matching the exact pin in the provided screenshot */
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Geeta+family+restaurant,+NH+167AG,+Sattenapalle,+Andhra+Pradesh',
  /** Embedded Google Maps URL (satellite view centered on the Sattenapalle NH 167AG pin) */
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Geeta+family+restaurant,+Sattenapalle,+Andhra+Pradesh&t=h&z=15&ie=UTF8&iwloc=&output=embed',
  /** Snapshot image of the supplied Google Maps pin */
  mapSnapshot: '/images/location-map.jpg',
  /** Optional email address */
  email: null as string | null,
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;
