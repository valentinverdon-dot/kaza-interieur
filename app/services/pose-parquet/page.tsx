import { businessReference, serviceAreas } from "@/lib/structured-data";
import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "Pose de parquet et revêtements de sol à Anglet", description: "Rénovation de sols à Anglet, Biarritz et Bayonne : pose de parquet massif ou contrecollé, sols stratifiés et vinyles LVT/PVC, préparation et finitions.", path: "/services/pose-parquet", });
export default function Page(){return <RefonteShell className={"metier-page sols-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Parquets et revêtements de sol", "serviceType": "Conseil et pose de parquets, sols stratifiés et vinyles", "provider": businessReference, "areaServed": serviceAreas, "@id": "https://www.kaza-interieur.fr/services/pose-parquet#service", "url": "https://www.kaza-interieur.fr/services/pose-parquet", "description": "Conseil et pose de parquets massifs et contrecollés, sols stratifiés et vinyles, avec préparation du support et finitions selon le projet."}).replace(/</g,"\\u003c")}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Expertises", "item": "https://www.kaza-interieur.fr/services"}, {"@type": "ListItem", "position": 3, "name": "Sols et parquets", "item": "https://www.kaza-interieur.fr/services/pose-parquet"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><a href={"/services"}>Expertises</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Sols et parquets</span></nav></div>
<section className={"wrap metier-hero"}>
<div className={"metier-copy"}><p className={"location"}><span></span> Anglet · Côte basque</p>
<h1>Rénovation de sols et pose de parquet au Pays basque</h1>
<p className={"intro"}>Du choix du revêtement à la pose, Kaza Intérieur accompagne la rénovation de vos sols, pour une pièce ou l’ensemble de votre logement. Basés à Anglet, nous intervenons à Biarritz, Bayonne et sur la Côte basque.</p>
<div className={"actions"}><a className={"button"} href={"/contact?projet=Sols%20et%20parquets"}>Parlons de votre projet</a><a className={"secondary"} href={"#revetements"}>Découvrir les revêtements</a></div></div>
<figure><Image src={"/kaza-refonte/salon.jpg"} alt={"Salon ouvert sur une cuisine, avec sol effet bois et mobilier intégré"} width={1400} height={933} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/spacious-living-room-and-kitchen-with-wooden-built-in-shelves-p_9w69xML7o"} target={"_blank"} rel={"noopener"}>Clay Banks / Unsplash</a></figcaption></figure>
</section>
<div className={"trust"}><div className={"wrap trust-row"}><div><span className={"mark"}></span>Choix adapté à votre intérieur</div><div><span className={"mark"}></span>Attention portée au support</div><div><span className={"mark"}></span>Pose et finitions soignées</div></div></div>

<section className={"renovation-expertises sols-design"} id={"revetements"}><div className={"wrap renovation-expertises-inner"}>
<div className={"renovation-expertises-heading"}><h2>Des revêtements choisis pour votre intérieur.</h2><p>Le choix du matériau dépend de vos usages, de l’esthétique recherchée, de votre budget et des contraintes du logement.</p></div>
<div className={"renovation-expertises-grid"}>
<article><h3>Parquet contrecollé</h3><p>Une surface en bois véritable sur une structure multicouche, à choisir selon le support et le type de pose.</p></article>
<article><h3>Parquet massif</h3><p>Le caractère du bois naturel : essence, dimensions des lames et finitions définies selon votre projet.</p></article>
<article><h3>Sol stratifié</h3><p>Une alternative aux décors bois variés, à choisir selon le budget, l’usage de la pièce et les caractéristiques du produit.</p></article>
<article><h3>Sol vinyle LVT et PVC</h3><p>Des revêtements aux aspects bois ou minéraux, adaptés aux besoins de confort, d’entretien et de rénovation selon la pièce.</p></article>
</div>
<p className={"renovation-expertises-note sols-related"}>Le sol fait partie d’un projet plus global ? Découvrez aussi notre expertise en <a href={"/services/renovation-interieure"}>rénovation intérieure</a>, <a href={"/services/cuisines"}>conception de cuisines</a> et <a href={"/services/amenagement-interieur"}>agencement intérieur</a>.</p>
</div></section>

<section className={"renovation-method"} id={"methode"}><div className={"wrap renovation-method-inner"}>
<h2>Du choix du sol aux finitions.</h2>
<ol className={"renovation-method-steps"}>
<li><div><h3>Premier échange et visite technique</h3><p>Nous étudions les pièces, les surfaces, vos usages, l’état du sol existant et votre budget.</p></div></li>
<li><div><h3>Choix du revêtement et du type de pose</h3><p>Nous définissons le matériau, le sens des lames, les finitions et la méthode de pose adaptée au support.</p></div></li>
<li><div><h3>Préparation du support</h3><p>Nous prévoyons la dépose éventuelle et la préparation du support, selon son état et les prestations retenues au devis.</p></div></li>
<li><div><h3>Pose et finitions</h3><p>Nous réalisons la pose en soignant les coupes, les plinthes, les seuils et les raccords entre les pièces.</p></div></li>
</ol>
<a className={"button"} href={"/contact?projet=Sols%20et%20parquets"}>Présenter mon projet</a>
</div></section>

<section className={"section wrap metier-projects sols-projects"}>
<div className={"section-heading"}><h2>Nos réalisations de sols et parquets.</h2><a className={"textlink"} href={"/realisations"}>Tous nos projets</a></div>
<div className={"metier-proof-grid sols-project-grid"}>
<article><p className={"metier-place"}>Biarritz</p><h3><a href={"/realisations/pose-parquet-massif-biarritz"}>Pose de parquet massif</a></h3></article>
<article><p className={"metier-place"}>Anglet</p><h3><a href={"/realisations/pose-parquet-contrecolle-anglet"}>Pose de parquet contrecollé</a></h3></article>
</div></section>

<section className={"section wrap metier-faq"}><div><p className={"location"}><span></span> Préparer votre projet</p><h2>Vos questions sur les sols et parquets.</h2><p className={"metier-faq-intro"}>Nous intervenons à Anglet, Biarritz, Bayonne, Bidart, Bassussarry, Arcangues et dans les communes environnantes.</p><a className={"textlink"} href={"/faq"}>Toutes les questions fréquentes</a></div>
<div className={"metier-questions"}>
<details><summary>Quelle différence entre un parquet et un stratifié ?</summary><p>Le parquet massif ou contrecollé présente une surface en bois véritable. Le stratifié reproduit un décor à l’aide d’une couche décorative protégée. Le choix dépend notamment de vos attentes esthétiques, de l’usage et du budget.</p></details>
<details><summary>Peut-on poser un nouveau sol sur l’ancien carrelage ?</summary><p>Cela dépend du revêtement choisi, de l’état et de la planéité du support, des hauteurs disponibles et des prescriptions du fabricant. Une visite permet d’étudier la solution envisageable.</p></details>
<details><summary>Combien coûte la rénovation d’un sol ?</summary><p>Le budget dépend de la surface, du revêtement choisi, de la méthode de pose et de l’état du support. La dépose éventuelle, la préparation du sol, les plinthes et les seuils sont également pris en compte pour établir un devis adapté.</p></details>
<details><summary>Quelle différence entre un sol vinyle LVT et un stratifié ?</summary><p>Le vinyle LVT est un revêtement synthétique, tandis que le stratifié repose généralement sur un panneau de fibres de bois avec une couche décorative protégée. La résistance à l’humidité, le confort et les conditions de pose varient selon les produits. Nous étudions la solution la plus adaptée à votre logement.</p></details>
<details><summary>Pouvez-vous intégrer la pose du sol à un projet de rénovation plus large ?</summary><p>Oui. Nous étudions la rénovation des sols dans le cadre de votre logement, notamment en lien avec la cuisine, les cloisons, les rangements et les finitions. Cela permet d’anticiper les raccords et les interventions à prévoir.</p></details>
</div></section>

<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}><div><h2>Parlons de votre projet de sol.</h2><p>Indiquez-nous la commune, les pièces concernées, la surface à rénover et le sol existant. Nous pourrons étudier le revêtement et la préparation adaptés à votre projet.</p></div><div className={"metier-contact-actions"}><a className={"button"} href={"/contact?projet=Sols%20et%20parquets"}>Parlons de votre projet</a><a className={"textlink"} href={"tel:+33620400372"}>06 20 40 03 72</a></div></div></section>
</RefonteShell>;}
