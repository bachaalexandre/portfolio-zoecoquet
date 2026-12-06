/** Préfixe un chemin du dossier `public/` avec la base du site (ex. /portfolio-zoe-edition). */
export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
