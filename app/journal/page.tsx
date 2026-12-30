import RefonteShell from "@/components/RefonteShell";
import { createPageMetadata } from "@/lib/metadata";
export const metadata = createPageMetadata({title: "Le Journal Kaza – Conseils rénovation et aménagement intérieur", description: "Le Journal Kaza Intérieur : conseils pour préparer vos projets de rénovation, de cuisine et d’agencement au Pays basque.", path: "/journal", index: false,});
export default function Page(){return <RefonteShell className={"metier-page journal-page"}><div className={"wrap"}><nav className={"crumbs"} aria-label={"Fil d’Ariane"}><a href={"/"}>Accueil</a><span aria-hidden={"true"}>/</span><span aria-current={"page"}>Journal</span></nav></div>
<section className={"wrap journal-intro"}>
<div className={"metier-copy"}><p className={"location"}><span></span> Anglet · Côte basque</p><h1>Le Journal Kaza.</h1><p className={"intro"}>Conseils et inspirations pour rénover, aménager et mieux vivre votre intérieur.</p></div>
<div className={"journal-empty"}><p>Les premiers articles sont en préparation.</p><a className={"textlink"} href={"/services"}>Découvrir nos expertises</a></div>
</section>
</RefonteShell>;}
