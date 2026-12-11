NCERTQuiz.registerChapter({
  classLevel: "Class 7",
  subjectId: "science",
  chapter: "Motion and Time",
  questions: [],
  templates: [
    function (h) {
      const speed = h.randInt(4, 18) * 5;
      const time = h.randInt(2, 6);
      const distance = speed * time;
      const { options, answer } = h.makeOptions(
        speed,
        [speed + 10, Math.max(5, speed - 10), distance + time, Math.round(distance / (time + 1))],
        (v) => `${v} km/h`
      );
      return {
        question: `A car covers a distance of ${distance} km in ${time} hours. What is its average speed?`,
        options,
        answer,
        explanation: `Speed = Distance ÷ Time = ${distance} km ÷ ${time} h = ${speed} km/h.`
      };
    }
  ]
});
