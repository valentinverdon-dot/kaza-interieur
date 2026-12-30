export const SITE_URL = "https://www.kaza-interieur.fr";
export const SOCIAL_IMAGE_URL = `${SITE_URL}/opengraph-image`;
export const SOCIAL_IMAGE_ALT =
  "Kaza Intérieur — rénovation et aménagement intérieur au Pays basque";

// Vercel Preview deployments stay non-indexable. Local tests can opt in.
export const INDEXABLE = process.env.VERCEL_ENV === "production" || process.env.KAZA_ENABLE_INDEXING === "true";
