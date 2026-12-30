import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "Pose de parquet et revêtements de sol à Anglet", description: "Conseil et pose de parquet massif, contrecollé, sol stratifié, vinyle LVT et PVC à Anglet, Biarritz, Bayonne et sur la Côte basque.", path: "/services/pose-parquet", });
export default function Page(){return <RefonteShell className={"metier-page sols-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Parquets et revêtements de sol", "serviceType": "Conseil et pose de parquets, sols stratifiés et vinyles", "provider": {"@type": "Organization", "name": "Kaza Intérieur", "@id": "https://www.kaza-interieur.fr/#kaza-interieur"}, "areaServed": [{"@type": "City", "name": "Anglet"}, {"@type": "City", "name": "Biarritz"}, {"@type": "City", "name": "Bayonne"}, {"@type": "City", "name": "Bidart"}, {"@type": "City", "name": "Bassussarry"}, {"@type": "City", "name": "Arcangues"}], "@id": "https://www.kaza-interieur.fr/services/pose-parquet#service"}).replace(/</g,"\\u003c")}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Expertises", "item": "https://www.kaza-interieur.fr/services"}, {"@type": "ListItem", "position": 3, "name": "Sols et parquets", "item": "https://www.kaza-interieur.fr/services/pose-parquet"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><a href={"/services"}>Expertises</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Sols et parquets</span></nav></div>
<section className={"wrap metier-hero"}>
<div className={"metier-copy"}><p className={"location"}><span></span> Anglet · Côte basque</p>
<h1>Parquets et revêtements de sol</h1>
<p className={"intro"}>À Anglet, Biarritz, Bayonne et sur la Côte basque, Kaza Intérieur vous accompagne dans le choix et la pose de parquets, de sols stratifiés et de revêtements vinyles, pour une pièce ou l’ensemble de votre logement.</p>
<div className={"actions"}><a className={"button"} href={"/contact?projet=Sols%20et%20parquets"}>Parlons de votre projet</a><a className={"secondary"} href={"#revetements"}>Découvrir les revêtements</a></div></div>
<figure><Image src={"/kaza-refonte/salon.jpg"} alt={"Salon ouvert sur une cuisine, avec sol effet bois et mobilier intégré"} width={1400} height={933} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/spacious-living-room-and-kitchen-with-wooden-built-in-shelves-p_9w69xML7o"} target={"_blank"} rel={"noopener"}>Clay Banks / Unsplash</a></figcaption></figure>
</section>
<div className={"trust"}><div className={"wrap trust-row"}><div><span className={"mark"}></span>Choix adapté à votre intérieur</div><div><span className={"mark"}></span>Attention portée au support</div><div><span className={"mark"}></span>Pose et finitions soignées</div></div></div>

<section className={"renovation-expertises sols-design"} id={"revetements"}><div className={"wrap renovation-expertises-inner"}>
<div className={"renovation-expertises-heading"}><h2>Un sol adapté à votre intérieur.</h2><p>Le choix du matériau dépend de vos usages, de l’esthétique recherchée, de votre budget et des contraintes du logement.</p></div>
<div className={"renovation-expertises-grid"}>
<article><h3>Parquet contrecollé</h3><p>Une surface en bois véritable sur une structure multicouche, à choisir selon le support et le type de pose.</p></article>
<article><h3>Parquet massif</h3><p>Le caractère du bois naturel : essence, dimensions des lames et finitions définies selon votre projet.</p></article>
<article><h3>Sol stratifié</h3><p>Une alternative aux décors variés, notamment bois, à sélectionner selon l’usage et les caractéristiques du produit.</p></article>
<article><h3>Sol vinyle LVT et PVC</h3><p>Des revêtements aux aspects bois ou minéraux, adaptés aux besoins de confort, d’entretien et de rénovation selon la pièce.</p></article>
</div>
<p className={"renovation-expertises-note sols-related"}>Le sol fait partie d’un projet plus global ? Découvrez aussi notre expertise en <a href={"/services/renovation-interieure"}>rénovation intérieure</a>, <a href={"/services/cuisines"}>conception de cuisines</a> et <a href={"/services/amenagement-interieur"}>agencement intérieur</a>.</p>
</div></section>

<section className={"renovation-method"} id={"methode"}><div className={"wrap renovation-method-inner"}>
<h2>Du choix du sol aux finitions.</h2>
<ol className={"renovation-method-steps"}>
<li><div><h3>Premier échange et visite technique</h3><p>Nous étudions les pièces, les surfaces, vos usages, l’état du sol existant et votre budget.</p></div></li>
<li><div><h3>Choix du revêtement et du type de pose</h3><p>Nous définissons le matériau, le sens des lames, les finitions et la méthode de pose adaptée au support.</p></div></li>
<li><div><h3>Préparation du support</h3><p>Selon le devis convenu, nous préparons le sol existant et prévoyons les travaux nécessaires avant installation.</p></div></li>
<li><div><h3>Pose et finitions</h3><p>Nous réalisons la pose en soignant les coupes, les plinthes, les seuils et les raccords entre les pièces.</p></div></li>
</ol>
<a className={"button"} href={"/contact?projet=Sols%20et%20parquets"}>Présenter mon projet</a>
</div></section>

<section className={"section wrap metier-projects sols-projects"}>
<div className={"section-heading"}><h2>Nos réalisations de sols et parquets.</h2><a className={"textlink"} href={"/realisations"}>Tous nos projets</a></div>
<div className={"metier-proof-grid sols-project-grid"}>
<article><p className={"metier-place"}>Biarritz</p><h3><a href={"/realisations/pose-parquet-massif-biarritz"}>Pose de parquet massif</a></h3></article>
<article><p className={"metier-place"}>Anglet</p><h3><a href={"/realisations/pose-parquet-contrecolle-anglet"}>Pose de parquet</a></h3></article>
</div></section>

<section className={"section wrap metier-faq"}><div><p className={"location"}><span></span> Préparer votre projet</p><h2>Vos questions sur les sols et parquets.</h2><p className={"metier-faq-intro"}>Nous intervenons à Anglet, Biarritz, Bayonne, Bidart, Bassussarry, Arcangues et dans les communes environnantes.</p><a className={"textlink"} href={"/faq"}>Toutes les questions fréquentes</a></div>
<div className={"metier-questions"}>
<details><summary>Quelle différence entre un parquet et un stratifié ?</summary><p>Le parquet massif ou contrecollé présente une surface en bois véritable. Le stratifié reproduit un décor à l’aide d’une couche décorative protégée. Le choix dépend notamment de vos attentes esthétiques, de l’usage et du budget.</p></details>
<details><summary>Peut-on poser un nouveau sol sur l’ancien carrelage ?</summary><p>Cela dépend du revêtement choisi, de l’état et de la planéité du support, des hauteurs disponibles et des prescriptions du fabricant. Une visite permet d’étudier la solution envisageable.</p></details>
<details><summary>Combien coûte la rénovation d’un sol ?</summary><p>Le coût varie selon la surface, le revêtement, la préparation nécessaire, le type de pose et les finitions à prévoir. Une proposition est établie sur la base de votre projet.</p></details>
<details><summary>Quelle différence entre un sol vinyle LVT et un stratifié ?</summary><p>Le vinyle LVT est un revêtement synthétique, tandis que le stratifié repose généralement sur un panneau de fibres de bois avec une couche décorative protégée. La résistance à l’humidité, le confort et les conditions de pose varient selon les produits. Nous étudions la solution la plus adaptée à votre logement.</p></details>
<details><summary>Pouvez-vous intégrer la pose du sol à un projet de rénovation plus large ?</summary><p>Oui, nous étudions les prestations qui s’articulent avec le projet, notamment la cuisine et les agencements, selon le périmètre défini ensemble.</p></details>
</div></section>

<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}><div><h2>Parlons de votre projet de sol.</h2><p>Indiquez-nous les pièces concernées, la superficie et le type de sol envisagé.</p></div><div className={"metier-contact-actions"}><a className={"button"} href={"/contact?projet=Sols%20et%20parquets"}>Parlons de votre projet</a><a className={"textlink"} href={"tel:+33620400372"}>06 20 40 03 72</a></div></div></section>
</RefonteShell>;}
