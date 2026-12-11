NCERTQuiz.registerChapter({
  classLevel: "Class 8",
  subjectId: "science",
  chapter: "Force and Pressure",
  questions: [
    {
      "question": "What is the SI unit of force?",
      "options": [
        "Pascal",
        "Joule",
        "Newton",
        "Watt"
      ],
      "answer": 2,
      "explanation": "Force is measured in newtons (N). Pascal is the unit of pressure, Joule is for work/energy, and Watt is for power."
    }
  ],
  templates: [
    function (h) {
      const area = h.randInt(2, 10);
      const pressure = h.randInt(5, 25) * 10;
      const force = pressure * area;
      const { options, answer } = h.makeOptions(
        pressure,
        [force * area, pressure + 20, Math.max(10, pressure - 20), force + area],
        (v) => `${v} Pa`
      );
      return {
        question: `A force of ${force} N acts uniformly over an area of ${area} m². Calculate the pressure exerted.`,
        options,
        answer,
        explanation: `Pressure = Force ÷ Area = ${force} N ÷ ${area} m² = ${pressure} Pa.`
      };
    }
  ]
});
