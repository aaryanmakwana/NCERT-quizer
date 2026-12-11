NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 10: How Quantities Combine: Understanding Data",
  questions: [
    {
      question: "Which measure of central tendency is affected the most by an extreme outlier in a dataset?",
      options: ["Mean", "Median", "Mode", "All are equally affected"],
      answer: 0,
      explanation: "The arithmetic mean uses every value in its sum, so a very large or very small outlier pulls the mean strongly toward it."
    },
    {
      question: "In a sorted dataset with an odd number of observations, what is the median?",
      options: [
        "The largest value",
        "The middle value",
        "The most frequent value",
        "The difference between highest and lowest values"
      ],
      answer: 1,
      explanation: "When sorted in ascending order, the median is the middle observation at position (n + 1) / 2."
    },
    {
      question: "What is the 'range' of a dataset?",
      options: [
        "Sum of all values divided by count",
        "Maximum value minus minimum value",
        "The most frequently occurring value",
        "The middle value"
      ],
      answer: 1,
      explanation: "Range = Maximum observation - Minimum observation, measuring the total spread of the data."
    }
  ],
  templates: [
    function (h) {
      const mean = h.randInt(12, 45);
      const d1 = h.randInt(1, 8);
      const d2 = h.randInt(2, 10);
      const nums = h.shuffle([mean - d1, mean + d1, mean - d2, mean + d2, mean]);

      const { options, answer } = h.makeOptions(mean, [
        mean + 2,
        mean - 2,
        mean + d1,
        Math.max(1, mean - d2)
      ]);
      return {
        question: `Find the arithmetic mean of the data: ${nums.join(", ")}.`,
        options,
        answer,
        explanation: `Mean = (${nums.join(" + ")}) ÷ 5 = ${mean * 5} ÷ 5 = ${mean}.`
      };
    },
    function (h) {
      const base = h.randInt(5, 25);
      const sorted = [
        base,
        base + h.randInt(1, 4),
        base + h.randInt(5, 9),
        base + h.randInt(10, 14),
        base + h.randInt(15, 22)
      ];
      const median = sorted[2];
      const shuffled = h.shuffle(sorted);

      const { options, answer } = h.makeOptions(median, [
        sorted[1],
        sorted[3],
        sorted[0],
        sorted[4]
      ]);
      return {
        question: `Find the median of the observations: ${shuffled.join(", ")}.`,
        options,
        answer,
        explanation: `Sorting in ascending order gives ${sorted.join(", ")}. The middle (3rd) value is ${median}.`
      };
    },
    function (h) {
      const n1 = h.randInt(2, 5) * 5;
      const avg1 = h.randInt(50, 80);
      const n2 = n1; // equal group sizes keep combined mean a clean average
      const avg2 = avg1 + h.randInt(2, 10) * 2;
      const combined = (avg1 + avg2) / 2;

      const { options, answer } = h.makeOptions(combined, [
        combined + 2,
        combined - 2,
        avg1 + avg2,
        avg2 - avg1
      ]);
      return {
        question: `Section A (${n1} students) has a mean score of ${avg1}, and Section B (${n2} students) has a mean score of ${avg2}. What is the combined mean score of all ${n1 + n2} students?`,
        options,
        answer,
        explanation: `Combined mean = (${n1} × ${avg1} + ${n2} × ${avg2}) ÷ ${n1 + n2} = ${combined}.`
      };
    }
  ]
});
