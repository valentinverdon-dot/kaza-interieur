import { businessReference, serviceAreas } from "@/lib/structured-data";
import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import Image from "next/image";
export const metadata = createPageMetadata({title: "Partenaire cuisine et agencement pour les architectes au Pays basque", description: "Cuisines, agencement et rénovation : Kaza Intérieur accompagne les architectes, décorateurs et maîtres d’œuvre à Anglet, Biarritz et Bayonne.", path: "/professionnels", });
export default function Page(){return <RefonteShell className={"metier-page professionnels-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "Service", "name": "Partenaire en rénovation et agencement intérieur pour les professionnels", "serviceType": "Conception, fourniture et installation de cuisines et d’agencements pour les prescripteurs", "provider": businessReference, "areaServed": serviceAreas, "audience": {"@type": "BusinessAudience", "audienceType": "Architectes, architectes d’intérieur, décorateurs et maîtres d’œuvre"}, "@id": "https://www.kaza-interieur.fr/professionnels#service", "url": "https://www.kaza-interieur.fr/professionnels", "description": "Collaboration avec les architectes, décorateurs et maîtres d’œuvre pour la conception, la fourniture et l’installation de cuisines et d’agencements, selon le périmètre du projet."}).replace(/</g,"\\u003c")}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Professionnels", "item": "https://www.kaza-interieur.fr/professionnels"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Professionnels</span></nav></div>
<section className={"wrap metier-hero"}>
<div className={"metier-copy"}>
<h1>Votre partenaire en cuisine, agencement et rénovation</h1>
<p className={"intro"}>Architectes, architectes d’intérieur, décorateurs et maîtres d’œuvre : Kaza Intérieur accompagne vos projets de l’étude technique à la réalisation, à Anglet, Biarritz et Bayonne.</p>
<div className={"actions"}><a className={"button"} href={"/contact?projet=Collaboration%20professionnelle"}>Échangeons sur vos projets</a><a className={"secondary"} href={"#expertises-pro"}>Nos expertises</a></div></div>
<figure><Image src={"/kaza-refonte/salon.jpg"} alt={"Intérieur contemporain chaleureux avec cuisine ouverte et mobilier intégré"} width={1400} height={933} fetchPriority={"high"} sizes="(max-width: 760px) 100vw, 55vw" /></figure>
</section>
<div className={"trust"}><div className={"wrap trust-row"}><div><span className={"mark"}></span>Un interlocuteur dédié</div><div><span className={"mark"}></span>Respect de vos choix de conception</div><div><span className={"mark"}></span>Prestations définies ensemble</div></div></div>

<section className={"renovation-expertises pro-design"} id={"expertises-pro"}><div className={"wrap renovation-expertises-inner"}>
<div className={"renovation-expertises-heading"}><h2>Des expertises au service de vos projets.</h2><p>Conception, fourniture et installation : nous adaptons notre intervention à votre cahier des charges et à l’organisation de votre chantier.</p></div>
<div className={"pro-offer-feature"}><figure><Image src={"/kaza-refonte/cuisine.jpg"} alt={"Cuisine contemporaine avec façades en bois et plan de travail clair"} width={1400} height={933} loading={"lazy"} sizes="(max-width: 760px) 100vw, 55vw" /></figure><article><h3>Conception de cuisines</h3><p>Nous pouvons concevoir une cuisine avec vous ou reprendre un projet déjà défini. Nous étudions l’implantation, les matériaux, les équipements et les contraintes techniques, puis assurons la fourniture et l’installation selon le devis.</p><a className={"pro-detail-link"} href={"/services/cuisines"}>Découvrir notre offre cuisines</a></article></div>
<div className={"renovation-expertises-grid pro-other-offers"}><article><h3>Agencement intérieur</h3><p>Conception, fourniture et installation de dressings, placards, bibliothèques et meubles intégrés, selon vos plans et les finitions retenues.</p><a className={"pro-detail-link"} href={"/services/amenagement-interieur"}>Nos agencements</a></article><article><h3>Rénovation intérieure</h3><p>Des interventions de rénovation complémentaires, adaptées au cahier des charges et au périmètre de votre chantier.</p><a className={"pro-detail-link"} href={"/services/renovation-interieure"}>Notre offre rénovation</a></article><article><h3>Sols et parquets</h3><p>Conseil sur les revêtements, préparation des supports, pose et finitions selon les exigences du projet.</p><a className={"pro-detail-link"} href={"/services/pose-parquet"}>Nos revêtements de sol</a></article></div>
</div></section>

<section className={"section wrap pro-partners"}>
<div className={"section-heading"}><h2>À vos côtés, dans le respect de votre métier.</h2><p>Vous conservez votre rôle auprès du client. Nous définissons ensemble notre intervention.</p></div>
<div className={"pro-audiences"}><article><h3>Architectes et architectes d’intérieur</h3><p>Nous étudions la faisabilité des implantations, les contraintes techniques et les détails de mise en œuvre, dans le respect de votre intention architecturale.</p></article><article><h3>Décorateurs</h3><p>Nous traduisons vos choix d’ambiance et de matériaux en solutions de cuisine et de mobilier adaptées au budget.</p></article><article><h3>Maîtres d’œuvre</h3><p>Nous préparons notre intervention en tenant compte des contraintes du chantier, des autres corps de métier et du planning convenu.</p></article></div>
</section>

<section className={"renovation-method"} id={"collaboration"}><div className={"wrap renovation-method-inner"}>
<h2>Collaborer, simplement.</h2>
<ol className={"renovation-method-steps"}>
<li><div><h3>Échange sur votre projet</h3><p>Vous nous présentez vos plans, vos attentes, le budget et les contraintes du chantier.</p></div></li>
<li><div><h3>Étude et proposition</h3><p>Nous étudions la faisabilité, les matériaux et les solutions techniques, puis précisons les prestations et leur coût.</p></div></li>
<li><div><h3>Validation de notre intervention</h3><p>Nous définissons ensemble la répartition des rôles, les fournitures et le calendrier prévisionnel.</p></div></li>
<li><div><h3>Fourniture et mise en œuvre</h3><p>Nous assurons les prestations convenues en tenant compte des prérequis, de votre projet et des autres intervenants.</p></div></li>
</ol>
<a className={"button"} href={"/contact?projet=Collaboration%20professionnelle"}>Échangeons sur une collaboration</a>
</div></section>

<section className={"section wrap metier-faq"}><div><p className={"location"}><span></span> Collaboration</p><h2>Vos questions sur nos collaborations.</h2><p className={"metier-faq-intro"}>Basés à Anglet, nous intervenons à Biarritz, Bayonne et dans les communes environnantes du Pays basque.</p><a className={"textlink"} href={"/faq"}>Toutes les questions fréquentes</a></div>
<div className={"metier-questions"}>
<details><summary>Pouvons-nous vous transmettre nos plans de cuisine ou d’agencement ?</summary><p>Oui. Des plans, des cotes, des visuels et un cahier des charges nous aident à étudier les solutions adaptées à votre projet.</p></details>
<details><summary>Pouvez-vous fournir et installer une cuisine déjà conçue ?</summary><p>Oui. À partir d’un projet existant, nous étudions les plans, les références et les contraintes techniques afin de définir un devis de fourniture et d’installation adapté. Une intervention ciblée peut aussi être étudiée.</p></details>
<details><summary>Comment définissons-nous les interlocuteurs et le périmètre ?</summary><p>Nous définissons ensemble la relation avec le client, la répartition des prestations, les modalités de commande et de facturation, ainsi que le calendrier prévisionnel avant tout engagement.</p></details>
<details><summary>Pouvez-vous nous accompagner dès la conception d’une cuisine ?</summary><p>Oui. Nous pouvons étudier les plans, les dimensions, les implantations, les choix de matériaux et les équipements avec vous, puis proposer la fourniture et l’installation selon le projet.</p></details>
<details><summary>Pouvons-nous envisager un partenariat régulier ?</summary><p>Oui. Un premier échange permet de comprendre vos types de projets, vos attentes et votre fonctionnement. Nous pouvons ensuite convenir ensemble des modalités de transmission des dossiers, d’étude et d’intervention.</p></details>
</div></section>

<section className={"metier-contact"}><div className={"wrap metier-contact-grid"}><div><h2>Construisons nos prochains projets ensemble.</h2><p>Vous avez un projet en cours ou recherchez un partenaire régulier pour vos cuisines et agencements ? Échangeons sur vos besoins et votre façon de travailler.</p></div><div className={"metier-contact-actions"}><a className={"button"} href={"/contact?projet=Collaboration%20professionnelle"}>Échangeons sur vos projets</a><a className={"textlink"} href={"tel:+33559561946"}>05 59 56 19 46</a><a className={"textlink"} href={"mailto:contact@kaza-interieur.fr"}>contact@kaza-interieur.fr</a></div></div></section>
</RefonteShell>;}
