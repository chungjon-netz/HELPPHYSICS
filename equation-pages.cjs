const {blocks, themes, esc} = require("./catalog.cjs");
const {chapters} = require("./chapters.js");
const drills = require("./cram.js");
const notes = require("./equations.cjs");
const paths = require("./solve-paths.cjs");
const {sketch,exampleSketch} = require("./notebook-sketches.cjs");

const ordered = [...blocks.slice(1),blocks[0]];
const label = id => id==="final"?"Final · newest material":blocks.find(b=>b[0]===id)[1];
const group = n => blocks.find(b=>n>=b[3] && n<=b[4])[0];
const title = n => chapters.find(ch=>ch[0]===n)[1];
const link = id => `equations-${id}.html`;
const scope = "Coverage follows Young & Adams 11e, Chapters 17–30. These are study aids, not an instructor-issued formula list or a prediction of exact exam questions.";
const warning = "Study copy only. For the exam, make your own handwritten notes; do not bring this printout.";
const constants = "k = 8.99×10⁹ N·m²/C²; ε₀ = 8.85×10⁻¹² F/m; μ₀ ≈ 4π×10⁻⁷ T·m/A; e = 1.602×10⁻¹⁹ C; c = 3.00×10⁸ m/s.";
const modern = "h = 6.626×10⁻³⁴ J·s; ℏ = h/(2π); hc ≈ 1240 eV·nm; mₑc² = 0.511 MeV; mₑ = 9.11×10⁻³¹ kg; 1 u·c² ≈ 931.5 MeV; a₀ = 0.0529 nm.";
const key = "Δ = final minus initial; Σ = add all terms; ⊥ perpendicular; ∥ parallel; subscript 0 usually denotes initial, rest or peak value: read the context.";
// Keep the long substitutions on the atlas pages rather than shrinking the print type.
const desk = {
  17:["Pick a Gaussian surface","Spherical conductor, outside: E = k|Q|/r². Inside the metal: E = 0.\nInfinite line, charge per length λ: E(2πrL) = |λ|L/ε₀ → E = |λ|/(2πε₀r).\nInfinite isolated sheet with surface charge density σ: 2EA = |σ|A/ε₀ → E = |σ|/(2ε₀).\nJust outside a conductor in vacuum: one pillbox face has E = 0 → Eout = |σ|/ε₀."],
  18:["Turn the capacitor into a field-energy formula","Parallel plates in vacuum: C = ε₀A/d and |ΔV| = Ed.\nU = ½C(ΔV)² → U = ½(ε₀A/d)(Ed)² = ½ε₀E²(Ad).\nEnergy per volume u = U/(Ad) = ½ε₀E². A linear dielectric replaces ε₀ by κε₀.\nGiven energy instead: |ΔV| = √(2U/C), Q = √(2CU)."],
  19:["Pick the fixed quantity before comparing power","Fixed voltage: R = V²/P. Fixed current: R = P/I².\nFor a wire, R ≈ R₀[1+α(T−T₀)] near the reference temperature at fixed geometry.\nTransmission at fixed delivered power P: I = P/V → line loss = (P/V)²Rline.\nDouble transmission voltage → quarter the loss. Wet skin can lower resistance, increasing current at the same voltage."],
  20:["Find mass-to-charge ratio / choose a field law","Select speed in crossed fields: v = Eselector/Bselector.\nIn analyzer field Ba, r = mv/(|q|Ba) → m/|q| = rBa/v.\nFor steady currents, Ampère's law: sum of Bparallel × path length around a closed loop = μ₀Ienclosed (vacuum).\nCircular path about long wire: B(2πr) = μ₀I. Symmetry, not just a closed path, lets B come outside the sum."],
  21:["Magnetic storage and eddy currents","Air-core solenoid L ≈ μ₀N²A/length → doubling N quadruples L at fixed geometry.\nMagnetic energy density in vacuum: uB = B²/(2μ₀).\nIdeal LC: ½Qmax²/C = ½LImax² → Imax = Qmax/√(LC).\nEddy currents circulate inside bulk conductors. Slots break their paths and reduce magnetic braking."],
  22:["Rebuild the phasor triangle","Common series current I (rms): VR = IR, VL = IXᴸ, VC = IXᶜ.\nVsource² = VR² + (VL−VC)², not (VR+VL+VC)².\nGiven powers: cos φ = Pavg/(Vrms Irms). Given Z and R: |Xᴸ−Xᶜ| = √(Z²−R²).\nThe square root loses the sign: use leading/lagging information to tell capacitance from inductance."],
  23:["Read a traveling-wave expression","E = E₀ sin(kx−ωt) travels in +x; k = 2π/λ, ω = 2πf (here k is wave number).\nKeeping phase constant gives x/t change = ω/k = v; vacuum c = 1/√(μ₀ε₀).\nPropagation follows E × B. Wavelength in glass λ = λ₀/n, not nλ₀.\nAt a flat boundary: θreflected = θincident; apply Snell to transmitted light only."],
  24:["One curved interface is not a thin lens","For refraction at one spherical boundary: n₁/dₒ + n₂/dᵢ = (n₂−n₁)/R.\nSolve for image distance: dᵢ = n₂ / [(n₂−n₁)/R − n₁/dₒ].\nReal distances positive; R > 0 if center is on the outgoing side. For plane refraction 1/R = 0.\nFor a plane MIRROR instead, dᵢ = −dₒ and m = +1. Virtual images can still be seen by an eye."],
  25:["Choose between linear and angular magnification","Relaxed telescope: |M| = fobj/feye → feye = fobj/|M|.\nCompound microscope: total M = (−dᵢ,obj/dₒ,obj)(25 cm/feye) for a relaxed eye.\nAngular size of a distant object ≈ height/distance in radians. Doubling the distance halves the angle.\nA bigger objective aperture improves light gathering and diffraction-limited resolution even at the same magnification."],
  26:["Separate fringe location from brightness","Path phase difference Δφ = 2πΔr/λ for in-phase sources.\nTwo equally intense coherent waves: I = 4Ione cos²(Δφ/2).\nΔr = λ/2 → Δφ = π → I = 0; Δr = λ → I = 4Ione locally, not twice everywhere.\nHolography records interference with a coherent reference wave; reconstruction reproduces wavefront information, not just a flat brightness map."],
  27:["Invert a Lorentz transformation","From primed to unprimed, change v to −v: Δx = γ(Δx′+vΔt′), Δt = γ(Δt′+vΔx′/c²).\nGiven p and E: p/E = (γmv)/(γmc²) → v = pc²/E.\nWith total energy in MeV and pc in MeV, v/c = (pc)/E. Don't put kinetic energy in this denominator."],
  28:["Turn spectral data into a level difference","For emission in one-electron ions: 1/λ = R∞Z²(1/nf²−1/ni²), ni > nf, ignoring reduced-mass correction.\nEquivalently λ[nm] ≈ 1240 / ΔE[eV]; no need to memorize R∞ if energies are given.\nThreshold from work function φ: λ₀[nm] ≈ 1240/φ[eV]. Longer wavelengths do NOT eject an electron.\nFor a low-speed electron microscope beam, doubling accelerating voltage shrinks λ by √2, not by 2."],
  29:["Match the clue to the model","Atom: an orbital's probability density is |ψ|²; an electron is not moving on a known classical orbit.\nDiatomic molecule: two masses act with reduced mass μ = m₁m₂/(m₁+m₂); moment of inertia I = μr² for separation r.\nCrystal: periodic lattice, bands and gaps. Gap estimate Eg[eV] ≈ 1240/λcut[nm].\nDiode conducting direction: forward bias reduces depletion width. Don't confuse p-type (mobile holes) with a positively charged bulk crystal."],
  30:["Separate activity, dose and released energy","Initial count N₀ = (sample mass / molar mass) × NA for a pure isotope. Activity A₀ = (ln 2/T½)N₀.\nAverage lifetime = 1/λ = T½/ln 2, not T½. Energy absorbed in tissue = dose in Gy × mass in kg.\nIf a reaction has Q < 0, at least |Q| energy must be supplied; momentum conservation can increase the lab threshold.\nParticles: baryons contain three quarks, mesons a quark and antiquark; electrons and neutrinos are leptons, not tiny nuclei."]
};
// Print cues supply conditions that the compact equation line alone cannot show.
const cue = {
  17:"Point sources: add field arrows. Flux angle is from the normal. Net flux zero does not imply E = 0.",
  18:"Add potentials with signs. Capacitor disconnected: Q fixed; connected: V fixed. A larger gap lowers C.",
  19:"Same nodes → same V. Series → same I. At τ: 63% charged or 37% left. Negative loop current reverses your arrow.",
  20:"Right-hand rule for +q; reverse for electrons. B bends a track without increasing speed. Torque angle is from loop normal.",
  21:"Oppose the flux CHANGE. Count turns once. Rod formula assumes perpendicular B, L and v; ideal transformer needs changing flux.",
  22:"Series RLC only. At resonance Xᴸ = Xᶜ so Z = R. Capacitor current leads voltage. Use rms consistently.",
  23:"Point-source I ∝ 1/r². First ideal polarizer halves unpolarized I; later ones use successive angle differences.",
  24:"Converging: f > 0. Virtual: dᵢ < 0. Inverted: m < 0. Measure θ from normal; TIR needs high n → low n.",
  25:"f in meters. Myopia: diverge; hyperopia: converge. Angular M is not height ratio.",
  26:"a: width; d: spacing. Single-slit center is bright. Reflected film, one phase flip: bright at 2nt = (m+½)λ₀; else swap.",
  27:"Proper time: one clock. Proper length: rest frame. K excludes rest energy.",
  28:"Below threshold → no emission, not negative K. Brighter ≠ more energy per photon. In bound atoms use level DIFFERENCES.",
  29:"One orbital holds two opposite spins. 2n² counts a whole shell. Donors → electrons; acceptors → holes; bulk can be neutral.",
  30:"Subtract background first. Nuclide A counts nucleons, not activity. Use consistent atomic/nuclear masses; divide BE by A to compare nuclei."
};
function chapter(n) {
  const [route,prompt,...steps] = paths[n];
  const {rows,bridge,check} = notes[n], [question,lines,cut] = drills[n];
  return `<div class="eq-chapter" id="eq${n}"><p class="tag">Chapter ${n}</p><h3>${title(n)}</h3>
  <div class="worked" id="path${n}"><h4>Which equation comes next?</h4><p>${esc(route)}</p><p>${esc(prompt)}</p><ol>${steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol></div>
  ${rows.map(([name,line,help])=>`<div class="eq-row"><h4>${esc(name)}</h4><p class="eq-line">${esc(line)}</p><p>${esc(help)}</p></div>`).join("")}
  <details><summary>More rearrangements: ${esc(desk[n][0])}</summary><pre>${esc(desk[n][1])}</pre></details>
  <div class="worked"><p class="tag">Derive it · no calculus</p><h4>${esc(bridge[0])}</h4><pre>${esc(bridge[1])}</pre></div>
  <details><summary>Try it: ${esc(question)}</summary><pre>${esc(lines)}</pre><p><b>Eliminate:</b> ${esc(cut)}</p></details>
  <details><summary>Quick check: ${esc(check[0])}</summary><p>${esc(check[1])}</p></details>
  <p><a href="chapter-${n}.html">Chapter ${n}: explanations and sources</a> · <a href="practice.html?chapter=${n}">Practice chapter ${n}</a> · <a href="#main">Back to top</a></p></div>`;
}
const applications = {
  17:"Double r from a point charge: field falls to ¼; potential falls to ½.",
  18:"Double plate gap: isolated U doubles; battery connected U halves.",
  19:"6 Ω and 3 Ω across 12 V: 2 A + 4 A = 6 A. Equivalent: 2 Ω.",
  20:"Velocity selector: E down, B into page. Straight path when qE = qvB. At 600 V/m and 0.20 T, v = 3000 m/s.",
  21:"50 turns, flux per turn drops 2 mWb in 0.10 s: |ε| = 1 V.",
  22:"R = 3 Ω, net reactance = 4 Ω: Z = 5 Ω, not 7 Ω.",
  23:"Unpolarized → first polarizer → second at 60°: I₀/2 × ¼ = I₀/8.",
  24:"f = +10 cm, object at 30 cm: image at +15 cm; m = −½ (real, inverted).",
  25:"Far point 0.50 m, distant object: glasses near eye need f = −0.50 m, P = −2 D.",
  26:"Five bright centers span 12 mm: four gaps, so Δy = 3 mm.",
  27:"At 0.8c, γ = 5/3. Six ship minutes between ticks → ten Earth minutes.",
  28:"400 nm gives 3.10 eV. With φ = 2.20 eV, Kmax = 0.90 eV; |Vs| = 0.90 V.",
  29:"3p: three orbitals × two spins = six electrons. Not the whole n = 3 shell.",
  30:"420 → 120 counts/min; background 20: 100/400 = ¼, so two half-lives."
};
function cribColumn(ns) {
  const quick = ns[0]===17 ? ["Useful inverses",
    "Inverse square: r = √(k|qQ|/F). Series C or parallel R (two elements): product / sum.",
    "Capacitor: |V| = √(2U/C). RC discharge: t = RC ln(V₀/V).",
    "Parallel plates: U/(Ad) = ½εE². Vacuum magnetic field: uB = B²/(2μ₀).",
    "Circuit loop: choose a direction, write signed rises/drops, then check junction current."]
    : ns[0]===28 ? ["Useful inverses",
      "Given kinetic energy: γ = 1 + K/(mc²), v/c = √(1−1/γ²).",
      "Photon: λ[nm] ≈ 1240/E[eV]. Decay: t = T½ ln(N₀/N)/ln 2.",
      "Hydrogen ionization: jump from Eₙ to zero. Binding per nucleon: BE/A."] : [];
  const formula = v => v.split("; ").map((part,i,parts)=>`<span${part.length<=24?' class="math-piece"':""}>${esc(part)}${i+1<parts.length?";":""}</span>`).join(" ");
  return `<div>${ns.map(n=>`<div class="crib-topic"><h4><span class="chapter-chip">${n}</span> ${title(n)}</h4>${notes[n].rows.map(([k,v])=>`<p><b>${esc(k)}:</b> ${formula(v)}</p>`).join("")}${exampleSketch(n,esc(applications[n]))}${sketch(n)}<p class="crib-cue">${esc(cue[n])}</p></div>`).join("")}${quick.length?`<div class="crib-topic crib-inverses"><h4>${quick[0]}</h4>${quick.slice(1).map(s=>`<p>${s}</p>`).join("")}</div>`:""}</div>`;
}
function cribSide(num,cols,heading,reference,notebook=false) {
  const routes = `<div class="practice-strip solve-strip"><h4>Equation paths · use the result of each step in the next</h4><div class="crib-cols">${cols.map(ns=>`<div>${ns.map(n=>`<p><a href="${link(group(n))}#path${n}">${n}.</a> ${esc(paths[n][0])}</p>`).join("")}</div>`).join("")}</div></div>`;
  const practice = num===1 ? [
    ["Camera flash","A 120 µF capacitor is charged to 300 V. How much energy is stored?","U = ½CV² = ½(120 × 10⁻⁶)(300)² = 5.4 J."],
    ["Power line","A line carries 10 A through 2 Ω. Double the transmission voltage at fixed delivered power. New line loss?","I halves to 5 A. Loss = I²R = 50 W, down from 200 W."]
  ] : [
    ["Glasses","A +2.5 D reading lens is illuminated by parallel rays. How far behind it is the focus?","f = 1/P = 0.40 m. Positive power means a real focus."],
    ["PET tracer","A tracer has a 110 min half-life. A dose starts at 80 MBq. Activity after 330 min?","Three half-lives: 80 × (½)³ = 10 MBq, ignoring biological clearance."]
  ];
  const mast = notebook ? `<div class="sheet-heading"><h3>${heading}</h3><span>PHYS 152 · ${num}/2</span></div>` : `<div class="crib-mast"><div><p class="tag">Field Notes / PHYS 152</p><h3>${heading}</h3></div>
  <div class="crib-folio"><div class="folio-mark" aria-hidden="true"><i></i><i></i><i></i></div><span>Sheet 0${num} / 02</span></div></div>`;
  return `<div class="crib-side">${mast}
  ${notebook?"":`<p class="crib-warning">${warning}</p>`}<div class="crib-cols">${cols.map(cribColumn).join("")}</div>
  <div class="crib-reference"><b>At hand:</b> ${reference}</div>${notebook?`<div class="practice-strip"><h4>Try it · cover the answer line</h4><div class="crib-cols">${practice.map(([label,q,a])=>`<div><p><b>${esc(label)}:</b> ${esc(q)}</p><p><b>Check:</b> ${esc(a)}</p></div>`).join("")}</div></div>${routes}`:""}</div>`;
}
function addEquationPages(pages) {
  const menu = ordered.map(([id,,,lo,hi])=>`<a class="row" href="${link(id)}"><small>${label(id)}</small><strong>${themes[blocks.findIndex(b=>b[0]===id)]}</strong><span>Chapters ${lo}–${hi} →</span></a>`).join("");
  pages.set("equations",`<section id="equations"><p class="tag">Reference desk</p><h2>Equation atlas.</h2><p>Choose your exam. Each guide pairs a recognition cue with the equation, common rearrangements, a short derivation, a worked calculation and an exam trap.</p>
    ${menu}<p><a class="cta" href="crib.html">Open the two-page cumulative sheet →</a></p><p>${scope}</p></section>`);
  for (const [id,,,lo,hi] of ordered) {
    const ns = chapters.map(ch=>ch[0]).filter(n=>n>=lo&&n<=hi);
    pages.set(`equations-${id}`,`<section id="equations-${id}"><a class="back" href="equations.html">← All equation guides</a><p class="tag">Equation atlas · Ch. ${lo}–${hi}</p><h2>${label(id)}</h2>
${id==="final"?`<p><b>The final is cumulative.</b> Start here for the newest material, then revisit ${ordered.slice(0,4).map(b=>`<a href="${link(b[0])}">${b[1]}</a>`).join(", ")}.</p>`:""}
      <p>Jump to ${ns.map(n=>`<a href="#eq${n}">${n} · ${title(n)}</a>`).join(" / ")}.</p>
      <details><summary>Symbols, constants and calculator setup</summary><p>${key}</p><p>${constants} ${modern}</p><p>milli = 10⁻³, micro = 10⁻⁶, nano = 10⁻⁹. Square the whole conversion for area. DEG for stated angles in degrees; RAD for small-angle y/L. Keep guard digits until the final line.</p></details>
      ${ns.map(chapter).join("")}<p>${scope}</p><p><a class="cta" href="crib.html">Two-page cumulative sheet →</a></p></section>`);
  }
  for (const notebook of [false,true]) {
    const id = notebook?"notebook":"crib";
    pages.set(id,`<section id="crib"${notebook?' class="notebook"':''}><a class="back" href="equations.html">← Equation atlas</a><p class="tag">Study reference · US Letter</p><h2>${notebook?"The pencil notebook.":"Two-page crib sheet."}</h2>
    <div class="crib-tools"><a class="cta" href="${notebook?"phys152-notebook":"phys152-crib"}.pdf">${notebook?"Notebook PDF · includes equation paths":"Typeset crib sheet PDF"} →</a> <a href="${notebook?"crib.html":"phys152-notebook.pdf"}">${notebook?"Prefer the typeset edition?":"Notebook PDF · includes equation paths"} →</a>${notebook?"":'<p><a href="notebook.html">Read the handwritten notebook online</a></p>'}<p>Page 1: MT1–MT3. Page 2: MT4 and final emphasis. Use the atlas for full derivations; this sheet condenses the formulas and decision cues. ${warning}</p>
    ${notebook?'<p><a href="margin-pencil.ttf" download>Download the Margin Pencil typing font</a> · <a href="https://commons.wikimedia.org/wiki/File:Wikipe-tan_manga_page1.jpg">Panel reference 1</a> · <a href="https://commons.wikimedia.org/wiki/File:Wikipe-tan_manga_page2.jpg">Panel reference 2</a> (Kasuga, CC BY-SA 3.0).</p>':""}</div>
    ${cribSide(1,[[17,18,19],[20,21,22,23]],"Fields, circuits & waves",constants+"  1 V = 1 J/C; 1 T = 1 N/(A·m); 1 Wb = 1 V·s. Prefixes: m = 10⁻³, μ = 10⁻⁶, n = 10⁻⁹. Convert areas twice: 1 cm² = 10⁻⁴ m².",notebook)}
    ${cribSide(2,[[24,25,26,27],[28,29,30]],"Optics, relativity & modern physics",modern+"  1 eV = 1.602×10⁻¹⁹ J. Small-angle θ ≈ y/L is in radians. Stop and ask: per photon or total beam? Rest, kinetic or total energy?",notebook)}</section>`);
  }
}
module.exports = {addEquationPages,group};
