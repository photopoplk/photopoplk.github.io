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
    skip: 'කෙළින්ම අන්තර්ගතයට යන්න',
    nav: { home: 'මුල් පිටුව', packages: 'පැකේජ්', gallery: 'ගැලරිය', about: 'අපි ගැන', faq: 'ප්‍රශ්න' },
    getQuote: 'කොටේෂන් එකක් ගන්න',
    openMenu: 'මෙනු එක ඕපන් කරන්න',
    closeMenu: 'මෙනු එක වහන්න',
    language: 'භාෂාව',
    homeLabel: (name: string) => `${name} මුල් පිටුව`,
    footer: {
      explore: 'පිටු',
      company: 'ව්‍යාපාරය',
      contact: 'අපිට කතා කරන්න',
      follow: 'අපිව Follow කරන්න',
      about: 'PhotoPop ගැන',
      terms: 'නියම සහ කොන්දේසි',
      privacy: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය',
      englishOnly: ' (ඉංග්‍රීසියෙන්)',
      whatsapp: 'WhatsApp කරන්න',
      place: (city: string) => `${city === 'Colombo' ? 'කොළඹ' : city}, ශ්‍රී ලංකාව`,
      rights: (year: number, name: string) => `© ${year} ${name}. සියලු හිමිකම් ඇවිරිණි.`,
      line: (city: string) => `${city === 'Colombo' ? 'කොළඹ' : city}, ශ්‍රී ලංකාවේ ෆොටෝ බූත් කුලියට.`,
    },
    downloadFlyer: 'ඔක්කොම පැකේජ් ඩවුන්ලෝඩ් කරන්න (PDF, ඉංග්‍රීසියෙන්)',
    fromLabel: 'ආරම්භක මිල',
    from: (amount: number) => `${n(amount)} ඉඳන්`,
    startingFrom: (amount: number) => `පැකේජ් ${n(amount)} ඉඳන්`,
    mostPopular: 'ගොඩක් අය තෝරන එක',
    bestFor: 'ගැළපෙන්නේ:',
    included: 'ඇතුළත්',
    notIncluded: 'ඇතුළත් නැහැ',
    cta: {
      title: 'ඔබේ ඉවෙන්ට් එක හැමෝටම මතක හිටින එකක් කරමුද?',
      subtitle:
        'හැම සැමරුමක්ම වෙනස්. ඔබේ එක ගැන අපිට කියන්න, ඊට ගැළපෙන කොටේෂන් එකක් අපි එවන්නම්.',
      button: 'කොටේෂන් එකක් ගන්න',
      whatsapp: 'WhatsApp මැසේජ් එකක් දාන්න',
      email: 'ඊමේල් කරන්න',
    },
    chat: { label: 'WhatsApp එකෙන් අපිත් එක්ක කතා කරන්න', short: 'අපිට කතා කරන්න', email: 'ඊමේල් කරන්න' },
    band: {
      title: (amount: number) => `ෆොටෝ බූත් පැකේජ් ${n(amount)} ඉඳන්`,
      detail:
        'සොෆ්ට් කොපි විතරක් ඇති නම් Digital පැකේජ් එක පැයෙන් පැයට බුක් කරන්න. හැම අමුත්තෙකුටම එතනම ප්‍රින්ට් ඕන නම් ඉවෙන්ට් හෝ වෙඩින් පැකේජ් එකක් තෝරන්න.',
      button: 'ඔක්කොම පැකේජ් බලන්න',
    },
    stats: {
      events: 'කරපු ඉවෙන්ට්',
      guests: 'සතුටු වුණු අමුත්තෝ',
      photos: 'ප්‍රින්ට් කරපු ෆොටෝ',
      reviews: 'තරු පහේ රිවිව්',
    },
    testimonials: { eyebrow: 'අපේ ක්ලයන්ට්ස් කියන දේ', title: 'ඉවෙන්ට් එක කරන අයත්, අමුත්තොත් දෙගොල්ලොම කැමතියි', stars: (r: number) => `තරු 5න් ${r}` },
  },
  ta: {
    skip: 'நேரடியாக உள்ளடக்கத்துக்குச் செல்லுங்கள்',
    nav: { home: 'முகப்பு', packages: 'பெக்கேஜ்கள்', gallery: 'படங்கள்', about: 'எங்களைப் பற்றி', faq: 'கேள்விகள்' },
    getQuote: 'விலை விபரம் பெறுங்கள்',
    openMenu: 'மெனுவைத் திறக்கவும்',
    closeMenu: 'மெனுவை மூடவும்',
    language: 'மொழி',
    homeLabel: (name: string) => `${name} முகப்பு`,
    footer: {
      explore: 'பக்கங்கள்',
      company: 'நிறுவனம்',
      contact: 'தொடர்புகொள்ள',
      follow: 'எங்களை Follow செய்யுங்கள்',
      about: 'PhotoPop பற்றி',
      terms: 'விதிமுறைகளும் நிபந்தனைகளும்',
      privacy: 'தனியுரிமைக் கொள்கை',
      englishOnly: ' (ஆங்கிலத்தில்)',
      whatsapp: 'WhatsApp செய்யுங்கள்',
      place: (city: string) => `${city === 'Colombo' ? 'கொழும்பு' : city}, இலங்கை`,
      rights: (year: number, name: string) => `© ${year} ${name}. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.`,
      line: (city: string) => `${city === 'Colombo' ? 'கொழும்பு' : city}, இலங்கையில் போட்டோ பூத் வாடகைக்கு.`,
    },
    downloadFlyer: 'எல்லாப் பெக்கேஜ்களையும் டவுன்லோட் செய்யுங்கள் (PDF, ஆங்கிலம்)',
    fromLabel: 'ஆரம்ப விலை',
    from: (amount: number) => `${n(amount)} முதல்`,
    startingFrom: (amount: number) => `பெக்கேஜ்கள் ${n(amount)} முதல்`,
    mostPopular: 'அதிகம் பேர் தெரிவுசெய்வது',
    bestFor: 'பொருத்தமானது:',
    included: 'அடங்கும்',
    notIncluded: 'அடங்காது',
    cta: {
      title: 'உங்கள் நிகழ்வை எல்லோரும் நினைவில் வைக்கும் நிகழ்வாக்குவோமா?',
      subtitle:
        'ஒவ்வொரு கொண்டாட்டமும் வித்தியாசமானது. உங்கள் நிகழ்வைப் பற்றிச் சொல்லுங்கள், அதற்கேற்ற விலை விபரத்தை அனுப்புகிறோம்.',
      button: 'விலை விபரம் பெறுங்கள்',
      whatsapp: 'WhatsApp-இல் மெசேஜ் அனுப்புங்கள்',
      email: 'மின்னஞ்சல் அனுப்புங்கள்',
    },
    chat: { label: 'WhatsApp-இல் எங்களுடன் பேசுங்கள்', short: 'எங்களுடன் பேசுங்கள்', email: 'மின்னஞ்சல் அனுப்புங்கள்' },
    band: {
      title: (amount: number) => `போட்டோ பூத் பெக்கேஜ்கள் ${n(amount)} முதல்`,
      detail:
        'சொஃப்ட் கொப்பி மட்டும் போதுமென்றால் Digital பெக்கேஜை மணித்தியால அடிப்படையில் புக் செய்யுங்கள். ஒவ்வொரு விருந்தினருக்கும் உடனடி பிரிண்ட் வேண்டுமென்றால் நிகழ்வு அல்லது திருமண பெக்கேஜைத் தெரிவுசெய்யுங்கள்.',
      button: 'எல்லாப் பெக்கேஜ்களையும் பாருங்கள்',
    },
    stats: {
      events: 'நடத்திய நிகழ்வுகள்',
      guests: 'மகிழ்ந்த விருந்தினர்கள்',
      photos: 'பிரிண்ட் செய்த போட்டோக்கள்',
      reviews: 'ஐந்து நட்சத்திர மதிப்புரைகள்',
    },
    testimonials: { eyebrow: 'வாடிக்கையாளர்கள் சொல்வது', title: 'நிகழ்வை நடத்துபவர்களும் விருந்தினர்களும் விரும்புகிறார்கள்', stars: (r: number) => `5-க்கு ${r} நட்சத்திரங்கள்` },
  },
} satisfies Record<Lang, unknown>;

export type UIStrings = (typeof UI)['en'];

export function ui(lang: Lang): UIStrings {
  return UI[lang] as UIStrings;
}

/** Where the all-packages flyer is served from (public/downloads). */
export const FLYER_PDF = '/downloads/PhotoPop-Packages.pdf';
