NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 13: Two Variables, One Line",
  questions: [
    {
      question: "What does the graph of the equation y = k (where k is a non-zero constant) represent?",
      options: [
        "A line parallel to the x-axis",
        "A line parallel to the y-axis",
        "A circle",
        "A line passing through the origin"
      ],
      answer: 0,
      explanation: "Since y stays constant at k for all values of x, the graph is a horizontal line parallel to the x-axis."
    },
    {
      question: "A linear equation of the form y = mx (where m ≠ 0) always passes through which point?",
      options: ["(1, 0)", "(0, 1)", "(0, 0)", "(m, 0)"],
      answer: 2,
      explanation: "Substituting x = 0 gives y = m(0) = 0, so the line always passes through the origin (0, 0)."
    }
  ],
  templates: [
    function (h) {
      const a = h.randInt(1, 12);
      const b = h.randInt(1, 12) * (h.randInt(0, 1) === 0 ? 1 : -1);
      const c = h.randInt(-30, 30) || 10;
      const eq = `${a === 1 ? "" : a}x${h.formatSignedTerm(b, "y")} = ${c}`;

      const { options, answer } = h.makeOptions("Infinitely many solutions", [
        "No solution",
        "Exactly one solution",
        "Exactly two solutions"
      ]);
      return {
        question: `How many solutions does the linear equation in two variables ${eq} have?`,
        options,
        answer,
        explanation: `For every real value of x, there is a corresponding real value of y satisfying ${eq}, so it has infinitely many solutions lying on a straight line.`
      };
    },
    function (h) {
      const a = h.randInt(1, 6);
      const b = h.randInt(1, 6);
      const x0 = h.randInt(-6, 8);
      const y0 = h.randInt(-6, 8);
      const c = a * x0 + b * y0;
      const eq = `${a === 1 ? "" : a}x + ${b === 1 ? "" : b}y = ${c}`;

      const { options, answer } = h.makeOptions(y0, [
        y0 + 1,
        y0 - 1,
        y0 + 2,
        x0
      ]);
      return {
        question: `For the linear equation ${eq}, if x = ${x0}, what is the value of y?`,
        options,
        answer,
        explanation: `Substitute x = ${x0}: ${a}(${x0}) + ${b}y = ${c} ⇒ ${b}y = ${c - a * x0} ⇒ y = ${y0}.`
      };
    },
    function (h) {
      const a = h.randInt(2, 7);
      const b = h.randInt(2, 7);
      const xInt = h.randInt(2, 10);
      const yInt = h.randInt(2, 10);
      const c = a * b * h.randInt(1, 3);
      // Use clean exact intercept
      const askX = h.randInt(0, 1) === 0;
      const eqC = askX ? a * xInt : b * yInt;
      const correct = askX ? `(${xInt}, 0)` : `(0, ${yInt})`;
      const axisName = askX ? "x-axis" : "y-axis";

      const { options, answer } = h.makeOptions(correct, [
        askX ? `(0, ${xInt})` : `(${yInt}, 0)`,
        askX ? `(${xInt + 1}, 0)` : `(0, ${yInt + 1})`,
        askX ? `(${-xInt}, 0)` : `(0, ${-yInt})`,
        `(0, 0)`
      ]);
      return {
        question: `At which point does the line ${a}x + ${b}y = ${eqC} intersect the ${axisName}?`,
        options,
        answer,
        explanation: askX
          ? `On the x-axis, y = 0 ⇒ ${a}x = ${eqC} ⇒ x = ${xInt}, giving ${correct}.`
          : `On the y-axis, x = 0 ⇒ ${b}y = ${eqC} ⇒ y = ${yInt}, giving ${correct}.`
      };
    },
    function (h) {
      const a = h.randInt(2, 6);
      const b = h.randInt(1, 5);
      const x = h.randInt(1, 8);
      const y = h.randInt(1, 8);
      const k = a * x + b * y;

      const { options, answer } = h.makeOptions(k, [
        k + a,
        Math.max(1, k - b),
        a * y + b * x,
        k + 3
      ]);
      return {
        question: `If (${x}, ${y}) is a solution of the equation ${a}x + ${b === 1 ? "" : b}y = k, find the value of k.`,
        options,
        answer,
        explanation: `Substitute x = ${x} and y = ${y}: k = ${a}(${x}) + ${b}(${y}) = ${a * x} + ${b * y} = ${k}.`
      };
    }
  ]
});
