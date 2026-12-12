(() => {
  function fmt(num) {
    return Number.isInteger(num) ? String(num) : num.toFixed(1);
  }

  function createRoomLayout(h) {
    const owner = h.pick(["Reiaan", "Aarav", "Meera", "Kabir", "Diya", "Ananya"]);
    const width = h.randInt(11, 16);
    const height = h.randInt(8, 12);

    const d1 = h.randInt(3, width - 5);
    const doorWidth = h.pick([2.5, 3, 3.5, 4, 4.5]);
    const r1 = d1 + doorWidth;

    const b1 = h.pick([1, 1.5, 2, 2.5]);
    let bathWidth = h.pick([2, 2.5, 3, 3.5, 4]);
    if (bathWidth === doorWidth) {
      bathWidth = doorWidth >= 3.5 ? doorWidth - 1 : doorWidth + 1;
    }
    const b2 = b1 + bathWidth;

    return { owner, width, height, d1, r1, doorWidth, b1, b2, bathWidth };
  }

  function renderRoomSvg(layout, opts = {}) {
    const { width, height, d1, r1, b1, b2 } = layout;
    const { showBathDoor = true, labelD1Coords = false, labelR1Coords = false } = opts;

    const scale = 22;
    const padL = 46;
    const padR = 30;
    const padT = 26;
    const padB = 42;
    const maxX = width + 1;
    const maxY = height + 1;
    const svgW = padL + maxX * scale + padR;
    const svgH = padT + maxY * scale + padB;

    const sx = (x) => padL + x * scale;
    const sy = (y) => padT + (maxY - y) * scale;

    let grid = "";
    for (let x = 0; x <= maxX; x += 1) {
      const gx = sx(x);
      grid += `<line x1="${gx}" y1="${sy(0)}" x2="${gx}" y2="${sy(maxY)}" stroke="#cbd5e1" stroke-width="0.7" />`;
      if (x % 2 === 0 || x === d1 || x === width) {
        grid += `<text x="${gx}" y="${sy(0) + 15}" font-size="9.5" text-anchor="middle" fill="#475569">${x}</text>`;
      }
    }
    for (let y = 0; y <= maxY; y += 1) {
      const gy = sy(y);
      grid += `<line x1="${sx(0)}" y1="${gy}" x2="${sx(maxX)}" y2="${gy}" stroke="#cbd5e1" stroke-width="0.7" />`;
      if (y % 2 === 0 || y === height) {
        grid += `<text x="${sx(0) - 8}" y="${gy + 3.5}" font-size="9.5" text-anchor="end" fill="#475569">${y}</text>`;
      }
    }

    const bathMarkup = showBathDoor
      ? `
        <line x1="${sx(0)}" y1="${sy(b1)}" x2="${sx(0)}" y2="${sy(b2)}" stroke="#16a34a" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="${sx(0)}" cy="${sy(b1)}" r="3.2" fill="#16a34a" />
        <circle cx="${sx(0)}" cy="${sy(b2)}" r="3.2" fill="#16a34a" />
        <text x="${sx(0) + 7}" y="${sy(b1) + 3}" font-size="9.5" font-weight="700" fill="#15803d">B₁</text>
        <text x="${sx(0) + 7}" y="${sy(b2) + 3}" font-size="9.5" font-weight="700" fill="#15803d">B₂</text>
      `
      : "";

    const d1Label = labelD1Coords ? `D₁(${fmt(d1)}, 0)` : "D₁";
    const r1Label = labelR1Coords ? `R₁(${fmt(r1)}, 0)` : "R₁";

    return `
      <svg viewBox="0 0 ${svgW} ${svgH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coordinate floorplan of room OABC">
        <rect x="0" y="0" width="${svgW}" height="${svgH}" fill="#ffffff" rx="6" />
        ${grid}
        <!-- Room OABC -->
        <rect x="${sx(0)}" y="${sy(height)}" width="${width * scale}" height="${height * scale}" fill="rgba(37, 99, 235, 0.06)" stroke="#1e293b" stroke-width="2" />
        <!-- Axes -->
        <line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(maxX) + 8}" y2="${sy(0)}" stroke="#0f172a" stroke-width="1.8" />
        <line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(maxY) - 8}" stroke="#0f172a" stroke-width="1.8" />
        <text x="${sx(maxX) + 12}" y="${sy(0) + 4}" font-size="11" font-weight="700" fill="#0f172a">x</text>
        <text x="${sx(0) - 4}" y="${sy(maxY) - 12}" font-size="11" font-weight="700" fill="#0f172a">y</text>
        <!-- Room door D1R1 -->
        <line x1="${sx(d1)}" y1="${sy(0)}" x2="${sx(r1)}" y2="${sy(0)}" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="${sx(d1)}" cy="${sy(0)}" r="3.2" fill="#dc2626" />
        <circle cx="${sx(r1)}" cy="${sy(0)}" r="3.2" fill="#dc2626" />
        <text x="${sx(d1)}" y="${sy(0) - 8}" font-size="9.5" font-weight="700" text-anchor="middle" fill="#b91c1c">${d1Label}</text>
        <text x="${sx(r1)}" y="${sy(0) - 8}" font-size="9.5" font-weight="700" text-anchor="middle" fill="#b91c1c">${r1Label}</text>
        ${bathMarkup}
        <!-- Corners O, A, B, C -->
        <text x="${sx(0) - 10}" y="${sy(0) + 14}" font-size="10.5" font-weight="700" fill="#0f172a">O</text>
        <text x="${sx(width) + 6}" y="${sy(0) + 14}" font-size="10.5" font-weight="700" fill="#0f172a">A</text>
        <text x="${sx(width) + 6}" y="${sy(height) - 4}" font-size="10.5" font-weight="700" fill="#0f172a">B</text>
        <text x="${sx(0) - 14}" y="${sy(height) - 4}" font-size="10.5" font-weight="700" fill="#0f172a">C</text>
        <text x="${sx(width / 2)}" y="${sy(height / 2)}" font-size="10" text-anchor="middle" fill="#64748b">1 unit = 1 ft</text>
      </svg>
    `;
  }

  NCERTQuiz.registerChapter({
    classLevel: "Class 9",
    subjectId: "mathematics",
    chapter: "Ch 1: Orienting Yourself: The Use of Coordinates",
    questions: [
      {
        question: "If a coordinate system did not have negative numbers, would it be able to locate all points on a 2-D plane?",
        options: [
          "Yes, it could still locate every point on the plane",
          "No, it could only locate points in Quadrant I and on the non-negative axes",
          "No, it could only locate points on the x-axis",
          "Yes, by using larger positive numbers"
        ],
        answer: 1,
        explanation: "Without negative coordinates, only points with x ≥ 0 and y ≥ 0 (Quadrant I and the positive axes) can be represented; Quadrants II, III, and IV cannot be located."
      },
      {
        type: "number",
        question: "What is the perpendicular distance of the point (-7, 12) from the y-axis?",
        answer: 7,
        unit: "units",
        explanation: "The perpendicular distance of any point (x, y) from the y-axis is |x| = |-7| = 7 units."
      },
      {
        type: "number",
        question: "What is the abscissa (x-coordinate) of the point (9, -4)?",
        answer: 9,
        explanation: "In an ordered pair (x, y), the first coordinate x is called the abscissa. For (9, -4), the abscissa is 9."
      },
      {
        type: "text",
        question: "What is the special name given to the point (0, 0) where the x-axis and y-axis intersect?",
        answer: "Origin",
        acceptedAnswers: ["The origin"],
        placeholder: "Enter name",
        explanation: "The point of intersection of the horizontal x-axis and vertical y-axis is called the Origin, denoted by O(0, 0)."
      },
      {
        type: "true_false",
        question: "True or False: The point (0, -6) lies on the y-axis.",
        answer: true,
        explanation: "True. Any point with x-coordinate equal to 0 and non-zero y-coordinate lies on the y-axis."
      },
      {
        type: "multi_select",
        question: "Select all points that lie in Quadrant II (x < 0 and y > 0).",
        options: [
          "(-3, 5)",
          "(4, -2)",
          "(-1, 8)",
          "(-6, -4)"
        ],
        answer: [0, 2],
        explanation: "Quadrant II contains all points with a negative x-coordinate and a positive y-coordinate: (-3, 5) and (-1, 8)."
      }
    ],
  templates: [
    function (h) {
      const k = h.randInt(1, 99) * (h.randInt(0, 1) === 0 ? -1 : 1);
      const onYAxis = h.randInt(0, 1) === 0;
      const point = onYAxis ? `(0, ${k})` : `(${k}, 0)`;
      const correct = onYAxis ? "y-axis" : "x-axis";
      const otherAxis = onYAxis ? "x-axis" : "y-axis";
      const zeroCoord = onYAxis ? "x-coordinate (abscissa)" : "y-coordinate (ordinate)";

      const { options, answer } = h.makeOptions(correct, [
        otherAxis,
        "First quadrant",
        "Third quadrant",
        "Second quadrant"
      ]);
      return {
        question: `On which axis does the point ${point} lie?`,
        options,
        answer,
        explanation: `Since its ${zeroCoord} is 0 and the other coordinate is non-zero (${k}), ${point} lies directly on the ${correct}.`
      };
    },
    function (h) {
      const [u, v] = h.pick([
        ["x", "y"],
        ["a", "b"],
        ["p", "q"],
        ["m", "n"]
      ]);
      const fromXAxis = h.randInt(0, 1) === 0;
      const axisName = fromXAxis ? "x-axis" : "y-axis";
      const correct = fromXAxis ? `|${v}|` : `|${u}|`;
      const other = fromXAxis ? `|${u}|` : `|${v}|`;
      const coordName = fromXAxis ? `${v}-coordinate` : `${u}-coordinate`;

      const { options, answer } = h.makeOptions(correct, [
        other,
        `|${u} + ${v}|`,
        `|${u} - ${v}|`
      ]);
      return {
        question: `What is the perpendicular distance of a point (${u}, ${v}) from the ${axisName} equal to?`,
        options,
        answer,
        explanation: `The perpendicular distance of (${u}, ${v}) from the ${axisName} is the absolute value of its ${coordName}, ${correct}.`
      };
    },
    function (h) {
      const nonZero = () => h.randInt(1, 25) * (h.randInt(0, 1) === 0 ? -1 : 1);
      const a = nonZero();
      const b = nonZero();
      const variant = h.randInt(0, 2);

      if (variant === 0) {
        const prompt = h.pick([
          "What are the coordinates of the origin in the Cartesian plane?",
          "Where do the x-axis and y-axis intersect in the Cartesian plane?"
        ]);
        const { options, answer } = h.makeOptions("(0, 0)", [
          `(${a}, 0)`,
          `(0, ${b})`,
          `(${a}, ${b})`,
          `(${-a}, ${-b})`
        ]);
        return {
          question: prompt,
          options,
          answer,
          explanation: "The origin is the point where the x-axis and y-axis intersect, so both its x- and y-coordinates are 0: (0, 0)."
        };
      }

      if (variant === 1) {
        const dir = a > 0 ? "positive" : "negative";
        const dist = Math.abs(a);
        const correct = `(${a}, 0)`;
        const { options, answer } = h.makeOptions(correct, [
          `(0, ${a})`,
          `(${-a}, 0)`,
          `(${a}, ${a})`,
          `(0, 0)`
        ]);
        return {
          question: `What are the coordinates of a point on the ${dir} x-axis at a distance of ${dist} units from the origin?`,
          options,
          answer,
          explanation: `Any point on the x-axis has y = 0. Moving ${dist} units along the ${dir} x-axis gives ${correct}.`
        };
      }

      const dir = b > 0 ? "positive" : "negative";
      const dist = Math.abs(b);
      const correct = `(0, ${b})`;
      const { options, answer } = h.makeOptions(correct, [
        `(${b}, 0)`,
        `(0, ${-b})`,
        `(${b}, ${b})`,
        `(0, 0)`
      ]);
      return {
        question: `What are the coordinates of a point on the ${dir} y-axis at a distance of ${dist} units from the origin?`,
        options,
        answer,
        explanation: `Any point on the y-axis has x = 0. Moving ${dist} units along the ${dir} y-axis gives ${correct}.`
      };
    },
    function (h) {
      const nonZero = () => h.randInt(1, 99) * (h.randInt(0, 1) === 0 ? -1 : 1);
      const x = nonZero();
      const y = nonZero();
      const options = [
        "First quadrant",
        "Second quadrant",
        "Third quadrant",
        "Fourth quadrant"
      ];

      let answer;
      let signDesc;
      if (x > 0 && y > 0) {
        answer = 0;
        signDesc = "a positive x-coordinate and a positive y-coordinate";
      } else if (x < 0 && y > 0) {
        answer = 1;
        signDesc = "a negative x-coordinate and a positive y-coordinate";
      } else if (x < 0 && y < 0) {
        answer = 2;
        signDesc = "a negative x-coordinate and a negative y-coordinate";
      } else {
        answer = 3;
        signDesc = "a positive x-coordinate and a negative y-coordinate";
      }

      return {
        question: `In which quadrant does the point (${x}, ${y}) lie?`,
        options,
        answer,
        explanation: `Points with ${signDesc} lie in the ${options[answer].toLowerCase()}.`
      };
    },
    function (h) {
      const x = h.randInt(1, 40) * (h.randInt(0, 1) === 0 ? -1 : 1);
      const y = h.randInt(1, 40) * (h.randInt(0, 1) === 0 ? -1 : 1);
      const askXAxis = h.randInt(0, 1) === 0;
      const dist = askXAxis ? Math.abs(y) : Math.abs(x);
      const other = askXAxis ? Math.abs(x) : Math.abs(y);
      const axisName = askXAxis ? "x-axis" : "y-axis";
      const coordName = askXAxis ? "y-coordinate" : "x-coordinate";

      const { options, answer } = h.makeOptions(
        dist,
        [other, dist + other, Math.abs(dist - other) || dist + 2, dist + 5],
        (v) => `${v} units`
      );
      return {
        question: `What is the perpendicular distance of the point (${x}, ${y}) from the ${axisName}?`,
        options,
        answer,
        explanation: `Distance from the ${axisName} equals |${coordName}| = ${dist} units.`
      };
    },
    function (h) {
      const x = h.randInt(-25, 25) || 7;
      const y = h.randInt(-25, 25) || -4;
      const reflectAcrossX = h.randInt(0, 1) === 0;
      const rx = reflectAcrossX ? x : -x;
      const ry = reflectAcrossX ? -y : y;
      const axisName = reflectAcrossX ? "x-axis" : "y-axis";
      const correct = `(${rx}, ${ry})`;

      const { options, answer } = h.makeOptions(correct, [
        `(${-rx}, ${-ry})`,
        `(${y}, ${x})`,
        `(${-x}, ${-y})`,
        `(${x}, ${y})`
      ]);
      return {
        question: `What are the coordinates of the reflection of point (${x}, ${y}) across the ${axisName}?`,
        options,
        answer,
        explanation: `Reflecting across the ${axisName} changes the sign of the ${reflectAcrossX ? "y" : "x"}-coordinate, giving ${correct}.`
      };
    },
    // Room layout problem (i): Distance of door D1R1 from y-axis (left wall) and x-axis
    function (h) {
      const layout = createRoomLayout(h);
      const { owner, d1 } = layout;
      const correct = `${fmt(d1)} ft from y-axis, 0 ft from x-axis`;
      const { options, answer } = h.makeOptions(correct, [
        `0 ft from y-axis, ${fmt(d1)} ft from x-axis`,
        `${fmt(layout.r1)} ft from y-axis, 0 ft from x-axis`,
        `${fmt(d1)} ft from y-axis, ${fmt(layout.height)} ft from x-axis`,
        `${fmt(layout.width - d1)} ft from y-axis, 0 ft from x-axis`
      ]);
      return {
        question: `The figure shows ${owner}'s room OABC with origin O. If D₁R₁ represents the room door, how far is the door (starting at D₁) from the left wall (y-axis) and from the x-axis?`,
        figureSvg: renderRoomSvg(layout, { showBathDoor: false }),
        options,
        answer,
        explanation: `D₁ lies on the x-axis at x = ${fmt(d1)}, so it is ${fmt(d1)} ft from the left wall (y-axis) and 0 ft from the x-axis.`
      };
    },
    // Room layout problem (ii): Coordinates of D1
    function (h) {
      const layout = createRoomLayout(h);
      const { owner, d1, r1 } = layout;
      const correct = `(${fmt(d1)}, 0)`;
      const { options, answer } = h.makeOptions(correct, [
        `(0, ${fmt(d1)})`,
        `(${fmt(r1)}, 0)`,
        `(${fmt(d1)}, ${fmt(layout.height)})`,
        `(${fmt(d1 + 1)}, 0)`
      ]);
      return {
        question: `Referring to the coordinate layout of ${owner}'s room OABC, what are the coordinates of point D₁?`,
        figureSvg: renderRoomSvg(layout, { showBathDoor: false }),
        options,
        answer,
        explanation: `Point D₁ lies on the x-axis at ${fmt(d1)} units to the right of O, so its coordinates are ${correct}.`
      };
    },
    // Room layout problem (iii): Width of room door D1R1
    function (h) {
      const layout = createRoomLayout(h);
      const { owner, d1, r1, doorWidth } = layout;
      const wheelchairOk = doorWidth >= 3;
      const correct = `${fmt(doorWidth)} ft`;
      const { options, answer } = h.makeOptions(
        doorWidth,
        [doorWidth + 1, Math.max(1, doorWidth - 1), r1, d1],
        (v) => `${fmt(v)} ft`
      );
      return {
        question: `In ${owner}'s room OABC, the room door starts at D₁(${fmt(d1)}, 0) and ends at R₁(${fmt(r1)}, 0). How wide is the room door?`,
        figureSvg: renderRoomSvg(layout, { showBathDoor: false, labelD1Coords: true, labelR1Coords: true }),
        options,
        answer,
        explanation: `Width of door D₁R₁ = ${fmt(r1)} - ${fmt(d1)} = ${correct}. (${wheelchairOk ? "At ≥ 3 ft wide, it is comfortable for wheelchair access." : "At under 3 ft wide, it is slightly narrow for comfortable wheelchair access."})`
      };
    },
    // Room layout problem (iv): Compare bathroom door B1B2 with room door D1R1
    function (h) {
      const layout = createRoomLayout(h);
      const { owner, d1, r1, doorWidth, b1, b2, bathWidth } = layout;
      const diff = Math.abs(bathWidth - doorWidth);
      const isNarrower = bathWidth < doorWidth;
      const correct = isNarrower
        ? `Narrower by ${fmt(diff)} ft`
        : `Wider by ${fmt(diff)} ft`;

      const { options, answer } = h.makeOptions(correct, [
        isNarrower ? `Wider by ${fmt(diff)} ft` : `Narrower by ${fmt(diff)} ft`,
        "Both doors have the exact same width",
        isNarrower ? `Narrower by ${fmt(diff + 1)} ft` : `Wider by ${fmt(diff + 1)} ft`
      ]);
      return {
        question: `In ${owner}'s room, the room door is D₁(${fmt(d1)}, 0) to R₁(${fmt(r1)}, 0), and the bathroom door is B₁(0, ${fmt(b1)}) to B₂(0, ${fmt(b2)}). Is the bathroom door narrower or wider than the room door?`,
        figureSvg: renderRoomSvg(layout, { showBathDoor: true }),
        options,
        answer,
        explanation: `Room door width = ${fmt(r1)} - ${fmt(d1)} = ${fmt(doorWidth)} ft. Bathroom door width = ${fmt(b2)} - ${fmt(b1)} = ${fmt(bathWidth)} ft. So the bathroom door is ${correct.toLowerCase()}.`
      };
    },
    // Ex Q2: Line through W parallel to y-axis or x-axis -> quadrants H can lie in
    function (h) {
      const k = h.randInt(1, 15) * (h.randInt(0, 1) === 0 ? -1 : 1);
      const parallelToY = h.randInt(0, 1) === 0;

      let correct;
      let question;
      let explanation;
      if (parallelToY) {
        correct = k > 0 ? "Quadrant I and Quadrant IV" : "Quadrant II and Quadrant III";
        question = `Point W has x-coordinate equal to ${k}. Point H lies on the line through W parallel to the y-axis (not on the x-axis). Which quadrants can H lie in?`;
        explanation = `Every point on the vertical line x = ${k} has x = ${k} and any y-coordinate. For y > 0 and y < 0, H lies in ${correct}.`;
      } else {
        correct = k > 0 ? "Quadrant I and Quadrant II" : "Quadrant III and Quadrant IV";
        question = `Point W has y-coordinate equal to ${k}. Point H lies on the line through W parallel to the x-axis (not on the y-axis). Which quadrants can H lie in?`;
        explanation = `Every point on the horizontal line y = ${k} has y = ${k} and any x-coordinate. For x > 0 and x < 0, H lies in ${correct}.`;
      }

      const { options, answer } = h.makeOptions(correct, [
        "Quadrant I and Quadrant II",
        "Quadrant II and Quadrant III",
        "Quadrant III and Quadrant IV",
        "Quadrant I and Quadrant IV"
      ]);
      return { question, options, answer, explanation };
    },
    // Ex Q3: Quadrilateral RAMP (R(a,0), A(0,-b), M(-c,-b), P(-c,b))
    function (h) {
      const a = h.randInt(2, 7);
      const b = h.randInt(2, 6);
      const c = h.randInt(3, 8);
      const ptsDesc = `R(${a}, 0), A(0, -${b}), M(-${c}, -${b}), and P(-${c}, ${b})`;
      const part = h.randInt(0, 2);

      if (part === 0) {
        const { options, answer } = h.makeOptions("AM and MP", [
          "RA and AM",
          "RP and PA",
          "RA and RP"
        ]);
        return {
          question: `Points ${ptsDesc} are joined in order to form quadrilateral RAMP. Which two sides of RAMP are perpendicular to each other?`,
          options,
          answer,
          explanation: `AM lies on the horizontal line y = -${b} and MP lies on the vertical line x = -${c}, so AM ⊥ MP.`
        };
      }

      if (part === 1) {
        const { options, answer } = h.makeOptions("AM is parallel to the x-axis (and MP to the y-axis)", [
          "RA is parallel to the x-axis",
          "PR is parallel to the y-axis",
          "No side is parallel to either axis"
        ]);
        return {
          question: `Points ${ptsDesc} are joined in order to form RAMP. Which statement about sides parallel to the axes is true?`,
          options,
          answer,
          explanation: `A and M share y = -${b} (so AM ∥ x-axis), and M and P share x = -${c} (so MP ∥ y-axis).`
        };
      }

      const { options, answer } = h.makeOptions("M and P across the x-axis", [
        "R and A across the y-axis",
        "A and M across the y-axis",
        "M and P across the y-axis"
      ]);
      return {
        question: `Among the points ${ptsDesc}, which two points are mirror images of each other across an axis?`,
        options,
        answer,
        explanation: `M(-${c}, -${b}) and P(-${c}, ${b}) have the same x-coordinate and opposite y-coordinates, so they are mirror images across the x-axis.`
      };
    },
    // Ex Q4: Right-angled triangle IZN from point Z(x, y)
    function (h) {
      const [dx, dy, hyp] = h.pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [9, 12, 15]
      ]);
      const zx = h.randInt(-6, 6) || 5;
      const zy = h.randInt(-6, 6) || -6;
      const ix = zx + dx;
      const ny = zy + dy;
      const correct = `${dx}, ${dy}, and ${hyp} units`;

      const { options, answer } = h.makeOptions(correct, [
        `${dx}, ${dy}, and ${dx + dy} units`,
        `${dx}, ${dy}, and ${hyp + 2} units`,
        `${dx}, ${dy}, and ${Math.max(1, hyp - 2)} units`
      ]);
      return {
        question: `A right-angled triangle IZN has vertices Z(${zx}, ${zy}), I(${ix}, ${zy}), and N(${zx}, ${ny}). What are the lengths of its three sides?`,
        options,
        answer,
        explanation: `ZI = |${ix} - (${zx})| = ${dx}, ZN = |${ny} - (${zy})| = ${dy}, and by Pythagoras' theorem IN = √(${dx}² + ${dy}²) = ${hyp} units.`
      };
    },
    // Ex Q6 & Q7: Collinearity of 3 points without plotting
    function (h) {
      const x1 = h.randInt(-6, 4);
      const y1 = h.randInt(-6, 4);
      const dx = h.randInt(1, 4);
      const dy = h.randInt(1, 4) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const m1 = h.randInt(1, 2);
      const m2 = h.randInt(3, 5);

      const x2 = x1 + m1 * dx;
      const y2 = y1 + m1 * dy;
      const isCollinear = h.randInt(0, 1) === 0;
      const x3 = x1 + m2 * dx;
      const y3 = y1 + m2 * dy + (isCollinear ? 0 : h.pick([-2, -1, 1, 2]));

      const options = [
        "Yes, they lie on the same straight line",
        "No, they do not lie on the same straight line",
        "Only if one of them is the origin",
        "Cannot be checked without plotting"
      ];
      return {
        question: `Without plotting, determine whether the points P(${x1}, ${y1}), Q(${x2}, ${y2}), and R(${x3}, ${y3}) lie on the same straight line.`,
        options,
        answer: isCollinear ? 0 : 1,
        explanation: isCollinear
          ? `Compare slopes (rise/run): from P to Q is (${y2 - y1})/(${x2 - x1}) = ${dy}/${dx}, and from P to R is (${y3 - y1})/(${x3 - x1}) = ${dy}/${dx}. Equal slopes mean P, Q, R are collinear.`
          : `Slope PQ = (${y2 - y1})/(${x2 - x1}), whereas slope PR = (${y3 - y1})/(${x3 - x1}). Since the slopes are not equal, the points are not collinear.`
      };
    },
    // Ex Q8: Isosceles triangle with origin O(0, 0) as one vertex
    function (h) {
      const askRightIso = h.randInt(0, 1) === 0;
      const a = h.randInt(2, 12);
      const b = h.randInt(2, 12);

      if (askRightIso) {
        const correct = `(${a}, 0) and (0, ${a})`;
        const { options, answer } = h.makeOptions(correct, [
          `(${a}, 0) and (0, ${a + 3})`,
          `(${a}, 0) and (${a}, ${a + 2})`,
          `(${a}, ${a}) and (${a + 2}, 0)`
        ]);
        return {
          question: "Which pair of points, together with the origin O(0, 0), forms a right-angled isosceles triangle?",
          options,
          answer,
          explanation: `The segments from O(0, 0) to (${a}, 0) and (0, ${a}) lie along the perpendicular axes and both have length ${a}, forming a right-angled isosceles triangle.`
        };
      }

      const correct = `(-${a}, -${b}) and (${a}, -${b})`;
      const { options, answer } = h.makeOptions(correct, [
        `(-${a}, -${b}) and (${a + 2}, -${b})`,
        `(-${a}, ${b}) and (${a}, -${b})`,
        `(-${a}, -${b}) and (-${a + 2}, -${b})`
      ]);
      return {
        question: "Which pair of points (one in Quadrant III and one in Quadrant IV), together with the origin O(0, 0), forms an isosceles triangle?",
        options,
        answer,
        explanation: `(-${a}, -${b}) is in Quadrant III and (${a}, -${b}) is in Quadrant IV. Both are at equal distance √(${a}² + ${b}²) from O(0, 0), forming an isosceles triangle.`
      };
    },
    // Ex Q9: Check whether M is the midpoint of segment ST
    function (h) {
      const x1 = h.randInt(-10, 8);
      const y1 = h.randInt(-10, 8);
      const x2 = x1 + h.randInt(1, 6) * 2;
      const y2 = y1 + h.randInt(-6, 6) * 2;
      const trueMx = (x1 + x2) / 2;
      const trueMy = (y1 + y2) / 2;

      const isMid = h.randInt(0, 1) === 0;
      const mx = isMid ? trueMx : trueMx + h.pick([-2, -1, 1, 2]);
      const my = trueMy;

      const options = [
        "Yes, M is the midpoint of ST",
        "No, M is not the midpoint of ST",
        "M is the midpoint only of the x-coordinates",
        "Cannot be determined from coordinates"
      ];
      return {
        question: `Given S(${x1}, ${y1}), T(${x2}, ${y2}), and M(${mx}, ${my}), is M the midpoint of segment ST?`,
        options,
        answer: isMid ? 0 : 1,
        explanation: `Midpoint of ST = ((${x1} + ${x2})/2, (${y1} + ${y2})/2) = (${trueMx}, ${trueMy}). ${isMid ? "This matches M exactly." : `Since M is (${mx}, ${my}) ≠ (${trueMx}, ${trueMy}), M is not the midpoint.`}`
      };
    },
    // Find other endpoint B given midpoint M and endpoint A
    function (h) {
      const ax = h.randInt(-10, 10);
      const ay = h.randInt(-10, 10);
      const mx = h.randInt(-10, 10);
      const my = h.randInt(-10, 10);
      const bx = 2 * mx - ax;
      const by = 2 * my - ay;
      const correct = `(${bx}, ${by})`;

      const { options, answer } = h.makeOptions(correct, [
        `(${mx - ax}, ${my - ay})`,
        `(${ax + mx}, ${ay + my})`,
        `(${bx + 2}, ${by})`,
        `(${bx}, ${by - 2})`
      ]);
      return {
        question: `If M(${mx}, ${my}) is the midpoint of segment AB and A is (${ax}, ${ay}), what are the coordinates of B?`,
        options,
        answer,
        explanation: `Using x_B = 2x_M - x_A = 2(${mx}) - (${ax}) = ${bx} and y_B = 2y_M - y_A = 2(${my}) - (${ay}) = ${by}, we get B${correct}.`
      };
    },
    // Points of trisection P, Q of segment AB
    function (h) {
      const ax = h.randInt(-6, 8);
      const ay = h.randInt(-6, 8);
      const dx = h.randInt(1, 5) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const dy = h.randInt(1, 5) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const bx = ax + 3 * dx;
      const by = ay + 3 * dy;

      const askP = h.randInt(0, 1) === 0;
      const px = ax + dx;
      const py = ay + dy;
      const qx = ax + 2 * dx;
      const qy = ay + 2 * dy;
      const correct = askP ? `(${px}, ${py})` : `(${qx}, ${qy})`;
      const label = askP ? "P (closer to A)" : "Q (closer to B)";

      const { options, answer } = h.makeOptions(correct, [
        askP ? `(${qx}, ${qy})` : `(${px}, ${py})`,
        `(${Math.round((ax + bx) / 2)}, ${Math.round((ay + by) / 2)})`,
        `(${px + 1}, ${py - 1})`,
        `(${qx - 1}, ${qy + 1})`
      ]);
      return {
        question: `P and Q are the points of trisection of segment AB joining A(${ax}, ${ay}) and B(${bx}, ${by}). Find the coordinates of ${label}.`,
        options,
        answer,
        explanation: `Each third changes x by (${bx} - ${ax})/3 = ${dx} and y by (${by} - ${ay})/3 = ${dy}. So P = (${px}, ${py}) and Q = (${qx}, ${qy}).`
      };
    },
    // Circle K centered at O(0, 0): inside, on, or outside
    function (h) {
      const [rx, ry] = h.pick([
        [1, 8],
        [3, 4],
        [2, 7],
        [3, 6],
        [4, 7],
        [5, 6]
      ]);
      const rSq = rx * rx + ry * ry;
      const caseType = h.randInt(0, 2); // 0: inside, 1: on, 2: outside

      let dx;
      let dy;
      if (caseType === 1) {
        dx = ry * h.pick([-1, 1]);
        dy = rx * h.pick([-1, 1]);
      } else if (caseType === 0) {
        dx = Math.max(0, rx - 1) * h.pick([-1, 1]);
        dy = Math.max(1, ry - 2) * h.pick([-1, 1]);
      } else {
        dx = (rx + 2) * h.pick([-1, 1]);
        dy = (ry + 1) * h.pick([-1, 1]);
      }
      const dSq = dx * dx + dy * dy;
      const actual =
        dSq < rSq ? "Inside the circle" : dSq === rSq ? "On the circle" : "Outside the circle";

      const options = [
        "Inside the circle",
        "On the circle",
        "Outside the circle",
        "Cannot be determined without π"
      ];
      return {
        question: `Circle K is centered at the origin O(0, 0) and passes through A(${rx}, -${ry}). Where does the point D(${dx}, ${dy}) lie relative to circle K?`,
        options,
        answer: options.indexOf(actual),
        explanation: `Radius² = (${rx})² + (-${ry})² = ${rSq}. For D(${dx}, ${dy}), OD² = (${dx})² + (${dy})² = ${dSq}. Since ${dSq} ${dSq < rSq ? "<" : dSq === rSq ? "=" : ">"} ${rSq}, D lies ${actual.toLowerCase()}.`
      };
    },
    // Vertices of triangle ABC from midpoints D, E, F
    function (h) {
      const ax = h.randInt(-4, 6) * 2;
      const ay = h.randInt(-4, 6) * 2;
      const bx = h.randInt(-4, 6) * 2;
      const by = h.randInt(-4, 6) * 2;
      const cx = h.randInt(-4, 6) * 2;
      const cy = h.randInt(-4, 6) * 2;

      const dx = (bx + cx) / 2;
      const dy = (by + cy) / 2;
      const ex = (cx + ax) / 2;
      const ey = (cy + ay) / 2;
      const fx = (ax + bx) / 2;
      const fy = (ay + by) / 2;

      const correct = `(${ax}, ${ay})`;
      const { options, answer } = h.makeOptions(correct, [
        `(${bx}, ${by})`,
        `(${cx}, ${cy})`,
        `(${ex + fx}, ${ey + fy})`,
        `(${ax + 2}, ${ay - 2})`
      ]);
      return {
        question: `In △ABC, the midpoints of sides BC, CA, and AB are D(${dx}, ${dy}), E(${ex}, ${ey}), and F(${fx}, ${fy}) respectively. What are the coordinates of vertex A?`,
        options,
        answer,
        explanation: `Since E + F - D = ((C + A) + (A + B) - (B + C))/2 = A, we get A = (${ex} + ${fx} - ${dx}, ${ey} + ${fy} - ${dy}) = ${correct}.`
      };
    },
    // City street grid intersections (m, n)
    function (h) {
      const total = h.randInt(8, 12);
      const p = h.randInt(2, total - 1);
      let q = h.randInt(2, total - 1);
      if (q === p) q = p === 2 ? 3 : p - 1;

      const { options, answer } = h.makeOptions("Exactly 1", [
        "Exactly 2",
        `${p + q}`,
        "None"
      ]);
      return {
        question: `A city has ${total} parallel North–South streets and ${total} parallel East–West streets. If (${p}, ${q}) denotes the crossing of the ${p}th N–S street and the ${q}th E–W street, how many street intersections can be referred to as (${p}, ${q})?`,
        options,
        answer,
        explanation: `Each ordered pair (${p}, ${q}) uniquely identifies exactly 1 intersection (note that (${q}, ${p}) is a different crossing).`
      };
    },
    // Computer graphics screen (800x600) and two circular icons
    function (h) {
      const r1 = h.pick([60, 80, 100]);
      const r2 = h.pick([80, 100, 120]);
      const ax = h.randInt(120, 300);
      const ay = h.randInt(140, 300);
      const bx = ax + h.randInt(90, 260);
      const by = ay + h.randInt(-60, 120);

      const dist = Math.hypot(bx - ax, by - ay);
      const intersects = dist < r1 + r2 && dist > Math.abs(r1 - r2);

      const options = [
        "Yes, the two circles intersect each other",
        "No, the two circles do not intersect",
        "One circle is completely inside the other",
        "Cannot be determined from coordinates"
      ];
      return {
        question: `On an 800 × 600 pixel screen (origin at bottom-left), circular icon A has centre (${ax}, ${ay}) and radius ${r1} px, while icon B has centre (${bx}, ${by}) and radius ${r2} px. Do the two circles intersect each other?`,
        options,
        answer: intersects ? 0 : 1,
        explanation: `Distance AB = √[(${bx} - ${ax})² + (${by} - ${ay})²] ≈ ${dist.toFixed(1)} px, while r₁ + r₂ = ${r1 + r2} px. Since AB ${intersects ? "<" : "≥"} r₁ + r₂, they ${intersects ? "intersect" : "do not intersect"}.`
      };
    },
    // Tilted square ABCD: A(a, b), B(-b, a), C(-a, -b), D(b, -a) -> area = 2(a² + b²)
    function (h) {
      const a = h.randInt(1, 6);
      let b = h.randInt(1, 6);
      if (b === a) b = a === 6 ? 5 : a + 1;
      const area = 2 * (a * a + b * b);

      const { options, answer } = h.makeOptions(
        area,
        [a * a + b * b, 4 * (a * a + b * b), (a + b) * (a + b), area + 4],
        (v) => `${v} sq. units`
      );
      return {
        question: `Points A(${a}, ${b}), B(-${b}, ${a}), C(-${a}, -${b}), and D(${b}, -${a}) form a square ABCD in the coordinate plane. What is the area of square ABCD?`,
        options,
        answer,
        explanation: `Side AB² = (-${b} - ${a})² + (${a} - ${b})² = 2(${a}² + ${b}²) = ${area}, so the area of square ABCD is ${area} sq. units.`
      };
    },
    // Ex Q2: Line through W parallel to y-axis or x-axis -> quadrants H can lie in
    function (h) {
      const k = h.randInt(1, 15) * (h.randInt(0, 1) === 0 ? -1 : 1);
      const parallelToY = h.randInt(0, 1) === 0;

      let correct;
      let question;
      let explanation;
      if (parallelToY) {
        correct = k > 0 ? "Quadrant I and Quadrant IV" : "Quadrant II and Quadrant III";
        question = `Point W has x-coordinate equal to ${k}. Point H lies on the line through W parallel to the y-axis (not on the x-axis). Which quadrants can H lie in?`;
        explanation = `Every point on the vertical line x = ${k} has x = ${k} and any y-coordinate. For y > 0 and y < 0, H lies in ${correct}.`;
      } else {
        correct = k > 0 ? "Quadrant I and Quadrant II" : "Quadrant III and Quadrant IV";
        question = `Point W has y-coordinate equal to ${k}. Point H lies on the line through W parallel to the x-axis (not on the y-axis). Which quadrants can H lie in?`;
        explanation = `Every point on the horizontal line y = ${k} has y = ${k} and any x-coordinate. For x > 0 and x < 0, H lies in ${correct}.`;
      }

      const { options, answer } = h.makeOptions(correct, [
        "Quadrant I and Quadrant II",
        "Quadrant II and Quadrant III",
        "Quadrant III and Quadrant IV",
        "Quadrant I and Quadrant IV"
      ]);
      return { question, options, answer, explanation };
    },
    // Ex Q3: Quadrilateral RAMP (R(a,0), A(0,-b), M(-c,-b), P(-c,b))
    function (h) {
      const a = h.randInt(2, 7);
      const b = h.randInt(2, 6);
      const c = h.randInt(3, 8);
      const ptsDesc = `R(${a}, 0), A(0, -${b}), M(-${c}, -${b}), and P(-${c}, ${b})`;
      const part = h.randInt(0, 2);

      if (part === 0) {
        const { options, answer } = h.makeOptions("AM and MP", [
          "RA and AM",
          "RP and PA",
          "RA and RP"
        ]);
        return {
          question: `Points ${ptsDesc} are joined in order to form quadrilateral RAMP. Which two sides of RAMP are perpendicular to each other?`,
          options,
          answer,
          explanation: `AM lies on the horizontal line y = -${b} and MP lies on the vertical line x = -${c}, so AM ⊥ MP.`
        };
      }

      if (part === 1) {
        const { options, answer } = h.makeOptions("AM is parallel to the x-axis (and MP to the y-axis)", [
          "RA is parallel to the x-axis",
          "PR is parallel to the y-axis",
          "No side is parallel to either axis"
        ]);
        return {
          question: `Points ${ptsDesc} are joined in order to form RAMP. Which statement about sides parallel to the axes is true?`,
          options,
          answer,
          explanation: `A and M share y = -${b} (so AM ∥ x-axis), and M and P share x = -${c} (so MP ∥ y-axis).`
        };
      }

      const { options, answer } = h.makeOptions("M and P across the x-axis", [
        "R and A across the y-axis",
        "A and M across the y-axis",
        "M and P across the y-axis"
      ]);
      return {
        question: `Among the points ${ptsDesc}, which two points are mirror images of each other across an axis?`,
        options,
        answer,
        explanation: `M(-${c}, -${b}) and P(-${c}, ${b}) have the same x-coordinate and opposite y-coordinates, so they are mirror images across the x-axis.`
      };
    },
    // Ex Q4: Right-angled triangle IZN from point Z(x, y)
    function (h) {
      const [dx, dy, hyp] = h.pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [9, 12, 15]
      ]);
      const zx = h.randInt(-6, 6) || 5;
      const zy = h.randInt(-6, 6) || -6;
      const ix = zx + dx;
      const ny = zy + dy;
      const correct = `${dx}, ${dy}, and ${hyp} units`;

      const { options, answer } = h.makeOptions(correct, [
        `${dx}, ${dy}, and ${dx + dy} units`,
        `${dx}, ${dy}, and ${hyp + 2} units`,
        `${dx}, ${dy}, and ${Math.max(1, hyp - 2)} units`
      ]);
      return {
        question: `A right-angled triangle IZN has vertices Z(${zx}, ${zy}), I(${ix}, ${zy}), and N(${zx}, ${ny}). What are the lengths of its three sides?`,
        options,
        answer,
        explanation: `ZI = |${ix} - (${zx})| = ${dx}, ZN = |${ny} - (${zy})| = ${dy}, and by Pythagoras' theorem IN = √(${dx}² + ${dy}²) = ${hyp} units.`
      };
    },
    // Ex Q6 & Q7: Collinearity of 3 points without plotting
    function (h) {
      const x1 = h.randInt(-6, 4);
      const y1 = h.randInt(-6, 4);
      const dx = h.randInt(1, 4);
      const dy = h.randInt(1, 4) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const m1 = h.randInt(1, 2);
      const m2 = h.randInt(3, 5);

      const x2 = x1 + m1 * dx;
      const y2 = y1 + m1 * dy;
      const isCollinear = h.randInt(0, 1) === 0;
      const x3 = x1 + m2 * dx;
      const y3 = y1 + m2 * dy + (isCollinear ? 0 : h.pick([-2, -1, 1, 2]));

      const options = [
        "Yes, they lie on the same straight line",
        "No, they do not lie on the same straight line",
        "Only if one of them is the origin",
        "Cannot be checked without plotting"
      ];
      return {
        question: `Without plotting, determine whether the points P(${x1}, ${y1}), Q(${x2}, ${y2}), and R(${x3}, ${y3}) lie on the same straight line.`,
        options,
        answer: isCollinear ? 0 : 1,
        explanation: isCollinear
          ? `Compare slopes (rise/run): from P to Q is (${y2 - y1})/(${x2 - x1}) = ${dy}/${dx}, and from P to R is (${y3 - y1})/(${x3 - x1}) = ${dy}/${dx}. Equal slopes mean P, Q, R are collinear.`
          : `Slope PQ = (${y2 - y1})/(${x2 - x1}), whereas slope PR = (${y3 - y1})/(${x3 - x1}). Since the slopes are not equal, the points are not collinear.`
      };
    },
    // Ex Q8: Isosceles triangle with origin O(0, 0) as one vertex
    function (h) {
      const askRightIso = h.randInt(0, 1) === 0;
      const a = h.randInt(2, 12);
      const b = h.randInt(2, 12);

      if (askRightIso) {
        const correct = `(${a}, 0) and (0, ${a})`;
        const { options, answer } = h.makeOptions(correct, [
          `(${a}, 0) and (0, ${a + 3})`,
          `(${a}, 0) and (${a}, ${a + 2})`,
          `(${a}, ${a}) and (${a + 2}, 0)`
        ]);
        return {
          question: "Which pair of points, together with the origin O(0, 0), forms a right-angled isosceles triangle?",
          options,
          answer,
          explanation: `The segments from O(0, 0) to (${a}, 0) and (0, ${a}) lie along the perpendicular axes and both have length ${a}, forming a right-angled isosceles triangle.`
        };
      }

      const correct = `(-${a}, -${b}) and (${a}, -${b})`;
      const { options, answer } = h.makeOptions(correct, [
        `(-${a}, -${b}) and (${a + 2}, -${b})`,
        `(-${a}, ${b}) and (${a}, -${b})`,
        `(-${a}, -${b}) and (-${a + 2}, -${b})`
      ]);
      return {
        question: "Which pair of points (one in Quadrant III and one in Quadrant IV), together with the origin O(0, 0), forms an isosceles triangle?",
        options,
        answer,
        explanation: `(-${a}, -${b}) is in Quadrant III and (${a}, -${b}) is in Quadrant IV. Both are at equal distance √(${a}² + ${b}²) from O(0, 0), forming an isosceles triangle.`
      };
    },
    // Ex Q9: Check whether M is the midpoint of segment ST
    function (h) {
      const x1 = h.randInt(-10, 8);
      const y1 = h.randInt(-10, 8);
      const x2 = x1 + h.randInt(1, 6) * 2;
      const y2 = y1 + h.randInt(-6, 6) * 2;
      const trueMx = (x1 + x2) / 2;
      const trueMy = (y1 + y2) / 2;

      const isMid = h.randInt(0, 1) === 0;
      const mx = isMid ? trueMx : trueMx + h.pick([-2, -1, 1, 2]);
      const my = trueMy;

      const options = [
        "Yes, M is the midpoint of ST",
        "No, M is not the midpoint of ST",
        "M is the midpoint only of the x-coordinates",
        "Cannot be determined from coordinates"
      ];
      return {
        question: `Given S(${x1}, ${y1}), T(${x2}, ${y2}), and M(${mx}, ${my}), is M the midpoint of segment ST?`,
        options,
        answer: isMid ? 0 : 1,
        explanation: `Midpoint of ST = ((${x1} + ${x2})/2, (${y1} + ${y2})/2) = (${trueMx}, ${trueMy}). ${isMid ? "This matches M exactly." : `Since M is (${mx}, ${my}) ≠ (${trueMx}, ${trueMy}), M is not the midpoint.`}`
      };
    },
    // Find other endpoint B given midpoint M and endpoint A
    function (h) {
      const ax = h.randInt(-10, 10);
      const ay = h.randInt(-10, 10);
      const mx = h.randInt(-10, 10);
      const my = h.randInt(-10, 10);
      const bx = 2 * mx - ax;
      const by = 2 * my - ay;
      const correct = `(${bx}, ${by})`;

      const { options, answer } = h.makeOptions(correct, [
        `(${mx - ax}, ${my - ay})`,
        `(${ax + mx}, ${ay + my})`,
        `(${bx + 2}, ${by})`,
        `(${bx}, ${by - 2})`
      ]);
      return {
        question: `If M(${mx}, ${my}) is the midpoint of segment AB and A is (${ax}, ${ay}), what are the coordinates of B?`,
        options,
        answer,
        explanation: `Using x_B = 2x_M - x_A = 2(${mx}) - (${ax}) = ${bx} and y_B = 2y_M - y_A = 2(${my}) - (${ay}) = ${by}, we get B${correct}.`
      };
    },
    // Points of trisection P, Q of segment AB
    function (h) {
      const ax = h.randInt(-6, 8);
      const ay = h.randInt(-6, 8);
      const dx = h.randInt(1, 5) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const dy = h.randInt(1, 5) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const bx = ax + 3 * dx;
      const by = ay + 3 * dy;

      const askP = h.randInt(0, 1) === 0;
      const px = ax + dx;
      const py = ay + dy;
      const qx = ax + 2 * dx;
      const qy = ay + 2 * dy;
      const correct = askP ? `(${px}, ${py})` : `(${qx}, ${qy})`;
      const label = askP ? "P (closer to A)" : "Q (closer to B)";

      const { options, answer } = h.makeOptions(correct, [
        askP ? `(${qx}, ${qy})` : `(${px}, ${py})`,
        `(${Math.round((ax + bx) / 2)}, ${Math.round((ay + by) / 2)})`,
        `(${px + 1}, ${py - 1})`,
        `(${qx - 1}, ${qy + 1})`
      ]);
      return {
        question: `P and Q are the points of trisection of segment AB joining A(${ax}, ${ay}) and B(${bx}, ${by}). Find the coordinates of ${label}.`,
        options,
        answer,
        explanation: `Each third changes x by (${bx} - ${ax})/3 = ${dx} and y by (${by} - ${ay})/3 = ${dy}. So P = (${px}, ${py}) and Q = (${qx}, ${qy}).`
      };
    },
    // Circle K centered at O(0, 0): inside, on, or outside
    function (h) {
      const [rx, ry] = h.pick([
        [1, 8],
        [3, 4],
        [2, 7],
        [3, 6],
        [4, 7],
        [5, 6]
      ]);
      const rSq = rx * rx + ry * ry;
      const caseType = h.randInt(0, 2); // 0: inside, 1: on, 2: outside

      let dx;
      let dy;
      if (caseType === 1) {
        dx = ry * h.pick([-1, 1]);
        dy = rx * h.pick([-1, 1]);
      } else if (caseType === 0) {
        dx = Math.max(0, rx - 1) * h.pick([-1, 1]);
        dy = Math.max(1, ry - 2) * h.pick([-1, 1]);
      } else {
        dx = (rx + 2) * h.pick([-1, 1]);
        dy = (ry + 1) * h.pick([-1, 1]);
      }
      const dSq = dx * dx + dy * dy;
      const actual =
        dSq < rSq ? "Inside the circle" : dSq === rSq ? "On the circle" : "Outside the circle";

      const options = [
        "Inside the circle",
        "On the circle",
        "Outside the circle",
        "Cannot be determined without π"
      ];
      return {
        question: `Circle K is centered at the origin O(0, 0) and passes through A(${rx}, -${ry}). Where does the point D(${dx}, ${dy}) lie relative to circle K?`,
        options,
        answer: options.indexOf(actual),
        explanation: `Radius² = (${rx})² + (-${ry})² = ${rSq}. For D(${dx}, ${dy}), OD² = (${dx})² + (${dy})² = ${dSq}. Since ${dSq} ${dSq < rSq ? "<" : dSq === rSq ? "=" : ">"} ${rSq}, D lies ${actual.toLowerCase()}.`
      };
    },
    // Vertices of triangle ABC from midpoints D, E, F
    function (h) {
      const ax = h.randInt(-4, 6) * 2;
      const ay = h.randInt(-4, 6) * 2;
      const bx = h.randInt(-4, 6) * 2;
      const by = h.randInt(-4, 6) * 2;
      const cx = h.randInt(-4, 6) * 2;
      const cy = h.randInt(-4, 6) * 2;

      const dx = (bx + cx) / 2;
      const dy = (by + cy) / 2;
      const ex = (cx + ax) / 2;
      const ey = (cy + ay) / 2;
      const fx = (ax + bx) / 2;
      const fy = (ay + by) / 2;

      const correct = `(${ax}, ${ay})`;
      const { options, answer } = h.makeOptions(correct, [
        `(${bx}, ${by})`,
        `(${cx}, ${cy})`,
        `(${ex + fx}, ${ey + fy})`,
        `(${ax + 2}, ${ay - 2})`
      ]);
      return {
        question: `In △ABC, the midpoints of sides BC, CA, and AB are D(${dx}, ${dy}), E(${ex}, ${ey}), and F(${fx}, ${fy}) respectively. What are the coordinates of vertex A?`,
        options,
        answer,
        explanation: `Since E + F - D = ((C + A) + (A + B) - (B + C))/2 = A, we get A = (${ex} + ${fx} - ${dx}, ${ey} + ${fy} - ${dy}) = ${correct}.`
      };
    },
    // City street grid intersections (m, n)
    function (h) {
      const total = h.randInt(8, 12);
      const p = h.randInt(2, total - 1);
      let q = h.randInt(2, total - 1);
      if (q === p) q = p === 2 ? 3 : p - 1;

      const { options, answer } = h.makeOptions("Exactly 1", [
        "Exactly 2",
        `${p + q}`,
        "None"
      ]);
      return {
        question: `A city has ${total} parallel North–South streets and ${total} parallel East–West streets. If (${p}, ${q}) denotes the crossing of the ${p}th N–S street and the ${q}th E–W street, how many street intersections can be referred to as (${p}, ${q})?`,
        options,
        answer,
        explanation: `Each ordered pair (${p}, ${q}) uniquely identifies exactly 1 intersection (note that (${q}, ${p}) is a different crossing).`
      };
    },
    // Computer graphics screen (800x600) and two circular icons
    function (h) {
      const r1 = h.pick([60, 80, 100]);
      const r2 = h.pick([80, 100, 120]);
      const ax = h.randInt(120, 300);
      const ay = h.randInt(140, 300);
      const bx = ax + h.randInt(90, 260);
      const by = ay + h.randInt(-60, 120);

      const dist = Math.hypot(bx - ax, by - ay);
      const intersects = dist < r1 + r2 && dist > Math.abs(r1 - r2);

      const options = [
        "Yes, the two circles intersect each other",
        "No, the two circles do not intersect",
        "One circle is completely inside the other",
        "Cannot be determined from coordinates"
      ];
      return {
        question: `On an 800 × 600 pixel screen (origin at bottom-left), circular icon A has centre (${ax}, ${ay}) and radius ${r1} px, while icon B has centre (${bx}, ${by}) and radius ${r2} px. Do the two circles intersect each other?`,
        options,
        answer: intersects ? 0 : 1,
        explanation: `Distance AB = √[(${bx} - ${ax})² + (${by} - ${ay})²] ≈ ${dist.toFixed(1)} px, while r₁ + r₂ = ${r1 + r2} px. Since AB ${intersects ? "<" : "≥"} r₁ + r₂, they ${intersects ? "intersect" : "do not intersect"}.`
      };
    },
    // Tilted square ABCD: A(a, b), B(-b, a), C(-a, -b), D(b, -a) -> area = 2(a² + b²)
    function (h) {
      const a = h.randInt(1, 6);
      let b = h.randInt(1, 6);
      if (b === a) b = a === 6 ? 5 : a + 1;
      const area = 2 * (a * a + b * b);

      const { options, answer } = h.makeOptions(
        area,
        [a * a + b * b, 4 * (a * a + b * b), (a + b) * (a + b), area + 4],
        (v) => `${v} sq. units`
      );
      return {
        question: `Points A(${a}, ${b}), B(-${b}, ${a}), C(-${a}, -${b}), and D(${b}, -${a}) form a square ABCD in the coordinate plane. What is the area of square ABCD?`,
        options,
        answer,
        explanation: `Side AB² = (-${b} - ${a})² + (${a} - ${b})² = 2(${a}² + ${b}²) = ${area}, so the area of square ABCD is ${area} sq. units.`
      };
    }
  ]
  });
})();
