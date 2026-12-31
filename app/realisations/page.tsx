import Image from "next/image";
import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
export const metadata = createPageMetadata({title: "Réalisations de cuisines, agencements et sols au Pays basque", description: "Découvrez les réalisations de Kaza Intérieur : installations de cuisines, agencements et pose de parquets à Anglet, Biarritz et Bayonne.", path: "/realisations", });
export default function Page(){return <RefonteShell className={"metier-page portfolio-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Réalisations", "item": "https://www.kaza-interieur.fr/realisations"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Réalisations</span></nav></div>

<section className={"wrap portfolio-intro"}>
<div className={"metier-copy"}><p className={"location"}><span></span> Anglet · Côte basque</p><h1>Nos réalisations au Pays basque</h1></div>
<div><p className={"portfolio-lead"}>Découvrez une sélection de nos projets de cuisines, d’agencement intérieur et de sols à Anglet, Biarritz et Bayonne.</p></div>
</section>
<section className={"wrap portfolio-gallery"} id={"projets"} aria-label={"Sélection de chantiers"}>
<div className={"portfolio-toolbar"}>
<div className={"portfolio-filters"} role={"group"} aria-label={"Filtrer les réalisations"} hidden={true}>
<button type={"button"} aria-pressed={"true"} data-filter={"all"}>Tous les projets</button>
<button type={"button"} aria-pressed={"false"} data-filter={"cuisines"}>Cuisines</button>
<button type={"button"} aria-pressed={"false"} data-filter={"agencement"}>Agencement</button>
<button type={"button"} aria-pressed={"false"} data-filter={"sols"}>Sols et parquets</button>
</div><p className={"portfolio-count"} aria-live={"polite"}></p>
</div>

<div className={"portfolio-grid portfolio-visual-grid"}>
<article className={"portfolio-card"} id={"cuisine-ikea"} data-category={"cuisines"}>
<div className={"portfolio-photo"}><Image src="/projects/project-1-cuisine/Cuisine_8.webp" alt="Cuisine IKEA blanche après installation à Anglet" width={1126} height={2000} sizes="(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{height:"auto"}} /></div>
<div className={"portfolio-caption"}><p className={"portfolio-meta"}>Anglet <span aria-hidden={"true"}>·</span> Installation de cuisine</p><h2><a href={"/realisations/pose-cuisine-ikea-anglet"}>Installation d’une cuisine IKEA</a></h2><a className={"textlink"} href={"/services/cuisines"}>Découvrir nos cuisines</a></div>
<a href={"/realisations/pose-cuisine-ikea-anglet"} className={"textlink"}>Découvrir le projet</a></article>
<article className={"portfolio-card"} id={"cuisine-ixina"} data-category={"cuisines"}>
<div className={"portfolio-photo"}><Image src="/projects/cuisine-noire-anglet/cuisine-noire-bois-ilot-anglet.webp" alt="Cuisine noire et bois avec îlot central à Anglet" width={1600} height={1200} sizes="(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{height:"auto"}} /></div>
<div className={"portfolio-caption"}><p className={"portfolio-meta"}>Anglet <span aria-hidden={"true"}>·</span> Installation de cuisine</p><h2><a href={"/realisations/pose-cuisine-ixina-anglet"}>Installation d’une cuisine Ixina</a></h2><a className={"textlink"} href={"/services/cuisines"}>Découvrir nos cuisines</a></div>
<a href={"/realisations/pose-cuisine-ixina-anglet"} className={"textlink"}>Découvrir le projet</a></article>
<article className={"portfolio-card"} id={"escalier-bayonne"} data-category={"agencement"}>
<div className={"portfolio-photo"}><Image src="/projects/project-3-amenagement/Amenagement_7.webp" alt="Aménagement d’un escalier sur mesure à Bayonne" width={2000} height={3555} sizes="(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{height:"auto"}} /></div>
<div className={"portfolio-caption"}><p className={"portfolio-meta"}>Bayonne <span aria-hidden={"true"}>·</span> Agencement intérieur</p><h2><a href={"/realisations/amenagement-escalier-sur-mesure-bayonne"}>Aménagement d’un escalier</a></h2><a className={"textlink"} href={"/services/amenagement-interieur"}>Découvrir nos agencements</a></div>
<a href={"/realisations/amenagement-escalier-sur-mesure-bayonne"} className={"textlink"}>Découvrir le projet</a></article>
<article className={"portfolio-card"} id={"parquet-biarritz"} data-category={"sols"}>
<div className={"portfolio-photo"}><Image src="/projects/project-5-parquet-massif-biarritz/pose-parquet-massif-colle-biarritz-chambre.webp" alt="Parquet massif dans une chambre à Biarritz" width={932} height={1688} sizes="(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{height:"auto"}} /></div>
<div className={"portfolio-caption"}><p className={"portfolio-meta"}>Biarritz <span aria-hidden={"true"}>·</span> Parquets et revêtements de sol</p><h2><a href={"/realisations/pose-parquet-massif-biarritz"}>Pose de parquet massif</a></h2><a className={"textlink"} href={"/services/pose-parquet"}>Découvrir nos sols</a></div>
<a href={"/realisations/pose-parquet-massif-biarritz"} className={"textlink"}>Découvrir le projet</a></article>
<article className={"portfolio-card"} id={"parquet-anglet"} data-category={"sols"}>
<div className={"portfolio-photo"}><Image src="/projects/project-4-parquet-anglet/pose-parquet-contrecolle-anglet-salon.webp" alt="Parquet contrecollé posé dans un salon à Anglet" width={1448} height={1086} sizes="(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{height:"auto"}} /></div>
<div className={"portfolio-caption"}><p className={"portfolio-meta"}>Anglet <span aria-hidden={"true"}>·</span> Parquets et revêtements de sol</p><h2><a href={"/realisations/pose-parquet-contrecolle-anglet"}>Pose de parquet contrecollé</a></h2><a className={"textlink"} href={"/services/pose-parquet"}>Découvrir nos sols</a></div>
<a href={"/realisations/pose-parquet-contrecolle-anglet"} className={"textlink"}>Découvrir le projet</a></article>
</div></section>

<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}><div><h2>Et si le prochain projet était le vôtre ?</h2><p>Parlez-nous de votre logement et des espaces que vous souhaitez transformer.</p></div><div className={"metier-contact-actions"}><a className={"button"} href={"/contact"}>Parlons de votre projet</a><a className={"textlink"} href={"tel:+33620400372"}>06 20 40 03 72</a></div></div></section>
</RefonteShell>;}
