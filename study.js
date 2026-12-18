const $ = id => document.getElementById(id);
const esc = text => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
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
    const pools = [[17,18],[19,20],[21,23],[24,26],...[27,28,29,30].map(n=>[n,n])];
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
    $(`why${i}`).innerHTML = `<b>${ok?"Correct":pick?"Not quite":"Unanswered"} · ${esc(answer)}</b><p>${esc(why)}</p><a href="chapter-${n}.html">Review Ch. ${n} and its elimination cue</a>`;
    document.querySelectorAll(`input[name=q${i}]`).forEach(r=>r.disabled=true);
  });
  $("grade").disabled = true;
  $("score").innerHTML = `<h3>${correct} / ${active.length} correct</h3>` +
    (missed.size ? `Repair these chapters: ${[...missed].sort((a,b)=>a-b).map(n=>`<a href="chapter-${n}.html">${n}</a>`).join(", ")}. Then redo the missed calculations on blank paper.` : "Now explain why the nearest distractor fails without looking.");
  $("score").scrollIntoView({block:"center"});
}
if ($("start")) {
  $("start").onclick = ()=>start($("mode").value);
  const ch = new URLSearchParams(location.search).get("chapter");
  if (ch && bank.some(([n])=>String(n)===ch)) {
    $("mode").value = ch;
    start(ch);
  }
}
if ($("starter-answers")) $("starter-answers").onclick = e=>{
  const value = e.target.closest("button")?.dataset.value;
  if (!value) return;
  const feedback = {"48":"48 million is right after 3 hours. There is still a second 3-hour interval. What is half of 48?",
    "0":"Each interval removes half of what remains, not half of the original sample. Start with 96, halve it once, then halve that result.",
    "24":"Exactly. Two intervals: 96 → 48 → 24 million. You halved the remainder, not the starting amount."};
  $("starter-feedback").textContent = feedback[value];
  $("starter-next").hidden = value!=="24";
};

if ($("decay-demo")) {
  const dots = Array.from({length:16},()=>document.createElement("i"));
  $("dots").append(...dots);
  $("decay-demo").hidden = false;
  let step = 0;
  $("advance").onclick = ()=>{
    step = (step+1)%4;
    const count = 16/(2**step);
    dots.forEach((dot,i)=>dot.classList.toggle("changed",i%2**step!==0));
    $("clock").textContent = `${step*2} hours · ${count} bright dots · ${count*5} million remain.`;
    $("advance").textContent = step===3?"Replay from 0 hours":"Advance 2 hours →";
  };
}
