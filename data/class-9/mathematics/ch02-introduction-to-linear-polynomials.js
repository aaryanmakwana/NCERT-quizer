NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 2: Introduction to Linear Polynomials",
  questions: [
    {
      question: "How many zeroes does a non-constant linear polynomial ax + b (a ≠ 0) have?",
      options: ["None", "Exactly one", "Two", "Infinitely many"],
      answer: 1,
      explanation: "Setting ax + b = 0 gives a unique zero x = -b/a."
    },
    {
      question: "Which of the following expressions is a linear polynomial?",
      options: ["x² + 4", "3x - 7", "1/x + 2", "x³ - x"],
      answer: 1,
      explanation: "3x - 7 is a polynomial of degree 1. 1/x + 2 is not a polynomial, while x² + 4 and x³ - x have degrees 2 and 3."
    }
  ],
  templates: [
    function (h) {
      const v = h.pick(["x", "y", "t", "m"]);
      const deg = h.randInt(0, 3);
      const a = h.randInt(2, 15) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const b = h.randInt(-15, 15) || 4;
      const c = h.randInt(-12, 12) || -3;

      let expr;
      let kind;
      if (deg === 0) {
        expr = `${Math.abs(a)}`;
        kind = "a non-zero constant polynomial, whose degree is 0";
      } else if (deg === 1) {
        expr = `${a}${v}${h.formatSignedTerm(b)}`;
        kind = `a linear polynomial with highest power ${v}¹, so its degree is 1`;
      } else if (deg === 2) {
        expr = `${a}${v}²${h.formatSignedTerm(b, v)}${h.formatSignedTerm(c)}`;
        kind = `a quadratic polynomial with highest power ${v}², so its degree is 2`;
      } else {
        expr = `${a}${v}³${h.formatSignedTerm(b, `${v}²`)}${h.formatSignedTerm(c)}`;
        kind = `a cubic polynomial with highest power ${v}³, so its degree is 3`;
      }

      const { options, answer } = h.makeOptions(deg, [0, 1, 2, 3]);
      return {
        question: `What is the degree of the polynomial ${expr}?`,
        options,
        answer,
        explanation: `${expr} is ${kind}.`
      };
    },
    function (h) {
      const a = h.randInt(2, 12) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const b = h.randInt(-20, 20) || 5;
      const x = h.randInt(-10, 10) || 3;
      const val = a * x + b;
      const expr = `${a}x${h.formatSignedTerm(b)}`;

      const { options, answer } = h.makeOptions(val, [
        val + a,
        val - a,
        a * x - b,
        -val
      ]);
      return {
        question: `If p(x) = ${expr}, find the value of p(${x}).`,
        options,
        answer,
        explanation: `p(${x}) = (${a})(${x}) + (${b}) = ${a * x} + (${b}) = ${val}.`
      };
    },
    function (h) {
      const a = h.randInt(2, 12);
      const root = h.randInt(-12, 12) || 4;
      const b = -a * root;
      const expr = `${a}x${h.formatSignedTerm(b)}`;

      const { options, answer } = h.makeOptions(root, [
        -root,
        root + 1,
        root - 1,
        b
      ]);
      return {
        question: `Find the zero of the linear polynomial p(x) = ${expr}.`,
        options,
        answer,
        explanation: `Set ${expr} = 0 ⇒ ${a}x = ${-b} ⇒ x = ${root}.`
      };
    },
    function (h) {
      const a1 = h.randInt(2, 9);
      const b1 = h.randInt(-12, 12) || 3;
      const a2 = h.randInt(1, 8);
      const b2 = h.randInt(-12, 12) || -4;
      const sumA = a1 + a2;
      const sumB = b1 + b2;
      const p1 = `${a1}x${h.formatSignedTerm(b1)}`;
      const p2 = `${a2 === 1 ? "x" : `${a2}x`}${h.formatSignedTerm(b2)}`;
      const correct = `${sumA}x${h.formatSignedTerm(sumB)}`;

      const { options, answer } = h.makeOptions(correct, [
        `${sumA}x${h.formatSignedTerm(b1 - b2)}`,
        `${Math.abs(a1 - a2) || sumA + 1}x${h.formatSignedTerm(sumB)}`,
        `${sumA + 1}x${h.formatSignedTerm(sumB)}`,
        `${sumA}x${h.formatSignedTerm(sumB + 2)}`
      ]);
      return {
        question: `Add the linear polynomials (${p1}) and (${p2}).`,
        options,
        answer,
        explanation: `Combine like terms: (${a1} + ${a2})x + (${b1} + ${b2}) = ${correct}.`
      };
    }
  ]
});
