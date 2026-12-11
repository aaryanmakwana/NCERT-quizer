NCERTQuiz.registerChapter({
  classLevel: "Class 6",
  subjectId: "mathematics",
  chapter: "Playing with Numbers",
  questions: [
    {
      "question": "Which of the following is the only even prime number?",
      "options": [
        "0",
        "2",
        "4",
        "6"
      ],
      "answer": 1,
      "explanation": "2 has exactly two distinct factors (1 and 2). Every other even number greater than 2 is divisible by 2 and therefore composite."
    }
  ],
  templates: [
    function (h) {
      const factor = h.randInt(2, 9);
      const [m1, m2] = h.pick([
        [2, 3],
        [3, 4],
        [2, 5],
        [3, 5],
        [4, 5],
        [5, 6]
      ]);
      const a = factor * m1;
      const b = factor * m2;
      const askHcf = h.randInt(0, 1) === 0;

      if (askHcf) {
        const result = h.gcd(a, b);
        const { options, answer } = h.makeOptions(result, [result * 2, Math.max(1, result - 1), h.lcm(a, b), a]);
        return {
          question: `Find the Highest Common Factor (HCF) of ${a} and ${b}.`,
          options,
          answer,
          explanation: `The largest number that divides both ${a} and ${b} without a remainder is ${result}.`
        };
      }

      const result = h.lcm(a, b);
      const { options, answer } = h.makeOptions(result, [h.gcd(a, b), a * b, result + factor, Math.max(2, result - factor)]);
      return {
        question: `Find the Least Common Multiple (LCM) of ${a} and ${b}.`,
        options,
        answer,
        explanation: `LCM(${a}, ${b}) = (${a} × ${b}) ÷ HCF(${a}, ${b}) = ${a * b} ÷ ${h.gcd(a, b)} = ${result}.`
      };
    }
  ]
});
