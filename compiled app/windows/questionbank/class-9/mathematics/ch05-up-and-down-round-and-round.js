NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 5: I’m Up and Down, and Round and Round",
  questions: [
    {
      question: "How many degrees are in one complete full rotation around a circle?",
      options: ["90°", "180°", "270°", "360°"],
      answer: 3,
      explanation: "One full revolution brings a rotating ray back to its starting position, sweeping out 360°."
    },
    {
      question: "On a standard 12-hour clock, what angle does the hour hand turn through in 1 hour?",
      options: ["15°", "30°", "45°", "60°"],
      answer: 1,
      explanation: "The hour hand completes 360° in 12 hours, so in 1 hour it turns 360° ÷ 12 = 30°."
    },
    {
      question: "What is the term for a pattern or motion that repeats itself identically after a fixed interval?",
      options: ["Random", "Periodic", "Divergent", "Linear"],
      answer: 1,
      explanation: "A periodic (or cyclic) pattern repeats identically after a constant period, like clock hands or a Ferris wheel."
    }
  ],
  templates: [
    function (h) {
      const startHour = h.randInt(1, 12);
      const addHours = h.randInt(13, 60);
      const endHour = ((startHour - 1 + addHours) % 12) + 1;

      const { options, answer } = h.makeOptions(
        endHour,
        [
          ((endHour) % 12) + 1,
          ((endHour + 10) % 12) + 1,
          ((endHour + 1) % 12) + 1,
          ((endHour + 5) % 12) + 1
        ],
        (v) => `${v} o'clock`
      );
      return {
        question: `If a 12-hour clock currently shows ${startHour} o'clock, what time will it show after ${addHours} hours?`,
        options,
        answer,
        explanation: `Since a clock repeats every 12 hours, ${addHours} = 12 × ${Math.floor(addHours / 12)} + ${addHours % 12}. Adding ${addHours % 12} hours to ${startHour} gives ${endHour} o'clock.`
      };
    },
    function (h) {
      const minutes = h.randInt(2, 55);
      const angle = minutes * 6;

      const { options, answer } = h.makeOptions(
        angle,
        [minutes * 3, minutes * 12, angle + 12, Math.max(6, angle - 12)],
        (v) => `${v}°`
      );
      return {
        question: `Through how many degrees does the minute hand of a clock rotate in ${minutes} minutes?`,
        options,
        answer,
        explanation: `The minute hand rotates 360° in 60 minutes, which is 6° per minute. In ${minutes} minutes it turns ${minutes} × 6° = ${angle}°.`
      };
    },
    function (h) {
      const period = h.randInt(3, 7);
      const symbols = ["A", "B", "C", "D", "E", "F", "G"].slice(0, period);
      const pos = h.randInt(15, 85);
      const idx = (pos - 1) % period;
      const correct = symbols[idx];
      const distractors = symbols.filter((s) => s !== correct);

      const { options, answer } = h.makeOptions(correct, distractors);
      return {
        question: `A repeating cycle goes ${symbols.join(", ")}, ${symbols.join(", ")}, ... What is the ${pos}th term in this cyclic pattern?`,
        options,
        answer,
        explanation: `The cycle has period ${period}. Dividing ${pos} by ${period} leaves remainder ${pos % period || period}, which corresponds to '${correct}'.`
      };
    }
  ]
});
