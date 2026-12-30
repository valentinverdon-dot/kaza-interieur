import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "Rénovation maison et appartement au Pays basque", description: "Rénovez votre maison ou appartement au Pays basque avec Kaza Intérieur : cuisines, salles de bains, agencement, sols et travaux de rénovation. Parlons de votre projet.", path: "/services/renovation-interieure", });
export default function Page(){return <RefonteShell className={"metier-page renovation-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Rénovation intérieure de maisons et d’appartements", "serviceType": "Rénovation intérieure et aménagement", "provider": {"@type": "Organization", "name": "Kaza Intérieur", "@id": "https://www.kaza-interieur.fr/#kaza-interieur"}, "areaServed": [{"@type": "City", "name": "Anglet"}, {"@type": "City", "name": "Biarritz"}, {"@type": "City", "name": "Bayonne"}, {"@type": "City", "name": "Bidart"}, {"@type": "City", "name": "Bassussarry"}, {"@type": "City", "name": "Arcangues"}], "description": "Rénovation intérieure de maisons et d’appartements : cuisines, salles de bains, agencement, sols et finitions, avec un réseau d’artisans spécialisés selon les besoins et le périmètre défini pour chaque projet.", "@id": "https://www.kaza-interieur.fr/services/renovation-interieure#service"}).replace(/</g,"\\u003c")}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Expertises", "item": "https://www.kaza-interieur.fr/services"}, {"@type": "ListItem", "position": 3, "name": "Rénovation intérieure", "item": "https://www.kaza-interieur.fr/services/renovation-interieure"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><a href={"/services"}>Expertises</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Rénovation intérieure</span></nav></div>
<section className={"wrap metier-hero"}>
<div className={"metier-copy"}>
<p className={"location"}><span></span> Anglet · Côte basque</p>
<h1>Rénovation de maisons et d’appartements au Pays basque</h1>
<p className={"intro"}>Vous venez d’acquérir un logement ou souhaitez rénover votre intérieur ? Basée à Anglet, Kaza Intérieur accompagne vos projets de rénovation de maisons et d’appartements, de la définition des besoins à la réalisation des travaux convenus.</p>
<div className={"actions"}><a className={"button"} href={"/contact?projet=R%C3%A9novation%20int%C3%A9rieure"}>Échanger sur mon projet</a><a className={"secondary"} href={"#travaux"}>Découvrir nos solutions</a></div>
</div>
<figure><Image src={"/kaza-refonte/salon.jpg"} alt={"Intérieur de maison rénové en bois clair et tons naturels, cuisine ouverte sur le salon"} width={1400} height={933} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/spacious-living-room-and-kitchen-with-wooden-built-in-shelves-p_9w69xML7o"} target={"_blank"} rel={"noopener"}>Clay Banks / Unsplash</a></figcaption></figure>
</section>
<div className={"trust"}><div className={"wrap trust-row"}><div><span className={"mark"}></span>Une entreprise locale</div><div><span className={"mark"}></span>Un projet défini ensemble</div><div><span className={"mark"}></span>Un devis adapté à vos besoins</div></div></div>

<section className={"section wrap metier-types"} id={"types"}>
<div className={"section-heading"}><h2>Des projets de rénovation adaptés à votre logement.</h2><p>Que vous souhaitiez moderniser votre logement ou repenser plusieurs pièces, nous étudions votre projet dans son ensemble.</p></div>
<div className={"metier-type-grid"}>
<article><h3>Rénovation d’appartement</h3><p>Après un achat immobilier, avant un emménagement ou pour améliorer votre quotidien, nous repensons les espaces et les usages : cuisine, salle de bains, sols, murs et rangements. Nous définissons les travaux en tenant compte de la configuration de l’appartement, des contraintes et de votre budget.</p></article>
<article><h3>Rénovation de maison</h3><p>Moderniser les pièces de vie, rénover une cuisine ou une salle de bains, revoir les cloisons, les revêtements et les finitions : nous privilégions une vision d’ensemble pour créer un intérieur cohérent, qu’il s’agisse de votre résidence principale ou secondaire.</p></article>
</div>
</section>

<section className={"renovation-expertises"} id={"travaux"}><div className={"wrap renovation-expertises-inner"}>
<div className={"renovation-expertises-heading"}><h2>Des travaux de rénovation qui se complètent.</h2><p>Nos expertises et notre réseau d’artisans spécialisés, selon les besoins de votre projet.</p></div>
<div className={"renovation-expertises-layout"}>
<figure><Image src={"/kaza-refonte/hero.jpg"} alt={"Salon aux finitions soignées et aux tons chaleureux"} width={1800} height={1200} loading={"lazy"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/modern-living-room-with-beige-furniture-BRgyXJDJKBk"} target={"_blank"} rel={"noopener"}>Alef Morais / Unsplash</a></figcaption></figure>
<div className={"renovation-expertises-grid"}>
<article><h3><a href={"/services/cuisines"}>Conception de cuisines</a></h3><p>Des cuisines personnalisées, de la conception à la fourniture et à l’installation.</p></article>
<article><h3>Rénovation de salles de bains</h3><p>Aménagement, douche, sanitaires, revêtements et rangements adaptés.</p></article>
<article><h3><a href={"/services/amenagement-interieur"}>Agencement intérieur</a></h3><p>Dressings, placards, bibliothèques et rangements intégrés sur mesure.</p></article>
<article><h3><a href={"/services/pose-parquet"}>Parquets et revêtements de sol</a></h3><p>Choix des matériaux, préparation et pose des sols pour un intérieur cohérent.</p></article>
<article><h3>Cloisons, murs et finitions</h3><p>Plâtrerie, cloisons, maçonnerie adaptée, peinture et finitions.</p></article>
<article><h3>Installations techniques</h3><p>Électricité, plomberie et climatisation, avec notre réseau d’artisans.</p></article>
</div></div>
<p className={"renovation-expertises-note"}>Le périmètre des travaux, les intervenants et les modalités de collaboration sont définis avec vous avant tout engagement.</p>
</div></section>

<section className={"section wrap metier-projects"}>
<div className={"section-heading"}><h2>Nos réalisations au Pays basque</h2><a className={"textlink"} href={"/realisations"}>Tous nos projets</a></div>
<div className={"metier-proof-grid"}>
<article><p className={"metier-place"}>Anglet</p><h3><a href={"/realisations/pose-cuisine-ixina-anglet"}>Installation de cuisine</a></h3></article>
<article><p className={"metier-place"}>Bayonne</p><h3><a href={"/realisations/amenagement-escalier-sur-mesure-bayonne"}>Agencement d’un escalier</a></h3></article>
<article><p className={"metier-place"}>Biarritz</p><h3><a href={"/realisations/pose-parquet-massif-biarritz"}>Pose de parquet massif</a></h3></article>
</div>

</section>

<section className={"renovation-method"} id={"methode"}><div className={"wrap renovation-method-inner"}>
<h2>Votre rénovation, en 4 étapes.</h2>
<ol className={"renovation-method-steps"}>
<li><div><h3>Premier échange</h3><p>Nous faisons le point sur le logement, vos attentes, votre budget et le calendrier souhaité.</p></div></li>
<li><div><h3>Visite technique</h3><p>Nous étudions les contraintes et identifions les travaux et les métiers nécessaires.</p></div></li>
<li><div><h3>Conception et devis</h3><p>Nous définissons les solutions, les matériaux, les prestations et les modalités d’intervention avant votre accord.</p></div></li>
<li><div><h3>Réalisation des travaux</h3><p>Les travaux convenus sont réalisés conformément au périmètre défini pour votre projet.</p></div></li>
</ol>
<a className={"button"} href={"/contact?projet=R%C3%A9novation%20int%C3%A9rieure"}>Présenter mon projet</a>
</div></section>

<section className={"section wrap metier-faq"} id={"questions"}>
<div><p className={"location"}><span></span> Préparer votre projet</p><h2>Vos questions sur la rénovation.</h2><p className={"metier-faq-intro"}>Nous intervenons à Anglet, Biarritz, Bayonne, Bidart, Bassussarry, Arcangues et dans les communes environnantes.</p><a className={"textlink"} href={"/faq"}>Toutes les questions fréquentes</a></div>
<div className={"metier-questions"}>
<details><summary>Puis-je rénover plusieurs pièces à la fois ?</summary><p>Oui. Nous étudions les rénovations qui associent plusieurs pièces et plusieurs métiers, notamment une cuisine, une salle de bains, des sols, des cloisons ou des finitions. Selon le projet, nous faisons appel à notre réseau d’artisans spécialisés. Le périmètre et les modalités d’intervention sont définis avant l’engagement.</p></details>
<details><summary>Pouvez-vous accompagner la rénovation d’une salle de bains ?</summary><p>Oui, nous étudions votre projet de salle de bains, notamment l’aménagement, les équipements, la plomberie et les revêtements. Nous définissons les prestations et les artisans à mobiliser selon vos besoins.</p></details>
<details><summary>Combien coûte une rénovation intérieure ?</summary><p>Le budget dépend de la surface, de l’état du logement, des travaux et des matériaux choisis. Un premier échange et, selon les besoins, une visite technique permettent d’établir une proposition adaptée. Vous pouvez nous contacter même si votre budget reste à définir.</p></details>
<details><summary>Pouvez-vous intervenir dans une résidence secondaire ?</summary><p>Oui, dans notre zone d’intervention. Nous définissons ensemble les modalités d’accès, le calendrier et les prestations avant le début des travaux.</p></details>
<details><summary>Dans quel ordre organiser mes travaux ?</summary><p>Il faut d’abord définir le projet, vérifier les contraintes techniques et anticiper les approvisionnements. Les interventions techniques, les cloisons et les finitions sont ensuite organisées selon les travaux retenus et les contraintes du logement.</p></details>
</div></section>

<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}>
<div><h2>Parlons de votre projet de rénovation.</h2><p>Indiquez-nous la commune, le type de logement et les travaux que vous envisagez. Nous pourrons préparer un premier échange, même si votre projet n’est pas encore entièrement défini.</p></div>
<div className={"metier-contact-actions"}><a className={"button"} href={"/contact?projet=R%C3%A9novation%20int%C3%A9rieure"}>Échanger sur mon projet</a><a className={"textlink"} href={"tel:+33620400372"}>06 20 40 03 72</a></div>
</div></section>
</RefonteShell>;}
