NCERTQuiz.registerChapter({
  classLevel: "Class 10",
  subjectId: "mathematics",
  chapter: "Quadratic Equations",
  questions: [
    {
      "question": "If the discriminant (b² - 4ac) of a quadratic equation ax² + bx + c = 0 is zero, its roots are:",
      "options": [
        "Two distinct real roots",
        "Two equal real roots",
        "No real roots",
        "Always positive integers"
      ],
      "answer": 1,
      "explanation": "When b² - 4ac = 0, both roots are real and equal to -b / (2a)."
    }
  ],
  templates: [
    function (h) {
      const a = h.randInt(1, 4);
      const b = h.randInt(-9, 9) || 5;
      const c = h.randInt(-6, 6) || 2;
      const disc = b * b - 4 * a * c;
      const aTerm = a === 1 ? "x²" : `${a}x²`;
      const eq = `${aTerm}${h.formatSignedTerm(b, "x")}${h.formatSignedTerm(c)} = 0`;
      const { options, answer } = h.makeOptions(disc, [b * b + 4 * a * c, b * b - 2 * a * c, disc + 4, disc - 4]);
      return {
        question: `Find the discriminant (D = b² - 4ac) of the quadratic equation ${eq}.`,
        options,
        answer,
        explanation: `With a = ${a}, b = ${b}, c = ${c}: D = (${b})² - 4(${a})(${c}) = ${b * b} - (${4 * a * c}) = ${disc}.`
      };
    }
  ]
});
