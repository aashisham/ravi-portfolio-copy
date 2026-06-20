/**
 * Per-page SEO — title, meta description, canonical, Open Graph / Twitter
 * cards, and optional JSON-LD structured data. Wrap the app in
 * <HelmetProvider> (done in main.tsx).
 */
import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Dr. Ravi Raj Timasina — Consultant Psychiatrist';
const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://drraviraj.com';
const DEFAULT_DESC =
  'Compassionate, evidence-based psychiatric care in Pokhara, Nepal — anxiety, mood disorders, trauma, de-addiction, and child & adolescent psychiatry.';

interface Props {
  title?: string;
  description?: string;
  /** Path beginning with "/" — used for the canonical URL. */
  path?: string;
  image?: string;
  /** Alt text describing the social-share image (og:image:alt). */
  imageAlt?: string;
  type?: 'website' | 'article';
  /** Optional JSON-LD object(s) for structured data. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function Seo({ title, description, path, image, imageAlt, type = 'website', jsonLd }: Props) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const desc = description || DEFAULT_DESC;
  const url = `${SITE_URL}${path ?? ''}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={image} />}
      {image && imageAlt && <meta property="og:image:alt" content={imageAlt} />}

      {/* Twitter */}
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      {image && <meta name="twitter:image" content={image} />}
      {image && imageAlt && <meta name="twitter:image:alt" content={imageAlt} />}

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}

/** Site-wide Physician / MedicalBusiness structured data for the homepage. */
export const physicianJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Physician',
  name: SITE_NAME,
  url: SITE_URL,
  medicalSpecialty: 'Psychiatric',
  description: DEFAULT_DESC,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shantipath 10, Amarsingh',
    addressLocality: 'Pokhara',
    addressRegion: 'Gandaki',
    addressCountry: 'NP',
  },
  telephone: '+977-9856085995',
};
