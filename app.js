// Use the agency's international WhatsApp number (digits only) to enable direct enquiries.
const agencyWhatsApp = "";
const places = [
  {id:"sigiriya",name:"Sigiriya",region:"Cultural Triangle",pic:"hero",alt:"Sigiriya rock rising above the forest",description:"Follow the forest paths and water gardens around Lion Rock. Leave room in the afternoon for a village lunch and a quiet walk beside the tank.",notes:["Start among the water gardens at the foot of the rock.","Leave a second morning for the view from Pidurangala."]},
  {id:"ella",name:"Ella",region:"Hill Country",pic:"ella",alt:"The green highlands around Ella",description:"Trade the lowland heat for tea-covered slopes. Take an unhurried morning walk, then head towards the Nine Arch Bridge as the mist lifts.",notes:["Walk Little Adam’s Peak in the cooler part of the day.","Spend an afternoon exploring the tea country."]},
  {id:"south-coast",name:"South Coast",region:"Indian Ocean",pic:"coast",alt:"Sri Lanka’s southern coastline",description:"Follow the coast between old fort walls and palm-lined bays. Build a few open afternoons into the route for a beach you want to return to.",notes:["Explore the lanes and ramparts of Galle Fort.","Stay by the sea around Mirissa or Weligama."]}
];
const trips = [
  {title:"From rock to rail",days:"6 days",place:0,stops:"Sigiriya · Kandy · Ella",text:"Two nights near Sigiriya for the ancient landscapes, a night in Kandy, then two nights among Ella’s tea hills. Allow the final day for onward travel."},
  {title:"The southern shore",days:"4 days",place:2,stops:"Galle · Weligama · Mirissa",text:"Begin with a night inside Galle Fort. Spend the next two nights by the water, with time to explore Weligama Bay and Mirissa before your return."},
  {title:"Across the island",days:"10 days",place:1,stops:"Sigiriya · Kandy · Ella · Galle",text:"Spend two nights near Sigiriya, one in Kandy and three in Ella. End with three nights on the southern coast and a final travel day."}
];
const main=document.querySelector("main"),nav=document.querySelector("nav"),menu=document.querySelector(".menu");
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
function menuState(open){nav.classList.toggle("open",open);menu.setAttribute("aria-expanded",open);menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");menu.textContent=open?"×":"☰"}
menu.onclick=()=>menuState(!nav.classList.contains("open"));
nav.onclick=()=>menuState(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){menuState(false);menu.focus()}});
const cards=()=>'<div class="grid">'+places.map(p=>`<a class="card" href="#place/${p.id}"><img src="${p.pic}.jpg" alt="${p.alt}" loading="lazy"><div><small>${p.region}</small><h3>${p.name}</h3></div></a>`).join("")+'</div>';
function home() {
  const slides = landmarks.map(({src}, index) => `<img class="landmark" alt="" src="${src}"
    ${index === 0 ? 'fetchpriority="high"' : 'fetchpriority="low" decoding="async"'}
    style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;opacity:${index === 0 ? 1 : 0}">`).join("");
  const credits = landmarks.map(({name, file, author, license, licenseUrl}) =>
    `<li><a href="https://commons.wikimedia.org/wiki/File:${file}">${name} — ${author}</a>
      · <a href="${licenseUrl}">${license}</a></li>`).join("");
  const buttonStyle = "min-width:40px;min-height:40px;border:1px solid #ffffff80;border-radius:50%;background:#142c26;color:white";
  return `<section class="hero" aria-label="Sri Lanka landmarks">${slides}
    <div class="heroText">
      <div class="over">Sri Lanka, with a local</div><h1>Island days,<br><i>unhurried.</i></h1>
      <p>Ancient rock cities, misty tea trails and slow mornings by the sea. Find your Sri Lanka with Tivanka.</p>
      <a class="btn" href="#journeys">Explore journeys</a>
    </div>
    <div class="heroBase">
      <span class="location"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>
        <span class="landmark-name">${landmarks[0].name}</span>
      </span>
      <div class="landmark-controls" role="group" aria-label="Slideshow controls" style="display:flex;gap:5px">
        <button type="button" data-previous aria-label="Previous landmark" style="${buttonStyle}">‹</button>
        <button type="button" data-playback aria-label="Pause slideshow" style="${buttonStyle}">Ⅱ</button>
        <button type="button" data-next aria-label="Next landmark" style="${buttonStyle}">›</button>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="over">Destinations</div><div class="heading"><h2>Discover the <i>island.</i></h2><a class="textlink" href="#destinations">All destinations</a></div>
    ${cards()}
    <details style="margin-top:24px;font-size:13px"><summary>Slideshow photo credits</summary>
      <ul>${credits}</ul><p>Photos cropped to fit the screen.</p>
    </details>
  </section>`;
}
const section=(label,title,body)=>`<section class="section inner"><div class="over">${label}</div><h1>${title}</h1>${body}</section>`;
function destinations(){return section("Sri Lanka","Where to <i>wander.</i>",'<p class="intro">Choose a landscape to explore, from the dry-zone forests to the edge of the Indian Ocean.</p>'+cards())}
function journeys(){return section("Suggested journeys","Routes to <i>linger over.</i>",'<p class="intro">Three starting points for your trip. Pick a route and shape it around your own pace.</p>'+trips.map((t,i)=>`<article class="route"><img loading="lazy" src="${places[t.place].pic}.jpg" alt="${places[t.place].alt}"><div><span class="meta">${t.days} · Suggested route</span><h2>${t.title}</h2><p><strong>${t.stops}</strong></p><p>${t.text}</p><a class="btn" href="#plan/${i}">Plan this journey</a></div></article>`).join(""))}
function detail(p){return section(p.region,p.name,`<div class="route"><img src="${p.pic}.jpg" alt="${p.alt}"><div><p>${p.description}</p><ul>${p.notes.map(n=>'<li>'+n+'</li>').join("")}</ul><a class="btn" href="#plan/${p.id}">Include in my trip</a></div></div>`)}
function plan(pick){const choices=[...trips.map(t=>t.title),...places.map(p=>p.name),"Help me choose"];const selected=trips.find((t,i)=>String(i)===pick)?.title||places.find(p=>p.id===pick)?.name||"Help me choose";return section("Trip planner","Your island <i>journey.</i>",`<div class="plan"><p class="intro">Put together a trip brief you can save or share with Tivanka.</p><form><div class="fields"><label>Your name<input name="guest" required maxlength="80" autocomplete="given-name"></label><label>Travel month (optional)<input type="month" name="month"></label><label>Travellers<input type="number" name="guests" value="2" min="1" max="100" required></label><label>Journey or destination<select name="route">${choices.map(c=>`<option ${c===selected?"selected":""}>${c}</option>`).join("")}</select></label></div><button class="btn">Create trip brief</button></form><div id="result" hidden aria-live="polite"><h2>My trip brief</h2><pre></pre><a class="btn" download="Sri-Lanka-trip-brief.txt">Save brief</a> <a class="textlink" target="_blank" rel="noopener" id="share"></a></div></div>`)}
function setupPlan(){const form=main.querySelector("form"),result=main.querySelector("#result");form.oninput=()=>result.hidden=true;form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);const brief=`Hi Tivanka, I’m ${f.get("guest").trim()}. I’d like to plan a Sri Lanka trip.\n\nJourney or destination: ${f.get("route")}\nTravellers: ${f.get("guests")}\nTravel month: ${f.get("month")||"Flexible"}`;result.querySelector("pre").textContent=brief;result.querySelector("[download]").href="data:text/plain;charset=utf-8,"+encodeURIComponent(brief);const share=result.querySelector("#share");share.href="https://wa.me/"+agencyWhatsApp+"?text="+encodeURIComponent(brief);share.textContent=agencyWhatsApp?"Message Tivanka":"Share via WhatsApp";result.hidden=false;result.scrollIntoView({block:"nearest"})}}
const commonsImages = "https://upload.wikimedia.org/wikipedia/commons/";
const landmarks = [
  {
    name: "Sigiriya · Cultural Triangle",
    file: "Sigiriya,_taken_from_Pidurangala_Rock.jpg",
    src: commonsImages + "thumb/f/fb/Sigiriya,_taken_from_Pidurangala_Rock.jpg/1280px-Sigiriya,_taken_from_Pidurangala_Rock.jpg",
    author: "C.J. Hatton",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    name: "Ruwanwelisaya · Anuradhapura",
    file: "Ruwanwelisaya.jpg",
    src: commonsImages + "a/aa/Ruwanwelisaya.jpg",
    author: "Lankapic",
    license: "CC BY 2.5",
    licenseUrl: "https://creativecommons.org/licenses/by/2.5/"
  },
  {
    name: "Nissanka Latha Mandapaya · Polonnaruwa",
    file: "Nissanka_Latha_Mandapaya.jpg",
    src: commonsImages + "f/f0/Nissanka_Latha_Mandapaya.jpg",
    author: "Bernard Gagnon",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  {
    name: "Dambulla Cave Temple · Dambulla",
    file: "Exterior_of_Dambulla_cave_temple_2.jpg",
    src: commonsImages + "thumb/d/d5/Exterior_of_Dambulla_cave_temple_2.jpg/1280px-Exterior_of_Dambulla_cave_temple_2.jpg",
    author: "Dudva",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  {
    name: "Temple of the Sacred Tooth Relic · Kandy",
    file: "Kandy_Sri_Lanka_Temple_of_the_tooth.jpg",
    src: commonsImages + "thumb/6/6f/Kandy_Sri_Lanka_Temple_of_the_tooth.jpg/1280px-Kandy_Sri_Lanka_Temple_of_the_tooth.jpg",
    author: "Thimuth",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    name: "Galle Fort · Galle",
    file: "Galle_Fort_wall_and_lighthouse.jpg",
    src: commonsImages + "7/78/Galle_Fort_wall_and_lighthouse.jpg",
    author: "Jan Kranendonk",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  }
];
let slideTimer;
function startSlideshow() {
  const images = Array.from(main.querySelectorAll(".landmark"));
  const caption = main.querySelector(".landmark-name");
  const playback = main.querySelector("[data-playback]");
  let current = 0;
  let playing = !reduced.matches;

  function useLocalSigiriya() {
    images[0].src = "hero.jpg";
  }
  if (images[0].complete && !images[0].naturalWidth) useLocalSigiriya();
  else images[0].addEventListener("error", useLocalSigiriya, {once: true});

  function move(direction) {
    for (let step = 1; step < images.length; step++) {
      const next = (current + direction * step + images.length) % images.length;
      if (!images[next].complete || !images[next].naturalWidth) continue;
      const transition = reduced.matches ? "none" : "opacity 1.2s ease";
      images[next].style.transition = transition;
      images[current].style.transition = transition;
      images[next].style.opacity = "1";
      images[current].style.opacity = "0";
      caption.textContent = landmarks[next].name;
      current = next;
      return;
    }
  }

  function resetTimer() {
    clearInterval(slideTimer);
    if (playing) slideTimer = setInterval(() => {
      if (!document.hidden) move(1);
    }, 6000);
  }

  function updatePlayback() {
    playback.textContent = playing ? "Ⅱ" : "▶";
    playback.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
    caption.setAttribute("aria-live", playing ? "off" : "polite");
    resetTimer();
  }

  main.querySelector("[data-previous]").onclick = () => { move(-1); resetTimer(); };
  main.querySelector("[data-next]").onclick = () => { move(1); resetTimer(); };
  playback.onclick = () => { playing = !playing; updatePlayback(); };
  updatePlayback();
}
function render(){clearInterval(slideTimer);const [page,arg]=location.hash.slice(1).split("/");const p=places.find(p=>p.id===arg);const view=["destinations","journeys","plan"].includes(page)||page==="place"&&p?page:"home";menuState(false);document.body.classList.toggle("home",view==="home");main.innerHTML=view==="home"?home():view==="destinations"?destinations():view==="journeys"?journeys():view==="place"?detail(p):plan(arg);document.title=(view==="home"?"Sri Lanka":view==="place"?p.name:view[0].toUpperCase()+view.slice(1))+" · Travel With Tivanka";nav.querySelectorAll("a").forEach(a=>{if(a.hash==="#"+(view==="place"?"destinations":view))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});main.classList.remove("enter");void main.offsetWidth;main.classList.add("enter");window.scrollTo(0,0);if(view==="home")startSlideshow();if(view==="plan")setupPlan()}
document.querySelector(".skip").onclick=e=>{e.preventDefault();main.focus()};
window.addEventListener("hashchange",()=>{render();main.focus({preventScroll:true})});render();
