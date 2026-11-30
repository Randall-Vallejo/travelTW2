import { Helmet } from 'react-helmet-async';

type SEOProps = {
  title: string;
  description: string;
  keywords: string;
  image?: string;
  path?: string;
  robots?: string;
};

const SITE_NAME = 'TravelBol';
const DEFAULT_IMAGE = '/favicon.svg';

function SEO({ title, description, keywords, image = DEFAULT_IMAGE, path = '/', robots = 'index, follow' }: SEOProps) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  // El dominio se configura cuando el sitio esté publicado en Vercel.
  const pageUrl = typeof window !== 'undefined' ? `${window.location.origin}${path}` : path;
  const imageUrl = image.startsWith('http') ? image : `${typeof window !== 'undefined' ? window.location.origin : ''}${image}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="TravelBol" />
      <meta name="robots" content={robots} />
      <meta name="language" content="Spanish" />
      <link rel="canonical" href={pageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="es_BO" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={`Imagen representativa de ${title}`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
}

export default SEO;
