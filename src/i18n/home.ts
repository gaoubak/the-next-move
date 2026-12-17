// Textes de la page d'accueil, en français (/) et en anglais (/en/).
// Repris de la maquette validée par Tatiana (« Code accueil nouvelle DA », js/i18n.js).
// Les signatures en anglais (Move Learn Grow Evolve, Start strong…) sont identiques dans les deux langues.
import type { Lang } from './ui';

const fr = {
  meta: {
    title: 'The Next Move — Tatiana Rizk · Orientation, méthodes de travail et IA',
    description:
      'Tatiana Rizk accompagne étudiants, professionnels et équipes : orientation et évolution professionnelle, organisation et méthodes de travail, intelligence artificielle et formation.',
  },
  hero: {
    tagline: 'Human first. Technology forward.',
    title: 'Votre prochaine étape commence <em>ici.</em>',
    lead: 'Je m’appelle Tatiana Rizk. J’accompagne les étudiants, les professionnels et les entreprises à trois moments clés : choisir son orientation ou faire évoluer sa carrière, mieux organiser son travail, et apprendre à utiliser l’intelligence artificielle au quotidien.',
    services: 'Découvrir les accompagnements',
    meta: 'Appel découverte · 15 minutes · gratuit et sans engagement',
    photoAlt: 'Portrait de Tatiana Rizk',
    role: 'Fondatrice · consultante, coach, formatrice',
  },
  words: { label: 'Notre philosophie' },
  domains: {
    eyebrow: '01 — Ce que je propose',
    title: 'Trois façons d’avancer.',
    intro: 'Une même approche : partir de votre situation réelle, de vos ambitions, et construire des étapes concrètes pour aller plus loin.',
    items: [
      {
        title: 'Orientation & évolution professionnelle',
        text: 'Clarifier ses choix, construire son projet et préparer les prochaines étapes de son parcours.',
        example: 'Par exemple : choisir ses études, préparer une reconversion, réussir un entretien.',
        href: '/accompagnements#jeunes',
        link: 'Voir les accompagnements Orientation',
      },
      {
        title: 'Organisation & méthodes de travail',
        text: 'Mieux définir ses priorités, structurer son activité et adopter des pratiques plus efficaces.',
        example: 'Par exemple : reprendre la main sur ses priorités, structurer son activité d’indépendant.',
        href: '/accompagnements#professionnels',
        link: 'Voir les accompagnements Organisation',
      },
      {
        title: 'Intelligence artificielle & formation',
        text: 'Comprendre les possibilités de l’IA, choisir les bons outils et apprendre à les utiliser dans des situations réelles.',
        example: 'Par exemple : utiliser ChatGPT ou Copilot pour rédiger, résumer, préparer une réunion.',
        href: '/formations',
        link: 'Voir les formations IA',
      },
    ],
  },
  manifesto: {
    eyebrow: 'Manifeste',
    paragraphs: [
      'Nous croyons que l’évolution n’a pas d’âge. Que l’apprentissage n’a pas de limite. Que la technologie doit amplifier l’humain, pas le remplacer.',
      'Nous croyons que la confiance se construit, que les compétences s’acquièrent, et que le changement peut devenir une opportunité.',
      'Dans un monde qui bouge, chacun mérite les moyens de construire sa prochaine étape.',
    ],
    sign: 'Whatever comes next. Make it your move.',
  },
  audiences: {
    eyebrow: '02 — Pour qui',
    title: 'Chaque parcours a sa prochaine étape.',
    items: [
      {
        sign: 'Start strong',
        title: 'Jeunes & début de carrière',
        text: 'Trouver sa direction et entrer dans la vie professionnelle avec confiance.',
        list: ['Orientation & choix d’études', 'Projet professionnel', 'CV, LinkedIn & entretiens'],
        href: '/accompagnements#jeunes',
        link: 'Voir les accompagnements',
      },
      {
        sign: 'Move forward',
        title: 'Professionnels & indépendants',
        text: 'Faire évoluer sa carrière, son organisation et ses outils.',
        list: ['Évolution & reconversion', 'Organisation & efficacité', 'IA au quotidien'],
        href: '/accompagnements#professionnels',
        link: 'Voir les accompagnements',
      },
      {
        sign: 'Work smarter',
        title: 'Entreprises & équipes',
        text: 'Faire évoluer les pratiques des équipes et intégrer l’IA concrètement.',
        list: ['Formations IA', 'Productivité & nouvelles méthodes', 'Ateliers sur mesure'],
        href: '/formations',
        link: 'Voir les formations IA',
      },
    ],
  },
  method: {
    eyebrow: '03 — La méthode',
    title: 'Une méthode, quatre mouvements.',
    intro: 'Sans durée imposée ni programme figé : le rythme s’adapte à chaque personne et à chaque équipe.',
    steps: [
      { label: '01 · Listen', title: 'Écouter', text: 'Votre situation, vos ambitions, vos contraintes. On part de ce qui est réel.' },
      { label: '02 · Clarify', title: 'Clarifier', text: 'Prendre du recul, trier les priorités, garder l’essentiel.' },
      { label: '03 · Build', title: 'Structurer', text: 'Des étapes concrètes, une méthode et des outils adaptés, IA comprise.' },
      { label: '04 · Evolve', title: 'Faire évoluer', text: 'Un plan d’action, de nouvelles habitudes et l’autonomie pour la suite.' },
    ],
  },
  about: {
    eyebrow: '04 — Qui je suis',
    title: 'Entre l’humain et la technologie.',
    text: 'Consultante en transformation digitale et cheffe de projet, principalement dans le secteur hospitalier, je développe en parallèle mon expertise en intelligence artificielle et j’anime des formations.',
    quote: '« The Next Move est né d’une envie : réunir mes compétences scientifiques, analytiques, managériales et pédagogiques dans un projet qui me ressemble, et les mettre au service des autres. »',
    facts: [
      { label: 'Formation', text: 'Sciences biomédicales · Santé publique, gestion hospitalière' },
      { label: 'Expérience', text: 'Transformation digitale · Gestion de projet · Business analysis' },
      { label: 'IA', text: 'Conception et animation de formations à l’IA générative' },
    ],
    link: 'Découvrir mon parcours',
    photoAlt: 'Tatiana Rizk en séance de travail',
  },
  impact: {
    eyebrow: '05 — Impact',
    title: 'Ce que ça change, concrètement.',
    // Utilisés tant qu'il n'y a que des interventions, sans témoignage client
    eyebrowTalks: '05 — Interventions',
    titleTalks: 'Sur le terrain.',
    talk: 'Intervention',
    feedback: 'Mon retour d’expérience',
  },
  cta: {
    eyebrow: 'Prochaine étape',
    text: 'Tout commence par une conversation. Un appel découverte de 15 minutes, gratuit et sans engagement, pour comprendre votre besoin et choisir le bon format.',
  },
};

const en: typeof fr = {
  meta: {
    title: 'The Next Move — Tatiana Rizk · Career guidance, ways of working and AI',
    description:
      'Tatiana Rizk supports students, professionals and teams: career guidance and professional growth, organisation and ways of working, artificial intelligence and training.',
  },
  hero: {
    tagline: 'Human first. Technology forward.',
    title: 'Your next move <em>starts here.</em>',
    lead: 'I’m Tatiana Rizk. I support students, professionals and organisations at three key moments: choosing a direction or growing a career, organising work better, and learning to use artificial intelligence in everyday life.',
    services: 'Explore my services',
    meta: 'Discovery call · 15 minutes · free, no commitment',
    photoAlt: 'Portrait of Tatiana Rizk',
    role: 'Founder · consultant, coach, trainer',
  },
  words: { label: 'Our philosophy' },
  domains: {
    eyebrow: '01 — What I offer',
    title: 'Three ways to move forward.',
    intro: 'One approach: start from your real situation and your ambitions, and build concrete steps to go further.',
    items: [
      {
        title: 'Career guidance & professional growth',
        text: 'Clarify your choices, shape your project and prepare the next steps of your journey.',
        example: 'For example: choosing your studies, preparing a career change, acing an interview.',
        href: '/accompagnements#jeunes',
        link: 'See career guidance services',
      },
      {
        title: 'Organisation & ways of working',
        text: 'Set clearer priorities, structure your activity and adopt more effective practices.',
        example: 'For example: taking back control of your priorities, structuring your freelance business.',
        href: '/accompagnements#professionnels',
        link: 'See organisation services',
      },
      {
        title: 'Artificial intelligence & training',
        text: 'Understand what AI can do, choose the right tools and learn to use them in real situations.',
        example: 'For example: using ChatGPT or Copilot to write, summarise or prepare a meeting.',
        href: '/formations',
        link: 'See AI training',
      },
    ],
  },
  manifesto: {
    eyebrow: 'Manifesto',
    paragraphs: [
      'We believe growth has no age. That learning has no limit. That technology should amplify people, not replace them.',
      'We believe confidence can be built, skills can be learned, and change can become an opportunity.',
      'In a world that keeps moving, everyone deserves the means to build their next step.',
    ],
    sign: 'Whatever comes next. Make it your move.',
  },
  audiences: {
    eyebrow: '02 — Who it’s for',
    title: 'Every journey has its next step.',
    items: [
      {
        sign: 'Start strong',
        title: 'Students & early careers',
        text: 'Find your direction and step into working life with confidence.',
        list: ['Study & career choices', 'Career plan', 'CV, LinkedIn & interviews'],
        href: '/accompagnements#jeunes',
        link: 'See services',
      },
      {
        sign: 'Move forward',
        title: 'Professionals & freelancers',
        text: 'Grow your career, your organisation and your tools.',
        list: ['Career growth & change', 'Organisation & efficiency', 'AI in everyday work'],
        href: '/accompagnements#professionnels',
        link: 'See services',
      },
      {
        sign: 'Work smarter',
        title: 'Organisations & teams',
        text: 'Evolve team practices and put AI to work, concretely.',
        list: ['AI training', 'Productivity & new methods', 'Tailored workshops'],
        href: '/formations',
        link: 'See AI training',
      },
    ],
  },
  method: {
    eyebrow: '03 — The method',
    title: 'One method, four moves.',
    intro: 'No set duration, no fixed programme: the pace adapts to each person and each team.',
    steps: [
      { label: '01', title: 'Listen', text: 'Your situation, your ambitions, your constraints. We start from what’s real.' },
      { label: '02', title: 'Clarify', text: 'Step back, sort priorities, keep what matters.' },
      { label: '03', title: 'Build', text: 'Concrete steps, a method and the right tools, AI included.' },
      { label: '04', title: 'Evolve', text: 'An action plan, new habits and the autonomy to keep going.' },
    ],
  },
  about: {
    eyebrow: '04 — About me',
    title: 'Between people and technology.',
    text: 'A digital transformation consultant and project manager, mainly in the hospital sector, I’m also developing my expertise in artificial intelligence and running training sessions.',
    quote: '“The Next Move was born from a wish: to bring together my scientific, analytical, managerial and teaching skills in a project that feels like me, and put them at the service of others.”',
    facts: [
      { label: 'Education', text: 'Biomedical sciences · Public health, hospital management' },
      { label: 'Experience', text: 'Digital transformation · Project management · Business analysis' },
      { label: 'AI', text: 'Designing and delivering generative AI training' },
    ],
    link: 'Discover my journey',
    photoAlt: 'Tatiana Rizk during a work session',
  },
  impact: {
    eyebrow: '05 — Impact',
    title: 'What it changes, concretely.',
    eyebrowTalks: '05 — Talks',
    titleTalks: 'In the field.',
    talk: 'Talk',
    feedback: 'My take on it',
  },
  cta: {
    eyebrow: 'Next step',
    text: 'It all starts with a conversation. A free 15-minute discovery call, with no commitment, to understand your needs and choose the right format.',
  },
};

export const HOME: Record<Lang, typeof fr> = { fr, en };
