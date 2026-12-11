NCERTQuiz.registerChapter({
  classLevel: "Class 6",
  subjectId: "mathematics",
  chapter: "Mensuration",
  questions: [
    {
      "question": "What is the perimeter of a square whose side length is 9 cm?",
      "options": [
        "18 cm",
        "27 cm",
        "36 cm",
        "81 cm"
      ],
      "answer": 2,
      "explanation": "Perimeter of a square = 4 × side = 4 × 9 cm = 36 cm."
    }
  ],
  templates: [
    function (h) {
      const length = h.randInt(4, 18);
      const breadth = h.randInt(3, 15);
      const askArea = h.randInt(0, 1) === 0;

      if (askArea) {
        const area = length * breadth;
        const { options, answer } = h.makeOptions(
          area,
          [2 * (length + breadth), area + length, Math.max(1, area - breadth), length + breadth],
          (v) => `${v} cm²`
        );
        return {
          question: `Find the area of a rectangle with length ${length} cm and breadth ${breadth} cm.`,
          options,
          answer,
          explanation: `Area of a rectangle = length × breadth = ${length} × ${breadth} = ${area} cm².`
        };
      }

      const perimeter = 2 * (length + breadth);
      const { options, answer } = h.makeOptions(
        perimeter,
        [length * breadth, length + breadth, perimeter + 4, Math.max(2, perimeter - 2)],
        (v) => `${v} cm`
      );
      return {
        question: `What is the perimeter of a rectangle with length ${length} cm and breadth ${breadth} cm?`,
        options,
        answer,
        explanation: `Perimeter of a rectangle = 2 × (length + breadth) = 2 × (${length} + ${breadth}) = ${perimeter} cm.`
      };
    }
  ]
});
