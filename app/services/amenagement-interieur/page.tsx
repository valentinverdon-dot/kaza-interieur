import { businessReference, serviceAreas } from "@/lib/structured-data";
import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "Agencement sur mesure à Anglet et au Pays basque", description: "Conception, fourniture et installation de dressings, placards, bibliothèques et rangements sur mesure à Anglet, Biarritz, Bayonne et sur la Côte basque.", path: "/services/amenagement-interieur", });
export default function Page(){return <RefonteShell className={"metier-page agencement-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Agencement intérieur sur mesure", "serviceType": "Conception, fourniture et installation d’agencements intérieurs", "provider": businessReference, "areaServed": serviceAreas, "description": "Conception et installation de dressings, placards, bibliothèques et rangements intégrés, adaptés à la configuration et aux usages de votre intérieur.", "@id": "https://www.kaza-interieur.fr/services/amenagement-interieur#service", "url": "https://www.kaza-interieur.fr/services/amenagement-interieur"}).replace(/</g,"\\u003c")}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Expertises", "item": "https://www.kaza-interieur.fr/services"}, {"@type": "ListItem", "position": 3, "name": "Agencement intérieur", "item": "https://www.kaza-interieur.fr/services/amenagement-interieur"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><a href={"/services"}>Expertises</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Agencement intérieur</span></nav></div>

<section className={"wrap metier-hero"}>
<div className={"metier-copy"}>
<p className={"location"}><span></span> Anglet · Côte basque</p>
<h1>Agencement intérieur sur mesure au Pays basque</h1>
<p className={"intro"}>Dressings, bibliothèques, placards ou espaces de travail : Kaza Intérieur conçoit, fournit et installe des agencements adaptés à votre intérieur et à votre budget, à Anglet, Biarritz et Bayonne.</p>
<div className={"actions"}><a className={"button"} href={"/contact?projet=Agencement%20int%C3%A9rieur"}>Parlons de votre agencement</a><a className={"secondary"} href={"#agencements"}>Découvrir nos solutions</a></div>
</div>
<figure><Image src={"/kaza-refonte/agencement.jpg"} alt={"Dressing aménagé avec penderies, étagères et rangement intégré en bois"} width={1400} height={2100} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/walk-in-closet-with-wooden-shelves-eS5kmDAIhbw"} target={"_blank"} rel={"noopener"}>PAINTIT / Unsplash</a></figcaption></figure>
</section>
<div className={"trust"}><div className={"wrap trust-row"}><div><span className={"mark"}></span>Conception adaptée à votre espace</div><div><span className={"mark"}></span>Choix adaptés à votre budget</div><div><span className={"mark"}></span>Installation soignée</div></div></div>

<section className={"renovation-expertises agencement-design"} id={"agencements"}><div className={"wrap renovation-expertises-inner"}>
<div className={"renovation-expertises-heading"} id={"conception"}><h2>Un agencement pour chaque espace.</h2><p>Nous concevons des solutions qui exploitent les dimensions de vos pièces, facilitent votre quotidien et s’intègrent naturellement à votre intérieur.</p></div>
<div className={"renovation-expertises-layout"}>
<figure><Image src={"/kaza-refonte/salon.jpg"} alt={"Bibliothèque en bois intégrée dans un salon, avec rangements et étagères ouverts"} width={1400} height={933} loading={"lazy"} sizes="(max-width: 760px) 100vw, 55vw" /><figcaption>Photo d’inspiration · <a href={"https://unsplash.com/photos/spacious-living-room-and-kitchen-with-wooden-built-in-shelves-p_9w69xML7o"} target={"_blank"} rel={"noopener"}>Clay Banks / Unsplash</a></figcaption></figure>
<div className={"renovation-expertises-grid"}>
<article><h3>Dressings sur mesure</h3><p>Penderies, tiroirs et étagères adaptés à vos vêtements, à vos habitudes et à l’espace disponible.</p></article>
<article><h3>Placards et rangements intégrés</h3><p>Entrées, chambres et couloirs : des rangements qui exploitent la hauteur et la profondeur disponibles.</p></article>
<article><h3>Bibliothèques et meubles intégrés</h3><p>Bibliothèques, meubles TV et rangements intégrés à votre pièce de vie, selon les dimensions et les finitions retenues.</p></article>
<article><h3>Bureaux et espaces atypiques</h3><p>Bureaux intégrés, alcôves et espaces sous escalier : optimisez les surfaces difficiles à aménager.</p></article>
</div></div>
<p className={"renovation-expertises-note agencement-related"}>Votre agencement s’inscrit dans un projet plus large ? Découvrez aussi nos expertises en <a href={"/services/renovation-interieure"}>rénovation intérieure</a> et <a href={"/services/cuisines"}>conception de cuisines</a>.</p>
</div></section>

<section className={"renovation-method"} id={"methode"}><div className={"wrap renovation-method-inner"}>
<h2>De la conception à l’installation.</h2>
<ol className={"renovation-method-steps"}>
<li><div><h3>Premier échange et prise de cotes</h3><p>Nous étudions vos besoins de rangement, le budget, les dimensions et les contraintes de l’existant.</p></div></li>
<li><div><h3>Conception personnalisée</h3><p>Nous définissons l’implantation, les rangements, les matériaux et les finitions, puis vous présentons le projet avant toute commande.</p></div></li>
<li><div><h3>Devis et fourniture</h3><p>Après validation de la proposition, les éléments d’agencement retenus sont commandés.</p></div></li>
<li><div><h3>Installation et finitions</h3><p>Nous installons les agencements convenus en portant attention aux ajustements et aux raccords.</p></div></li>
</ol>
<a className={"button"} href={"/contact?projet=Agencement%20int%C3%A9rieur"}>Présenter mon projet</a>
</div></section>

<section className={"section wrap metier-projects agencement-realisations"}>
<div className={"section-heading"}><h2>Nos réalisations d’agencement.</h2><a className={"textlink"} href={"/realisations"}>Tous nos projets</a></div>
<div className={"agencement-proof"}><article><p className={"metier-place"}>Bayonne</p><h3><a href={"/realisations/amenagement-escalier-sur-mesure-bayonne"}>Aménagement d’un escalier sur mesure</a></h3></article></div>
</section>

<section className={"pro-band"} id={"professionnels-agencement"}><div className={"section wrap agencement-pro"}>
<div><p className={"location"}><span></span> Architectes · Décorateurs · Maîtres d’œuvre</p><h2>Votre partenaire pour vos projets d’agencement.</h2></div>
<div><p>À partir de vos plans ou de votre cahier des charges, nous étudions les dimensions, les contraintes techniques et les finitions. Selon le projet, nous assurons la conception, la fourniture et l’installation, en respectant votre rôle auprès du client.</p><div className={"actions"}><a className={"button"} href={"/professionnels"}>Découvrir notre offre professionnelle</a><a className={"textlink"} href={"/contact?projet=Collaboration%20professionnelle"}>Échanger sur une collaboration</a></div></div>
</div></section>

<section className={"section wrap metier-faq"} id={"questions"}>
<div><p className={"location"}><span></span> Préparer votre projet</p><h2>Vos questions sur l’agencement intérieur.</h2><p className={"metier-faq-intro"}>Nous intervenons à Anglet, Biarritz, Bayonne, Bidart, Bassussarry, Arcangues et dans les communes environnantes.</p><a className={"textlink"} href={"/faq"}>Toutes les questions fréquentes</a></div>
<div className={"metier-questions"}>
<details><summary>Peut-on aménager un espace aux dimensions atypiques ?</summary><p>Oui, nous étudions les dimensions et les contraintes de l’existant pour rechercher un aménagement adapté. Les solutions possibles dépendent de la configuration, des matériaux et du périmètre technique.</p></details>
<details><summary>Combien coûte un dressing ou un agencement sur mesure ?</summary><p>Le prix dépend des dimensions, des matériaux, du nombre de modules, des portes, des tiroirs, des équipements et des conditions d’installation. Nous définissons les choix avec vous pour établir un devis adapté à votre espace et à votre budget.</p></details>
<details><summary>Puis-je choisir les coloris et les finitions ?</summary><p>Oui, nous étudions ensemble les décors, les façades et les finitions compatibles avec le projet, selon les matériaux disponibles et le budget.</p></details>
<details><summary>Votre prestation comprend-elle la conception, la fourniture et l’installation ?</summary><p>Oui. Nous étudions votre espace, concevons les agencements adaptés à vos usages, puis assurons la fourniture et l’installation des éléments retenus au devis.</p></details>
<details><summary>Travaillez-vous à partir des plans d’un architecte ou d’un décorateur ?</summary><p>Oui, nous étudions les plans, les dimensions et les finitions demandées pour définir les solutions techniques et les modalités de fourniture et d’installation adaptées au projet.</p></details>
</div></section>

<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}><div><h2>Parlons de votre prochain agencement.</h2><p>Indiquez-nous la pièce à aménager, les dimensions dont vous disposez et vos besoins de rangement. Nous étudierons ensemble les solutions adaptées à votre budget.</p></div><div className={"metier-contact-actions"}><a className={"button"} href={"/contact?projet=Agencement%20int%C3%A9rieur"}>Parlons de votre agencement</a><a className={"textlink"} href={"tel:+33620400372"}>06 20 40 03 72</a></div></div></section>
</RefonteShell>;}
