// Langues du site et textes communes (en-tête, pied de page, boutons).
// Français : pages à la racine (/). Anglais : pages sous /en/ (pour l'instant, l'accueil seulement).
export type Lang = 'fr' | 'en';

// Pages qui existent en anglais : chemin français → chemin anglais.
// Ajouter une ligne ici quand une page est traduite ; le sélecteur FR | EN et les balises hreflang suivent.
export const TRANSLATED: Record<string, string> = {
  '/': '/en/',
};

export const UI = {
  fr: {
    skip: 'Aller au contenu',
    home: 'accueil',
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
  },
  en: {
    skip: 'Skip to content',
    home: 'home',
    navLabel: 'Main navigation',
    nav: [
      { href: '/accompagnements', label: 'Services' },
      { href: '/formations', label: 'AI training' },
      { href: '/a-propos', label: 'About' },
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
  },
} as const;

// Langue d'une adresse, et adresses équivalentes dans les deux langues.
export function langOf(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr';
}

export function alternates(pathname: string): { fr: string; en: string | null } {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (langOf(pathname) === 'en') {
    const fr = Object.entries(TRANSLATED).find(([, en]) => en === path)?.[0] ?? '/';
    return { fr, en: path };
  }
  const key = path === '/' ? '/' : path.replace(/\/$/, '');
  return { fr: key, en: TRANSLATED[key] ?? null };
}
