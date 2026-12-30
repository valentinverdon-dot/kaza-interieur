import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "À propos de Kaza Intérieur | Rénovation et aménagement à Anglet", description: "Kaza Intérieur, entreprise de rénovation et d’aménagement à Anglet, accompagne particuliers et professionnels au Pays basque avec son réseau d’artisans spécialisés.", path: "/a-propos", });
export default function Page(){return <RefonteShell className={"metier-page about-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "AboutPage", "name": "Découvrir Kaza Intérieur", "about": {"@type": "Organization", "name": "Kaza Intérieur", "founder": {"@type": "Person", "name": "Valentin Verdon"}, "description": "Entreprise de rénovation et d’aménagement intérieur basée à Anglet.", "areaServed": [{"@type": "City", "name": "Anglet"}, {"@type": "City", "name": "Biarritz"}, {"@type": "City", "name": "Bayonne"}], "contactPoint": {"@type": "ContactPoint", "telephone": "+33620400372", "email": "valentin@kaza-interieur.fr", "contactType": "customer service"}, "@id": "https://www.kaza-interieur.fr/#kaza-interieur"}}).replace(/</g,"\\u003c")}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "À propos", "item": "https://www.kaza-interieur.fr/a-propos"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>À propos</span></nav></div>

<section className={"wrap metier-hero"}>
<div className={"metier-copy"}><p className={"location"}><span></span> Anglet · Côte basque</p>
<h1>Kaza Intérieur, entreprise de rénovation à Anglet</h1>
<p className={"intro"}>Nous accompagnons les particuliers et les professionnels dans leurs projets de rénovation, de cuisine et d’agencement intérieur. Notre ambition : créer des espaces fonctionnels, chaleureux et adaptés à votre quotidien comme à votre budget.</p>
<div className={"actions"}><a className={"button"} href={"/contact"}>Parlons de votre projet</a><a className={"secondary"} href={"/services"}>Découvrir nos expertises</a></div></div>
<figure><Image src={"/kaza-refonte/hero.jpg"} alt={"Salon contemporain aux tons naturels, mobilier confortable et lumière douce"} width={1800} height={1200} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/modern-living-room-with-beige-furniture-BRgyXJDJKBk"} target={"_blank"} rel={"noopener"}>Alef Morais / Unsplash</a></figcaption></figure>
</section>
<div className={"trust"}><div className={"wrap trust-row"}><div><span className={"mark"}></span>Une entreprise de proximité</div><div><span className={"mark"}></span>Des projets définis ensemble</div><div><span className={"mark"}></span>Un interlocuteur dédié</div></div></div>

<section className={"section wrap about-vision about-network"}>
<div><h2>Des compétences complémentaires,<br />une approche commune.</h2></div>
<div><p>Fondée par Valentin Verdon, Kaza Intérieur associe son savoir-faire en conception, aménagement et réalisation à un réseau local d’artisans spécialisés : électricité, plomberie, maçonnerie, plâtrerie, peinture, climatisation et revêtements de sol.</p><p>Cette approche permet d’étudier les différents besoins d’un logement, de la transformation d’une pièce à un projet de rénovation plus global. Les interventions et responsabilités de chacun sont définies selon le projet.</p><a className={"about-detail-link"} href={"/services"}>Découvrir nos expertises</a></div>
</section>

<section className={"renovation-expertises about-commitments"}><div className={"wrap renovation-expertises-inner"}>
<div className={"renovation-expertises-heading"}><h2>Notre façon de travailler.</h2><p>Des échanges clairs et des choix réfléchis pour avancer en confiance, à chaque étape.</p></div>
<div className={"renovation-expertises-grid about-values"}>
<article><h3>Écoute et conseil</h3><p>Comprendre vos besoins et les contraintes de votre logement pour proposer des solutions utiles.</p></article>
<article><h3>Un projet clair</h3><p>Définir les prestations, le budget et les choix de matériaux avant de s’engager.</p></article>
<article><h3>Une réalisation soignée</h3><p>Préparer les interventions, veiller à leur bonne mise en œuvre et porter attention aux finitions.</p></article>
<article><h3>Des choix accessibles</h3><p>Rechercher un équilibre entre esthétique, fonctionnalité et budget, sans dépenses superflues.</p></article>
</div>
<a className={"about-detail-link"} href={"/realisations"}>Découvrir nos réalisations</a>
</div></section>

<section className={"section wrap about-local"}>
<div><h2>Une entreprise ancrée au Pays basque.</h2><p>Basée à Anglet, Kaza Intérieur intervient à Biarritz, Bayonne, Bidart, Bassussarry, Arcangues et dans les communes environnantes. Notre proximité facilite les échanges et la préparation des projets.</p></div>
<div><h3>Aux côtés des professionnels</h3><p>Nous collaborons avec les architectes, décorateurs et maîtres d’œuvre pour étudier et réaliser les cuisines, agencements et travaux d’aménagement de leurs clients.</p><a className={"about-detail-link"} href={"/professionnels"}>Notre offre professionnelle</a></div>
</section>
<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}><div><h2>Parlons de votre projet.</h2><p>Une idée précise ou un intérieur à repenser ? Échangeons sur vos besoins.</p></div><div className={"metier-contact-actions"}><a className={"button"} href={"/contact"}>Parlons de votre projet</a><a className={"textlink"} href={"tel:+33620400372"}>06 20 40 03 72</a></div></div></section>
</RefonteShell>;}
