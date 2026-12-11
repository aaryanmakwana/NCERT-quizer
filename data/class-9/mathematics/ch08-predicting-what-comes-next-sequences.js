NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 8: Predicting What Comes Next: Exploring Sequences and Progressions",
  questions: [
    {
      question: "In an Arithmetic Progression (AP), what remains constant between any two consecutive terms?",
      options: ["Their ratio", "Their difference", "Their product", "Their sum"],
      answer: 1,
      explanation: "An AP is defined by a constant common difference d = aₙ₊₁ - aₙ between consecutive terms."
    },
    {
      question: "What is the formula for the nth term of an Arithmetic Progression with first term 'a' and common difference 'd'?",
      options: ["a + nd", "a + (n - 1)d", "a × dⁿ", "n(a + d)"],
      answer: 1,
      explanation: "Starting from a, we add d a total of (n - 1) times to reach the nth term: aₙ = a + (n - 1)d."
    }
  ],
  templates: [
    function (h) {
      const g = h.randInt(1, 6);
      const r = h.pick([2, 3, 4]);
      const gp = `${g}, ${g * r}, ${g * r * r}, ${g * r * r * r}, ...`;

      const a = h.randInt(1, 15);
      const d = h.randInt(2, 9);
      const ap = `${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, ...`;

      const k = h.randInt(1, 6);
      const squares = `${k * k}, ${(k + 1) ** 2}, ${(k + 2) ** 2}, ${(k + 3) ** 2}, ...`;

      const f1 = h.randInt(1, 4);
      const f2 = h.randInt(2, 5);
      const fib = `${f1}, ${f2}, ${f1 + f2}, ${f1 + 2 * f2}, ...`;

      const askGp = h.randInt(0, 1) === 0;
      if (askGp) {
        const { options, answer } = h.makeOptions(gp, [ap, squares, fib]);
        return {
          question: "Which of the following is a Geometric Progression (GP)?",
          options,
          answer,
          explanation: `In ${gp}, each term is multiplied by a constant common ratio of ${r}.`
        };
      }

      const { options, answer } = h.makeOptions(ap, [gp, squares, fib]);
      return {
        question: "Which of the following is an Arithmetic Progression (AP)?",
        options,
        answer,
        explanation: `In ${ap}, consecutive terms have a constant common difference of ${d}.`
      };
    },
    function (h) {
      const a = h.randInt(1, 20);
      const d = h.randInt(2, 11) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const n = h.randInt(6, 18);
      const nth = a + (n - 1) * d;

      const { options, answer } = h.makeOptions(nth, [
        a + n * d,
        nth - d,
        nth + 2 * d,
        a + (n - 2) * d
      ]);
      return {
        question: `Find the ${n}th term of the Arithmetic Progression: ${a}, ${a + d}, ${a + 2 * d}, ...`,
        options,
        answer,
        explanation: `Here a = ${a}, d = ${d}. Using aₙ = a + (n - 1)d = ${a} + (${n - 1})(${d}) = ${nth}.`
      };
    },
    function (h) {
      const a = h.randInt(2, 12);
      const d = h.randInt(2, 8);
      const n = h.randInt(4, 10);
      const sum = (n * (2 * a + (n - 1) * d)) / 2;

      const { options, answer } = h.makeOptions(sum, [
        sum + d,
        Math.max(1, sum - d),
        n * (a + d),
        sum + a
      ]);
      return {
        question: `Find the sum of the first ${n} terms of the AP: ${a}, ${a + d}, ${a + 2 * d}, ...`,
        options,
        answer,
        explanation: `Sₙ = (n/2)[2a + (n - 1)d] = (${n}/2)[${2 * a} + (${n - 1})(${d})] = ${sum}.`
      };
    },
    function (h) {
      const a = h.randInt(1, 5);
      const r = h.pick([2, 3]);
      const t1 = a;
      const t2 = a * r;
      const t3 = a * r * r;
      const t4 = a * r * r * r;
      const t5 = t4 * r;

      const { options, answer } = h.makeOptions(t5, [
        t4 + (t4 - t3),
        t5 + a,
        Math.max(2, t5 - r),
        t4 * (r + 1)
      ]);
      return {
        question: `Predict the next term in the geometric sequence: ${t1}, ${t2}, ${t3}, ${t4}, ___`,
        options,
        answer,
        explanation: `Each term is multiplied by ${r}. So the next term is ${t4} × ${r} = ${t5}.`
      };
    }
  ]
});
