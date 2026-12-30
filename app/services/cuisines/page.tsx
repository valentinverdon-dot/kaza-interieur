import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "Conception de cuisines à Anglet et au Pays basque", description: "Conception, fourniture et installation de cuisines personnalisées à Anglet et sur la Côte basque. Kaza accompagne particuliers et professionnels.", path: "/services/cuisines", });
export default function Page(){return <RefonteShell className={"metier-page cuisine-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Conception et installation de cuisines personnalisées", "serviceType": "Conception, fourniture et installation de cuisines", "provider": {"@type": "Organization", "name": "Kaza Intérieur", "@id": "https://www.kaza-interieur.fr/#kaza-interieur"}, "areaServed": [{"@type": "City", "name": "Anglet"}, {"@type": "City", "name": "Biarritz"}, {"@type": "City", "name": "Bayonne"}, {"@type": "City", "name": "Bidart"}, {"@type": "City", "name": "Bassussarry"}, {"@type": "City", "name": "Arcangues"}], "description": "Conception de cuisines personnalisées, choix de l’implantation, des rangements et des matériaux, fourniture et installation pour les particuliers et les professionnels selon le projet.", "@id": "https://www.kaza-interieur.fr/services/cuisines#service"}).replace(/</g,"\\u003c")}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Expertises", "item": "https://www.kaza-interieur.fr/services"}, {"@type": "ListItem", "position": 3, "name": "Cuisines", "item": "https://www.kaza-interieur.fr/services/cuisines"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><a href={"/services"}>Expertises</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Cuisines</span></nav></div>

<section className={"wrap metier-hero"}>
<div className={"metier-copy"}>
<p className={"location"}><span></span> Anglet · Côte basque</p>
<h1>Conception et installation de cuisines personnalisées</h1>
<p className={"intro"}>À Anglet, Biarritz, Bayonne et sur la Côte basque, Kaza Intérieur conçoit, fournit et installe des cuisines personnalisées, adaptées à votre espace, à vos habitudes et à votre budget.</p>
<div className={"actions"}><a className={"button"} href={"/contact?projet=Cuisine"}>Parlons de votre cuisine</a><a className={"secondary"} href={"#professionnels-cuisine"}>Vous êtes professionnel ?</a></div>
</div>
<figure><Image src={"/kaza-refonte/cuisine.jpg"} alt={"Cuisine contemporaine aux façades en bois et plan de travail clair"} width={1400} height={933} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/modern-kitchen-with-walnut-cabinets-6nKmXEreRqI"} target={"_blank"} rel={"noopener"}>Antoine Pouligny / Unsplash</a></figcaption></figure>
</section>
<div className={"trust"}><div className={"wrap trust-row"}><div><span className={"mark"}></span>Conception personnalisée</div><div><span className={"mark"}></span>Choix adaptés à votre budget</div><div><span className={"mark"}></span>Installation soignée</div></div></div>

<section className={"renovation-expertises cuisine-design"} id={"conception"}><div className={"wrap renovation-expertises-inner"}>
<div className={"renovation-expertises-heading"}><h2>Une cuisine pensée pour votre quotidien.</h2><p>Une implantation fonctionnelle, des matériaux choisis ensemble et des solutions adaptées à votre budget.</p></div>
<div className={"renovation-expertises-layout"}>
<figure><Image src={"/kaza-refonte/salon.jpg"} alt={"Cuisine ouverte sur le salon avec des rangements intégrés et des assises au comptoir"} width={1400} height={933} loading={"lazy"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/spacious-living-room-and-kitchen-with-wooden-built-in-shelves-p_9w69xML7o"} target={"_blank"} rel={"noopener"}>Clay Banks / Unsplash</a></figcaption></figure>
<div className={"renovation-expertises-grid"}>
<article><h3>Implantation et ergonomie</h3><p>Cuisine ouverte ou fermée, en L, linéaire ou avec îlot : nous étudions la circulation et les usages de chaque espace.</p></article>
<article><h3>Matériaux et finitions</h3><p>Façades, coloris, plans de travail et poignées, selon vos envies et les gammes disponibles.</p></article>
<article><h3>Rangements et équipements</h3><p>Des meubles, rangements et solutions d’équipement pensés pour optimiser chaque espace.</p></article>
<article><h3><a href={"/services/renovation-interieure"}>La cuisine dans votre rénovation</a></h3><p>Sols, éclairage, murs et autres aménagements : nous étudions les travaux complémentaires selon votre projet.</p></article>
</div></div>
</div></section>

<section className={"renovation-method"} id={"methode"}><div className={"wrap renovation-method-inner"}>
<h2>De la conception à l’installation.</h2>
<ol className={"renovation-method-steps"}>
<li><div><h3>Premier échange et prise de cotes</h3><p>Nous étudions vos habitudes, votre budget, les dimensions et les contraintes de la pièce.</p></div></li>
<li><div><h3>Conception personnalisée</h3><p>Nous définissons l’implantation, les meubles, les matériaux et les équipements adaptés à votre projet.</p></div></li>
<li><div><h3>Devis et fourniture</h3><p>Après validation du projet et du devis, les éléments retenus sont commandés.</p></div></li>
<li><div><h3>Installation de votre cuisine</h3><p>Nous réalisons la pose conformément au périmètre convenu, avec soin et attention aux finitions.</p></div></li>
</ol>
<a className={"button"} href={"/contact?projet=Cuisine"}>Présenter mon projet cuisine</a>
</div></section>

<section className={"section wrap metier-projects cuisine-realisations"}>
<div className={"section-heading"}><h2>Nos réalisations de cuisines.</h2><a className={"textlink"} href={"/realisations"}>Tous nos projets</a></div>
<div className={"metier-proof-grid"}>
<article><p className={"metier-place"}>Anglet</p><h3><a href={"/realisations/pose-cuisine-ikea-anglet"}>Installation d’une cuisine IKEA</a></h3></article>
<article><p className={"metier-place"}>Anglet</p><h3><a href={"/realisations/pose-cuisine-ixina-anglet"}>Installation d’une cuisine Ixina</a></h3></article>
</div>

</section>

<section className={"pro-band"} id={"professionnels-cuisine"}><div className={"section wrap cuisine-pro"}>
<div><p className={"location"}><span></span> Architectes · Décorateurs · Maîtres d’œuvre</p><h2>Votre partenaire pour vos projets de cuisines.</h2></div>
<div><p>Architectes, décorateurs et maîtres d’œuvre : nous étudions vos plans et votre cahier des charges, proposons des solutions d’implantation, de mobilier et de matériaux, et pouvons assurer la fourniture et l’installation de la cuisine selon les modalités définies ensemble.</p><div className={"actions"}><a className={"button"} href={"/professionnels"}>Découvrir notre offre professionnelle</a><a className={"textlink"} href={"/contact?projet=Collaboration%20professionnelle"}>Échanger sur une collaboration</a></div></div>
</div></section>

<section className={"section wrap metier-faq"} id={"questions"}>
<div><p className={"location"}><span></span> Préparer votre cuisine</p><h2>Vos questions sur la conception de cuisine.</h2><p className={"metier-faq-intro"}>Nous intervenons à Anglet, Biarritz, Bayonne, Bidart, Bassussarry, Arcangues et dans les communes environnantes.</p><a className={"textlink"} href={"/faq"}>Toutes les questions fréquentes</a></div>
<div className={"metier-questions"}>
<details><summary>Dois-je avoir un plan définitif pour prendre contact ?</summary><p>Non. Une idée de vos envies, les dimensions dont vous disposez et quelques photos du logement suffisent pour commencer à échanger. L’implantation est ensuite étudiée en fonction des contraintes de la pièce.</p></details>
<details><summary>Proposez-vous uniquement la pose de cuisines ?</summary><p>Non. Nous proposons un accompagnement de la conception à la fourniture et à l’installation, en tenant compte de votre espace et de votre budget. Nous étudions aussi les besoins d’installation lorsque le projet est déjà conçu.</p></details>
<details><summary>Combien coûte une cuisine personnalisée ?</summary><p>Le prix dépend principalement de l’implantation, du nombre de meubles, des façades, du plan de travail, des équipements et de l’installation. Nous construisons une proposition en tenant compte de votre budget et des choix retenus.</p></details>
<details><summary>Peut-on revoir les sols ou les rangements en même temps ?</summary><p>Oui, nous pouvons étudier les prestations complémentaires de rénovation et d’agencement pour définir un ensemble cohérent. Les travaux et éventuels autres lots sont précisés au devis.</p></details>
<details><summary>Travaillez-vous à partir des plans d’un architecte ou d’un décorateur ?</summary><p>Oui, nous pouvons étudier votre dossier et les contraintes techniques afin de définir une solution adaptée au projet et les modalités de collaboration.</p></details>
</div></section>

<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}><div><h2>Imaginons votre prochaine cuisine.</h2><p>Vous avez déjà un plan ou simplement une idée ? Parlons de votre espace, de vos envies et de votre budget.</p></div><div className={"metier-contact-actions"}><a className={"button"} href={"/contact?projet=Cuisine"}>Parlons de votre cuisine</a><a className={"textlink"} href={"tel:+33620400372"}>06 20 40 03 72</a></div></div></section>
</RefonteShell>;}
