NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 12: Quadrilaterals",
  questions: [
    {
      question: "What is the sum of all four interior angles of any quadrilateral?",
      options: ["180°", "270°", "360°", "540°"],
      answer: 2,
      explanation: "A diagonal divides any quadrilateral into two triangles, so the sum of its interior angles is 2 × 180° = 360°."
    },
    {
      question: "In which quadrilateral do the diagonals ALWAYS bisect each other at right angles (90°)?",
      options: ["Rectangle", "Rhombus", "General parallelogram", "Trapezium"],
      answer: 1,
      explanation: "The diagonals of a rhombus (and a square) always bisect each other perpendicularly at 90°."
    },
    {
      question: "According to the Mid-point Theorem, the line segment joining the mid-points of two sides of a triangle is parallel to the third side and:",
      options: [
        "Equal to the third side",
        "Half the length of the third side",
        "Double the length of the third side",
        "Perpendicular to the third side"
      ],
      answer: 1,
      explanation: "The Mid-point Theorem states that the segment joining mid-points of two sides of a triangle is parallel to the third side and equal to half of it."
    }
  ],
  templates: [
    function (h) {
      const a = h.randInt(50, 115);
      const b = h.randInt(50, 115);
      const c = h.randInt(50, 115);
      const d = 360 - (a + b + c);
      if (d <= 15) {
        // Guaranteed safe fallback
        const safeD = 90;
        const { options, answer } = h.makeOptions(safeD, [80, 100, 110], (v) => `${v}°`);
        return {
          question: "Three angles of a quadrilateral measure 85°, 95°, and 90°. Find the fourth angle.",
          options,
          answer,
          explanation: "Fourth angle = 360° - (85° + 95° + 90°) = 90°."
        };
      }
      const { options, answer } = h.makeOptions(
        d,
        [d + 10, Math.max(10, d - 10), Math.abs(180 - d) || d + 15, d + 20],
        (v) => `${v}°`
      );
      return {
        question: `Three interior angles of a quadrilateral measure ${a}°, ${b}°, and ${c}°. What is the measure of the fourth angle?`,
        options,
        answer,
        explanation: `Sum of angles in a quadrilateral is 360°. Fourth angle = 360° - (${a}° + ${b}° + ${c}°) = ${d}°.`
      };
    },
    function (h) {
      const angle = h.randInt(42, 138);
      const adjacent = 180 - angle;
      const { options, answer } = h.makeOptions(
        adjacent,
        [angle, Math.abs(90 - angle) || adjacent + 12, adjacent + 10, Math.max(10, adjacent - 10)],
        (v) => `${v}°`
      );
      return {
        question: `In a parallelogram ABCD, ∠A = ${angle}°. What is the measure of the adjacent angle ∠B?`,
        options,
        answer,
        explanation: `Adjacent angles of a parallelogram are supplementary (sum to 180°). So ∠B = 180° - ${angle}° = ${adjacent}°.`
      };
    },
    function (h) {
      const halfSide = h.randInt(4, 24);
      const thirdSide = halfSide * 2;
      const { options, answer } = h.makeOptions(
        halfSide,
        [thirdSide, halfSide + 2, Math.max(1, halfSide - 2), thirdSide * 2],
        (v) => `${v} cm`
      );
      return {
        question: `In △ABC, D and E are the mid-points of sides AB and AC respectively. If BC = ${thirdSide} cm, find the length of DE.`,
        options,
        answer,
        explanation: `By the Mid-point Theorem, DE = ½ × BC = ½ × ${thirdSide} = ${halfSide} cm.`
      };
    }
  ]
});
