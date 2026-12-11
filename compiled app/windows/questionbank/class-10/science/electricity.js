NCERTQuiz.registerChapter({
  classLevel: "Class 10",
  subjectId: "science",
  chapter: "Electricity",
  questions: [
    {
      "question": "According to Ohm's Law, at constant temperature, the electric current flowing through a metallic wire is directly proportional to:",
      "options": [
        "Resistance",
        "Potential difference across its ends",
        "Length of the wire",
        "Power"
      ],
      "answer": 1,
      "explanation": "Ohm's Law states that V = IR, meaning current I is directly proportional to the potential difference V across the conductor's ends."
    }
  ],
  templates: [
    function (h) {
      const current = h.randInt(2, 8);
      const resistance = h.randInt(3, 15);
      const voltage = current * resistance;
      const { options, answer } = h.makeOptions(
        voltage,
        [current + resistance, voltage + resistance, Math.max(1, voltage - current), resistance * 2],
        (v) => `${v} V`
      );
      return {
        question: `A current of ${current} A flows through a resistor of ${resistance} Ω. What is the potential difference across its ends?`,
        options,
        answer,
        explanation: `By Ohm's Law, V = I × R = ${current} A × ${resistance} Ω = ${voltage} V.`
      };
    }
  ]
});
