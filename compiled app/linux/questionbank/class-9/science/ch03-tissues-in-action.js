(() => {
  /**
   * Renders a labeled Plant Shoot SVG showing Meristematic Tissue zones:
   * A = Apical meristem, B = Intercalary meristem, C = Lateral meristem (cambium).
   */
  function renderMeristemSvg(highlightKey = null) {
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
      <svg viewBox="0 0 420 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of meristematic tissues in a plant shoot labeled A, B, and C">
        <rect x="0" y="0" width="420" height="270" fill="#ffffff" rx="8" />
        <text x="210" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">Meristematic Tissues in a Plant Shoot</text>

        <!-- Shoot Body Outline -->
        <path d="M 195 40 Q 210 24 225 40 L 236 125 L 246 245 L 174 245 L 184 125 Z" fill="#dcfce7" stroke="#15803d" stroke-width="2.2" />

        <!-- Leaf primordia near apex -->
        <path d="M 192 54 Q 175 36 184 28 Q 194 38 197 48" fill="#86efac" stroke="#15803d" stroke-width="1.6" />
        <path d="M 228 54 Q 245 36 236 28 Q 226 38 223 48" fill="#86efac" stroke="#15803d" stroke-width="1.6" />

        <!-- Apical Meristem Zone (A) -->
        <path d="M 197 42 Q 210 28 223 42 L 226 64 L 194 64 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.8" />

        <!-- Intercalary Meristem Bands at Nodes (B) -->
        <rect x="185" y="108" width="50" height="13" fill="#fdba74" stroke="#c2410c" stroke-width="1.6" />
        <rect x="181" y="156" width="58" height="13" fill="#fdba74" stroke="#c2410c" stroke-width="1.6" />
        <!-- Small lateral leaf buds at node -->
        <path d="M 185 112 Q 162 100 158 108 Q 170 118 185 118" fill="#86efac" stroke="#15803d" stroke-width="1.4" />
        <path d="M 235 112 Q 258 100 262 108 Q 250 118 235 118" fill="#86efac" stroke="#15803d" stroke-width="1.4" />

        <!-- Lateral Meristem Cylinders (C) -->
        <line x1="190" y1="182" x2="186" y2="238" stroke="#7c3aed" stroke-width="4" stroke-linecap="round" />
        <line x1="230" y1="182" x2="234" y2="238" stroke="#7c3aed" stroke-width="4" stroke-linecap="round" />

        <!-- Pointer lines -->
        <line x1="218" y1="48" x2="328" y2="48" stroke="#475569" stroke-width="1.4" />
        <line x1="236" y1="114" x2="328" y2="114" stroke="#475569" stroke-width="1.4" />
        <line x1="232" y1="210" x2="328" y2="210" stroke="#475569" stroke-width="1.4" />

        ${badge("A", 340, 48)}
        ${badge("B", 340, 114)}
        ${badge("C", 340, 210)}
      </svg>
    `;
  }

  /**
   * Renders a labeled Neuron (Nerve Cell) SVG for Section 3.3.4:
   * P = Dendrites, Q = Cell body (Cyton / Soma with Nucleus), R = Axon (with myelin), S = Nerve endings.
   */
  function renderNeuronSvg(highlightKey = null) {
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
      <svg viewBox="0 0 430 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Labeled diagram of a neuron with parts P, Q, R, and S">
        <rect x="0" y="0" width="430" height="230" fill="#ffffff" rx="8" />
        <text x="215" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">Structure of a Neuron (Nervous Tissue)</text>

        <!-- Dendrites (P) branching off soma -->
        <path d="M 74 96 L 44 68 M 56 80 L 38 84 M 72 118 L 36 118 M 52 118 L 38 132 M 78 138 L 48 166 M 60 154 L 42 154 M 98 86 L 86 54 M 102 148 L 92 178" fill="none" stroke="#7c3aed" stroke-width="2.4" stroke-linecap="round" />

        <!-- Soma / Cell Body (Q) -->
        <polygon points="74,94 98,84 126,96 142,118 124,140 98,150 72,138 66,116" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.4" stroke-linejoin="round" />
        <!-- Nucleus inside soma -->
        <circle cx="102" cy="117" r="12" fill="#7c3aed" />

        <!-- Axon central fibre (R) -->
        <line x1="142" y1="118" x2="348" y2="118" stroke="#6d28d9" stroke-width="4" />

        <!-- Myelin sheath segments along axon -->
        <rect x="156" y="106" width="40" height="24" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" />
        <rect x="206" y="106" width="40" height="24" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" />
        <rect x="256" y="106" width="40" height="24" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" />
        <rect x="306" y="106" width="36" height="24" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" />

        <!-- Nerve Endings / Axon Terminals (S) -->
        <path d="M 348 118 L 382 88 M 348 118 L 390 118 M 348 118 L 382 148" fill="none" stroke="#6d28d9" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="384" cy="86" r="4" fill="#dc2626" />
        <circle cx="393" cy="118" r="4" fill="#dc2626" />
        <circle cx="384" cy="150" r="4" fill="#dc2626" />

        <!-- Pointer lines -->
        <line x1="46" y1="70" x2="46" y2="42" stroke="#475569" stroke-width="1.4" />
        <line x1="102" y1="130" x2="116" y2="194" stroke="#475569" stroke-width="1.4" />
        <line x1="230" y1="106" x2="230" y2="52" stroke="#475569" stroke-width="1.4" />
        <line x1="384" y1="150" x2="384" y2="194" stroke="#475569" stroke-width="1.4" />

        ${badge("P", 46, 34)}
        ${badge("Q", 118, 202)}
        ${badge("R", 230, 42)}
        ${badge("S", 384, 202)}
      </svg>
    `;
  }

  /**
   * Renders a comparison SVG of the Three Types of Muscle Fibres (Section 3.3.3):
   * Panel 1: Striated (Skeletal), Panel 2: Smooth (Unstriated), Panel 3: Cardiac.
   */
  function renderMusclesSvg(highlightKey = null) {
    const badge = (key, x, y) => {
      const active = highlightKey === key;
      const fill = active ? "#dc2626" : "#1e293b";
      const r = active ? 11 : 9.5;
      return `
        <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" />
        <text x="${x}" y="${y + 3.5}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#ffffff">${key}</text>
      `;
    };

    return `
      <svg viewBox="0 0 435 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of three muscle fibre types X, Y, and Z">
        <rect x="0" y="0" width="435" height="215" fill="#ffffff" rx="8" />
        <text x="217" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">Three Types of Muscular Tissue</text>

        <!-- Panel X: Cylindrical, unbranched, striated, multinucleate (Skeletal) -->
        <rect x="14" y="34" width="128" height="164" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
        <rect x="24" y="72" width="108" height="28" fill="#fecaca" stroke="#dc2626" stroke-width="1.8" />
        <rect x="24" y="116" width="108" height="28" fill="#fecaca" stroke="#dc2626" stroke-width="1.8" />
        <!-- Striations -->
        <path d="M 38 72 V 100 M 52 72 V 100 M 66 72 V 100 M 80 72 V 100 M 94 72 V 100 M 108 72 V 100 M 120 72 V 100" stroke="#b91c1c" stroke-width="1.3" />
        <path d="M 38 116 V 144 M 52 116 V 144 M 66 116 V 144 M 80 116 V 144 M 94 116 V 144 M 108 116 V 144 M 120 116 V 144" stroke="#b91c1c" stroke-width="1.3" />
        <!-- Multiple peripheral nuclei -->
        <ellipse cx="45" cy="76" rx="5" ry="2.6" fill="#7f1d1d" />
        <ellipse cx="88" cy="96" rx="5" ry="2.6" fill="#7f1d1d" />
        <ellipse cx="114" cy="76" rx="5" ry="2.6" fill="#7f1d1d" />
        <ellipse cx="58" cy="120" rx="5" ry="2.6" fill="#7f1d1d" />
        <ellipse cx="102" cy="140" rx="5" ry="2.6" fill="#7f1d1d" />
        ${badge("X", 78, 178)}

        <!-- Panel Y: Spindle-shaped, unstriated, uninucleate (Smooth) -->
        <rect x="153" y="34" width="128" height="164" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
        <path d="M 164 84 Q 217 64 270 84 Q 217 104 164 84 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8" />
        <circle cx="217" cy="84" r="4.5" fill="#7c2d12" />
        <path d="M 164 118 Q 217 98 270 118 Q 217 138 164 118 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8" />
        <circle cx="217" cy="118" r="4.5" fill="#7c2d12" />
        <path d="M 164 148 Q 217 132 270 148 Q 217 164 164 148 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8" />
        <circle cx="217" cy="148" r="4" fill="#7c2d12" />
        ${badge("Y", 217, 178)}

        <!-- Panel Z: Branched cylindrical, striated, uninucleate + intercalated discs (Cardiac) -->
        <rect x="292" y="34" width="128" height="164" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
        <path d="M 302 74 H 352 L 376 58 H 410 V 80 H 380 L 360 94 H 410 V 116 H 350 L 330 134 H 410 V 154 H 302 V 132 H 322 L 340 116 H 302 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="1.8" stroke-linejoin="round" />
        <!-- Striations & dark intercalated discs -->
        <line x1="348" y1="74" x2="348" y2="116" stroke="#831843" stroke-width="2.6" />
        <line x1="382" y1="94" x2="382" y2="116" stroke="#831843" stroke-width="2.6" />
        <line x1="358" y1="134" x2="358" y2="154" stroke="#831843" stroke-width="2.6" />
        <circle cx="324" cy="95" r="4.5" fill="#831843" />
        <circle cx="395" cy="69" r="4" fill="#831843" />
        <circle cx="386" cy="144" r="4.2" fill="#831843" />
        ${badge("Z", 356, 178)}
      </svg>
    `;
  }

  /**
   * Renders a labeled Human Arm Musculoskeletal Diagram (Sections 3.4, 3.5, 3.6):
   * M1 = Biceps muscle, M2 = Triceps muscle, T = Tendon, L = Ligament at Hinge Joint (J).
   */
  function renderArmMusculoskeletalSvg(highlightKey = null) {
    const badge = (key, x, y) => {
      const active = highlightKey === key;
      const fill = active ? "#dc2626" : "#1e293b";
      const r = active ? 11.5 : 10;
      const ring = active
        ? `<circle cx="${x}" cy="${y}" r="${r + 3.5}" fill="none" stroke="#fca5a5" stroke-width="2.5" />`
        : "";
      return `
        ${ring}
        <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" />
        <text x="${x}" y="${y + 3.5}" font-size="10" font-weight="700" text-anchor="middle" fill="#ffffff">${key}</text>
      `;
    };

    return `
      <svg viewBox="0 0 430 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of human arm musculoskeletal system showing bones, muscles, tendon, ligament, and elbow joint">
        <rect x="0" y="0" width="430" height="250" fill="#ffffff" rx="8" />
        <text x="215" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">Musculoskeletal System in Action (Human Arm)</text>

        <!-- Humerus Bone (Upper Arm) -->
        <path d="M 118 46 L 146 168" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round" />
        <path d="M 118 46 L 146 168" stroke="#64748b" stroke-width="2" stroke-linecap="round" />

        <!-- Radius & Ulna (Forearm Bones) -->
        <path d="M 150 172 L 315 152" stroke="#e2e8f0" stroke-width="13" stroke-linecap="round" />
        <path d="M 148 182 L 315 168" stroke="#cbd5e1" stroke-width="11" stroke-linecap="round" />

        <!-- Biceps Muscle (A - Contracted on front of humerus) -->
        <path d="M 122 52 Q 175 95 166 146 Q 140 120 122 52 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="2" />
        <!-- Tendon attaching Biceps to Radius bone (C) -->
        <line x1="162" y1="142" x2="188" y2="165" stroke="#eab308" stroke-width="4" stroke-linecap="round" />

        <!-- Triceps Muscle (B - Relaxed on back of humerus) -->
        <path d="M 112 56 Q 86 112 132 174 Q 128 118 112 56 Z" fill="#fecdd3" stroke="#e11d48" stroke-width="1.8" />

        <!-- Ligament binding Humerus to Ulna at Elbow Hinge Joint (D) -->
        <path d="M 140 164 Q 150 184 166 176" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" />

        <!-- Elbow Joint marker (E) -->
        <circle cx="148" cy="174" r="6" fill="#0ea5e9" opacity="0.7" />

        <!-- Direction arrow showing forearm lifting -->
        <path d="M 326 142 Q 332 105 312 82" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="4 3" />
        <polygon points="312,82 320,86 313,92" fill="#16a34a" />
        <text x="358" y="112" font-size="10" font-weight="600" fill="#15803d">Forearm flexes</text>

        <!-- Pointer lines -->
        <line x1="162" y1="98" x2="246" y2="62" stroke="#475569" stroke-width="1.4" />
        <line x1="104" y1="115" x2="48" y2="115" stroke="#475569" stroke-width="1.4" />
        <line x1="176" y1="154" x2="255" y2="115" stroke="#475569" stroke-width="1.4" />
        <line x1="154" y1="181" x2="225" y2="222" stroke="#475569" stroke-width="1.4" />
        <line x1="143" y1="174" x2="82" y2="215" stroke="#475569" stroke-width="1.4" />

        ${badge("A", 256, 58)}
        ${badge("B", 36, 115)}
        ${badge("C", 266, 115)}
        ${badge("D", 236, 224)}
        ${badge("E", 72, 218)}
      </svg>
    `;
  }

  NCERTQuiz.registerChapter({
    classLevel: "Class 9",
    subjectId: "science",
    chapter: "Ch 3: Tissues in Action",
    questions: [
      // --- 3.1 Why Are Plant and Animal Tissues Different? ---
      {
        question: "Why do plants possess a large proportion of dead supportive tissues compared to animals?",
        options: [
          "Plants are stationary (sedentary) and need upright mechanical strength with low energy maintenance, whereas animals move actively to find food, mates, and shelter and therefore require mostly living, high-energy tissues",
          "Plant cells lack DNA and cannot stay alive for more than a few hours, whereas animal cells are immortal",
          "Animals perform photosynthesis in all tissues, keeping every cell alive",
          "Dead tissues allow plants to walk and run faster than living tissues"
        ],
        answer: 0,
        explanation: "Because plants are stationary, dead mechanical tissues (like sclerenchyma and xylem vessels) provide strong upright support without needing energy for maintenance. Active locomotion in animals requires living contractile, nervous, and connective tissues."
      },
      {
        question: "How does the pattern of growth differ fundamentally between plants and animals?",
        options: [
          "Growth in animals is restricted only to the head tip, whereas growth in plants is uniform across every mature leaf and bark cell",
          "Growth in plants is localized to specific dividing regions (meristems) throughout life, whereas cell growth in animals is more uniform across the body and stops after reaching maturity (except for repair/replacement)",
          "Neither plants nor animals show cell division after germination or birth",
          "Animal tissues divide by photosynthesis, whereas plant tissues divide only when placed in darkness"
        ],
        answer: 1,
        explanation: "Plants have demarcated dividing (meristematic) and non-dividing (permanent) regions and keep growing throughout life, whereas animals exhibit more uniform body-wide growth up to adulthood."
      },
      {
        question: "What is the biological definition of a 'tissue' in multicellular organisms?",
        options: [
          "Any single unicellular organism like Amoeba performing all life processes alone",
          "A random mixture of unrelated organs from different organ systems",
          "A group of cells similar in structure and/or origin that work together to perform a specific function",
          "Only non-living mineral crystals deposited outside the body"
        ],
        answer: 2,
        explanation: "A tissue is a cluster or group of cells that share a common origin and structure (or coordinated specialization) and work together to achieve a particular physiological function, enabling division of labour."
      },

      // --- 3.2 Tissues for Growth in Plants (3.2.1 Apical, 3.2.2 Lateral, 3.2.3 Intercalary) ---
      {
        question: "Which set of cellular characteristics best describes actively dividing meristematic tissue cells?",
        options: [
          "Thick lignified cell walls, no nucleus, dead protoplast, and huge central vacuoles",
          "Suberized corky walls filled with air spaces to help stems float",
          "Long branched axons with myelin sheaths and synaptic knobs",
          "Very active living cells with dense cytoplasm, thin cellulose walls, prominent nuclei, and NO vacuoles"
        ],
        answer: 3,
        explanation: "Meristematic cells divide continuously, so they have thin, flexible cellulose walls, abundant dense cytoplasm, and large prominent nuclei; they lack vacuoles because they do not need to store sap or maintain fixed turgid volume before dividing."
      },
      {
        question: "Where is 'apical meristem' located, and what is its primary role in plant growth?",
        options: [
          "Present at the growing tips of stems and roots; it increases the length (primary growth) of the stem and the root",
          "Present beneath the bark of woody trunks; it increases only the girth of the tree",
          "Present only inside mature dry seeds to store starch",
          "Present exclusively in dead cork cells to prevent water loss"
        ],
        answer: 0,
        explanation: "Apical meristem is situated at the apices (growing tips) of roots and shoots and is responsible for linear elongation (increase in height/length) of the plant."
      },
      {
        question: "If a gardener snips off the growing tip of a hedge plant (or root tip of an onion bulb in a jar experiment), why does that stem or root stop growing longer?",
        options: [
          "Because all xylem vessels in the entire plant dissolve immediately",
          "Because the apical meristem responsible for elongation at that tip has been removed",
          "Because lateral meristem converts the stem into a flower",
          "Because chloroplasts cannot photosynthesize without the root cap"
        ],
        answer: 1,
        explanation: "Removing the root tip or shoot apex removes the apical meristem; without those actively dividing apical cells, primary lengthwise growth at that tip ceases (and in shoots, lateral axillary buds sprout instead to make hedges bushy)."
      },
      {
        question: "The girth (thickness/diameter) of a dicot stem or root increases over the years due to the activity of:",
        options: [
          "Apical meristem",
          "Intercalary meristem",
          "Lateral meristem (cambium)",
          "Chlorenchyma"
        ],
        answer: 2,
        explanation: "Lateral meristem (vascular cambium and cork cambium) runs parallel to the sides of stems and roots and divides radially to increase their girth/thickness (secondary growth)."
      },
      {
        question: "Lawn grass, bamboo, sugarcane, and mint stems continue to elongate rapidly even after their upper tips are grazed by herbivores or mowed. Which meristem makes this possible?",
        options: [
          "Root apical meristem",
          "Cork cambium",
          "Sclerenchyma fibres",
          "Intercalary meristem located near the nodes / base of leaves and internodes"
        ],
        answer: 3,
        explanation: "Intercalary meristem is located near the nodes (at the base of leaves or internodes) in monocots like grasses, bamboo, and sugarcane, allowing blades and internodes to regrow even when the top is cut off."
      },
      {
        question: "In the given plant shoot diagram, identify the meristematic zones labelled A, B, and C respectively:",
        figureSvg: renderMeristemSvg(),
        options: [
          "A: Apical meristem, B: Intercalary meristem, C: Lateral meristem",
          "A: Lateral meristem, B: Apical meristem, C: Intercalary meristem",
          "A: Intercalary meristem, B: Lateral meristem, C: Apical meristem",
          "A: Epidermis, B: Phloem, C: Xylem"
        ],
        answer: 0,
        explanation: "A is at the shoot apex (apical meristem → length), B is at the nodes/leaf bases (intercalary meristem → internode elongation), and C runs along the sides of the stem (lateral meristem/cambium → girth)."
      },

      // --- 3.2.4 Permanent Tissues: Differentiation, (i) Protective, (ii) Supportive, (iii) Conductive ---
      {
        question: "What is 'differentiation' in the formation of plant permanent tissues?",
        options: [
          "The rapid mitotic division of apical meristem cells without changing shape",
          "The process by which meristematic cells take up a permanent shape, size, and specialized function and lose their ability to divide",
          "The shrinking of plant protoplast in a hypertonic salt solution",
          "The breakdown of glucose inside mitochondria"
        ],
        answer: 1,
        explanation: "Cells formed by meristematic tissue eventually lose the ability to divide and acquire a specific, permanent shape, size, and physiological role—a developmental process called differentiation."
      },
      {
        question: "How is the outer protective epidermis of desert plants (xerophytes) specially adapted to prevent water loss, and what substance makes cork (bark) impervious to gases and water?",
        options: [
          "Desert epidermis is coated with cellulose; cork walls contain chlorophyll",
          "Desert epidermis has open pores without guard cells; cork walls contain starch",
          "Desert epidermis has a thick waxy coating of cutin; cork cell walls are heavily thickened with suberin",
          "Desert epidermis is made of muscle fibres; cork walls are made of calcium phosphate"
        ],
        answer: 2,
        explanation: "Desert plants secrete a thick waterproof waxy layer of cutin (cuticle) on their outer epidermis to check transpiration. As trees age, outer protective cork (phellem) cells die, pack tightly without intercellular spaces, and deposit suberin in their walls."
      },
      {
        question: "Small pores called 'stomata' in the leaf epidermis are enclosed by two kidney-shaped 'guard cells'. What are the two vital functions of stomata?",
        options: [
          "Absorption of soil minerals and conduction of food to roots",
          "Secondary thickening of bark and storage of oils",
          "Protection against fungal attack and synthesis of lignin",
          "Exchange of gases (CO₂ and O₂) with the atmosphere and transpiration (loss of water vapour)"
        ],
        answer: 3,
        explanation: "Stomata regulated by guard cells are essential both for gaseous exchange during photosynthesis/respiration and for transpiration (evaporative loss of water vapour, which also creates suction pull for water transport)."
      },
      {
        question: "Parenchyma is the most common simple supportive/packing permanent tissue. What are its two specialized forms 'chlorenchyma' and 'aerenchyma'?",
        options: [
          "Chlorenchyma contains chlorophyll and performs photosynthesis; Aerenchyma has large air cavities that give buoyancy to aquatic plants so they float",
          "Chlorenchyma consists of dead lignified stone cells; Aerenchyma transports sugars in roots",
          "Chlorenchyma forms tree bark; Aerenchyma forms coconut husk fibres",
          "Chlorenchyma is found in desert cactus spines; Aerenchyma is found in human lungs"
        ],
        answer: 0,
        explanation: "Parenchyma cells are living, thin-walled cells with intercellular spaces that store food. When they contain chlorophyll (as in leaf mesophyll), they are called chlorenchyma; in aquatic plants (hydrophytes), large air cavities between them form aerenchyma for buoyancy."
      },
      {
        question: "Climbers, tendrils, and young dicot leaf stalks can bend easily in strong wind without snapping. Which living supportive tissue provides this flexibility along with mechanical support?",
        options: [
          "Sclerenchyma",
          "Collenchyma",
          "Cork",
          "Xylem vessels"
        ],
        answer: 1,
        explanation: "Collenchyma cells are living, elongated, and irregularly thickened at the corners (with cellulose and pectin) with very little intercellular space, allowing easy bending of tendrils and stems without breaking."
      },
      {
        question: "The hard, stiff husk of a coconut, the grit of pear fruit, and tough seed coats/nut shells are composed of which supportive permanent tissue?",
        options: [
          "Parenchyma — living cells with thin cellulose walls",
          "Collenchyma — living cells thickened only at corners",
          "Sclerenchyma — dead cells with long narrow lumen and walls uniformly thickened by lignin",
          "Apical meristem — actively dividing cells without vacuoles"
        ],
        answer: 2,
        explanation: "Sclerenchyma makes plant parts hard and stiff. Its cells are dead at maturity, lack intercellular spaces, and have walls heavily thickened with lignin (a chemical cement)."
      },
      {
        question: "Xylem is a complex conductive permanent tissue. Which four elements make up xylem, and which one of them is LIVING?",
        options: [
          "Sieve tubes, companion cells, xylem fibres, and tracheids; Tracheids are living",
          "Tracheids, vessels, companion cells, and cork; Vessels are living",
          "Guard cells, vessels, phloem fibres, and parenchyma; Vessels are living",
          "Tracheids, vessels, xylem parenchyma, and xylem fibres; Xylem parenchyma is the main living component"
        ],
        answer: 3,
        explanation: "Xylem consists of tracheids, vessels, xylem parenchyma, and xylem fibres. Tracheids, vessels, and xylem fibres become dead and lignified at maturity for vertical water/mineral conduction and strength, whereas xylem parenchyma remains living (storing food and aiding sideways water conduction)."
      },
      {
        question: "How does transport in phloem differ from transport in xylem, and which component of phloem is DEAD?",
        options: [
          "Xylem conducts water and minerals unidirectionally upward from roots, whereas phloem translocates food (sugars) bidirectionally from leaves to other plant parts; Phloem fibres are the only dead phloem element",
          "Xylem conducts food downward, whereas phloem conducts water upward; Companion cells are dead",
          "Both xylem and phloem move water only downward; Sieve tubes have thick lignified dead walls",
          "Phloem requires no living cells at all, whereas all xylem cells are living"
        ],
        answer: 0,
        explanation: "Xylem transports water and dissolved minerals upward from roots to shoots. Phloem (composed of sieve cells, sieve tubes, companion cells, phloem parenchyma, and phloem fibres) transports photosynthesized food in both directions; all phloem elements are living except phloem fibres."
      },

      // --- 3.3 Animal Tissues ---
      // 3.3.1 Epithelial Tissues
      {
        question: "Which structural feature is common to ALL types of epithelial tissues in animals?",
        options: [
          "Cells are widely spaced in an abundant liquid plasma matrix without any basement membrane",
          "Cells are tightly packed into a continuous sheet with almost no intercellular spaces and rest on an extracellular fibrous basement membrane",
          "Cells have thick dead lignified cell walls",
          "Cells contain actin-myosin striations and contract voluntarily"
        ],
        answer: 1,
        explanation: "Epithelial tissue forms protective coverings and linings of organs/cavities. Its cells are tightly cemented together with minimal intercellular matrix and are separated from underlying tissue by a permeable non-cellular basement membrane."
      },
      {
        question: "Match the epithelial tissue type with its correct location and function in the human body:",
        options: [
          "Stratified squamous epithelium — single ultra-thin layer lining lung alveoli for gas diffusion",
          "Simple squamous epithelium — multi-layered skin epidermis preventing wear and tear",
          "Simple squamous epithelium — extremely thin, flat lining of blood vessels and lung alveoli where exchange occurs across a selectively permeable surface; Stratified squamous — multi-layered skin to prevent wear and tear",
          "Cuboidal epithelium — branched contractile network pumping blood in the heart"
        ],
        answer: 2,
        explanation: "Simple squamous epithelium is a single delicate layer of flat cells ideal for diffusion/filtration (lung alveoli, capillaries, oesophagus/mouth lining), whereas skin has many layers of squamous cells (stratified squamous) to withstand abrasion."
      },
      {
        question: "Where are 'ciliated columnar epithelium' and 'cuboidal epithelium' typically found, and what roles do they play?",
        options: [
          "Ciliated columnar lines bone marrow; Cuboidal forms tendons",
          "Ciliated columnar forms outer skin; Cuboidal forms brain neurons",
          "Ciliated columnar stores fat under skin; Cuboidal transports oxygen in blood",
          "Ciliated columnar lines the respiratory tract (pushing mucus forward with hair-like cilia); Cuboidal lines kidney tubules and salivary gland ducts (providing mechanical support and secretion/absorption)"
        ],
        answer: 3,
        explanation: "Tall pillar-like columnar cells in the respiratory tract bear beating cilia that clear mucus. Cube-shaped cuboidal cells line kidney tubules and salivary ducts; some epithelial cells also fold inward to form multicellular glands (glandular epithelium)."
      },

      // 3.3.2 How Are Various Parts Connected in Our Body? (Connective Tissues)
      {
        question: "Why is blood classified as a 'connective tissue'?",
        options: [
          "It consists of living cells (RBCs, WBCs, and platelets) suspended in a fluid extracellular matrix (plasma) and connects all organs of the body by transporting gases, digested food, hormones, and wastes",
          "It consists of tightly packed flat cells resting on a basement membrane",
          "It has a rigid solid matrix made of calcium and phosphorus salts",
          "It attaches skeletal muscles directly to bones"
        ],
        answer: 0,
        explanation: "Connective tissues have loosely spaced cells embedded in an intercellular matrix. Blood has a fluid matrix called plasma containing RBCs, WBCs, and platelets, functionally linking every body system through transport."
      },
      {
        question: "Carefully distinguish between a 'ligament' and a 'tendon':",
        options: [
          "Ligament connects muscle to bone and is inelastic; Tendon connects bone to bone and is highly elastic",
          "Ligament connects bone to bone (very elastic with considerable strength and very little matrix); Tendon connects skeletal muscle to bone (fibrous tissue with great strength but limited flexibility)",
          "Both ligaments and tendons connect skin directly to blood vessels",
          "Ligaments are dead plant tissues, whereas tendons are nervous tissues"
        ],
        answer: 1,
        explanation: "Mnemonic 'BLB' — Bone-Ligament-Bone (elastic yet strong, allowing joint movement without dislocation). Tendons connect Muscle to Bone (tough fibrous cords with great tensile strength and limited stretch so muscle pull moves the bone immediately)."
      },
      {
        question: "How does 'cartilage' differ from 'bone' in terms of intercellular matrix and locations in the body?",
        options: [
          "Cartilage has a hard calcium-phosphorus matrix; Bone has a flexible protein-sugar matrix found in the ear pinna",
          "Both cartilage and bone have a liquid plasma matrix",
          "Cartilage has widely spaced cells (chondrocytes) in a pliable solid matrix of proteins and sugars (smoothing bone surfaces at joints, nose tip, ear pinna, trachea); Bone has cells (osteocytes) in a hard, non-flexible matrix of calcium and phosphorus compounds",
          "Cartilage conducts nerve impulses, whereas bone stores fat droplets"
        ],
        answer: 2,
        explanation: "Bone is strong and non-flexible due to its calcium- and phosphorus-rich matrix, forming the structural framework. Cartilage has a firm yet flexible protein-sugar matrix—you can fold your ear pinna (cartilage), unlike an arm bone!"
      },
      {
        question: "Compare 'areolar connective tissue' and 'adipose connective tissue':",
        options: [
          "Areolar tissue forms the heart wall; Adipose tissue lines kidney tubules",
          "Areolar tissue transports oxygen; Adipose tissue conducts electrical impulses",
          "Areolar tissue connects bone to bone; Adipose tissue smoothens joint surfaces",
          "Areolar tissue fills spaces inside organs (between skin and muscles, around blood vessels/nerves, in bone marrow) and helps in tissue repair; Adipose tissue (below skin and around internal organs) consists of fat-globule-filled cells that store fat and act as a thermal insulator"
        ],
        answer: 3,
        explanation: "Areolar tissue is a loose packing/supporting connective tissue that aids internal organ support and tissue repair. Adipose tissue is specialized for fat storage (adipocytes filled with fat droplets), cushioning organs and insulating the body against heat loss."
      },

      // 3.3.3 How Do We Control Movement in Our Body? (Muscular Tissues)
      {
        question: "How do muscle cells bring about movement in our body?",
        options: [
          "They contain special contractile proteins (like actin and myosin) that contract and relax to change cell length and pull body parts",
          "They absorb water by osmosis and burst like red blood cells",
          "They deposit lignin in their cell walls to push bones apart",
          "They secrete suberin onto tendons"
        ],
        answer: 0,
        explanation: "Muscle fibres are elongated cells containing specialized contractile proteins that slide/contract and relax in response to nerve signals, generating force and movement."
      },
      {
        question: "In the muscular tissue comparison diagram, identify muscle types X, Y, and Z correctly:",
        figureSvg: renderMusclesSvg(),
        options: [
          "X: Smooth muscle, Y: Cardiac muscle, Z: Skeletal muscle",
          "X: Striated (skeletal/voluntary) muscle, Y: Smooth (unstriated/involuntary) muscle, Z: Cardiac (heart/involuntary) muscle",
          "X: Cardiac muscle, Y: Striated muscle, Z: Smooth muscle",
          "X: Areolar tissue, Y: Tendon, Z: Ligament"
        ],
        answer: 1,
        explanation: "X shows long, cylindrical, unbranched, multinucleate fibres with alternating light/dark striations (skeletal muscle). Y shows spindle-shaped, uninucleate, unstriated fibres (smooth muscle). Z shows branched, cylindrical, uninucleate striated fibres with intercalated discs (cardiac muscle)."
      },
      {
        question: "Movement of food in the alimentary canal (peristalsis), contraction/relaxation of blood vessels, and constriction of the iris of the eye are controlled by which muscle type?",
        options: [
          "Striated skeletal muscle (voluntary)",
          "Cardiac muscle",
          "Smooth (unstriated) muscle — spindle-shaped, uninucleate, involuntary fibres",
          "Tendinous cartilage"
        ],
        answer: 2,
        explanation: "Visceral movements that we cannot start or stop by conscious willpower—in the oesophagus/intestines, blood vessels, iris of the eye, ureters, and bronchi of the lungs—are powered by involuntary smooth (unstriated) muscles."
      },
      {
        question: "What makes 'cardiac muscle' unique among all three muscular tissues?",
        options: [
          "It is voluntary and tires within seconds of contraction",
          "Its cells are spindle-shaped and lack any striations",
          "It is attached to limb bones by tendons",
          "Its cylindrical, branched, uninucleate striated fibres perform rhythmic contraction and relaxation continuously throughout life without fatigue"
        ],
        answer: 3,
        explanation: "Cardiac muscles (found exclusively in the heart wall) combine faint striations with branched, uninucleate cells joined by intercalated discs, contracting rhythmically and involuntarily throughout life without getting fatigued."
      },

      // 3.3.4 How Does the Body Sense, Communicate and Respond? (Nervous Tissue)
      {
        question: "Observe the labeled diagram of a neuron. Which pathway correctly traces the direction in which a nerve impulse travels through parts P, Q, R, and S?",
        figureSvg: renderNeuronSvg(),
        options: [
          "P (Dendrites) → Q (Cell body / Cyton) → R (Axon) → S (Nerve endings)",
          "S (Nerve endings) → R (Axon) → Q (Cell body) → P (Dendrites)",
          "Q (Cell body) → P (Dendrites) → S (Nerve endings) → R (Axon)",
          "R (Axon) → P (Dendrites) → Q (Cell body) → S (Nerve endings)"
        ],
        answer: 0,
        explanation: "Dendrites (P) receive stimuli and conduct electrical impulses toward the cell body/soma (Q), which sends the impulse down the single long axon (R) to the nerve endings/axon terminals (S), passing the signal across a synapse to the next neuron or effector muscle."
      },
      {
        question: "How are the brain, spinal cord, and nerves organized to enable rapid sensing, communication, and response?",
        options: [
          "They are composed of dead sclerenchyma fibres that vibrate mechanically",
          "They are composed of nervous tissue (neurons), which is highly specialized for being stimulated and transmitting electrical nerve impulses very rapidly from sense organs to the CNS and out to muscles/glands",
          "They communicate exclusively by slow osmosis of water across skin cells",
          "Each nerve consists of only a single dendrite with no axons or connective tissue"
        ],
        answer: 1,
        explanation: "The brain, spinal cord, and nerves are all composed of nervous tissue. Many individual nerve fibres (axons) bound together by connective tissue make up a nerve; functional combination of nerve and muscle tissue enables animals to respond rapidly to stimuli."
      },

      // --- 3.4 Musculoskeletal System ---
      {
        question: "Why must skeletal muscles work in 'antagonistic pairs' (such as the biceps and triceps in the upper arm) to move a bone back and forth?",
        options: [
          "Because muscles can only PUSH bones and can never pull them",
          "Because one muscle is made of bone while the other is made of cartilage",
          "Because a muscle can only PULL a bone when it contracts—it cannot push; therefore a second opposing muscle must contract to pull the bone back in the opposite direction",
          "Because tendons detach every time a muscle relaxes"
        ],
        answer: 2,
        explanation: "Muscles generate force only by contracting (shortening/pulling), never by actively pushing. To bend (flex) the arm at the elbow, the biceps contracts while the triceps relaxes; to straighten (extend) the arm, the triceps contracts while the biceps relaxes."
      },
      {
        question: "Study the human arm musculoskeletal diagram (where the forearm is flexing upward). Identify labels A, B, C, and D:",
        figureSvg: renderArmMusculoskeletalSvg(),
        options: [
          "A: Triceps, B: Biceps, C: Ligament, D: Tendon",
          "A: Cartilage, B: Bone marrow, C: Axon, D: Epidermis",
          "A: Biceps (relaxed), B: Triceps (contracted), C: Ligament, D: Tendon",
          "A: Biceps (contracted), B: Triceps (relaxed), C: Tendon (muscle-to-bone), D: Ligament (bone-to-bone at elbow joint)"
        ],
        answer: 3,
        explanation: "To lift/flex the forearm, A (biceps) contracts and pulls on the radius bone via C (a tough tendon), while B (triceps on the back of the humerus) relaxes. D is a ligament holding the humerus and forearm bones together at the elbow hinge joint (E)."
      },

      // --- 3.5 Types of Joints ---
      {
        question: "Which type of joint allows the widest range of movement in almost all directions (rotation + multi-axis swing), and where is it found in the human body?",
        options: [
          "Ball-and-socket joint — found at the shoulder joint (humerus in pectoral girdle) and hip joint (femur in pelvic girdle)",
          "Hinge joint — found between the upper jaw and rest of the skull",
          "Fixed (immovable) joint — found at the knee and elbow",
          "Pivot joint — found between finger phalanges"
        ],
        answer: 0,
        explanation: "In a ball-and-socket joint, the rounded head of one bone fits into a cup-like cavity (socket) of another bone—such as the humerus in the shoulder girdle and femur in the hip girdle—permitting free movement in all planes."
      },
      {
        question: "How does a 'hinge joint' differ from a 'pivot joint' in movement and anatomical location?",
        options: [
          "Hinge joint allows 360° rotation at the neck; Pivot joint allows only back-and-forth bending at the knee",
          "Hinge joint allows back-and-forth movement in one plane like a door (elbow, knee, fingers); Pivot joint allows rotational movement around a central axis (neck joint between atlas and axis vertebrae allowing the head to turn side-to-side)",
          "Both hinge and pivot joints are completely immovable fibrous joints",
          "Hinge joints lack ligaments and cartilage, whereas pivot joints have no bones"
        ],
        answer: 1,
        explanation: "Hinge joints (elbow, knee, interphalangeal finger joints) permit flexion and extension in a single plane like a door hinge. A pivot joint (atlanto-axial joint in the neck, where a cylindrical bone rotates in a ring) lets us turn our head left and right."
      },
      {
        question: "Where are 'gliding joints', 'saddle joints', and 'fixed (immovable) joints' found in the human skeleton?",
        options: [
          "Gliding: shoulder; Saddle: knee; Fixed: lower jaw (mandible)",
          "Gliding: skull sutures; Saddle: neck; Fixed: wrist carpals",
          "Gliding: between wrist bones (carpals) and ankle bones (tarsals); Saddle: base of the human thumb (carpometacarpal joint); Fixed: sutures between flat skull/cranium bones and upper jaw",
          "All three are found only in the ribcage and nowhere else"
        ],
        answer: 2,
        explanation: "Gliding joints allow small bones of the wrist (carpals) and ankle (tarsals) to slide over one another. The saddle joint at the base of the thumb enables opposition (grasping). Fixed joints interlock cranium bones (and upper jaw) securely so they cannot move, protecting the brain."
      },
      {
        question: "In freely movable (synovial) joints like the knee or shoulder, what prevents the ends of the two bones from grinding painfully against each other?",
        options: [
          "Dry rough lignin layers on the bone tips",
          "Tendons wedged directly between the grinding bone surfaces",
          "Ciliated columnar epithelium beating inside the bone shaft",
          "Smooth articular hyaline cartilage covering the bone ends, lubricated by synovial fluid inside the joint capsule"
        ],
        answer: 3,
        explanation: "Hyaline cartilage coats and smoothens the articulating bone surfaces at joints, while lubricating synovial fluid reduces friction and absorbs shock during movement."
      },

      // --- 3.6 Skeletal System ---
      {
        question: "How many bones make up a normal adult human skeleton, and how is it divided into the 'axial skeleton' and 'appendicular skeleton'?",
        options: [
          "206 bones total — Axial skeleton (80 bones: skull, vertebral column, sternum, and ribs) forms the central axis; Appendicular skeleton (126 bones: forelimbs, hindlimbs, pectoral/shoulder girdle, and pelvic/hip girdle) forms the limbs and girdles",
          "300 bones in adults — Axial skeleton has 200 limb bones; Appendicular skeleton has 100 skull bones",
          "106 bones total — all located in the vertebral column",
          "206 bones total — all made exclusively of flexible cartilage without calcium"
        ],
        answer: 0,
        explanation: "Newborns have ~300 bones, many of which fuse during growth to leave 206 bones in an adult: 80 in the central axial skeleton (skull, backbone, ribcage) and 126 in the appendicular skeleton (limb bones + pectoral and pelvic girdles)."
      },
      {
        question: "Which of the following is a complete summary of the major functions of the human skeletal system?",
        options: [
          "Only external appearance, with no role in blood formation or mineral balance",
          "Structural framework & shape, protection of vital organs (brain by cranium, heart/lungs by ribcage, spinal cord by vertebral column), leverage for movement with muscles, blood cell production (haematopoiesis in red bone marrow), and storage of calcium & phosphorus",
          "Photosynthesis, transpiration, and translocation of sucrose",
          "Transmission of electrical nerve impulses from dendrites to axons"
        ],
        answer: 1,
        explanation: "Beyond giving shape, mechanical support, and attachment levers for skeletal muscles, the skeleton shields delicate internal organs, houses red bone marrow that manufactures RBCs, WBCs, and platelets, and serves as the body's main reservoir of calcium and phosphate minerals."
      },
      {
        question: "Which bone is the ONLY movable bone of the human skull, and which bone is the longest and strongest bone in the entire human body?",
        options: [
          "Movable skull bone: Nasal bone; Longest body bone: Humerus (upper arm)",
          "Movable skull bone: Upper jaw (maxilla); Longest body bone: Stapes (middle ear)",
          "Movable skull bone: Lower jaw (mandible); Longest & strongest body bone: Femur (thigh bone)",
          "Movable skull bone: Frontal cranium bone; Longest body bone: Clavicle (collarbone)"
        ],
        answer: 2,
        explanation: "All skull bones—including the upper jaw—are fused by immovable fixed joints EXCEPT the lower jaw (mandible), which moves to allow chewing and speaking. The femur (thigh bone) is the longest and strongest bone, whereas the stapes in the middle ear is the smallest."
      },
      {
        question: "Why is the human backbone (vertebral column) made of 33 small serially arranged vertebrae (26 fused bones in adults) separated by cartilaginous discs, rather than one single long rigid rod of bone?",
        options: [
          "A single solid rod would dissolve in blood plasma",
          "Small vertebrae prevent the spinal cord from reaching the brain",
          "Vertebrae contain chloroplasts that need gaps for sunlight",
          "A series of small vertebrae with intervertebral cartilage discs provides shock absorption and allows us to bend, twist, and maintain upright posture while still protecting the spinal cord inside"
        ],
        answer: 3,
        explanation: "If the backbone were a single rigid bone, we could never bend forward or twist our torso! Having stacked vertebrae cushioned by flexible cartilaginous discs gives both strength to protect the spinal cord and flexibility for movement."
      }
    ],

    templates: [
      // Template 1: Dynamic Plant Meristem Diagram Identification (A, B, C)
      function (h) {
        const zones = [
          {
            key: "A",
            name: "Apical meristem",
            func: "primary growth that increases the length of the stem and root tips",
            expl: "Zone A is at the shoot apex (apical meristem); its dividing cells elongate the stem and root."
          },
          {
            key: "B",
            name: "Intercalary meristem",
            func: "longitudinal growth near nodes / leaf bases (e.g., regrowing grazed grass or bamboo internodes)",
            expl: "Zone B lies at the nodes / bases of leaves and internodes (intercalary meristem), enabling rapid internode elongation."
          },
          {
            key: "C",
            name: "Lateral meristem (cambium)",
            func: "secondary growth that increases the girth (diameter/thickness) of the stem and root",
            expl: "Zone C runs parallel along the lateral sides of the stem (lateral meristem / cambium), increasing stem and root girth."
          }
        ];

        const chosen = h.pick(zones);
        const askByDiagram = h.randInt(0, 1) === 0;

        if (askByDiagram) {
          const { options, answer } = h.makeOptions(chosen.name, [
            ...zones.filter((z) => z.key !== chosen.key).map((z) => z.name),
            "Sclerenchyma permanent tissue"
          ]);
          return {
            question: `In the plant shoot diagram below, the red-highlighted region '${chosen.key}' is responsible for ${chosen.func}. Identify '${chosen.key}':`,
            figureSvg: renderMeristemSvg(chosen.key),
            options,
            answer,
            explanation: chosen.expl
          };
        }

        const { options, answer } = h.makeOptions(`Region ${chosen.key} (${chosen.name})`, [
          ...zones.filter((z) => z.key !== chosen.key).map((z) => `Region ${z.key} (${z.name})`),
          "Dead cork cells in the outer bark"
        ]);
        return {
          question: `Referring to the labeled plant shoot diagram, which region drives ${chosen.func}?`,
          figureSvg: renderMeristemSvg(),
          options,
          answer,
          explanation: chosen.expl
        };
      },

      // Template 2: Plant Permanent Tissues Classifier (Protective, Supportive, Conductive)
      function (h) {
        const tissues = [
          {
            name: "Parenchyma (with chlorenchyma / aerenchyma variants)",
            desc: "living, thin-walled, loosely packed cells with intercellular spaces that store food (or perform photosynthesis / provide buoyancy in water plants)",
            expl: "Parenchyma is a living simple permanent supportive/packing tissue; with chlorophyll it is chlorenchyma, and with air cavities in aquatic plants it is aerenchyma."
          },
          {
            name: "Collenchyma",
            desc: "living, elongated cells irregularly thickened at the corners with very little intercellular space, allowing tendrils and young stems to bend without breaking",
            expl: "Collenchyma provides flexible mechanical support to growing stems, leaf stalks (petioles), and tendrils."
          },
          {
            name: "Sclerenchyma",
            desc: "dead, long, narrow cells with thick lignified walls and no intercellular spaces, making coconut husk, seed coats, and nut shells hard and stiff",
            expl: "Sclerenchyma consists of dead cells heavily thickened with lignin for rigid mechanical strength."
          },
          {
            name: "Epidermis & Cork (Protective tissue)",
            desc: "outer single-layered cutin-coated sheet (with stomata in leaves) or multi-layered dead suberin-filled bark cells without intercellular spaces",
            expl: "Epidermis (waxy cutin) and cork (impervious suberin) are protective permanent tissues shielding plants from water loss, injury, and pathogens."
          },
          {
            name: "Xylem (Conductive tissue)",
            desc: "complex tissue of tracheids, vessels, fibres (dead, tubular) and parenchyma (living) that conducts water and minerals vertically upward from roots",
            expl: "Xylem is a vascular conductive tissue specialized for unidirectional upward transport of water and minerals and mechanical strength."
          },
          {
            name: "Phloem (Conductive tissue)",
            desc: "complex tissue of sieve cells, sieve tubes, companion cells, phloem parenchyma (living) and phloem fibres (dead) that translocates food in both directions",
            expl: "Phloem is the living food-conducting vascular tissue that transports sugars bidirectionally from leaves to storage and growing organs."
          }
        ];

        const chosen = h.pick(tissues);
        const distractors = tissues.filter((t) => t.name !== chosen.name).map((t) => t.name);
        const { options, answer } = h.makeOptions(chosen.name, h.shuffle(distractors));

        return {
          question: `A botanist examines a plant permanent tissue characterized by ${chosen.desc}. Identify this tissue:`,
          options,
          answer,
          explanation: chosen.expl
        };
      },

      // Template 3: Dynamic Neuron Diagram Identification (P, Q, R, S)
      function (h) {
        const parts = [
          {
            key: "P",
            name: "Dendrites",
            role: "short branched projections that receive incoming stimuli and conduct impulses toward the cell body",
            expl: "Label P points to the branching dendrites, which pick up signals from receptors or adjacent neurons."
          },
          {
            key: "Q",
            name: "Cell body (Cyton / Soma)",
            role: "main nucleated cytoplasmic part of the neuron that integrates incoming signals",
            expl: "Label Q points to the neuron's cell body (cyton/soma), containing the central nucleus and cytoplasm."
          },
          {
            key: "R",
            name: "Axon",
            role: "single long fibre (insulated by myelin segments) that carries electrical impulses away from the cell body",
            expl: "Label R points to the single long axon that transmits nerve impulses rapidly away from the cell body."
          },
          {
            key: "S",
            name: "Nerve endings (Axon terminals)",
            role: "terminal branches that release chemical neurotransmitters across a synapse to the next neuron or muscle",
            expl: "Label S points to the nerve endings (axon terminals), which relay the signal to target muscles, glands, or the next neuron's dendrites."
          }
        ];

        const chosen = h.pick(parts);
        const distractors = parts.filter((p) => p.key !== chosen.key).map((p) => p.name);
        const { options, answer } = h.makeOptions(chosen.name, distractors);

        return {
          question: `In the neuron diagram below, the red-highlighted part '${chosen.key}' consists of ${chosen.role}. What is '${chosen.key}'?`,
          figureSvg: renderNeuronSvg(chosen.key),
          options,
          answer,
          explanation: chosen.expl
        };
      },

      // Template 4: Animal Epithelial & Connective Tissue Matchmaker
      function (h) {
        const cases = [
          {
            cue: "lines the lung alveoli and blood capillaries as a single ultra-thin flat layer for rapid diffusion of gases and substances",
            ans: "Simple squamous epithelium",
            expl: "Simple squamous epithelium is an extremely thin, flat single-cell lining where transport/exchange occurs across a selectively permeable boundary."
          },
          {
            cue: "forms the outer skin in multiple stacked layers to protect the body against mechanical wear and tear",
            ans: "Stratified squamous epithelium",
            expl: "Skin epithelial cells are arranged in many layers (stratified squamous epithelium) to prevent abrasion and wear."
          },
          {
            cue: "lines the respiratory tract with tall pillar-like cells bearing hair-like projections that sweep mucus forward",
            ans: "Ciliated columnar epithelium",
            expl: "Ciliated columnar epithelium in the respiratory tract has motile cilia whose rhythmic beating clears mucus."
          },
          {
            cue: "lines kidney tubules and ducts of salivary glands with cube-shaped cells providing mechanical support and secretion",
            ans: "Cuboidal epithelium",
            expl: "Cuboidal epithelium consists of cube-shaped cells lining kidney tubules and salivary ducts."
          },
          {
            cue: "connects two bones together at a joint with high elasticity and strength while having very little matrix",
            ans: "Ligament (connective tissue)",
            expl: "Ligaments connect bone to bone; they are strong and elastic to stabilize joints while permitting movement."
          },
          {
            cue: "attaches a skeletal muscle to a bone with great tensile strength and limited flexibility",
            ans: "Tendon (connective tissue)",
            expl: "Tendons are tough fibrous connective tissues with limited flexibility that transmit muscle contraction force directly to bones."
          },
          {
            cue: "stores fat globules below the skin and around internal organs, acting as an energy reserve and thermal insulator",
            ans: "Adipose connective tissue",
            expl: "Adipose tissue cells are filled with fat droplets, insulating the body against heat loss and cushioning internal organs."
          },
          {
            cue: "fills spaces inside organs, supports internal organs between skin and muscles, and aids in tissue repair",
            ans: "Areolar connective tissue",
            expl: "Areolar connective tissue is found between skin and muscles, around blood vessels and nerves, and in bone marrow, supporting organs and tissue repair."
          }
        ];

        const chosen = h.pick(cases);
        const distractors = cases.filter((c) => c.ans !== chosen.ans).map((c) => c.ans);
        const { options, answer } = h.makeOptions(chosen.ans, h.shuffle(distractors));

        return {
          question: `Which animal tissue ${chosen.cue}?`,
          options,
          answer,
          explanation: chosen.expl
        };
      },

      // Template 5: Dynamic Arm Musculoskeletal System Diagram & Antagonistic Action
      function (h) {
        const askAction = h.randInt(0, 1) === 0;
        if (askAction) {
          const isFlexing = h.randInt(0, 1) === 0;
          const actionText = isFlexing
            ? "bend (flex) the forearm upward toward the shoulder"
            : "straighten (extend) the bent forearm back downward";
          const correct = isFlexing
            ? "Muscle A (biceps) contracts and pulls via tendon C, while Muscle B (triceps) relaxes"
            : "Muscle B (triceps) contracts to pull the ulna straight, while Muscle A (biceps) relaxes";
          const wrong = isFlexing
            ? [
                "Muscle B (triceps) contracts while Muscle A (biceps) relaxes",
                "Both Muscle A (biceps) and Muscle B (triceps) relax completely",
                "Muscle A (biceps) pushes the forearm down while ligament D contracts"
              ]
            : [
                "Muscle A (biceps) contracts while Muscle B (triceps) relaxes",
                "Muscle A (biceps) actively pushes the radius bone downward",
                "Tendon C contracts on its own while both muscles stay relaxed"
              ];
          const { options, answer } = h.makeOptions(correct, wrong);
          return {
            question: `Refer to the human arm musculoskeletal diagram. What coordinated antagonistic muscle action occurs to ${actionText}?`,
            figureSvg: renderArmMusculoskeletalSvg(isFlexing ? "A" : "B"),
            options,
            answer,
            explanation: `Skeletal muscles can only pull, never push. To ${isFlexing ? "bend (flex)" : "straighten (extend)"} the elbow hinge joint (E), ${correct.toLowerCase()}.`
          };
        }

        const labels = [
          {
            key: "A",
            ans: "Biceps muscle (striated voluntary flexor muscle)",
            expl: "Label A is the biceps skeletal muscle on the front of the humerus; its contraction flexes the elbow."
          },
          {
            key: "B",
            ans: "Triceps muscle (striated voluntary extensor muscle)",
            expl: "Label B is the triceps skeletal muscle on the back of the humerus; it acts antagonistically to the biceps to straighten the arm."
          },
          {
            key: "C",
            ans: "Tendon (fibrous connective tissue attaching biceps muscle to radius bone)",
            expl: "Label C points to the tough, inelastic tendon transmitting the pull of the biceps muscle to the forearm bone."
          },
          {
            key: "D",
            ans: "Ligament (elastic connective tissue binding humerus bone to forearm bone)",
            expl: "Label D points to the strong, elastic ligament connecting bone to bone across the elbow joint."
          },
          {
            key: "E",
            ans: "Elbow hinge joint (allowing movement in one plane)",
            expl: "Label E indicates the elbow hinge joint, which permits flexion and extension in a single plane like a door hinge."
          }
        ];

        const picked = h.pick(labels);
        const distractors = labels.filter((l) => l.key !== picked.key).map((l) => l.ans);
        const { options, answer } = h.makeOptions(picked.ans, h.shuffle(distractors));

        return {
          question: `In the musculoskeletal arm diagram below, what does the red-highlighted label '${picked.key}' represent?`,
          figureSvg: renderArmMusculoskeletalSvg(picked.key),
          options,
          answer,
          explanation: picked.expl
        };
      },

      // Template 6: Human Joints Identifier (Section 3.5)
      function (h) {
        const joints = [
          {
            example: "the shoulder joint (humerus in pectoral girdle) or hip joint (femur in pelvic girdle)",
            type: "Ball-and-socket joint",
            motion: "free movement and rotation in almost all directions",
            expl: "The rounded ball-like head of the humerus/femur fits into a cup-shaped socket of the girdle, giving multi-directional range of motion."
          },
          {
            example: "the elbow joint, knee joint, or joints between finger phalanges",
            type: "Hinge joint",
            motion: "back-and-forth flexion and extension in one single plane like a door",
            expl: "Hinge joints restrict side-to-side motion for stability while allowing smooth one-plane bending and straightening."
          },
          {
            example: "the neck joint where our skull/first vertebra (atlas) rotates on the second vertebra (axis)",
            type: "Pivot joint",
            motion: "rotational side-to-side turning around a central axis",
            expl: "In a pivot joint, a cylindrical projection of one bone rotates inside a ring formed by another bone and ligament."
          },
          {
            example: "the joints between the small carpal bones of the wrist or tarsal bones of the ankle",
            type: "Gliding (plane) joint",
            motion: "flat bone surfaces sliding or gliding smoothly over one another",
            expl: "Gliding joints between carpals or tarsals permit slight sliding movements in multiple directions."
          },
          {
            example: "the joint at the base of the human thumb (carpometacarpal joint)",
            type: "Saddle joint",
            motion: "two-plane movement allowing the thumb to cross the palm and oppose the fingers for grasping",
            expl: "A saddle joint has two interlocking saddle-shaped bone surfaces that give the human thumb its opposable grip."
          },
          {
            example: "the interlocking sutures between the flat bones of the cranium (brain box) and upper jaw",
            type: "Fixed (immovable / fibrous) joint",
            motion: "zero movement, providing rigid protection to the brain",
            expl: "Fixed joints fuse cranium bones tightly together so they cannot shift, forming a protective helmet around the brain."
          }
        ];

        const chosen = h.pick(joints);
        const distractors = joints.filter((j) => j.type !== chosen.type).map((j) => j.type);
        const { options, answer } = h.makeOptions(chosen.type, h.shuffle(distractors));

        return {
          question: `Which type of joint is found at ${chosen.example}, permitting ${chosen.motion}?`,
          options,
          answer,
          explanation: chosen.expl
        };
      },

      // Template 7: Skeletal System Divisions & Bone Counts (Section 3.6)
      function (h) {
        const items = [
          {
            q: "Which of the following structures belongs to the APPENDICULAR skeleton rather than the AXIAL skeleton?",
            correct: h.pick([
              "Femur, tibia, and pelvic (hip) girdle",
              "Humerus, radius, ulna, and pectoral (shoulder) girdle",
              "Carpals, metacarpals, and phalanges of the hand"
            ]),
            wrong: [
              "Cranium and facial bones of the skull",
              "Vertebral column (backbone)",
              "Ribcage (12 pairs of ribs) and sternum (breastbone)"
            ],
            expl: "The axial skeleton (80 bones) comprises the skull, vertebral column, ribs, and sternum. Limb bones and the pectoral/pelvic girdles (126 bones) form the appendicular skeleton."
          },
          {
            q: "Which set of organs is protected directly by the RIBCAGE (thoracic cage: 12 pairs of ribs + sternum + thoracic vertebrae)?",
            correct: "Heart and lungs",
            wrong: [
              "Brain and eyes",
              "Urinary bladder and reproductive organs",
              "Knee meniscus and ankle tarsals"
            ],
            expl: "The ribcage forms a flexible bony-cartilaginous cage in the chest that protects the heart and lungs while expanding and contracting during breathing."
          },
          {
            q: "Where are new red blood cells (RBCs), white blood cells (WBCs), and platelets continuously produced in an adult's musculoskeletal system?",
            correct: "Inside the red bone marrow of spongy bones (such as sternum, ribs, vertebrae, pelvis, and ends of long bones)",
            wrong: [
              "Inside the inelastic tendons attaching biceps to radius",
              "Inside the epidermal stratified squamous cells of outer skin",
              "Inside the synovial fluid cavity between joint cartilages"
            ],
            expl: "Haematopoiesis (formation of blood cells) takes place in the red bone marrow housed within spongy bone tissue."
          }
        ];

        const chosen = h.pick(items);
        const { options, answer } = h.makeOptions(chosen.correct, chosen.wrong);
        return {
          question: chosen.q,
          options,
          answer,
          explanation: chosen.expl
        };
      }
    ]
  });
})();
