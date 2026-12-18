// Drawings use explicit arrowheads so thin strokes also survive PDF export.
const sketches = {
  17: ["Equal positive charges: the two fields cancel at the midpoint.",
    `<circle cx="22" cy="16" r="10"/><circle cx="121" cy="16" r="10"/>
     <path d="M17 16h10m-5-5v10m94-5h10m-5-5v10M71 16h24l-5-4m5 4-5 4M71 16H47l5-4m-5 4 5 4"/><circle cx="71" cy="16" r="1.6" fill="currentColor"/>`],
  21: ["Into-page field growing: induced current runs counterclockwise.",
    `<ellipse cx="73" cy="16" rx="29" ry="13"/><path d="m73 3-7 0 5-4m-5 4 5 3"/>
     <path d="m56 12 7 7m0-7-7 7m14-7 7 7m0-7-7 7m14-7 7 7m0-7-7 7"/>`],
  24: ["Parallel rays meet at the far focus of a converging lens.",
    `<path d="M8 16h126" stroke-dasharray="3 4"/><path d="M65 1q-9 15 0 30 9-15 0-30ZM8 7h57l65 15M8 25h57l65-15M32 4l5 3-5 3m0 12 5 3-5 3"/>
     <circle cx="104" cy="16" r="1.8" fill="currentColor"/>`],
  30: ["Equal time steps of one half-life: 8 → 4 → 2 remain.",
    `<g fill="currentColor">${[[10,4],[61,2],[106,1]].map(([x,count])=>Array.from({length:count},(_,i)=>[10,22].map(y=>`<circle cx="${x+i*8}" cy="${y}" r="2.2"/>`).join("")).join("")).join("")}</g>
     <path d="M40 16h13l-4-3m4 3-4 3m30-3h17l-4-3m4 3-4 3"/>`]
};
// These sketches illustrate an existing worked example; that example doubles as its caption.
const exampleSketches = {
  18:["Two pairs of capacitor plates: the second gap is twice as wide.",
    `<path d="M12 5v21m14-21v21m49-21v21m28-21v21M1 15h11m14 0h12m24 0h13m28 0h15"/>
    <text x="15" y="38">d</text><text x="80" y="38">2d</text>`],
  19:["A six-ohm branch and a three-ohm branch join the same two nodes.",
    `<path d="M4 16h14V5h17m33 0h25v23H68m-33 0H18V16m75 0h14"/><path d="M35-3h33v16H35zM35 20h33v16H35z"/>
    <text x="51" y="10" text-anchor="middle">6 Ω</text><text x="51" y="33" text-anchor="middle">3 Ω</text>`],
  22:["Impedance triangle: resistance 3 along the base, net reactance 4 up, impedance 5 along the hypotenuse.",
    `<path d="M42 24h18V0zM56 24v-4h4"/><text x="46" y="40">3</text><text x="65" y="17">4</text><text x="36" y="12">5</text>`],
  20:["Positive charge moving right: electric force points down; magnetic force points up.",
    `<circle cx="43" cy="17" r="6"/><path d="M40 17h6m-3-3v6m7-3h32l-5-4m5 4-5 4M43 10V-2l-4 5m4-5 4 5M43 24v14l-4-5m4 5 4-5"/>
     <text x="86" y="21">v</text><text x="51" y="8">qvB</text><text x="51" y="39">qE</text>`],
  23:["The first polarizer axis is vertical; the second axis is rotated sixty degrees.",
    `<rect x="10" y="0" width="31" height="34" rx="3"/><rect x="91" y="0" width="31" height="34" rx="3"/>
     <path d="M25 3v28M47 17h36l-5-4m5 4-5 4M94 24l25-14"/>`],
  25:["Parallel incoming rays spread after a diverging lens; dashed backward extensions meet at the far point.",
    `<path d="M2 10h66l66-10M2 24h66l66 10M63 0q7 17 0 34h12q-7-17 0-34Z"/>
     <path stroke-dasharray="3 3" d="M68 10 22 17l46 7"/><circle cx="22" cy="17" r="2" fill="currentColor"/>`],
  26:["Five fringe centers separated by four equal spaces.",
    `<path d="M13-3v15m24-15v15m24-15v15m24-15v15m24-15v15M13 16v5h96v-5"/><text x="61" y="38" text-anchor="middle">12 mm</text>`],
  28:["Photon energy is split into work function and kinetic energy.",
    `<path d="M5 3h125v22H5zM94 3v22"/><text x="13" y="18">φ = 2.20</text><text x="98" y="18">0.90</text>`],
  27:["A light clock: to the rider the pulse travels vertically; viewed from Earth it travels diagonally between moving mirrors.",
    `<path d="M12 2h26M12 32h26M25 30V5l-3 4m3-4 3 4M69 32h24M98 2h24M81 30l28-26-7 2m7-2-2 7"/>
     <path stroke-dasharray="3 3" d="M81 2v27M82 2h15"/>`],
  29:["Three p orbitals, each holding one spin-up and one spin-down electron.",
    `<path d="M12 2h30v27H12zM53 2h30v27H53zM94 2h30v27H94z"/>
    ${[20,61,102].map(x=>`<path d="M${x} 24V7l-3 4m3-4 3 4m6-4v17l-3-4m3 4 3-4"/>`).join("")}`]
};
function exampleSketch(n,text) {
  const item = exampleSketches[n];
  if (!item) return `<p class="application"><b>Apply:</b> ${text}</p>`;
  return `<figure class="study-sketch application"><svg viewBox="0 -5 142 46" role="img" aria-label="${item[0]}" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">${item[1]}</svg><figcaption><b>Apply:</b> ${text}</figcaption></figure>`;
}
function sketch(n) {
  if (!sketches[n]) return "";
  const [caption, lines] = sketches[n];
  return `<figure class="study-sketch"><svg viewBox="0 -2 142 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">${lines}</svg><figcaption>${caption}</figcaption></figure>`;
}
module.exports = {sketch,exampleSketch};
