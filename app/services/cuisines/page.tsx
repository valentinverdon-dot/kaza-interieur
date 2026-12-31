import { businessReference, serviceAreas } from "@/lib/structured-data";
import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "Conception de cuisines à Anglet et au Pays basque", description: "Cuisines personnalisées à Anglet, Biarritz et Bayonne : conception, fourniture et installation par Kaza Intérieur, pour particuliers et professionnels.", path: "/services/cuisines", });
export default function Page(){return <RefonteShell className={"metier-page cuisine-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Conception, fourniture et installation de cuisines personnalisées", "serviceType": "Conception, fourniture et installation de cuisines", "provider": businessReference, "areaServed": serviceAreas, "description": "Conception de cuisines personnalisées, choix de l’implantation, des rangements et des matériaux, fourniture et installation pour les particuliers et les professionnels selon le projet.", "@id": "https://www.kaza-interieur.fr/services/cuisines#service", "url": "https://www.kaza-interieur.fr/services/cuisines"}).replace(/</g,"\\u003c")}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Expertises", "item": "https://www.kaza-interieur.fr/services"}, {"@type": "ListItem", "position": 3, "name": "Cuisines", "item": "https://www.kaza-interieur.fr/services/cuisines"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><a href={"/services"}>Expertises</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Cuisines</span></nav></div>

<section className={"wrap metier-hero"}>
<div className={"metier-copy"}>
<p className={"location"}><span></span> Anglet · Côte basque</p>
<h1>Conception de cuisines personnalisées au Pays basque</h1>
<p className={"intro"}>Du premier plan à l’installation, Kaza Intérieur conçoit et fournit des cuisines adaptées à votre espace, à vos habitudes et à votre budget. Basés à Anglet, nous intervenons à Biarritz, Bayonne et sur la Côte basque.</p>
<div className={"actions"}><a className={"button"} href={"/contact?projet=Cuisine"}>Parlons de votre cuisine</a><a className={"secondary"} href={"#professionnels-cuisine"}>Vous êtes professionnel ?</a></div>
</div>
<figure><Image src={"/kaza-refonte/cuisine.jpg"} alt={"Cuisine contemporaine aux façades en bois et plan de travail clair"} width={1400} height={933} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/modern-kitchen-with-walnut-cabinets-6nKmXEreRqI"} target={"_blank"} rel={"noopener"}>Antoine Pouligny / Unsplash</a></figcaption></figure>
</section>
<div className={"trust"}><div className={"wrap trust-row"}><div><span className={"mark"}></span>Conception personnalisée</div><div><span className={"mark"}></span>Choix adaptés à votre budget</div><div><span className={"mark"}></span>Installation soignée</div></div></div>

<section className={"renovation-expertises cuisine-design"} id={"conception"}><div className={"wrap renovation-expertises-inner"}>
<div className={"renovation-expertises-heading"}><h2>Une cuisine pensée pour votre quotidien.</h2><p>Nous pensons chaque cuisine comme une pièce de vie, en conciliant esthétique, fonctionnalité et budget.</p></div>
<div className={"renovation-expertises-layout"}>
<figure><Image src={"/kaza-refonte/salon.jpg"} alt={"Cuisine ouverte sur le salon avec des rangements intégrés et des assises au comptoir"} width={1400} height={933} loading={"lazy"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/spacious-living-room-and-kitchen-with-wooden-built-in-shelves-p_9w69xML7o"} target={"_blank"} rel={"noopener"}>Clay Banks / Unsplash</a></figcaption></figure>
<div className={"renovation-expertises-grid"}>
<article><h3>Implantation et ergonomie</h3><p>Cuisine ouverte ou fermée, en L, linéaire ou avec îlot : nous étudions la circulation et les usages de chaque espace.</p></article>
<article><h3>Matériaux et finitions</h3><p>Façades, coloris, plans de travail et poignées, selon vos envies et les gammes disponibles.</p></article>
<article><h3>Rangements et équipements</h3><p>Tiroirs, colonnes, rangements d’angle et électroménager : nous étudions les solutions les plus utiles pour votre quotidien.</p></article>
<article><h3><a href={"/services/renovation-interieure"}>La cuisine dans votre rénovation</a></h3><p>Sols, éclairage, murs et autres aménagements : nous étudions les travaux complémentaires selon votre projet.</p></article>
</div></div>
</div></section>

<section className={"renovation-method"} id={"methode"}><div className={"wrap renovation-method-inner"}>
<h2>De la conception à l’installation.</h2>
<ol className={"renovation-method-steps"}>
<li><div><h3>Premier échange et prise de cotes</h3><p>Nous étudions vos habitudes, votre budget, les dimensions et les contraintes de la pièce.</p></div></li>
<li><div><h3>Conception personnalisée</h3><p>Nous définissons l’implantation, les meubles, les matériaux et les équipements, puis vous présentons le projet avant toute commande.</p></div></li>
<li><div><h3>Devis et fourniture</h3><p>Après validation du projet et du devis, les éléments retenus sont commandés.</p></div></li>
<li><div><h3>Installation de votre cuisine</h3><p>Nous réalisons la pose conformément au périmètre convenu, avec soin et attention aux finitions.</p></div></li>
</ol>
<a className={"button"} href={"/contact?projet=Cuisine"}>Présenter mon projet cuisine</a>
</div></section>

<section className={"section wrap metier-projects cuisine-realisations"}>
<div className={"section-heading"}><h2>Nos installations de cuisines.</h2><a className={"textlink"} href={"/realisations"}>Tous nos projets</a></div>
<div className={"metier-proof-grid"}>
<article><p className={"metier-place"}>Anglet</p><h3><a href={"/realisations/pose-cuisine-ikea-anglet"}>Installation d’une cuisine IKEA</a></h3></article>
<article><p className={"metier-place"}>Anglet</p><h3><a href={"/realisations/pose-cuisine-ixina-anglet"}>Installation d’une cuisine Ixina</a></h3></article>
</div>

</section>

<section className={"pro-band"} id={"professionnels-cuisine"}><div className={"section wrap cuisine-pro"}>
<div><p className={"location"}><span></span> Architectes · Décorateurs · Maîtres d’œuvre</p><h2>Votre partenaire pour vos projets de cuisines.</h2></div>
<div><p>À partir de vos plans ou de votre cahier des charges, nous étudions la faisabilité, proposons des solutions d’implantation et de matériaux, puis pouvons assurer la fourniture et l’installation. Vous conservez votre rôle auprès du client.</p><div className={"actions"}><a className={"button"} href={"/professionnels"}>Découvrir notre offre professionnelle</a><a className={"textlink"} href={"/contact?projet=Collaboration%20professionnelle"}>Échanger sur une collaboration</a></div></div>
</div></section>

<section className={"section wrap metier-faq"} id={"questions"}>
<div><p className={"location"}><span></span> Préparer votre cuisine</p><h2>Vos questions sur la conception de cuisine.</h2><p className={"metier-faq-intro"}>Nous intervenons à Anglet, Biarritz, Bayonne, Bidart, Bassussarry, Arcangues et dans les communes environnantes.</p><a className={"textlink"} href={"/faq"}>Toutes les questions fréquentes</a></div>
<div className={"metier-questions"}>
<details><summary>Dois-je avoir un plan définitif pour prendre contact ?</summary><p>Non. Une idée de vos envies, les dimensions dont vous disposez et quelques photos du logement suffisent pour commencer à échanger. L’implantation est ensuite étudiée en fonction des contraintes de la pièce.</p></details>
<details><summary>Votre prestation comprend-elle la fourniture et l’installation ?</summary><p>Oui. Nous proposons une prestation de conception, de fourniture et d’installation de cuisine, adaptée à votre espace et à votre budget. Nous pouvons également étudier un projet déjà conçu, notamment dans le cadre d’une collaboration professionnelle.</p></details>
<details><summary>Combien coûte une cuisine personnalisée ?</summary><p>Le prix dépend de l’implantation, du nombre de meubles, des façades, du plan de travail, de l’électroménager et des travaux d’installation. Nous définissons les choix avec vous pour établir un devis adapté à votre budget, en distinguant les équipements et les éventuels travaux complémentaires.</p></details>
<details><summary>Peut-on revoir les sols ou les rangements en même temps ?</summary><p>Oui, nous pouvons étudier les prestations complémentaires de rénovation et d’agencement pour définir un ensemble cohérent. Les travaux et éventuels autres lots sont précisés au devis.</p></details>
<details><summary>Travaillez-vous à partir des plans d’un architecte ou d’un décorateur ?</summary><p>Oui, nous pouvons étudier votre dossier et les contraintes techniques afin de définir une solution adaptée au projet et les modalités de collaboration.</p></details>
</div></section>

<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}><div><h2>Imaginons votre prochaine cuisine.</h2><p>Indiquez-nous la commune, vos envies et la configuration de la pièce. Si vous avez déjà une idée de votre budget, partagez-la avec nous.</p></div><div className={"metier-contact-actions"}><a className={"button"} href={"/contact?projet=Cuisine"}>Parlons de votre cuisine</a><a className={"textlink"} href={"tel:+33620400372"}>06 20 40 03 72</a></div></div></section>
</RefonteShell>;}
