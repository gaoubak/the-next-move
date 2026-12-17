// Choix du formulaire de contact. La clé sert dans les liens (/contact?profil=jeunes&demande=ia),
// le libellé (label) est ce que Tatiana reçoit dans la demande, toujours en français, quelle que soit
// la langue de la page ; « en » est le libellé affiché sur la page anglaise. Formulations neutres, sans « ·e ».
import offers from '../content/offers.json';
import trainings from '../content/trainings.json';
import { localize, type Lang } from '../i18n/ui';

export const PROFILES = [
  { key: 'jeunes', label: 'Études / début de carrière', en: 'Studies / early career' },
  { key: 'professionnels', label: 'Vie professionnelle / indépendance', en: 'Working life / freelance' },
  { key: 'entreprises', label: 'Entreprise / équipe', en: 'Organisation / team' },
] as const;

export const REQUESTS = [
  { key: 'orientation', label: 'Orientation / évolution professionnelle', en: 'Career guidance / professional growth' },
  { key: 'organisation', label: 'Organisation / méthodes de travail', en: 'Organisation / ways of working' },
  { key: 'ia', label: 'Intelligence artificielle / formation', en: 'Artificial intelligence / training' },
  { key: 'autre', label: 'Autre / à préciser', en: 'Other / to be specified' },
] as const;

export const FORMATS = [
  { label: 'Visioconférence', en: 'Video call' },
  { label: 'Téléphone', en: 'Phone' },
] as const;

export type ProfileKey = (typeof PROFILES)[number]['key'];
export type RequestKey = (typeof REQUESTS)[number]['key'];

// Identifiant lisible d'un intitulé, pour les liens : « Orientation & choix d’études » → « orientation-choix-d-etudes ».
// Toujours calculé sur l'intitulé français, pour que les liens soient les mêmes dans les deux langues.
export const slug = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Sujets précis (?sujet=…) : chaque formation et chaque accompagnement. Le formulaire préremplit le message avec.
export const SUBJECTS: Record<Lang, Record<string, string>> = {
  fr: {
    ...Object.fromEntries(trainings.map((t) => [t.id, `la formation « ${t.title} »`])),
    ...Object.fromEntries(offers.flatMap((o) => o.items.map((it) => [slug(it.title), `l’accompagnement « ${it.title} » (${o.title})`]))),
  },
  en: {
    ...Object.fromEntries(trainings.map((t) => [t.id, `the “${t.en.title}” course`])),
    ...Object.fromEntries(offers.flatMap((o) => o.items.map((it, i) => [slug(it.title), `the “${o.en.items[i].title}” service (${o.en.title})`]))),
  },
};

// Lien vers le formulaire avec les choix déjà cochés et, si donné, le sujet précis.
export function contactHref(profil?: ProfileKey, demande?: RequestKey, sujet?: string, lang: Lang = 'fr') {
  const params = new URLSearchParams();
  if (profil) params.set('profil', profil);
  if (demande) params.set('demande', demande);
  if (sujet && SUBJECTS.fr[sujet]) params.set('sujet', sujet);
  const q = params.toString();
  return localize(q ? `/contact?${q}#demande` : '/contact#demande', lang);
}
