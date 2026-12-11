NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 4: Exploring Algebraic Identities",
  questions: [
    {
      question: "Which identity represents the difference of two squares, a² - b²?",
      options: ["(a - b)²", "(a + b)(a - b)", "(a + b)²", "a(a - b)"],
      answer: 1,
      explanation: "By the difference of squares identity, a² - b² = (a + b)(a - b)."
    }
  ],
  templates: [
    function (h) {
      const v = h.pick(["x", "y", "t", "m"]);
      const k = h.randInt(1, 6);
      const a = h.randInt(1, 12) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const b = h.randInt(1, 12) * (h.randInt(0, 1) === 0 ? 1 : -1);

      const kv = k === 1 ? v : `${k}${v}`;
      const expr = `(${kv}${h.formatSignedTerm(a)})(${kv}${h.formatSignedTerm(b)})`;

      const sqCoeff = k * k;
      const midCoeff = k * (a + b);
      const constTerm = a * b;
      const sqTerm = sqCoeff === 1 ? `${v}²` : `${sqCoeff}${v}²`;
      const correct = `${sqTerm}${h.formatSignedTerm(midCoeff, v)}${h.formatSignedTerm(constTerm)}`;

      const { options, answer } = h.makeOptions(correct, [
        `${sqTerm}${h.formatSignedTerm(a + b, v)}${h.formatSignedTerm(constTerm)}`,
        `${sqTerm}${h.formatSignedTerm(-midCoeff, v)}${h.formatSignedTerm(constTerm)}`,
        `${sqTerm}${h.formatSignedTerm(midCoeff, v)}${h.formatSignedTerm(-constTerm)}`,
        `${k === 1 ? `2${v}²` : `${k}${v}²`}${h.formatSignedTerm(midCoeff, v)}${h.formatSignedTerm(constTerm)}`
      ]);
      return {
        question: `Expand ${expr}.`,
        options,
        answer,
        explanation: `Using (X + a)(X + b) = X² + (a + b)X + ab with X = ${kv}, a = ${a}, b = ${b}: (${kv})² + (${a + b})(${kv}) + (${constTerm}) = ${correct}.`
      };
    },
    function (h) {
      const [u, v, w] = h.pick([
        ["a", "b", "c"],
        ["x", "y", "z"],
        ["p", "q", "r"],
        ["l", "m", "n"]
      ]);
      const s2 = h.pick([1, -1]);
      const s3 = h.pick([1, -1]);
      const op2 = s2 > 0 ? "+" : "-";
      const op3 = s3 > 0 ? "+" : "-";
      const expr = `(${u} ${op2} ${v} ${op3} ${w})²`;

      const signUv = s2 > 0 ? "+" : "-";
      const signVw = s2 * s3 > 0 ? "+" : "-";
      const signWu = s3 > 0 ? "+" : "-";
      const sqPart = `${u}² + ${v}² + ${w}²`;
      const correct = `${sqPart} ${signUv} 2${u}${v} ${signVw} 2${v}${w} ${signWu} 2${w}${u}`;

      const { options, answer } = h.makeOptions(correct, [
        `${sqPart} ${signUv} ${u}${v} ${signVw} ${v}${w} ${signWu} ${w}${u}`,
        `${sqPart}`,
        `${sqPart} + 2${u}${v} + 2${v}${w} + 2${w}${u}`,
        `${sqPart} - 2${u}${v} - 2${v}${w} - 2${w}${u}`
      ]);
      return {
        question: `What is the expansion of ${expr}?`,
        options,
        answer,
        explanation: `Using (A + B + C)² = A² + B² + C² + 2AB + 2BC + 2CA with A = ${u}, B = ${s2 > 0 ? v : `-${v}`}, C = ${s3 > 0 ? w : `-${w}`} gives ${correct}.`
      };
    },
    function (h) {
      const base = h.pick([20, 30, 40, 50, 60, 70, 80, 90, 100]);
      const d = h.randInt(1, 6);
      const a = base + d;
      const b = base - d;
      const product = a * b;

      const { options, answer } = h.makeOptions(product, [
        base * base + d * d,
        product + 10,
        product - 10,
        base * base - d
      ]);
      return {
        question: `Use the identity (x + y)(x - y) = x² - y² to evaluate ${a} × ${b}.`,
        options,
        answer,
        explanation: `${a} × ${b} = (${base} + ${d})(${base} - ${d}) = ${base}² - ${d}² = ${base * base} - ${d * d} = ${product}.`
      };
    },
    function (h) {
      const base = h.pick([20, 30, 40, 50, 60, 70, 80, 90, 100]);
      const d = h.randInt(1, 5);
      const isPlus = h.randInt(0, 1) === 0;
      const num = isPlus ? base + d : base - d;
      const sq = num * num;

      const { options, answer } = h.makeOptions(sq, [
        base * base + d * d,
        isPlus ? sq - 2 * base * d : sq + 2 * base * d,
        sq + 20,
        sq - 20
      ]);
      return {
        question: `Evaluate ${num}² using an algebraic identity.`,
        options,
        answer,
        explanation: `${num}² = (${base} ${isPlus ? "+" : "-"} ${d})² = ${base * base} ${isPlus ? "+" : "-"} ${2 * base * d} + ${d * d} = ${sq}.`
      };
    },
    function (h) {
      const a = h.randInt(2, 12);
      const b = h.randInt(2, 12);
      const sum = a + b;
      const prod = a * b;
      const correct = `x² + ${sum}x + ${prod}`;

      const { options, answer } = h.makeOptions(correct, [
        `x² + ${prod}x + ${sum}`,
        `x² - ${sum}x + ${prod}`,
        `x² + ${sum}x - ${prod}`,
        `x² + ${sum + 1}x + ${prod}`
      ]);
      return {
        question: `Expand (x + ${a})(x + ${b}) using the identity (x + a)(x + b) = x² + (a + b)x + ab.`,
        options,
        answer,
        explanation: `Here a + b = ${a} + ${b} = ${sum} and ab = ${a} × ${b} = ${prod}, giving ${correct}.`
      };
    }
  ]
});
