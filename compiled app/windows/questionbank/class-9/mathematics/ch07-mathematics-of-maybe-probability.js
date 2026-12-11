NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "mathematics",
  chapter: "Ch 7: The Mathematics of Maybe: Introduction to Probability",
  questions: [
    {
      question: "The probability P(E) of any event E always lies between:",
      options: ["-1 and 1", "0 and 1 (inclusive)", "0 and 100", "1 and ∞"],
      answer: 1,
      explanation: "For any event E, 0 ≤ P(E) ≤ 1, where 0 is an impossible event and 1 is a certain event."
    },
    {
      question: "If P(E) is the probability of an event happening, what is the probability of it NOT happening?",
      options: ["P(E) - 1", "1 - P(E)", "1 / P(E)", "2 - P(E)"],
      answer: 1,
      explanation: "An event and its complement are mutually exclusive and exhaustive, so P(E) + P(not E) = 1."
    },
    {
      question: "What is the sum of the probabilities of all elementary outcomes of a random experiment?",
      options: ["0", "0.5", "1", "Depends on the number of outcomes"],
      answer: 2,
      explanation: "The probabilities of all possible mutually exclusive outcomes always add up to 1."
    }
  ],
  templates: [
    function (h) {
      const red = h.randInt(2, 9);
      const blue = h.randInt(2, 9);
      const green = h.randInt(1, 7);
      const total = red + blue + green;
      const pickColor = h.pick([
        { name: "red", count: red },
        { name: "blue", count: blue },
        { name: "green", count: green }
      ]);
      const g = h.gcd(pickColor.count, total);
      const correct = `${pickColor.count / g}/${total / g}`;

      const other1 = total - pickColor.count;
      const g1 = h.gcd(other1, total);
      const { options, answer } = h.makeOptions(correct, [
        `${other1 / g1}/${total / g1}`,
        `${pickColor.count}/${total + 1}`,
        `1/${total}`,
        `${pickColor.count}/${Math.max(2, total - pickColor.count)}`
      ]);
      return {
        question: `A bag contains ${red} red, ${blue} blue, and ${green} green marbles. One marble is drawn at random. What is the probability of drawing a ${pickColor.name} marble?`,
        options,
        answer,
        explanation: `Total marbles = ${red} + ${blue} + ${green} = ${total}. P(${pickColor.name}) = ${pickColor.count}/${total} = ${correct}.`
      };
    },
    function (h) {
      const pct = h.randInt(5, 92);
      const p = (pct / 100).toFixed(2);
      const notP = ((100 - pct) / 100).toFixed(2);

      const { options, answer } = h.makeOptions(notP, [
        p,
        ((100 - pct + 10) / 100).toFixed(2),
        (Math.max(1, 100 - pct - 10) / 100).toFixed(2),
        "1.00"
      ]);
      return {
        question: `If the probability of winning a game is ${p}, what is the probability of NOT winning it?`,
        options,
        answer,
        explanation: `P(not winning) = 1 - P(winning) = 1 - ${p} = ${notP}.`
      };
    },
    function (h) {
      const n = h.randInt(10, 40);
      const k = h.pick([2, 3, 4, 5]);
      const favorable = Math.floor(n / k);
      const g = h.gcd(favorable, n);
      const correct = `${favorable / g}/${n / g}`;

      const { options, answer } = h.makeOptions(correct, [
        `1/${k + 1}`,
        `${favorable + 1}/${n}`,
        `${Math.max(1, favorable - 1)}/${n}`,
        `${k}/${n}`
      ]);
      return {
        question: `A card is drawn at random from cards numbered 1 to ${n}. What is the probability that the number is a multiple of ${k}?`,
        options,
        answer,
        explanation: `There are ${favorable} multiples of ${k} from 1 to ${n}. Probability = ${favorable}/${n} = ${correct}.`
      };
    }
  ]
});
