import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
import RefonteContactForm from "@/components/RefonteContactForm";
export const metadata = createPageMetadata({title: "Demande de devis rénovation à Anglet et au Pays basque", description: "Demandez un devis pour votre projet de rénovation, de cuisine, d’agencement ou de sols à Anglet, Biarritz et Bayonne. Contactez Kaza Intérieur.", path: "/contact", });
export default function Page(){return <RefonteShell className={"metier-page contact-page"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "ContactPage", "name": "Contact et demande de devis", "about": {"@type": "Organization", "name": "Kaza Intérieur", "contactPoint": {"@type": "ContactPoint", "contactType": "customer service", "telephone": "+33620400372", "email": "valentin@kaza-interieur.fr", "availableLanguage": "fr"}, "areaServed": [{"@type": "City", "name": "Anglet"}, {"@type": "City", "name": "Biarritz"}, {"@type": "City", "name": "Bayonne"}], "@id": "https://www.kaza-interieur.fr/#kaza-interieur"}}).replace(/</g,"\\u003c")}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.kaza-interieur.fr/"}, {"@type": "ListItem", "position": 2, "name": "Contact", "item": "https://www.kaza-interieur.fr/contact"}]}).replace(/</g,"\\u003c")}} /><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Contact</span></nav></div>

<section className={"wrap contact-layout"}>
<div className={"contact-information"}>
<div className={"metier-copy"}><p className={"location"}><span></span> Anglet · Côte basque</p><h1>Parlons de votre projet</h1><p className={"intro"}>Une rénovation, une nouvelle cuisine ou un espace à aménager ? Parlez-nous de votre projet, même si vous n’avez pas encore défini tous les détails.</p></div>
<div className={"contact-direct"}><h2>Contact direct</h2><a className={"contact-phone"} href={"tel:+33620400372"}>06 20 40 03 72</a><a className={"contact-mail textlink"} href={"mailto:valentin@kaza-interieur.fr"}>valentin@kaza-interieur.fr</a><p>Basés à Anglet, nous intervenons à Biarritz, Bayonne et dans les communes environnantes.</p></div>
<div className={"contact-next"}><h2>Et ensuite ?</h2><p>Nous échangeons sur vos besoins, organisons une visite si nécessaire, puis étudions une proposition adaptée au projet.</p></div>
</div>

<div className={"contact-form-panel"}>
<h2>Votre demande de devis</h2><p className={"form-required"}>* Champs obligatoires</p>
<RefonteContactForm />
</div></section>

<section className={"contact-secondary"}><div className={"section wrap contact-secondary-grid"}><div><h2>Vous êtes un professionnel ?</h2><p>Architecte, décorateur ou maître d’œuvre, découvrez les modalités de collaboration proposées par Kaza Intérieur.</p><a className={"textlink"} href={"/professionnels"}>Notre offre professionnelle</a></div><div><h2>Des questions sur votre projet ?</h2><p>Retrouvez les réponses sur les prestations, le déroulement des travaux et notre zone d’intervention.</p><a className={"textlink"} href={"/faq"}>Questions fréquentes</a></div></div></section>
</RefonteShell>;}
