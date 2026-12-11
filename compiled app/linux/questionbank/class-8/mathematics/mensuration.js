NCERTQuiz.registerChapter({
  classLevel: "Class 8",
  subjectId: "mathematics",
  chapter: "Mensuration",
  questions: [],
  templates: [
    function (h) {
      const a = h.randInt(4, 14);
      const b = a + h.randInt(2, 10);
      const height = h.randInt(2, 8) * 2;
      const area = ((a + b) * height) / 2;
      const { options, answer } = h.makeOptions(
        area,
        [(a + b) * height, a * b, area + height, Math.max(4, area - height)],
        (v) => `${v} cm²`
      );
      return {
        question: `Find the area of a trapezium whose parallel sides are ${a} cm and ${b} cm, and the distance between them is ${height} cm.`,
        options,
        answer,
        explanation: `Area of trapezium = ½ × (a + b) × h = ½ × (${a} + ${b}) × ${height} = ${area} cm².`
      };
    }
  ]
});
