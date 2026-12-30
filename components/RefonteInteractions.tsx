"use client";
import {useEffect} from "react";

export default function RefonteInteractions(){
 useEffect(() => {
  const controller = new AbortController();
  const options = {signal: controller.signal};
  const menu = document.querySelector<HTMLButtonElement>(".nav-toggle");
  const nav = document.querySelector<HTMLElement>("#navigation");
  if(menu && nav){
   const setMenu = (open:boolean) => {menu.setAttribute("aria-expanded",String(open));nav.classList.toggle("open",open);};
   menu.addEventListener("click",()=>setMenu(menu.getAttribute("aria-expanded")!=="true"),options);
   document.addEventListener("keydown",e=>{if(e.key==="Escape" && menu.getAttribute("aria-expanded")==="true"){setMenu(false);menu.focus();}},options);
   nav.querySelectorAll("a").forEach(a=>{
    a.addEventListener("click",()=>setMenu(false),options);
    const path = new URL(a.href).pathname;
    if(path===location.pathname || (path==="/services" && location.pathname.startsWith("/services/")))a.setAttribute("aria-current",path===location.pathname?"page":"location");
   });
   window.matchMedia("(max-width:760px)").addEventListener("change",()=>setMenu(false),options);
  }
  const filters=document.querySelector<HTMLElement>(".portfolio-filters");
  if(filters){
   const buttons=[...filters.querySelectorAll<HTMLButtonElement>("button[data-filter]")];
   const cards=[...document.querySelectorAll<HTMLElement>(".portfolio-card")];
   const count=document.querySelector(".portfolio-count");
   const filter=(category:string)=>{let n=0;cards.forEach(card=>{card.hidden=category!=="all"&&card.dataset.category!==category;if(!card.hidden)n++;});buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===category)));if(count)count.textContent=n+(n===1?" projet":" projets");};
   filters.hidden=false;buttons.forEach(b=>b.addEventListener("click",()=>filter(b.dataset.filter??"all"),options));filter("all");
  }
  const search=document.querySelector<HTMLElement>(".faq-search");
  if(search){
   const input=search.querySelector<HTMLInputElement>("input"),reset=search.querySelector<HTMLButtonElement>(".faq-reset"),count=document.querySelector("#faq-search-count"),empty=document.querySelector<HTMLElement>(".faq-empty");
   if(input && reset && count && empty){
    const themes=[...document.querySelectorAll<HTMLElement>(".faq-theme")],questions=[...document.querySelectorAll<HTMLDetailsElement>(".faq-item")];
    const normalized=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/œ/g,"oe");
    const texts=questions.map(q=>normalized(q.textContent+" "+q.closest(".faq-theme")?.querySelector("h2")?.textContent));
    const filter=()=>{const terms=normalized(input.value).trim().split(/\s+/).filter(Boolean);let n=0;questions.forEach((q,i)=>{q.hidden=!terms.every(t=>texts[i].includes(t));if(!q.hidden)n++;});themes.forEach(t=>{t.hidden=!t.querySelector(".faq-item:not([hidden])");});empty.hidden=n!==0;reset.hidden=!input.value;count.textContent=terms.length?n+(n===1?" question trouvée":" questions trouvées"):questions.length+" questions";if(terms.length&&n===1){const q=questions.find(q=>!q.hidden);if(q)q.open=true;}};
    search.hidden=false;input.addEventListener("input",filter,options);reset.addEventListener("click",()=>{input.value="";filter();input.focus();},options);
    document.querySelectorAll(".faq-topic-nav a").forEach(a=>a.addEventListener("click",()=>{if(input.value){input.value="";filter();}},options));filter();
   }
  }
  return ()=>controller.abort();
 },[]);
 return null;
}
