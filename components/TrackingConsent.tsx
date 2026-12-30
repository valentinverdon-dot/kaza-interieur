"use client";
import {useEffect,useState} from "react";
import Script from "next/script";

const AD_ID="AW-18494243436";
const ADS_CONVERSION="AW-18494243436/F9ULCNPk-5AdEOyE3_JE";
// GA4 measurement IDs are public identifiers, not credentials.
const GA_ID=process.env.NEXT_PUBLIC_GA4_ID || "G-22LH7TXYBQ";
const KEY="kaza-tracking-consent";
type Choice="yes"|"no";
function consentedGtag(){
 try{
  if(localStorage.getItem(KEY)==="yes" && typeof window.gtag==="function")return window.gtag;
 }catch{}
 return undefined;
}
export function trackLead(){
 const gtag=consentedGtag();
 if(!gtag)return;
 gtag("event","conversion",{send_to:ADS_CONVERSION,value:1.0,currency:"EUR"});
 if(GA_ID)gtag("event","generate_lead",{send_to:GA_ID});
}
export function trackContactClick(method:"phone"|"email"){
 const gtag=consentedGtag();
 if(!GA_ID||!gtag)return;
 // A contact click is an intention, not a confirmed lead. Never send the
 // phone number, email address, or form details to analytics.
 gtag("event",method==="phone"?"click_to_call":"click_to_email",{send_to:GA_ID});
}
export default function TrackingConsent({enabled}:{enabled:boolean}){
 const [choice,setChoice]=useState<Choice|null>(null),[ready,setReady]=useState(false),[editing,setEditing]=useState(false);
 useEffect(()=>{
  // Storage is browser-only; defer until hydration and cancel on unmount.
  const frame=requestAnimationFrame(()=>{
   try{const c=localStorage.getItem(KEY);if(c==="yes"||c==="no")setChoice(c);}catch{}
   setReady(true);
  });
  return ()=>cancelAnimationFrame(frame);
 },[]);
 useEffect(()=>{
  if(!enabled||choice!=="yes"||!GA_ID)return;
  function onClick(event:MouseEvent){
   const anchor=event.target instanceof Element?event.target.closest("a[href]"):null;
   const href=anchor?.getAttribute("href")?.toLowerCase();
   if(href?.startsWith("tel:"))trackContactClick("phone");
   else if(href?.startsWith("mailto:"))trackContactClick("email");
  }
  document.addEventListener("click",onClick,{capture:true});
  return ()=>document.removeEventListener("click",onClick,{capture:true});
 },[enabled,choice]);
 if(!enabled||!ready)return null;
 function choose(c:Choice){
  try{localStorage.setItem(KEY,c);}catch{}
  if(c==="no"&&choice==="yes"&&typeof window.gtag==="function"){window.gtag("consent","update",{ad_storage:"denied",analytics_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});location.reload();return;}
  setChoice(c);setEditing(false);
 }
 return <>
 {choice==="yes"&&<>
 <Script id="kaza-gtag-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('consent','default',{ad_storage:'granted',analytics_storage:${GA_ID?"'granted'":"'denied'"},ad_user_data:'granted',ad_personalization:'denied'});gtag('config',${JSON.stringify(AD_ID)},{allow_ad_personalization_signals:false});${GA_ID?`gtag('config',${JSON.stringify(GA_ID)});`:""}`}</Script>
 <Script src={`https://www.googletagmanager.com/gtag/js?id=${AD_ID}`} strategy="afterInteractive"/>
 </>}
 {(!choice||editing)&&<section className="cookie-notice" aria-label="Préférences de confidentialité"><p>Nous utilisons des outils de mesure et de suivi publicitaire facultatifs pour évaluer nos campagnes. <a href="/politique-confidentialite">En savoir plus</a>.</p><div><button type="button" onClick={()=>choose("no")}>Refuser</button><button type="button" onClick={()=>choose("yes")}>Accepter</button></div></section>}
 {choice&&!editing&&<button type="button" className="cookie-settings" onClick={()=>setEditing(true)}>Gestion des cookies</button>}
 </>;
}
