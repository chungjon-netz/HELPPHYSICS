// Rows: recognition cue, compact equation line, assumptions / rearrangements.
// Each chapter ends with an algebra bridge and a quick independent check.
module.exports = {
17: {
  rows: [
    ["Count charge","q = ±Ne; N = |q|/e","N is an integer number of elementary charges. Gaining electrons makes an object negative. In an isolated system, total charge stays fixed."],
    ["Force vs. field","F = k|qQ|/r²; E = k|Q|/r²; F⃗ = qE⃗","Point charges; r is center-to-center. r = √(k|qQ|/F). A source creates E; the test charge feels F. A negative test charge reverses the force arrow."],
    ["Several sources","Eₓ = ΣEᵢₓ; Eᵧ = ΣEᵢᵧ; E = √(Eₓ² + Eᵧ²)","Draw each arrow first. For θ measured from +x, components are E cos θ and E sin θ. Use the signs/quadrant for direction, not just tan⁻¹(Eᵧ/Eₓ)."],
    ["Flux vs. field","Φ = EA cos θ; ΣΦclosed = Qinside/ε₀","θ is measured from the surface normal. For a spherical Gaussian surface with spherical symmetry, E(4πr²) = Qinside/ε₀. Without symmetry, net flux does not tell you local E."],
    ["Uniform field motion","a⃗ = qE⃗/m; Δx = v₀ₓt + ½aₓt²","Use constant-acceleration kinematics component by component. Inside the material of a conductor at electrostatic equilibrium E = 0; just outside, the field is normal to its surface."]
  ],
  bridge:["Why does inverse square appear?","Enclose a point charge Q in a sphere of radius r.\nSymmetry: the field is radial and its magnitude is constant on that sphere.\nGauss: E(4πr²) = |Q|/ε₀.\nDivide by 4πr²: E = |Q|/(4πε₀r²) = k|Q|/r²."],
  check:["Move twice as far from one point charge. Do both field and potential fall to one quarter?","No. E scales as 1/r², so E becomes one quarter. V scales as 1/r, so V becomes one half (with zero at infinity)."]
},
18: {
  rows:[
    ["Potential or potential energy?","V = ΣkQᵢ/rᵢ; U = qV; ΔK = −qΔV","V is energy per unit charge (J/C); include source signs, not arrows. If only the electric force does work, ΔK = −ΔU. For one pair U = kQq/r; for multiple pairs count each pair once."],
    ["Uniform field","ΔV = −Ed cos θ; |E| = |ΔV|/d along field","θ is between E and the displacement. A perpendicular move stays on an equipotential. One electron gaining 1 eV gains 1.60 × 10⁻¹⁹ J."],
    ["Capacitance","C = Q/|ΔV| = κε₀A/d; Q = C|ΔV|","Use charge magnitude on one plate. Parallel plates, uniform dielectric, negligible fringing. Plate area is in m², not cm². d = κε₀A/C."],
    ["Combine capacitors","Parallel: Cₑq = ΣC; series: 1/Cₑq = Σ(1/C)","Parallel shares voltage, so charges add. Simple initially uncharged series string shares charge magnitude, so voltages add. Two in series: C₁C₂/(C₁+C₂)."],
    ["Stored energy","U = ½Q|ΔV| = ½C(ΔV)² = Q²/(2C)","Use the form with the fixed quantity. Insert dielectric: C rises; fixed Q lowers U, fixed V raises U. A connected battery can exchange energy."]
  ],
  bridge:["Why does pulling plates apart sometimes increase energy?","Disconnect battery → Q is fixed.\nd′ = 2d → C′ = κε₀A/(2d) = C/2.\nU′/U = [Q²/(2C′)]/[Q²/(2C)] = C/C′ = 2.\nIf instead connected: V fixed → U′/U = C′/C = ½."],
  check:["Can E vanish while V is nonzero?","Yes. At the midpoint of two equal positive charges the vectors cancel, but their two positive potentials add."]
},
19: {
  rows:[
    ["Current and wire resistance","I = Δq/Δt = n|q|Avd; R = ρL/A; V = IR","Drift speed vd is not signal speed. For a round wire A = πr². At fixed length/material, double the diameter → quarter the resistance. Ohm's law with constant R assumes an ohmic element."],
    ["Power and heat","P = IV = I²R = V²/R; energy = PΔt","Last two are resistor formulas. At fixed I, larger R dissipates more; at fixed V, smaller R dissipates more. For steady power, 1 kWh = 3.60 × 10⁶ J."],
    ["Series vs. parallel","Series: Rₑq = ΣR; parallel: 1/Rₑq = Σ(1/R)","Two parallel: R₁R₂/(R₁+R₂). In series voltage divides in proportion to R. In parallel current divides inversely with R. A junction between elements breaks a simple series chain if another conducting branch leaves it."],
    ["Real source and loops","Vterminal = ε − Ir (discharge); ΣIin = ΣIout; ΣΔVloop = 0","r is internal resistance. Across a resistor with assumed current, write −IR; across an ideal battery from − to +, write +ε. Negative solved current means reverse the guessed arrow. Voltmeter parallel/high R; ammeter series/low R."],
    ["RC timing","τ = RC; discharge V/V₀ = e^(−t/τ); charge V/ε = 1−e^(−t/τ)","Initially uncharged for charging formula. t = −RC ln(V/V₀) for discharge; t = −RC ln(1−V/ε) for charging. At one τ: 37% remains or 63% accumulated, not half."]
  ],
  bridge:["Recover an unknown branch instead of guessing the topology","A 12 V source supplies 3 A to 6 Ω in parallel with unknown R.\nRₑq = 12/3 = 4 Ω. Parallel requires Rₑq < 6 Ω: plausible.\n1/R = 1/4 − 1/6 = 1/12 Ω⁻¹ → R = 12 Ω.\nCheck branches: 12/6 + 12/12 = 3 A."],
  check:["An identical lamp is added in parallel across an ideal battery. Does the original lamp dim?","No. Its voltage and resistance are unchanged. Battery current rises. With substantial internal resistance the terminal voltage could fall."]
},
20: {
  rows:[
    ["Magnetic force","F = |q|vB sin θ; Fwire = ILB sin θ","Only the perpendicular component matters. Right-hand rule for v × B, reverse for negative q. For a wire use conventional current. F is perpendicular to velocity; a static magnetic field alone cannot change kinetic energy."],
    ["Circular arc or velocity selector","r = mv⊥/(|q|B); T = 2πm/(|q|B); v = E/B (selector)","Nonrelativistic. Parallel velocity gives helix pitch v∥T. In a selector the electric and magnetic forces must be opposed, with v perpendicular to B."],
    ["Field from currents","Bwire = μ₀I/(2πr); Bcenter = μ₀NI/(2R); Bsol ≈ μ₀(N/L)I","Long straight wire, center of N circular loops of radius R, or interior of long air-core solenoid, respectively. Curl fingers around current for field. Don't confuse distance from wire with wire radius."],
    ["Currents and torque","F/L = μ₀I₁I₂/(2πd); τ = NIAB sin θ; μ = NIA","Long parallel wires separated by d: like-directed currents attract. Loop torque uses the angle between its normal and B, not its plane. U = −μB cos θ; aligned dipole has minimum energy."]
  ],
  bridge:["Measure a particle's momentum from its track","For transverse motion, magnetic force supplies centripetal force.\n|q|vB = mv²/r → cancel v → mv = |q|Br.\nAt fixed charge and B, twice the radius means twice the momentum.\nIf it started at rest after voltage gain |ΔV|: ½mv² = |qΔV| → r = √(2m|qΔV|)/(|q|B)."],
  check:["A charge travels along B. Is its magnetic force maximal because it is following a field line?","No. sin 0 = 0. Field lines show B, not the trajectory a moving charge must follow."]
},
21: {
  rows:[
    ["Flux change","Φ = BA cos θ; εavg = −NΔΦ/Δt","Uniform field through a flat turn. Flux can change through B, area, or orientation. Find final flux minus initial flux before multiplying by turns. A flux per turn is not the flux linkage NΦ."],
    ["Sliding rod / generator","|ε| = BLv; εpeak = NBAω; I = ε/R","BLv requires mutually perpendicular rod, v and B. Rotating coil at constant angular speed: Φ = BA cos(ωt), so voltage is largest when flux crosses zero, not when flux is largest."],
    ["Inductor and RL timing","εL,avg = −LΔI/Δt; U = ½LI²; τ = L/R","L in henries. Current cannot jump in an ideal inductor driven by finite voltage. RL growth from zero: I = (ε/R)(1−e^(−tR/L)); decay I = I₀e^(−tR/L)."],
    ["Coupled coils","|ε₂,avg| = M|ΔI₁|/Δt; Vs/Vp = Ns/Np; Is/Ip = Np/Ns","M is mutual inductance. Transformer ratios assume ideal coupling, AC and negligible losses. Steady DC gives no sustained secondary voltage."]
  ],
  bridge:["Where does the energy in a sliding-rod circuit come from?","Rod moves at constant v on rails through B; total R.\nε = BLv → I = BLv/R.\nMagnetic drag F = ILB → external power Fv = ILBv = Iε = I²R.\nMechanical work becomes heat. Lenz's law gives drag, not a free acceleration."],
  check:["Into-page flux is decreasing. Which direction must the induced current run?","It tries to restore into-page flux. Viewed facing the page, clockwise current generates an into-page field. Oppose the change, not automatically the original field."]
},
22: {
  rows:[
    ["Sinusoidal source","f = 1/T; ω = 2πf; Vrms = Vpeak/√2; Irms = Ipeak/√2","Peak-to-peak is twice peak; convert to peak first. An AC outlet rating normally gives rms. Don't divide an already-rms quantity by √2."],
    ["Reactance and phase","Xᴸ = ωL; Xᶜ = 1/(ωC); Z = √[R²+(Xᴸ−Xᶜ)²]","Series RLC only. Voltage leads current for L, lags for C. f = Xᴸ/(2πL) or 1/(2πCXᶜ). Reactances and impedance are in ohms."],
    ["Power and phase","Irms = Vrms/Z; tan φ = (Xᴸ−Xᶜ)/R; Pavg = Vrms Irms cos φ = I²rms R","cos φ = R/Z in series. An ideal L or C alone stores and returns energy; average power over a cycle is zero."],
    ["Resonance / oscillations","f₀ = 1/[2π√(LC)]; C = 1/[(2πf₀)²L]","At series resonance Z = R and source current is largest at fixed source voltage. In an ideal isolated LC circuit, ½CVmax² = ½LImax²; electrical and magnetic energy peak at different times."]
  ],
  bridge:["Derive the tuning frequency","At resonance the two reactances cancel: ωL = 1/(ωC).\nMultiply both sides by ωC: ω²LC = 1.\nTake the positive root: ω = 1/√LC.\nf = ω/(2π). Quadrupling C halves f, not quarters it."],
  check:["Series R = 3 Ω, Xᴸ = 9 Ω and Xᶜ = 5 Ω. Is Z = 17 Ω?","No. Net reactance is 4 Ω, in quadrature with R. Z = √(3²+4²) = 5 Ω."]
},
23: {
  rows:[
    ["Travel and spectrum","c = λ₀f; v = c/n = λf; λmedium = λ₀/n","Frequency stays fixed at a stationary boundary. Radio → microwave → infrared → visible → ultraviolet → X-ray → gamma: frequency increases; vacuum wavelength decreases."],
    ["Field amplitudes and intensity","E₀/B₀ = c; Iavg = ½cε₀E₀²; Ipoint = P/(4πr²)","First two: sinusoidal plane wave in vacuum, peak fields. B₀ = E₀/c. Field amplitude scales as √I; for an isotropic source without losses, doubling r halves amplitude but quarters intensity."],
    ["Pressure and polarization","pabs = I/c; preflect = 2I/c; Iout = Iin cos² θ","Pressure for normal incidence and complete absorption/reflection. Force = pressure × area. Unpolarized input loses half at the FIRST ideal polarizer; for subsequent ones use angle between successive axes."],
    ["Light at an interface","n₁ sin θ₁ = n₂ sin θ₂; sin θcrit = n₂/n₁; tan θB = n₂/n₁","All angles from normal. Critical angle exists only for high-to-low n. Brewster incidence produces fully linearly polarized reflected light for ordinary transparent dielectrics. Dispersion: different wavelengths encounter different n. Huygens: wavefronts advance as envelopes of secondary wavelets."]
  ],
  bridge:["Why can an extra polarizer transmit more?","Two crossed polarizers alone: after the first, cos²90° = 0.\nStart with unpolarized I₀. Insert a 45° axis BETWEEN them.\nFirst: I₁ = I₀/2. Middle: I₂ = I₁ cos²45° = I₀/4.\nLast: I₃ = I₂ cos²45° = I₀/8. The middle polarizer changes the transmitted polarization."],
  check:["Light enters glass and its wavelength shrinks. Do individual photons now carry more energy?","No. At a stationary boundary f is unchanged and photon energy is hf. The shorter wavelength goes with lower wave speed."]
},
24: {
  rows:[
    ["Ray at a boundary","θreflected = θincident; n₁ sin θ₁ = n₂ sin θ₂","Angles from normal. θ₂ = sin⁻¹[(n₁/n₂)sin θ₁]. Entering higher n bends toward normal. Near normal incidence, apparent depth from air ≈ real depth/n for a flat water/glass interface."],
    ["Total internal reflection","sin θcrit = n₂/n₁, only n₁ > n₂","At θcrit transmitted ray grazes surface; above it, total internal reflection. An inverse-sine argument greater than one is a physical clue, not a rounding error."],
    ["Mirrors and thin lenses","1/f = 1/dₒ + 1/dᵢ; dᵢ = fdₒ/(dₒ−f); m = hᵢ/hₒ = −dᵢ/dₒ","Real-is-positive: real object/image positive, converging f positive. Virtual image dᵢ < 0; inverted m < 0. f = dₒdᵢ/(dₒ+dᵢ); dₒ = fdᵢ/(dᵢ−f). For spherical mirrors f = R/2 with signed radius."],
    ["Lens shape / two stages","1/f = (n−1)(1/R₁−1/R₂); mtotal = m₁m₂","Thin lens in air; radii positive if center of curvature is to the right for light traveling right. For two lenses separated by s, object distance for lens 2 is s−dᵢ₁. A virtual object can have negative dₒ₂."]
  ],
  bridge:["How can a positive lens give a virtual image?","Real object at dₒ = f/2 in front of a converging lens.\n1/dᵢ = 1/f − 2/f = −1/f → dᵢ = −f.\nm = −(−f)/(f/2) = +2 → upright, twice as tall.\nOnly backward extensions meet. No screen behind the lens can catch this image."],
  check:["An object is exactly one focal length from an ideal converging lens. Where do emerging rays meet?","They are parallel in the paraxial model: 1/dᵢ = 0 corresponds to an image at infinity, not an image at zero distance."]
},
25: {
  rows:[
    ["Eye / camera focus","P = 1/f (use m); thin lenses touching: Pnet = P₁+P₂","Power in diopters. The sum applies to thin lenses touching each other. For a fixed retina distance, a nearer object needs larger positive eye power (accommodation). For glasses near the eye use a virtual image at the user's far or near point."],
    ["Camera aperture","f-number = f/D; exposure ∝ time/(f-number)²","At fixed scene brightness, doubling aperture diameter quadruples collected power. A smaller f-number is a larger opening. Halving exposure time halves collected energy."],
    ["Magnifier","M∞ ≈ Dnear/f; Mnear ≈ 1+Dnear/f","Reference near point typically 25 cm; use same length units for f. First formula for relaxed eye/final image at infinity; second for near-point image, lens close to eye."],
    ["Microscope / telescope","Mmic ≈ mobj Meyepiece; Mtel = −fobj/feye","Microscope: get objective's lateral m from distances, then use eyepiece angular magnification. Keplerian telescope focused at infinity: separation ≈ fobj + feye; minus means inverted."]
  ],
  bridge:["Read a glasses prescription from a far point","Nearsighted eye can focus no farther than 0.80 m. Bring infinity to its far point.\nObject: 1/dₒ = 0. Desired image: dᵢ = −0.80 m (virtual).\n1/f = 0 + 1/(−0.80 m) → P = −1.25 D.\nUse meters for diopters; −0.80 m was f, NOT power."],
  check:["Which lens corrects difficulty seeing near objects when the near point is too far away?","A converging lens helps the eye by creating a virtual image of the close object farther away, where the eye can focus."]
},
26: {
  rows:[
    ["Two slits / grating","Bright: d sin θ = mλ; two-slit dark: d sin θ = (m+½)λ","Coherent in-phase sources, m integer. Grating spacing d = 1/(lines per meter). Largest possible order satisfies |mλ/d| ≤ 1. Screen y = L tan θ; near center Δy ≈ λL/d."],
    ["One slit / resolution","Single-slit dark: a sin θ = mλ (m ≠ 0); θmin ≈ 1.22λ/D","Central single-slit maximum width ≈ 2λL/a at small angles. Circular aperture diameter D; Rayleigh angle is in radians. Minimum separation at range L ≈ Lθmin."],
    ["Thin-film reflection","Optical path difference ≈ 2nt (normal incidence)","A lower-to-higher-index reflection flips phase by π. With ONE relative flip, reflected bright: 2nt = (m+½)λ₀; dark: 2nt = mλ₀. With zero or two flips, swap conditions. Use vacuum wavelength with 2nt."],
    ["Interferometer / crystals","Mirror shift: N fringes = 2Δx/λ; Bragg: 2d sin θ = mλ","Out-and-back path gives factor two. For Bragg reflection θ is measured from crystal planes, not the normal. Don't import a single-slit condition just because d appears."]
  ],
  bridge:["Find slit spacing from a screen measurement","Near center, sin θ ≈ tan θ ≈ y/L (radians).\nTwo-slit bright: d(yₘ/L) ≈ mλ → yₘ ≈ mλL/d.\nSubtract adjacent bright positions: Δy ≈ λL/d → d ≈ λL/Δy.\nExample: λ = 600 nm, L = 2 m, Δy = 3 mm → d ≈ 0.40 mm."],
  check:["Five bright fringes span 12 mm from the first center to the fifth. Is spacing 12/5 mm?","No. Five centers enclose four intervals, so spacing is 12/4 = 3 mm."]
},
27: {
  rows:[
    ["Choose the frame","β = v/c; γ = 1/√(1−β²); v = c√(1−1/γ²)","Vacuum light speed is invariant. γ ≥ 1. Proper time Δτ is recorded by one clock present at both events; proper length L₀ is measured at rest."],
    ["Time and length","Δt = γΔτ; L∥ = L₀/γ; L⊥ unchanged","Moving endpoints must be measured simultaneously in the observer's frame. Do not equate signal arrival intervals with event intervals without accounting for travel time."],
    ["Events and velocities","Δx′ = γ(Δx−vΔt); Δt′ = γ(Δt−vΔx/c²); u = (u′+v)/(1+u′v/c²)","Primed frame moves +v in unprimed frame; velocity formula is collinear. Invert by reversing v and interchanging primes. Simultaneous separated events need not be simultaneous in the other frame."],
    ["Energy and momentum","p = γmv; E = γmc²; K = (γ−1)mc²; E² = (pc)²+(mc²)²","m is rest mass. Given K, γ = 1+K/(mc²). For a photon m = 0, E = pc. For v ≪ c, K approaches ½mv²; do not use that at 0.8c."]
  ],
  bridge:["The same trip must agree in both frames","A 12 light-year route in Earth's frame is traveled at 0.80c. γ = 5/3.\nEarth: t = 12 ly/(0.80 ly/yr) = 15 yr.\nShip clock: Δτ = 15/(5/3) = 9 yr.\nShip's route length: 12/(5/3) = 7.2 ly; 7.2/0.80 = 9 yr. Different distances AND times, same relative speed."],
  check:["If K equals a particle's rest energy, does v = c?","No. γ−1 = 1 gives γ = 2, so v/c = √(1−1/4) ≈ 0.866."]
},
28: {
  rows:[
    ["Photons / stopping potential","Eγ = hf = hc/λ; pγ = h/λ; Kmax = hf−φ = e|Vs|","Single-photon emission needs hf ≥ φ. f₀ = φ/h; λmax = hc/φ. Use hc ≈ 1240 eV·nm with λ in nm. Photon count rate = optical power / photon energy, with energy in joules for watts."],
    ["Hydrogen-like ions","Eₙ = −13.6Z²/n² eV; Eγ = |Ef−Ei|; rₙ = a₀n²/Z","One-electron ions only. Emission is downward; absorption upward. Ionizing from n means reaching E = 0. For a laser, stimulated photons match the incident mode; population inversion permits net gain."],
    ["X-rays / scattering","λmin = hc/(eVacc); ΔλCompton = [h/(mₑc)](1−cos θ)","λmin uses all the incident electron's kinetic energy in one photon. Characteristic X-ray lines instead depend on atomic level gaps. Scattered photon wavelength cannot decrease for a free electron initially at rest."],
    ["Matter waves","λdB = h/p; p ≈ √(2mK); Δx Δpₓ ≥ ℏ/2","Nonrelativistic electron accelerated from rest: λ = h/√(2mₑe|V|). Shorter wavelengths can resolve smaller details. Uncertainty is a bound on state spreads, not simply a bad instrument."]
  ],
  bridge:["Read work function from a stopping-voltage graph","e|Vs| = hf − φ → |Vs| = (h/e)f − φ/e on the emitting branch.\nSlope in V/Hz is h/e. Horizontal intercept gives f₀ = φ/h.\nIf λ = 400 nm and |Vs| = 1.0 V: Eγ ≈ 1240/400 = 3.10 eV.\nφ = Eγ − Kmax ≈ 3.10 − 1.00 = 2.10 eV."],
  check:["Double intensity at fixed frequency below threshold. Twice as many emitted electrons?","No emission in the ordinary one-photon model. Above threshold, more intensity can increase the emission rate, not Kmax."]
},
29: {
  rows:[
    ["Allowed quantum numbers","n = 1,2,…; ℓ = 0…n−1; mℓ = −ℓ…+ℓ; ms = ±½","s,p,d,f correspond to ℓ = 0,1,2,3. An orbital is specified by n, ℓ, mℓ; Pauli permits at most two electrons per orbital with opposite spins."],
    ["Count states","Subshell: 2(2ℓ+1) electrons; full shell: 2n²","These are capacities, not actual occupancy. In a partially filled group of degenerate orbitals, fill singly with parallel spins before pairing (Hund's rule)."],
    ["Molecules and solids","Rotational Eⱼ = ℏ²J(J+1)/(2I); vibration Eᵥ = (v+½)hf","Rigid rotor and harmonic vibration approximations. Transition energy is a difference, not the absolute level. In a bond-energy well, equilibrium is at minimum energy; dissociation requires climbing out."],
    ["Band gaps / devices","hf ≥ Eg for simple gap excitation; λcut ≈ hc/Eg","Donor → n-type electrons; acceptor → p-type holes. Forward biased p–n diode: p side positive, barrier reduced. A full band cannot carry ordinary band current. Superconductors below critical conditions exhibit zero DC resistance and expulsion of magnetic flux."]
  ],
  bridge:["Derive the 2n² rule instead of memorizing two counts","For n = 3, allowed ℓ = 0,1,2.\nNumber of orbitals = 1+3+5 = 9; two spins per orbital → 18 electrons.\nIn general the sum of the first n odd numbers = n².\nOne subshell only? Stop at 2(2ℓ+1); 3d alone has 10, not 18."],
  check:["Can 900 nm light bridge a 1.50 eV gap in the simple band model?","1240/900 ≈ 1.38 eV, less than 1.50 eV. No. The cutoff is about 827 nm; it is the longest suitable wavelength."]
},
30: {
  rows:[
    ["Identify a nucleus","A = Z+N; R ≈ r₀A^(1/3); r₀ ≈ 1.2 fm","Z = protons, N = neutrons. Isotopes share Z. Since volume scales as R³ ∝ A, nuclear density is roughly constant."],
    ["Balance decays","α: (A−4,Z−2); β⁻: (A,Z+1); β⁺ or capture: (A,Z−1); γ: same A,Z","Daughter changes shown. β⁻ emits electron and antineutrino; β⁺ emits positron and neutrino. In electron capture the nucleus absorbs an atomic electron. Gamma emission lowers energy without changing the element."],
    ["Decay and activity","N/N₀ = Aact/A₀ = 2^(−t/T½) = e^(−λt); Aact = λN; λ = ln 2/T½","t = T½ ln(N₀/N)/ln 2. Use seconds for activity in Bq (decays/s). If measured counts include a constant background, subtract it before taking ratios."],
    ["Mass differences","BE = Δm c²; Q = (Σmi−Σmf)c²; 1 u·c² ≈ 931.5 MeV","For neutral-atom masses, Δm = ZmH+(A−Z)mn−matom; for bare nuclear masses use mp and mn. Compare binding per nucleon BE/A. Positive Q releases energy. Light-nucleus fusion and heavy-nucleus fission can move products toward higher BE/A."],
    ["Dose and particles","D = Eabsorbed/m (Gy = J/kg); equivalent dose = wR D (Sv)","Activity is not absorbed dose. In particle reactions conserve energy, momentum, charge and relevant particle numbers. Proton = uud, neutron = udd; u has +⅔e, d has −⅓e. Strong binds quarks; weak permits beta decay; electromagnetic acts on charge."]
  ],
  bridge:["Extract a half-life with background counts","A detector reads 420 counts/min initially and 120 counts/min 6 h later. Background = 20/min.\nTrue rate ratio = (120−20)/(420−20) = 100/400 = ¼.\n¼ = (½)² → two half-lives elapsed → T½ = 6/2 = 3 h.\nYou need identical detection conditions, not the detector's absolute efficiency."],
  check:["A nucleus loses 0.012 u compared with its separated constituents. Is its binding energy negative?","No. It takes positive energy to separate the bound nucleus: BE ≈ 0.012 × 931.5 = 11.2 MeV. The bound mass is smaller."]
}
};
