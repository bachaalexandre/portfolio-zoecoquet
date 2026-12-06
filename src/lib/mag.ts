import { summer } from '../data/articles';
import { asset } from './fil';

/** Outils pour le magazine à feuilleter (une image par page). */
export const pad = (i: number) => String(i).padStart(2, '0');
export const summerPage = (n: number) => asset(`${summer.folder}/p-${pad(n)}.jpg`);
export const summerPages = () =>
  Array.from({ length: summer.pages }, (_, i) => ({
    src: summerPage(i + 1),
    alt: `${summer.title}, page ${i + 1}`,
    cap: summer.title,
    meta: `Page ${i + 1}`,
  }));
