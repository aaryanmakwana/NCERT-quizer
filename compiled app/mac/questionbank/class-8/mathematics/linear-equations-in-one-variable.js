NCERTQuiz.registerChapter({
  classLevel: "Class 8",
  subjectId: "mathematics",
  chapter: "Linear Equations in One Variable",
  questions: [],
  templates: [
    function (h) {
      const x = h.randInt(2, 10);
      const c = h.randInt(1, 5);
      const diff = h.randInt(2, 6);
      const a = c + diff;
      const b = h.randInt(1, 15);
      const d = a * x + b - c * x;
      const { options, answer } = h.makeOptions(x, [x + 1, Math.max(1, x - 1), x + 2, diff]);
      return {
        question: `Solve for x: ${a}x + ${b} = ${c === 1 ? "" : c}x + ${d}`,
        options,
        answer,
        explanation: `Subtract ${c === 1 ? "" : c}x and ${b} from both sides: ${diff}x = ${d - b}, so x = ${x}.`
      };
    }
  ]
});
