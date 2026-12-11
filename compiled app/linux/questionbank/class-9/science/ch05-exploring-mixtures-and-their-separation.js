(() => {
  /**
   * Renders a labeled Separating Funnel SVG for separating two immiscible liquids (e.g., kerosene/oil & water):
   * A = Stopper, B = Upper lighter liquid layer (oil/kerosene), C = Lower denser liquid layer (water), D = Stopcock.
   */
  function renderSeparatingFunnelSvg(highlightKey = null) {
    const badge = (key, x, y) => {
      const active = highlightKey === key;
      const fill = active ? "#dc2626" : "#1e293b";
      const r = active ? 11 : 9.5;
      const ring = active
        ? `<circle cx="${x}" cy="${y}" r="${r + 3.5}" fill="none" stroke="#fca5a5" stroke-width="2.5" />`
        : "";
      return `
        ${ring}
        <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" />
        <text x="${x}" y="${y + 3.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">${key}</text>
      `;
    };

    return `
      <svg viewBox="0 0 410 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Separating funnel diagram showing two immiscible liquid layers B and C and stopcock D">
        <rect x="0" y="0" width="410" height="265" fill="#ffffff" rx="8" />
        <text x="205" y="19" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Separation of Two Immiscible Liquids (Separating Funnel)</text>

        <!-- Stopper (A) -->
        <polygon points="194,30 216,30 213,44 197,44" fill="#64748b" stroke="#334155" stroke-width="1.5" />

        <!-- Upper Lighter Liquid Layer (B - Oil / Kerosene) -->
        <path d="M 152 84 Q 205 84 258 84 L 246 122 L 164 122 Z" fill="#fde047" opacity="0.88" />

        <!-- Lower Denser Liquid Layer (C - Water) -->
        <path d="M 164 122 L 246 122 L 210 186 L 200 186 Z" fill="#93c5fd" opacity="0.88" />

        <!-- Glass Funnel Body Outline -->
        <path d="M 197 44 L 197 56 Q 144 68 152 88 L 200 186 L 200 236 L 210 236 L 210 186 L 258 88 Q 266 68 213 56 L 213 44 Z" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />

        <!-- Interface line -->
        <line x1="164" y1="122" x2="246" y2="122" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4 2" />

        <!-- Stopcock Valve (D) -->
        <rect x="190" y="198" width="30" height="10" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.4" />
        <circle cx="205" cy="203" r="4" fill="#e2e8f0" />

        <!-- Pointer lines -->
        <line x1="215" y1="36" x2="310" y2="36" stroke="#475569" stroke-width="1.4" />
        <line x1="250" y1="102" x2="310" y2="102" stroke="#475569" stroke-width="1.4" />
        <line x1="226" y1="154" x2="310" y2="154" stroke="#475569" stroke-width="1.4" />
        <line x1="220" y1="203" x2="310" y2="203" stroke="#475569" stroke-width="1.4" />

        ${badge("A", 322, 36)}
        ${badge("B", 322, 102)}
        ${badge("C", 322, 154)}
        ${badge("D", 322, 203)}
      </svg>
    `;
  }

  /**
   * Renders a Paper Chromatography Jar SVG:
   * Shows filter paper strip, pencil baseline above water/solvent level, and separated dye spots P (lower) & Q (higher).
   */
  function renderChromatographySvg() {
    return `
      <svg viewBox="0 0 410 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paper chromatography setup showing solvent level, pencil baseline, and separated dye spots P and Q">
        <rect x="0" y="0" width="410" height="250" fill="#ffffff" rx="8" />
        <text x="205" y="19" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Paper Chromatography of Black Ink Dyes</text>

        <!-- Glass Jar -->
        <rect x="125" y="38" width="130" height="192" rx="6" fill="#f8fafc" stroke="#334155" stroke-width="2.2" />
        <!-- Lid / Glass Rod -->
        <rect x="116" y="34" width="148" height="7" rx="3" fill="#475569" />

        <!-- Solvent (Water) at Bottom -->
        <rect x="127" y="194" width="126" height="34" rx="4" fill="#bae6fd" />
        <line x1="127" y1="194" x2="253" y2="194" stroke="#0284c7" stroke-width="1.8" />
        <text x="86" y="212" font-size="9.8" font-weight="600" text-anchor="end" fill="#0369a1">Solvent (Water)</text>
        <line x1="90" y1="209" x2="132" y2="205" stroke="#0369a1" stroke-width="1.2" />

        <!-- Filter Paper Strip -->
        <rect x="165" y="42" width="50" height="170" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6" />
        <!-- Wetted Solvent Front region -->
        <rect x="166" y="72" width="48" height="139" fill="#f0f9ff" />
        <line x1="166" y1="72" x2="214" y2="72" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3 2" />
        <text x="275" y="75" font-size="9.8" font-weight="600" fill="#0369a1">Solvent front</text>
        <line x1="214" y1="72" x2="270" y2="72" stroke="#475569" stroke-width="1.2" />

        <!-- Pencil Baseline (above solvent!) -->
        <line x1="166" y1="180" x2="214" y2="180" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 2" />
        <circle cx="190" cy="180" r="3" fill="none" stroke="#64748b" stroke-width="1.2" />
        <text x="275" y="183" font-size="9.8" font-weight="600" fill="#334155">Pencil baseline</text>
        <line x1="214" y1="180" x2="270" y2="180" stroke="#475569" stroke-width="1.2" />

        <!-- Lower Less-Soluble Dye Spot P -->
        <circle cx="190" cy="140" r="6.5" fill="#ef4444" />
        <text x="275" y="143" font-size="10" font-weight="700" fill="#b91c1c">Spot P (less soluble)</text>
        <line x1="198" y1="140" x2="270" y2="140" stroke="#475569" stroke-width="1.2" />

        <!-- Higher More-Soluble Dye Spot Q -->
        <circle cx="190" cy="96" r="6.5" fill="#2563eb" />
        <text x="275" y="99" font-size="10" font-weight="700" fill="#1d4ed8">Spot Q (more soluble)</text>
        <line x1="198" y1="96" x2="270" y2="96" stroke="#475569" stroke-width="1.2" />
      </svg>
    `;
  }

  /**
   * Renders a Tyndall Effect Comparison SVG:
   * Flashlight beam passing through Beaker 1 (True Solution - invisible path) vs Beaker 2 (Colloid - visible glowing cone).
   */
  function renderTyndallSvg() {
    return `
      <svg viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tyndall effect comparison showing light beam invisible in Beaker X (true solution) and visible in Beaker Y (colloid)">
        <rect x="0" y="0" width="430" height="220" fill="#ffffff" rx="8" />
        <text x="215" y="19" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Testing the Tyndall Effect with a Beam of Light</text>

        <!-- Torch / Flashlight on Left -->
        <rect x="18" y="106" width="44" height="22" rx="4" fill="#334155" />
        <polygon points="62,106 74,100 74,134 62,128" fill="#475569" />
        <!-- Light rays in air -->
        <polygon points="74,104 126,104 126,130 74,130" fill="#fef08a" opacity="0.45" />

        <!-- Beaker X: True Solution (Copper sulphate / Salt water) - NO scattering -->
        <rect x="126" y="72" width="90" height="106" rx="4" fill="none" stroke="#1e293b" stroke-width="2.2" />
        <rect x="128" y="90" width="86" height="86" fill="#dbeafe" opacity="0.7" />
        <text x="171" y="198" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Beaker X</text>
        <text x="171" y="211" font-size="9.2" text-anchor="middle" fill="#64748b">(Beam path NOT visible)</text>

        <!-- Light beam between Beaker X and Beaker Y -->
        <polygon points="216,104 274,104 274,130 216,130" fill="#fef08a" opacity="0.45" />

        <!-- Beaker Y: Colloid (Milk + water) - STRONG Tyndall scattering -->
        <rect x="274" y="72" width="94" height="106" rx="4" fill="none" stroke="#1e293b" stroke-width="2.2" />
        <rect x="276" y="90" width="90" height="86" fill="#f1f5f9" />
        <!-- Visible scattered light beam inside Beaker Y! -->
        <polygon points="276,103 366,98 366,136 276,131" fill="#fde047" stroke="#eab308" stroke-width="1" />
        <!-- Scattering colloidal particles -->
        <circle cx="296" cy="115" r="2" fill="#ca8a04" />
        <circle cx="318" cy="122" r="2" fill="#ca8a04" />
        <circle cx="336" cy="112" r="2" fill="#ca8a04" />
        <circle cx="352" cy="120" r="2" fill="#ca8a04" />
        <text x="321" y="198" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0f172a">Beaker Y</text>
        <text x="321" y="211" font-size="9.2" text-anchor="middle" fill="#b45309">(Bright beam path visible!)</text>

        <!-- Outgoing beam -->
        <polygon points="368,99 412,96 412,138 368,135" fill="#fef08a" opacity="0.45" />
      </svg>
    `;
  }

  NCERTQuiz.registerChapter({
    classLevel: "Class 9",
    subjectId: "science",
    chapter: "Ch 5: Exploring Mixtures and Their Separation",
    questions: [
      // --- 5.1 How Can We Classify Mixtures? ---
      {
        question: "In chemistry, what distinguishes a 'pure substance' from a 'mixture'?",
        options: [
          "A pure substance consists of a single type of particle (element or compound) with fixed composition and invariant properties, whereas a mixture contains two or more pure substances physically combined in variable proportions that can be separated by physical methods",
          "Anything labelled '100% pure' on a grocery packet—such as milk, ghee, or mineral water—is a chemically pure substance",
          "A mixture always has a fixed chemical formula and can only be separated by electrolysis",
          "Pure substances are always heterogeneous, whereas mixtures are always homogeneous"
        ],
        answer: 0,
        explanation: "Chemically, milk (water + fats + proteins) and air (N₂ + O₂ + Ar + CO₂) are mixtures! A pure substance (like pure water H₂O, sodium chloride NaCl, or iron Fe) consists of a single chemical species with constant composition."
      },
      {
        question: "How are mixtures broadly classified into 'homogeneous' and 'heterogeneous' mixtures?",
        options: [
          "Homogeneous mixtures contain only solids, whereas heterogeneous mixtures contain only liquids",
          "Homogeneous mixtures have a uniform composition throughout with no visible boundary of separation (e.g., salt in water, air, brass); Heterogeneous mixtures have non-uniform composition with physically distinct parts or boundaries (e.g., sand in water, oil in water, iron filings + sulphur)",
          "Homogeneous mixtures settle down on standing, whereas heterogeneous mixtures never settle",
          "Homogeneous mixtures can be separated by hand-picking, whereas heterogeneous mixtures cannot be separated at all"
        ],
        answer: 1,
        explanation: "Homogeneous mixtures (true solutions) have uniform composition throughout every sample, while heterogeneous mixtures (suspensions, colloids, coarse mixtures) possess non-uniform composition or distinct phases."
      },
      {
        question: "Why is 'brass' (approximately 30% zinc and 70% copper) classified as a homogeneous mixture (alloy) rather than a chemical compound?",
        options: [
          "Because zinc and copper lose all their metallic properties in brass",
          "Because brass is a liquid suspension at room temperature",
          "Because it exhibits the properties of its constituent metals and can have slightly variable composition, even though its components cannot be separated by simple mechanical hand-picking",
          "Because brass shows the Tyndall effect when light shines on it"
        ],
        answer: 2,
        explanation: "Alloys are homogeneous solid-in-solid mixtures of metals (or a metal and non-metal). They are considered mixtures because they retain the properties of their constituents and can vary in composition."
      },

      // --- 5.2 Solutions (Concentration, Expressing Concentration, Solubility) ---
      {
        question: "Which of the following correctly identifies the 'solute' and 'solvent' in (i) tincture of iodine and (ii) aerated soda water?",
        options: [
          "(i) Solute: alcohol, Solvent: iodine; (ii) Solute: water, Solvent: CO₂",
          "(i) Solute: water, Solvent: iodine; (ii) Solute: oxygen, Solvent: alcohol",
          "(i) Both are pure compounds without any solute or solvent",
          "(i) Tincture of iodine — Solute: solid iodine, Solvent: liquid alcohol; (ii) Soda water — Solute: carbon dioxide gas, Solvent: liquid water"
        ],
        answer: 3,
        explanation: "The solvent is the component that dissolves the other component (usually present in larger amount), and the solute is the dissolved component. Tincture of iodine is solid iodine dissolved in ethyl alcohol; aerated drinks have CO₂ gas dissolved in water."
      },
      {
        question: "Which set of properties is TRUE for every true solution (such as sugar or common salt dissolved in water)?",
        options: [
          "Homogeneous mixture; solute particle diameter < 1 nm (10⁻⁹ m); particles cannot be separated by filtration, do NOT settle on standing (stable), and do NOT scatter a beam of light",
          "Heterogeneous mixture; particle diameter > 100 nm; particles settle down within minutes",
          "Solute particles are visible to the naked eye and trapped by ordinary filter paper",
          "Shows a bright Tyndall cone whenever a torch shines through it"
        ],
        answer: 0,
        explanation: "True solutions have molecular/ionic solute particles smaller than 1 nm. Because they are so tiny, they do not scatter visible light, pass right through filter paper, and never settle down under gravity."
      },
      {
        question: "What is a 'saturated solution' at a given temperature, and what happens if a hot saturated solution of a solid salt is cooled slowly?",
        options: [
          "A solution containing zero solute; cooling makes it dissolve even more solute",
          "A solution in which no more solute can be dissolved at that given temperature; when cooled, solubility generally decreases so excess dissolved solute separates out as pure crystals",
          "A solution that boils at 0°C; cooling turns the salt into a gas",
          "A heterogeneous suspension of sand in water"
        ],
        answer: 1,
        explanation: "At any fixed temperature, a solvent can dissolve only up to a maximum limit of solute (its solubility). Cooling a saturated solid-in-liquid solution reduces solubility, causing the extra solute to crystallize out."
      },
      {
        question: "Which three standard formulas are commonly used to express the concentration of a solution?",
        options: [
          "Mass / Time, Volume × Density, and Solute × Solvent",
          "Only (Mass of solvent / Mass of solute) × 100",
          "(i) Mass by mass % = (Mass of solute / Mass of solution) × 100; (ii) Mass by volume % = (Mass of solute / Volume of solution) × 100; (iii) Volume by volume % = (Volume of solute / Volume of solution) × 100",
          "(Mass of solute / Mass of solvent ONLY) × 100, ignoring solute mass in the denominator"
        ],
        answer: 2,
        explanation: "Notice the denominator in all three percentage concentration expressions is always the total SOLUTION (solute + solvent), never the solvent alone! In contrast, 'solubility' is expressed per 100 g of SOLVENT at a specified temperature."
      },
      {
        question: "How does increasing temperature affect the solubility of (i) most solid salts in water versus (ii) gases (like O₂ or CO₂) in water?",
        options: [
          "Solubility of both solids and gases always decreases on heating",
          "Solubility of solids decreases on heating, whereas solubility of gases increases on heating",
          "Temperature has no effect on solubility of either solids or gases",
          "Solubility of most solids in water INCREASES with temperature, whereas solubility of gases in water DECREASES as temperature rises (which is why warm soda goes flat faster and cold water holds more dissolved oxygen for fish)"
        ],
        answer: 3,
        explanation: "Heating generally helps dissolve more solid solute in water, whereas gases escape from warm liquids (solubility of gases in liquids decreases with increasing temperature and increases with higher pressure)."
      },

      // --- 5.3 Methods of Separation: Crystallization, Distillation, Paper Chromatography ---
      {
        question: "Why is 'crystallization' considered a better technique than 'simple evaporation to dryness' for obtaining pure solid sugar or pure copper sulphate from its solution?",
        options: [
          "During evaporation to dryness, some solids decompose or char (like sugar) upon strong heating, and soluble impurities remain behind contaminating the solid—whereas crystallization yields pure crystals leaving impurities in the mother liquor",
          "Evaporation cannot remove water at any temperature",
          "Crystallization turns copper sulphate into copper metal without heating",
          "Crystallization works only on immiscible liquids like oil and water"
        ],
        answer: 0,
        explanation: "Crystallization purifies solids (such as salt from sea water or pure alum/copper sulphate from impure samples) without charring heat-sensitive solids and leaves soluble impurities dissolved in the remaining solution."
      },
      {
        question: "When do we use 'simple distillation' versus 'fractional distillation' to separate miscible liquids?",
        options: [
          "Simple distillation is for immiscible liquids; Fractional distillation is for insoluble sand",
          "Simple distillation separates miscible liquids that boil without decomposition and have a large difference in boiling points (≥ 25 K, e.g., acetone 329 K & water 373 K); Fractional distillation (using a fractionating column packed with glass beads) separates miscible liquids whose boiling points differ by LESS than 25 K",
          "Simple distillation uses filter paper; Fractional distillation uses a magnet",
          "Fractional distillation works only when all liquids have the exact same boiling point"
        ],
        answer: 1,
        explanation: "In fractional distillation, glass beads in the fractionating column provide surface area for repeated cooling/condensation of the less volatile vapour and re-vaporization of the more volatile liquid—essential for petroleum refining and separating air gases (after liquefaction)."
      },
      {
        question: "Study the paper chromatography setup for separating dyes in black ink. Why must the baseline be drawn in PENCIL (not pen) and kept slightly ABOVE the water/solvent level, and why does Spot Q rise higher than Spot P?",
        figureSvg: renderChromatographySvg(),
        options: [
          "Pen ink makes water boil; Spot Q is heavier and less soluble than Spot P",
          "Pencil graphite dissolves in water to push the ink up; Spot P is more soluble in water than Spot Q",
          "Pencil graphite is insoluble so it will not interfere, and keeping the ink spot above the solvent prevents it from washing directly into the pool; Spot Q is MORE soluble in the rising mobile solvent than Spot P, so Q travels faster and higher up the paper",
          "Both spots P and Q have identical solubility in water"
        ],
        answer: 2,
        explanation: "Chromatography separates solutes dissolved in the same solvent based on differential solubility in the moving solvent (mobile phase) vs adsorption on the filter paper (stationary phase). A more soluble dye component rises faster and reaches a higher position (Spot Q)."
      },
      {
        question: "Which of the following is NOT a real-world application of chromatography?",
        options: [
          "Separating natural pigments from plant/flower extracts",
          "Separating amino acids or coloured components of dyes",
          "Detecting drugs or banned substances in blood/urine samples",
          "Separating iron pins from dry river sand using a bar magnet"
        ],
        answer: 3,
        explanation: "Chromatography ('kroma' = colour) is widely used to separate dye components, natural pigments from colours/leaves, and drugs from blood. Iron pins and sand are separated simply by magnetic separation."
      },

      // --- 5.4 Separating Heterogeneous Mixtures: Immiscible Liquids, Sublimation, Suspensions, Colloids ---
      {
        question: "Look at the separating funnel diagram containing a mixture of kerosene oil and water left undisturbed. Identify layers B and C, the underlying principle, and which liquid is drained out first when stopcock D is opened:",
        figureSvg: renderSeparatingFunnelSvg(),
        options: [
          "Principle: difference in densities of immiscible liquids; Layer B is lighter kerosene oil and Layer C is denser water — opening stopcock D drains out the bottom water layer (C) first",
          "Principle: difference in boiling points; Layer B is water and Layer C is kerosene oil — kerosene drains out first",
          "Principle: sublimation; both layers mix uniformly when stopcock D opens",
          "Principle: centrifugation; Layer B is solid salt and Layer C is steam"
        ],
        answer: 0,
        explanation: "Immiscible liquids separate into distinct layers according to their densities. Denser water settles at the bottom (Layer C) and less dense oil/kerosene floats on top (Layer B). Opening stopcock D drains out the denser bottom liquid cleanly."
      },
      {
        question: "In a blast furnace during the extraction of iron from its ore, how is molten iron separated from lighter molten slag?",
        options: [
          "By paper chromatography",
          "Using the same density-layering principle as a separating funnel: lighter molten slag floats as a separate top layer above the heavier molten iron at the bottom, allowing each to be tapped off separately",
          "By filtering molten iron through ordinary cellulose filter paper",
          "By subliming iron directly into iron vapour"
        ],
        answer: 1,
        explanation: "Applications of separating immiscible liquids by density include separating oil and water in a separating funnel and tapping off lighter molten slag floating atop denser molten iron at the bottom of a blast furnace."
      },
      {
        question: "A mixture contains common salt (sodium chloride) and ammonium chloride. Which method cleanly separates them, and which other substances show the same property as ammonium chloride?",
        options: [
          "Filtration in water — chalk, sand, and sugar also sublime",
          "Separating funnel — water, cooking oil, and mercury also sublime",
          "Sublimation — heating causes volatile ammonium chloride to change directly from solid to vapour (and deposit back on the cool inverted funnel wall), leaving non-sublimable common salt behind; Camphor, naphthalene, anthracene, and dry ice/iodine also sublime",
          "Magnetic separation — ammonium chloride is strongly attracted to magnets"
        ],
        answer: 2,
        explanation: "Sublimation separates a sublimable volatile solid (ammonium chloride, camphor, naphthalene, anthracene, iodine) from a non-sublimable impurity (like NaCl or sand) because the sublimable solid transitions directly between solid and gas without melting."
      },
      {
        question: "Which set of properties characterizes a 'suspension' (such as chalk powder, muddy clay, or wheat flour stirred in water)?",
        options: [
          "Homogeneous mixture; particles < 1 nm; completely transparent and never settles",
          "Homogeneous alloy; particles pass through filter paper and never scatter light",
          "Pure compound with fixed boiling point",
          "Heterogeneous mixture; solute particles are large (> 100 nm, visible to the naked eye); unstable (particles settle down when left undisturbed); can be separated by ordinary filtration; scatters light while particles are suspended (stops once fully settled)"
        ],
        answer: 3,
        explanation: "A suspension is an unstable heterogeneous mixture whose large insoluble particles (> 100 nm) remain suspended temporarily, scatter light while floating, settle down under gravity on standing (sedimentation), and are easily trapped by filter paper."
      },
      {
        question: "Why does a 'colloidal solution' (colloid, such as milk or starch in water) appear homogeneous to the naked eye even though it is actually a HETEROGENEOUS mixture, and how can its dispersed particles be separated?",
        options: [
          "Colloidal particles have intermediate size (1 nm to 100 nm): too small to see individually or trap with ordinary filter paper and stable enough not to settle on standing, yet large enough to form two phases (dispersed phase + dispersion medium); they are separated by CENTRIFUGATION",
          "Colloidal particles are smaller than 0.01 nm and can be separated by simple decantation",
          "Colloids settle down within 5 seconds and are separated by hand-picking",
          "Colloids are pure chemical elements that cannot be separated by any technique"
        ],
        answer: 0,
        explanation: "Colloids have particle sizes between 1 nm and 100 nm—stable under normal gravity and able to pass through ordinary filter paper. Spinning rapidly in a centrifuge (centrifugation, e.g., separating butter/cream from milk) forces denser particles down and lighter particles to the top."
      },
      {
        question: "In any colloid, the solute-like component is called the 'dispersed phase' and the solvent-like medium is called the 'dispersion medium'. Match the colloid types correctly:",
        options: [
          "Fog: solid in gas; Smoke: liquid in gas; Milk: gas in liquid",
          "Fog/Clouds (Aerosol): liquid dispersed in gas; Smoke (Aerosol): solid dispersed in gas; Milk/Face cream (Emulsion): liquid dispersed in liquid; Shaving cream (Foam): gas dispersed in liquid",
          "Butter (Gel): gas in gas; Cheese: gas in solid",
          "Milk is a true solution with no dispersed phase"
        ],
        answer: 1,
        explanation: "Colloids are classified by the physical states of dispersed phase and dispersion medium: liquid-in-gas = aerosol (fog, mist, clouds); solid-in-gas = aerosol (smoke, automobile exhaust); liquid-in-liquid = emulsion (milk, face cream); liquid-in-solid = gel (jelly, cheese, butter)."
      },

      // --- 5.5 Tyndall Effect ---
      {
        question: "Examine the light-beam experiment diagram below. Beaker X contains copper sulphate solution and Beaker Y contains a mixture of water and milk. Why is the path of the light beam clearly visible inside Beaker Y but invisible inside Beaker X?",
        figureSvg: renderTyndallSvg(),
        options: [
          "Beaker X absorbs 100% of all light and turns black, whereas Beaker Y generates its own laser light",
          "Beaker X is a colloid and Beaker Y is a pure element",
          "Beaker Y is a colloid (milk) whose 1–100 nm fat/protein particles are large enough to scatter the beam of light (Tyndall effect), whereas Beaker X is a true solution whose < 1 nm ions are too small to scatter visible light",
          "Glass walls of Beaker X block light from entering"
        ],
        answer: 2,
        explanation: "Scattering of a beam of light by colloidal particles making the path of light visible is called the Tyndall effect (discovered by John Tyndall). True solutions (< 1 nm particles) do not show the Tyndall effect."
      },
      {
        question: "Which everyday natural phenomenon is a classic demonstration of the Tyndall effect?",
        options: [
          "Salt dissolving faster in hot water than in cold water",
          "Iron rusting in moist air",
          "Ice melting into liquid water at 0°C",
          "Sunlight passing through the canopy of a dense forest (where tiny water droplets in mist/fog act as colloidal particles dispersed in air) or a fine beam of sunlight entering a dusty/smoky room through a small hole"
        ],
        answer: 3,
        explanation: "In a misty forest canopy or a dusty room, microscopic water droplets (mist) or dust/smoke particles suspended in air act as colloidal aerosols that scatter incoming sunbeams, making the shafts of light dramatically visible."
      }
    ],

    templates: [
      // Template 1: Concentration of Solution Calculations — Mass by Mass % (m/m) and Mass by Volume % (m/V)
      function (h) {
        const isMassByMass = h.randInt(0, 1) === 0;
        if (isMassByMass) {
          // Pick pairs where solute / (solute + solvent) * 100 gives a clean number!
          const [solute, solvent] = h.pick([
            [20, 180], // 20/200 = 10%
            [30, 170], // 30/200 = 15%
            [40, 160], // 40/200 = 20%
            [50, 200], // 50/250 = 20%
            [25, 225], // 25/250 = 10%
            [40, 360], // 40/400 = 10%
            [60, 240], // 60/300 = 20%
            [45, 255], // 45/300 = 15%
            [50, 150], // 50/200 = 25%
            [36, 144]  // 36/180 = 20%
          ]);
          const subst = h.pick(["common salt (NaCl)", "sugar", "potassium nitrate", "urea"]);
          const totalMass = solute + solvent;
          const pct = (solute / totalMass) * 100;
          const wrongTrap = Number(((solute / solvent) * 100).toFixed(1)); // common mistake: dividing by solvent!

          const { options, answer } = h.makeOptions(
            `${pct}%`,
            [`${wrongTrap}%`, `${pct + 5}%`, `${Math.max(2, pct - 5)}%`, `${(totalMass / solute).toFixed(1)}%`]
          );

          return {
            question: `A solution contains ${solute} g of ${subst} dissolved in ${solvent} g of water. Calculate the concentration in terms of mass by mass percentage of the solution.`,
            options,
            answer,
            explanation: `Mass of solution = Mass of solute + Mass of solvent = ${solute} g + ${solvent} g = ${totalMass} g. Mass % = (${solute} / ${totalMass}) × 100 = ${pct}%.`
          };
        }

        // Reverse problem: How many grams of solute & water are needed to prepare M g of P% (m/m) solution?
        const totalMass = h.pick([200, 250, 300, 400, 500]);
        const pct = h.pick([10, 15, 20, 25]);
        const soluteMass = (totalMass * pct) / 100;
        const waterMass = totalMass - soluteMass;

        const correct = `${soluteMass} g solute and ${waterMass} g water`;
        const { options, answer } = h.makeOptions(correct, [
          `${soluteMass} g solute and ${totalMass} g water`,
          `${waterMass} g solute and ${soluteMass} g water`,
          `${pct} g solute and ${totalMass - pct} g water`
        ]);

        return {
          question: `To prepare ${totalMass} g of a ${pct}% (mass by mass) glucose solution in the laboratory, what masses of glucose (solute) and water (solvent) are required?`,
          options,
          answer,
          explanation: `Mass of glucose = (${pct} / 100) × ${totalMass} g = ${soluteMass} g. Mass of water = Total mass - Mass of glucose = ${totalMass} g - ${soluteMass} g = ${waterMass} g.`
        };
      },

      // Template 2: Solubility Calculation (g of solute per 100 g of solvent at temperature T)
      function (h) {
        const tempK = h.pick([293, 298, 313, 333]);
        const solubilityPer100 = h.pick([32, 36, 40, 45, 50, 62]); // g per 100 g water
        const waterFactor = h.pick([0.5, 1.5, 2, 2.5]); // 50 g, 150 g, 200 g, 250 g water
        const waterMass = 100 * waterFactor;
        const maxSolute = solubilityPer100 * waterFactor;

        const askSolubility = h.randInt(0, 1) === 0;
        if (askSolubility) {
          const { options, answer } = h.makeOptions(
            `${solubilityPer100} g per 100 g water`,
            [
              `${maxSolute} g per 100 g water`,
              `${((maxSolute / (maxSolute + waterMass)) * 100).toFixed(1)} g per 100 g water`,
              `${solubilityPer100 + 10} g per 100 g water`
            ]
          );
          return {
            question: `At ${tempK} K, a maximum of ${maxSolute} g of potassium chloride dissolves in ${waterMass} g of water to form a saturated solution. What is the solubility of potassium chloride in water at ${tempK} K?`,
            options,
            answer,
            explanation: `Solubility is the maximum mass of solute that dissolves in 100 g of solvent at ${tempK} K = (${maxSolute} g / ${waterMass} g) × 100 g = ${solubilityPer100} g per 100 g water.`
          };
        }

        const { options, answer } = h.makeOptions(
          `${maxSolute} g`,
          [`${solubilityPer100} g`, `${maxSolute + 18} g`, `${waterMass - solubilityPer100} g`]
        );
        return {
          question: `The solubility of sodium chloride in water at ${tempK} K is ${solubilityPer100} g per 100 g of water. What mass of sodium chloride is needed to produce a saturated solution in ${waterMass} g of water at ${tempK} K?`,
          options,
          answer,
          explanation: `100 g of water requires ${solubilityPer100} g of salt, so ${waterMass} g of water requires (${solubilityPer100} / 100) × ${waterMass} = ${maxSolute} g.`
        };
      },

      // Template 3: Choose the Best Separation Technique for a Given Mixture
      function (h) {
        const mixtures = [
          {
            mix: "pure copper sulphate (or alum) crystals from an impure aqueous solution",
            method: "Crystallization",
            why: "Crystallization separates a pure solid as crystals from its hot concentrated solution while leaving soluble impurities behind and avoiding thermal decomposition."
          },
          {
            mix: "acetone (b.p. 329 K) and water (b.p. 373 K) — two miscible liquids with a boiling-point difference of 44 K (≥ 25 K)",
            method: "Simple distillation",
            why: "Miscible liquids that boil without decomposition and differ in boiling points by 25 K or more are separated by simple distillation."
          },
          {
            mix: "different gaseous components of air (after liquefaction) or petrol and diesel fractions from crude petroleum (miscible liquids with boiling points differing by < 25 K)",
            method: "Fractional distillation",
            why: "Miscible liquids with close boiling points (< 25 K apart) require fractional distillation using a fractionating column."
          },
          {
            mix: "individual coloured dye pigments present together in black fountain-pen ink (or chlorophyll pigments from spinach extract)",
            method: "Paper chromatography",
            why: "Chromatography separates solutes dissolved in the same solvent according to their different solubilities in the rising mobile solvent."
          },
          {
            mix: "mustard oil (or kerosene) mixed with water — two immiscible liquids of different densities",
            method: "Separating funnel",
            why: "Immiscible liquids form distinct layers based on density in a separating funnel, allowing the denser bottom layer to be drained off via the stopcock."
          },
          {
            mix: "camphor (or ammonium chloride / naphthalene) mixed with non-volatile common salt (NaCl)",
            method: "Sublimation",
            why: "Camphor/ammonium chloride sublimes directly from solid to vapour upon gentle heating and solidifies on the cooled inverted funnel, leaving common salt behind."
          },
          {
            mix: "butter (or cream) from milk / curd — a stable colloidal emulsion whose particles pass through filter paper",
            method: "Centrifugation",
            why: "Spinning rapidly in a centrifuge forces denser components outward/downward while lighter cream/butter collects near the top."
          }
        ];

        const chosen = h.pick(mixtures);
        const distractors = mixtures.filter((m) => m.method !== chosen.method).map((m) => m.method);
        const { options, answer } = h.makeOptions(chosen.method, h.shuffle(distractors));

        return {
          question: `Which separation technique is most appropriate to separate ${chosen.mix}?`,
          options,
          answer,
          explanation: chosen.why
        };
      },

      // Template 4: Classify Mixture into True Solution vs Colloid vs Suspension (+ Tyndall Effect & Stability)
      function (h) {
        const samples = [
          {
            sample: "copper sulphate (or common salt / sugar) completely dissolved in water",
            category: "True solution — homogeneous, particle size < 1 nm, stable, and does NOT show the Tyndall effect",
            expl: "Dissolved ions/molecules (< 1 nm) form a transparent homogeneous true solution that neither settles nor scatters light."
          },
          {
            sample: "milk (or starch solution / fog / blood / soap lather)",
            category: "Colloid — heterogeneous (looks homogeneous), particle size 1–100 nm, stable on standing, and SHOWS the Tyndall effect",
            expl: "Colloidal particles (1–100 nm) do not settle down under gravity, cannot be separated by ordinary filtration, and strongly scatter a beam of light (Tyndall effect)."
          },
          {
            sample: "fine chalk powder (or muddy clay / slaked lime) stirred into water",
            category: "Suspension — heterogeneous, particle size > 100 nm, unstable (settles on standing), and separable by ordinary filtration",
            expl: "Insoluble particles > 100 nm form an unstable heterogeneous suspension that settles under gravity and can be filtered out using filter paper."
          }
        ];

        const chosen = h.pick(samples);
        const wrong = [
          ...samples.filter((s) => s.category !== chosen.category).map((s) => s.category),
          "Pure chemical compound — fixed chemical formula, separable only by electrolysis"
        ];
        const { options, answer } = h.makeOptions(chosen.category, wrong);

        return {
          question: `How is a mixture of ${chosen.sample} classified, and what are its key properties?`,
          options,
          answer,
          explanation: chosen.expl
        };
      },

      // Template 5: Dynamic Separating Funnel Diagram Questions (A, B, C, D)
      function (h) {
        const pairs = [
          { light: "kerosene oil (density ~0.80 g/cm³)", heavy: "water (density 1.00 g/cm³)" },
          { light: "mustard oil (density ~0.91 g/cm³)", heavy: "water (density 1.00 g/cm³)" },
          { light: "water (density 1.00 g/cm³)", heavy: "carbon tetrachloride / chloroform (density ~1.5 g/cm³)" }
        ];
        const pair = h.pick(pairs);
        const askTop = h.randInt(0, 1) === 0;
        const key = askTop ? "B" : "C";
        const correct = askTop
          ? `Layer B is ${pair.light}, which floats on top because it has lower density`
          : `Layer C is ${pair.heavy}, which settles at the bottom because it has higher density and drains first through D`;

        const { options, answer } = h.makeOptions(correct, [
          askTop
            ? `Layer B is ${pair.heavy}, which floats on top because it has higher density`
            : `Layer C is ${pair.light}, which sinks to the bottom because it has lower density`,
          "Layers B and C are miscible and form a single uniform true solution",
          "Layer B is solid residue trapped by filter paper inside the funnel"
        ]);

        return {
          question: `A mixture of immiscible ${pair.light} and ${pair.heavy} is allowed to stand in the separating funnel shown below. Which statement correctly identifies the red-highlighted layer '${key}'?`,
          figureSvg: renderSeparatingFunnelSvg(key),
          options,
          answer,
          explanation: `In a separating funnel, immiscible liquids form layers according to density: lighter ${pair.light} forms upper layer B, while denser ${pair.heavy} forms lower layer C and is collected first via stopcock D.`
        };
      },

      // Template 6: Colloid Dispersed Phase & Dispersion Medium Classifier
      function (h) {
        const colloids = [
          { examples: "fog, clouds, and mist", type: "Aerosol (Liquid dispersed in Gas)" },
          { examples: "smoke and automobile exhaust", type: "Aerosol (Solid dispersed in Gas)" },
          { examples: "milk and face cream", type: "Emulsion (Liquid dispersed in Liquid)" },
          { examples: "jelly, cheese, and butter", type: "Gel (Liquid dispersed in Solid)" },
          { examples: "shaving cream", type: "Foam (Gas dispersed in Liquid)" },
          { examples: "foam, rubber, sponge, and pumice", type: "Solid foam (Gas dispersed in Solid)" },
          { examples: "milk of magnesia and mud", type: "Sol (Solid dispersed in Liquid)" }
        ];

        const chosen = h.pick(colloids);
        const distractors = colloids.filter((c) => c.type !== chosen.type).map((c) => c.type);
        const { options, answer } = h.makeOptions(chosen.type, h.shuffle(distractors));

        return {
          question: `In colloid classification, what type of colloidal system (and dispersed phase in dispersion medium) do ${chosen.examples} belong to?`,
          options,
          answer,
          explanation: `Examples like ${chosen.examples} are classified as ${chosen.type}.`
        };
      }
    ]
  });
})();
