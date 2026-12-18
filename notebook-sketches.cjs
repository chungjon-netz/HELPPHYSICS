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
module.exports = function sketch(n) {
  if (!sketches[n]) return "";
  const [caption, lines] = sketches[n];
  return `<figure class="study-sketch"><svg viewBox="0 -2 142 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">${lines}</svg><figcaption>${caption}</figcaption></figure>`;
};
