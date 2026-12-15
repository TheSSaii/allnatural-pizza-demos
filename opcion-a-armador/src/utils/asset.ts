/** Devuelve la URL de un archivo de `public/` respetando la base configurada (p. ej. GitHub Pages). */
export function assetUrl(path: string): string {
  const cleanPath = path.replace(/^\/+/, '')
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${cleanPath}`
}
