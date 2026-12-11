NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "science",
  chapter: "Force and Laws of Motion",
  questions: [
    {
      "question": "According to Newton's Second Law of Motion, force is equal to the rate of change of:",
      "options": [
        "Velocity",
        "Momentum",
        "Displacement",
        "Acceleration"
      ],
      "answer": 1,
      "explanation": "Newton's Second Law states that the rate of change of momentum of an object is proportional to the applied unbalanced force (F = ma)."
    }
  ],
  templates: [
    function (h) {
      const mass = h.randInt(2, 15);
      const acc = h.randInt(2, 10);
      const force = mass * acc;
      const { options, answer } = h.makeOptions(
        force,
        [mass + acc, force + mass, Math.max(2, force - acc), force * 2],
        (v) => `${v} N`
      );
      return {
        question: `What force is needed to accelerate an object of mass ${mass} kg at ${acc} m/s²?`,
        options,
        answer,
        explanation: `By Newton's Second Law, F = m × a = ${mass} kg × ${acc} m/s² = ${force} N.`
      };
    }
  ]
});
