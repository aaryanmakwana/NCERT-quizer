NCERTQuiz.registerChapter({
  classLevel: "Class 7",
  subjectId: "mathematics",
  chapter: "Comparing Quantities",
  questions: [],
  templates: [
    function (h) {
      const principal = h.randInt(2, 15) * 500;
      const rate = h.randInt(4, 12);
      const time = h.randInt(2, 5);
      const si = (principal * rate * time) / 100;
      const { options, answer } = h.makeOptions(
        si,
        [si + 100, Math.max(50, si - 100), si * 2, (principal * rate) / 100],
        (v) => `₹${v}`
      );
      return {
        question: `Find the Simple Interest on ₹${principal} at ${rate}% per annum for ${time} years.`,
        options,
        answer,
        explanation: `SI = (P × R × T) / 100 = (${principal} × ${rate} × ${time}) / 100 = ₹${si}.`
      };
    }
  ]
});
