import { SITE_URL } from "@/lib/site-config";

export const BUSINESS_ID = `${SITE_URL}/#kaza-interieur`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const serviceAreas = [
  "Anglet", "Biarritz", "Bayonne", "Bidart", "Bassussarry", "Arcangues",
  "Boucau", "Tarnos", "Saint-Pierre-d’Irube", "Mouguerre", "Guéthary",
  "Ahetze", "Arbonne", "Ustaritz",
].map(name => ({ "@type": "City", name }));

export const businessReference = {
  "@type": "HomeAndConstructionBusiness",
  "@id": BUSINESS_ID,
  name: "Kaza Intérieur",
};

const services = [
  { path: "renovation-interieure", name: "Rénovation intérieure" },
  { path: "cuisines", name: "Conception, fourniture et installation de cuisines" },
  { path: "amenagement-interieur", name: "Agencement intérieur sur mesure" },
  { path: "pose-parquet", name: "Parquets et revêtements de sol" },
];

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "Kaza Intérieur",
      inLanguage: "fr-FR",
      publisher: { "@id": BUSINESS_ID },
    },
    {
      ...businessReference,
      url: SITE_URL,
      description: "Entreprise de rénovation et d’aménagement intérieur basée à Anglet : rénovation intérieure, conception de cuisines, agencement et revêtements de sol.",
      telephone: "+33620400372",
      email: "valentin@kaza-interieur.fr",
      founder: { "@type": "Person", name: "Valentin Verdon" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Anglet",
        addressRegion: "Nouvelle-Aquitaine",
        addressCountry: "FR",
      },
      areaServed: serviceAreas,
      sameAs: [
        "https://www.instagram.com/kaza.interieur/",
        "https://www.linkedin.com/company/kaza-int%C3%A9rieur/",
        "https://maps.app.goo.gl/FyuyZwgGQ1B1UjQt8",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+33620400372",
        email: "valentin@kaza-interieur.fr",
        contactType: "customer service",
        availableLanguage: "fr",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Expertises Kaza Intérieur",
        itemListElement: services.map(({ path, name }) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${SITE_URL}/services/${path}#service`,
            name,
            url: `${SITE_URL}/services/${path}`,
          },
        })),
      },
    },
  ],
};
