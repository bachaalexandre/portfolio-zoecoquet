/**
 * PHOTOGRAPHIES
 * Une série = un écran. Pour ajouter une photo : la déposer dans public/images
 * (1600 px de large suffit) puis ajouter une ligne dans `photos`.
 * 5 à 7 photos par série rendent le mieux sur le fil.
 */
export type Photo = { src: string; cap: string; alt: string };
export type Series = {
  id: string;
  kicker: string;
  title: string;
  sub: string;
  meta: string;
  text: string;
  frames: string[];
  photos: Photo[];
};

export const series: Series[] = [
  {
    id: 'photos',
    kicker: 'Photographies · Série 1/3',
    title: '1er mai 2025',
    sub: 'manifestation, Paris',
    meta: '1er mai 2025, Paris',
    text: 'Photographe autodidacte, Zoé suit le cortège parisien du 1er mai, au plus près des manifestants et des élus.',
    frames: ['19', '20', '21', '22'],
    photos: [
      { src: 'images/mai1.jpg', cap: 'Le cortège', alt: 'Foule et ballon CGT dans le cortège du 1er mai à Paris' },
      { src: 'images/mai2.jpg', cap: 'Cordon de police', alt: 'Cordon de policiers face au cortège, dans la fumée' },
      { src: 'images/mai3.jpg', cap: 'Drapeaux dans le cortège', alt: 'Drapeaux et pancartes dans le cortège' },
      { src: 'images/mai4.jpg', cap: 'Élus en tête de cortège', alt: 'Élus portant l’écharpe tricolore en tête de cortège' },
      { src: 'images/boyard.jpg', cap: 'Louis Boyard', alt: 'Louis Boyard au micro, écharpe tricolore' },
      { src: 'images/melenchon.jpg', cap: 'Jean-Luc Mélenchon', alt: 'Jean-Luc Mélenchon dans la foule' },
      { src: 'images/coquerel.jpg', cap: 'Éric Coquerel', alt: 'Éric Coquerel poing levé, écharpe tricolore' },
    ],
  },
  {
    id: 'photos-13-novembre',
    kicker: 'Photographies · Série 2/3',
    title: '13 novembre 2025',
    sub: 'les 10 ans des attentats',
    meta: '13 novembre 2025, Paris',
    text: 'Dix ans après les attentats de Paris et de Saint-Denis, elle photographie le recueillement, les hommages et la foule réunie jusque devant le Bataclan.',
    frames: ['23', '24', '25', '26'],
    photos: [
      { src: 'images/nov1.jpg', cap: '« Paris se souvient »', alt: 'Banderole « Paris se souvient » sur une façade' },
      { src: 'images/nov2.jpg', cap: 'Les hommages', alt: 'Fleurs et portraits déposés en hommage aux victimes' },
      { src: 'images/nov3.jpg', cap: 'Recueillement', alt: 'Personnes déposant des fleurs' },
      { src: 'images/nov4.jpg', cap: 'Les bougies', alt: 'Bougies allumées parmi les fleurs' },
      { src: 'images/nov5.jpg', cap: 'La foule, le soir', alt: 'Foule rassemblée le soir autour des hommages' },
      { src: 'images/nov6.jpg', cap: 'Le Bataclan', alt: 'Enseigne lumineuse du Bataclan dans la nuit' },
    ],
  },
  {
    id: 'photos-conferences',
    kicker: 'Photographies · Série 3/3',
    title: 'Conférences',
    sub: 'CSactu',
    meta: 'Pôle conférence CSactu',
    text: 'Photographe du pôle conférence de CSactu : la rencontre avec Raphaël Glucksmann, député européen (mars 2025), puis avec Rachida Dati, alors ministre de la Culture (novembre 2025).',
    frames: ['27', '28', '29', '30'],
    photos: [
      { src: 'images/glucksmann.jpg', cap: 'Avec Raphaël Glucksmann, mars 2025', alt: 'Raphaël Glucksmann avec l’équipe de CSactu' },
      { src: 'images/dati1.jpg', cap: 'Arrivée de la ministre de la Culture', alt: 'Arrivée de Rachida Dati' },
      { src: 'images/dati2.jpg', cap: 'Rachida Dati et Alexis Fournet (président de CSactu)', alt: 'Rachida Dati et Alexis Fournet' },
      { src: 'images/dati3.jpg', cap: 'Rachida Dati et Alexis Fournet, au micro', alt: 'Alexis Fournet au micro à côté de Rachida Dati' },
      { src: 'images/dati4.jpg', cap: 'La conférence', alt: 'Rachida Dati et Alexis Fournet assis sur scène' },
      { src: 'images/dati5.jpg', cap: 'L’équipe d’organisation avec Rachida Dati', alt: 'Photo de groupe de l’équipe d’organisation avec Rachida Dati' },
    ],
  },
];

/** Photos montrées sur l'écran d'accueil des photographies (5 au maximum). Le reste est sur la page Photographies. */
export const homePicks = ['images/mai1.jpg', 'images/boyard.jpg', 'images/nov4.jpg', 'images/nov6.jpg', 'images/dati4.jpg'];
