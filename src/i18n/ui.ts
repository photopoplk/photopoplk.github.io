/**
 * Words shared by components (header, footer, cards, buttons). Page-specific
 * copy lives in the page itself. Keep `en`, `si` and `ta` in step.
 */
import type { Lang } from './index';

const n = (amount: number) => `LKR ${amount.toLocaleString('en-US')}`;

export const UI = {
  en: {
    skip: 'Skip to content',
    nav: { home: 'Home', packages: 'Packages', gallery: 'Gallery', about: 'About', faq: 'FAQ' },
    getQuote: 'Get a Quote',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    homeLabel: (name: string) => `${name} home`,
    footer: {
      explore: 'Explore',
      company: 'Company',
      contact: 'Contact',
      follow: 'Follow',
      about: 'About PhotoPop',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      englishOnly: '',
      whatsapp: 'WhatsApp us',
      place: (city: string) => `${city}, Sri Lanka`,
      rights: (year: number, name: string) => `© ${year} ${name}. All rights reserved.`,
      line: (city: string) => `Photo booth rental in ${city}, Sri Lanka.`,
    },
    downloadFlyer: 'Download all packages (PDF)',
    fromLabel: 'from',
    from: (amount: number) => `from ${n(amount)}`,
    startingFrom: (amount: number) => `Packages starting from ${n(amount)}`,
    mostPopular: 'Most popular',
    bestFor: 'Best for:',
    included: 'Included',
    notIncluded: 'Not included',
    cta: {
      title: 'Ready to make your event unforgettable?',
      subtitle:
        'Every celebration is different. Tell us about yours and we will send a quote tailored to it.',
      button: 'Get your custom quote',
      whatsapp: 'Message on WhatsApp',
      email: 'Email us',
    },
    chat: { label: 'Chat with us on WhatsApp', short: 'Chat with us', email: 'Email us' },
    band: {
      title: (amount: number) => `Photo booth packages starting from ${n(amount)}`,
      detail:
        'Book Digital by the hour for soft copies only, or choose an event or wedding package with instant prints for every guest.',
      button: 'See all packages',
    },
    stats: {
      events: 'Events completed',
      guests: 'Happy guests',
      photos: 'Photos printed',
      reviews: 'Five-star reviews',
    },
    testimonials: { eyebrow: 'What clients say', title: 'Loved by hosts and guests alike', stars: (r: number) => `${r} out of 5 stars` },
  },
  si: {
    skip: 'අන්තර්ගතයට යන්න',
    nav: { home: 'මුල් පිටුව', packages: 'පැකේජ', gallery: 'ඡායාරූප', about: 'අප ගැන', faq: 'ප්‍රශ්න' },
    getQuote: 'මිල ගණනක් ගන්න',
    openMenu: 'මෙනුව විවෘත කරන්න',
    closeMenu: 'මෙනුව වසන්න',
    language: 'භාෂාව',
    homeLabel: (name: string) => `${name} මුල් පිටුව`,
    footer: {
      explore: 'පිටු',
      company: 'ආයතනය',
      contact: 'සම්බන්ධ වන්න',
      follow: 'අපව අනුගමනය කරන්න',
      about: 'PhotoPop ගැන',
      terms: 'නියම සහ කොන්දේසි',
      privacy: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය',
      englishOnly: ' (ඉංග්‍රීසියෙන්)',
      whatsapp: 'WhatsApp කරන්න',
      place: (city: string) => `${city === 'Colombo' ? 'කොළඹ' : city}, ශ්‍රී ලංකාව`,
      rights: (year: number, name: string) => `© ${year} ${name}. සියලු හිමිකම් ඇවිරිණි.`,
      line: (city: string) => `${city === 'Colombo' ? 'කොළඹ' : city}, ශ්‍රී ලංකාවේ ෆොටෝ බූත් කුලියට.`,
    },
    downloadFlyer: 'සියලු පැකේජ බාගන්න (PDF, ඉංග්‍රීසි)',
    fromLabel: 'ආරම්භක මිල',
    from: (amount: number) => `${n(amount)} සිට`,
    startingFrom: (amount: number) => `පැකේජ ${n(amount)} සිට`,
    mostPopular: 'වැඩියෙන්ම ජනප්‍රිය',
    bestFor: 'වඩාත් සුදුසු:',
    included: 'ඇතුළත්',
    notIncluded: 'ඇතුළත් නැහැ',
    cta: {
      title: 'ඔබේ උත්සවය අමතක නොවන එකක් කරමුද?',
      subtitle:
        'හැම සැමරුමක්ම එකිනෙකට වෙනස්. ඔබේ උත්සවය ගැන අපට කියන්න, ඊට ගැළපෙන මිල ගණනක් අපි එවන්නම්.',
      button: 'ඔබේ මිල ගණන ලබාගන්න',
      whatsapp: 'WhatsApp පණිවිඩයක් එවන්න',
      email: 'ඊමේල් කරන්න',
    },
    chat: { label: 'WhatsApp හරහා අප හා කතා කරන්න', short: 'අප හා කතා කරන්න', email: 'ඊමේල් කරන්න' },
    band: {
      title: (amount: number) => `ෆොටෝ බූත් පැකේජ ${n(amount)} සිට`,
      detail:
        'සොෆ්ට් කොපි පමණක් අවශ්‍ය නම් Digital පැය අනුව වෙන්කරගන්න, නැත්නම් සෑම අමුත්තෙකුටම ක්ෂණික ප්‍රින්ට් සහිත උත්සව හෝ මංගල පැකේජයක් තෝරන්න.',
      button: 'සියලු පැකේජ බලන්න',
    },
    stats: {
      events: 'නිම කළ උත්සව',
      guests: 'සතුටු වූ අමුත්තන්',
      photos: 'ප්‍රින්ට් කළ ඡායාරූප',
      reviews: 'තරු පහේ සමාලෝචන',
    },
    testimonials: { eyebrow: 'ගනුදෙනුකරුවන් පවසන දේ', title: 'සංවිධායකයන් සහ අමුත්තන් දෙපිරිසම කැමතියි', stars: (r: number) => `තරු 5න් ${r}` },
  },
  ta: {
    skip: 'உள்ளடக்கத்திற்குச் செல்லவும்',
    nav: { home: 'முகப்பு', packages: 'பேக்கேஜ்கள்', gallery: 'படங்கள்', about: 'எங்களைப் பற்றி', faq: 'கேள்விகள்' },
    getQuote: 'விலைமதிப்பைப் பெறுங்கள்',
    openMenu: 'மெனுவைத் திறக்கவும்',
    closeMenu: 'மெனுவை மூடவும்',
    language: 'மொழி',
    homeLabel: (name: string) => `${name} முகப்பு`,
    footer: {
      explore: 'பக்கங்கள்',
      company: 'நிறுவனம்',
      contact: 'தொடர்புகொள்ள',
      follow: 'எங்களைப் பின்தொடருங்கள்',
      about: 'PhotoPop பற்றி',
      terms: 'விதிமுறைகளும் நிபந்தனைகளும்',
      privacy: 'தனியுரிமைக் கொள்கை',
      englishOnly: ' (ஆங்கிலத்தில்)',
      whatsapp: 'WhatsApp செய்யுங்கள்',
      place: (city: string) => `${city === 'Colombo' ? 'கொழும்பு' : city}, இலங்கை`,
      rights: (year: number, name: string) => `© ${year} ${name}. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.`,
      line: (city: string) => `${city === 'Colombo' ? 'கொழும்பு' : city}, இலங்கையில் போட்டோ பூத் வாடகைக்கு.`,
    },
    downloadFlyer: 'அனைத்து பேக்கேஜ்களையும் பதிவிறக்குங்கள் (PDF, ஆங்கிலம்)',
    fromLabel: 'ஆரம்ப விலை',
    from: (amount: number) => `${n(amount)} முதல்`,
    startingFrom: (amount: number) => `பேக்கேஜ்கள் ${n(amount)} முதல்`,
    mostPopular: 'மிகவும் பிரபலம்',
    bestFor: 'மிகப் பொருத்தமானது:',
    included: 'அடங்கும்',
    notIncluded: 'அடங்காது',
    cta: {
      title: 'உங்கள் நிகழ்வை மறக்க முடியாததாக்கத் தயாரா?',
      subtitle:
        'ஒவ்வொரு கொண்டாட்டமும் வித்தியாசமானது. உங்கள் நிகழ்வைப் பற்றிச் சொல்லுங்கள், அதற்கேற்ற விலைமதிப்பை அனுப்புகிறோம்.',
      button: 'உங்கள் விலைமதிப்பைப் பெறுங்கள்',
      whatsapp: 'WhatsApp-இல் செய்தி அனுப்புங்கள்',
      email: 'மின்னஞ்சல் அனுப்புங்கள்',
    },
    chat: { label: 'WhatsApp-இல் எங்களுடன் பேசுங்கள்', short: 'எங்களுடன் பேசுங்கள்', email: 'மின்னஞ்சல் அனுப்புங்கள்' },
    band: {
      title: (amount: number) => `போட்டோ பூத் பேக்கேஜ்கள் ${n(amount)} முதல்`,
      detail:
        'சாஃப்ட் காப்பி மட்டும் போதுமென்றால் Digital-ஐ மணிநேர அடிப்படையில் முன்பதிவு செய்யுங்கள், அல்லது ஒவ்வொரு விருந்தினருக்கும் உடனடி பிரிண்ட் கொண்ட நிகழ்வு அல்லது திருமண பேக்கேஜைத் தெரிவுசெய்யுங்கள்.',
      button: 'அனைத்து பேக்கேஜ்களையும் பாருங்கள்',
    },
    stats: {
      events: 'நடத்திய நிகழ்வுகள்',
      guests: 'மகிழ்ந்த விருந்தினர்கள்',
      photos: 'பிரிண்ட் செய்த புகைப்படங்கள்',
      reviews: 'ஐந்து நட்சத்திர மதிப்புரைகள்',
    },
    testimonials: { eyebrow: 'வாடிக்கையாளர்கள் சொல்வது', title: 'நிகழ்வு நடத்துநர்களும் விருந்தினர்களும் விரும்புகிறார்கள்', stars: (r: number) => `5-க்கு ${r} நட்சத்திரங்கள்` },
  },
} satisfies Record<Lang, unknown>;

export type UIStrings = (typeof UI)['en'];

export function ui(lang: Lang): UIStrings {
  return UI[lang] as UIStrings;
}

/** Where the all-packages flyer is served from (public/downloads). */
export const FLYER_PDF = '/downloads/PhotoPop-Packages.pdf';
