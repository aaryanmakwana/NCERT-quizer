NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 11: The World of Algorithms",
  questions: [
    {
      question: "What is an algorithm?",
      options: [
        "A random guess to solve a puzzle",
        "A finite, step-by-step well-defined procedure to solve a problem",
        "A type of geometric shape",
        "An infinite loop without termination"
      ],
      answer: 1,
      explanation: "An algorithm is a clear, finite sequence of well-defined steps that takes an input and terminates with the desired output."
    },
    {
      question: "Euclid's division algorithm is a classic step-by-step method used to compute the:",
      options: [
        "Square root of a number",
        "Highest Common Factor (GCD) of two positive integers",
        "Area of a circle",
        "Median of a list"
      ],
      answer: 1,
      explanation: "Euclid's algorithm repeatedly replaces (a, b) with (b, a mod b) until the remainder is 0; the last non-zero divisor is the GCD."
    },
    {
      question: "To use binary search to find a number in a list, what must be true about the list first?",
      options: [
        "All numbers must be even",
        "The list must be sorted",
        "The list must have exactly 10 items",
        "All numbers must be prime"
      ],
      answer: 1,
      explanation: "Binary search works by comparing the target with the middle element and eliminating half the list each step, which requires the list to be sorted."
    }
  ],
  templates: [
    function (h) {
      const start = h.randInt(2, 12);
      const mult = h.randInt(2, 5);
      const add = h.randInt(3, 15);
      const step1 = start * mult;
      const result = step1 + add;

      const { options, answer } = h.makeOptions(result, [
        (start + add) * mult,
        result + mult,
        Math.max(1, result - add),
        step1
      ]);
      return {
        question: `Trace this algorithm for input N = ${start}:\nStep 1: Multiply N by ${mult}.\nStep 2: Add ${add} to the result.\nWhat is the final output?`,
        options,
        answer,
        explanation: `Step 1: ${start} × ${mult} = ${step1}. Step 2: ${step1} + ${add} = ${result}.`
      };
    },
    function (h) {
      const b = h.randInt(6, 24);
      const q = h.randInt(2, 7);
      const r = h.randInt(1, b - 1);
      const a = b * q + r;

      const { options, answer } = h.makeOptions(r, [
        q,
        b - r || r + 1,
        r + 1,
        Math.max(1, r - 1)
      ]);
      return {
        question: `In the first step of Euclid's GCD algorithm for (${a}, ${b}), we compute the remainder when ${a} is divided by ${b}. What is that remainder?`,
        options,
        answer,
        explanation: `${a} = ${b} × ${q} + ${r}, so the remainder is ${r}.`
      };
    },
    function (h) {
      const k = h.randInt(3, 9);
      const size = Math.pow(2, k);
      const maxSteps = k;

      const { options, answer } = h.makeOptions(
        maxSteps,
        [size, Math.round(size / 2), maxSteps + 2, Math.max(1, maxSteps - 2)],
        (v) => `${v} steps`
      );
      return {
        question: `Binary search halves a sorted list at every step. Roughly how many halving steps does it take to reduce a list of ${size} items down to 1 item?`,
        options,
        answer,
        explanation: `Since 2^${k} = ${size}, halving ${size} takes ${k} steps to reach 1.`
      };
    }
  ]
});
