NCERTQuiz.registerChapter({
  classLevel: "Class 10",
  subjectId: "mathematics",
  chapter: "Coordinate Geometry",
  questions: [],
  templates: [
    function (h) {
      const [dx, dy, dist] = h.pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [9, 12, 15]
      ]);
      const x1 = h.randInt(-4, 5);
      const y1 = h.randInt(-4, 5);
      const x2 = x1 + dx;
      const y2 = y1 + dy;
      const { options, answer } = h.makeOptions(
        dist,
        [dx + dy, dist + 2, Math.max(1, dist - 2), Math.abs(dy - dx)],
        (v) => `${v} units`
      );
      return {
        question: `Find the distance between the points A(${x1}, ${y1}) and B(${x2}, ${y2}).`,
        options,
        answer,
        explanation: `Distance = √[(${x2} - ${x1})² + (${y2} - ${y1})²] = √(${dx}² + ${dy}²) = √${dx * dx + dy * dy} = ${dist} units.`
      };
    }
  ]
});
