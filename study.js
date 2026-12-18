const $ = id => document.getElementById(id);
const esc = text => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const blocks = [
  ["final", "Final emphasis", "Nov 23–Dec 9 · Chapters 27–30", 27, 30],
  ["mt1", "Midterm 1", "Sep 25 · Chapters 17–18", 17, 18],
  ["mt2", "Midterm 2", "Oct 14 · Chapters 19–20", 19, 20],
  ["mt3", "Midterm 3", "Nov 2 · Chapters 21–23", 21, 23],
  ["mt4", "Midterm 4", "Nov 30 · Chapters 24–26", 24, 26]
];
const yale = "https://oyc.yale.edu/physics/phys-201/lecture-";
const phet = "https://phet.colorado.edu/en/simulations/";
const os = "https://openstax.org/books/college-physics-2e/pages/";
const up = "https://openstax.org/books/university-physics-volume-3/pages/";
const resources = {
  17: [[yale+"1","Yale: Electrostatics","Sketch the fields from two charges before adding arrows."]],
  18: [[os+"19-section-summary","OpenStax: Electric potential","Compare the definitions of V, U and C."]],
  19: [[phet+"circuit-construction-kit-dc","PhET: Circuit Construction Kit","Build two parallel branches. Measure each branch current and their sum."]],
  20: [[yale+"9","Yale: Magnetism II","Focus on field directions; skip calculus derivations."]],
  21: [[yale+"11","Yale: Lenz's and Faraday's Laws","Pause before the current direction is announced and predict it."]],
  22: [[yale+"13","Yale: LCR circuits","Find the resonance example and predict the effect of raising the frequency."]],
  23: [[yale+"15","Yale: Electromagnetic waves II","Identify the propagation direction from the two field directions."]],
  24: [[phet+"geometric-optics","PhET: Geometric Optics","Drag an object across the focal point. When does its image cease to be real?"]],
  25: [[os+"26-section-summary","OpenStax: Vision and optical instruments","Compare the correction for near- and farsightedness."]],
  26: [[yale+"18","Yale: Wave theory of light","Distinguish slit width from slit spacing in the patterns."]],
  27: [["https://www.youtube.com/watch?v=AInCqm5nCzw","Crash Course Physics #42 (9 min)","Identify the two inertial frames before the train example ends."]],
  28: [[yale+"19","Yale: Quantum mechanics I","Jump to 23:18 for the photoelectric effect. Predict what changing intensity does."],[phet+"models-of-the-hydrogen-atom","PhET: Models of the Hydrogen Atom","Connect a spectral line to the difference between two levels."]],
  29: [[up+"9-5-band-theory-of-solids","OpenStax: Band theory","Read the band diagrams rather than the derivations."],[up+"9-7-semiconductor-devices","OpenStax: Semiconductor devices","Sketch which battery orientation narrows the depletion region."]],
  30: [["https://www.youtube.com/watch?v=lUhJL7o6_cA","Crash Course Physics #45 (10 min)","Track A and Z separately through each decay."],[os+"33-5-quarks-is-that-all-there-is","OpenStax: Quarks","Add the constituent charges of a neutron."]]
};
const firstWords = {
  17:"Charge is a property that lets objects push or pull electrically. A field is a map of the force per unit positive charge at each point.",
  18:"Voltage is an energy difference per unit charge. A capacitor is two conductors separated by an insulator; it stores separated charge.",
  19:"Current counts how much charge passes a point each second. Resistance tells you how much voltage is needed to drive that flow.",
  20:"A magnetic field can push a moving charge sideways. Perpendicular means at a right angle; parallel means along the same line.",
  21:"Think of a loop as a window. Flux measures how much magnetic field passes through that window. Emf is a voltage, despite its name.",
  22:"Alternating current changes direction repeatedly. Frequency counts cycles per second (hertz). Impedance compares voltage to current when that current alternates.",
  23:"Wavelength is the distance between neighboring wave peaks. Frequency is how many peaks pass each second. Intensity is power arriving per unit area.",
  24:"A ray marks the direction light travels. The normal is a line perpendicular to a surface. A focal point is where initially parallel rays meet or appear to come from.",
  25:"A lens bends light to make an image. Its focal length sets how strongly it bends rays. Angular magnification compares how large an object looks, not its actual size.",
  26:"A slit is a narrow opening. Waves spread after passing through it. Where peaks meet peaks they reinforce; where peaks meet troughs they can cancel.",
  27:"An event is something happening at one place and one time. A frame is a way of assigning positions and times using rulers and clocks moving together.",
  28:"A photon is a packet of light energy. An electron volt (eV) is a unit of energy. A work function is the minimum energy needed to free an electron from a material.",
  29:"An atom has a nucleus with electrons around it. Electrons can have only certain energies. A band is a range of allowed energies; a gap contains no allowed states.",
  30:"The nucleus is the center of an atom. It contains positively charged protons and uncharged neutrons. Decay is a spontaneous change of an unstable nucleus."
};
function chapterCard([n,title,cue,idea,law,example,trap,ref]) {
  const [question,lines,cut] = drills[n];
  const refs = [[os+ref+"-section-summary",`OpenStax College Physics 2e · Ch. ${ref}`,"Companion chapter summary."],...resources[n]];
  const unique = refs.filter(([url],i) => refs.findIndex(r=>r[0]===url)===i);
  const [group,name] = blocks.find(b=>n>=b[3] && n<=b[4]);
  return `<article id="ch${n}"><a class="back" href="#${group}">← ${name} chapters</a><p class="tag">Chapter ${n} / Learn</p><h2>${title}</h2>
    <div class="worked"><p class="tag">Start with the words</p><p>${firstWords[n]}</p></div>
    <p><b>${esc(cue)}</b> ${esc(idea)}</p>
    <p><b>On paper:</b> ${esc(question)}</p>
    <details><summary>Show equation lines + how to eliminate choices</summary><pre>${esc(lines)}</pre><p><b>Cross out:</b> ${esc(cut)}</p></details>
    <details><summary>Formula cues, second example and common trap</summary><p>${esc(law)}</p><p><b>Try this situation:</b> ${esc(example)}</p><p><b>Trap:</b> ${esc(trap)}</p></details>
    <details><summary>Read, watch or experiment</summary><ul>${unique.map(([url,name,why])=>`<li><a href="${url}">${name}</a> — ${why}</li>`).join("")}</ul></details>
    <button data-chapter="${n}">Practice chapter ${n}</button></article>`;
}
const themes = ["Modern physics", "Charge & voltage", "Circuits & magnetism", "Induction & waves", "Light & optics"];
$("groups").innerHTML = blocks.map(([id,name,label],i)=>`<a class="row" href="#${id}"><small>${name}</small><strong>${themes[i]}</strong><span>${label} →</span></a>`).join("");
$("guides").innerHTML = blocks.map(([id,name,label,min,max],i)=>`<section id="${id}"><a class="back" href="#cram">← All chapters</a><p class="tag">${name} · ${label}</p><h2>${themes[i]}</h2><p>Choose one chapter. Read the idea, work through the example, then try a question from memory.</p>${chapters.filter(([n])=>n>=min && n<=max).map(([n,title,cue])=>`<a class="row" href="#ch${n}"><small>CH ${n}</small><strong>${title}</strong><span>${esc(cue)} →</span></a>`).join("")}</section>`).join("") + chapters.map(chapterCard).join("");
$("schedule").innerHTML = lectures.map(([date,ss],i)=>`<tr><td>${i+1}</td><td>${date}</td><td>${ss}</td></tr>`).join("");
for (const [n,title] of chapters) $("mode").add(new Option(`Ch. ${n} · ${title}`,n));
function shuffle(list) {
  const out = list.slice();
  for (let i=out.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [out[i],out[j]] = [out[j],out[i]];
  }
  return out;
}
let active = [];
function start(mode) {
  let items;
  if (mode === "diag") {
    // Sample each earlier midterm and each new chapter exactly once.
    const pools = [...blocks.slice(1).map(b=>[b[3],b[4]]),...[27,28,29,30].map(n=>[n,n])];
    items = pools.map(([lo,hi])=>shuffle(bank.filter(([n])=>n>=lo && n<=hi))[0]);
  } else {
    items = bank.filter(([n])=>mode==="full" || (mode==="modern" ? n>=27 : n===Number(mode)));
  }
  active = shuffle(items);
  $("score").textContent = "";
  $("quiz").innerHTML = active.map(([n,q,...rest],i)=>`<fieldset class="choice-q"><legend>${i+1}. ${esc(q)}</legend>
    <div class="choices">${shuffle([0,1,2,3]).map((j,pos)=>`<label><input type="radio" name="q${i}" value="${j}"> ${"ABCD"[pos]}. ${esc(rest[j])}</label>`).join("")}</div><div class="feedback" id="why${i}"></div></fieldset>`).join("") +
    '<button class="primary" id="grade">Grade this set</button>';
  $("grade").onclick = grade;
}
function grade() {
  let correct = 0;
  const missed = new Set();
  active.forEach(([n,q,answer,a,b,c,why],i)=>{
    const pick = document.querySelector(`input[name=q${i}]:checked`);
    const ok = pick?.value === "0";
    if (ok) correct++; else missed.add(n);
    $(`why${i}`).innerHTML = `<b>${ok?"Correct":pick?"Not quite":"Unanswered"} · ${esc(answer)}</b><p>${esc(why)}</p><a href="#ch${n}">Review Ch. ${n} and its elimination cue</a>`;
    document.querySelectorAll(`input[name=q${i}]`).forEach(r=>r.disabled=true);
  });
  $("grade").disabled = true;
  $("score").innerHTML = `<h3>${correct} / ${active.length} correct</h3>` +
    (missed.size ? `Repair these chapters: ${[...missed].sort((a,b)=>a-b).map(n=>`<a href="#ch${n}">${n}</a>`).join(", ")}. Then redo the missed calculations on blank paper.` : "Now explain why the nearest distractor fails without looking.");
  $("score").scrollIntoView({block:"center"});
}
$("start").onclick = ()=>start($("mode").value);
$("guides").onclick = e=>{
  const button = e.target.closest("[data-chapter]");
  if (!button) return;
  $("mode").value = button.dataset.chapter;
  start($("mode").value);
  location.hash = "practice";
};

$("starter-answers").onclick = e=>{
  const value = e.target.closest("button")?.dataset.value;
  if (!value) return;
  const feedback = {"48":"48 million is right after 3 hours. There is still a second 3-hour interval. What is half of 48?",
    "0":"Each interval removes half of what remains, not half of the original sample. Start with 96, halve it once, then halve that result.",
    "24":"Exactly. Two intervals: 96 → 48 → 24 million. You halved the remainder, not the starting amount."};
  $("starter-feedback").textContent = feedback[value];
  $("starter-next").hidden = value!=="24";
};

// Keep chapter and exam links shareable while showing one study task at a time.
const screens = [...document.querySelectorAll("main > section, #guides > section, #guides > article")];
// Keep the same reading order in a wide editorial spread or a single phone column.
for (const screen of screens.filter(s=>s.id!=="home")) {
  const heading = screen.querySelector("h2");
  const title = document.createElement("div"), body = document.createElement("div");
  title.className = "spread-title";
  body.className = "spread-body";
  while (screen.firstChild !== heading) title.append(screen.firstChild);
  title.append(heading);
  while (screen.firstChild) body.append(screen.firstChild);
  screen.append(title,body);
}
function route(moveFocus) {
  const page = screens.find(s=>s.id===location.hash.slice(1)) || $("home");
  screens.forEach(s=>s.hidden=s!==page);
  const tab = ["home","lesson","try","recall"].includes(page.id) ? "home"
    : ["tools","eliminate","sheets","course"].includes(page.id) ? "tools"
    : page.id==="practice" ? "practice" : "cram";
  document.querySelectorAll("nav a").forEach(a=>{
    if (a.hash === "#"+tab) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  });
  document.title = `${page.querySelector("h1,h2").textContent} | PHYS 152 Field Notes`;
  if (moveFocus) {
    const heading = page.querySelector("h1,h2");
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
  window.scrollTo(0,0);
}
document.querySelector(".skip").onclick = e=>{e.preventDefault();$("main").focus();};
window.addEventListener("hashchange",()=>route(true));
route(false);
