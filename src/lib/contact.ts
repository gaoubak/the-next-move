// Choix du formulaire de contact. La clé sert dans les liens (/contact?profil=jeunes&demande=ia),
// le libellé est ce que Tatiana reçoit dans la demande. Formulations neutres, sans « ·e ».
import offers from '../content/offers.json';
import trainings from '../content/trainings.json';

export const PROFILES = [
  { key: 'jeunes', label: 'Études / début de carrière' },
  { key: 'professionnels', label: 'Vie professionnelle / indépendance' },
  { key: 'entreprises', label: 'Entreprise / équipe' },
] as const;

export const REQUESTS = [
  { key: 'orientation', label: 'Orientation / évolution professionnelle' },
  { key: 'organisation', label: 'Organisation / méthodes de travail' },
  { key: 'ia', label: 'Intelligence artificielle / formation' },
  { key: 'autre', label: 'Autre / à préciser' },
] as const;

export type ProfileKey = (typeof PROFILES)[number]['key'];
export type RequestKey = (typeof REQUESTS)[number]['key'];

// Identifiant lisible d'un intitulé, pour les liens : « Orientation & choix d’études » → « orientation-choix-d-etudes ».
export const slug = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Sujets précis (?sujet=…) : chaque formation et chaque accompagnement. Le formulaire préremplit le message avec.
export const SUBJECTS: Record<string, string> = {
  ...Object.fromEntries(trainings.map((t) => [t.id, `la formation « ${t.title} »`])),
  ...Object.fromEntries(offers.flatMap((o) => o.items.map((it) => [slug(it.title), `l’accompagnement « ${it.title} » (${o.title})`]))),
};

// Lien vers le formulaire avec les choix déjà cochés et, si donné, le sujet précis.
export function contactHref(profil?: ProfileKey, demande?: RequestKey, sujet?: string) {
  const params = new URLSearchParams();
  if (profil) params.set('profil', profil);
  if (demande) params.set('demande', demande);
  if (sujet && SUBJECTS[sujet]) params.set('sujet', sujet);
  const q = params.toString();
  return q ? `/contact?${q}#demande` : '/contact#demande';
}
