import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const offers = defineCollection({
  loader: file('src/content/offers.json'),
  schema: z.object({
    order: z.number(),
    tag: z.string(),
    title: z.string(),
    short: z.string(),
    photo: z.string().optional(), // visuel d'ambiance (src/assets/photos/, sans extension)
    alt: z.string().default(''),
    // Chaque prestation : intitulé, besoin auquel elle répond, bénéfice concret,
    // type de demande pré-coché dans le formulaire de contact, et lien facultatif (ex. vers une formation).
    items: z.array(z.object({
      title: z.string(),
      need: z.string(),
      benefit: z.string(),
      request: z.enum(['orientation', 'organisation', 'ia', 'autre']),
      link: z.object({ href: z.string(), label: z.string() }).optional(),
    })),
    en: z.any().optional(), // version anglaise, mêmes champs (voir tr() dans src/i18n/ui.ts)
  }),
});

// « Ils m'ont fait confiance » : la section n'apparaît que si la liste n'est pas vide.
// logo : nom d'un fichier placé dans src/assets/clients/ (SVG, PNG ou WebP). Sans logo, le nom s'affiche.
const clients = defineCollection({
  loader: file('src/content/clients.json'),
  schema: z.object({
    name: z.string(),
    logo: z.string().optional(),
    url: z.url().optional(),
    order: z.number().default(0),
  }),
});

const trainings = defineCollection({
  loader: file('src/content/trainings.json'),
  schema: z.object({
    order: z.number(),
    level: z.number().min(1).max(3),
    title: z.string(),
    tagline: z.string(), // phrase de positionnement
    audience: z.string(),
    prerequisites: z.string(),
    description: z.array(z.string()), // paragraphes du programme détaillé
    program: z.array(z.string()), // « Au programme »
    applications: z.array(z.string()), // applications pratiques
    skills: z.array(z.string()), // « À l'issue de la formation, vous serez capable de »
    en: z.any().optional(), // version anglaise, mêmes champs
  }),
});


const faq = defineCollection({
  loader: file('src/content/faq.json'),
  // pages : où la question s'affiche. answer accepte des liens [texte](/adresse).
  schema: z.object({
    order: z.number(),
    question: z.string(),
    answer: z.string(),
    pages: z.array(z.enum(['accompagnements', 'formations'])).default(['accompagnements']),
    en: z.any().optional(), // version anglaise : question, answer
  }),
});

// Un fichier .md par témoignage. Les fichiers commençant par « _ » sont ignorés (modèle).
const testimonials = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: 'src/content/testimonials' }),
  schema: z.object({
    name: z.string(),
    context: z.string(),
    order: z.number().default(0),
  }),
});

// Ressources / articles. draft: true = visible uniquement en local (npm run dev), jamais publié.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Interventions et conférences (section « Impact » de l'accueil), en français et en anglais.
const localized = z.object({ fr: z.string(), en: z.string() });
const interventions = defineCollection({
  loader: file('src/content/interventions.json'),
  schema: z.object({ order: z.number(), org: z.string(), title: localized, text: localized }),
});

export const collections = { offers, trainings, faq, testimonials, clients, articles, interventions };
