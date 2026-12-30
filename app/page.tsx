import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "Entreprise de rénovation à Anglet et au Pays basque", description: "Kaza Intérieur accompagne vos projets de rénovation et d’aménagement à Anglet, Biarritz, Bayonne et sur la Côte basque. Parlons de votre projet.", path: "/", });
export default function Page(){return <RefonteShell className={"home-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", "@id": "https://www.kaza-interieur.fr/#kaza-interieur", "name": "Kaza Intérieur", "url": "https://www.kaza-interieur.fr/", "description": "Entreprise de rénovation et d’aménagement intérieur basée à Anglet : rénovation intérieure, conception de cuisines, agencement et revêtements de sol.", "telephone": "+33620400372", "email": "valentin@kaza-interieur.fr", "areaServed": [{"@type": "City", "name": "Anglet"}, {"@type": "City", "name": "Biarritz"}, {"@type": "City", "name": "Bayonne"}, {"@type": "City", "name": "Bidart"}, {"@type": "City", "name": "Bassussarry"}, {"@type": "City", "name": "Arcangues"}], "address": {"@type": "PostalAddress", "addressLocality": "Anglet", "addressRegion": "Nouvelle-Aquitaine", "addressCountry": "FR"}}).replace(/</g,"\\u003c")}} /><section className={"ed-hero wrap"} id={"accueil"}>
<div className={"ed-hero-copy"}>
<p className={"ed-place"}>Anglet · Côte basque</p>
<h1>Rénovation et aménagement intérieur <em>sur la Côte basque.</em></h1>
<p>Basée à Anglet, Kaza Intérieur vous accompagne dans la rénovation de votre logement, la conception de votre cuisine et l’aménagement de vos espaces. Des solutions adaptées à votre mode de vie, à vos envies et à votre budget.</p>
<div className={"ed-actions"}><a className={"button"} href={"/contact"}>Parlons de votre projet</a><a className={"ed-link"} href={"#expertises"}>Nos expertises</a></div>
</div>
<figure className={"ed-hero-image"}><Image src={"/kaza-refonte/salon.jpg"} alt={"Salon et cuisine ouverts, avec des rangements en bois et une lumière naturelle"} width={1400} height={933} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/spacious-living-room-and-kitchen-with-wooden-built-in-shelves-p_9w69xML7o"} target={"_blank"} rel={"noopener"}>Clay Banks / Unsplash</a></figcaption></figure>
</section>
<section className={"ed-expertises wrap"} id={"expertises"}>
<div className={"ed-heading"}><h2>Nos expertises</h2><a className={"ed-link"} href={"/services"}>Toutes nos expertises</a></div>
<div className={"ed-expertise-layout"}>
<article className={"ed-feature"} id={"renovation"}>
<figure><Image src={"/kaza-refonte/hero.jpg"} alt={"Salon lumineux, bois et mobilier aux tons naturels"} loading={"lazy"} width={1800} height={1200} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Inspiration · <a href={"https://unsplash.com/photos/modern-living-room-with-beige-furniture-BRgyXJDJKBk"} target={"_blank"} rel={"noopener"}>Alef Morais / Unsplash</a></figcaption></figure>
<h3><a href={"/services/renovation-interieure"}>Rénovation intérieure</a></h3><p>Rénover votre maison ou votre appartement pour créer des espaces adaptés à votre quotidien.</p><a className={"ed-link"} href={"/services/renovation-interieure"}>Découvrir la rénovation intérieure</a>
</article>
<div className={"ed-services"}>
<article id={"cuisines"}><figure><Image src={"/kaza-refonte/cuisine.jpg"} alt={"Cuisine contemporaine avec façades en bois et plan de travail clair"} loading={"lazy"} width={1400} height={933} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Inspiration · <a href={"https://unsplash.com/photos/modern-kitchen-with-walnut-cabinets-6nKmXEreRqI"} target={"_blank"} rel={"noopener"}>Antoine Pouligny / Unsplash</a></figcaption></figure><div><h3><a href={"/services/cuisines"}>Conception de cuisines</a></h3><p>De la conception à l’installation, nous créons des cuisines personnalisées, adaptées à votre espace, à vos envies et à votre budget.</p><a className={"ed-link"} href={"/services/cuisines"}>Découvrir nos cuisines</a></div></article>
<article id={"agencement"}><figure><Image src={"/kaza-refonte/agencement.jpg"} alt={"Dressing avec étagères en bois et penderies"} loading={"lazy"} width={1400} height={2100} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Inspiration · <a href={"https://unsplash.com/photos/walk-in-closet-with-wooden-shelves-eS5kmDAIhbw"} target={"_blank"} rel={"noopener"}>PAINTIT / Unsplash</a></figcaption></figure><div><h3><a href={"/services/amenagement-interieur"}>Agencement intérieur</a></h3><p>Optimisez vos espaces grâce à des dressings, bibliothèques et rangements sur mesure.</p><a className={"ed-link"} href={"/services/amenagement-interieur"}>Découvrir nos agencements</a></div></article>
<article className={"ed-service-floor"} id={"sols"}><div><h3><a href={"/services/pose-parquet"}>Sols et parquets</a></h3><p>Des revêtements de sol adaptés à votre habitat, à vos usages et à vos envies.</p></div><a className={"ed-link"} href={"/services/pose-parquet"}>Découvrir nos sols</a></article>
</div></div>
</section>
<section className={"ed-projects wrap"} id={"realisations"}>
<div><h2>Nos réalisations</h2><a className={"ed-link"} href={"/realisations"}>Tous nos projets</a></div>
<div className={"ed-project-list"}>
<a href={"/realisations/pose-cuisine-ixina-anglet"}><span>Installation d’une cuisine Ixina</span><small>Anglet · Cuisine</small></a>
<a href={"/realisations/amenagement-escalier-sur-mesure-bayonne"}><span>Aménagement d’un escalier sur mesure</span><small>Bayonne · Agencement</small></a>
<a href={"/realisations/pose-parquet-massif-biarritz"}><span>Pose de parquet massif</span><small>Biarritz · Parquet</small></a>
</div>
</section>
<section className={"ed-process"} id={"methode"}>
<div className={"wrap ed-process-inner"}>
<header className={"ed-process-heading"}><h2>Votre projet, en 4 étapes.</h2></header>
<ol className={"ed-process-list"}>
<li><div><h3>Premier échange</h3><p>Nous échangeons sur vos besoins, vos envies et votre budget.</p></div></li>
<li><div><h3>Visite technique</h3><p>Nous étudions votre intérieur, ses possibilités et ses contraintes.</p></div></li>
<li><div><h3>Conception et devis</h3><p>Nous définissons ensemble les solutions, les matériaux et les travaux à réaliser.</p></div></li>
<li><div><h3>Réalisation des travaux</h3><p>Une fois le devis validé, nous réalisons les travaux convenus avec une attention particulière portée à la qualité et aux finitions.</p></div></li>
</ol>
</div>
</section>
<section className={"ed-company"} id={"kaza"}>
<div className={"wrap ed-company-inner"}>
<div className={"ed-company-local"}><h2>Une entreprise locale.<br />Une approche humaine.</h2><p>Kaza Intérieur est une entreprise de rénovation et d’aménagement intérieur basée à Anglet. Nous accompagnons les particuliers à Biarritz, Bayonne, Bidart, Bassussarry, Arcangues et dans les communes environnantes du Pays basque.</p><a className={"ed-link"} href={"/a-propos"}>Découvrir Kaza Intérieur</a></div>
<div className={"ed-company-pro"} id={"professionnels"}><h3>Vous êtes professionnel ?</h3><p>Architectes, décorateurs et maîtres d’œuvre : Kaza vous accompagne dans vos projets de conception de cuisines, d’agencement et d’aménagement intérieur.</p><a className={"ed-link"} href={"/professionnels"}>Nos collaborations professionnelles</a></div>
</div>
</section>
<section className={"ed-contact"} id={"contact"}><div className={"wrap ed-contact-inner"}><div><h2>Parlons de votre projet.</h2><p>Vous envisagez de rénover votre logement, de concevoir une cuisine ou de repenser votre intérieur ? Échangeons sur votre projet.</p></div><div className={"ed-actions"}><a className={"button"} href={"/contact"}>Demander un devis</a><a className={"ed-link"} href={"tel:+33620400372"}>06 20 40 03 72</a></div></div></section>
</RefonteShell>;}
