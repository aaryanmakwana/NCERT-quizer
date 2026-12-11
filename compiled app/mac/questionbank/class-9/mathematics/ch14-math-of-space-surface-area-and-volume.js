NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 14: Math of Space: Surface Area and Volume",
  questions: [
    {
      question: "What is the formula for the total surface area of a solid sphere of radius r?",
      options: ["2πr²", "3πr²", "4πr²", "(4/3)πr³"],
      answer: 2,
      explanation: "The surface area of a sphere of radius r is 4πr², while (4/3)πr³ is its volume."
    },
    {
      question: "A cone and a cylinder have the same base radius and the same height. The volume of the cone is what fraction of the volume of the cylinder?",
      options: ["1/2", "1/3", "1/4", "2/3"],
      answer: 1,
      explanation: "Volume of a cone = (1/3)πr²h, which is exactly one-third of the cylinder's volume πr²h."
    },
    {
      question: "What is the total surface area of a solid hemisphere of radius r?",
      options: ["2πr²", "3πr²", "4πr²", "πr²"],
      answer: 1,
      explanation: "A solid hemisphere has curved surface area 2πr² plus its flat circular base πr², totaling 3πr²."
    }
  ],
  templates: [
    function (h) {
      const k = h.randInt(1, 5);
      const r = 7 * k;
      const l = h.randInt(5, 20);
      const csa = 22 * k * l;

      const { options, answer } = h.makeOptions(
        csa,
        [csa + 22, Math.max(22, csa - 22), 2 * csa, r * l],
        (v) => `${v} cm²`
      );
      return {
        question: `Find the curved surface area of a right circular cone with radius ${r} cm and slant height ${l} cm. (Use π = 22/7)`,
        options,
        answer,
        explanation: `CSA of a cone = πrl = (22/7) × ${r} × ${l} = ${csa} cm².`
      };
    },
    function (h) {
      const k = h.randInt(1, 4);
      const r = 7 * k;
      const sa = 4 * 22 * k * r; // 4 * (22/7) * (7k) * r

      const { options, answer } = h.makeOptions(
        sa,
        [Math.round(sa / 2), Math.round((3 * sa) / 4), sa + 88, Math.max(88, sa - 88)],
        (v) => `${v} cm²`
      );
      return {
        question: `Find the surface area of a sphere of radius ${r} cm. (Use π = 22/7)`,
        options,
        answer,
        explanation: `Surface area of a sphere = 4πr² = 4 × (22/7) × ${r} × ${r} = ${sa} cm².`
      };
    },
    function (h) {
      const k = h.randInt(1, 4);
      const r = 7 * k;
      const height = h.randInt(1, 6) * 3; // divisible by 3 so (1/3)πr²h is an integer
      const vol = (22 * k * r * height) / 3;

      const { options, answer } = h.makeOptions(
        vol,
        [vol * 3, Math.round(vol / 2), vol + 154, Math.max(50, vol - 154)],
        (v) => `${v} cm³`
      );
      return {
        question: `Find the volume of a right circular cone with radius ${r} cm and height ${height} cm. (Use π = 22/7)`,
        options,
        answer,
        explanation: `Volume of a cone = (1/3)πr²h = (1/3) × (22/7) × ${r} × ${r} × ${height} = ${vol} cm³.`
      };
    }
  ]
});
