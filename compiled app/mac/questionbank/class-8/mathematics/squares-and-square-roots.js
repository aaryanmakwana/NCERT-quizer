NCERTQuiz.registerChapter({
  classLevel: "Class 8",
  subjectId: "mathematics",
  chapter: "Squares and Square Roots",
  questions: [],
  templates: [
    function (h) {
      const n = h.randInt(11, 29);
      const sq = n * n;
      const { options, answer } = h.makeOptions(n, [n + 1, n - 1, n + 2, n - 2]);
      return {
        question: `What is the square root of ${sq}?`,
        options,
        answer,
        explanation: `Since ${n} × ${n} = ${sq}, √${sq} = ${n}.`
      };
    }
  ]
});
