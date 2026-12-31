import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "Nos expertises en rénovation et aménagement", description: "Rénovation intérieure, conception de cuisines, agencement sur mesure et sols : découvrez les expertises de Kaza Intérieur à Anglet, Biarritz et Bayonne.", path: "/services", });
export default function Page(){return <RefonteShell className={"metier-page expertises-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Expertises", "item": "https://www.kaza-interieur.fr/services"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Expertises</span></nav></div>
<section className={"wrap expertise-intro"}>
<div className={"metier-copy"}><h1>Nos expertises en rénovation et aménagement intérieur</h1></div>
<p>Rénover un logement, concevoir une cuisine ou repenser vos espaces : Kaza Intérieur vous accompagne à Anglet, Biarritz, Bayonne et sur la Côte basque, selon vos besoins et votre budget.</p>
</section>
<section className={"wrap expertise-showcase"} aria-label={"Les expertises de Kaza Intérieur"}>
<article className={"expertise-primary"}>
<figure><Image src={"/kaza-refonte/salon.jpg"} alt={"Salon et cuisine ouverte, aux tons chaleureux et rangements en bois"} width={1400} height={933} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /></figure>
<div className={"expertise-primary-copy"}><h2>Rénovation intérieure</h2><p>Transformez votre maison ou votre appartement, d’une pièce à l’ensemble du logement. Nous réunissons les compétences nécessaires pour accompagner votre projet, du conseil aux travaux.</p><a className={"button"} href={"/services/renovation-interieure"}>Découvrir la rénovation</a></div>
</article>
<div className={"expertise-specialties"}>
<article><figure><Image src={"/kaza-refonte/cuisine.jpg"} alt={"Cuisine contemporaine aux façades en bois et plan de travail clair"} width={1400} height={933} loading={"lazy"} sizes="(max-width: 760px) 100vw, 55vw" /></figure><h2>Conception de cuisines</h2><p>Conception, fourniture et installation de cuisines personnalisées, adaptées à votre quotidien et à votre budget.</p><a className={"expertise-link"} href={"/services/cuisines"}>Découvrir nos cuisines</a></article>
<article><figure><Image src={"/kaza-refonte/agencement.jpg"} alt={"Dressing aménagé avec penderies, étagères et rangements intégrés en bois"} width={1400} height={2100} loading={"lazy"} sizes="(max-width: 760px) 100vw, 55vw" /></figure><h2>Agencement intérieur</h2><p>Dressings, placards, bibliothèques et rangements intégrés pour optimiser chaque espace.</p><a className={"expertise-link"} href={"/services/amenagement-interieur"}>Découvrir nos agencements</a></article>
<article><figure><Image src={"/kaza-refonte/hero.jpg"} alt={"Salon contemporain aux finitions soignées et tons chaleureux"} width={1800} height={1200} loading={"lazy"} sizes="(max-width: 760px) 100vw, 55vw" /></figure><h2>Sols et parquets</h2><p>Conseil, préparation et pose de parquets et revêtements de sol adaptés à votre intérieur.</p><a className={"expertise-link"} href={"/services/pose-parquet"}>Découvrir nos sols</a></article>
</div>
</section>
<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}><div><h2>Parlons de votre projet.</h2><p>Un projet global ou une pièce à réaménager ? Échangeons sur vos besoins.</p></div><div className={"metier-contact-actions"}><a className={"button"} href={"/contact"}>Demander un devis</a><a className={"textlink"} href={"/realisations"}>Découvrir nos réalisations</a></div></div></section>
</RefonteShell>;}
