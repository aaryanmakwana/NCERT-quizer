NCERTQuiz.registerChapter({
  classLevel: "Class 7",
  subjectId: "mathematics",
  chapter: "Simple Equations",
  questions: [],
  templates: [
    function (h) {
      const a = h.randInt(2, 9);
      const x = h.randInt(2, 12);
      const b = h.randInt(1, 20);
      const isPlus = h.randInt(0, 1) === 0;
      const c = isPlus ? a * x + b : a * x - b;
      const sign = isPlus ? "+" : "-";
      const { options, answer } = h.makeOptions(x, [x + 1, Math.max(1, x - 1), x + 2, a + x]);
      return {
        question: `Solve for x: ${a}x ${sign} ${b} = ${c}`,
        options,
        answer,
        explanation: `${a}x = ${c} ${isPlus ? "-" : "+"} ${b} = ${a * x}, so x = ${a * x} ÷ ${a} = ${x}.`
      };
    }
  ]
});
