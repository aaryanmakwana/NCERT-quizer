NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 9: Propositions and their Converses",
  questions: [
    {
      question: "Given the statement 'If P, then Q', what is its converse?",
      options: ["If not P, then not Q", "If Q, then P", "If not Q, then not P", "P and Q"],
      answer: 1,
      explanation: "The converse of a conditional statement 'If P, then Q' swaps the hypothesis and conclusion: 'If Q, then P'."
    },
    {
      question: "If a mathematical statement 'If P, then Q' is true, is its converse 'If Q, then P' always true?",
      options: [
        "Yes, always true",
        "No, the converse may be true or false and must be checked separately",
        "No, the converse is always false",
        "Only in geometry"
      ],
      answer: 1,
      explanation: "For example, 'If a number is divisible by 4, then it is even' is true, but its converse ('If a number is even, then it is divisible by 4') is false (counterexample: 6)."
    },
    {
      question: "What is a single example that proves a general mathematical statement false called?",
      options: ["Axiom", "Corollary", "Counterexample", "Postulate"],
      answer: 2,
      explanation: "One counterexample where the hypothesis holds but the conclusion fails is enough to disprove a universal statement."
    }
  ],
  templates: [
    function (h) {
      const scenario = h.pick([
        {
          stmt: "If a quadrilateral is a square, then all its sides are equal.",
          converse: "If all sides of a quadrilateral are equal, then it is a square.",
          isTrue: false,
          reason: "A rhombus has all four sides equal but is not necessarily a square."
        },
        {
          stmt: "If a triangle is equilateral, then all three of its angles are 60°.",
          converse: "If all three angles of a triangle are 60°, then it is equilateral.",
          isTrue: true,
          reason: "An equiangular triangle always has all three sides equal."
        },
        {
          stmt: "If a number ends in 0, then it is divisible by 5.",
          converse: "If a number is divisible by 5, then it ends in 0.",
          isTrue: false,
          reason: "Counterexample: 15 is divisible by 5, yet it ends in 5, not 0."
        },
        {
          stmt: "If two angles are vertically opposite, then they are equal.",
          converse: "If two angles are equal, then they are vertically opposite.",
          isTrue: false,
          reason: "Two angles can both be 40° without being vertically opposite."
        },
        {
          stmt: "If a number is divisible by 6, then it is divisible by both 2 and 3.",
          converse: "If a number is divisible by both 2 and 3, then it is divisible by 6.",
          isTrue: true,
          reason: "Since 2 and 3 are coprime, divisibility by both implies divisibility by 6."
        },
        {
          stmt: "If x = 5, then x² = 25.",
          converse: "If x² = 25, then x = 5.",
          isTrue: false,
          reason: "Counterexample: x = -5 also satisfies x² = 25."
        }
      ]);

      const options = [
        "True — the converse always holds",
        "False — there is a counterexample",
        "Cannot be determined from the statement",
        "The statement has no converse"
      ];
      return {
        question: `Statement: "${scenario.stmt}"\nConverse: "${scenario.converse}"\nIs the converse true or false?`,
        options,
        answer: scenario.isTrue ? 0 : 1,
        explanation: scenario.reason
      };
    },
    function (h) {
      const a = h.pick([2, 3, 4, 5, 6]);
      const mult = a * 2;
      const counter = a * h.pick([3, 5, 7]);
      const nonCounter1 = mult * h.randInt(1, 5);
      const nonCounter2 = mult * h.randInt(6, 9);
      const nonCounter3 = a * 2 + 1;

      const { options, answer } = h.makeOptions(counter, [
        nonCounter1,
        nonCounter2,
        nonCounter3,
        mult
      ]);
      return {
        question: `Which number is a counterexample to the false statement: "If a number is divisible by ${a}, then it is divisible by ${mult}"?`,
        options,
        answer,
        explanation: `${counter} is divisible by ${a}, but ${counter} ÷ ${mult} is not a whole number, so ${counter} disproves the statement.`
      };
    }
  ]
});
