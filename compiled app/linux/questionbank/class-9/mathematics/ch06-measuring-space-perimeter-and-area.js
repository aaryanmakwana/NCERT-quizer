NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 6: Measuring Space: Perimeter and Area",
  questions: [
    {
      question: "In Heron's formula for the area of a triangle, √[s(s - a)(s - b)(s - c)], what does 's' stand for?",
      options: ["Shortest side", "Semi-perimeter", "Sum of angles", "Slant height"],
      answer: 1,
      explanation: "s is the semi-perimeter of the triangle, calculated as (a + b + c) / 2."
    },
    {
      question: "If two shapes have the same perimeter, must they also have the same area?",
      options: [
        "Yes, always",
        "No, shapes with the same perimeter can have different areas",
        "Only if they are triangles",
        "Only if their sides are integers"
      ],
      answer: 1,
      explanation: "For example, a 4 × 4 square (perimeter 16, area 16) and a 6 × 2 rectangle (perimeter 16, area 12) have the same perimeter but different areas."
    }
  ],
  templates: [
    function (h) {
      const k = h.randInt(2, 6);
      const scaleText =
        k === 2 ? "doubled" : k === 3 ? "tripled" : `multiplied by ${k}`;
      const shape = h.pick([
        { name: "square", dim: "each side", perim: "perimeter" },
        { name: "circle", dim: "its radius", perim: "circumference" },
        { name: "equilateral triangle", dim: "each side", perim: "perimeter" }
      ]);
      const askArea = h.randInt(0, 1) === 0;
      const factor = askArea ? k * k : k;
      const measure = askArea ? "area" : shape.perim;

      const { options, answer } = h.makeOptions(
        factor,
        [askArea ? k : k * k, k * 2, k + 1, k * k * k],
        (v) => `It becomes ${v} times`
      );
      return {
        question: `What happens to the ${measure} of a ${shape.name} when ${shape.dim} is ${scaleText}?`,
        options,
        answer,
        explanation: askArea
          ? `Scaling linear dimensions by ${k} scales the area by ${k}² = ${k * k} times.`
          : `Scaling linear dimensions by ${k} scales the ${shape.perim} by the same factor, ${k} times.`
      };
    },
    function (h) {
      const [a0, b0, c0] = h.pick([
        [3, 4, 5],
        [5, 12, 13],
        [6, 8, 10],
        [8, 15, 17],
        [7, 24, 25]
      ]);
      const k = h.randInt(1, 4);
      const a = a0 * k;
      const b = b0 * k;
      const c = c0 * k;
      const s = (a + b + c) / 2;
      const area = Math.round(Math.sqrt(s * (s - a) * (s - b) * (s - c)));

      const { options, answer } = h.makeOptions(
        area,
        [a + b + c, area * 2, Math.max(2, area - k * 2), area + s],
        (v) => `${v} cm²`
      );
      return {
        question: `Find the area of a triangle with sides ${a} cm, ${b} cm, and ${c} cm using Heron's formula.`,
        options,
        answer,
        explanation: `s = (${a} + ${b} + ${c}) / 2 = ${s} cm. Area = √[${s}(${s - a})(${s - b})(${s - c})] = ${area} cm².`
      };
    },
    function (h) {
      const k = h.randInt(1, 6);
      const r = 7 * k;
      const askArea = h.randInt(0, 1) === 0;
      if (askArea) {
        const area = 22 * k * r; // (22/7) * r^2
        const { options, answer } = h.makeOptions(
          area,
          [44 * k, area + 22, Math.max(22, area - 22), Math.round(area / 2)],
          (v) => `${v} cm²`
        );
        return {
          question: `Find the area of a circle of radius ${r} cm. (Use π = 22/7)`,
          options,
          answer,
          explanation: `Area = πr² = (22/7) × ${r} × ${r} = ${area} cm².`
        };
      }
      const circ = 44 * k;
      const { options, answer } = h.makeOptions(
        circ,
        [22 * k, circ + 14, Math.max(14, circ - 14), 22 * k * r],
        (v) => `${v} cm`
      );
      return {
        question: `Find the circumference of a circle of radius ${r} cm. (Use π = 22/7)`,
        options,
        answer,
        explanation: `Circumference = 2πr = 2 × (22/7) × ${r} = ${circ} cm.`
      };
    },
    function (h) {
      const base = h.randInt(6, 28);
      const height = h.randInt(4, 20);
      const area = base * height;
      const { options, answer } = h.makeOptions(
        area,
        [Math.round(area / 2), 2 * (base + height), area + base, Math.max(4, area - height)],
        (v) => `${v} cm²`
      );
      return {
        question: `Find the area of a parallelogram with base ${base} cm and corresponding altitude ${height} cm.`,
        options,
        answer,
        explanation: `Area of a parallelogram = base × altitude = ${base} × ${height} = ${area} cm².`
      };
    }
  ]
});
