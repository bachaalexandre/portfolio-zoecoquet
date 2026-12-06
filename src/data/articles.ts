/**
 * ARTICLES DU PARISIEN (stage au service international, septembre à octobre 2026)
 * Pour ajouter un article : copier un bloc et remplir les champs.
 * `print` (facultatif) : mention de l'édition papier.
 */
export type Article = {
  date: string;
  title: string;
  chapo: string;
  byline: string;
  url: string;
  print?: string;
  /** true : affiché sur l'écran d'accueil des articles (3 au maximum). */
  featured?: boolean;
};

export const parisien: { label: string; items: Article[] } = {
  label: 'Le Parisien · International',
  items: [
    {
      date: '8 sept. 2026',
      title: '« J’ai foncé vers lui » : comment l’influenceuse Louise Aubery a réussi à interviewer le président sud-coréen',
      chapo: 'L’échange entre la créatrice de contenu et les présidents français et coréen est devenu viral en moins de 24 heures.',
      byline: 'Zoé Coquet',
      url: 'https://www.leparisien.fr/international/jai-fonce-vers-lui-comment-linfluenceuse-louise-aubery-a-reussi-a-interviewer-le-president-sud-coreen-sous-les-yeux-demmanuel-macron-08-09-2026-5KN33FUEYZETLKJRVXZL2AJLJ4.php',
    },
    {
      date: '11 sept. 2026',
      title: 'L’offensive éclair des houthistes',
      chapo: 'Les rebelles se sont emparés du détroit de Bab-el-Mandeb, sur la mer Rouge. Après Ormuz, un autre passage maritime capital pourrait être verrouillé.',
      byline: 'Zoé Coquet (avec C. D. S.)',
      url: 'https://www.leparisien.fr/international/au-yemen-les-houthistes-semparent-du-detroit-de-bal-el-mandeb-apres-une-offensive-eclair-11-09-2026-B7IKP4HO2ZBSRMUIFKDVTOHCIQ.php',
      print: 'Édition papier du 12 sept., p. 9',
    },
    {
      date: '16 sept. 2026',
      featured: true,
      title: 'Qui sont les houthistes du Yémen ?',
      chapo: 'Décryptage d’un mouvement armé avec lequel le Proche-Orient et le monde doivent désormais compter.',
      byline: 'Zoé Coquet',
      url: 'https://www.leparisien.fr/international/allies-de-liran-forts-de-300-000-hommes-des-enfants-soldats-des-6-ans-qui-sont-les-houthistes-du-yemen-16-09-2026-NDOWOSENRREFDBXOXPGNORISIY.php',
      print: 'Édition papier du 17 sept., p. 12',
    },
    {
      date: '23 sept. 2026',
      title: 'À l’ONU, Macron fustige le retour de « la loi de la jungle »',
      chapo: 'Entretien avec le politologue Bertrand Badie : pour le spécialiste du multilatéralisme, les Nations unies ne sont plus adaptées au monde actuel.',
      byline: 'Zoé Coquet avec Charles de Saint Sauveur',
      url: 'https://www.leparisien.fr/international/a-lonu-macron-fustige-le-retour-de-la-loi-de-la-jungle-le-coeur-des-nations-unies-a-cesse-de-battre-23-09-2026-TQDFHDE2F5DXTFJ2VKVHXY6QQU.php',
    },
    {
      date: '23 sept. 2026',
      title: 'Sur Taïwan, Donald Trump « pris à son propre piège »',
      chapo: 'Le président américain a fait de la sécurité de l’île un sujet de négociations avec Xi Jinping, dont les exigences sont de plus en plus dures à satisfaire.',
      byline: 'Zoé Coquet et Robin Korda',
      url: 'https://www.leparisien.fr/international/etats-unis/rencontre-trump-xi-jinping-pourquoi-les-etats-unis-sont-pris-au-piege-sur-taiwan-23-09-2026-3QAS2KBZENACNJGFALTY5WXJSQ.php',
      print: 'Édition papier du 24 sept., p. 11',
    },
    {
      date: '28 sept. 2026',
      featured: true,
      title: 'Deux favorites pour diriger l’ONU',
      chapo: 'Pour la première fois depuis la création de l’organisation, deux candidates se détachent pour succéder à Antonio Guterres.',
      byline: 'Zoé Coquet',
      url: 'https://www.leparisien.fr/international/qui-prendra-la-tete-de-lonu-vers-un-duel-de-femmes-pour-prendre-la-succession-dantonio-guterres-28-09-2026-UXQ3ZXGFVNF5FNZUZNHT65NPDQ.php',
      print: 'Édition papier du 29 sept., p. 13',
    },
    {
      date: '5 oct. 2026',
      featured: true,
      title: '« On croyait que le parti allait disparaître » : un nouveau vent indépendantiste souffle sur le Québec',
      chapo: 'Le jour des élections provinciales, le Parti québécois est donné en tête des sondages. Avant un référendum sur l’indépendance ?',
      byline: 'Zoé Coquet',
      url: 'https://www.leparisien.fr/international/on-croyait-que-le-parti-allait-disparaitre-un-nouveau-vent-independantiste-souffle-sur-le-quebec-05-10-2026-EOW55DQMKZHQDMBI2BXHQJKQPA.php',
    },
  ],
};

/** Couvertures du CS Mag (images dans public/images). */
export const mags = [
  { src: 'images/mag-mars.jpg', cap: 'CS Mag, mars 2025', alt: 'Couverture du CS Mag de mars 2025' },
  { src: 'images/mag-juin.jpg', cap: 'CS Mag, juin 2025', alt: 'Couverture du CS Mag de juin 2025' },
];

/**
 * Le Mag édition Summer 2025, feuilletable page par page.
 * Pages dans public/mag/summer-2025 (p-01.jpg … p-44.jpg).
 */
export const summer = {
  title: 'CS Mag, édition Summer 2025',
  cover: 'mag/summer-2025/p-01.jpg',
  folder: 'mag/summer-2025',
  pages: 44,
  // Une page mise en avant sur le fil (numéro de page).
  highlight: { page: 36, cap: 'La playlist de Zoé, p. 36' },
};
