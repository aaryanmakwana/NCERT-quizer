(() => {
  /**
   * Renders a clean labeled Animal Cell cross-section SVG.
   * Pointer labels A–F highlight key organelles for diagram identification MCQs.
   */
  function renderAnimalCellSvg(highlightKey = null) {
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
      <svg viewBox="0 0 420 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Labeled diagram of an animal cell with parts A to F">
        <rect x="0" y="0" width="420" height="280" fill="#ffffff" rx="8" />
        <text x="210" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">Animal Cell (Eukaryotic)</text>

        <!-- Cell Membrane (A) -->
        <ellipse cx="210" cy="150" rx="135" ry="102" fill="#eff6ff" stroke="#2563eb" stroke-width="3" />
        <!-- Cytoplasm texture -->
        <ellipse cx="210" cy="150" rx="126" ry="93" fill="#f8fafc" stroke="none" />

        <!-- Rough Endoplasmic Reticulum (C) around nucleus -->
        <path d="M 148 115 Q 130 135 145 158 Q 132 175 154 190" fill="none" stroke="#7c3aed" stroke-width="3.2" stroke-linecap="round" />
        <path d="M 140 122 Q 120 145 138 168" fill="none" stroke="#7c3aed" stroke-width="2.6" stroke-linecap="round" />
        <!-- Ribosome dots on RER -->
        <circle cx="144" cy="121" r="2" fill="#4c1d95" />
        <circle cx="137" cy="136" r="2" fill="#4c1d95" />
        <circle cx="141" cy="151" r="2" fill="#4c1d95" />
        <circle cx="139" cy="171" r="2" fill="#4c1d95" />
        <circle cx="149" cy="185" r="2" fill="#4c1d95" />
        <circle cx="130" cy="133" r="2" fill="#4c1d95" />
        <circle cx="129" cy="152" r="2" fill="#4c1d95" />

        <!-- Nucleus + Nucleolus (B) -->
        <circle cx="195" cy="150" r="38" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.5" stroke-dasharray="10 3" />
        <circle cx="195" cy="150" r="13" fill="#7c3aed" />
        <path d="M 175 138 Q 190 128 210 140 M 178 165 Q 198 174 214 160" fill="none" stroke="#8b5cf6" stroke-width="1.3" />

        <!-- Mitochondrion (D) -->
        <g transform="translate(278, 112) rotate(-22)">
          <ellipse cx="0" cy="0" rx="26" ry="13" fill="#fef3c7" stroke="#d97706" stroke-width="2.2" />
          <path d="M -18 0 L -11 -6 L -5 6 L 2 -6 L 9 6 L 16 -4 L 19 0" fill="none" stroke="#d97706" stroke-width="1.8" stroke-linejoin="round" />
        </g>

        <!-- Second smaller mitochondrion -->
        <g transform="translate(152, 212) rotate(18)">
          <ellipse cx="0" cy="0" rx="20" ry="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" />
          <path d="M -13 0 L -7 -4 L -1 4 L 5 -4 L 11 4 L 14 0" fill="none" stroke="#d97706" stroke-width="1.5" />
        </g>

        <!-- Golgi Apparatus (E) -->
        <path d="M 250 166 Q 272 158 292 168" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" />
        <path d="M 247 175 Q 272 167 295 177" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" />
        <path d="M 251 184 Q 272 176 291 186" fill="none" stroke="#059669" stroke-width="3" stroke-linecap="round" />
        <circle cx="299" cy="171" r="3" fill="#10b981" />
        <circle cx="243" cy="180" r="2.8" fill="#10b981" />

        <!-- Lysosome (F) -->
        <circle cx="238" cy="215" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="2" />
        <circle cx="235" cy="212" r="1.8" fill="#dc2626" />
        <circle cx="242" cy="216" r="1.8" fill="#dc2626" />
        <circle cx="237" cy="219" r="1.8" fill="#dc2626" />

        <!-- Free Ribosomes -->
        <circle cx="175" cy="92" r="2" fill="#334155" />
        <circle cx="222" cy="95" r="2" fill="#334155" />
        <circle cx="245" cy="138" r="2" fill="#334155" />

        <!-- Pointer lines -->
        <line x1="88" y1="88" x2="46" y2="66" stroke="#475569" stroke-width="1.4" />
        <line x1="195" y1="137" x2="195" y2="42" stroke="#475569" stroke-width="1.4" />
        <line x1="133" y1="150" x2="46" y2="155" stroke="#475569" stroke-width="1.4" />
        <line x1="292" y1="104" x2="372" y2="72" stroke="#475569" stroke-width="1.4" />
        <line x1="292" y1="177" x2="374" y2="177" stroke="#475569" stroke-width="1.4" />
        <line x1="247" y1="221" x2="358" y2="244" stroke="#475569" stroke-width="1.4" />

        ${badge("A", 36, 62)}
        ${badge("B", 195, 34)}
        ${badge("C", 36, 155)}
        ${badge("D", 380, 68)}
        ${badge("E", 382, 177)}
        ${badge("F", 368, 245)}
      </svg>
    `;
  }

  /**
   * Renders a labeled Plant Cell SVG highlighting plant-specific structures
   * (Cell Wall, Plasma Membrane, Central Vacuole, Chloroplast, Nucleus, Mitochondrion).
   */
  function renderPlantCellSvg(highlightKey = null) {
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
      <svg viewBox="0 0 420 285" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Labeled diagram of a plant cell with parts P to U">
        <rect x="0" y="0" width="420" height="285" fill="#ffffff" rx="8" />
        <text x="210" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">Plant Cell (Eukaryotic)</text>

        <!-- Rigid Hexagonal/Rectangular Cell Wall (P) -->
        <polygon points="105,44 315,44 342,152 315,256 105,256 78,152" fill="#dcfce7" stroke="#15803d" stroke-width="4" stroke-linejoin="round" />
        <!-- Inner Plasma Membrane (Q) -->
        <polygon points="113,53 307,53 332,152 307,247 113,247 88,152" fill="#f0fdf4" stroke="#22c55e" stroke-width="2" stroke-linejoin="round" />

        <!-- Large Central Vacuole (R) -->
        <path d="M 175 80 Q 285 75 295 148 Q 292 222 190 220 Q 155 215 160 150 Q 158 92 175 80 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />

        <!-- Peripheral Nucleus (T) pushed to side by vacuole -->
        <circle cx="128" cy="138" r="25" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.2" />
        <circle cx="128" cy="138" r="8.5" fill="#7c3aed" />

        <!-- Chloroplast 1 (S) with grana stacks -->
        <g transform="translate(138, 208) rotate(12)">
          <ellipse cx="0" cy="0" rx="24" ry="12" fill="#bbf7d0" stroke="#166534" stroke-width="2" />
          <line x1="-12" y1="-5" x2="-12" y2="5" stroke="#166534" stroke-width="3.5" />
          <line x1="0" y1="-6" x2="0" y2="6" stroke="#166534" stroke-width="3.5" />
          <line x1="12" y1="-5" x2="12" y2="5" stroke="#166534" stroke-width="3.5" />
          <line x1="-12" y1="0" x2="12" y2="0" stroke="#166534" stroke-width="1.2" />
        </g>

        <!-- Chloroplast 2 -->
        <g transform="translate(148, 76) rotate(-10)">
          <ellipse cx="0" cy="0" rx="20" ry="10" fill="#bbf7d0" stroke="#166534" stroke-width="1.8" />
          <line x1="-9" y1="-4" x2="-9" y2="4" stroke="#166534" stroke-width="3" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="#166534" stroke-width="3" />
          <line x1="9" y1="-4" x2="9" y2="4" stroke="#166534" stroke-width="3" />
        </g>

        <!-- Mitochondrion (U) -->
        <g transform="translate(274, 232) rotate(-14)">
          <ellipse cx="0" cy="0" rx="19" ry="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" />
          <path d="M -12 0 L -6 -4 L 0 4 L 6 -4 L 12 3" fill="none" stroke="#d97706" stroke-width="1.5" />
        </g>

        <!-- Pointer lines -->
        <line x1="92" y1="92" x2="40" y2="68" stroke="#475569" stroke-width="1.4" />
        <line x1="100" y1="115" x2="40" y2="115" stroke="#475569" stroke-width="1.4" />
        <line x1="103" y1="138" x2="40" y2="165" stroke="#475569" stroke-width="1.4" />
        <line x1="138" y1="215" x2="46" y2="232" stroke="#475569" stroke-width="1.4" />
        <line x1="235" y1="142" x2="374" y2="112" stroke="#475569" stroke-width="1.4" />
        <line x1="286" y1="232" x2="374" y2="232" stroke="#475569" stroke-width="1.4" />

        ${badge("P", 30, 65)}
        ${badge("Q", 30, 115)}
        ${badge("T", 30, 165)}
        ${badge("S", 36, 234)}
        ${badge("R", 384, 110)}
        ${badge("U", 384, 232)}
      </svg>
    `;
  }

  /**
   * Renders a labeled Prokaryotic (Bacterial) Cell SVG with parts W, X, Y, Z.
   */
  function renderProkaryoteSvg(highlightKey = null) {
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
      <svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Labeled diagram of a prokaryotic bacterial cell with parts W, X, Y, Z">
        <rect x="0" y="0" width="420" height="230" fill="#ffffff" rx="8" />
        <text x="210" y="20" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">Prokaryotic Cell (Bacterium)</text>

        <!-- Capsule & Cell Wall (W) -->
        <rect x="70" y="68" width="230" height="104" rx="52" fill="#fef9c3" stroke="#ca8a04" stroke-width="4" />
        <!-- Plasma Membrane -->
        <rect x="78" y="76" width="214" height="88" rx="44" fill="#fffbeb" stroke="#eab308" stroke-width="2" />

        <!-- Nucleoid: naked coiled circular DNA without nuclear membrane (X) -->
        <path d="M 135 120 C 145 96, 175 144, 190 112 C 205 88, 220 148, 238 118 C 248 100, 222 142, 195 130 C 172 118, 152 142, 135 120 Z" fill="none" stroke="#dc2626" stroke-width="2.4" />

        <!-- 70S Ribosomes (Y) -->
        <circle cx="112" cy="106" r="2.6" fill="#1e293b" />
        <circle cx="122" cy="138" r="2.6" fill="#1e293b" />
        <circle cx="256" cy="105" r="2.6" fill="#1e293b" />
        <circle cx="264" cy="134" r="2.6" fill="#1e293b" />
        <circle cx="182" cy="94" r="2.6" fill="#1e293b" />
        <circle cx="212" cy="148" r="2.6" fill="#1e293b" />

        <!-- Flagellum (Z) -->
        <path d="M 300 120 Q 332 95 355 122 Q 378 148 402 116" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />

        <!-- Pointer lines -->
        <line x1="115" y1="68" x2="80" y2="40" stroke="#475569" stroke-width="1.4" />
        <line x1="190" y1="114" x2="195" y2="40" stroke="#475569" stroke-width="1.4" />
        <line x1="256" y1="105" x2="295" y2="42" stroke="#475569" stroke-width="1.4" />
        <line x1="355" y1="122" x2="368" y2="188" stroke="#475569" stroke-width="1.4" />

        ${badge("W", 72, 36)}
        ${badge("X", 195, 34)}
        ${badge("Y", 302, 38)}
        ${badge("Z", 372, 196)}
      </svg>
    `;
  }

  NCERTQuiz.registerChapter({
    classLevel: "Class 9",
    subjectId: "science",
    chapter: "Ch 2: The Building Block of Life",
    questions: [
      // --- 1. Difference between Cell Membrane and Cell Wall ---
      {
        question: "Which of the following correctly distinguishes the cell membrane (plasma membrane) from the cell wall?",
        options: [
          "The cell membrane is living, flexible, and selectively permeable, whereas the cell wall is non-living, rigid, and freely permeable",
          "The cell membrane is made of cellulose, whereas the cell wall is made of lipids and proteins",
          "The cell membrane is found only in plant cells, whereas the cell wall is found in both plant and animal cells",
          "The cell membrane is completely impermeable, whereas the cell wall is selectively permeable"
        ],
        answer: 0,
        explanation: "The plasma membrane is a living, flexible phospholipid-protein bilayer present in all cells and is selectively permeable. The cell wall (absent in animals) is a rigid, non-living outer layer (cellulose in plants) that is freely permeable."
      },
      {
        question: "What is the primary chemical composition of the plasma membrane compared to the plant cell wall?",
        options: [
          "Plasma membrane: cellulose; Plant cell wall: chitin",
          "Plasma membrane: lipids and proteins; Plant cell wall: cellulose",
          "Plasma membrane: peptidoglycan; Plant cell wall: phospholipids",
          "Plasma membrane: starch; Plant cell wall: glycogen"
        ],
        answer: 1,
        explanation: "The plasma membrane is composed mainly of phospholipids and proteins, while the plant cell wall is composed chiefly of cellulose, a complex structural carbohydrate."
      },
      {
        question: "Why is the plasma membrane called a 'selectively permeable membrane', unlike the cell wall?",
        options: [
          "It allows all substances to enter and exit without restriction",
          "It allows only water to cross and blocks all gases like O₂ and CO₂",
          "It permits the entry and exit of some specific materials while preventing the movement of others",
          "It blocks water completely while allowing large proteins to diffuse freely"
        ],
        answer: 2,
        explanation: "The plasma membrane regulates transport—allowing water, gases (CO₂, O₂), and selected ions/molecules through while restricting others—whereas the cell wall is freely permeable to water and dissolved substances."
      },
      {
        question: "Fungi and bacteria also possess cell walls outside their cell membranes, just like plants. However, fungal and bacterial cell walls are mainly composed of:",
        options: [
          "Cellulose in both fungi and bacteria",
          "Glycogen in fungi and starch in bacteria",
          "Phospholipids in fungi and cholesterol in bacteria",
          "Chitin in fungi and peptidoglycan in bacteria"
        ],
        answer: 3,
        explanation: "While plant cell walls are made of cellulose, fungal cell walls are made of chitin and bacterial cell walls are made of peptidoglycan (murein)."
      },

      // --- 2. Difference between RER and SER structure & function ---
      {
        question: "Structurally, how does Rough Endoplasmic Reticulum (RER) differ from Smooth Endoplasmic Reticulum (SER)?",
        options: [
          "RER has ribosomes attached to its outer cytoplasmic surface (chiefly flattened cisternae), whereas SER lacks ribosomes and mainly forms branching tubules",
          "RER is enclosed by a double membrane, whereas SER has no membrane",
          "RER is made of cellulose microfibrils, whereas SER is made of DNA strands",
          "RER contains chlorophyll pigments, whereas SER contains carotenoid pigments"
        ],
        answer: 0,
        explanation: "RER looks 'rough' under a microscope because ribosomes are studded on its outer surface (mostly arranged as flattened sacs/cisternae), while SER lacks ribosomes and consists mainly of a network of smooth tubules."
      },
      {
        question: "Which statement accurately compares the primary functions of Rough ER (RER) and Smooth ER (SER)?",
        options: [
          "RER synthesizes lipids and fats, whereas SER synthesizes proteins and RNA",
          "RER synthesizes proteins (via attached ribosomes), whereas SER synthesizes lipids/steroids and detoxifies poisons and drugs in vertebrate liver cells",
          "RER performs photosynthesis, whereas SER performs cellular respiration",
          "RER digests worn-out organelles, whereas SER packages chromosomes during meiosis"
        ],
        answer: 1,
        explanation: "RER manufactures proteins and sends them to other cell parts, whereas SER manufactures fat/lipid molecules and plays a crucial role in detoxifying many poisons and drugs in vertebrate liver cells."
      },
      {
        question: "What is 'membrane biogenesis', and how do RER and SER cooperate in it?",
        options: [
          "Breaking down the nuclear membrane during cell division using lysosomal enzymes",
          "Forming a rigid cellulose cell wall around animal cells",
          "Building the cell membrane using proteins synthesized by RER and lipids synthesized by SER",
          "Converting chloroplasts into chromoplasts during fruit ripening"
        ],
        answer: 2,
        explanation: "Some of the proteins built by RER and lipids built by SER are used to construct and repair the plasma membrane—a process known as membrane biogenesis."
      },

      // --- 3. Difference between Chloroplasts and Chromoplasts ---
      {
        question: "Which of the following correctly differentiates chloroplasts from non-green chromoplasts?",
        options: [
          "Chloroplasts are found in roots and store starch, whereas chromoplasts are found only in animal skin cells",
          "Chloroplasts lack DNA and ribosomes, whereas chromoplasts contain the cell's main nucleus",
          "Chloroplasts are single-membrane sacs, whereas chromoplasts have no membrane",
          "Chloroplasts contain green chlorophyll (along with yellow/orange pigments) and perform photosynthesis, whereas non-green chromoplasts contain carotenoids (like carotene and xanthophyll) that give flowers and ripe fruits yellow, orange, or red colours"
        ],
        answer: 3,
        explanation: "Chloroplasts are chlorophyll-containing plastids essential for photosynthesis in plants. Other chromoplasts lack chlorophyll and are rich in fat-soluble carotenoid pigments that colour petals and ripe fruits to attract pollinators and seed dispersers."
      },
      {
        question: "When a raw green tomato or mango ripens and turns bright red or yellow-orange, what cellular change takes place?",
        options: [
          "Chloroplasts transform into chromoplasts as green chlorophyll breaks down and red/orange carotenoid pigments accumulate",
          "Chromoplasts transform into leucoplasts and synthesize chlorophyll",
          "Lysosomes digest the cell wall and turn the cytoplasm red",
          "Smooth ER converts into Rough ER and secretes red anthocyanin proteins"
        ],
        answer: 0,
        explanation: "During fruit ripening, green chloroplasts lose chlorophyll and convert into carotenoid-rich chromoplasts, changing the fruit's colour from green to yellow, orange, or red."
      },
      {
        question: "Plastids are classified into chromoplasts (coloured plastids, including green chloroplasts) and leucoplasts. What is the main role of leucoplasts?",
        options: [
          "They trap solar energy to split water molecules during photosynthesis",
          "They are colourless plastids in storage organs (like roots and tubers) that store starch, oils, and protein granules",
          "They impart purple and red colours to flower petals",
          "They synthesize ATP during aerobic respiration in animal muscle cells"
        ],
        answer: 1,
        explanation: "Leucoplasts are white or colourless plastids primarily found in non-photosynthetic plant parts (roots, underground stems, seeds) where they store starch (amyloplasts), oils (elaioplasts), and proteins (aleuroplasts)."
      },

      // --- 4. Cell Diagrams & Organelle Identification ---
      {
        question: "In the given animal cell diagram, identify the organelle labelled 'D' (with folded inner cristae) and its primary function:",
        figureSvg: renderAnimalCellSvg("D"),
        options: [
          "Golgi apparatus — modifies, stores, and packages products in vesicles",
          "Chloroplast — synthesizes glucose by photosynthesis",
          "Mitochondrion — generates cellular energy in the form of ATP",
          "Lysosome — digests foreign materials and worn-out organelles"
        ],
        answer: 2,
        explanation: "Label D points to the mitochondrion, recognizable by its smooth outer membrane and deeply folded inner membrane (cristae), where ATP ('energy currency of the cell') is produced."
      },
      {
        question: "In the animal cell diagram shown, which parts are indicated by labels 'C' and 'E' respectively?",
        figureSvg: renderAnimalCellSvg(),
        options: [
          "C: Smooth Endoplasmic Reticulum (SER); E: Mitochondrion",
          "C: Golgi apparatus; E: Central vacuole",
          "C: Cell wall; E: Chloroplast",
          "C: Rough Endoplasmic Reticulum (RER); E: Golgi apparatus"
        ],
        answer: 3,
        explanation: "Label C shows ribosome-studded membrane sheets near the nucleus (Rough ER), while label E shows parallel flattened membrane-bound cisternae with vesicles at their edges (Golgi apparatus)."
      },
      {
        question: "Observe the plant cell diagram. What do labels 'P', 'R', and 'S' represent respectively?",
        figureSvg: renderPlantCellSvg(),
        options: [
          "P: Cell wall, R: Central vacuole, S: Chloroplast",
          "P: Plasma membrane, R: Nucleus, S: Mitochondrion",
          "P: Cell wall, R: Nucleus, S: Golgi apparatus",
          "P: Capsule, R: Cytoplasm, S: Ribosome"
        ],
        answer: 0,
        explanation: "P is the rigid outer cell wall, R is the large central sap vacuole occupying 50–90% of cell volume (pushing nucleus T to the side), and S is a chloroplast containing stacked grana."
      },
      {
        question: "In the prokaryotic bacterial cell diagram shown, what does label 'X' represent?",
        figureSvg: renderProkaryoteSvg("X"),
        options: [
          "True nucleus — chromatin enclosed within a double-layered porous nuclear envelope",
          "Nucleoid — an undefined nuclear region containing naked circular DNA without a nuclear membrane",
          "Rough Endoplasmic Reticulum — ribosome-coated membrane sheets",
          "Mitochondrion — double-membrane ATP-generating organelle"
        ],
        answer: 1,
        explanation: "Prokaryotes lack a nuclear membrane; their genetic material (a single circular DNA molecule) lies directly in the cytoplasm in a region called the nucleoid (X)."
      },

      // --- 5. Cells Placed in Different Solutions (Salt, Pure Water, Sugar, Alcohol, Boiled Cells) ---
      {
        question: "What happens when human red blood cells (RBCs) are placed in pure (distilled) water versus a concentrated salt solution?",
        options: [
          "In pure water they shrink; in concentrated salt solution they swell and burst",
          "In pure water they become turgid without bursting because of their cell wall; in salt solution they remain unchanged",
          "In pure water they swell and burst (haemolysis) due to endosmosis; in concentrated salt solution they lose water and shrink/crenate due to exosmosis",
          "They neither gain nor lose water in either solution because animal cell membranes are impermeable to water"
        ],
        answer: 2,
        explanation: "Pure water is hypotonic to RBC cytoplasm, causing rapid water entry (endosmosis); lacking a rigid cell wall, RBCs burst. Concentrated salt solution is hypertonic, drawing water out (exosmosis) so RBCs shrivel."
      },
      {
        question: "Why does a living plant cell (such as an onion peel or Rhoeo leaf cell) swell up in pure/normal water without bursting, unlike an animal red blood cell?",
        options: [
          "Plant cells do not allow water to enter by osmosis",
          "The chloroplasts pump excess water out using chlorophyll",
          "Pure water is hypertonic to plant cell sap",
          "The swollen protoplast pushes against the rigid outer cell wall, which exerts an equal opposite wall pressure that prevents bursting"
        ],
        answer: 3,
        explanation: "In a hypotonic medium (pure water), water enters the plant cell by endosmosis, making it turgid. The rigid cellulose cell wall exerts equal pressure against the expanding cell contents, preventing it from bursting."
      },
      {
        question: "When a living Rhoeo leaf peel is mounted in a strong (hypertonic) salt or sugar solution and observed under a microscope, the coloured contents shrink away from the cell wall. This phenomenon is called:",
        options: [
          "Plasmolysis",
          "Endocytosis",
          "Haemolysis",
          "Membrane biogenesis"
        ],
        answer: 0,
        explanation: "Plasmolysis is the shrinkage or contraction of the living protoplast of a plant cell away from its rigid cell wall due to water loss (exosmosis) in a hypertonic salt or sugar solution."
      },
      {
        question: "If Rhoeo leaf cells are first boiled in water for a few minutes (or killed by soaking in alcohol) and then placed in a concentrated salt/sugar solution, what is observed?",
        options: [
          "Plasmolysis occurs twice as fast because dead membranes pump water out actively",
          "Plasmolysis does NOT occur because boiling or alcohol kills the cells and destroys the selective permeability of the plasma membrane",
          "The cells divide rapidly by mitosis to repair the membrane",
          "The cell wall dissolves completely while the plasma membrane remains intact"
        ],
        answer: 1,
        explanation: "Boiling denatures membrane proteins and alcohol dissolves membrane lipids, killing the cell and destroying the selective permeability of the plasma membrane. Hence, only living cells can exhibit osmosis and plasmolysis!"
      },
      {
        question: "What is the effect of immersing a green leaf or living cell in ethyl alcohol (ethanol), as often done during starch-test experiments?",
        options: [
          "Alcohol acts as an isotonic medium that keeps the cell alive and turgid indefinitely",
          "Alcohol stimulates chloroplasts to double their rate of photosynthesis",
          "Alcohol dissolves membrane lipids and extracts chlorophyll pigments, killing and decolorizing the cells and making membranes leaky",
          "Alcohol thickens the plasma membrane and blocks all solute movement"
        ],
        answer: 2,
        explanation: "Alcohol is an organic solvent that disrupts the phospholipid bilayer of cell and organelle membranes (causing cell death/leakage) and dissolves fat-soluble pigments like chlorophyll, bleaching the leaf."
      },
      {
        question: "Dry raisins or apricots are first placed in plain water for some time and then transferred into a concentrated sugar/salt solution. What happens sequentially?",
        options: [
          "They first shrink in plain water, and then swell and burst in the concentrated solution",
          "They swell in both plain water and concentrated sugar solution",
          "No change occurs because dry raisins have dead cell walls",
          "They first swell by gaining water (endosmosis) in plain water, and then shrink by losing water (exosmosis) in the concentrated solution"
        ],
        answer: 3,
        explanation: "Plain water is hypotonic relative to the raisin's interior, so water enters by endosmosis and swells it. Concentrated sugar/salt solution is hypertonic, so water leaves by exosmosis and the raisin shrinks."
      },
      {
        question: "What happens to a cell placed in an isotonic solution (e.g., 0.9% NaCl saline for human RBCs)?",
        options: [
          "Water crosses the cell membrane in both directions at equal rates, so there is no net movement of water and cell size stays constant",
          "Water moves strictly inward, causing the cell to double in size",
          "All water movement across the membrane stops completely",
          "The cell undergoes immediate plasmolysis"
        ],
        answer: 0,
        explanation: "An isotonic solution has the exact same solute/water concentration as the cell interior. Water molecules still diffuse both in and out, but the rates are equal, yielding zero net water change."
      },

      // --- 6. Thermophiles ---
      {
        question: "What are 'thermophiles', and which group of organisms do most extreme thermophiles belong to?",
        options: [
          "Multicellular eukaryotic plants that grow exclusively under polar ice caps below 0°C",
          "Heat-loving prokaryotic microorganisms (especially Archaea and certain bacteria) that thrive in extremely hot habitats like hot springs and deep-sea hydrothermal vents (often 45°C–100°C+)",
          "Viruses that can replicate only inside human red blood cells at 37°C",
          "Unicellular fungi that burst whenever the temperature rises above 25°C"
        ],
        answer: 1,
        explanation: "Thermophiles ('heat-lovers') are extremophilic prokaryotes—predominantly Archaea and some bacteria like Thermus aquaticus—adapted to survive and reproduce at high temperatures in hot springs and hydrothermal vents."
      },
      {
        question: "How are the cells of thermophiles structurally adapted to survive boiling-hot environments without their cells falling apart?",
        options: [
          "They lack a plasma membrane and have a shell made of pure metallic iron",
          "They store ice crystals inside large central vacuoles to cool their nuclei",
          "They possess heat-stable (thermostable) enzymes/proteins and specialized lipid membranes (such as ether-linked lipids or saturated fatty acids) that resist melting and denaturation at high temperatures",
          "They replace all DNA and ribosomes with cellulose fibres"
        ],
        answer: 2,
        explanation: "Normal cell proteins denature and lipid bilayers become overly fluid at high heat, but thermophiles have tightly folded thermostable enzymes and specialized heat-resistant membrane lipids (often monolayer/ether-linked in Archaea)."
      },

      // --- 7. Telescope vs Microscope (Optical Instruments & History of Discovery) ---
      {
        question: "Why cannot a telescope be used to observe biological cells, requiring a microscope instead?",
        options: [
          "A telescope uses sound waves while a microscope uses X-rays exclusively",
          "Telescopes can only form inverted images, whereas microscopes cannot use glass lenses",
          "Telescopes absorb all visible light from living specimens",
          "A telescope is designed with long-focal-length objectives to gather light from large, distant celestial objects, whereas a microscope uses short-focal-length lenses to magnify tiny, nearby objects like cells"
        ],
        answer: 3,
        explanation: "Telescopes bring distant astronomical objects (stars, planets) into view, whereas compound microscopes use short-focal-length objective and eyepiece lenses to achieve high magnification and resolution of microscopic, close-up specimens like cells."
      },
      {
        question: "In the 17th century, which scientist observed thin slices of cork under his self-designed microscope (inspired by lens-making advances from early telescopes) and coined the term 'cell' in 1665?",
        options: [
          "Robert Hooke",
          "Galileo Galilei",
          "Antonie van Leeuwenhoek",
          "Robert Brown"
        ],
        answer: 0,
        explanation: "In 1665, Robert Hooke examined a thin slice of cork under a self-designed primitive microscope, noticed honeycomb-like compartments (dead cell walls), and named them 'cells' (Latin for 'little rooms')."
      },
      {
        question: "Who was the first to observe free-living cells (such as bacteria, protozoa, and pond-water organisms) in 1674 using an improved single-lens microscope?",
        options: [
          "Robert Hooke",
          "Antonie van Leeuwenhoek",
          "Camillo Golgi",
          "Purkinje"
        ],
        answer: 1,
        explanation: "While Robert Hooke saw dead cork cell walls in 1665, Antonie van Leeuwenhoek crafted superior high-magnification lenses and first observed living, motile cells in pond water in 1674."
      },

      // --- 8. Cell Sizes & Shapes ---
      {
        question: "Which of the following correctly identifies the smallest known autonomous living cell and the largest known single cell?",
        options: [
          "Smallest: Human red blood cell (~7 µm); Largest: Human nerve cell (~1 m wide)",
          "Smallest: Amoeba; Largest: Blue whale muscle cell",
          "Smallest: Mycoplasma (PPLO, ~0.1–0.3 µm); Largest: Ostrich egg (~15–18 cm)",
          "Smallest: Hen's egg; Largest: Giant redwood tree"
        ],
        answer: 2,
        explanation: "Mycoplasma (Pleuropneumonia-Like Organisms, PPLO) are the smallest wall-less prokaryotic cells (~0.1–0.3 µm), while an unfertilized ostrich egg is the largest isolated single cell by volume/diameter (~15–18 cm)."
      },
      {
        question: "Which is the longest cell in the human body, and how does the size of cells in a huge elephant compare with those in a tiny rat?",
        options: [
          "Longest human cell: Red blood cell; Elephant cells are about 10,000 times larger than rat cells",
          "Longest human cell: Ovum; Rat cells are prokaryotic while elephant cells are eukaryotic",
          "Longest human cell: White blood cell; Cell size is directly proportional to an animal's mass",
          "Longest human cell: Nerve cell (neuron, up to ~1 metre); Cell size does NOT depend on the body size of the animal—an elephant simply has many more cells than a rat, not bigger cells"
        ],
        answer: 3,
        explanation: "Nerve cells (neurons) can reach ~1 metre in length to transmit impulses rapidly. Cell size is related to its function, not the organism's size—an elephant and a rat have similarly sized cells, with the elephant having trillions more."
      },
      {
        question: "Why are most metabolically active cells microscopic in size rather than growing into one giant macroscopic cell?",
        options: [
          "Smaller cells maintain a high surface-area-to-volume ratio, allowing rapid exchange of nutrients, gases, and wastes across the plasma membrane",
          "A large plasma membrane automatically turns into a rigid cell wall",
          "DNA cannot replicate if a cell exceeds 10 micrometres",
          "Gravity crushes any cell larger than 1 micrometre"
        ],
        answer: 0,
        explanation: "As a cell's radius increases, volume grows much faster (r³) than surface area (r²). Staying small keeps a high surface-area-to-volume ratio so diffusion/transport across the membrane can meet the cytoplasm's metabolic needs."
      },

      // --- 9. Unicellular Organisms ---
      {
        question: "Which group below contains ONLY unicellular organisms?",
        options: [
          "Amoeba, Hydra, Spirogyra, and Mushroom",
          "Amoeba, Chlamydomonas, Paramecium, and Bacteria",
          "Paramecium, Yeast, Bread mould (Rhizopus), and Earthworm",
          "Chlamydomonas, Volvox, Fern, and Moss"
        ],
        answer: 1,
        explanation: "Amoeba, Paramecium (protozoans), Chlamydomonas (unicellular green alga), yeast, and bacteria consist of a single cell that performs all life functions."
      },
      {
        question: "How does Amoeba acquire its food from the external environment, and why is this possible?",
        options: [
          "By plasmolysis through a rigid cellulose cell wall",
          "Through fixed mouth pores lined by chitin",
          "By endocytosis (phagocytosis), forming pseudopodia made possible by the flexibility of its plasma membrane",
          "By absorbing sunlight in chloroplasts"
        ],
        answer: 2,
        explanation: "The flexibility of the cell membrane enables Amoeba to extend false feet (pseudopodia) and engulf food particles from the external medium into a food vacuole—a process called endocytosis."
      },
      {
        question: "How does 'division of labour' operate in a unicellular organism like Paramecium compared to a multicellular organism like a human?",
        options: [
          "Unicellular organisms have no division of labour at any level, even inside the cell",
          "Unicellular organisms divide tasks among separate heart, lung, and kidney cells",
          "Multicellular organisms have no organelles inside their cells",
          "In a unicellular organism, a single cell performs all life processes via specialized internal cell organelles; in a multicellular organism, different specialized tissues and organs perform different functions"
        ],
        answer: 3,
        explanation: "Even a single cell exhibits division of labour at the subcellular level—specific organelles synthesize proteins, release energy, digest food, or expel excess water (e.g., contractile vacuole in Amoeba/Paramecium)."
      },

      // --- 10. Structure of Cell & The Cell Interior (Prokaryotes, Eukaryotes, Organelles) ---
      {
        question: "Who coined the term 'protoplasm' in 1839 for the living fluid substance of the cell, and who discovered the cell nucleus in 1831?",
        options: [
          "Purkinje coined 'protoplasm' (1839); Robert Brown discovered the nucleus (1831)",
          "Robert Hooke coined 'protoplasm'; Leeuwenhoek discovered the nucleus",
          "Schleiden coined 'protoplasm'; Virchow discovered the nucleus",
          "Camillo Golgi coined 'protoplasm'; Schwann discovered the nucleus"
        ],
        answer: 0,
        explanation: "Robert Brown discovered the nucleus in orchid root cells in 1831, and J.E. Purkinje coined the term 'protoplasm' (cytoplasm + nucleoplasm) for the living fluid material of the cell in 1839."
      },
      {
        question: "Which comparison between prokaryotic and eukaryotic cells is completely accurate?",
        options: [
          "Prokaryotes have multiple linear chromosomes and mitochondria; Eukaryotes have a single circular chromosome and no mitochondria",
          "Prokaryotes (1–10 µm) lack a nuclear membrane and membrane-bound organelles and have 70S ribosomes; Eukaryotes (5–100 µm) have a membrane-bound nucleus, membrane-bound organelles, and 80S cytoplasmic ribosomes",
          "Prokaryotes lack ribosomes completely; Eukaryotes contain only 70S ribosomes in their cytoplasm",
          "Prokaryotes divide by mitosis and meiosis; Eukaryotes divide only by binary fission"
        ],
        answer: 1,
        explanation: "Prokaryotes (bacteria, archaea, cyanobacteria) are small (1–10 µm), have a naked nucleoid, lack membrane-bound organelles (ER, Golgi, mitochondria, plastids, lysosomes), and contain 70S ribosomes."
      },
      {
        question: "How is chromatin material related to chromosomes inside the eukaryotic nucleus?",
        options: [
          "Chromosomes exist only in prokaryotes, whereas chromatin exists only in viruses",
          "Chromatin is made of lipids, whereas chromosomes are made purely of cellulose",
          "In a non-dividing cell, DNA and histone proteins exist as an entangled thread-like mass called chromatin; whenever the cell is about to divide, chromatin condenses into rod-shaped chromosomes",
          "Chromosomes dissolve permanently into lysosomes when a cell starts dividing"
        ],
        answer: 2,
        explanation: "Chromatin appears as a tangled mass of DNA-protein threads during interphase, and condenses into distinct rod-like chromosomes carrying genes (functional segments of DNA) right as cell division begins."
      },
      {
        question: "Which structure is present in EVERY living cell—both prokaryotic and eukaryotic—and serves as the site of protein synthesis?",
        options: [
          "Mitochondrion",
          "Golgi apparatus",
          "Lysosome",
          "Ribosome"
        ],
        answer: 3,
        explanation: "Ribosomes are non-membrane-bound ribonucleoprotein particles present in all active cells (70S in prokaryotes, 80S in eukaryotic cytoplasm, plus 70S inside mitochondria and plastids) that synthesize proteins."
      },
      {
        question: "Which of the following is NOT a function of the Golgi apparatus (first described by Camillo Golgi)?",
        options: [
          "Replication of chromosomal DNA and transcription of mRNA",
          "Storage, modification, and packaging of ER products into vesicles",
          "Synthesis of complex sugars from simple sugars in some cases",
          "Formation of lysosomes"
        ],
        answer: 0,
        explanation: "DNA replication and transcription occur in the nucleus (and semi-autonomous organelles). The Golgi apparatus packages/dispatches materials synthesized near the ER, builds complex sugars, and forms lysosomes."
      },
      {
        question: "Why are lysosomes known as the 'suicide bags' of a cell, and which organelle manufactures their digestive enzymes?",
        options: [
          "They pump salt into the cell until it bursts; their enzymes are made by Smooth ER",
          "If the cell gets damaged, lysosomes may burst and their powerful hydrolytic enzymes digest their own cell; these enzymes are made by Rough Endoplasmic Reticulum (RER)",
          "They stop ATP synthesis during starvation; their enzymes are made by vacuoles",
          "They destroy only healthy neighbouring cells; their enzymes are made by centrioles"
        ],
        answer: 1,
        explanation: "Lysosomes are membrane-bound sacs filled with powerful digestive (hydrolytic) enzymes synthesized by RER (and packaged by Golgi). During severe cellular disturbance/damage, lysosomes burst and digest their own cell."
      },
      {
        question: "Why are mitochondria and plastids referred to as 'strange' or semi-autonomous organelles?",
        options: [
          "Both lack any outer membrane and float outside the cell wall",
          "Both can survive indefinitely in pure alcohol without a host cell",
          "Both possess their own circular DNA and 70S ribosomes, enabling them to synthesize some of their own proteins",
          "Both are present in prokaryotic bacteria as well as human red blood cells"
        ],
        answer: 2,
        explanation: "Mitochondria and plastids are double-membrane-bound organelles that have their own circular DNA and ribosomes, so they can make some of their own proteins independently of the nucleus."
      },
      {
        question: "Why does the central vacuole occupy 50% to 90% of the cell volume in mature plant cells?",
        options: [
          "It houses all the plant's chromosomes and performs meiosis",
          "It is filled with air to help land plants float in water",
          "It manufactures cellulose microfibrils for the nuclear envelope",
          "It is filled with cell sap (amino acids, sugars, organic acids, proteins) and provides turgidity and rigidity to the plant cell"
        ],
        answer: 3,
        explanation: "Plant vacuoles are small in young meristematic cells but fuse into a huge central sap vacuole (50–90% volume) in mature cells, storing important substances and maintaining turgidity and rigidity."
      },

      // --- 11. Cell Theory ---
      {
        question: "Who formulated the classical Cell Theory (1838–1839), and who expanded it in 1855 with the famous dictum 'Omnis cellula-e-cellula'?",
        options: [
          "M.J. Schleiden and T. Schwann proposed the Cell Theory; Rudolf Virchow expanded it by stating that all cells arise from pre-existing cells",
          "Robert Hooke and Leeuwenhoek proposed the Cell Theory; Robert Brown added 'Omnis cellula-e-cellula'",
          "Camillo Golgi and Purkinje proposed the Cell Theory; Watson and Crick expanded it",
          "Charles Darwin and Gregor Mendel proposed the Cell Theory; Louis Pasteur expanded it"
        ],
        answer: 0,
        explanation: "Botanist Matthias Schleiden (1838) and zoologist Theodor Schwann (1839) stated that all plants and animals are composed of cells and the cell is the basic unit of life. Rudolf Virchow (1855) added 'Omnis cellula-e-cellula'—all cells arise from pre-existing cells."
      },
      {
        question: "Why are viruses considered an exception to the Cell Theory?",
        options: [
          "Viruses are giant multicellular organisms visible without a microscope",
          "Viruses lack a cellular structure (no plasma membrane, cytoplasm, or ribosomes) and show no characteristics of life outside a living host cell, multiplying only by hijacking host cell machinery",
          "Viruses have a rigid cellulose cell wall and divide by meiosis",
          "Viruses arise spontaneously from pure distilled water"
        ],
        answer: 1,
        explanation: "Viruses consist only of genetic material (DNA or RNA) enclosed in a protein coat (capsid). Because they lack cellular organization and metabolic machinery outside a living host, they fall outside classical Cell Theory."
      },

      // --- 12. Cell Division, Growth, Mitosis & Meiosis ---
      {
        question: "What is the primary biological role of 'mitosis' in multicellular organisms?",
        options: [
          "Halving the chromosome number to produce haploid male and female gametes",
          "Generating four genetically different daughter cells with half the DNA",
          "Growth of the body, replacement of old/dead cells, and repair of injured tissues while keeping the chromosome number identical to the mother cell",
          "Converting eukaryotic somatic cells into prokaryotic cells"
        ],
        answer: 2,
        explanation: "Mitosis is equational cell division in somatic (body) cells: one mother cell (2n) divides once to produce two genetically identical daughter cells (2n), driving growth, tissue repair, and cell replacement."
      },
      {
        question: "How does 'meiosis' differ from 'mitosis' in terms of divisions, daughter cells produced, and chromosome number?",
        options: [
          "Meiosis involves one division producing 2 diploid cells; Mitosis involves two divisions producing 4 haploid cells",
          "Meiosis occurs in skin and bone cells for wound healing; Mitosis occurs only in reproductive organs to form gametes",
          "Both mitosis and meiosis produce 4 daughter cells with double the parent's chromosome number (4n)",
          "Meiosis involves two consecutive divisions producing 4 daughter cells each with half the chromosomes (n) of the mother cell (2n); Mitosis involves one division producing 2 daughter cells with the same chromosome number (2n)"
        ],
        answer: 3,
        explanation: "Mitosis (1 division → 2 identical diploid 2n daughter cells) supports growth and repair. Meiosis (2 consecutive divisions → 4 haploid n cells) occurs in germ cells to form gametes."
      },
      {
        question: "Why is meiosis essential in sexually reproducing organisms?",
        options: [
          "By halving the chromosome number in gametes (n), fertilization restores the normal diploid chromosome number (2n) in the offspring rather than doubling it every generation",
          "It doubles the chromosome number in every generation so organisms grow bigger",
          "It allows damaged liver and skin cells to heal without replicating DNA",
          "It prevents any genetic variation among offspring"
        ],
        answer: 0,
        explanation: "Because meiosis reduces gametes to half the chromosome number (n), fusion of male (n) and female (n) gametes during fertilization restores the species' constant chromosome number (2n) across generations."
      },
      {
        type: "text",
        question: "Name the scientist who first discovered and coined the term 'cell' while observing cork slices in 1665.",
        answer: "Robert Hooke",
        acceptedAnswers: ["Hooke"],
        placeholder: "Enter scientist's name",
        explanation: "Robert Hooke observed thin slices of cork under a self-designed microscope in 1665 and named the tiny honeycomb-like compartments 'cells'."
      },
      {
        type: "text",
        question: "Name the cell organelle known as the 'powerhouse of the cell' because it generates ATP.",
        answer: "Mitochondria",
        acceptedAnswers: ["Mitochondrion"],
        placeholder: "Enter organelle name",
        explanation: "Mitochondria release energy required for various chemical activities of life in the form of ATP (Adenosine Triphosphate)."
      },
      {
        type: "number",
        question: "How many haploid daughter cells are formed from a single diploid mother cell at the end of meiosis?",
        answer: 4,
        unit: "cells",
        explanation: "Meiosis consists of two consecutive cell divisions that produce 4 haploid (n) daughter cells from one diploid (2n) mother cell."
      },
      {
        type: "true_false",
        question: "True or False: Plant cells generally have a rigid cellulose cell wall outside the plasma membrane, whereas animal cells do not.",
        answer: true,
        explanation: "True. Plant cells possess a non-living, rigid cell wall made chiefly of cellulose outside the plasma membrane; animal cells lack a cell wall."
      },
      {
        type: "multi_select",
        question: "Which of the following organelles contain their own DNA and ribosomes?",
        options: [
          "Mitochondria",
          "Golgi apparatus",
          "Plastids (Chloroplasts)",
          "Lysosomes"
        ],
        answer: [0, 2],
        explanation: "Both mitochondria and plastids (such as chloroplasts) are semi-autonomous organelles that possess their own circular DNA and ribosomes."
      }
    ],

    templates: [
      // Template 1: Dynamic Animal Cell Diagram Organelle Identification (A–F)
      function (h) {
        const items = [
          {
            key: "A",
            name: "Plasma membrane (Cell membrane)",
            clue: "outer selectively permeable living boundary of the cell",
            expl: "Label A points to the outer plasma membrane, a flexible lipid-protein bilayer that regulates entry and exit of substances."
          },
          {
            key: "B",
            name: "Nucleus (with nucleolus)",
            clue: "double-membrane control centre containing chromatin/DNA",
            expl: "Label B points to the nucleus (with its dark dense nucleolus), which houses chromosomes/DNA and directs cellular activities."
          },
          {
            key: "C",
            name: "Rough Endoplasmic Reticulum (RER)",
            clue: "ribosome-studded membrane network active in protein synthesis",
            expl: "Label C points to the Rough ER, identifiable by ribosomes attached to its outer membrane surface."
          },
          {
            key: "D",
            name: "Mitochondrion",
            clue: "double-membrane powerhouse with folded inner cristae that produces ATP",
            expl: "Label D points to a mitochondrion with folded inner cristae, the site of aerobic ATP generation."
          },
          {
            key: "E",
            name: "Golgi apparatus",
            clue: "stack of parallel flattened cisternae that packages and dispatches cellular products",
            expl: "Label E points to the Golgi apparatus, arranged in parallel membrane-bound stacks (cisterns) with budding vesicles."
          },
          {
            key: "F",
            name: "Lysosome",
            clue: "vesicle filled with RER-made hydrolytic enzymes ('suicide bag')",
            expl: "Label F points to a lysosome, a single-membrane sac containing digestive enzymes that break down waste and worn-out organelles."
          }
        ];

        const chosen = h.pick(items);
        const distractors = items.filter((it) => it.key !== chosen.key).map((it) => it.name);
        const { options, answer } = h.makeOptions(chosen.name, h.shuffle(distractors));

        return {
          question: `In the animal cell diagram below, label '${chosen.key}' (highlighted in red) indicates the ${chosen.clue}. Identify '${chosen.key}':`,
          figureSvg: renderAnimalCellSvg(chosen.key),
          options,
          answer,
          explanation: chosen.expl
        };
      },

      // Template 2: Dynamic Plant Cell Diagram Identification (P–U)
      function (h) {
        const items = [
          {
            key: "P",
            name: "Cell wall (cellulose)",
            expl: "Label P points to the rigid, non-living outer cellulose cell wall that provides structural strength and prevents bursting in hypotonic water."
          },
          {
            key: "Q",
            name: "Plasma membrane",
            expl: "Label Q points to the selectively permeable plasma membrane lying just inside the outer cell wall."
          },
          {
            key: "R",
            name: "Large central sap vacuole",
            expl: "Label R points to the large central vacuole (occupying 50–90% of mature plant cell volume) that maintains turgidity."
          },
          {
            key: "S",
            name: "Chloroplast",
            expl: "Label S points to a chloroplast containing stacked thylakoids (grana) and chlorophyll for photosynthesis."
          },
          {
            key: "T",
            name: "Nucleus",
            expl: "Label T points to the nucleus, pushed toward the periphery of the plant cell by the large central vacuole."
          },
          {
            key: "U",
            name: "Mitochondrion",
            expl: "Label U points to a mitochondrion, which generates ATP in plant cells just as in animal cells."
          }
        ];

        const chosen = h.pick(items);
        const distractors = items.filter((it) => it.key !== chosen.key).map((it) => it.name);
        const { options, answer } = h.makeOptions(chosen.name, h.shuffle(distractors));

        return {
          question: `Study the labeled plant cell diagram. Which cell part is marked by the red-highlighted label '${chosen.key}'?`,
          figureSvg: renderPlantCellSvg(chosen.key),
          options,
          answer,
          explanation: chosen.expl
        };
      },

      // Template 3: Osmosis & Solutions Scenario Simulator (RBC, Plant cell, Boiled cell, Alcohol, Salt, Pure water)
      function (h) {
        const scenarios = [
          {
            cell: "a human red blood cell (RBC)",
            medium: "pure distilled water (hypotonic medium)",
            outcome: "Water enters by endosmosis; lacking a cell wall, the RBC swells and bursts (haemolysis)",
            expl: "Distilled water has a higher water concentration than RBC cytoplasm. Rapid endosmosis swells the wall-less animal cell until it bursts."
          },
          {
            cell: "a human red blood cell (RBC)",
            medium: "a concentrated 5% NaCl salt solution (hypertonic medium)",
            outcome: "Water leaves by exosmosis, causing the RBC to shrink and shrivel (crenation)",
            expl: "A concentrated salt solution has lower water concentration than the cell, drawing water out of the RBC by exosmosis."
          },
          {
            cell: "a living onion peel / Rhoeo leaf cell",
            medium: "normal/pure water (hypotonic medium)",
            outcome: "Water enters by endosmosis and the cell becomes turgid, but its rigid cellulose cell wall prevents bursting",
            expl: "Water enters the plant cell vacuole and cytoplasm, pressing against the cell wall, which exerts equal wall pressure to stop it from bursting."
          },
          {
            cell: "a living Rhoeo leaf cell",
            medium: "a concentrated salt or sugar solution (hypertonic medium)",
            outcome: "Water exits by exosmosis and the protoplast shrinks away from the cell wall (plasmolysis)",
            expl: "In a hypertonic salt/sugar medium, plant cells lose water from their central vacuole and cytoplasm, causing plasmolysis."
          },
          {
            cell: "a boiled (heat-killed) Rhoeo leaf cell",
            medium: "a concentrated sugar/salt solution",
            outcome: "No plasmolysis occurs because boiling killed the cell and destroyed the plasma membrane's selective permeability",
            expl: "Dead membranes lose selective permeability, so osmosis and plasmolysis cannot take place in boiled plant cells."
          },
          {
            cell: "a green plant cell",
            medium: "warm ethyl alcohol (ethanol)",
            outcome: "Membrane lipids dissolve, chlorophyll leaks out (decolorizing the cell), and the killed cell loses selective permeability",
            expl: "Alcohol disrupts lipid bilayers and extracts fat-soluble chlorophyll, killing the cell and making its membranes freely leaky."
          },
          {
            cell: "a human red blood cell (RBC)",
            medium: "0.9% normal saline (isotonic solution)",
            outcome: "Water moves in and out at equal rates, so net water movement is zero and cell volume stays unchanged",
            expl: "0.9% NaCl is isotonic with human blood plasma/RBC cytoplasm, maintaining dynamic osmotic equilibrium."
          }
        ];

        const chosen = h.pick(scenarios);
        const distractors = scenarios
          .filter((s) => s.outcome !== chosen.outcome)
          .map((s) => s.outcome);
        const { options, answer } = h.makeOptions(chosen.outcome, h.shuffle(distractors));

        return {
          question: `What happens when ${chosen.cell} is placed in ${chosen.medium}?`,
          options,
          answer,
          explanation: chosen.expl
        };
      },

      // Template 4: Mitosis vs Meiosis Chromosome & Daughter Cell Calculations
      function (h) {
        const organisms = [
          { name: "human", diploid: 46 },
          { name: "onion", diploid: 16 },
          { name: "pea plant", diploid: 14 },
          { name: "maize (corn)", diploid: 20 },
          { name: "fruit fly (Drosophila)", diploid: 8 },
          { name: "potato", diploid: 48 },
          { name: "rice plant", diploid: 24 }
        ];
        const org = h.pick(organisms);
        const isMeiosis = h.randInt(0, 1) === 1;

        if (isMeiosis) {
          const hap = org.diploid / 2;
          const correct = `4 daughter cells, each with ${hap} chromosomes`;
          const { options, answer } = h.makeOptions(correct, [
            `2 daughter cells, each with ${org.diploid} chromosomes`,
            `4 daughter cells, each with ${org.diploid} chromosomes`,
            `2 daughter cells, each with ${hap} chromosomes`,
            `4 daughter cells, each with ${org.diploid * 2} chromosomes`
          ]);
          return {
            question: `A diploid reproductive mother cell of ${org.name} (2n = ${org.diploid} chromosomes) undergoes complete meiosis. How many daughter cells are formed and how many chromosomes will each have?`,
            options,
            answer,
            explanation: `Meiosis involves two consecutive divisions that halve the chromosome number (n = ${org.diploid}/2 = ${hap}) and produce 4 haploid daughter cells.`
          };
        }

        const rounds = h.randInt(1, 4);
        const daughterCount = 2 ** rounds;
        const correct = `${daughterCount} cells, each with ${org.diploid} chromosomes`;
        const { options, answer } = h.makeOptions(correct, [
          `${daughterCount} cells, each with ${org.diploid / 2} chromosomes`,
          `${rounds * 2} cells, each with ${org.diploid / 2} chromosomes`,
          `${4 ** rounds} cells, each with ${org.diploid / 2} chromosomes`,
          `${daughterCount * 2} cells, each with ${org.diploid * 2} chromosomes`
        ]);
        return {
          question: `A single somatic cell of ${org.name} (2n = ${org.diploid} chromosomes) undergoes ${rounds} consecutive mitotic division${rounds > 1 ? "s" : ""} for tissue growth. What is the resulting number of cells and chromosomes per cell?`,
          options,
          answer,
          explanation: `Each round of mitosis doubles cell count (2^${rounds} = ${daughterCount} cells) while maintaining the exact diploid chromosome number (${org.diploid}) in every daughter cell.`
        };
      },

      // Template 5: Microscope Total Magnification vs Telescope Contrast
      function (h) {
        const eyepiece = h.pick([5, 10, 15]);
        const objective = h.pick([10, 40, 45, 100]);
        const totalMag = eyepiece * objective;

        const { options, answer } = h.makeOptions(
          totalMag,
          [eyepiece + objective, totalMag / 2, totalMag * 10, objective - eyepiece],
          (v) => `${v}×`
        );

        return {
          question: `To observe onion peel cells (which require a compound microscope rather than a telescope), a student uses an eyepiece lens of ${eyepiece}× and an objective lens of ${objective}×. What is the total magnification of the cell image?`,
          options,
          answer,
          explanation: `Total magnification of a compound microscope = Eyepiece magnification × Objective magnification = ${eyepiece}× × ${objective}× = ${totalMag}×.`
        };
      },

      // Template 6: Cell Size & Surface-Area-to-Volume Ratio / Micrometre Conversions
      function (h) {
        const askRatio = h.randInt(0, 1) === 0;
        if (askRatio) {
          const sSmall = h.pick([1, 2]);
          const sLarge = h.pick([4, 5, 6, 10]);
          const saSmall = 6 * sSmall * sSmall;
          const volSmall = sSmall ** 3;
          const ratioSmall = saSmall / volSmall;
          const ratioLarge = 6 / sLarge;

          const fmtR = (r) => (Number.isInteger(r) ? `${r} : 1` : `${r.toFixed(1)} : 1`);
          const correct = `Cell A has a higher SA:V ratio (${fmtR(ratioSmall)}) than Cell B (${fmtR(ratioLarge)}), so smaller cells exchange materials more efficiently`;
          const { options, answer } = h.makeOptions(correct, [
            `Cell B has a higher SA:V ratio (${fmtR(ratioSmall)}) than Cell A (${fmtR(ratioLarge)}), so larger cells diffuse faster`,
            `Both cells have the exact same SA:V ratio (6 : 1) regardless of cell size`,
            `Cell A has zero surface-area-to-volume ratio compared to Cell B`
          ]);

          return {
            question: `Model two cubical cells: Cell A of side ${sSmall} µm and Cell B of side ${sLarge} µm. Comparing their surface-area-to-volume (SA:V) ratios, why are most active cells small like Cell A?`,
            options,
            answer,
            explanation: `For a cube of side s, SA = 6s² and Volume = s³, so SA:V = 6/s. For Cell A (${sSmall} µm), 6/${sSmall} = ${fmtR(ratioSmall)}; for Cell B (${sLarge} µm), 6/${sLarge} = ${fmtR(ratioLarge)}. Higher SA:V lets nutrients and wastes diffuse rapidly.`
          };
        }

        const cellSamples = [
          { name: "a prokaryotic bacterium", um: h.pick([2, 4, 5]), kind: "Prokaryotic cell (typical range 1–10 µm)" },
          { name: "a human red blood cell", um: 7, kind: "Eukaryotic animal cell (~7 µm)" },
          { name: "a typical plant palisade cell", um: h.pick([40, 50, 80]), kind: "Eukaryotic plant cell (typical range 10–100 µm)" }
        ];
        const sample = h.pick(cellSamples);
        const mmVal = sample.um / 1000;
        const correct = `${mmVal} mm`;

        const { options, answer } = h.makeOptions(correct, [
          `${sample.um / 100} mm`,
          `${sample.um / 10} mm`,
          `${sample.um * 1000} mm`,
          `${sample.um / 10000} mm`
        ]);

        return {
          question: `The diameter/length of ${sample.name} is ${sample.um} µm (micrometres). Given 1 mm = 1000 µm, what is its size expressed in millimetres (mm)?`,
          options,
          answer,
          explanation: `Since 1 µm = 10⁻³ mm (1/1000 mm), ${sample.um} µm = ${sample.um} / 1000 = ${mmVal} mm. (${sample.kind}).`
        };
      },

      // Template 7: Rapid Feature Comparison (Cell Membrane vs Cell Wall, RER vs SER, Chloroplast vs Chromoplast, Prokaryote vs Eukaryote)
      function (h) {
        const comparisons = [
          {
            q: "Which feature belongs to the CELL WALL rather than the CELL MEMBRANE?",
            correct: "Non-living, rigid cellulose layer that is freely permeable to water and solutes",
            wrong: [
              "Living, flexible phospholipid-protein bilayer that is selectively permeable",
              "Present in both human cheek cells and onion peel cells",
              "Enables endocytosis in Amoeba due to its flexibility"
            ],
            expl: "The cell wall is a non-living, rigid, freely permeable outer coat (made of cellulose in plants), whereas the plasma membrane is living, flexible, and selectively permeable."
          },
          {
            q: "Which feature is characteristic of SMOOTH ER (SER) rather than ROUGH ER (RER)?",
            correct: "Ribosome-free tubular network that synthesizes lipids and detoxifies drugs/poisons in vertebrate liver cells",
            wrong: [
              "Ribosome-studded flattened cisternae specialized for protein synthesis",
              "Double-membrane organelle containing chlorophyll and grana stacks",
              "Single circular naked DNA strand located in the bacterial nucleoid"
            ],
            expl: "SER lacks ribosomes on its surface, manufactures lipids/fat molecules (for membrane biogenesis), and detoxifies poisons and drugs in liver cells."
          },
          {
            q: "Which feature distinguishes NON-GREEN CHROMOPLASTS from CHLOROPLASTS?",
            correct: "Rich in yellow, orange, or red carotenoid pigments without chlorophyll, colouring flowers and ripe fruits",
            wrong: [
              "Rich in green chlorophyll pigment that traps light energy for photosynthesis",
              "Colourless leucoplasts in underground roots that store only starch and oils",
              "Non-membranous 70S particles that assemble amino acids into proteins"
            ],
            expl: "Non-green chromoplasts lack chlorophyll and accumulate carotenoids (carotene, xanthophyll) that impart bright colours to petals and ripe fruits."
          },
          {
            q: "Which cellular trait is shared by a THERMOPHILIC ARCHAEON and a BACTERIUM, distinguishing both from a EUKARYOTIC plant cell?",
            correct: "Absence of a nuclear membrane (DNA lies in a nucleoid) and absence of membrane-bound organelles",
            wrong: [
              "Presence of double-membrane mitochondria and chloroplasts",
              "Presence of a large central sap vacuole occupying 80% of cell volume",
              "Linear chromosomes wrapped around histones inside a porous nuclear envelope"
            ],
            expl: "Both thermophilic archaea and bacteria are prokaryotes—they lack a membrane-bound nucleus and membrane-bound organelles, unlike eukaryotic plant cells."
          }
        ];

        const item = h.pick(comparisons);
        const { options, answer } = h.makeOptions(item.correct, item.wrong);
        return {
          question: item.q,
          options,
          answer,
          explanation: item.expl
        };
      }
    ]
  });
})();
