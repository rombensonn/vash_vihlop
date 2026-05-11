import { Helmet } from 'react-helmet-async';
import { business } from '../../data/business';
import { defaultOgImage, type SeoConfig } from '../../data/seo';

export const SeoHelmet = ({ title, description, path, image = defaultOgImage, noIndex }: SeoConfig) => {
  const canonical = `${business.baseUrl}${path === '/' ? '/' : path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="ru_RU" />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};
