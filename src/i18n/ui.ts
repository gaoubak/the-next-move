// Langues du site et textes communs (en-tête, pied de page, boutons).
// Français : pages à la racine (/). Anglais : pages sous /en/, avec des adresses en anglais.
export type Lang = 'fr' | 'en';

// Pages qui existent en anglais : chemin français → chemin anglais.
// Le sélecteur FR | EN, les balises hreflang et la fonction localize() s'en servent.
export const TRANSLATED: Record<string, string> = {
  '/': '/en/',
  '/accompagnements': '/en/services',
  '/formations': '/en/ai-training',
  '/a-propos': '/en/about',
  '/contact': '/en/contact',
  '/merci': '/en/thank-you',
  '/mentions-legales': '/en/legal-notice',
  '/confidentialite': '/en/privacy',
};

export const UI = {
  fr: {
    skip: 'Aller au contenu',
    home: 'accueil',
    homeCrumb: 'Accueil',
    breadcrumb: 'Fil d’Ariane',
    navLabel: 'Navigation principale',
    nav: [
      { href: '/accompagnements', label: 'Accompagnements' },
      { href: '/formations', label: 'Formations IA' },
      { href: '/a-propos', label: 'À propos' },
    ],
    resources: 'Ressources',
    contact: 'Prendre contact',
    contactShort: 'Contact',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    langLabel: 'Langue',
    call: 'Demander un appel découverte',
    footerTagline: 'Accompagnement sur mesure',
    footerDesc: 'Consultante · Coach · Formatrice. Pour les étudiants, les professionnels et les équipes.',
    footerPages: 'Pages',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    madeBy: 'Site réalisé par Minoh',
    images: 'Images',
    publicDomain: 'domaine public',
    backHome: 'Retour à l’accueil',
  },
  en: {
    skip: 'Skip to content',
    home: 'home',
    homeCrumb: 'Home',
    breadcrumb: 'Breadcrumb',
    navLabel: 'Main navigation',
    nav: [
      { href: '/en/services', label: 'Services' },
      { href: '/en/ai-training', label: 'AI training' },
      { href: '/en/about', label: 'About' },
    ],
    resources: 'Resources',
    contact: 'Get in touch',
    contactShort: 'Contact',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langLabel: 'Language',
    call: 'Book a discovery call',
    footerTagline: 'Tailored support',
    footerDesc: 'Consultant · Coach · Trainer. For students, professionals and teams.',
    footerPages: 'Pages',
    legal: 'Legal notice',
    privacy: 'Privacy',
    madeBy: 'Website by Minoh',
    images: 'Images',
    publicDomain: 'public domain',
    backHome: 'Back to home',
  },
} as const;

// Langue d'une adresse, et adresses équivalentes dans les deux langues.
export function langOf(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr';
}

const norm = (p: string) => (p === '/' ? '/' : p.replace(/\/$/, ''));

export function alternates(pathname: string): { fr: string; en: string | null } {
  const path = norm(pathname);
  if (langOf(pathname) === 'en') {
    const fr = Object.entries(TRANSLATED).find(([, en]) => norm(en) === path)?.[0] ?? '/';
    return { fr, en: pathname };
  }
  return { fr: path, en: TRANSLATED[path] ?? null };
}

// Adresse d'une page française dans la langue voulue, ancre et paramètres compris :
// localize('/contact?profil=jeunes#demande', 'en') → '/en/contact?profil=jeunes#demande'.
export function localize(href: string, lang: Lang): string {
  if (lang === 'fr' || !href.startsWith('/')) return href;
  const [, path = '/', rest = ''] = href.match(/^([^?#]*)(.*)$/) ?? [];
  return (TRANSLATED[norm(path || '/')] ?? path) + rest;
}

// Contenu traduit (JSON de src/content) : les champs de « en » remplacent les champs français ;
// les listes d'objets (items) sont fusionnées élément par élément, pour garder clés et liens.
export function tr<T extends { en?: unknown }>(data: T, lang: Lang): Omit<T, 'en'> {
  const { en, ...fr } = data;
  if (lang === 'fr' || !en) return fr;
  const out: Record<string, unknown> = { ...fr };
  for (const [k, v] of Object.entries(en as Record<string, unknown>)) {
    const base = (fr as Record<string, unknown>)[k];
    out[k] = Array.isArray(v) && Array.isArray(base) && typeof base[0] === 'object'
      ? base.map((b, i) => ({ ...b, ...(v[i] ?? {}) }))
      : v;
  }
  return out as Omit<T, 'en'>;
}
