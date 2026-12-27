/**
 * Languages. English lives at the root (/packages); Sinhala and Tamil copies
 * of every customer page live under /si and /ta (/si/packages, /ta/packages).
 *
 * Page copy sits in each page as `{ en, si, ta }` objects, so a translator can
 * see the English next to its translation. Text that comes from config.yaml is
 * translated in src/i18n/config.si.yaml and config.ta.yaml (see lib/config.ts).
 */
export const LANGS = ['en', 'si', 'ta'] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_META: Record<
  Lang,
  { name: string; short: string; html: string; og: string; dir: 'ltr' }
> = {
  en: { name: 'English', short: 'EN', html: 'en', og: 'en_US', dir: 'ltr' },
  si: { name: 'සිංහල', short: 'සිං', html: 'si', og: 'si_LK', dir: 'ltr' },
  ta: { name: 'தமிழ்', short: 'த', html: 'ta', og: 'ta_LK', dir: 'ltr' },
};

/** Pages that exist in all three languages. Terms and Privacy stay English-only. */
export const TRANSLATED = ['/', '/packages', '/gallery', '/about', '/faq', '/book', '/thank-you'];

export function isLang(value: string | undefined): value is Lang {
  return !!value && (LANGS as readonly string[]).includes(value);
}

/** The language of a URL: /si/... -> si, /ta/... -> ta, anything else -> en. */
export function langFromUrl(url: URL): Lang {
  const first = url.pathname.split('/').filter(Boolean)[0]?.replace(/\.html$/, '');
  return isLang(first) && first !== 'en' ? first : 'en';
}

/** The page's path without its language prefix: /si/packages -> /packages. */
export function basePath(url: URL): string {
  const clean = url.pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '');
  const parts = clean.split('/').filter(Boolean);
  if (parts[0] === 'si' || parts[0] === 'ta') parts.shift();
  return '/' + parts.join('/');
}

/**
 * A site path in a given language. Pages without a translation (Terms,
 * Privacy) keep their English address. Hash and query are kept.
 */
export function localPath(path: string, lang: Lang): string {
  const match = path.match(/^([^?#]*)(.*)$/);
  const pathname = match?.[1] || '/';
  const rest = match?.[2] ?? '';
  if (lang === 'en' || !TRANSLATED.includes(pathname)) return pathname + rest;
  // Home pages end in a slash: GitHub Pages serves /si/ from si/index.html.
  return (pathname === '/' ? `/${lang}/` : `/${lang}${pathname}`) + rest;
}

/** getStaticPaths for src/pages/[...lang]/*.astro: one page per language. */
export function langPaths() {
  return LANGS.map((lang) => ({
    params: { lang: lang === 'en' ? undefined : lang },
    props: { lang },
  }));
}

/** Pick the current language's entry from an `{ en, si, ta }` object. */
export function pick<T>(lang: Lang, value: Record<Lang, T>): T {
  return value[lang] ?? value.en;
}
