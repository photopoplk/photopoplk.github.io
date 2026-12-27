/**
 * Loads src/config.yaml at build time and exposes it as a typed object.
 *
 * Everything editable on the site lives in config.yaml — this module is only
 * the bridge. Add a field there, add it to the interfaces here, and it becomes
 * available to every page as `config.*`.
 */
// `?raw` inlines the YAML text at build time. Reading it from disk at runtime
// would break once this module is bundled into dist/.
import rawConfig from '../config.yaml?raw';
import rawSi from '../i18n/config.si.yaml?raw';
import rawTa from '../i18n/config.ta.yaml?raw';
import { load } from 'js-yaml';
import type { Lang } from '../i18n';

export interface Package {
  id: string;
  name: string;
  price: number;
  duration: string;
  tagline: string;
  target_audience: string;
  featured: boolean;
  features: string[];
  /** Wedding packages: the guest band, e.g. "Up to 100 guests". */
  guests?: string;
}

/** The "Custom" card on /packages. Never carries a price. */
export interface CustomPackage {
  id: string;
  name: string;
  tagline: string;
  description: string;
  examples: string[];
  cta: string;
}

export interface DigitalPackage {
  id: string;
  name: string;
  tagline: string;
  price: number;
  price_label: string;
  extra_hour: number;
  description: string;
  features: string[];
  rules: string[];
  cta: string;
}

export interface PrintPolicy {
  summary: string;
  extra_copies: string;
}

/** true = included, false = not included, string = short label (e.g. "Optional") */
export type ComparisonValue = boolean | string;

export interface ComparisonRow {
  feature: string;
  silver: ComparisonValue;
  gold: ComparisonValue;
  platinum: ComparisonValue;
  diamond: ComparisonValue;
}

export interface Addon {
  name: string;
  description: string;
  price: number;
  per?: string;
  /** Show the price as "from LKR X" (it varies by package). */
  from?: boolean;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  event: string;
  quote: string;
  rating: number;
  date: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Path inside src/assets/photos, e.g. "team/member-1". */
  photo: string;
}

export interface Step {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface TitledBlock {
  title: string;
  description: string;
}

/** One question on the /book form, mirroring a question in the Google Form. */
export interface FormField {
  /** Google's entry ID — the number in the field's `entry.<id>` name. */
  entry: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'date' | 'radio' | 'checkbox';
  required?: boolean;
  help?: string;
  /** Choice questions: must match the Google Form's option text exactly. */
  options?: string[];
  /**
   * What the visitor sees for each option, in the page's language. The value
   * sent to Google is always `options` (English), so the form keeps working.
   */
  option_labels?: string[];
  /** Label of the "Other" choice, in the page's language. */
  other_label?: string;
  /** Placeholder of the "Other" text box, in the page's language. */
  other_placeholder?: string;
  /** The Google question has an "Other:" option with a free-text box. */
  other?: boolean;
  /** `package` = pre-select from the ?package= link on the pricing cards. */
  prefill?: 'package';
  autocomplete?: string;
}

export interface FormSection {
  title: string;
  fields: FormField[];
}

export interface SiteConfig {
  site: {
    name: string;
    tagline: string;
    domain: string;
    url: string;
    description: string;
    founded_year: number;
  };
  contact: {
    email: string;
    bookings_email: string;
    phone: string;
    whatsapp: string;
    whatsapp_preset: string;
    city: string;
    region: string;
    country: string;
    timezone: string;
    response_time: string;
  };
  social: {
    instagram: string;
    facebook: string;
    tiktok: string;
    youtube: string;
    linkedin: string;
  };
  launch: {
    pre_launch: boolean;
    launch_label: string;
  };
  metrics: {
    events_completed: number;
    happy_guests: number;
    photos_printed: number;
    reviews_5star: number;
    avg_rating: number;
  };
  testimonials: Testimonial[];
  about: {
    show_team: boolean;
    team: TeamMember[];
  };
  booking: {
    google_form_id: string;
    form_sections: FormSection[];
    promise: string;
    trust_signals: string[];
  };
  pricing: {
    currency: string;
    note: string;
    print_policy: PrintPolicy;
    packages: Package[];
    custom: CustomPackage;
    digital: DigitalPackage;
  };
  weddings: {
    eyebrow: string;
    title: string;
    subtitle: string;
    packages: Package[];
  };
  comparison: ComparisonRow[];
  addons: Addon[];
  how_it_works: Step[];
  why_us: TitledBlock[];
  values: TitledBlock[];
  seo: {
    title_template: string;
    default_description: string;
    keywords: string;
    author: string;
  };
  analytics: {
    google_analytics_id: string;
  };
  assets: {
    logo: string;
    logo_png: string;
    og_image: string;
  };
}

/**
 * A typo in config.yaml stops the build. js-yaml's own messages ("bad
 * indentation of a mapping entry") don't say what to fix, so name the line and
 * the usual culprits.
 */
function loadConfig(): SiteConfig {
  try {
    return load(rawConfig) as SiteConfig;
  } catch (error) {
    const mark = (error as { mark?: { line: number; column: number } }).mark;
    const reason = (error as { reason?: string }).reason ?? String(error);
    const where = mark ? `line ${mark.line + 1}, column ${mark.column + 1}` : 'an unknown line';
    const line = mark ? rawConfig.split(/\r?\n/)[mark.line]?.trim() : undefined;
    throw new Error(
      `src/config.yaml has a typo at ${where}: ${reason}.` +
        (line ? `\n  That line reads: ${line}` : '') +
        `\n  Usual causes: a " inside a "quoted value" (write it as \\"), a missing` +
        ` closing quote, or a line indented with a tab instead of spaces.`
    );
  }
}

export const config = loadConfig();

/**
 * Overlay `extra` onto `base`: objects key by key, lists item by item, and any
 * other value replaced. Used to lay a translation file over config.yaml, so
 * prices, IDs and form wiring always come from config.yaml itself.
 */
function overlay<T>(base: T, extra: unknown): T {
  if (extra === undefined || extra === null) return base;
  if (Array.isArray(base) && Array.isArray(extra)) {
    return base.map((item, i) => overlay(item, extra[i])) as T;
  }
  if (
    base && typeof base === 'object' && !Array.isArray(base) &&
    typeof extra === 'object' && !Array.isArray(extra)
  ) {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [key, value] of Object.entries(extra as Record<string, unknown>)) {
      out[key] = key in out ? overlay(out[key], value) : value;
    }
    return out as T;
  }
  return extra as T;
}

function loadOverlay(raw: string, file: string): Record<string, unknown> {
  try {
    return (load(raw) as Record<string, unknown>) ?? {};
  } catch (error) {
    throw new Error(`${file} has a typo: ${(error as Error).message}`);
  }
}

const translations: Record<Exclude<Lang, 'en'>, Record<string, unknown>> = {
  si: loadOverlay(rawSi, 'src/i18n/config.si.yaml'),
  ta: loadOverlay(rawTa, 'src/i18n/config.ta.yaml'),
};

const cache = new Map<Lang, SiteConfig>();

/** config.yaml with the text translated into `lang` (English = config.yaml). */
export function getConfig(lang: Lang): SiteConfig {
  if (lang === 'en') return config;
  if (!cache.has(lang)) {
    const { gallery: _gallery, ...rest } = translations[lang];
    cache.set(lang, overlay(config, rest));
  }
  return cache.get(lang)!;
}

/** The translated captions and category names for the gallery. */
export function galleryOverlay(lang: Lang): unknown {
  return lang === 'en' ? undefined : translations[lang].gallery;
}

export { overlay };

/** The lowest "from" price on the site, across every package. */
export function lowestPrice(): number {
  return Math.min(
    config.pricing.digital?.price ?? Infinity,
    ...config.pricing.packages.map((p) => p.price),
    ...(config.weddings?.packages ?? []).map((p) => p.price)
  );
}

/**
 * "25000" -> "LKR 25,000".
 *
 * Package pricing is always presented as a floor ("from LKR X") rather than an
 * exact total — it leaves room to negotiate and keeps the cost structure out of
 * competitors' hands. The "from" label is rendered alongside this figure.
 */
export function lkr(amount: number): string {
  return `LKR ${amount.toLocaleString('en-US')}`;
}

/** Digits-only phone number, as wa.me requires. */
export function whatsappLink(message = config.contact.whatsapp_preset): string {
  const number = config.contact.whatsapp.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function telLink(): string {
  return `tel:${config.contact.phone.replace(/[^\d+]/g, '')}`;
}

/** True once a real phone number has replaced the +94XXXXXXXXX placeholder. */
export function hasRealPhone(): boolean {
  return !/X/i.test(config.contact.whatsapp);
}

export function instagramUrl(): string {
  return `https://instagram.com/${config.social.instagram}`;
}

export function facebookUrl(): string {
  return `https://facebook.com/${config.social.facebook}`;
}

export function tiktokUrl(): string {
  return `https://tiktok.com/@${config.social.tiktok}`;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

/**
 * Only the accounts that are filled in. Leaving a handle blank in config.yaml
 * hides that platform everywhere — no links to profiles that don't exist yet.
 */
export function socialLinks(): SocialLink[] {
  const s = config.social;
  const links: (SocialLink | false)[] = [
    !!s.instagram?.trim() && {
      label: 'Instagram',
      href: instagramUrl(),
      handle: `@${s.instagram}`,
    },
    !!s.facebook?.trim() && { label: 'Facebook', href: facebookUrl(), handle: s.facebook },
    !!s.tiktok?.trim() && { label: 'TikTok', href: tiktokUrl(), handle: `@${s.tiktok}` },
    !!s.youtube?.trim() && {
      label: 'YouTube',
      href: `https://youtube.com/@${s.youtube}`,
      handle: `@${s.youtube}`,
    },
    !!s.linkedin?.trim() && {
      label: 'LinkedIn',
      href: `https://linkedin.com/company/${s.linkedin}`,
      handle: s.linkedin,
    },
  ];
  return links.filter((link): link is SocialLink => link !== false);
}

/**
 * Social proof only renders when it is real: the site must not ship invented
 * event counts or reviews while PhotoPop is pre-launch.
 */
export function showMetrics(): boolean {
  return !config.launch.pre_launch && config.metrics.events_completed > 0;
}

export function showTestimonials(): boolean {
  return !config.launch.pre_launch && config.testimonials.length > 0;
}

export function googleFormUrl(): string | null {
  const id = config.booking.google_form_id?.trim();
  if (!id) return null;
  return `https://docs.google.com/forms/d/e/${id}/viewform`;
}

/** Where the /book form posts its answers — Google's own submit address. */
export function googleFormActionUrl(): string | null {
  const id = config.booking.google_form_id?.trim();
  if (!id) return null;
  return `https://docs.google.com/forms/d/e/${id}/formResponse`;
}

export default config;
