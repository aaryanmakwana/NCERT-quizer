(() => {
  /**
   * Renders a clean Position–Time (s–t) or Velocity–Time (v–t) SVG graph
   * from piecewise linear points [(t0, y0), (t1, y1), ...] with gridlines and optional shaded area.
   */
  function renderMotionGraphSvg({
    title,
    xLabel = "Time t (s)",
    yLabel = "Position x (m)",
    maxX,
    maxY,
    stepX,
    stepY,
    points,
    shadeArea = false,
    curvePoints = null
  }) {
    const padL = 54;
    const padR = 26;
    const padT = 32;
    const padB = 44;
    const plotW = 310;
    const plotH = 175;
    const svgW = padL + plotW + padR;
    const svgH = padT + plotH + padB;

    const sx = (x) => padL + (x / maxX) * plotW;
    const sy = (y) => padT + plotH - (y / maxY) * plotH;

    let grid = "";
    for (let x = 0; x <= maxX; x += stepX) {
      const gx = sx(x);
      grid += `<line x1="${gx}" y1="${padT}" x2="${gx}" y2="${padT + plotH}" stroke="#e2e8f0" stroke-width="1" />`;
      grid += `<text x="${gx}" y="${padT + plotH + 15}" font-size="10" text-anchor="middle" fill="#475569">${x}</text>`;
    }
    for (let y = 0; y <= maxY; y += stepY) {
      const gy = sy(y);
      grid += `<line x1="${padL}" y1="${gy}" x2="${padL + plotW}" y2="${gy}" stroke="#e2e8f0" stroke-width="1" />`;
      grid += `<text x="${padL - 8}" y="${gy + 3.5}" font-size="10" text-anchor="end" fill="#475569">${y}</text>`;
    }

    let areaMarkup = "";
    if (shadeArea && points && points.length >= 2) {
      const first = points[0];
      const last = points[points.length - 1];
      const polyPts = [
        `${sx(first[0])},${sy(0)}`,
        ...points.map(([x, y]) => `${sx(x)},${sy(y)}`),
        `${sx(last[0])},${sy(0)}`
      ].join(" ");
      areaMarkup = `<polygon points="${polyPts}" fill="rgba(37, 99, 235, 0.14)" />`;
    }

    let lineMarkup = "";
    if (curvePoints && curvePoints.length >= 2) {
      const poly = curvePoints.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
      lineMarkup = `<polyline points="${poly}" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />`;
    } else if (points && points.length >= 2) {
      const poly = points.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
      lineMarkup = `<polyline points="${poly}" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />`;
      points.forEach(([x, y]) => {
        lineMarkup += `<circle cx="${sx(x)}" cy="${sy(y)}" r="3.6" fill="#1d4ed8" />`;
      });
    }

    return `
      <svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
        <rect x="0" y="0" width="${svgW}" height="${svgH}" fill="#ffffff" rx="8" />
        <text x="${svgW / 2}" y="19" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">${title}</text>
        ${grid}
        ${areaMarkup}
        <!-- Axes -->
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#0f172a" stroke-width="1.8" />
        <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#0f172a" stroke-width="1.8" />
        ${lineMarkup}
        <text x="${padL + plotW / 2}" y="${svgH - 8}" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b">${xLabel}</text>
        <text x="15" y="${padT + plotH / 2}" font-size="10.5" font-weight="600" text-anchor="middle" fill="#1e293b" transform="rotate(-90 15 ${padT + plotH / 2})">${yLabel}</text>
      </svg>
    `;
  }

  /**
   * Renders a Uniform Circular Motion SVG showing radius r, tangential velocity v,
   * and inward centripetal acceleration a_c at points A, B, C, D.
   */
  function renderCircularMotionSvg(radiusVal = 14) {
    return `
      <svg viewBox="0 0 390 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Uniform circular motion diagram showing tangential velocity and inward acceleration">
        <rect x="0" y="0" width="390" height="235" fill="#ffffff" rx="8" />
        <text x="195" y="19" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">Uniform Circular Motion in a Plane</text>

        <!-- Circular Track -->
        <circle cx="195" cy="126" r="74" fill="rgba(37, 99, 235, 0.05)" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="6 4" />
        <circle cx="195" cy="126" r="3.5" fill="#0f172a" />
        <text x="184" y="140" font-size="10.5" font-weight="700" fill="#0f172a">O</text>

        <!-- Radius r to top point P -->
        <line x1="195" y1="126" x2="195" y2="52" stroke="#64748b" stroke-width="1.6" />
        <text x="202" y="96" font-size="10" font-weight="600" fill="#334155">r = ${radiusVal} m</text>

        <!-- Moving object at top P -->
        <circle cx="195" cy="52" r="6" fill="#dc2626" />
        <text x="195" y="40" font-size="10.5" font-weight="700" text-anchor="middle" fill="#b91c1c">P</text>

        <!-- Tangential velocity vector v at P (pointing right) -->
        <line x1="201" y1="52" x2="262" y2="52" stroke="#16a34a" stroke-width="2.6" />
        <polygon points="266,52 257,47 257,57" fill="#16a34a" />
        <text x="272" y="56" font-size="10.5" font-weight="700" fill="#15803d">v (tangent)</text>

        <!-- Moving object at right Q -->
        <circle cx="269" cy="126" r="5" fill="#dc2626" />
        <text x="282" y="130" font-size="10.5" font-weight="700" fill="#b91c1c">Q</text>
        <!-- Tangential velocity at Q (pointing down) -->
        <line x1="269" y1="131" x2="269" y2="180" stroke="#16a34a" stroke-width="2.4" />
        <polygon points="269,184 264,175 274,175" fill="#16a34a" />

        <!-- Opposite point R on left -->
        <circle cx="121" cy="126" r="5" fill="#1e293b" />
        <text x="106" y="130" font-size="10.5" font-weight="700" fill="#1e293b">R</text>
      </svg>
    `;
  }

  NCERTQuiz.registerChapter({
    classLevel: "Class 9",
    subjectId: "science",
    chapter: "Ch 4: Describing Motion Around Us",
    questions: [
      // --- 4.1 Motion in a Straight Line ---
      // 4.1.1 Describing Motion (Reference Point, Rest & Motion, Uniform vs Non-uniform)
      {
        question: "Why do physicists say that 'rest' and 'motion' are relative terms?",
        options: [
          "Because an object's state of rest or motion depends on the chosen reference point (origin / observer) — e.g., a passenger sitting in a moving train is at rest relative to fellow passengers, but in motion relative to trees outside",
          "Because no object in the universe can ever change its position with time",
          "Because only living organisms can be in motion while non-living objects are permanently at rest",
          "Because speed and velocity always have opposite signs"
        ],
        answer: 0,
        explanation: "To describe the position or motion of an object, we must specify a reference point (origin). The same object can be at rest with respect to one frame of reference and in motion with respect to another."
      },
      {
        question: "To completely specify the position of a shop located 2 km north of your school, what plays the role of the 'reference point' (origin)?",
        options: [
          "The shop itself",
          "Your school",
          "Any moving car on the highway",
          "The speedometer of a bicycle"
        ],
        answer: 1,
        explanation: "A reference point (origin) is the fixed landmark from which the distance and direction of an object's position are measured—here, your school."
      },
      {
        question: "When is an object moving along a straight line said to be in 'uniform motion'?",
        options: [
          "When it covers unequal distances in equal intervals of time",
          "When its velocity keeps increasing every second",
          "When it covers equal distances in equal intervals of time, no matter how small those time intervals are",
          "When it reverses its direction of motion every 10 seconds"
        ],
        answer: 2,
        explanation: "In uniform rectilinear motion, an object travels equal distances in equal intervals of time along a fixed straight-line direction (so its velocity is constant and acceleration is zero)."
      },

      // 4.1.2 Distance Travelled and Displacement
      {
        question: "Which statement accurately contrasts 'distance travelled' and 'displacement'?",
        options: [
          "Distance is a vector quantity that can be negative; Displacement is a scalar quantity that is always positive",
          "Distance is always strictly less than the magnitude of displacement",
          "Distance becomes zero whenever a runner completes one full lap of a track, whereas displacement equals the track's circumference",
          "Distance is the total path length covered (scalar, always ≥ 0 for a moving body), whereas displacement is the shortest straight-line change in position from initial to final point along with direction (vector, can be positive, negative, or zero)"
        ],
        answer: 3,
        explanation: "Distance measures actual path length (scalar). Displacement is the directed straight-line vector from initial position to final position; hence |displacement| ≤ distance travelled."
      },
      {
        question: "Under what condition is the magnitude of an object's displacement EQUAL to the total distance travelled by it?",
        options: [
          "When the object moves along a straight line in a single fixed direction without turning back",
          "When the object completes one full revolution along a circular track",
          "When the object moves forward 10 m and returns 10 m back to its starting point",
          "When the object moves along a zig-zag path in a plane"
        ],
        answer: 0,
        explanation: "Only when motion is along a straight line without any reversal of direction does the shortest distance between initial and final positions equal the actual path length (|displacement| = distance)."
      },
      {
        question: "Can the displacement of a moving object be zero even when the distance travelled by it is NOT zero?",
        options: [
          "No, if distance is non-zero, displacement must also be non-zero",
          "Yes — whenever the moving object returns to its initial starting position (for example, completing one round of a circular park or throwing a ball up and catching it at the same point)",
          "Yes — only when the object remains permanently stationary at rest",
          "No, because distance is always zero whenever displacement is zero"
        ],
        answer: 1,
        explanation: "If an object travels from A to B and returns to A, total distance = 2 × AB (> 0), whereas initial and final positions coincide so net displacement = 0."
      },
      {
        question: "What do the 'odometer' and the 'speedometer' of an automobile measure respectively?",
        options: [
          "Odometer measures net displacement; Speedometer measures average acceleration",
          "Odometer measures instantaneous velocity; Speedometer measures total time",
          "Odometer measures total distance travelled; Speedometer measures instantaneous speed",
          "Both measure average velocity in m/s²"
        ],
        answer: 2,
        explanation: "An automobile's odometer records cumulative path length (distance travelled in km), while its speedometer displays instantaneous speed (typically in km/h) at that moment."
      },

      // 4.1.3 Average Speed and Velocity
      {
        question: "How are 'average speed' and 'average velocity' defined for a given time interval Δt?",
        options: [
          "Average speed = Net displacement / Total time; Average velocity = Total distance / Total time",
          "Both are always equal to (u + v) / 2 regardless of whether acceleration is constant or changing, and even if the body turns around",
          "Average speed is measured in m/s², whereas average velocity is measured in m/s",
          "Average speed = Total distance travelled / Total time taken; Average velocity = Net displacement / Total time taken"
        ],
        answer: 3,
        explanation: "Average speed uses total path length (scalar), while average velocity uses net displacement (vector: Δx / Δt). Both share the SI unit metre per second (m/s or m s⁻¹)."
      },
      {
        question: "A swimmer swims from one end of a 50 m pool to the other end and swims right back to the starting end in 50 seconds. What are her average speed and average velocity?",
        options: [
          "Average speed = 2 m/s; Average velocity = 0 m/s",
          "Average speed = 1 m/s; Average velocity = 1 m/s",
          "Average speed = 0 m/s; Average velocity = 2 m/s",
          "Average speed = 2 m/s; Average velocity = 2 m/s"
        ],
        answer: 0,
        explanation: "Total distance = 50 m + 50 m = 100 m, so average speed = 100 m / 50 s = 2 m/s. Since she returns to her starting position, net displacement = 0 m, so average velocity = 0 / 50 s = 0 m/s."
      },
      {
        question: "To convert a speed given in km/h into the SI unit m/s, what conversion factor do we multiply by?",
        options: [
          "Multiply by 18/5",
          "Multiply by 5/18",
          "Multiply by 1000/60",
          "Divide by 100"
        ],
        answer: 1,
        explanation: "1 km/h = 1000 m / 3600 s = 5/18 m/s. Conversely, to convert m/s to km/h, multiply by 18/5."
      },

      // 4.1.4 Average Acceleration
      {
        question: "What is 'average acceleration', and what is its SI unit?",
        options: [
          "Rate of change of distance with time; SI unit is m/s",
          "Product of velocity and time; SI unit is m",
          "Change in velocity divided by the time interval taken, a_avg = (v - u) / Δt; SI unit is m/s² (or m s⁻²)",
          "Ratio of displacement to mass; SI unit is N/kg"
        ],
        answer: 2,
        explanation: "Average acceleration is the rate of change of velocity with time: a_avg = Δv / Δt = (v - u) / t, measured in metres per second squared (m/s²)."
      },
      {
        question: "When a driver applies brakes to a car moving forward along the positive x-direction so that its speed decreases, what is the direction of its acceleration?",
        options: [
          "In the same direction as the car's velocity (positive)",
          "Perpendicular to the road upward",
          "Acceleration is zero whenever brakes are applied",
          "Opposite to the direction of the car's velocity (negative acceleration / deceleration / retardation)"
        ],
        answer: 3,
        explanation: "When speed decreases, final velocity v < initial velocity u, so a = (v - u)/t is negative—meaning acceleration points opposite to the direction of motion (deceleration/retardation)."
      },
      {
        question: "Is it possible for an object to have zero velocity at an instant and yet have a non-zero acceleration at that exact instant?",
        options: [
          "Yes — at the highest point of a ball thrown vertically upward, its instantaneous velocity is 0 m/s while downward gravitational acceleration g (≈ 9.8 m/s²) is still acting on it",
          "No — whenever velocity is zero, acceleration must also be zero",
          "Yes — a book resting motionless on a table has zero velocity and 10 m/s² net acceleration",
          "No — acceleration exists only at speeds above 100 m/s"
        ],
        answer: 0,
        explanation: "At the peak of vertical flight, velocity momentarily becomes zero as the ball changes direction from upward to downward, yet its velocity is actively changing at rate g ≈ 9.8 m/s² downward!"
      },

      // --- 4.2 Graphical Representation of Motion ---
      // 4.2.1 Plotting Graphs (Axes, Independent vs Dependent Variable, Scales)
      {
        question: "While plotting a motion graph (such as a position–time or velocity–time graph), why is 'time' always plotted along the horizontal x-axis?",
        options: [
          "Because time can move backward whenever an object stops",
          "Because time is the independent variable, whereas position or velocity depends on time and is plotted on the vertical y-axis",
          "Because time has no SI unit",
          "Because plotting time on the x-axis always makes every graph a horizontal line"
        ],
        answer: 1,
        explanation: "By scientific convention, the independent variable (time t) is placed along the horizontal axis (x-axis) with a convenient uniform scale, and the dependent variable (position x or velocity v) is placed along the vertical axis (y-axis)."
      },

      // 4.2.2 Position–Time (x–t / s–t) Graphs
      {
        question: "What physical quantity is represented by the SLOPE (gradient = Δx / Δt) of a position–time graph?",
        options: [
          "Acceleration of the object",
          "Total mass of the object",
          "Velocity of the object",
          "Area swept by the object"
        ],
        answer: 2,
        explanation: "On a position–time (x–t) graph, vertical change is displacement (Δx) and horizontal change is time interval (Δt), so slope = Δx / Δt = velocity."
      },
      {
        question: "Match the shape of a position–time (x–t) graph with the type of motion it represents:",
        options: [
          "Horizontal line parallel to time axis → Uniform acceleration; Upward parabola → Object at rest",
          "Inclined straight line → Uniformly accelerated motion; Horizontal line → Uniform velocity",
          "Vertical line parallel to position axis → Slow uniform motion",
          "Horizontal line parallel to time axis → Object at rest (v = 0); Inclined straight line → Uniform motion (constant velocity); Curved line (parabola) → Non-uniform / accelerated motion"
        ],
        answer: 3,
        explanation: "Zero slope (horizontal line) means position is unchanging (at rest). Constant non-zero slope (inclined straight line) means constant velocity. Changing slope (curved x–t line) means changing velocity (accelerated motion)."
      },
      {
        question: "From the position–time graph shown below, find the velocity of the cyclist during the journey from t = 0 s to t = 8 s:",
        figureSvg: renderMotionGraphSvg({
          title: "Position–Time Graph of a Cyclist",
          xLabel: "Time t (s)",
          yLabel: "Position x (m)",
          maxX: 10,
          maxY: 40,
          stepX: 2,
          stepY: 10,
          points: [
            [0, 0],
            [8, 32]
          ]
        }),
        options: [
          "4 m/s",
          "32 m/s",
          "0.25 m/s",
          "256 m/s"
        ],
        answer: 0,
        explanation: "Velocity = slope of the position–time graph = (x₂ - x₁) / (t₂ - t₁) = (32 m - 0 m) / (8 s - 0 s) = 4 m/s."
      },
      {
        question: "Why can a realistic position–time graph NEVER be a straight line strictly parallel to the vertical position axis (perpendicular to the time axis)?",
        options: [
          "Because objects can never move faster than 1 m/s",
          "Because it would mean the object occupies multiple different positions at the exact same instant of time (infinite velocity), which is physically impossible",
          "Because position cannot be measured in metres",
          "Because such a line represents an object peacefully at rest"
        ],
        answer: 1,
        explanation: "A vertical line at t = t₀ has Δt = 0 for a non-zero Δx, implying the body is at many places simultaneously (infinite speed), which is impossible."
      },

      // 4.2.3 Velocity–Time (v–t) Graphs
      {
        question: "On a velocity–time (v–t) graph for straight-line motion, what two quantities are given by (i) the SLOPE of the graph and (ii) the AREA enclosed under the graph with the time axis?",
        options: [
          "(i) Slope gives displacement; (ii) Area gives acceleration",
          "(i) Slope gives speed; (ii) Area gives force",
          "(i) Slope (Δv / Δt) gives acceleration; (ii) Area under the v–t curve gives magnitude of displacement (distance travelled if v ≥ 0)",
          "(i) Slope gives time; (ii) Area gives average jerk"
        ],
        answer: 2,
        explanation: "On a v–t graph, gradient Δv/Δt = acceleration, while the geometric area between the v–t line and the time axis (velocity × time) equals displacement."
      },
      {
        question: "Examine the velocity–time graph of a train below. What is the distance travelled (shaded area) by the train from t = 0 s to t = 6 s?",
        figureSvg: renderMotionGraphSvg({
          title: "Velocity–Time Graph of a Train",
          xLabel: "Time t (s)",
          yLabel: "Velocity v (m/s)",
          maxX: 8,
          maxY: 25,
          stepX: 2,
          stepY: 5,
          points: [
            [0, 5],
            [6, 20]
          ],
          shadeArea: true
        }),
        options: [
          "120 m",
          "30 m",
          "90 m",
          "75 m"
        ],
        answer: 3,
        explanation: "Distance = Area of the shaded trapezium under the v–t graph from t = 0 to t = 6 s = ½ × (u + v) × t = ½ × (5 + 20) × 6 = ½ × 25 × 6 = 75 m."
      },
      {
        question: "What kind of motion is represented if the velocity–time (v–t) graph of a car is a straight line sloping DOWNWARD with a constant negative slope (above the time axis)?",
        options: [
          "Uniformly decelerated (retarded) motion — the car is still moving forward, but slowing down at a constant rate",
          "The car is completely stationary at rest",
          "Uniform motion with constant speed and zero acceleration",
          "Non-uniformly increasing acceleration"
        ],
        answer: 0,
        explanation: "Since v > 0, the car moves forward, and because the v–t line slopes downward linearly, velocity decreases by equal amounts in equal time intervals (constant negative acceleration / uniform retardation)."
      },

      // --- 4.3 Kinematic Equations for Motion in a Straight Line with Constant Acceleration ---
      {
        question: "Which set correctly states the three kinematic equations for straight-line motion with constant (uniform) acceleration 'a'?",
        options: [
          "v = u - at²,  s = vt + ½at²,  v² = u² + as",
          "v = u + at,   s = ut + ½at²,   v² - u² = 2as",
          "v = u / at,   s = u + ½at,     v² + u² = 2as",
          "v = ut + a,   s = ½(u - v)t,   v = 2as"
        ],
        answer: 1,
        explanation: "For constant acceleration a, initial velocity u, final velocity v, displacement s, and time t: (1) v = u + at (velocity–time), (2) s = ut + ½at² (position–time), and (3) v² - u² = 2as (position–velocity)."
      },
      {
        question: "Crucial condition check: When are the kinematic equations v = u + at, s = ut + ½at², and v² - u² = 2as valid?",
        options: [
          "For any random curved motion with rapidly changing acceleration",
          "Only when acceleration is strictly zero (a = 0)",
          "ONLY for motion along a straight line when acceleration 'a' remains constant (uniform) throughout the time interval",
          "Only for circular motion where speed keeps doubling every second"
        ],
        answer: 2,
        explanation: "These three equations are derived assuming uniform (constant) acceleration along a straight line (either from the definition of constant a or from the trapezoidal area under a linear v–t graph)."
      },
      {
        question: "A trolley starts from rest (u = 0) down an inclined plane with a constant acceleration of 2 m/s². What will be its velocity and displacement after 4 seconds?",
        options: [
          "Velocity = 6 m/s; Displacement = 8 m",
          "Velocity = 8 m/s; Displacement = 32 m",
          "Velocity = 4 m/s; Displacement = 16 m",
          "Velocity = 8 m/s; Displacement = 16 m"
        ],
        answer: 3,
        explanation: "Using v = u + at = 0 + (2)(4) = 8 m/s. Using s = ut + ½at² = 0 + ½ × 2 × (4)² = 16 m."
      },
      {
        question: "A stone is thrown vertically upward with an initial speed of 20 m/s (take g = 10 m/s² downward). What maximum height does it reach before momentarily stopping?",
        options: [
          "20 m",
          "40 m",
          "10 m",
          "200 m"
        ],
        answer: 0,
        explanation: "At maximum height, final velocity v = 0. Taking upward as positive, u = +20 m/s and a = -10 m/s². Using v² - u² = 2as ⇒ 0 - 400 = 2(-10)s ⇒ s = 400 / 20 = 20 m."
      },

      // --- 4.4 Motion in a Plane: 4.4.1 Uniform Circular Motion ---
      {
        question: "Why is 'uniform circular motion' (an athlete running around a circular track at a constant speed) ALWAYS an accelerated motion?",
        options: [
          "Because the athlete's scalar speed keeps increasing every second",
          "Because velocity is a vector (magnitude + direction); even though speed is constant, the direction of motion changes continuously at every point along the circle, meaning velocity changes continuously",
          "Because distance travelled becomes zero at every instant",
          "Because acceleration is always zero in circular motion"
        ],
        answer: 1,
        explanation: "Velocity changes if either its magnitude (speed), its direction, or both change. In uniform circular motion, speed stays constant, but direction turns continuously at every point—hence it is accelerated motion (with inward centripetal acceleration)."
      },
      {
        question: "Observe the uniform circular motion diagram. If an athlete whirls a stone tied to a thread in a circle and releases the thread when the stone is at top point P (moving clockwise), in which direction will the stone fly off?",
        figureSvg: renderCircularMotionSvg(14),
        options: [
          "Radially inward straight toward the centre O",
          "Radially outward straight up away from O",
          "Along the straight-line tangent to the circle at point P (in the direction of instantaneous velocity vector v — horizontally to the right)",
          "It will continue moving in a circle even without the thread"
        ],
        answer: 2,
        explanation: "At any point on a circular path, instantaneous velocity is directed along the tangent to the circle at that point. When released at P, the inward pull ceases and inertia carries the stone straight along the tangent vector v."
      },
      {
        question: "If an object moves in a circular orbit of radius 'r' and completes one full revolution in time period 'T' at constant speed 'v', which formula gives its linear speed 'v'?",
        options: [
          "v = πr² / T",
          "v = r / (2πT)",
          "v = 2πr × T",
          "v = 2πr / T"
        ],
        answer: 3,
        explanation: "In one time period T, the object covers a distance equal to the circumference of the circle (2πr). Therefore, constant speed v = distance / time = 2πr / T."
      },
      {
        question: "Refer to the circular track of radius r = 14 m shown in the diagram. If a runner starts at point R and runs halfway around the circle to the diametrically opposite point Q (take π = 22/7), what are the distance travelled and magnitude of displacement?",
        figureSvg: renderCircularMotionSvg(14),
        options: [
          "Distance = 44 m; Magnitude of displacement = 28 m",
          "Distance = 88 m; Magnitude of displacement = 0 m",
          "Distance = 28 m; Magnitude of displacement = 44 m",
          "Distance = 44 m; Magnitude of displacement = 14 m"
        ],
        answer: 0,
        explanation: "Half circumference distance = πr = (22/7) × 14 = 44 m. Shortest straight-line displacement from R to diametrically opposite point Q equals the diameter = 2r = 2 × 14 = 28 m."
      },
      {
        question: "Which of the following real-world motions is the best example of uniform circular motion in a plane?",
        options: [
          "A ripe mango falling straight down from a tree branch",
          "The tip of the seconds hand of a wall clock (or an artificial satellite orbiting Earth in a circular orbit at constant speed)",
          "A train braking to a halt at a railway station along straight tracks",
          "A pendulum swinging back and forth while slowing down due to air drag"
        ],
        answer: 1,
        explanation: "The tip of a clock's seconds hand moves in a circle of fixed radius completing every revolution in 60 s at constant speed while continuously changing direction—classic uniform circular motion."
      },
      {
        type: "number",
        question: "A car accelerates uniformly from rest to a velocity of 20 m/s in 4 seconds. Calculate its acceleration.",
        answer: 5,
        unit: "m/s²",
        explanation: "Using a = (v - u) / t = (20 - 0) / 4 = 5 m/s²."
      },
      {
        type: "number",
        question: "An athlete completes one full lap around a circular track of radius 7 m and returns to the starting point. What is the magnitude of the athlete's net displacement?",
        answer: 0,
        unit: "m",
        explanation: "Because the athlete returns to the exact starting position, initial and final positions coincide, so the net displacement is 0 m."
      },
      {
        type: "text",
        question: "What is the SI unit name of velocity (written in words or symbol)?",
        answer: "m/s",
        acceptedAnswers: ["metre per second", "meter per second", "m s^-1", "ms^-1"],
        placeholder: "e.g. m/s",
        explanation: "Velocity is displacement per unit time, so its SI unit is metre per second (m/s)."
      },
      {
        type: "true_false",
        question: "True or False: In uniform circular motion, the speed of the object remains constant, but its velocity changes continuously.",
        answer: true,
        explanation: "True. Although the magnitude (speed) stays constant, the direction of motion changes at every point along the circular path, so velocity is continuously changing."
      },
      {
        type: "multi_select",
        question: "Select all quantities below that are vector quantities (having both magnitude and direction).",
        options: [
          "Displacement",
          "Speed",
          "Velocity",
          "Acceleration"
        ],
        answer: [0, 2, 3],
        explanation: "Displacement, velocity, and acceleration are vector quantities (direction matters), whereas speed is a scalar quantity."
      }
    ],

    templates: [
      // Template 1: L-shaped / Round-trip Straight-Line Distance vs Displacement & Average Speed vs Average Velocity
      function (h) {
        const mode = h.randInt(0, 1);
        if (mode === 0) {
          // Straight line: forward d1 m East, then backward d2 m West in t seconds
          const d1 = h.randInt(20, 60);
          const d2 = h.randInt(10, d1 - 5);
          const dist = d1 + d2;
          const disp = d1 - d2;
          const correct = `Distance = ${dist} m, Displacement = ${disp} m East`;
          const { options, answer } = h.makeOptions(correct, [
            `Distance = ${disp} m, Displacement = ${dist} m East`,
            `Distance = ${dist} m, Displacement = ${dist} m East`,
            `Distance = ${d1} m, Displacement = ${disp} m West`
          ]);
          return {
            question: `A student walks ${d1} m due East along a straight road and then turns back and walks ${d2} m due West. Find the total distance travelled and the net displacement from the starting point.`,
            options,
            answer,
            explanation: `Total path length (distance) = ${d1} + ${d2} = ${dist} m. Net displacement from origin = ${d1} m East - ${d2} m West = ${disp} m East.`
          };
        }

        // Right-angle plane walk (Pythagorean triple)
        const [a, b, hyp] = h.pick([
          [3, 4, 5],
          [6, 8, 10],
          [5, 12, 13],
          [8, 15, 17],
          [9, 12, 15],
          [12, 16, 20]
        ]);
        const scale = h.pick([1, 2, 10]);
        const dEast = a * scale;
        const dNorth = b * scale;
        const disp = hyp * scale;
        const dist = dEast + dNorth;

        const correct = `Distance = ${dist} m; Magnitude of displacement = ${disp} m`;
        const { options, answer } = h.makeOptions(correct, [
          `Distance = ${disp} m; Magnitude of displacement = ${dist} m`,
          `Distance = ${dist} m; Magnitude of displacement = ${dist} m`,
          `Distance = ${dist} m; Magnitude of displacement = ${Math.abs(dNorth - dEast)} m`
        ]);
        return {
          question: `A robot moves ${dEast} m due East and then turns 90° left to move ${dNorth} m due North in a horizontal plane. What are the total distance travelled and the magnitude of its net displacement?`,
          options,
          answer,
          explanation: `Total distance = ${dEast} + ${dNorth} = ${dist} m. Shortest straight-line displacement = √(${dEast}² + ${dNorth}²) = ${disp} m.`
        };
      },

      // Template 2: Two-segment Average Speed Problem (classic NCERT trap: harmonic mean for equal distances)
      function (h) {
        const [v1, v2] = h.pick([
          [20, 30],
          [30, 60],
          [40, 60],
          [10, 40],
          [15, 30],
          [20, 60]
        ]);
        // Equal distance d each way: v_avg = 2*v1*v2 / (v1 + v2)
        const vAvg = (2 * v1 * v2) / (v1 + v2);
        const arithMean = (v1 + v2) / 2;

        const fmt = (n) => (Number.isInteger(n) ? `${n}` : n.toFixed(1));
        const correct = `${fmt(vAvg)} km/h`;
        const { options, answer } = h.makeOptions(correct, [
          `${fmt(arithMean)} km/h`,
          `${fmt(v1 + v2)} km/h`,
          `${fmt(Math.abs(v2 - v1))} km/h`,
          `${fmt(vAvg + 5)} km/h`
        ]);

        return {
          question: `A car travels from town A to town B at a constant speed of ${v1} km/h and returns along the same road from B to A at ${v2} km/h. What is the car's AVERAGE SPEED for the entire round trip?`,
          options,
          answer,
          explanation: `Let AB = d. Total distance = 2d, and total time = d/${v1} + d/${v2}. Average speed = 2d / (d/${v1} + d/${v2}) = (2 × ${v1} × ${v2}) / (${v1} + ${v2}) = ${correct} (note: average velocity is 0 km/h!).`
        };
      },

      // Template 3: Average Acceleration & Kinematic Equations (v = u + at, s = ut + ½at², v² - u² = 2as)
      function (h) {
        const variant = h.randInt(0, 2);
        if (variant === 0) {
          const u = h.randInt(2, 12);
          const a = h.randInt(2, 6);
          const t = h.randInt(3, 8);
          const v = u + a * t;
          const { options, answer } = h.makeOptions(
            a,
            [(v + u) / t, a + 2, Math.max(1, a - 1), v - u],
            (val) => `${Number.isInteger(val) ? val : val.toFixed(1)} m/s²`
          );
          return {
            question: `A bus moving along a straight highway increases its velocity uniformly from ${u} m/s to ${v} m/s in ${t} seconds. What is its acceleration?`,
            options,
            answer,
            explanation: `Acceleration a = (v - u) / t = (${v} - ${u}) / ${t} = ${v - u} / ${t} = ${a} m/s².`
          };
        }

        if (variant === 1) {
          const u = h.pick([0, 2, 4, 5, 6]);
          const a = h.pick([2, 4, 6]);
          const t = h.randInt(3, 6);
          const s = u * t + 0.5 * a * t * t;
          const { options, answer } = h.makeOptions(
            s,
            [u * t + a * t * t, (u + a) * t, s + a * t, Math.max(2, s - a * t)],
            (val) => `${val} m`
          );
          return {
            question: `An object with an initial velocity of ${u} m/s accelerates uniformly along a straight line at ${a} m/s² for ${t} seconds. How much distance does it cover in this time?`,
            options,
            answer,
            explanation: `Using the second kinematic equation s = ut + ½at² = (${u})(${t}) + ½(${a})(${t}²) = ${u * t} + ${0.5 * a * t * t} = ${s} m.`
          };
        }

        // Braking stopping distance using v² - u² = 2as
        const decel = h.pick([2, 4, 5]);
        const tStop = h.randInt(3, 6);
        const u = decel * tStop; // ensures integer stopping distance
        const sStop = (u * u) / (2 * decel);
        const { options, answer } = h.makeOptions(
          sStop,
          [sStop * 2, u * tStop, Math.max(2, sStop - u), sStop + decel * 2],
          (val) => `${val} m`
        );
        return {
          question: `Brakes applied to a car moving at ${u} m/s produce a uniform retardation of ${decel} m/s² opposite to its motion. How far will the car travel before coming to a complete stop?`,
          options,
          answer,
          explanation: `Here u = ${u} m/s, v = 0 m/s, and a = -${decel} m/s². From v² - u² = 2as ⇒ 0 - ${u}² = 2(-${decel})s ⇒ s = ${u * u} / ${2 * decel} = ${sStop} m.`
        };
      },

      // Template 4: Dynamic Position–Time (x–t) Graph Reading (Slope = Velocity)
      function (h) {
        const t1 = h.pick([4, 5]);
        const t2 = t1 + h.pick([2, 3]);
        const v1 = h.pick([3, 4, 5, 6]);
        const xPeak = v1 * t1;
        const maxX = 10;
        const maxY = Math.ceil((xPeak + 5) / 10) * 10;

        const svg = renderMotionGraphSvg({
          title: "Position–Time (x–t) Graph of a Toy Car",
          xLabel: "Time t (s)",
          yLabel: "Position x (m)",
          maxX,
          maxY,
          stepX: 2,
          stepY: maxY / 5 <= 4 ? 5 : 10,
          points: [
            [0, 0],
            [t1, xPeak],
            [t2, xPeak]
          ]
        });

        const askRest = h.randInt(0, 1) === 1;
        if (askRest) {
          const correct = `0 m/s (the toy car is at rest at x = ${xPeak} m)`;
          const { options, answer } = h.makeOptions(correct, [
            `${v1} m/s`,
            `${xPeak} m/s`,
            `${(xPeak / t2).toFixed(1)} m/s`
          ]);
          return {
            question: `Look at the position–time graph of the toy car. What is the car's velocity between t = ${t1} s and t = ${t2} s?`,
            figureSvg: svg,
            options,
            answer,
            explanation: `From t = ${t1} s to t = ${t2} s, the position remains constant at x = ${xPeak} m (horizontal line with zero slope), so velocity = 0 m/s.`
          };
        }

        const { options, answer } = h.makeOptions(
          v1,
          [xPeak, v1 * 2, Number((xPeak / t2).toFixed(1)), v1 + 2],
          (val) => `${val} m/s`
        );
        return {
          question: `From the position–time graph of the toy car shown below, calculate its velocity during the first ${t1} seconds (from t = 0 s to t = ${t1} s):`,
          figureSvg: svg,
          options,
          answer,
          explanation: `Velocity = slope of the x–t graph from 0 to ${t1} s = (${xPeak} m - 0 m) / (${t1} s - 0 s) = ${v1} m/s.`
        };
      },

      // Template 5: Dynamic Velocity–Time (v–t) Graph Reading (Area = Displacement & Slope = Acceleration)
      function (h) {
        const t1 = h.pick([4, 6]);
        const t2 = 10;
        const vPeak = h.pick([10, 15, 20]);

        const svg = renderMotionGraphSvg({
          title: "Velocity–Time (v–t) Graph of a Metro Train",
          xLabel: "Time t (s)",
          yLabel: "Velocity v (m/s)",
          maxX: 10,
          maxY: 25,
          stepX: 2,
          stepY: 5,
          points: [
            [0, 0],
            [t1, vPeak],
            [t2, vPeak]
          ],
          shadeArea: true
        });

        // Total distance = triangle (0..t1) + rectangle (t1..t2)
        const triArea = 0.5 * t1 * vPeak;
        const rectArea = (t2 - t1) * vPeak;
        const totalDist = triArea + rectArea;

        const { options, answer } = h.makeOptions(
          totalDist,
          [t2 * vPeak, triArea, rectArea, totalDist + vPeak],
          (val) => `${val} m`
        );

        return {
          question: `Using the velocity–time graph of the metro train below, find the total distance travelled (shaded area) from t = 0 s to t = ${t2} s:`,
          figureSvg: svg,
          options,
          answer,
          explanation: `Total distance = Area under v–t graph = Triangle (0 to ${t1} s) + Rectangle (${t1} to ${t2} s) = (½ × ${t1} × ${vPeak}) + (${t2 - t1} × ${vPeak}) = ${triArea} + ${rectArea} = ${totalDist} m.`
        };
      },

      // Template 6: Uniform Circular Motion Speed & Lap Displacement (v = 2πr / T)
      function (h) {
        const rMult = h.randInt(1, 6);
        const r = 7 * rMult; // multiple of 7 so 2 * (22/7) * r is an integer!
        const circumference = 2 * 22 * rMult; // 44 * rMult
        const T = h.pick([11, 22, 44]);
        const speed = circumference / T;

        const fmt = (n) => (Number.isInteger(n) ? `${n}` : n.toFixed(1));
        const { options, answer } = h.makeOptions(
          `${fmt(speed)} m/s`,
          [
            `${fmt((r * 2) / T)} m/s`,
            `${fmt(circumference / (2 * T))} m/s`,
            `${fmt(speed * 2)} m/s`,
            `0 m/s`
          ]
        );

        return {
          question: `A cyclist rides in uniform circular motion around a circular track of radius r = ${r} m, completing one full lap every T = ${T} seconds (take π = 22/7). What is the cyclist's constant speed?`,
          figureSvg: renderCircularMotionSvg(r),
          options,
          answer,
          explanation: `Circumference = 2πr = 2 × (22/7) × ${r} = ${circumference} m. Linear speed v = 2πr / T = ${circumference} m / ${T} s = ${fmt(speed)} m/s.`
        };
      }
    ]
  });
})();
