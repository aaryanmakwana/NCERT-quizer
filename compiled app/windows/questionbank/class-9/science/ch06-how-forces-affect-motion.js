(() => {
  /**
   * Renders a Free-Body Force Diagram SVG of a block of mass m on a horizontal surface
   * acted on by two horizontal forces F1 (right) and F2 (left).
   */
  function renderBlockForcesSvg({ mass = 5, fRight = 30, fLeft = 12, labelLeft = "F₂" }) {
    return `
      <svg viewBox="0 0 410 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Block of mass ${mass} kg acted upon by ${fRight} N to the right and ${fLeft} N to the left">
        <rect x="0" y="0" width="410" height="190" fill="#ffffff" rx="8" />
        <text x="205" y="20" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Horizontal Forces Acting on a Block</text>

        <!-- Ground Surface -->
        <line x1="36" y1="142" x2="374" y2="142" stroke="#334155" stroke-width="2.2" />
        <path d="M 55 142 L 45 152 M 85 142 L 75 152 M 115 142 L 105 152 M 145 142 L 135 152 M 175 142 L 165 152 M 205 142 L 195 152 M 235 142 L 225 152 M 265 142 L 255 152 M 295 142 L 285 152 M 325 142 L 315 152 M 355 142 L 345 152" stroke="#94a3b8" stroke-width="1.3" />

        <!-- Block -->
        <rect x="155" y="76" width="100" height="66" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4" />
        <text x="205" y="114" font-size="13" font-weight="700" text-anchor="middle" fill="#0f172a">${mass} kg</text>

        <!-- Rightward Force F1 -->
        <line x1="255" y1="109" x2="346" y2="109" stroke="#16a34a" stroke-width="3.2" />
        <polygon points="354,109 343,103 343,115" fill="#16a34a" />
        <text x="304" y="96" font-size="11" font-weight="700" text-anchor="middle" fill="#15803d">F₁ = ${fRight} N</text>

        <!-- Leftward Force F2 -->
        <line x1="155" y1="109" x2="64" y2="109" stroke="#dc2626" stroke-width="3.2" />
        <polygon points="56,109 67,103 67,115" fill="#dc2626" />
        <text x="106" y="96" font-size="11" font-weight="700" text-anchor="middle" fill="#b91c1c">${labelLeft} = ${fLeft} N</text>
      </svg>
    `;
  }

  /**
   * Renders a Two-Block Coupled System SVG (Section 6.7: Forces Acting on a System of Objects):
   * Block A (m1) and Block B (m2) connected by a light inextensible string on a smooth horizontal surface,
   * pulled to the right by external force F, with internal tension T labeled.
   */
  function renderTwoBlockSystemSvg({ m1 = 2, m2 = 3, force = 20 }) {
    return `
      <svg viewBox="0 0 430 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two connected blocks A (${m1} kg) and B (${m2} kg) pulled by ${force} N on a smooth surface">
        <rect x="0" y="0" width="430" height="195" fill="#ffffff" rx="8" />
        <text x="215" y="20" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Connected System of Two Blocks on a Smooth Surface</text>

        <!-- Smooth Horizontal Table -->
        <line x1="26" y1="146" x2="404" y2="146" stroke="#334155" stroke-width="2.2" />
        <text x="215" y="168" font-size="10" text-anchor="middle" fill="#64748b">Frictionless horizontal surface</text>

        <!-- Block A (m1) -->
        <rect x="58" y="88" width="84" height="58" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2.2" />
        <text x="100" y="113" font-size="11" font-weight="700" text-anchor="middle" fill="#92400e">Block A</text>
        <text x="100" y="129" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">${m1} kg</text>

        <!-- Connecting String with Tension T arrows -->
        <line x1="142" y1="117" x2="224" y2="117" stroke="#0f172a" stroke-width="2.4" />
        <!-- Tension pulling A right -->
        <polygon points="164,117 154,112 154,122" fill="#7c3aed" />
        <!-- Tension pulling B left -->
        <polygon points="202,117 212,112 212,122" fill="#7c3aed" />
        <text x="183" y="105" font-size="11" font-weight="700" text-anchor="middle" fill="#6d28d9">Tension T</text>

        <!-- Block B (m2) -->
        <rect x="224" y="80" width="96" height="66" rx="6" fill="#ede9fe" stroke="#6d28d9" stroke-width="2.2" />
        <text x="272" y="109" font-size="11" font-weight="700" text-anchor="middle" fill="#5b21b6">Block B</text>
        <text x="272" y="126" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">${m2} kg</text>

        <!-- External Pulling Force F -->
        <line x1="320" y1="113" x2="392" y2="113" stroke="#16a34a" stroke-width="3.2" />
        <polygon points="400,113 389,107 389,119" fill="#16a34a" />
        <text x="360" y="98" font-size="11" font-weight="700" text-anchor="middle" fill="#15803d">F = ${force} N</text>
      </svg>
    `;
  }

  /**
   * Renders a Spring Balance Measuring Force SVG (Section 6.1.1).
   */
  function renderSpringBalanceSvg(readingN = 15) {
    const scaleY = (n) => 66 + (n / 25) * 90;
    const ptrY = scaleY(readingN);

    return `
      <svg viewBox="0 0 380 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spring balance measuring magnitude of pulling force at ${readingN} N">
        <rect x="0" y="0" width="380" height="225" fill="#ffffff" rx="8" />
        <text x="190" y="20" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Measuring Force with a Spring Balance</text>

        <!-- Top Support & Ring -->
        <line x1="130" y1="34" x2="250" y2="34" stroke="#334155" stroke-width="3" />
        <circle cx="190" cy="43" r="6" fill="none" stroke="#475569" stroke-width="2.2" />

        <!-- Spring Balance Body -->
        <rect x="164" y="50" width="52" height="122" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2" />
        <!-- Central Slot -->
        <rect x="186" y="62" width="8" height="98" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1" />

        <!-- Graduated Scale Ticks (0 to 25 N) -->
        ${[0, 5, 10, 15, 20, 25]
          .map((val) => {
            const y = scaleY(val);
            return `
              <line x1="176" y1="${y}" x2="185" y2="${y}" stroke="#334155" stroke-width="1.3" />
              <text x="173" y="${y + 3}" font-size="8.5" font-weight="600" text-anchor="end" fill="#334155">${val}</text>
            `;
          })
          .join("")}
        <text x="206" y="70" font-size="8.5" font-weight="700" fill="#1d4ed8">N</text>

        <!-- Red Pointer at readingN -->
        <polygon points="184,${ptrY} 198,${ptrY - 3.5} 198,${ptrY + 3.5}" fill="#dc2626" />
        <line x1="184" y1="${ptrY}" x2="200" y2="${ptrY}" stroke="#dc2626" stroke-width="2" />

        <!-- Hook & Hanging Load -->
        <path d="M 190 172 L 190 184 Q 190 192 197 192 Q 203 192 203 186" fill="none" stroke="#475569" stroke-width="2.2" />
        <rect x="175" y="192" width="30" height="22" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8" />
      </svg>
    `;
  }

  NCERTQuiz.registerChapter({
    classLevel: "Class 9",
    subjectId: "science",
    chapter: "Ch 6: How Forces Affect Motion",
    questions: [
      // --- 6.1 The Concept of Force & 6.1.1 Measuring Magnitude of Force ---
      {
        question: "Which list states ALL four possible effects that an applied force can produce on an object?",
        options: [
          "A force can (i) set a stationary object into motion or stop a moving object, (ii) change its speed, (iii) change its direction of motion, or (iv) change the shape and size of the object",
          "A force can only increase an object's mass and temperature",
          "A force can only keep an object moving at constant velocity in empty space",
          "A force can change speed, but can never change direction or shape"
        ],
        answer: 0,
        explanation: "A push, pull, or hit (force) arises from interaction between at least two objects and can change an object's state of motion (start, stop, speed up, slow down, or turn) as well as deform its shape/size (e.g., stretching a spring or squeezing a rubber ball)."
      },
      {
        question: "Why is force classified as a 'vector quantity', and what is its SI unit?",
        options: [
          "Because it has magnitude only; SI unit is joule (J)",
          "Because its effect depends on BOTH its magnitude (strength) and the direction in which it acts; SI unit is newton (N), where 1 N = 1 kg·m/s²",
          "Because it is always negative; SI unit is pascal (Pa)",
          "Because it measures total path length; SI unit is kg·m/s"
        ],
        answer: 1,
        explanation: "A 10 N push to the East produces the exact opposite motion to a 10 N push to the West, so force is a vector quantity. Its SI unit is the newton (N): 1 N is the force that gives a 1 kg mass an acceleration of 1 m/s²."
      },
      {
        question: "How does a 'spring balance' measure the magnitude of a pulling force (as shown in the diagram)?",
        figureSvg: renderSpringBalanceSvg(15),
        options: [
          "By measuring how hot the metal hook becomes when pulled",
          "By counting the number of air molecules inside the tube",
          "Using Hooke's elasticity principle: the extension (stretching) of the internal coiled spring is directly proportional to the magnitude of the pulling force applied to its hook (within the elastic limit)",
          "By measuring the magnetic field of the Earth"
        ],
        answer: 2,
        explanation: "Inside a spring balance, pulling on the hook stretches a calibrated helical spring. Within its elastic limit, twice the force produces twice the extension, allowing a pointer on a graduated scale to read the force directly in newtons (N)."
      },

      // --- 6.2 Balanced and Unbalanced Forces ---
      {
        question: "What is the key difference between 'balanced forces' and 'unbalanced forces' acting on an object?",
        options: [
          "Balanced forces always produce a huge acceleration; Unbalanced forces keep velocity constant",
          "Balanced forces act on two different objects; Unbalanced forces have zero net resultant",
          "Balanced forces can never deform a soft rubber ball; Unbalanced forces can never move a box",
          "Balanced forces have a net resultant force of zero (F_net = 0), so they do NOT change an object's state of rest or uniform motion (though they can change its shape); Unbalanced forces have F_net ≠ 0 and cause acceleration (a change in speed and/or direction)"
        ],
        answer: 3,
        explanation: "If two opposite forces of equal magnitude act on a block, F_net = 0 (balanced): a stationary block stays at rest, and an already moving block continues at constant velocity! Only an unbalanced net force (F_net ≠ 0) changes velocity."
      },
      {
        question: "A cyclist pedals along a level road at a steady, constant velocity of 6 m/s. If her forward driving force is 45 N, what is the total backward resistive force (friction + air drag) acting on the bicycle?",
        options: [
          "Exactly 45 N — because constant velocity means zero acceleration, so the forward driving force and backward resistive force are balanced (F_net = 0)",
          "0 N — because a moving bicycle never experiences friction",
          "Less than 45 N — because forward force must exceed friction just to maintain constant speed",
          "90 N backward"
        ],
        answer: 0,
        explanation: "Common misconception alert! An unbalanced force is needed to CHANGE velocity, not to maintain constant velocity. Moving at a steady 6 m/s means acceleration a = 0, so F_net = 0 ⇒ resistive force = forward force = 45 N."
      },

      // --- 6.3 The Force of Friction ---
      {
        question: "A heavy wooden crate rests on a rough floor. You push it gently with 20 N horizontally and it does NOT move at all. What is the magnitude and type of friction force acting on the crate right then?",
        options: [
          "0 N, because friction only acts after the crate starts sliding",
          "20 N of static friction opposing your push — static friction is a self-adjusting force that matches the applied force up to its maximum limiting value",
          "50 N of kinetic friction pushing the crate backward into motion",
          "10 N of rolling friction"
        ],
        answer: 1,
        explanation: "As long as the crate remains stationary, net force must be zero! Static friction automatically adjusts its magnitude to equal the applied tangential push (here 20 N) up to the threshold of motion (limiting static friction)."
      },
      {
        question: "Why does friction arise between two solid surfaces in contact, and how do static, sliding (kinetic), and rolling friction compare in magnitude for the same load?",
        options: [
          "Friction arises due to gravitational attraction between planets; Rolling > Sliding > Static",
          "Friction arises only on wet glass; Static = Rolling > Sliding",
          "Friction arises due to interlocking of microscopic surface irregularities (and molecular adhesion) at contact points; Static (limiting) friction > Sliding (kinetic) friction > Rolling friction",
          "Friction depends only on apparent surface area and is independent of normal force; Sliding > Static > Rolling"
        ],
        answer: 2,
        explanation: "Even smooth-looking surfaces have microscopic hills and valleys that interlock. Once sliding begins, irregularities have less time to sink into each other, so sliding friction < limiting static friction. Ball bearings replace sliding with rolling, making rolling friction the smallest."
      },
      {
        question: "Which statement explains why friction is famously called a 'necessary evil'?",
        options: [
          "Friction is always harmful and has zero practical benefits",
          "Friction creates energy out of nothing in perpetual motion machines",
          "Friction only helps birds fly and has no role on the ground",
          "Although friction causes wear and tear of machine parts, wastes energy as heat, and opposes motion, we could not walk without slipping, write on paper, tie knots, hold objects, or stop vehicles with brakes without friction"
        ],
        answer: 3,
        explanation: "When we walk, our foot pushes the ground backward via friction, and the ground's forward frictional reaction propels us ahead! Without friction, walking, braking, gripping, and power transmission by belts would be impossible."
      },

      // --- 6.4 Newton's First Law of Motion (Law of Inertia) ---
      {
        question: "Why is Newton's First Law of Motion also called the 'Law of Inertia', and what physical quantity is the quantitative measure of an object's inertia?",
        options: [
          "Every object resists any change in its state of rest or of uniform motion in a straight line (inertia) unless compelled by an external unbalanced force; MASS (in kg) is the direct measure of inertia",
          "Inertia is the tendency of every moving object to stop naturally on its own; VELOCITY is the measure of inertia",
          "Inertia acts only on stationary objects; VOLUME is the measure of inertia",
          "Inertia is another name for friction; WEIGHT in newtons is the only measure of inertia even in deep space"
        ],
        answer: 0,
        explanation: "Galileo's inclined-plane experiments and Newton's First Law show that objects naturally preserve their velocity (rest or uniform straight-line motion). More massive objects resist acceleration much more strongly—e.g., an iron ball has far greater inertia than an equally sized rubber ball, and a train has vastly more inertia than a bicycle."
      },
      {
        question: "Match the everyday observation with the specific type of inertia (inertia of rest, inertia of motion, or inertia of direction) responsible for it:",
        options: [
          "Passengers jerk backward when a bus starts suddenly → Inertia of motion; Passengers pitch forward when brakes are slammed → Inertia of rest",
          "Passengers jerk backward when a stationary bus starts suddenly (or dust flies out when a carpet is beaten) → Inertia of rest; Passengers pitch forward when a moving bus stops suddenly → Inertia of motion; Mud flies tangentially off a rotating wheel → Inertia of direction",
          "All three happen because air pushes passengers around inside the bus",
          "Leaves detach when a branch is shaken vigorously → Newton's Law of Gravitation only, unrelated to inertia"
        ],
        answer: 1,
        explanation: "When a bus lurches forward, your feet move with the floor while your upper body tends to stay at rest (inertia of rest → backward fall). When a moving bus brakes, your lower body stops while your upper body keeps moving forward (inertia of motion → why seatbelts save lives!)."
      },

      // --- 6.5 Newton's Second Law of Motion (Momentum, F = Δp/Δt = ma, Impulse) ---
      {
        question: "How is the 'linear momentum' (p) of an object defined, and what are its direction and SI unit?",
        options: [
          "p = m / v; scalar quantity; SI unit is kg/m",
          "p = ½mv²; scalar quantity; SI unit is joule (J)",
          "p = m × v (product of mass and velocity); vector quantity pointing in the exact same direction as velocity v; SI unit is kg·m/s (or N·s)",
          "p = m × a; vector quantity; SI unit is newton (N)"
        ],
        answer: 2,
        explanation: "Introduced by Newton to capture the combined impact of mass and velocity (e.g., a tiny fast bullet or a slow heavy truck both pack huge impact), momentum p = mv is a vector along v with SI unit kg·m/s."
      },
      {
        question: "According to Newton's Second Law of Motion, the rate of change of momentum of an object is:",
        options: [
          "Inversely proportional to the applied unbalanced force",
          "Always zero even when an unbalanced force acts",
          "Equal to the object's kinetic energy",
          "Directly proportional to the applied unbalanced force and takes place in the direction in which the force acts: F_net = Δp / Δt = m(v - u) / t = ma"
        ],
        answer: 3,
        explanation: "With SI units (k = 1), F_net = (mv - mu) / t = m[(v - u)/t] = ma. Notice Newton's First Law is contained inside the Second Law: if F_net = 0, then a = 0, so v = u (an object at rest stays at rest, and a moving object continues at uniform velocity)."
      },
      {
        question: "Why does a cricket fielder pull his hands gradually backward with the moving ball while catching a fast cricket ball?",
        options: [
          "By increasing the time interval (Δt) over which the ball's high momentum drops to zero, the rate of change of momentum (F = Δp / Δt) decreases, sharply reducing the impact force on his palms",
          "Pulling hands backward reduces the total momentum change (Δp) of the ball to zero",
          "Pulling hands backward increases the ball's mass",
          "It decreases the stopping time (Δt) so that maximum force hits the hands"
        ],
        answer: 0,
        explanation: "The total change in momentum Δp = 0 - mv is fixed. Since F_avg = Δp / Δt, lengthening the stopping time Δt reduces the peak impact force F_avg—the exact same principle behind cushioned high-jump mats, car airbags, and crumple zones!"
      },

      // --- 6.6 Newton's Third Law of Motion ---
      {
        question: "In Newton's Third Law ('To every action, there is always an equal and opposite reaction'), why do the action and reaction forces NEVER cancel each other out?",
        options: [
          "Because action is always slightly larger in magnitude than reaction",
          "Because action and reaction always act simultaneously on TWO DIFFERENT interacting objects, never on the same single object",
          "Because reaction acts 5 seconds after the action force disappears",
          "Because one force is gravitational while the other is frictional"
        ],
        answer: 1,
        explanation: "Forces cancel (balance) only when they act on the SAME body. If object A pushes object B with F_AB, object B simultaneously pushes object A with F_BA = -F_AB. Since one force acts on B and the other acts on A, each force accelerates its own target object!"
      },
      {
        question: "When a bullet of small mass is fired forward from a heavy rifle, the rifle recoils backward. Compare the magnitude of force and acceleration experienced by the bullet and the rifle:",
        options: [
          "The bullet experiences a much larger force and larger acceleration than the rifle",
          "The rifle experiences a larger force, so it accelerates less",
          "Both experience forces of the EXACT SAME magnitude in opposite directions (Third Law), so by a = F / m (Second Law) the much heavier rifle undergoes a much smaller backward acceleration than the light bullet",
          "Neither experiences any force once gunpowder ignites"
        ],
        answer: 2,
        explanation: "Action force of gases/rifle on bullet equals reaction force of bullet/gases on rifle in magnitude (|F_bullet| = |F_rifle|). Because a = F / m and m_rifle ≫ m_bullet, the rifle's recoil acceleration is much smaller than the bullet's forward acceleration."
      },
      {
        question: "How does a rocket accelerate upward even in the vacuum of outer space where there is NO surrounding air to push against?",
        options: [
          "Solar wind pushes the rocket's nose cone forward",
          "Gravity reverses direction outside Earth's atmosphere",
          "Rockets cannot accelerate in vacuum—they only coast at constant speed",
          "The rocket forcefully expels hot exhaust gases downward at high speed (action on gases), and by Newton's Third Law the escaping gases exert an equal and opposite upward thrust on the rocket (reaction on rocket)"
        ],
        answer: 3,
        explanation: "Rocket propulsion does not push against outside air! It relies entirely on internal interaction between the rocket chamber and its own expelled exhaust gases (Newton's Third Law / conservation of momentum), so it works even better in vacuum."
      },

      // --- 6.7 Forces Acting on a System of Objects ---
      {
        question: "When analyzing the overall acceleration of a multi-object system moving together (such as two blocks linked by a taut string), how do 'internal forces' (like string tension T between the blocks) differ from 'external forces'?",
        options: [
          "Internal forces between parts of the system occur in equal and opposite action–reaction pairs that cancel out when summed over the WHOLE system, so system acceleration depends only on net external force: a = F_ext,net / M_total (whereas isolating a single block reveals the internal tension T!)",
          "Internal tension forces double the total acceleration of the whole system",
          "External forces always cancel out, so only internal forces can accelerate a system",
          "String tension pulls both blocks to the right simultaneously"
        ],
        answer: 0,
        explanation: "For the combined system (A + B) of total mass M = m₁ + m₂, tension +T on A and -T on B sum to zero! Thus a = F_ext / (m₁ + m₂). Once a is known, applying F_net = ma to Block A alone immediately gives internal tension T = m₁a."
      },
      {
        question: "Study the connected two-block system on a frictionless surface shown below. Block A (2 kg) and Block B (3 kg) are pulled to the right by F = 20 N. Find (i) the common acceleration 'a' of the system and (ii) the tension 'T' in the connecting string:",
        figureSvg: renderTwoBlockSystemSvg({ m1: 2, m2: 3, force: 20 }),
        options: [
          "(i) a = 10 m/s²; (ii) T = 20 N",
          "(i) a = 4 m/s²; (ii) T = 8 N",
          "(i) a = 4 m/s²; (ii) T = 12 N",
          "(i) a = 6.67 m/s²; (ii) T = 10 N"
        ],
        answer: 1,
        explanation: "Total mass of system M = 2 kg + 3 kg = 5 kg. Common acceleration a = F / M = 20 N / 5 kg = 4 m/s². Isolating trailing Block A (2 kg), the only horizontal force accelerating it is string tension T: so T = m_A × a = 2 kg × 4 m/s² = 8 N."
      },
      {
        question: "In a horse-and-cart system, a student puzzles: 'If the cart pulls backward on the horse with a force equal to the horse's forward pull on the cart (Newton's Third Law), how can the horse-and-cart system ever accelerate forward?' What resolves this paradox?",
        options: [
          "The horse actually pulls slightly harder on the cart than the cart pulls on the horse",
          "Newton's Third Law stops working when animals walk",
          "Pulls between horse and cart are internal to the (horse + cart) system! To move forward, the horse's hooves push the ground BACKWARD; the ground's external forward frictional reaction on the horse exceeds the backward rolling friction on the cart wheels, giving a net forward external force",
          "Gravity pulls the cart horizontally forward"
        ],
        answer: 2,
        explanation: "Treating (horse + cart) as one system, the harness tension forces (+T and -T) are internal and cancel. Motion of the whole system depends on external horizontal forces from the ground: forward ground reaction on the horse's hooves minus backward wheel friction!"
      },
      {
        question: "Two ice-skaters of masses 40 kg and 60 kg stand facing each other at rest on frictionless ice and push off against each other. Treating both skaters together as an isolated system (F_ext = 0), what is true immediately after they push apart?",
        options: [
          "Both skaters move in the same direction with identical speeds",
          "The 60 kg skater moves faster than the 40 kg skater",
          "Total momentum of the system becomes +100 kg·m/s",
          "With zero net external force, the total momentum of the two-skater system remains conserved at zero (m₁v₁ + m₂v₂ = 0), so they move in opposite directions with speed ratio v₁ : v₂ = 60 : 40 = 3 : 2"
        ],
        answer: 3,
        explanation: "Their mutual push is purely an internal action–reaction pair (F_ext = 0). Initial total momentum = 0, so final total momentum 40v₁ + 60v₂ = 0 ⇒ v₁ = -(3/2)v₂ (lighter skater moves faster in the opposite direction)."
      }
    ],

    templates: [
      // Template 1: Balanced vs Unbalanced Net Force & Acceleration Diagram Problem
      function (h) {
        const mass = h.pick([2, 4, 5, 8, 10]);
        const accel = h.randInt(2, 6);
        const fLeft = h.randInt(8, 25);
        const netF = mass * accel;
        const fRight = fLeft + netF;

        const svg = renderBlockForcesSvg({
          mass,
          fRight,
          fLeft,
          labelLeft: "f (friction)"
        });

        const correct = `Net force = ${netF} N to the right; Acceleration = ${accel} m/s²`;
        const { options, answer } = h.makeOptions(correct, [
          `Net force = ${fRight + fLeft} N to the right; Acceleration = ${((fRight + fLeft) / mass).toFixed(1)} m/s²`,
          `Net force = ${fRight} N to the right; Acceleration = ${(fRight / mass).toFixed(1)} m/s²`,
          `Net force = 0 N (balanced); Acceleration = 0 m/s²`
        ]);

        return {
          question: `In the diagram below, a ${mass} kg block is pulled to the right with F₁ = ${fRight} N while kinetic friction f = ${fLeft} N opposes it to the left. Find the net unbalanced force and the block's acceleration:`,
          figureSvg: svg,
          options,
          answer,
          explanation: `Net horizontal force F_net = F₁ - f = ${fRight} N - ${fLeft} N = ${netF} N (to the right). By Newton's Second Law, a = F_net / m = ${netF} N / ${mass} kg = ${accel} m/s².`
        };
      },

      // Template 2: Newton's Second Law — Rate of Change of Momentum (F = m(v - u) / t)
      function (h) {
        const mass = h.pick([2, 3, 4, 5, 6, 10]);
        const u = h.randInt(2, 10);
        const t = h.pick([2, 4, 5]);
        const a = h.randInt(2, 6);
        const v = u + a * t;
        const force = mass * a;
        const deltaP = mass * (v - u);

        const { options, answer } = h.makeOptions(
          force,
          [deltaP, mass * v, Math.max(1, force - mass), force + mass * 2],
          (val) => `${val} N`
        );

        return {
          question: `A constant unbalanced force acts on an object of mass ${mass} kg for ${t} s, increasing its straight-line velocity from ${u} m/s to ${v} m/s. What is the magnitude of the applied force?`,
          options,
          answer,
          explanation: `Change in momentum Δp = m(v - u) = ${mass} × (${v} - ${u}) = ${deltaP} kg·m/s. By Newton's Second Law, F = Δp / t = ${deltaP} / ${t} = ${force} N.`
        };
      },

      // Template 3: Stopping a Fast Ball / Bullet — Braking Force via F = m(v - u)/t or v² - u² = 2as
      function (h) {
        const massGrams = h.pick([100, 150, 200, 250, 500]);
        const massKg = massGrams / 1000;
        const u = h.pick([20, 30, 40]);
        const tDeci = h.pick([1, 2, 5]); // 0.1 s, 0.2 s, 0.5 s
        const tSec = tDeci / 10;
        const avgForce = Math.round((massKg * u) / tSec);

        const { options, answer } = h.makeOptions(
          avgForce,
          [avgForce * 10, Math.max(1, Math.round(avgForce / 2)), Math.round(massGrams * u), avgForce + 15],
          (val) => `${val} N`
        );

        return {
          question: `A cricket ball of mass ${massGrams} g moving at ${u} m/s is brought to rest by a player's hands in ${tSec} s. What average opposing force is exerted by the player's hands on the ball?`,
          options,
          answer,
          explanation: `Convert mass to SI: m = ${massGrams} g = ${massKg} kg. Magnitude of momentum change |Δp| = m|0 - u| = ${massKg} × ${u} = ${(massKg * u).toFixed(1)} kg·m/s. Average force |F| = |Δp| / Δt = ${(massKg * u).toFixed(1)} / ${tSec} = ${avgForce} N.`
        };
      },

      // Template 4: Dynamic Two-Block Connected System (Section 6.7 — System Acceleration & String Tension)
      function (h) {
        const [m1, m2] = h.pick([
          [2, 3],
          [3, 5],
          [4, 6],
          [2, 6],
          [3, 7],
          [1, 4]
        ]);
        const totalM = m1 + m2;
        const accel = h.randInt(2, 6);
        const force = totalM * accel;
        const tension = m1 * accel;

        const askTension = h.randInt(0, 1) === 0;
        const svg = renderTwoBlockSystemSvg({ m1, m2, force });

        if (askTension) {
          const { options, answer } = h.makeOptions(
            tension,
            [m2 * accel, force, Math.round(force / 2) === tension ? tension + 4 : Math.round(force / 2), tension + accel],
            (val) => `${val} N`
          );
          return {
            question: `In the two-block system shown on a frictionless table, Block A (${m1} kg) and Block B (${m2} kg) are connected by a light string and pulled right by F = ${force} N. What is the internal tension T in the string?`,
            figureSvg: svg,
            options,
            answer,
            explanation: `System acceleration a = F / (m_A + m_B) = ${force} / (${m1} + ${m2}) = ${accel} m/s². Applying Newton's Second Law to trailing Block A alone: T = m_A × a = ${m1} kg × ${accel} m/s² = ${tension} N.`
          };
        }

        const { options, answer } = h.makeOptions(
          accel,
          [
            Number((force / m2).toFixed(1)),
            Number((force / m1).toFixed(1)),
            accel + 2,
            Math.max(1, accel - 1)
          ],
          (val) => `${val} m/s²`
        );
        return {
          question: `Block A (${m1} kg) and Block B (${m2} kg) are linked by a taut light string on a smooth horizontal surface and pulled with F = ${force} N. What is the common acceleration of the two-block system?`,
          figureSvg: svg,
          options,
          answer,
          explanation: `Treating (A + B) as one system, internal string tensions (+T and -T) cancel. Total mass M = ${m1} + ${m2} = ${totalM} kg, so a = F / M = ${force} N / ${totalM} kg = ${accel} m/s².`
        };
      },

      // Template 5: Recoil of a Gun / Conservation of Momentum in a Two-Object System
      function (h) {
        const gunMassKg = h.pick([4, 5, 8, 10]);
        const bulletMassG = h.pick([20, 25, 40, 50]);
        const bulletSpeed = h.pick([200, 300, 400]);
        const bulletMassKg = bulletMassG / 1000;
        // gunMassKg * V = bulletMassKg * bulletSpeed
        const recoilSpeed = (bulletMassKg * bulletSpeed) / gunMassKg;
        const fmt = (v) => (Number.isInteger(v) ? `${v}` : v.toFixed(2).replace(/0$/, ""));

        const { options, answer } = h.makeOptions(
          `${fmt(recoilSpeed)} m/s backward`,
          [
            `${fmt(recoilSpeed * 10)} m/s backward`,
            `${fmt(recoilSpeed / 2)} m/s backward`,
            `${fmt((gunMassKg * bulletSpeed) / bulletMassG)} m/s backward`
          ]
        );

        return {
          question: `A bullet of mass ${bulletMassG} g is horizontally fired at ${bulletSpeed} m/s from a rifle of mass ${gunMassKg} kg. Treating (rifle + bullet) as an isolated system during firing, find the recoil velocity of the rifle:`,
          options,
          answer,
          explanation: `Initial momentum = 0. By conservation of momentum (from Newton's 3rd & 2nd Laws): M_rifle × V_recoil = m_bullet × v_bullet ⇒ ${gunMassKg} × V = ${bulletMassKg} kg × ${bulletSpeed} m/s = ${bulletMassKg * bulletSpeed} ⇒ V = ${fmt(recoilSpeed)} m/s backward.`
        };
      },

      // Template 6: Static vs Kinetic Friction Threshold Check
      function (h) {
        const mass = h.pick([5, 10, 15]);
        const maxStatic = h.pick([25, 30, 40, 50]);
        const kinetic = maxStatic - h.pick([6, 8, 10]);
        const staysAtRest = h.randInt(0, 1) === 0;
        const applied = staysAtRest
          ? h.randInt(10, maxStatic - 5)
          : maxStatic + h.pick([10, 15, 20]);

        if (staysAtRest) {
          const correct = `The box remains at rest, and the static friction force acting on it is exactly ${applied} N`;
          const { options, answer } = h.makeOptions(correct, [
            `The box remains at rest, and the friction force acting on it is ${maxStatic} N`,
            `The box moves backward because max static friction (${maxStatic} N) exceeds ${applied} N`,
            `The box slides forward with friction equal to ${kinetic} N`
          ]);
          return {
            question: `A ${mass} kg box resting on a horizontal floor has a maximum (limiting) static friction of ${maxStatic} N and sliding (kinetic) friction of ${kinetic} N. If you push it horizontally with ${applied} N, what happens?`,
            options,
            answer,
            explanation: `Since the applied push (${applied} N) is less than the maximum static friction (${maxStatic} N), the box does not slip, and self-adjusting static friction matches the push at ${applied} N so F_net = 0.`
          };
        }

        const netF = applied - kinetic;
        const correct = `The box slides forward with a net unbalanced force of ${netF} N (friction = ${kinetic} N)`;
        const { options, answer } = h.makeOptions(correct, [
          `The box slides forward with a net unbalanced force of ${applied - maxStatic} N (friction = ${maxStatic} N)`,
          `The box stays stationary with static friction equal to ${applied} N`,
          `The box slides forward with a net force of ${applied} N (zero friction)`
        ]);
        return {
          question: `A ${mass} kg crate on a floor has maximum static friction = ${maxStatic} N and sliding (kinetic) friction = ${kinetic} N. When a horizontal push of ${applied} N is applied, what happens once motion begins?`,
          options,
          answer,
          explanation: `Because ${applied} N > ${maxStatic} N (limiting static friction), the crate starts sliding. Once moving, kinetic friction (${kinetic} N) acts opposite to motion, giving F_net = ${applied} N - ${kinetic} N = ${netF} N.`
        };
      }
    ]
  });
})();
