"use client";
import {useEffect,useState,type FormEvent} from "react";
import {trackLead} from "@/components/TrackingConsent";

const projects=["Rénovation intérieure","Cuisine","Agencement intérieur","Sols et parquets","Collaboration professionnelle","Autre projet"];
const budgets=["À définir ensemble","Moins de 5 000 €","5 000 à 10 000 €","10 000 à 20 000 €","20 000 à 30 000 €","30 000 à 50 000 €","50 000 à 100 000 €","Plus de 100 000 €"];

export default function RefonteContactForm(){
 const [profile,setProfile]=useState("Particulier"),[project,setProject]=useState(""),[status,setStatus]=useState("idle");
 const isPro=profile==="Professionnel", isCollab=isPro&&project==="Collaboration professionnelle";
 useEffect(()=>{
  // Read the browser query after hydration without a synchronous effect render.
  const frame=requestAnimationFrame(()=>{
   const p=new URLSearchParams(location.search).get("projet");
   if(p&&projects.includes(p)){setProject(p);if(p==="Collaboration professionnelle")setProfile("Professionnel");}
  });
  return ()=>cancelAnimationFrame(frame);
 },[]);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(status==="sending")return;
  const form=e.currentTarget,d=new FormData(form),value=(key:string)=>String(d.get(key)??"").trim();
  const message=["Profil : "+profile,"Projet : "+project,...(isPro?["Entreprise : "+(value("organisation")||"Non renseignée")]:[]),"Commune : "+(value("commune")||"Non renseignée"),"Budget : "+value("budget"),...(!isPro?["Type de bien : "+(value("typebien")||"Non renseigné")]:[]),"Délai : "+value("delai"),"","Description : "+value("message")].join("\n");
  setStatus("sending");
  try{
   const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:value("name"),email:value("email"),phone:value("phone"),message,website:value("website")})});
   if(!res.ok)throw Error("Envoi");
   if(!value("website"))trackLead();
   setStatus("success");form.reset();setProfile("Particulier");setProject("");
  }catch{setStatus("error");}
 }
 return <form id="project-form" onSubmit={submit}>
  <div className="sr-only" aria-hidden="true"><label htmlFor="website">Site internet</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div>
  <div className="form-pair"><div><label htmlFor="profile">Vous êtes *</label><select required id="profile" value={profile} onChange={e=>{setProfile(e.target.value);if(e.target.value==="Particulier"&&project==="Collaboration professionnelle")setProject("");}}><option>Particulier</option><option>Professionnel</option></select></div><div><label htmlFor="project">Type de projet *</label><select required id="project" value={project} onChange={e=>{setProject(e.target.value);if(e.target.value==="Collaboration professionnelle")setProfile("Professionnel");}}><option value="">Choisir une expertise</option>{projects.map(p=><option key={p}>{p}</option>)}</select></div></div>
  {isPro&&<div><label htmlFor="organisation">Entreprise ou agence (facultatif)</label><input id="organisation" name="organisation" autoComplete="organization" maxLength={100}/></div>}
  <div className="form-pair"><div><label htmlFor="commune">{isCollab?"Commune du projet (si connue)":"Commune du projet *"}</label><input id="commune" name="commune" placeholder="Ex. Anglet" autoComplete="address-level2" required={!isCollab} maxLength={100}/></div><div><label htmlFor="budget">Budget estimé (facultatif)</label><select id="budget" name="budget">{budgets.map(b=><option key={b}>{b}</option>)}</select></div></div>
  <label htmlFor="message">Décrivez votre projet *</label><textarea id="message" name="message" rows={4} minLength={10} maxLength={3500} required placeholder={isPro?"Projet en cours, plans disponibles, prestations souhaitées…":"Pièces concernées, travaux envisagés, superficie, contraintes…"}/>
  <details className="contact-optional"><summary>{isPro?"Préciser le calendrier (facultatif)":"Préciser le bien et le calendrier (facultatif)"}</summary><div className="form-pair">{!isPro&&<div><label htmlFor="typebien">Type de bien</label><select id="typebien" name="typebien"><option value="">À préciser</option>{["Appartement","Maison","Local professionnel","Autre"].map(x=><option key={x}>{x}</option>)}</select></div>}<div><label htmlFor="delai">Démarrage souhaité</label><select id="delai" name="delai">{["À définir","Dans les 3 prochains mois","Dans 3 à 6 mois","Dans plus de 6 mois"].map(x=><option key={x}>{x}</option>)}</select></div></div></details>
  <div className="contact-details-heading"><h3>Vos coordonnées</h3></div>
  <div className="form-pair"><div><label htmlFor="nom">Nom et prénom *</label><input id="nom" name="name" autoComplete="name" minLength={2} maxLength={100} required/></div><div><label htmlFor="email">Email *</label><input type="email" id="email" name="email" autoComplete="email" maxLength={254} required/></div></div>
  <label htmlFor="telephone">Téléphone (facultatif)</label><input type="tel" id="telephone" name="phone" autoComplete="tel" maxLength={30}/>
  <button type="submit" className="button" disabled={status==="sending"}>{status==="sending"?"Envoi en cours…":"Envoyer ma demande"}</button>
  <small className="contact-form-note">Vos informations servent à traiter votre demande. <a href="/politique-confidentialite">Politique de confidentialité</a>.</small>
  <p className="contact-status" role="status" hidden={status==="idle"||status==="sending"}>{status==="success"?"Merci, votre demande a bien été envoyée. Nous reviendrons vers vous.":status==="error"?"L’envoi n’a pas abouti. Réessayez ou contactez-nous directement au 06 20 40 03 72.":""}</p>
  <noscript><p>Vous pouvez nous écrire directement à <a href="mailto:valentin@kaza-interieur.fr">valentin@kaza-interieur.fr</a>.</p></noscript>
 </form>
}
