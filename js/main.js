"use strict";
const el=(tag,text,props={})=>Object.assign(document.createElement(tag),props,text?{textContent:text}:{});
const ALLOWED=["github.com","edelweissnf.github.io","learnhypersheets.com","app.notion.com","notion.com","www.notion.so","notion.so"];
function safeLink(url){try{const u=new URL(url);return u.protocol==="https:"&&(ALLOWED.includes(u.hostname)||u.hostname.endsWith(".notion.site"))?u.href:null}catch{return null}}
function svgIcon(kind){const ns="http://www.w3.org/2000/svg",s=document.createElementNS(ns,"svg");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("aria-hidden","true");s.setAttribute("focusable","false");const p=document.createElementNS(ns,"path");if(kind==="github"){p.setAttribute("d","M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.75 2.02 3.46 1.53.1-.71.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.02.75 2.06V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z")}else if(kind==="notion"){p.setAttribute("d","M5.1 3.1 18.7 2c1.1-.1 1.4 0 2.1.5l2 1.5c.3.2.4.4.4.7v15.1c0 .9-.3 1.4-1.2 1.5L6.1 23c-.8.1-1.2 0-1.7-.6l-2-2.4c-.3-.4-.4-.7-.4-1.1V5c0-.9.4-1.5 1.3-1.6Zm2.2 3.1v11.9l2.2.2V9.5l5.7 9.2 2.8.2V6.5l-2.2.2v7.8l-5.1-8.1-3.4-.2Z")}else{p.setAttribute("d","M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z");}s.append(p);return s}
function resourceCard(item){const a=el("article","",{className:"resource-card"}),head=el("div","",{className:"resource-head"}),icon=el("span","",{className:"resource-icon"});if(item.icon==="github"||item.icon==="notion")icon.append(svgIcon(item.icon));else icon.append(el("strong","HS"));head.append(icon,el("span",item.index,{className:"resource-index"}));a.append(head,el("h3",item.name),el("p",item.description));const href=safeLink(item.url);if(href){const link=el("a","",{className:"resource-link",href,target:"_blank",rel:"noopener noreferrer"});link.append(document.createTextNode("Open space "),el("span","↗"));a.append(link)}return a}
const resources=[{name:"GitHub",description:"Projects, source code, experiments, and the things I'm building in public.",url:"https://github.com/edelweissnf",icon:"github",index:"01 / CODE"},{name:"Hyper Sheets",description:"A place to practise web development and keep building practical skills.",url:"https://learnhypersheets.com/profile/edelweissnf",icon:"hs",index:"02 / PRACTICE"},{name:"Learning Notebook",description:"My personal notebook for concepts, notes, questions, and useful discoveries.",url:"https://app.notion.com/p/Learning-Notebook-3f0cc902b7fb81839868e8d1c5a7b041?source=copy_link",icon:"notion",index:"03 / NOTES"},{name:"SpaceLearn",description:"A dedicated learning space for organising subjects and developing knowledge.",url:"https://app.notion.com/p/LEARN-SPACE-40ecc902b7fb816aa9e5f4fd5326f80d?source=copy_link",icon:"notion",index:"04 / LEARNING"}];
const resourceRoot=document.getElementById("resources");resources.forEach(x=>resourceRoot.append(resourceCard(x)));
const projectCard=p=>{const a=el("article","",{className:"resource-card project-card"});a.append(el("div",p.status.toUpperCase(),{className:"resource-index"}),el("h3",p.name),el("p",p.text),el("p","Focus: "+p.features),el("p","Stack: "+p.stack));const meta=el("div","",{className:"project-meta"});meta.append(el("span",p.status),el("span",p.learned));a.append(meta);const href=safeLink(p.repo);if(href){const l=el("a","",{className:"resource-link",href,target:"_blank",rel:"noopener noreferrer"});l.append(document.createTextNode("View repository "),el("span","↗"));a.append(l)}if(p.demo){const d=el("a","",{className:"resource-link",href:p.demo,target:"_blank",rel:"noopener noreferrer"});d.append(document.createTextNode("Live demo "),el("span","↗"));a.append(d)}return a};
function renderProjects(){if(!Array.isArray(PROJECTS))return;for(const p of PROJECTS){const root=document.getElementById(p.featured?"featured":"archive");if(root)root.append(projectCard(p))}}
renderProjects();
const tabs=[...document.querySelectorAll("[data-view]")],panels=[...document.querySelectorAll("[data-view-panel]")];function setView(view){tabs.forEach(t=>{const active=t.dataset.view===view;t.classList.toggle("is-active",active);t.setAttribute("aria-pressed",String(active))});panels.forEach(p=>p.hidden=p.dataset.viewPanel!==view);try{history.replaceState(null,"",view==="portfolio"?"#portfolio":"#personal")}catch{}}
tabs.forEach(t=>t.addEventListener("click",()=>setView(t.dataset.view)));if(location.hash==="#portfolio")setView("portfolio");document.getElementById("year").textContent=String(new Date().getFullYear());
/* Shared HTML5 audio player: playback is user-initiated and survives view switches. */
const playlist=[
  {title:"Cosmic Ambient",src:"assets/audio/Cosmic%20Ambient.mp3"},
  {title:"Piano Ambient",src:"assets/audio/Piano%20Ambient.mp3"}
];
const player=new Audio();
player.preload="none";
player.loop=false;
player.volume=.35;
let trackIndex=0;
const musicButton=document.getElementById("musicToggle");
const musicLabel=document.getElementById("musicLabel");
const trackLabel=document.getElementById("musicTrack");
const volumeControl=document.getElementById("musicVolume");
const previousButton=document.getElementById("musicPrev");
const nextButton=document.getElementById("musicNext");
function showTrack(){trackLabel.textContent=playlist[trackIndex].title}
function loadTrack(index){trackIndex=(index+playlist.length)%playlist.length;player.pause();player.src=playlist[trackIndex].src;player.load();showTrack();musicButton.setAttribute("aria-pressed","false");musicButton.setAttribute("aria-label","Play "+playlist[trackIndex].title);musicLabel.textContent="Play"}
async function playTrack(){try{if(!player.src)loadTrack(trackIndex);await player.play();musicButton.setAttribute("aria-pressed","true");musicButton.setAttribute("aria-label","Pause "+playlist[trackIndex].title);musicLabel.textContent="Pause"}catch{musicLabel.textContent="Retry";musicButton.setAttribute("aria-pressed","false");musicButton.setAttribute("aria-label","Retry playback")}}
function pauseTrack(){player.pause();musicButton.setAttribute("aria-pressed","false");musicButton.setAttribute("aria-label","Play "+playlist[trackIndex].title);musicLabel.textContent="Play"}
musicButton.addEventListener("click",()=>{if(!player.paused)pauseTrack();else playTrack()});
previousButton.addEventListener("click",()=>{loadTrack(trackIndex-1);playTrack()});
nextButton.addEventListener("click",()=>{loadTrack(trackIndex+1);playTrack()});
volumeControl.addEventListener("input",()=>{player.volume=Number(volumeControl.value)});
player.addEventListener("ended",()=>{loadTrack(trackIndex+1);playTrack()});
player.addEventListener("error",()=>{musicLabel.textContent="Unavailable";musicButton.setAttribute("aria-pressed","false");musicButton.setAttribute("aria-label","Track unavailable; skip to next")});
loadTrack(0);

// Cosmic hero: native buttons handle Enter, Space and touch activation.
(() => {
  const hero = document.querySelector('.hero-visual');
  if (!hero) return;
  const planets = [...hero.querySelectorAll('.planet')];
  const caption = hero.querySelector('.solar-info');
  const hint = caption.textContent;
  const clear = hero.querySelector('.solar-close');
  const motion = hero.querySelector('.solar-motion');
  let selected = null;

  function select(planet) {
    selected?.setAttribute('aria-pressed', 'false');
    selected = planet;
    clear.hidden = !planet;
    if (!planet) {
      caption.textContent = hint;
      return;
    }
    planet.setAttribute('aria-pressed', 'true');
    caption.replaceChildren(el('strong', planet.getAttribute('aria-label')), ' — ' + planet.dataset.fact);
  }

  for (const planet of planets) {
    planet.addEventListener('click', event => {
      let target = planet;
      // Large hit areas can overlap on phones. Prefer the nearest sphere.
      if (event.detail) {
        let best = Infinity;
        for (const other of planets) {
          const box = other.getBoundingClientRect();
          const distance = Math.hypot(box.left + box.width / 2 - event.clientX,
                                      box.top + box.height / 2 - event.clientY);
          if (distance < best) {
            best = distance;
            target = other;
          }
        }
      }
      select(target === selected ? null : target);
    });
  }
  function reset() {
    selected?.focus({preventScroll: true});
    select(null);
  }
  clear.addEventListener('click', reset);
  hero.addEventListener('keydown', event => {
    if (event.key === 'Escape' && selected) reset();
  });
  motion.addEventListener('click', () => {
    const paused = document.body.classList.toggle('cosmic-paused');
    motion.setAttribute('aria-pressed', String(paused));
    motion.querySelector('path').setAttribute('d', paused ? 'M3 1l8 5-8 5Z' : 'M3 1h2v10H3zm4 0h2v10H7z');
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      hero.classList.toggle('offscreen', !entry.isIntersecting);
    }).observe(hero);
  }
})();
