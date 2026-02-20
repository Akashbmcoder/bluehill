import { Helmet } from 'react-helmet-async';

function Seo({ title, description, keywords = [], image = '', noIndex = false }) {
  const fullTitle = title ? `${title} | Bluehill International School` : 'Bluehill International School';
  const keywordValue = Array.isArray(keywords) ? keywords.join(', ') : keywords;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywordValue ? <meta name="keywords" content={keywordValue} /> : null}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {image ? <meta property="og:image" content={image} /> : null}
      {noIndex ? <meta name="robots" content="noindex, nofollow" /> : null}
    </Helmet>
  );
}

export default Seo;
