(() => {
  /**
   * Renders an Inclined Plane Simple Machine SVG (Section 7.6.2):
   * Shows ramp length L, vertical height h, load W, and effort E pushing up the slope.
   */
  function renderInclinedPlaneSvg({ lengthM = 6, heightM = 2, loadN = 300 }) {
    return `
      <svg viewBox="0 0 410 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inclined plane of length ${lengthM} m and height ${heightM} m lifting a load of ${loadN} N">
        <rect x="0" y="0" width="410" height="215" fill="#ffffff" rx="8" />
        <text x="205" y="19" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Inclined Plane (Simple Machine)</text>

        <!-- Ground & Ramp Triangle -->
        <polygon points="56,174 336,174 336,68" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />
        <!-- Right angle symbol -->
        <polyline points="322,174 322,160 336,160" fill="none" stroke="#64748b" stroke-width="1.4" />

        <!-- Height label h -->
        <text x="348" y="125" font-size="11" font-weight="700" fill="#1d4ed8">h = ${heightM} m</text>

        <!-- Ramp Length label L -->
        <text x="184" y="106" font-size="11" font-weight="700" fill="#0f172a" transform="rotate(-20.8 184 106)">Length L = ${lengthM} m</text>

        <!-- Crate on Ramp + Effort Arrow -->
        <g transform="translate(198, 120) rotate(-20.8)">
          <rect x="-24" y="-32" width="48" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
          <text x="0" y="-12" font-size="9.5" font-weight="700" text-anchor="middle" fill="#92400e">${loadN} N</text>
          <!-- Effort E pushing up along the slope -->
          <line x1="-68" y1="-16" x2="-28" y2="-16" stroke="#16a34a" stroke-width="2.8" />
          <polygon points="-25,-16 -34,-21 -34,-11" fill="#16a34a" />
          <text x="-50" y="-24" font-size="10" font-weight="700" text-anchor="middle" fill="#15803d">Effort E</text>
        </g>

        <text x="205" y="198" font-size="10" text-anchor="middle" fill="#64748b">Smooth (ideal) inclined ramp</text>
      </svg>
    `;
  }

  /**
   * Renders a Three Classes of Levers Comparison SVG (Section 7.6.3):
   * Shows Class I (F between L & E), Class II (L between F & E), and Class III (E between F & L).
   */
  function renderLeversSvg(highlightKey = null) {
    const panelBorder = (key) => (highlightKey === key ? "#dc2626" : "#cbd5e1");
    const panelWidth = (key) => (highlightKey === key ? "2.4" : "1.2");

    return `
      <svg viewBox="0 0 435 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three classes of levers showing relative positions of Fulcrum F, Load L, and Effort E">
        <rect x="0" y="0" width="435" height="205" fill="#ffffff" rx="8" />
        <text x="217" y="19" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">The Three Classes of Levers (F = Fulcrum, L = Load, E = Effort)</text>

        <!-- Panel I: Class I Lever (F in middle) -->
        <rect x="12" y="32" width="131" height="158" rx="6" fill="#f8fafc" stroke="${panelBorder("I")}" stroke-width="${panelWidth("I")}" />
        <text x="77" y="50" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Type X</text>
        <!-- Beam -->
        <line x1="24" y1="112" x2="130" y2="112" stroke="#1e293b" stroke-width="3.5" />
        <!-- Fulcrum F in middle -->
        <polygon points="77,114 68,132 86,132" fill="#2563eb" />
        <text x="77" y="146" font-size="10" font-weight="700" text-anchor="middle" fill="#1d4ed8">F</text>
        <!-- Load L on left (down) -->
        <rect x="25" y="92" width="22" height="18" rx="2" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5" />
        <text x="36" y="105" font-size="9.5" font-weight="700" text-anchor="middle" fill="#991b1b">L</text>
        <!-- Effort E on right (down) -->
        <line x1="120" y1="74" x2="120" y2="104" stroke="#16a34a" stroke-width="2.4" />
        <polygon points="120,109 115,100 125,100" fill="#16a34a" />
        <text x="120" y="69" font-size="10" font-weight="700" text-anchor="middle" fill="#15803d">E</text>

        <!-- Panel II: Class II Lever (L in middle) -->
        <rect x="152" y="32" width="131" height="158" rx="6" fill="#f8fafc" stroke="${panelBorder("II")}" stroke-width="${panelWidth("II")}" />
        <text x="217" y="50" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Type Y</text>
        <!-- Beam -->
        <line x1="164" y1="120" x2="270" y2="120" stroke="#1e293b" stroke-width="3.5" />
        <!-- Fulcrum F at left end -->
        <polygon points="170,122 162,140 178,140" fill="#2563eb" />
        <text x="170" y="154" font-size="10" font-weight="700" text-anchor="middle" fill="#1d4ed8">F</text>
        <!-- Load L in middle -->
        <rect x="206" y="100" width="22" height="18" rx="2" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5" />
        <text x="217" y="113" font-size="9.5" font-weight="700" text-anchor="middle" fill="#991b1b">L</text>
        <!-- Effort E at right end (upward) -->
        <line x1="262" y1="114" x2="262" y2="82" stroke="#16a34a" stroke-width="2.4" />
        <polygon points="262,76 257,85 267,85" fill="#16a34a" />
        <text x="262" y="71" font-size="10" font-weight="700" text-anchor="middle" fill="#15803d">E</text>

        <!-- Panel III: Class III Lever (E in middle) -->
        <rect x="292" y="32" width="131" height="158" rx="6" fill="#f8fafc" stroke="${panelBorder("III")}" stroke-width="${panelWidth("III")}" />
        <text x="357" y="50" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Type Z</text>
        <!-- Beam -->
        <line x1="304" y1="120" x2="410" y2="120" stroke="#1e293b" stroke-width="3.5" />
        <!-- Fulcrum F at left end -->
        <polygon points="310,122 302,140 318,140" fill="#2563eb" />
        <text x="310" y="154" font-size="10" font-weight="700" text-anchor="middle" fill="#1d4ed8">F</text>
        <!-- Effort E in middle (upward) -->
        <line x1="354" y1="114" x2="354" y2="82" stroke="#16a34a" stroke-width="2.4" />
        <polygon points="354,76 349,85 359,85" fill="#16a34a" />
        <text x="354" y="71" font-size="10" font-weight="700" text-anchor="middle" fill="#15803d">E</text>
        <!-- Load L at right end -->
        <rect x="390" y="100" width="22" height="18" rx="2" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5" />
        <text x="401" y="113" font-size="9.5" font-weight="700" text-anchor="middle" fill="#991b1b">L</text>
      </svg>
    `;
  }

  /**
   * Renders a Single Fixed Pulley vs Single Movable Pulley Comparison SVG (Section 7.6.1).
   */
  function renderPulleysSvg() {
    return `
      <svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of a single fixed pulley (System P) and a single movable pulley (System Q)">
        <rect x="0" y="0" width="420" height="240" fill="#ffffff" rx="8" />
        <text x="210" y="19" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Pulley Systems: Single Fixed (P) vs Single Movable (Q)</text>

        <!-- Ceiling beam -->
        <line x1="36" y1="36" x2="184" y2="36" stroke="#334155" stroke-width="3.5" />
        <line x1="236" y1="36" x2="384" y2="36" stroke="#334155" stroke-width="3.5" />

        <!-- SYSTEM P: Single Fixed Pulley -->
        <line x1="110" y1="36" x2="110" y2="68" stroke="#475569" stroke-width="3" />
        <circle cx="110" cy="72" r="20" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2" />
        <circle cx="110" cy="72" r="4" fill="#1e293b" />
        <!-- Rope left to load -->
        <line x1="90" y1="72" x2="90" y2="150" stroke="#b45309" stroke-width="2.2" />
        <rect x="72" y="150" width="36" height="28" rx="3" fill="#fca5a5" stroke="#dc2626" stroke-width="1.8" />
        <text x="90" y="168" font-size="9.5" font-weight="700" text-anchor="middle" fill="#991b1b">Load L</text>
        <!-- Rope right pulled down by Effort E -->
        <line x1="130" y1="72" x2="152" y2="156" stroke="#b45309" stroke-width="2.2" />
        <polygon points="154,163 147,153 157,151" fill="#16a34a" />
        <text x="156" y="178" font-size="10" font-weight="700" text-anchor="middle" fill="#15803d">Effort E</text>
        <text x="110" y="218" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Pulley P (Fixed)</text>

        <!-- SYSTEM Q: Single Movable Pulley -->
        <!-- Left rope anchored to ceiling -->
        <line x1="286" y1="36" x2="286" y2="128" stroke="#b45309" stroke-width="2.2" />
        <!-- Right rope pulled UPWARD by Effort E -->
        <line x1="326" y1="128" x2="326" y2="54" stroke="#b45309" stroke-width="2.2" />
        <polygon points="326,46 321,56 331,56" fill="#16a34a" />
        <text x="355" y="60" font-size="10" font-weight="700" text-anchor="middle" fill="#15803d">Effort E</text>
        <!-- Movable Pulley Wheel -->
        <circle cx="306" cy="128" r="20" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2" />
        <circle cx="306" cy="128" r="4" fill="#1e293b" />
        <!-- Hook hanging Load L from pulley axle -->
        <line x1="306" y1="128" x2="306" y2="164" stroke="#475569" stroke-width="2.8" />
        <rect x="288" y="164" width="36" height="28" rx="3" fill="#fca5a5" stroke="#dc2626" stroke-width="1.8" />
        <text x="306" y="182" font-size="9.5" font-weight="700" text-anchor="middle" fill="#991b1b">Load L</text>
        <text x="306" y="218" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Pulley Q (Movable)</text>
      </svg>
    `;
  }

  NCERTQuiz.registerChapter({
    classLevel: "Class 9",
    subjectId: "science",
    chapter: "Ch 7: Work, Energy, and Simple Machines",
    questions: [
      // --- 7.1 Work Done by a Constant Force (Zero, Positive, Negative Work) ---
      {
        question: "In physics, which TWO conditions must BOTH be satisfied for scientific 'work' to be done on an object?",
        options: [
          "(i) A force must act on the object, and (ii) the object must undergo a non-zero displacement with a component along (or opposite to) the line of action of that force",
          "The person must feel tired and sweat, even if the heavy wall or boulder does not move at all",
          "The object must move at constant velocity without any force acting on it",
          "Mental effort such as studying intently at a desk for 3 hours"
        ],
        answer: 0,
        explanation: "Scientific work requires both an applied force F and a displacement s (with F not purely perpendicular to s). Holding a heavy suitcase stationary tires your muscles physiologically, yet mechanical work done on the suitcase is zero because s = 0!"
      },
      {
        question: "How is 1 joule (1 J) of work defined when a constant force acts in the exact direction of displacement (W = F × s)?",
        options: [
          "Work done when 1 N of force acts for 1 second without displacement",
          "Work done on an object when a force of 1 N displaces it by 1 m along the line of action of the force (1 J = 1 N·m)",
          "Work done when a 1 kg mass moves at 10 m/s",
          "Work done per unit time (1 J/s)"
        ],
        answer: 1,
        explanation: "Work is a scalar quantity equal to W = F × s (or F·s·cos θ in general). When F = 1 N and s = 1 m in the direction of the force, W = 1 N × 1 m = 1 N·m = 1 joule (J)."
      },
      {
        question: "In which of the following cases is the work done by the specified force EQUAL TO ZERO?",
        options: [
          "Work done by gravity on a mango falling vertically from a tree branch",
          "Work done by your upward lifting force while raising a schoolbag from the floor onto a table",
          "Work done by gravity on a suitcase carried horizontally on a porter's head along a level platform (or work done by Earth's centripetal gravity on a satellite moving in a circular orbit) — because force and displacement are mutually perpendicular (90°)",
          "Work done by kinetic friction on a sliding hockey puck"
        ],
        answer: 2,
        explanation: "Work done W = F·s·cos θ is zero in three situations: (1) F = 0, (2) s = 0 (pushing an immovable wall), or (3) θ = 90° (cos 90° = 0), such as vertical gravity acting perpendicular to horizontal walking or radial centripetal force acting perpendicular to tangential circular displacement!"
      },
      {
        question: "When is the work done by a force POSITIVE versus NEGATIVE? Consider a girl throwing a ball vertically upward:",
        options: [
          "Work is always positive because energy cannot be negative",
          "During the ball's upward rise, gravity does positive work because gravity points upward",
          "Work done by friction on a sliding box is positive, whereas work done by a pulling engine is negative",
          "Work is POSITIVE when force acts in the direction of displacement (θ = 0°), and NEGATIVE when force acts opposite to displacement (θ = 180°): while the ball rises upward, downward gravity does NEGATIVE work (-mgh); while it falls back down, downward gravity does POSITIVE work (+mgh)"
        ],
        answer: 3,
        explanation: "When force and displacement point in the same direction, W = +F·s > 0 (speeds object up). When force opposes displacement (θ = 180°)—such as gravity on a rising ball or braking friction on a moving car—W = -F·s < 0."
      },

      // --- 7.2 Work–Energy Theorem ---
      {
        question: "What does the 'Work–Energy Theorem' state for an object acted upon by a net force?",
        options: [
          "The net work done by all forces acting on an object equals the change in its kinetic energy: W_net = ΔK = ½mv² - ½mu²",
          "The net work done on an object is always equal to zero",
          "Work done equals the object's mass multiplied by its velocity (mv)",
          "Work done by any force depends only on time and is independent of initial and final speeds"
        ],
        answer: 0,
        explanation: "Combining F_net = ma with v² - u² = 2as gives W_net = F_net × s = ma × [(v² - u²)/(2a)] = ½mv² - ½mu². Positive net work increases kinetic energy; negative net work decreases kinetic energy!"
      },
      {
        question: "Using the Work–Energy Theorem, how much net work must be done to double the speed of a moving car compared to the work originally needed to accelerate it from rest to speed v?",
        options: [
          "Equal to the original work W₀",
          "3 times the original work (3W₀), because final kinetic energy at speed 2v is 4W₀ and ΔK = 4W₀ - W₀ = 3W₀",
          "2 times the original work (2W₀)",
          "Half the original work (½W₀)"
        ],
        answer: 1,
        explanation: "From rest to v, W₀ = ½mv² - 0 = ½mv². From v to 2v, W = ½m(2v)² - ½mv² = 4(½mv²) - ½mv² = 3(½mv²) = 3W₀!"
      },

      // --- 7.3 Forms of Energy ---
      {
        question: "How is 'energy' defined in physics, and which statement correctly describes its various forms and transformations?",
        options: [
          "Energy is the rate of change of momentum; its SI unit is newton (N)",
          "Energy exists only as kinetic energy; heat, light, sound, chemical, and electrical are types of force",
          "Energy is an object's capacity to do work (SI unit: joule, J); it exists in interconvertible forms including mechanical (kinetic + potential), thermal (heat), chemical, electrical, nuclear, sound, and light energy—with total energy across all forms remaining conserved",
          "An object doing 100 J of work gains 100 J of extra energy without any external supply"
        ],
        answer: 2,
        explanation: "An object that possesses energy can exert a force on another object to do work (losing energy equal to work done, while the target gains it). For instance, a battery-powered torch converts Chemical → Electrical → Light + Heat energy."
      },

      // --- 7.4 Mechanical Energy: 7.4.1 Kinetic, 7.4.2 Potential, 7.4.3 Conservation of Mechanical Energy ---
      {
        question: "Which formula gives the kinetic energy (E_k) of a body of mass 'm' moving with speed 'v', and what happens to E_k if its mass is halved while its speed is tripled?",
        options: [
          "E_k = mv; it increases by a factor of 1.5",
          "E_k = mgh; it stays unchanged",
          "E_k = ½mv²; it decreases to 3/4 of its original value",
          "E_k = ½mv²; since E_k ∝ m·v², halving m (×½) and tripling v (×3² = ×9) multiplies kinetic energy by 9/2 = 4.5 times"
        ],
        answer: 3,
        explanation: "Kinetic energy is energy possessed due to motion: E_k = ½mv². Replacing m → m/2 and v → 3v gives E'_k = ½(m/2)(3v)² = (9/2)(½mv²) = 4.5 E_k."
      },
      {
        question: "Does the gravitational potential energy (E_p = mgh) gained by lifting a block of mass 'm' from the floor to height 'h' depend on whether you lift it straight up vertically or carry it up a winding staircase?",
        options: [
          "No — gravitational potential energy depends ONLY on the vertical height difference 'h' between initial and final levels (mgh), not on the path taken",
          "Yes — carrying it up a long winding staircase gives it 5 times more potential energy",
          "Yes — moving horizontally adds extra gravitational potential energy",
          "Gravitational potential energy is zero at every height above the ground"
        ],
        answer: 0,
        explanation: "Gravity is a conservative force: work done against gravity depends purely on the net vertical elevation h (W = mgh), completely independent of horizontal zig-zags or ramp paths."
      },
      {
        question: "Which of the following is an example of 'elastic potential energy' (potential energy due to change in shape/configuration) rather than gravitational potential energy?",
        options: [
          "Water stored high up behind a hydroelectric dam",
          "A stretched bowstring ready to shoot an arrow (or a wound-up watch spring / compressed mattress spring)",
          "A rolling bowling ball on a flat lane",
          "A coconut hanging at the top of a tall palm tree"
        ],
        answer: 1,
        explanation: "Work done in stretching a bow, winding a toy car's coil spring, or compressing a spring is stored inside the deformed elastic body as elastic potential energy, which converts into kinetic energy upon release."
      },
      {
        question: "During the free fall of a stone of mass 'm' dropped from rest at height 'H' (neglecting air resistance), how do Potential Energy (PE), Kinetic Energy (KE), and Total Mechanical Energy (E = PE + KE) behave?",
        options: [
          "Both PE and KE decrease steadily until total mechanical energy becomes zero just before hitting the ground",
          "PE increases while KE decreases during fall",
          "As the stone falls, PE (mgh) continuously decreases while KE (½mv²) increases by the exact same amount, so Total Mechanical Energy (PE + KE = mgH) remains strictly CONSTANT at every point of the fall (at halfway height H/2, PE = KE = ½mgH)",
          "KE remains zero throughout free fall and jumps to mgH only after hitting the ground"
        ],
        answer: 2,
        explanation: "By the Law of Conservation of Mechanical Energy (in the absence of friction/air drag), ΔPE + ΔKE = 0 ⇒ PE + KE = constant = mgH at the top, halfway down, and an instant before touching the ground (where PE = 0 and KE = ½mv² = mgH)."
      },

      // --- 7.5 Power ---
      {
        question: "How is 'power' defined, what is its SI unit, and how is the commercial unit of electrical energy '1 kilowatt-hour (1 kWh)' related to joules?",
        options: [
          "Power = Work × Time; SI unit is joule (J); 1 kWh = 1000 J",
          "Power = Force / Area; SI unit is watt (W); 1 kWh = 3.6 × 10³ J",
          "Power = Force × Displacement; SI unit is horsepower; 1 kWh = 3600 W",
          "Power is the rate of doing work or transferring energy (P = W / t, or P = F × v); SI unit is watt (1 W = 1 J/s), and 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J"
        ],
        answer: 3,
        explanation: "Note that kilowatt (kW) is a unit of POWER (1 kW = 1000 J/s), whereas kilowatt-hour (kWh, called 1 'unit' on household electricity bills) is a unit of ENERGY: 1 kWh = 1000 J/s × 3600 s = 3,600,000 J = 3.6 × 10⁶ J."
      },
      {
        question: "Crane A lifts a 500 kg girder to a height of 12 m in 20 seconds, while Crane B lifts an identical 500 kg girder to the same 12 m height in 40 seconds. Compare the work done and power output of Crane A and Crane B:",
        options: [
          "Both cranes do the EXACT SAME amount of work, but Crane A develops TWICE the power of Crane B because it finishes in half the time",
          "Crane A does twice as much work as Crane B, and both have equal power",
          "Crane B develops twice the power of Crane A because it runs longer",
          "Neither crane does any work because girders move vertically"
        ],
        answer: 0,
        explanation: "Work done against gravity W = mgh is identical for both cranes. Since Power P = W / t, taking half the time (20 s vs 40 s) means Crane A delivers twice the power!"
      },

      // --- 7.6 Simple Machines: General Principles, 7.6.1 Pulley, 7.6.2 Inclined Plane, 7.6.3 Lever ---
      {
        question: "Can any ideal or real simple machine (lever, pulley, or inclined plane) ever multiply WORK or ENERGY (i.e., deliver more output work than the input work supplied to it)?",
        options: [
          "Yes — a lever with Mechanical Advantage = 4 produces 4 times as much output energy as input energy",
          "No — by Conservation of Energy, output work can NEVER exceed input work! A simple machine can multiply force (using smaller effort over a proportionally LARGER distance, W_in = E × d_E = L × d_L = W_out for an ideal machine), multiply speed, or change the direction of force—never energy",
          "Yes — movable pulleys create free mechanical energy without effort displacement",
          "Simple machines neither change force nor change direction"
        ],
        answer: 1,
        explanation: "Fundamental rule of all simple machines: there is never a gain in both force and distance simultaneously! For an ideal frictionless machine (100% efficiency), Work Input = Work Output (E × d_E = L × d_L), so Mechanical Advantage MA = Load / Effort = d_E / d_L."
      },
      {
        question: "Compare the Single Fixed Pulley (System P) and Single Movable Pulley (System Q) shown in the diagram (assuming ideal weightless, frictionless pulleys):",
        figureSvg: renderPulleysSvg(),
        options: [
          "Pulley P has Mechanical Advantage = 2; Pulley Q has Mechanical Advantage = 1",
          "Both Pulley P and Pulley Q require Effort = 2 × Load",
          "Single Fixed Pulley P has ideal Mechanical Advantage = 1 (E = L) and is used to conveniently change the direction of pull downward; Single Movable Pulley Q supports the load with TWO rope segments, giving ideal Mechanical Advantage = 2 (E = L / 2, while rope is pulled twice the distance)",
          "Neither pulley changes force or direction"
        ],
        answer: 2,
        explanation: "In fixed pulley P, pulling down with effort E lifts load L = E (MA = 1), letting you use your own body weight comfortably downward. In movable pulley Q, two upward tensions (2E) balance Load L, so E = L/2 (ideal MA = 2)!"
      },
      {
        question: "Examine the smooth (ideal) inclined plane of length L = 6 m and vertical height h = 2 m shown below. What is its ideal Mechanical Advantage (MA = L / h), and what minimum effort E parallel to the ramp is needed to push the 300 N crate steadily up the slope?",
        figureSvg: renderInclinedPlaneSvg({ lengthM: 6, heightM: 2, loadN: 300 }),
        options: [
          "MA = 1/3; Effort E = 900 N",
          "MA = 2; Effort E = 150 N",
          "MA = 6; Effort E = 50 N",
          "MA = 3; Effort E = 100 N"
        ],
        answer: 3,
        explanation: "By work conservation on a frictionless ramp: Effort × Ramp Length (E × L) = Load × Vertical Height (W × h). Thus ideal MA = W / E = L / h = 6 m / 2 m = 3, and required effort E = 300 N / 3 = 100 N (mountain roads wind gradually with large L/h for this exact reason!)."
      },
      {
        question: "According to the 'Principle of Moments' (Law of the Lever), when is a lever in rotational equilibrium about its fulcrum, and how is its Mechanical Advantage related to its arms?",
        options: [
          "Load × Load arm = Effort × Effort arm; therefore Mechanical Advantage (Load / Effort) = Effort arm / Load arm",
          "Load + Load arm = Effort + Effort arm; Mechanical Advantage = Load arm / Effort arm",
          "Load / Load arm = Effort / Effort arm; Mechanical Advantage is always 1",
          "Fulcrum mass × gravity = Effort × Load"
        ],
        answer: 0,
        explanation: "In equilibrium, clockwise torque balances anticlockwise torque about the fulcrum F: Load × Load arm (distance L-to-F) = Effort × Effort arm (distance E-to-F). Rearranging gives MA = Load / Effort = Effort arm / Load arm."
      },
      {
        question: "Study the diagram comparing the Three Classes of Levers (Types X, Y, and Z). Match X, Y, and Z with their lever class and everyday examples:",
        figureSvg: renderLeversSvg(),
        options: [
          "X: Class II (wheelbarrow); Y: Class III (tweezers); Z: Class I (seesaw)",
          "X: Class I — Fulcrum F in middle (seesaw, scissors, pliers, crowbar); Y: Class II — Load L in middle (wheelbarrow, nutcracker, bottle opener); Z: Class III — Effort E in middle (tweezers/forceps, ice tongs, fishing rod, human forearm lifting a weight in palm)",
          "X: Class III (fishing rod); Y: Class I (scissors); Z: Class II (nutcracker)",
          "All three types always have Mechanical Advantage strictly greater than 1"
        ],
        answer: 1,
        explanation: "Easy mnemonic 'FLE' for what sits in the middle: Class I (Type X) has F (Fulcrum) in the middle; Class II (Type Y) has L (Load) in the middle; Class III (Type Z) has E (Effort) in the middle!"
      },
      {
        question: "Compare the Mechanical Advantage (MA = Effort arm / Load arm) of Class I, Class II, and Class III levers:",
        options: [
          "Class II always has MA < 1, whereas Class III always has MA > 1",
          "All three classes always have MA = 2",
          "Class II ALWAYS has MA > 1 (force multiplier, since Effort arm > Load arm); Class III ALWAYS has MA < 1 (speed/distance multiplier, since Effort arm < Load arm); Class I can have MA > 1, MA = 1, or MA < 1 depending on fulcrum position",
          "Class III requires less effort than the load"
        ],
        answer: 2,
        explanation: "In Class II (Load between F and E), Effort arm is always longer than Load arm ⇒ MA > 1 (always multiplies force, e.g., nutcracker, wheelbarrow). In Class III (Effort between F and L), Effort arm is always shorter than Load arm ⇒ MA < 1 (multiplies speed/range of motion, e.g., human biceps flexing forearm or tweezers)."
      },
      {
        question: "Connect biology with physics! When your biceps muscle (attached to the radius bone just in front of your elbow hinge joint) contracts to lift a heavy book held in your palm, which class of lever does your forearm act as?",
        options: [
          "Class I lever (Fulcrum in the middle)",
          "Class II lever (Load in the middle, MA > 1)",
          "Inclined plane",
          "Class III lever — the elbow joint is the Fulcrum (F) at one end, the biceps tendon applies Effort (E) in the middle near the elbow, and the book in your palm is the Load (L) at the far end (MA < 1, giving wide, rapid hand movement)"
        ],
        answer: 3,
        explanation: "Because the biceps tendon attaches very close to the elbow fulcrum while your hand holds the load far out, Effort is between Fulcrum and Load (Class III lever): your biceps exerts a large force over a tiny contraction distance so your hand sweeps rapidly through a large arc!"
      }
    ],

    templates: [
      // Template 1: Work Done by Constant Force (Positive, Negative, and Zero Work Scenarios)
      function (h) {
        const mode = h.randInt(0, 2);
        if (mode === 0) {
          const force = h.randInt(15, 80);
          const disp = h.randInt(3, 12);
          const work = force * disp;
          const { options, answer } = h.makeOptions(
            `${work} J`,
            [`-${work} J`, `${(force / disp).toFixed(1)} J`, `0 J`, `${work + force * 2} J`]
          );
          return {
            question: `A constant horizontal force of ${force} N pulls a wooden cart through a displacement of ${disp} m in the direction of the force. How much work is done by this pulling force?`,
            options,
            answer,
            explanation: `Since displacement is in the direction of the force (θ = 0°), W = +F × s = ${force} N × ${disp} m = ${work} J.`
          };
        }

        if (mode === 1) {
          // Negative work by braking / friction force
          const friction = h.randInt(12, 60);
          const slideDist = h.randInt(4, 15);
          const work = -friction * slideDist;
          const { options, answer } = h.makeOptions(
            `${work} J (negative work)`,
            [`+${friction * slideDist} J (positive work)`, `0 J`, `-${friction + slideDist} J`]
          );
          return {
            question: `A sliding box moves ${slideDist} m forward along a rough floor while a constant kinetic friction force of ${friction} N acts backward on it. What is the work done BY FRICTION on the box?`,
            options,
            answer,
            explanation: `Friction acts opposite (180°) to the forward displacement, so work done by friction is negative: W = -f × s = -${friction} N × ${slideDist} m = ${work} J.`
          };
        }

        // Zero work (perpendicular force: porter walking horizontally vs gravity)
        const mass = h.randInt(8, 25);
        const walkDist = h.randInt(10, 50);
        const weight = mass * 10;
        const { options, answer } = h.makeOptions(
          "0 J (because gravitational force is perpendicular to horizontal displacement)",
          [
            `${weight * walkDist} J`,
            `-${weight * walkDist} J`,
            `${mass * walkDist} J`
          ]
        );
        return {
          question: `A student carries a ${mass} kg backpack on her shoulders and walks ${walkDist} m at constant speed along a flat horizontal corridor (take g = 10 m/s²). How much work is done on the backpack by the gravitational force?`,
          options,
          answer,
          explanation: `Gravity (${weight} N) acts vertically downward while displacement (${walkDist} m) is horizontal. Since the angle between force and displacement is 90° (cos 90° = 0), work done by gravity = 0 J.`
        };
      },

      // Template 2: Work–Energy Theorem (W_net = ½mv² - ½mu²)
      function (h) {
        const mass = h.pick([2, 4, 6, 8, 10, 20]);
        const u = h.randInt(2, 6);
        const v = u + h.randInt(3, 7);
        const keInit = 0.5 * mass * u * u;
        const keFinal = 0.5 * mass * v * v;
        const netWork = keFinal - keInit;

        const { options, answer } = h.makeOptions(
          netWork,
          [
            0.5 * mass * (v - u) * (v - u),
            keFinal,
            mass * (v - u),
            keFinal + keInit
          ],
          (val) => `${val} J`
        );

        return {
          question: `According to the Work–Energy Theorem, how much net work must be done on an object of mass ${mass} kg to increase its speed from ${u} m/s to ${v} m/s?`,
          options,
          answer,
          explanation: `By the Work–Energy Theorem, W_net = ΔK = ½mv² - ½mu² = ½(${mass})(${v}²) - ½(${mass})(${u}²) = ${keFinal} J - ${keInit} J = ${netWork} J.`
        };
      },

      // Template 3: Conservation of Mechanical Energy in Free Fall (PE + KE = constant)
      function (h) {
        const mass = h.pick([2, 3, 4, 5]);
        const g = 10;
        const totalH = h.pick([10, 15, 20, 25]);
        const dropDist = h.pick([4, 5, 8]);
        const currentH = totalH - dropDist;

        const totalE = mass * g * totalH;
        const currentPE = mass * g * currentH;
        const currentKE = totalE - currentPE; // = mass * g * dropDist

        const askSpeed = h.randInt(0, 1) === 1;
        if (askSpeed) {
          // Pick totalH from clean squares: v = sqrt(2 * g * H) with g = 10 -> 20 * H = perfect square -> H = 5 (10 m/s), 20 (20 m/s), 45 (30 m/s), 80 (40 m/s)
          const cleanH = h.pick([5, 20, 45, 80]);
          const impactSpeed = Math.sqrt(2 * g * cleanH);
          const { options, answer } = h.makeOptions(
            impactSpeed,
            [impactSpeed * 2, cleanH, Math.round(impactSpeed / 2), impactSpeed + 10],
            (val) => `${val} m/s`
          );
          return {
            question: `A ball of mass ${mass} kg is dropped from rest from a height of ${cleanH} m (ignore air resistance; take g = 10 m/s²). Using conservation of mechanical energy, find its speed just before hitting the ground:`,
            options,
            answer,
            explanation: `Initial PE = Final KE ⇒ mgh = ½mv² ⇒ v = √(2gh) = √(2 × 10 × ${cleanH}) = √${20 * cleanH} = ${impactSpeed} m/s (notice it is independent of mass!).`
          };
        }

        const correct = `Kinetic energy = ${currentKE} J; Total mechanical energy = ${totalE} J`;
        const { options, answer } = h.makeOptions(correct, [
          `Kinetic energy = ${currentPE} J; Total mechanical energy = ${totalE} J`,
          `Kinetic energy = ${currentKE} J; Total mechanical energy = ${currentPE} J`,
          `Kinetic energy = ${totalE} J; Total mechanical energy = ${totalE + currentKE} J`
        ]);

        return {
          question: `A ${mass} kg stone is dropped from rest at a height of ${totalH} m above the ground (take g = 10 m/s² and ignore air drag). At the instant it has fallen ${dropDist} m downward (so its height is now ${currentH} m), what are its kinetic energy and total mechanical energy?`,
          options,
          answer,
          explanation: `Initial total energy E = mgH = ${mass} × 10 × ${totalH} = ${totalE} J (conserved throughout fall!). At height h = ${currentH} m, PE = mgh = ${currentPE} J, so KE = E - PE = ${totalE} - ${currentPE} = ${currentKE} J.`
        };
      },

      // Template 4: Power & Commercial Electrical Energy Calculations (P = W/t = mgh/t and kWh)
      function (h) {
        const isClimb = h.randInt(0, 1) === 0;
        if (isClimb) {
          const mass = h.pick([40, 45, 50, 60]);
          const steps = h.pick([20, 25, 30, 40]);
          const stepCm = h.pick([15, 20]); // 0.15 m or 0.20 m
          const totalHeightM = (steps * stepCm) / 100;
          const timeSec = h.pick([10, 12, 15]);
          const workJ = mass * 10 * totalHeightM;
          const powerW = workJ / timeSec;
          const fmt = (n) => (Number.isInteger(n) ? `${n}` : n.toFixed(1));

          const { options, answer } = h.makeOptions(
            `${fmt(powerW)} W`,
            [
              `${fmt(workJ)} W`,
              `${fmt(powerW / 10)} W`,
              `${fmt((mass * totalHeightM) / timeSec)} W`,
              `${fmt(powerW + 100)} W`
            ]
          );

          return {
            question: `A student of mass ${mass} kg runs up a staircase of ${steps} steps in ${timeSec} s. If each step is ${stepCm} cm high (take g = 10 m/s²), find the power developed by the student:`,
            options,
            answer,
            explanation: `Total vertical height h = ${steps} × ${stepCm / 100} m = ${totalHeightM} m. Work done against gravity W = mgh = ${mass} × 10 × ${totalHeightM} = ${workJ} J. Power P = W / t = ${workJ} J / ${timeSec} s = ${fmt(powerW)} W.`
          };
        }

        // Household electrical energy in kWh ("units")
        const watts = h.pick([100, 500, 1000, 1500, 2000]);
        const hoursPerDay = h.pick([2, 4, 5, 6]);
        const days = h.pick([10, 30]);
        const kwh = (watts / 1000) * hoursPerDay * days;
        const fmt = (n) => (Number.isInteger(n) ? `${n}` : n.toFixed(1));

        const { options, answer } = h.makeOptions(
          `${fmt(kwh)} kWh (units)`,
          [
            `${fmt(kwh * 1000)} kWh (units)`,
            `${fmt((watts / 1000) * hoursPerDay)} kWh (units)`,
            `${fmt(kwh * 2)} kWh (units)`
          ]
        );

        return {
          question: `An electric appliance rated at ${watts} W is used for ${hoursPerDay} hours per day. How much electrical energy (in commercial 'units' or kWh) does it consume in ${days} days?`,
          options,
          answer,
          explanation: `Power P = ${watts} W = ${watts / 1000} kW. Total time t = ${hoursPerDay} h/day × ${days} days = ${hoursPerDay * days} h. Energy = P × t = ${watts / 1000} kW × ${hoursPerDay * days} h = ${fmt(kwh)} kWh.`
        };
      },

      // Template 5: Dynamic Inclined Plane Simple Machine (MA = L/h and Effort = Load * h / L)
      function (h) {
        const heightM = h.pick([1.5, 2, 2.5, 3]);
        const ma = h.pick([2, 3, 4, 5]);
        const lengthM = heightM * ma;
        const effortN = h.pick([60, 80, 100, 120, 150]);
        const loadN = effortN * ma;

        const svg = renderInclinedPlaneSvg({ lengthM, heightM, loadN });

        const { options, answer } = h.makeOptions(
          `Effort = ${effortN} N (Ideal Mechanical Advantage = ${ma})`,
          [
            `Effort = ${loadN} N (Ideal Mechanical Advantage = 1)`,
            `Effort = ${loadN * ma} N (Ideal Mechanical Advantage = 1/${ma})`,
            `Effort = ${Math.round(loadN / 2) === effortN ? effortN + 30 : Math.round(loadN / 2)} N (Ideal Mechanical Advantage = ${ma + 1})`
          ]
        );

        return {
          question: `A heavy crate of weight ${loadN} N is pushed steadily up a frictionless inclined plane of length L = ${lengthM} m to reach a platform of height h = ${heightM} m. Find the required effort E and the ideal Mechanical Advantage:`,
          figureSvg: svg,
          options,
          answer,
          explanation: `Ideal Mechanical Advantage of an inclined plane = L / h = ${lengthM} m / ${heightM} m = ${ma}. Since Load / Effort = MA, Effort E = ${loadN} N / ${ma} = ${effortN} N.`
        };
      },

      // Template 6: Dynamic Lever Calculations (Principle of Moments & Lever Class Identification)
      function (h) {
        const askNumerical = h.randInt(0, 1) === 0;
        if (askNumerical) {
          const loadArmCm = h.pick([15, 20, 25, 30]);
          const ma = h.pick([2, 3, 4, 5]);
          const effortArmCm = loadArmCm * ma;
          const effortN = h.pick([30, 40, 50, 60, 80]);
          const loadN = effortN * ma;

          const { options, answer } = h.makeOptions(
            `${effortN} N (MA = ${ma})`,
            [
              `${loadN * ma} N (MA = 1/${ma})`,
              `${loadN} N (MA = 1)`,
              `${effortN + 25} N (MA = ${ma + 1})`
            ]
          );

          return {
            question: `A crowbar acts as a lever with its fulcrum placed ${loadArmCm} cm from a ${loadN} N boulder (load arm = ${loadArmCm} cm) and ${effortArmCm} cm from the worker's hands (effort arm = ${effortArmCm} cm). What minimum effort is needed to lift the boulder?`,
            options,
            answer,
            explanation: `By the Principle of Moments: Effort × Effort arm = Load × Load arm ⇒ Effort × ${effortArmCm} = ${loadN} × ${loadArmCm} ⇒ Effort = ${effortN} N, with Mechanical Advantage = ${effortArmCm}/${loadArmCm} = ${ma}.`
          };
        }

        const tools = [
          {
            tool: "a wheelbarrow carrying bricks (wheel axle at front, bricks in middle tray, handles lifted at back)",
            panel: "Type Y — Class II lever (Load between Fulcrum and Effort, always MA > 1)",
            key: "II"
          },
          {
            tool: "a nutcracker cracking a hard walnut placed between the front hinge and the handles",
            panel: "Type Y — Class II lever (Load between Fulcrum and Effort, always MA > 1)",
            key: "II"
          },
          {
            tool: "a pair of scissors or pliers (pivot screw between the handles and cutting blades/jaws)",
            panel: "Type X — Class I lever (Fulcrum between Load and Effort)",
            key: "I"
          },
          {
            tool: "a playground seesaw (central pivot supporting two children at opposite ends)",
            panel: "Type X — Class I lever (Fulcrum between Load and Effort)",
            key: "I"
          },
          {
            tool: "a pair of tweezers, ice tongs, or sugar tongs squeezed in the middle to grip an object at the tip",
            panel: "Type Z — Class III lever (Effort between Fulcrum and Load, always MA < 1)",
            key: "III"
          }
        ];

        const chosen = h.pick(tools);
        const allChoices = [
          "Type X — Class I lever (Fulcrum between Load and Effort)",
          "Type Y — Class II lever (Load between Fulcrum and Effort, always MA > 1)",
          "Type Z — Class III lever (Effort between Fulcrum and Load, always MA < 1)",
          "Single fixed pulley (MA = 1, no lever arms)"
        ];
        const { options, answer } = h.makeOptions(
          chosen.panel,
          allChoices.filter((c) => c !== chosen.panel)
        );

        return {
          question: `Referring to the lever diagram below, which lever type correctly represents ${chosen.tool}?`,
          figureSvg: renderLeversSvg(chosen.key),
          options,
          answer,
          explanation: `In ${chosen.tool}, the arrangement matches ${chosen.panel}.`
        };
      },

      // Template 7: Pulley System Effort & Rope Displacement Calculations
      function (h) {
        const isMovable = h.randInt(0, 1) === 1;
        const loadN = h.pick([120, 160, 200, 240, 300]);
        const liftM = h.pick([2, 3, 4]);

        if (isMovable) {
          const effortN = loadN / 2;
          const ropePullM = liftM * 2;
          const correct = `Effort = ${effortN} N, and ${ropePullM} m of rope must be pulled up`;
          const { options, answer } = h.makeOptions(correct, [
            `Effort = ${effortN} N, and ${liftM} m of rope must be pulled up`,
            `Effort = ${loadN} N, and ${liftM} m of rope must be pulled up`,
            `Effort = ${loadN * 2} N, and ${liftM / 2} m of rope must be pulled up`
          ]);
          return {
            question: `Using an ideal (weightless, frictionless) SINGLE MOVABLE pulley (Pulley Q in the diagram), a worker lifts a load of ${loadN} N vertically by ${liftM} m. Find the effort required and the length of free rope pulled:`,
            figureSvg: renderPulleysSvg(),
            options,
            answer,
            explanation: `A single movable pulley has ideal MA = 2, so Effort E = Load / 2 = ${loadN} / 2 = ${effortN} N. By work conservation (E × d_E = L × d_L), raising the load by ${liftM} m requires pulling 2 × ${liftM} m = ${ropePullM} m of rope.`
          };
        }

        const correct = `Effort = ${loadN} N downward, and ${liftM} m of rope is pulled (MA = 1, changes direction of force)`;
        const { options, answer } = h.makeOptions(correct, [
          `Effort = ${loadN / 2} N downward, and ${liftM * 2} m of rope is pulled (MA = 2)`,
          `Effort = ${loadN / 2} N downward, and ${liftM} m of rope is pulled`,
          `Effort = ${loadN * 2} N downward, and ${liftM} m of rope is pulled`
        ]);
        return {
          question: `Using an ideal (frictionless) SINGLE FIXED pulley (Pulley P in the diagram), a worker lifts a bucket of weight ${loadN} N upward by ${liftM} m. What downward effort and rope pull distance are required?`,
          figureSvg: renderPulleysSvg(),
          options,
          answer,
          explanation: `A single fixed pulley has ideal MA = 1: Effort = Load = ${loadN} N, and rope pulled = ${liftM} m. Its mechanical benefit is reversing the direction of force so you pull conveniently downward.`
        };
      }
    ]
  });
})();
