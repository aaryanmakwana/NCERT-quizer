NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 3: The World of Numbers",
  questions: [
    {
      question: "The decimal expansion of a rational number is always either terminating or:",
      options: [
        "Non-terminating and recurring",
        "Non-terminating and non-recurring",
        "Always an integer",
        "Always negative"
      ],
      answer: 0,
      explanation: "Every rational number p/q has a decimal expansion that either terminates or repeats periodically."
    },
    {
      question: "Between any two distinct rational numbers, how many rational numbers exist?",
      options: ["None", "Exactly one", "Finitely many", "Infinitely many"],
      answer: 3,
      explanation: "Rational numbers are dense on the number line: infinitely many rational numbers lie between any two distinct rational numbers."
    }
  ],
  templates: [
    function (h) {
      const randomNonSquare = () => {
        let n = h.randInt(2, 98);
        while (Number.isInteger(Math.sqrt(n))) {
          n = h.randInt(2, 98);
        }
        return n;
      };

      const askIrrational = h.randInt(0, 1) === 0;
      const sqRoot = h.randInt(2, 15);
      const fracDen = h.randInt(3, 11);
      let fracNum = h.randInt(2, 25);
      if (fracNum % fracDen === 0) fracNum += 1;
      const dec = (h.randInt(1, 89) / 10).toFixed(1);

      if (askIrrational) {
        const irr = randomNonSquare();
        const correct = `√${irr}`;
        const { options, answer } = h.makeOptions(correct, [
          `√${sqRoot * sqRoot}`,
          dec,
          `${fracNum}/${fracDen}`
        ]);
        return {
          question: "Which of the following numbers is irrational?",
          options,
          answer,
          explanation: `${correct} is irrational because ${irr} is not a perfect square, whereas √${sqRoot * sqRoot} = ${sqRoot}, ${dec}, and ${fracNum}/${fracDen} are all rational.`
        };
      }

      const rationalChoice = h.pick([`√${sqRoot * sqRoot}`, dec, `${fracNum}/${fracDen}`]);
      const irrs = new Set();
      while (irrs.size < 3) irrs.add(`√${randomNonSquare()}`);
      const { options, answer } = h.makeOptions(rationalChoice, [...irrs]);
      return {
        question: "Which of the following numbers is rational?",
        options,
        answer,
        explanation: `${rationalChoice} can be written as a ratio of two integers p/q (q ≠ 0), while the other options are square roots of non-square numbers (irrational).`
      };
    },
    function (h) {
      const base = h.randInt(2, 9);
      const m = h.randInt(2, 5);
      const n = h.randInt(1, 4);
      const askMultiply = h.randInt(0, 1) === 0;
      const exp = askMultiply ? m + n : m * n;
      const opText = askMultiply ? `${base}^${m} × ${base}^${n}` : `(${base}^${m})^${n}`;
      const correct = `${base}^${exp}`;

      const { options, answer } = h.makeOptions(correct, [
        `${base}^${askMultiply ? m * n : m + n}`,
        `${base}^${Math.abs(m - n) || exp + 1}`,
        `${base * 2}^${exp}`,
        `${base}^${exp + 2}`
      ]);
      return {
        question: `Simplify using laws of exponents: ${opText}`,
        options,
        answer,
        explanation: askMultiply
          ? `When multiplying powers with the same base, add exponents: ${m} + ${n} = ${exp}, giving ${correct}.`
          : `For a power of a power, multiply exponents: ${m} × ${n} = ${exp}, giving ${correct}.`
      };
    },
    function (h) {
      const n = h.randInt(3, 18);
      const target = n * n + h.randInt(1, 2 * n);
      const correct = `${n} and ${n + 1}`;

      const { options, answer } = h.makeOptions(correct, [
        `${n - 1} and ${n}`,
        `${n + 1} and ${n + 2}`,
        `${n - 2} and ${n - 1}`,
        `${n + 2} and ${n + 3}`
      ]);
      return {
        question: `Between which two consecutive whole numbers does √${target} lie?`,
        options,
        answer,
        explanation: `Since ${n}² = ${n * n} < ${target} < ${(n + 1) * (n + 1)} = ${n + 1}², √${target} lies between ${correct}.`
      };
    },
    function (h) {
      const d = h.randInt(1, 8);
      const g = h.gcd(d, 9);
      const num = d / g;
      const den = 9 / g;
      const correct = `${num}/${den}`;

      const { options, answer } = h.makeOptions(correct, [
        `${d}/10`,
        `${d}/99`,
        `${num}/${den + 1}`,
        `${num + 1}/${den}`
      ]);
      return {
        question: `Express the repeating decimal 0.${d}${d}${d}... in simplest p/q form.`,
        options,
        answer,
        explanation: `Let x = 0.${d}${d}${d}... Then 10x - x = ${d}, so 9x = ${d}, giving x = ${d}/9 = ${correct}.`
      };
    }
  ]
});
