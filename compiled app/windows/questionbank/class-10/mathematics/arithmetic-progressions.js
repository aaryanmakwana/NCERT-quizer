NCERTQuiz.registerChapter({
  classLevel: "Class 10",
  subjectId: "mathematics",
  chapter: "Arithmetic Progressions",
  questions: [],
  templates: [
    function (h) {
      const a = h.randInt(2, 15);
      const d = h.randInt(2, 9);
      const n = h.randInt(6, 15);
      const nth = a + (n - 1) * d;
      const { options, answer } = h.makeOptions(nth, [a + n * d, nth - d, nth + 2 * d, a + (n - 2) * d]);
      return {
        question: `Find the ${n}th term of the Arithmetic Progression (AP): ${a}, ${a + d}, ${a + 2 * d}, ...`,
        options,
        answer,
        explanation: `Here a = ${a}, d = ${d}, and n = ${n}. Using aₙ = a + (n - 1)d = ${a} + (${n - 1})(${d}) = ${nth}.`
      };
    }
  ]
});
