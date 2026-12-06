/**
 * VIDÉOS
 * YouTube : seul l'identifiant compte (la partie après youtu.be/ ou v=).
 * `featured: true` met une vidéo en avant (carte plus grande).
 */
export type YouTubeVideo = { id: string; num: string; title: string; guest?: string; featured?: boolean };

export const youtube: YouTubeVideo[] = [
  { id: 'XggaQEpjJnk', num: "La Coloc' #3", title: 'La France doit accélérer la transition énergétique' },
  { id: 'wQtNNl9_YqE', num: "La Coloc' #4", title: 'Cet expert nous parle des dérives de la politique', guest: 'Avec Benjamin Morel', featured: true },
  { id: 'XHTIm8JSoBk', num: "La Coloc' #5", title: 'Les coulisses de la traque des criminels de guerre par l’ancien directeur de l’OCLCH' },
];

/**
 * Reels Instagram : l'identifiant est la partie après /reel/ dans le lien.
 * `poster` : l'image d'aperçu (Instagram n'en fournit pas). Une capture de la vidéo au format vertical,
 * déposée dans public/images (ex. 'images/reel-eic.jpg'). Laisser vide pour le cadre noir.
 */
export const reels = {
  csactu: { id: 'DWlexY9jFJi', title: 'Reel CSactu', label: 'CSactu · Instagram', poster: 'images/reel-csactu.jpg' },
  eic: { id: 'DbBElGPOnEJ', title: '#nosstars', label: 'EIC · Instagram', poster: 'images/reel-eic.jpg' },
};

export const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
export const youtubeLink = (id: string) => `https://youtu.be/${id}`;
export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const reelEmbed = (id: string) => `https://www.instagram.com/reel/${id}/embed/`;
export const reelLink = (id: string) => `https://www.instagram.com/reel/${id}/`;
