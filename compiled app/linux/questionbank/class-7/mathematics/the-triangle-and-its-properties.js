NCERTQuiz.registerChapter({
  classLevel: "Class 7",
  subjectId: "mathematics",
  chapter: "The Triangle and its Properties",
  questions: [
    {
      "question": "What is the sum of the three interior angles of any triangle?",
      "options": [
        "90°",
        "180°",
        "270°",
        "360°"
      ],
      "answer": 1,
      "explanation": "By the angle sum property of a triangle, the sum of all three interior angles is always 180°."
    }
  ],
  templates: [
    function (h) {
      const angleA = h.randInt(25, 85);
      const angleB = h.randInt(25, 145 - angleA);
      const angleC = 180 - angleA - angleB;
      const { options, answer } = h.makeOptions(
        angleC,
        [angleC + 10, Math.max(5, angleC - 10), 90 - Math.min(80, angleA), angleA + angleB],
        (v) => `${v}°`
      );
      return {
        question: `Two interior angles of a triangle measure ${angleA}° and ${angleB}°. What is the measure of the third angle?`,
        options,
        answer,
        explanation: `The sum of angles in a triangle is 180°. Third angle = 180° - (${angleA}° + ${angleB}°) = ${angleC}°.`
      };
    }
  ]
});
