/**
 * Construye rutas para archivos estáticos ubicados en public/.
 * Respeta automáticamente la base configurada por Vite:
 * "/" en local/Render y "/<repositorio>/" en GitHub Pages.
 */
export function asset(path: string): string {
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) {
    return path;
  }

  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
