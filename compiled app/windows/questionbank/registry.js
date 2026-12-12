(() => {
  // Toggle classes and subjects below to enable/disable them in the UI.
  const ENABLED_CLASSES = {
    "Class 1": false,
    "Class 2": false,
    "Class 3": false,
    "Class 4": false,
    "Class 5": false,
    "Class 6": false,
    "Class 7": false,
    "Class 8": false,
    "Class 9": true,
    "Class 10": false,
    "Class 11": false,
    "Class 12": false
  };

  const SUBJECTS = [
    {
      id: "science",
      name: "Science",
      icon: "🔬",
      description: "Physics, Chemistry & Biology concepts from NCERT Science textbooks.",
      enabled: true,
      questions: []
    },
    {
      id: "mathematics",
      name: "Mathematics",
      icon: "📐",
      description: "Number systems, algebra, geometry, mensuration & trigonometry.",
      enabled: true,
      questions: []
    },
    {
      id: "history",
      name: "History",
      icon: "🏛️",
      description: "Ancient civilizations, Indian freedom struggle & world history.",
      enabled: false,
      questions: []
    },
    {
      id: "geography",
      name: "Geography",
      icon: "🌍",
      description: "Earth, climate, Indian rivers, soils, resources & ecosystems.",
      enabled: false,
      questions: []
    },
    {
      id: "civics",
      name: "Civics & Economics",
      icon: "⚖️",
      description: "Indian Constitution, democracy, federalism & economic sectors.",
      enabled: false,
      questions: []
    },
    {
      id: "english",
      name: "English",
      icon: "✍️",
      description: "NCERT English grammar, literary devices & textbook essentials.",
      enabled: false,
      questions: []
    }
  ];

  const subjectMap = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));
  const TEMPLATES = [];
  const SEEN_STORAGE_KEY = "ncert_quiz_seen_generated_v1";
  const MAX_SEEN_HISTORY = 500;

  function loadSeenQuestions() {
    try {
      const saved = JSON.parse(localStorage.getItem(SEEN_STORAGE_KEY));
      return Array.isArray(saved) ? new Set(saved) : new Set();
    } catch {
      return new Set();
    }
  }

  let seenGenerated = loadSeenQuestions();

  function reloadSeenQuestions() {
    seenGenerated = loadSeenQuestions();
  }

  function markGeneratedSeen(questionText) {
    seenGenerated.add(questionText);
    if (seenGenerated.size > MAX_SEEN_HISTORY) {
      const oldest = seenGenerated.values().next().value;
      seenGenerated.delete(oldest);
    }
    try {
      localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify([...seenGenerated]));
    } catch {
      // Ignore storage quota or private mode errors
    }
    if (window.NCERTDesktop && window.NCERTDesktop.isDesktop) {
      window.NCERTDesktop.scheduleSave();
    }
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(items) {
    return items[randInt(0, items.length - 1)];
  }

  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      [x, y] = [y, x % y];
    }
    return x;
  }

  function lcm(a, b) {
    return (a * b) / gcd(a, b);
  }

  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Builds 4 unique shuffled options from a correct value and candidate distractors.
   */
  function makeOptions(correctValue, distractors, format = (v) => String(v)) {
    const correctText = format(correctValue);
    const seen = new Set([correctText]);
    const wrongTexts = [];

    for (const d of distractors) {
      const text = format(d);
      if (!seen.has(text)) {
        seen.add(text);
        wrongTexts.push(text);
      }
      if (wrongTexts.length === 3) break;
    }

    let offset = 1;
    while (wrongTexts.length < 3) {
      const candidate =
        typeof correctValue === "number"
          ? format(correctValue + offset)
          : `${correctText} (${offset})`;
      if (!seen.has(candidate)) {
        seen.add(candidate);
        wrongTexts.push(candidate);
      }
      offset += 1;
    }

    const options = shuffle([correctText, ...wrongTexts]);
    return {
      options,
      answer: options.indexOf(correctText)
    };
  }

  function formatSignedTerm(coeff, variable = "") {
    if (coeff === 0) return "";
    const sign = coeff > 0 ? " + " : " - ";
    const abs = Math.abs(coeff);
    const num = variable && abs === 1 ? "" : String(abs);
    return `${sign}${num}${variable}`;
  }

  function normalizeQuestionType(rawType) {
    const key = String(rawType || "mcq").trim().toLowerCase();
    if (key === "number" || key === "numeric" || key === "num") return "number";
    if (key === "text" || key === "string" || key === "name" || key === "short_answer") {
      return "text";
    }
    if (key === "true_false" || key === "true-false" || key === "boolean" || key === "tf") {
      return "true_false";
    }
    if (key === "multi_select" || key === "multi-select" || key === "multi" || key === "multiple" || key === "checkbox") {
      return "multi_select";
    }
    return "mcq";
  }

  function normalizeQuestion(q, extra = {}) {
    const type = normalizeQuestionType(q && q.type);
    const base = {
      ...extra,
      ...q,
      type
    };
    if (type === "true_false" && !Array.isArray(base.options)) {
      base.options = ["True", "False"];
    }
    return base;
  }

  const helpers = {
    randInt,
    pick,
    gcd,
    lcm,
    shuffle,
    makeOptions,
    formatSignedTerm,
    normalizeQuestionType
  };

  /**
   * Register a chapter's static questions and/or dynamic templates.
   */
  function registerChapter({ classLevel, subjectId, chapter, questions = [], templates = [] }) {
    const subject = subjectMap[subjectId];
    if (!subject) {
      console.warn(`Unknown subjectId "${subjectId}" in chapter "${chapter}".`);
      return;
    }

    questions.forEach((q) => {
      subject.questions.push(
        normalizeQuestion(q, {
          classLevel,
          chapter
        })
      );
    });

    templates.forEach((templateFn) => {
      TEMPLATES.push({
        subjectId,
        classLevel,
        chapter,
        generate() {
          let generated = null;
          for (let attempt = 0; attempt < 30; attempt += 1) {
            const candidate = templateFn(helpers);
            generated = candidate;
            if (!seenGenerated.has(candidate.question)) {
              break;
            }
          }
          markGeneratedSeen(generated.question);
          return normalizeQuestion(generated, {
            classLevel,
            chapter,
            isDynamic: true
          });
        }
      });
    });
  }

  window.NCERT_ENABLED_CLASSES = ENABLED_CLASSES;
  window.NCERT_SUBJECTS = SUBJECTS;
  window.NCERT_QUESTION_TEMPLATES = TEMPLATES;
  window.NCERTQuiz = {
    helpers,
    registerChapter,
    reloadSeenQuestions
  };
})();
