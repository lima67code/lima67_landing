import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://lima67.com';

interface SeoProps {
  /** Contenido de <title>. Si se omite, no se renderiza. */
  title?: string;
  /** Contenido de <meta name="description">. Si se omite, no se renderiza. */
  description?: string;
  /** Añade <meta name="robots" content="noindex, follow"> (p. ej. en la 404). */
  noIndex?: boolean;
}

/** Ruta canónica: sin barra final, salvo la portada "/". */
function canonicalPath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/**
 * Etiquetas SEO por ruta. React 19 eleva <title>, <meta> y <link> al <head>
 * automáticamente y los retira al desmontar el componente.
 */
export default function Seo({ title, description, noIndex = false }: SeoProps) {
  const { pathname } = useLocation();
  const canonical = `${SITE_URL}${canonicalPath(pathname)}`;

  return (
    <>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {noIndex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={canonical} />
    </>
  );
}
