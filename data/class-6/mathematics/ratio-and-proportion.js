NCERTQuiz.registerChapter({
  classLevel: "Class 6",
  subjectId: "mathematics",
  chapter: "Ratio and Proportion",
  questions: [],
  templates: [
    function (h) {
      const [p, q] = h.pick([
        [2, 3],
        [3, 4],
        [3, 5],
        [4, 5],
        [2, 5],
        [5, 7],
        [4, 7]
      ]);
      const k = h.randInt(2, 9);
      const a = p * k;
      const b = q * k;
      const correct = `${p} : ${q}`;
      const { options, answer } = h.makeOptions(correct, [
        `${q} : ${p}`,
        `${p + 1} : ${q}`,
        `${p} : ${q + 1}`,
        `${p * 2} : ${q}`
      ]);
      return {
        question: `Express the ratio ${a} : ${b} in its simplest form.`,
        options,
        answer,
        explanation: `Divide both terms by their HCF (${k}): ${a} ÷ ${k} = ${p} and ${b} ÷ ${k} = ${q}, giving ${correct}.`
      };
    }
  ]
});
