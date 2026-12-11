(() => {
  const STORAGE_KEY_SCORES = "ncert_quiz_best_scores_v1";
  const STORAGE_KEY_THEME = "ncert_quiz_theme_v1";
  const STORAGE_KEY_ANALYSIS = "ncert_quiz_analysis_history_v1";
  const STORAGE_KEY_SEEN = "ncert_quiz_seen_generated_v1";
  const STORAGE_KEY_PROFILE = "ncert_quiz_profile_name_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const isDesktopApp = Boolean(window.NCERTDesktop && window.NCERTDesktop.isDesktop);

  function notifyDesktopDataChanged() {
    if (isDesktopApp && window.NCERTDesktop && typeof window.NCERTDesktop.scheduleSave === "function") {
      window.NCERTDesktop.scheduleSave();
    }
  }

  // State
  const state = {
    selectedClass: "all",
    activeSubjectId: null,
    selectedChapters: [],
    questionCount: 10,
    activeSubjectName: "",
    questions: [],
    selectedAnswers: [],
    optionChanges: [],
    visitCounts: [],
    questionTimes: [],
    questionStartedAt: null,
    timerInterval: null,
    currentIndex: 0,
    score: 0,
    history: [],
    previousAnalysis: null,
    showWrongOnly: false
  };

  // DOM Elements
  const views = {
    product: document.getElementById("product-view"),
    home: document.getElementById("home-view"),
    chapters: document.getElementById("chapters-view"),
    quiz: document.getElementById("quiz-view"),
    results: document.getElementById("results-view")
  };

  const brandBtn = document.getElementById("brand-btn");
  const headerModeNav = document.getElementById("header-mode-nav");
  const navProductBtn = document.getElementById("nav-product-btn");
  const navWebModeBtn = document.getElementById("nav-webmode-btn");
  const enterWebModeBtn = document.getElementById("enter-web-mode-btn");
  const cardEnterWebBtn = document.getElementById("card-enter-web-btn");
  const recommendedDownloadBtn = document.getElementById("recommended-download-btn");
  const productStatsNote = document.getElementById("product-stats-note");
  const productClassStatus = document.getElementById("product-class-status");
  const productSyllabusGrid = document.getElementById("product-syllabus-grid");
  const syllabusSubtitle = document.getElementById("syllabus-subtitle");
  const webModeTopbar = document.getElementById("web-mode-topbar");
  const backToProductBtn = document.getElementById("back-to-product-btn");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const profileCorner = document.getElementById("profile-corner");
  const profileBadge = document.getElementById("profile-badge");
  const profileDropdown = document.getElementById("profile-dropdown");
  const profileMessage = document.getElementById("profile-message");
  const desktopProfilesSection = document.getElementById("desktop-profiles-section");
  const profileListEl = document.getElementById("profile-list");
  const addProfileBtn = document.getElementById("add-profile-btn");
  const profileModal = document.getElementById("profile-modal");
  const profileModalTitle = document.getElementById("profile-modal-title");
  const profileModalSubtitle = document.getElementById("profile-modal-subtitle");
  const profileModalForm = document.getElementById("profile-modal-form");
  const profileNameInput = document.getElementById("profile-name-input");
  const profileModalError = document.getElementById("profile-modal-error");
  const profileModalCancelBtn = document.getElementById("profile-modal-cancel-btn");
  const profileModalSubmitBtn = document.getElementById("profile-modal-submit-btn");
  const profileUploadInput = document.getElementById("profile-upload-input");
  const loginUploadBtn = document.getElementById("login-upload-btn");
  const saveDataBtn = document.getElementById("save-data-btn");
  const filterButtons = document.querySelectorAll(".filter-pill");
  const subjectGrid = document.getElementById("subject-grid");
  const mixedBanner = document.querySelector(".mixed-banner");
  const mixedDescription = document.getElementById("mixed-description");
  const startMixedBtn = document.getElementById("start-mixed-btn");

  const chaptersBackBtn = document.getElementById("chapters-back-btn");
  const chaptersHomeBtn = document.getElementById("chapters-home-btn");
  const chaptersSubjectBadge = document.getElementById("chapters-subject-badge");
  const chaptersSubtitle = document.getElementById("chapters-subtitle");
  const quizSetupForm = document.getElementById("quiz-setup-form");
  const selectedChaptersCount = document.getElementById("selected-chapters-count");
  const selectAllChaptersBtn = document.getElementById("select-all-chapters-btn");
  const clearAllChaptersBtn = document.getElementById("clear-all-chapters-btn");
  const chapterChecklist = document.getElementById("chapter-checklist");
  const questionCountInput = document.getElementById("question-count-input");
  const presetButtons = document.querySelectorAll(".preset-btn");
  const countHelperText = document.getElementById("count-helper-text");
  const downloadSetupPdfBtn = document.getElementById("download-setup-pdf-btn");
  const downloadSetupCsvBtn = document.getElementById("download-setup-csv-btn");
  const startCustomQuizBtn = document.getElementById("start-custom-quiz-btn");

  const quitBtn = document.getElementById("quit-btn");
  const quizHomeBtn = document.getElementById("quiz-home-btn");
  const quizSubjectBadge = document.getElementById("quiz-subject-badge");
  const quizTimerLive = document.getElementById("quiz-timer-live");
  const quizScoreLive = document.getElementById("quiz-score-live");
  const downloadQuizPdfBtn = document.getElementById("download-quiz-pdf-btn");
  const downloadQuizCsvBtn = document.getElementById("download-quiz-csv-btn");
  const questionCounter = document.getElementById("question-counter");
  const chapterTag = document.getElementById("chapter-tag");
  const progressBar = document.getElementById("progress-bar");
  const progressFill = document.getElementById("progress-fill");
  const questionText = document.getElementById("question-text");
  const questionFigure = document.getElementById("question-figure");
  const optionsList = document.getElementById("options-list");
  const feedbackBox = document.getElementById("feedback-box");
  const feedbackStatus = document.getElementById("feedback-status");
  const feedbackExplanation = document.getElementById("feedback-explanation");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");

  const resultsSubject = document.getElementById("results-subject");
  const finalPercent = document.getElementById("final-percent");
  const finalFraction = document.getElementById("final-fraction");
  const resultsMessage = document.getElementById("results-message");
  const bestScoreNote = document.getElementById("best-score-note");
  const retryBtn = document.getElementById("retry-btn");
  const resultsBackBtn = document.getElementById("results-back-btn");
  const resultsHomeTopBtn = document.getElementById("results-home-top-btn");
  const downloadAnalysisPdfBtn = document.getElementById("download-analysis-pdf-btn");
  const downloadResultsPdfBtn = document.getElementById("download-results-pdf-btn");
  const downloadResultsCsvBtn = document.getElementById("download-results-csv-btn");
  const resultsSaveDataBtn = document.getElementById("results-save-data-btn");
  const resultsChaptersBtn = document.getElementById("results-chapters-btn");
  const homeBtn = document.getElementById("home-btn");
  const toggleWrongBtn = document.getElementById("toggle-wrong-btn");
  const analysisStats = document.getElementById("analysis-stats");
  const analysisChapters = document.getElementById("analysis-chapters");
  const analysisInsights = document.getElementById("analysis-insights");
  const reviewList = document.getElementById("review-list");
  const printSheet = document.getElementById("print-sheet");

  // Helpers
  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadBestScores() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_SCORES)) || {};
    } catch {
      return {};
    }
  }

  function loadProfileName() {
    try {
      return localStorage.getItem(STORAGE_KEY_PROFILE) || "";
    } catch {
      return "";
    }
  }

  function saveProfileName(name) {
    try {
      if (name) localStorage.setItem(STORAGE_KEY_PROFILE, name);
      else localStorage.removeItem(STORAGE_KEY_PROFILE);
    } catch {
      // Ignore storage errors
    }
    notifyDesktopDataChanged();
  }

  let profileModalMode = "onboarding";

  function configureDesktopProfileUI() {
    if (!isDesktopApp) return;
    if (loginUploadBtn) loginUploadBtn.classList.add("hidden");
    if (saveDataBtn) saveDataBtn.classList.add("hidden");
    if (profileUploadInput) profileUploadInput.classList.add("hidden");
    if (resultsSaveDataBtn) resultsSaveDataBtn.classList.add("hidden");
    if (desktopProfilesSection) desktopProfilesSection.classList.remove("hidden");
    if (headerModeNav) headerModeNav.classList.add("hidden");
    if (webModeTopbar) webModeTopbar.classList.add("hidden");
  }

  function renderDesktopProfiles() {
    if (!isDesktopApp || !profileListEl || !window.NCERTDesktop) return;
    const { profiles = [], activeProfileId = null } = window.NCERTDesktop.getProfiles();
    profileListEl.textContent = "";

    profiles.forEach((profile) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = profile.id === activeProfileId;
      btn.className = `profile-option${isActive ? " active" : ""}`;
      btn.setAttribute("aria-pressed", String(isActive));

      const nameSpan = document.createElement("span");
      nameSpan.className = "profile-option-name";
      nameSpan.textContent = `👤 ${profile.name}`;

      const statusSpan = document.createElement("span");
      statusSpan.textContent = isActive ? "✓" : "";

      btn.append(nameSpan, statusSpan);
      btn.addEventListener("click", async () => {
        if (isActive) {
          setProfileMenuOpen(false);
          return;
        }
        try {
          await window.NCERTDesktop.switchProfile(profile.id);
          initTheme();
          updateProfileUI(`Switched to ${profile.name}. Progress is auto-saved.`);
          renderDesktopProfiles();
          setProfileMenuOpen(false);
          renderSubjects();
          showView("home");
        } catch (err) {
          updateProfileUI(err && err.message ? err.message : "Could not switch profile.");
        }
      });

      profileListEl.appendChild(btn);
    });
  }

  function openProfileModal(mode = "add") {
    if (!profileModal) return;
    profileModalMode = mode;
    const isOnboarding = mode === "onboarding";

    if (profileModalTitle) {
      profileModalTitle.textContent = isOnboarding
        ? "Welcome to NCERT Quiz"
        : "Add User Profile";
    }
    if (profileModalSubtitle) {
      profileModalSubtitle.textContent = isOnboarding
        ? "Enter your name to get started. Your progress will be saved automatically on this device."
        : "Create a new profile with its own scores, analysis history, and settings.";
    }
    if (profileModalSubmitBtn) {
      profileModalSubmitBtn.textContent = isOnboarding ? "Get Started →" : "Create Profile";
    }
    if (profileModalCancelBtn) {
      profileModalCancelBtn.classList.toggle("hidden", isOnboarding);
    }
    if (profileModalError) {
      profileModalError.textContent = "";
      profileModalError.classList.add("hidden");
    }
    if (profileNameInput) {
      profileNameInput.value = "";
    }

    setProfileMenuOpen(false);
    profileModal.classList.remove("hidden");
    setTimeout(() => {
      if (profileNameInput) profileNameInput.focus();
    }, 30);
  }

  function closeProfileModal() {
    if (!profileModal || profileModalMode === "onboarding") return;
    profileModal.classList.add("hidden");
  }

  function updateProfileUI(message = "") {
    const name = loadProfileName();
    if (profileBadge) {
      if (isDesktopApp) {
        profileBadge.textContent = name ? `👤 ${name} ▾` : "👤 Select Profile ▾";
      } else {
        profileBadge.textContent = name ? `👤 ${name} ▾` : "👤 Guest ▾";
      }
    }
    if (profileMessage) {
      if (message) {
        profileMessage.textContent = message;
      } else if (isDesktopApp) {
        profileMessage.textContent = "Progress is auto-saved locally.";
      }
    }
    if (isDesktopApp) {
      renderDesktopProfiles();
    }
  }

  function setProfileMenuOpen(open) {
    if (!profileDropdown || !profileBadge) return;
    profileDropdown.classList.toggle("hidden", !open);
    profileBadge.setAttribute("aria-expanded", String(open));
  }

  function downloadUserData() {
    let name = loadProfileName();
    if (!name) {
      const entered = window.prompt("Enter your name for this data file (optional):", "Student");
      if (entered === null) return;
      name = entered.trim() || "Student";
      saveProfileName(name);
      updateProfileUI();
    }

    let seenGenerated = [];
    try {
      seenGenerated = JSON.parse(localStorage.getItem(STORAGE_KEY_SEEN)) || [];
    } catch {
      seenGenerated = [];
    }

    const payload = {
      app: "ncert-quiz",
      version: 1,
      studentName: name,
      exportedAt: new Date().toISOString(),
      theme: document.documentElement.getAttribute("data-theme") || "light",
      bestScores: loadBestScores(),
      analysisHistory: loadAnalysisHistory(),
      seenGenerated
    };

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slug || "student"}-ncert-data.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    updateProfileUI("Data downloaded to your device.");
  }

  function handleProfileUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || ""));
        if (!data || typeof data !== "object" || data.app !== "ncert-quiz") {
          updateProfileUI("Invalid data file. Please upload a saved NCERT Quiz .json file.");
          return;
        }

        const name = typeof data.studentName === "string" && data.studentName.trim()
          ? data.studentName.trim()
          : "Student";
        saveProfileName(name);

        try {
          if (data.bestScores && typeof data.bestScores === "object") {
            localStorage.setItem(STORAGE_KEY_SCORES, JSON.stringify(data.bestScores));
          }
          if (data.analysisHistory && typeof data.analysisHistory === "object") {
            localStorage.setItem(STORAGE_KEY_ANALYSIS, JSON.stringify(data.analysisHistory));
          }
          if (Array.isArray(data.seenGenerated)) {
            localStorage.setItem(STORAGE_KEY_SEEN, JSON.stringify(data.seenGenerated));
          }
          if (data.theme === "dark" || data.theme === "light") {
            localStorage.setItem(STORAGE_KEY_THEME, data.theme);
            applyTheme(data.theme);
          }
        } catch {
          // Ignore storage quota errors
        }

        const totalTests = Object.values(data.analysisHistory || {}).reduce(
          (sum, list) => sum + (Array.isArray(list) ? list.length : 0),
          0
        );
        updateProfileUI(
          `Logged in as ${name} (${totalTests} past test${totalTests === 1 ? "" : "s"} restored).`
        );
        renderSubjects();
      } catch {
        updateProfileUI("Could not read file. Make sure it is a valid JSON file.");
      }
    };
    reader.readAsText(file);
  }

  function saveBestScore(key, percent) {
    const scores = loadBestScores();
    const prev = scores[key];
    const isNewBest = prev === undefined || percent > prev;
    if (isNewBest) {
      scores[key] = percent;
      try {
        localStorage.setItem(STORAGE_KEY_SCORES, JSON.stringify(scores));
      } catch {
        // Ignore storage quota or private mode errors
      }
      notifyDesktopDataChanged();
    }
    return { best: Math.max(prev ?? 0, percent), isNewBest };
  }

  function syncHeaderNavState(activeView) {
    if (isDesktopApp) return;
    const onProduct = activeView === "product";
    if (navProductBtn) {
      navProductBtn.classList.toggle("hidden", onProduct);
    }
    if (navWebModeBtn) {
      navWebModeBtn.classList.toggle("hidden", !onProduct);
    }
  }

  function showView(name) {
    const target = isDesktopApp && name === "product" ? "home" : name;
    if (target !== "quiz") {
      stopQuestionTimer();
    }
    Object.entries(views).forEach(([key, el]) => {
      if (el) el.classList.toggle("hidden", key !== target);
    });
    syncHeaderNavState(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function detectClientOS() {
    const uaDataPlatform =
      (navigator.userAgentData && navigator.userAgentData.platform) || "";
    const raw = `${uaDataPlatform} ${navigator.platform || ""} ${navigator.userAgent || ""}`;
    if (/Win/i.test(raw)) return "windows";
    if (/Mac/i.test(raw) && !/iPhone|iPad|iPod/i.test(raw)) return "mac";
    if (/Linux|X11|Ubuntu|Debian|Fedora/i.test(raw) && !/Android/i.test(raw)) return "linux";
    return null;
  }

  function configureProductLandingPage() {
    if (isDesktopApp) return;

    const detected = detectClientOS();
    const osConfigs = {
      mac: {
        href: "compiled%20app/mac/NCERT-Quiz-1.0.0-mac-universal.dmg",
        download: "NCERT-Quiz-1.0.0-mac-universal.dmg",
        label: "⬇ Download for macOS (.dmg)"
      },
      windows: {
        href: "compiled%20app/windows/NCERT-Quiz-1.0.0-win-x64-Setup.exe",
        download: "NCERT-Quiz-1.0.0-win-x64-Setup.exe",
        label: "⬇ Download for Windows (.exe)"
      },
      linux: {
        href: "compiled%20app/linux/ncert-quiz_1.0.0_amd64.deb",
        download: "ncert-quiz_1.0.0_amd64.deb",
        label: "⬇ Download for Linux (.deb)"
      }
    };

    if (recommendedDownloadBtn) {
      if (detected && osConfigs[detected]) {
        const cfg = osConfigs[detected];
        recommendedDownloadBtn.href = cfg.href;
        recommendedDownloadBtn.setAttribute("download", cfg.download);
        recommendedDownloadBtn.textContent = cfg.label;
      } else {
        recommendedDownloadBtn.href = "#desktop-downloads-heading";
        recommendedDownloadBtn.removeAttribute("download");
        recommendedDownloadBtn.textContent = "⬇ View Desktop Downloads ↓";
      }
    }

    document.querySelectorAll(".os-card").forEach((card) => {
      const isMatch = Boolean(detected && card.dataset.os === detected);
      card.classList.toggle("recommended-os", isMatch);
    });
    document.querySelectorAll("[data-detected-badge]").forEach((badge) => {
      const isMatch = Boolean(detected && badge.dataset.detectedBadge === detected);
      badge.classList.toggle("hidden", !isMatch);
    });

    if (productStatsNote) {
      const enabledClasses = getEnabledClasses();
      const enabledSubjects = (window.NCERT_SUBJECTS || []).filter((s) => s.enabled !== false);
      const staticTotal = enabledSubjects.reduce(
        (sum, s) => sum + filterQuestions(s.questions).length,
        0
      );
      const dynamicTotal = enabledSubjects.reduce(
        (sum, s) => sum + getMatchingTemplates(s.id).length,
        0
      );
      const chapterTotal = enabledSubjects.reduce(
        (sum, s) => sum + getChaptersForSubject(s.id).length,
        0
      );
      const classLabel = enabledClasses.length > 0 ? `${enabledClasses.join(", ")} • ` : "";
      productStatsNote.textContent =
        `${classLabel}${chapterTotal} active NCERT chapters • ${staticTotal} static MCQs + ${dynamicTotal} dynamic generators across ${enabledSubjects.map((s) => s.name).join(" & ")}.`;
    }

    renderProductSyllabus();
  }

  function getChaptersForSubjectAndClasses(subjectId, classList) {
    const subject = (window.NCERT_SUBJECTS || []).find((s) => s.id === subjectId);
    if (!subject) return [];

    const classSet = new Set(classList);
    const chapterMap = new Map();
    const ensure = (name, classLevel) => {
      const key = `${classLevel}::${name}`;
      if (!chapterMap.has(key)) {
        chapterMap.set(key, { name, classLevel, staticCount: 0, dynamicCount: 0 });
      }
      return chapterMap.get(key);
    };

    subject.questions
      .filter((q) => classSet.has(q.classLevel))
      .forEach((q) => {
        ensure(q.chapter, q.classLevel).staticCount += 1;
      });
    (window.NCERT_QUESTION_TEMPLATES || [])
      .filter((tpl) => tpl.subjectId === subjectId && classSet.has(tpl.classLevel))
      .forEach((tpl) => {
        ensure(tpl.chapter, tpl.classLevel).dynamicCount += 1;
      });

    return [...chapterMap.values()];
  }

  function renderProductSyllabus() {
    const classMap = window.NCERT_ENABLED_CLASSES || {};
    const allClasses = Object.keys(classMap);
    const enabledClasses = allClasses.filter((cls) => Boolean(classMap[cls]));
    const comingSoonClasses = allClasses.filter((cls) => !classMap[cls]);
    const subjects = window.NCERT_SUBJECTS || [];

    if (syllabusSubtitle) {
      if (enabledClasses.length > 0 && comingSoonClasses.length > 0) {
        syllabusSubtitle.textContent =
          `${enabledClasses.join(", ")} is available now. ${comingSoonClasses.join(", ")} and additional subjects are coming soon.`;
      } else if (enabledClasses.length > 0) {
        syllabusSubtitle.textContent =
          `Explore all available subjects across ${enabledClasses.join(", ")}.`;
      }
    }

    if (productClassStatus) {
      productClassStatus.textContent = "";
      allClasses.forEach((cls) => {
        const isAvailable = Boolean(classMap[cls]);
        const pill = document.createElement("div");
        pill.className = `class-status-pill ${isAvailable ? "is-available" : "is-soon"}`;

        const nameSpan = document.createElement("span");
        nameSpan.className = "class-status-name";
        nameSpan.textContent = cls;

        const tagSpan = document.createElement("span");
        tagSpan.className = "class-status-tag";
        tagSpan.textContent = isAvailable ? "Available Now" : "Coming Soon";

        pill.append(nameSpan, tagSpan);
        productClassStatus.appendChild(pill);
      });
    }

    if (productSyllabusGrid) {
      productSyllabusGrid.textContent = "";

      subjects.forEach((subject) => {
        const chapters =
          subject.enabled !== false
            ? getChaptersForSubjectAndClasses(subject.id, enabledClasses)
            : [];
        const isAvailable = subject.enabled !== false && chapters.length > 0;
        const totalQuestions = chapters.reduce(
          (sum, ch) => sum + ch.staticCount + ch.dynamicCount,
          0
        );

        const card = document.createElement("article");
        card.className = `card syllabus-card ${isAvailable ? "is-available" : "is-soon"}`;

        const header = document.createElement("header");
        header.className = "syllabus-card-header";

        const titleWrap = document.createElement("div");
        titleWrap.className = "syllabus-card-title-wrap";

        const icon = document.createElement("span");
        icon.className = "subject-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = subject.icon;

        const titleBlock = document.createElement("div");
        const h3 = document.createElement("h3");
        h3.textContent = subject.name;

        const meta = document.createElement("p");
        meta.className = "syllabus-card-meta";
        meta.textContent = subject.description;

        titleBlock.append(h3, meta);
        titleWrap.append(icon, titleBlock);

        const statusBadge = document.createElement("span");
        statusBadge.className = isAvailable ? "status-pill-live" : "status-pill-soon";
        statusBadge.textContent = isAvailable ? "Available" : "Coming Soon";

        header.append(titleWrap, statusBadge);
        card.appendChild(header);

        if (isAvailable) {
          const footer = document.createElement("footer");
          footer.className = "syllabus-card-footer";

          const tagsWrap = document.createElement("div");
          tagsWrap.className = "subject-meta-tags";

          const chapterTagEl = document.createElement("span");
          chapterTagEl.className = "subject-meta-tag";
          chapterTagEl.textContent = `${chapters.length} chapter${chapters.length === 1 ? "" : "s"}`;

          const questionTagEl = document.createElement("span");
          questionTagEl.className = "subject-meta-tag";
          questionTagEl.textContent = `${totalQuestions} question${totalQuestions === 1 ? "" : "s"}`;

          tagsWrap.append(chapterTagEl, questionTagEl);

          const practiceBtn = document.createElement("button");
          practiceBtn.type = "button";
          practiceBtn.className = "btn btn-secondary btn-sm";
          practiceBtn.textContent = `Practice ${subject.name} →`;
          practiceBtn.addEventListener("click", () => {
            if (enabledClasses.length === 1) {
              state.selectedClass = enabledClasses[0];
            }
            renderSubjects();
            openSubjectChapters(subject.id);
          });
          footer.append(tagsWrap, practiceBtn);

          card.appendChild(footer);
        }

        productSyllabusGrid.appendChild(card);
      });
    }
  }

  function formatClock(totalSeconds) {
    const secs = Math.max(0, Math.floor(totalSeconds));
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function formatDuration(seconds) {
    const rounded = Math.max(0, Math.round(seconds));
    if (rounded < 60) return `${rounded}s`;
    const m = Math.floor(rounded / 60);
    const s = rounded % 60;
    return s > 0 ? `${m}m ${s}s` : `${m}m`;
  }

  function recordCurrentQuestionTime() {
    if (state.questionStartedAt !== null && state.questionTimes[state.currentIndex] !== undefined) {
      const elapsed = (Date.now() - state.questionStartedAt) / 1000;
      state.questionTimes[state.currentIndex] += Math.max(0, elapsed);
      state.questionStartedAt = Date.now();
    }
  }

  function startQuestionTimer() {
    stopQuestionTimer();
    state.questionStartedAt = Date.now();
    const updateDisplay = () => {
      const base = state.questionTimes[state.currentIndex] || 0;
      const live = state.questionStartedAt ? (Date.now() - state.questionStartedAt) / 1000 : 0;
      if (quizTimerLive) {
        quizTimerLive.textContent = `⏱ ${formatClock(base + live)}`;
      }
    };
    updateDisplay();
    state.timerInterval = setInterval(updateDisplay, 500);
  }

  function stopQuestionTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    state.questionStartedAt = null;
  }

  function computeAnalysis(history) {
    const total = history.length;
    const correctCount = history.filter((h) => h.isCorrect).length;
    const wrongCount = total - correctCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const totalTimeSec = history.reduce((sum, h) => sum + (h.timeSec || 0), 0);
    const avgTimeSec = total > 0 ? totalTimeSec / total : 0;

    const chapterMap = new Map();
    history.forEach((entry) => {
      const ch = entry.question.chapter;
      if (!chapterMap.has(ch)) {
        chapterMap.set(ch, { chapter: ch, correct: 0, total: 0, timeSec: 0 });
      }
      const stat = chapterMap.get(ch);
      stat.total += 1;
      stat.timeSec += entry.timeSec || 0;
      if (entry.isCorrect) stat.correct += 1;
    });

    const chapters = [...chapterMap.values()]
      .map((stat) => {
        const pct = Math.round((stat.correct / stat.total) * 100);
        const status = pct >= 80 ? "Strong" : pct >= 60 ? "Needs Practice" : "Weak";
        return {
          ...stat,
          accuracy: pct,
          avgTimeSec: stat.timeSec / stat.total,
          status
        };
      })
      .sort((a, b) => a.accuracy - b.accuracy || b.avgTimeSec - a.avgTimeSec);

    const strongChapters = chapters.filter((c) => c.status === "Strong");
    const weakChapters = chapters.filter((c) => c.status === "Weak");

    const confidenceLevels = ["High", "Medium", "Low"];
    const confidenceStats = confidenceLevels.map((level) => {
      const subset = history.filter((h) => (h.confidence || "Medium") === level);
      const c = subset.filter((h) => h.isCorrect).length;
      return {
        level,
        correct: c,
        total: subset.length,
        accuracy: subset.length > 0 ? Math.round((c / subset.length) * 100) : null
      };
    });

    const overconfidentMistakes = history.filter(
      (h) => !h.isCorrect && h.confidence === "High"
    ).length;
    const hesitantCorrect = history.filter(
      (h) => h.isCorrect && h.confidence === "Low"
    ).length;
    const avgConfidenceScore =
      total > 0
        ? Math.round(history.reduce((sum, h) => sum + (h.confidenceScore || 50), 0) / total)
        : 0;
    const totalOptionChanges = history.reduce((sum, h) => sum + (h.optionChanges || 0), 0);

    return {
      total,
      correctCount,
      wrongCount,
      accuracy,
      totalTimeSec,
      avgTimeSec,
      avgConfidenceScore,
      totalOptionChanges,
      chapters,
      strongChapters,
      weakChapters,
      confidenceStats,
      overconfidentMistakes,
      hesitantCorrect
    };
  }

  function inferConfidence(timeSec, optionChanges, revisits, avgTimeSec) {
    let score = 100;
    score -= optionChanges * 25;
    score -= revisits * 15;

    if (timeSec < 2.5) {
      score -= 20; // Rushed guess
    } else if (timeSec > Math.max(35, avgTimeSec * 1.6)) {
      score -= 25; // Struggled / very slow
    } else if (timeSec > Math.max(20, avgTimeSec * 1.2)) {
      score -= 12; // Slower than usual
    }

    const clamped = Math.max(10, Math.min(100, Math.round(score)));
    const level = clamped >= 75 ? "High" : clamped >= 45 ? "Medium" : "Low";
    return { level, score: clamped };
  }

  function loadAnalysisHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_ANALYSIS)) || {};
    } catch {
      return {};
    }
  }

  function getAnalysisKey(subjectId) {
    return `${subjectId}:${state.selectedClass}`;
  }

  function saveAndGetPreviousAnalysis(subjectId, analysis) {
    const key = getAnalysisKey(subjectId);
    const all = loadAnalysisHistory();
    const list = Array.isArray(all[key]) ? all[key] : [];
    const previous = list.length > 0 ? list[list.length - 1] : null;

    const snapshot = {
      date: new Date().toISOString(),
      accuracy: analysis.accuracy,
      avgTimeSec: Number(analysis.avgTimeSec.toFixed(1)),
      avgConfidenceScore: analysis.avgConfidenceScore,
      total: analysis.total,
      chapters: Object.fromEntries(
        analysis.chapters.map((c) => [c.chapter, { accuracy: c.accuracy, status: c.status }])
      )
    };

    list.push(snapshot);
    all[key] = list.slice(-20);
    try {
      localStorage.setItem(STORAGE_KEY_ANALYSIS, JSON.stringify(all));
    } catch {
      // Ignore storage quota errors
    }
    notifyDesktopDataChanged();
    return previous;
  }

  function formatComparisonLines(analysis, prev) {
    if (!prev) {
      return ["First recorded test for this subject — future attempts will be compared against this baseline."];
    }
    const lines = [];
    const accDiff = analysis.accuracy - prev.accuracy;
    const accSign = accDiff > 0 ? `+${accDiff}%` : `${accDiff}%`;
    lines.push(
      `Accuracy vs previous test: ${analysis.accuracy}% (${accSign} vs ${prev.accuracy}%)`
    );

    const timeDiff = Math.round(analysis.avgTimeSec - prev.avgTimeSec);
    const timeLabel =
      timeDiff === 0
        ? "same pace"
        : timeDiff < 0
          ? `${Math.abs(timeDiff)}s faster`
          : `${timeDiff}s slower`;
    lines.push(
      `Avg time/question: ${formatDuration(analysis.avgTimeSec)} (${timeLabel} vs ${formatDuration(prev.avgTimeSec)})`
    );

    if (typeof prev.avgConfidenceScore === "number") {
      const confDiff = analysis.avgConfidenceScore - prev.avgConfidenceScore;
      const confSign = confDiff > 0 ? `+${confDiff}%` : `${confDiff}%`;
      lines.push(
        `Inferred confidence: ${analysis.avgConfidenceScore}% (${confSign} vs ${prev.avgConfidenceScore}%)`
      );
    }

    if (prev.chapters) {
      const improved = [];
      const dropped = [];
      analysis.chapters.forEach((ch) => {
        const old = prev.chapters[ch.chapter];
        if (!old) return;
        const delta = ch.accuracy - old.accuracy;
        if (delta >= 10) improved.push(`${ch.chapter} (+${delta}%)`);
        else if (delta <= -10) dropped.push(`${ch.chapter} (${delta}%)`);
      });
      if (improved.length > 0) lines.push(`Improved chapters: ${improved.join(", ")}`);
      if (dropped.length > 0) lines.push(`Needs attention (dropped): ${dropped.join(", ")}`);
    }

    return lines;
  }

  function getEnabledClasses() {
    const map = window.NCERT_ENABLED_CLASSES || {};
    return Object.keys(map).filter((cls) => map[cls]);
  }

  function isClassEnabled(cls) {
    const map = window.NCERT_ENABLED_CLASSES || {};
    if (cls === "all") return getEnabledClasses().length > 1;
    return Boolean(map[cls]);
  }

  function syncClassFilters() {
    const enabledClasses = getEnabledClasses();
    if (!isClassEnabled(state.selectedClass)) {
      state.selectedClass = enabledClasses[0] || "all";
    }

    filterButtons.forEach((btn) => {
      const cls = btn.dataset.class;
      const baseLabel = btn.dataset.baseLabel || btn.textContent.trim();
      btn.dataset.baseLabel = baseLabel;
      const enabled = isClassEnabled(cls);
      btn.disabled = !enabled;
      btn.classList.toggle("active", cls === state.selectedClass);
      btn.title = enabled ? "" : "Coming soon";
      btn.textContent = "";
      btn.append(document.createTextNode(baseLabel));
      if (!enabled && cls !== "all") {
        const soonTag = document.createElement("span");
        soonTag.className = "pill-soon-tag";
        soonTag.textContent = "Coming soon";
        btn.appendChild(soonTag);
      }
    });
  }

  function filterQuestions(questions) {
    if (state.selectedClass === "all") {
      const enabledSet = new Set(getEnabledClasses());
      return questions.filter((q) => enabledSet.has(q.classLevel));
    }
    return questions.filter((q) => q.classLevel === state.selectedClass);
  }

  function getMatchingTemplates(subjectId, chapterFilter = null) {
    const templates = window.NCERT_QUESTION_TEMPLATES || [];
    const enabledSet = new Set(getEnabledClasses());
    const chapterSet = Array.isArray(chapterFilter)
      ? new Set(chapterFilter)
      : chapterFilter
        ? new Set([chapterFilter])
        : null;
    return templates.filter((tpl) => {
      const matchesSubject = subjectId ? tpl.subjectId === subjectId : true;
      const matchesClass =
        state.selectedClass === "all"
          ? enabledSet.has(tpl.classLevel)
          : tpl.classLevel === state.selectedClass;
      const matchesChapter = chapterSet ? chapterSet.has(tpl.chapter) : true;
      return matchesSubject && matchesClass && matchesChapter;
    });
  }

  function generateFromTemplates(subjectId, subjectNameMap = null, chapterFilter = null) {
    return getMatchingTemplates(subjectId, chapterFilter).map((tpl) => {
      const generated = tpl.generate();
      if (subjectNameMap && subjectNameMap[tpl.subjectId]) {
        return { ...generated, subjectName: subjectNameMap[tpl.subjectId] };
      }
      return generated;
    });
  }

  function getScoreKey(subjectId, selectedChapters = null) {
    if (Array.isArray(selectedChapters) && selectedChapters.length === 1) {
      return `${subjectId}:${state.selectedClass}:${selectedChapters[0]}`;
    }
    return `${subjectId}:${state.selectedClass}`;
  }

  function getClassSuffix() {
    return state.selectedClass === "all" ? "" : ` • ${state.selectedClass}`;
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY_THEME);
    } catch {
      saved = null;
    }
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY_THEME, next);
      } catch {
        // Ignore storage errors
      }
      notifyDesktopDataChanged();
    });
  }

  // Home View
  function renderSubjects() {
    syncClassFilters();
    subjectGrid.textContent = "";
    const bestScores = loadBestScores();
    const enabledSubjects = NCERT_SUBJECTS.filter((s) => s.enabled !== false);

    if (mixedBanner) {
      mixedBanner.classList.toggle("hidden", enabledSubjects.length < 2);
    }

    mixedDescription.textContent =
      state.selectedClass === "all"
        ? "10 random questions drawn from all enabled NCERT subjects."
        : `10 random questions drawn only from enabled ${state.selectedClass} NCERT subjects.`;

    NCERT_SUBJECTS.forEach((subject) => {
      const isEnabled = subject.enabled !== false;
      const staticCount = filterQuestions(subject.questions).length;
      const dynamicCount = getMatchingTemplates(subject.id).length;
      const totalCount = staticCount + dynamicCount;

      const best = bestScores[getScoreKey(subject.id)];

      const card = document.createElement("button");
      card.type = "button";
      card.className = "subject-card";
      card.disabled = !isEnabled || totalCount === 0;
      if (isEnabled && totalCount > 0) {
        card.addEventListener("click", () => openSubjectChapters(subject.id));
      }

      const top = document.createElement("div");
      top.className = "subject-card-top";

      const icon = document.createElement("span");
      icon.className = "subject-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = subject.icon;
      top.appendChild(icon);

      if (isEnabled && best !== undefined) {
        const badge = document.createElement("span");
        badge.className = "best-badge";
        badge.textContent = `Best: ${best}%`;
        top.appendChild(badge);
      }

      const title = document.createElement("h2");
      title.textContent = subject.name;

      const desc = document.createElement("p");
      desc.textContent = subject.description;

      const subjectChapters = isEnabled ? getChaptersForSubject(subject.id) : [];

      const footer = document.createElement("div");
      footer.className = "subject-card-footer";

      if (!isEnabled) {
        const count = document.createElement("span");
        count.textContent = "Locked";
        const startLabel = document.createElement("span");
        startLabel.textContent = "Coming soon";
        footer.append(count, startLabel);
      } else {
        const chapterCount = subjectChapters.length;
        const tagsWrap = document.createElement("div");
        tagsWrap.className = "subject-meta-tags";

        const chapterTagEl = document.createElement("span");
        chapterTagEl.className = "subject-meta-tag";
        chapterTagEl.textContent = `${chapterCount} chapter${chapterCount === 1 ? "" : "s"}`;

        const questionTagEl = document.createElement("span");
        questionTagEl.className = "subject-meta-tag";
        questionTagEl.textContent = `${totalCount} question${totalCount === 1 ? "" : "s"}`;

        tagsWrap.append(chapterTagEl, questionTagEl);
        footer.appendChild(tagsWrap);
      }
      card.append(top, title, desc, footer);
      subjectGrid.appendChild(card);
    });
  }

  function getChaptersForSubject(subjectId) {
    const subject = NCERT_SUBJECTS.find((s) => s.id === subjectId);
    if (!subject) return [];

    const chapterMap = new Map();
    const ensure = (name) => {
      if (!chapterMap.has(name)) {
        chapterMap.set(name, { name, staticCount: 0, dynamicCount: 0 });
      }
      return chapterMap.get(name);
    };

    filterQuestions(subject.questions).forEach((q) => {
      ensure(q.chapter).staticCount += 1;
    });
    getMatchingTemplates(subjectId).forEach((tpl) => {
      ensure(tpl.chapter).dynamicCount += 1;
    });

    return [...chapterMap.values()];
  }

  // Chapters Setup Form View
  function getCheckedChapterNames() {
    return [...chapterChecklist.querySelectorAll('input[type="checkbox"]:checked')].map(
      (input) => input.value
    );
  }

  function syncPresetButtons(value) {
    presetButtons.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.count) === Number(value));
    });
  }

  function updateSetupSummary() {
    const allBoxes = chapterChecklist.querySelectorAll('input[type="checkbox"]');
    const chosen = getCheckedChapterNames();
    const subject = NCERT_SUBJECTS.find((s) => s.id === state.activeSubjectId);

    selectedChaptersCount.textContent = `(${chosen.length} of ${allBoxes.length} selected)`;

    if (!subject || chosen.length === 0) {
      startCustomQuizBtn.disabled = true;
      downloadSetupPdfBtn.disabled = true;
      downloadSetupCsvBtn.disabled = true;
      countHelperText.textContent = "Select at least one chapter to start.";
      return;
    }

    const chosenSet = new Set(chosen);
    const staticCount = filterQuestions(subject.questions).filter((q) =>
      chosenSet.has(q.chapter)
    ).length;
    const templateCount = getMatchingTemplates(subject.id, chosen).length;

    const maxAllowed = templateCount > 0 ? 50 : Math.max(1, staticCount);
    questionCountInput.max = String(maxAllowed);
    if (Number(questionCountInput.value) > maxAllowed) {
      questionCountInput.value = String(maxAllowed);
    }

    const requested = Math.max(1, Number(questionCountInput.value) || 1);
    syncPresetButtons(requested);

    if (templateCount > 0) {
      countHelperText.textContent =
        `${staticCount} static questions + ${templateCount} dynamic template${templateCount === 1 ? "" : "s"} available (up to 50 unique questions).`;
    } else {
      countHelperText.textContent = `${staticCount} question${staticCount === 1 ? "" : "s"} available in the selected chapters.`;
    }

    startCustomQuizBtn.disabled = false;
    downloadSetupPdfBtn.disabled = false;
    downloadSetupCsvBtn.disabled = false;
  }

  function openSubjectChapters(subjectId, preserveSelection = false) {
    const subject = NCERT_SUBJECTS.find((s) => s.id === subjectId);
    if (!subject || subject.enabled === false) return;

    const chapters = getChaptersForSubject(subjectId);
    const previousSet =
      preserveSelection && state.activeSubjectId === subjectId && state.selectedChapters.length > 0
        ? new Set(state.selectedChapters)
        : null;

    state.activeSubjectId = subjectId;

    chaptersSubjectBadge.textContent = `${subject.icon} ${subject.name}${getClassSuffix()}`;
    chaptersSubtitle.textContent = `Pick any chapters from ${subject.name}${getClassSuffix()} and choose how many questions to practice.`;
    chapterChecklist.textContent = "";

    chapters.forEach((ch) => {
      const label = document.createElement("label");
      label.className = "chapter-option";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = ch.name;
      checkbox.checked = previousSet ? previousSet.has(ch.name) : true;
      checkbox.addEventListener("change", updateSetupSummary);

      const body = document.createElement("span");
      body.className = "chapter-option-body";

      const nameEl = document.createElement("span");
      nameEl.className = "chapter-option-name";
      nameEl.textContent = ch.name;

      const metaEl = document.createElement("span");
      metaEl.className = "chapter-option-meta";
      metaEl.textContent =
        ch.dynamicCount > 0
          ? `${ch.staticCount} static • ${ch.dynamicCount} dynamic`
          : `${ch.staticCount} static`;

      body.append(nameEl, metaEl);
      label.append(checkbox, body);
      chapterChecklist.appendChild(label);
    });

    questionCountInput.value = String(state.questionCount || 10);
    updateSetupSummary();
    showView("chapters");
  }

  // Build custom quiz pool for chosen chapters and exact question count
  function buildCustomQuizData(subjectId, chosenChapters, requestedCount) {
    const subject = NCERT_SUBJECTS.find((s) => s.id === subjectId);
    if (!subject || subject.enabled === false || chosenChapters.length === 0) return null;

    const chosenSet = new Set(chosenChapters);
    const staticPool = shuffle(
      filterQuestions(subject.questions).filter((q) => chosenSet.has(q.chapter))
    );
    const matchingTemplates = shuffle(getMatchingTemplates(subject.id, chosenChapters));

    const pool = [];
    const initialDynamic = matchingTemplates.map((tpl) => tpl.generate());
    const combined = shuffle([...staticPool, ...initialDynamic]);
    for (const q of combined) {
      if (pool.length >= requestedCount) break;
      pool.push(q);
    }

    let tplIndex = 0;
    let safety = 0;
    while (pool.length < requestedCount && matchingTemplates.length > 0 && safety < 200) {
      const tpl = matchingTemplates[tplIndex % matchingTemplates.length];
      pool.push(tpl.generate());
      tplIndex += 1;
      safety += 1;
    }

    if (pool.length === 0) return null;

    const totalChapters = getChaptersForSubject(subjectId).length;
    let chapterLabel;
    if (chosenChapters.length === 1) {
      chapterLabel = chosenChapters[0];
    } else if (chosenChapters.length === totalChapters) {
      chapterLabel = "All Chapters";
    } else {
      chapterLabel = `${chosenChapters.length} Chapters`;
    }

    return {
      subject,
      label: `${subject.icon} ${subject.name}${getClassSuffix()} • ${chapterLabel}`,
      plainTitle: `NCERT Quiz — ${subject.name}${getClassSuffix()} (${chapterLabel})`,
      questions: shuffle(pool)
    };
  }

  function startCustomSubjectQuiz(subjectId, chosenChapters, requestedCount) {
    const built = buildCustomQuizData(subjectId, chosenChapters, requestedCount);
    if (!built) return;
    state.selectedChapters = [...chosenChapters];
    state.questionCount = requestedCount;
    beginQuiz(built.subject.id, built.label, built.questions);
  }

  // Printable PDF Worksheet / Report
  function downloadQuizAsPdf({ title, subtitle, questions, history = null }) {
    if (!questions || questions.length === 0) return;

    printSheet.textContent = "";

    const pageTable = document.createElement("table");
    pageTable.className = "print-page-table";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    const headCell = document.createElement("td");
    const headSpacer = document.createElement("div");
    headSpacer.className = "print-page-spacer";
    headCell.appendChild(headSpacer);
    headRow.appendChild(headCell);
    thead.appendChild(headRow);

    const tfoot = document.createElement("tfoot");
    const footRow = document.createElement("tr");
    const footCell = document.createElement("td");
    const footSpacer = document.createElement("div");
    footSpacer.className = "print-page-spacer";
    footCell.appendChild(footSpacer);
    footRow.appendChild(footCell);
    tfoot.appendChild(footRow);

    const tbody = document.createElement("tbody");
    const bodyRow = document.createElement("tr");
    const bodyCell = document.createElement("td");
    bodyRow.appendChild(bodyCell);
    tbody.appendChild(bodyRow);

    pageTable.append(thead, tbody, tfoot);
    printSheet.appendChild(pageTable);

    const header = document.createElement("header");
    header.className = "print-header";

    const h1 = document.createElement("h1");
    h1.textContent = title;
    header.appendChild(h1);

    const studentRow = document.createElement("div");
    studentRow.className = "print-student-row";
    if (history) {
      const correctCount = history.filter((h) => h.isCorrect).length;
      const pct = Math.round((correctCount / questions.length) * 100);
      const scoreEl = document.createElement("span");
      scoreEl.textContent = `Score: ${correctCount} / ${questions.length} (${pct}%)`;
      const dateEl = document.createElement("span");
      dateEl.textContent = `Date: ${new Date().toLocaleDateString()}`;
      studentRow.append(scoreEl, dateEl);
    } else {
      const nameEl = document.createElement("span");
      nameEl.textContent = "Name: ___________________________";
      const dateEl = document.createElement("span");
      dateEl.textContent = "Date: ______________";
      const scoreEl = document.createElement("span");
      scoreEl.textContent = `Score: _____ / ${questions.length}`;
      studentRow.append(nameEl, dateEl, scoreEl);
    }
    header.appendChild(studentRow);
    bodyCell.appendChild(header);

    // Questions section
    const questionsSection = document.createElement("div");
    questionsSection.className = "print-questions-columns";
    questions.forEach((q, idx) => {
      const block = document.createElement("article");
      block.className = "print-question";

      const text = document.createElement("p");
      text.className = "print-q-text";
      text.textContent = `${idx + 1}. ${q.question}`;

      block.appendChild(text);

      if (q.figureSvg) {
        const fig = document.createElement("div");
        fig.className = "print-q-figure";
        fig.innerHTML = q.figureSvg;
        block.appendChild(fig);
      }

      const optList = document.createElement("ul");
      optList.className = "print-options";
      q.options.forEach((opt, optIdx) => {
        const li = document.createElement("li");
        li.textContent = `(${LETTERS[optIdx]}) ${opt}`;
        optList.appendChild(li);
      });

      block.appendChild(optList);
      questionsSection.appendChild(block);
    });
    bodyCell.appendChild(questionsSection);

    // Answer Key & Explanations (starts on a new page)
    const keySection = document.createElement("section");
    keySection.className = "print-answer-key";

    const keyHeading = document.createElement("h2");
    keyHeading.textContent = history ? "Results & Explanations" : "Answer Key & Explanations";
    keySection.appendChild(keyHeading);

    questions.forEach((q, idx) => {
      const item = document.createElement("div");
      item.className = "print-answer-item";

      const line = document.createElement("strong");
      const correctStr = `${LETTERS[q.answer]}. ${q.options[q.answer]}`;
      if (history && history[idx]) {
        const entry = history[idx];
        const status = entry.isCorrect ? "✓ Correct" : "✕ Incorrect";
        const yours = `${LETTERS[entry.selectedIndex]}. ${q.options[entry.selectedIndex]}`;
        line.textContent = entry.isCorrect
          ? `${idx + 1}. ${status} — ${correctStr}`
          : `${idx + 1}. ${status} — Your answer: ${yours} | Correct: ${correctStr}`;
      } else {
        line.textContent = `${idx + 1}. ${correctStr}`;
      }

      const expl = document.createElement("p");
      expl.textContent = q.explanation;

      item.append(line, expl);
      keySection.appendChild(item);
    });
    bodyCell.appendChild(keySection);

    const originalTitle = document.title;
    const fileSlug = title
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    document.title = fileSlug || "NCERT-Quiz";

    const restoreTitle = () => {
      document.title = originalTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };
    window.addEventListener("afterprint", restoreTitle);
    window.print();
    setTimeout(restoreTitle, 1000);
  }

  // Printable Test Analysis PDF (overall stats, chapter-wise weak/strong, time, confidence, mistakes)
  function downloadAnalysisAsPdf({ title, history }) {
    if (!history || history.length === 0) return;

    printSheet.textContent = "";

    const pageTable = document.createElement("table");
    pageTable.className = "print-page-table";

    const makeSpacerSection = (tag) => {
      const sec = document.createElement(tag);
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      const div = document.createElement("div");
      div.className = "print-page-spacer";
      td.appendChild(div);
      tr.appendChild(td);
      sec.appendChild(tr);
      return sec;
    };

    const tbody = document.createElement("tbody");
    const bodyRow = document.createElement("tr");
    const bodyCell = document.createElement("td");
    bodyRow.appendChild(bodyCell);
    tbody.appendChild(bodyRow);

    pageTable.append(makeSpacerSection("thead"), tbody, makeSpacerSection("tfoot"));
    printSheet.appendChild(pageTable);

    const analysis = computeAnalysis(history);

    // Header
    const header = document.createElement("header");
    header.className = "print-header";
    const h1 = document.createElement("h1");
    h1.textContent = title;
    const row = document.createElement("div");
    row.className = "print-student-row";
    const dateSpan = document.createElement("span");
    dateSpan.textContent = `Date: ${new Date().toLocaleDateString()}`;
    const remarkSpan = document.createElement("span");
    remarkSpan.textContent = getFeedbackMessage(analysis.accuracy);
    row.append(remarkSpan, dateSpan);
    header.append(h1, row);
    bodyCell.appendChild(header);

    // Summary stats grid
    const statsGrid = document.createElement("div");
    statsGrid.className = "print-summary-grid";
    [
      { label: "Score", value: `${analysis.correctCount} / ${analysis.total}` },
      { label: "Accuracy", value: `${analysis.accuracy}%` },
      { label: "Total Time", value: formatDuration(analysis.totalTimeSec) },
      { label: "Avg / Question", value: formatDuration(analysis.avgTimeSec) }
    ].forEach((stat) => {
      const box = document.createElement("div");
      box.className = "print-stat-box";
      const val = document.createElement("span");
      val.className = "print-stat-value";
      val.textContent = stat.value;
      const lbl = document.createElement("span");
      lbl.className = "print-stat-label";
      lbl.textContent = stat.label;
      box.append(val, lbl);
      statsGrid.appendChild(box);
    });
    bodyCell.appendChild(statsGrid);

    // Chapter-wise Strong / Weak Breakdown
    const chHeading = document.createElement("h2");
    chHeading.className = "print-section-title";
    chHeading.textContent = "Chapter-wise Performance (Strong vs Weak)";
    bodyCell.appendChild(chHeading);

    const table = document.createElement("table");
    table.className = "print-analysis-table";
    const thRow = document.createElement("tr");
    ["Chapter", "Score", "Accuracy", "Avg Time", "Status"].forEach((text) => {
      const th = document.createElement("th");
      th.textContent = text;
      thRow.appendChild(th);
    });
    const tHead = document.createElement("thead");
    tHead.appendChild(thRow);
    const tBody = document.createElement("tbody");

    analysis.chapters.forEach((stat) => {
      const tr = document.createElement("tr");
      [
        stat.chapter,
        `${stat.correct} / ${stat.total}`,
        `${stat.accuracy}%`,
        formatDuration(stat.avgTimeSec),
        stat.status
      ].forEach((val) => {
        const td = document.createElement("td");
        td.textContent = val;
        tr.appendChild(td);
      });
      tBody.appendChild(tr);
    });
    table.append(tHead, tBody);
    bodyCell.appendChild(table);

    // Strong & Weak summary box
    const focusBox = document.createElement("div");
    focusBox.className = "print-focus-box";
    const strongText =
      analysis.strongChapters.length > 0
        ? analysis.strongChapters.map((c) => `${c.chapter} (${c.accuracy}%)`).join(", ")
        : "None yet";
    const weakText =
      analysis.weakChapters.length > 0
        ? analysis.weakChapters.map((c) => `${c.chapter} (${c.accuracy}%)`).join(", ")
        : "None — great job!";
    focusBox.textContent = `Strong Chapters (≥80%): ${strongText}  |  Weak Chapters (<60%): ${weakText}`;
    bodyCell.appendChild(focusBox);

    // Comparison vs previous test
    const cmpHeading = document.createElement("h2");
    cmpHeading.className = "print-section-title";
    cmpHeading.textContent = "Progress vs Previous Test";
    bodyCell.appendChild(cmpHeading);

    const cmpBox = document.createElement("div");
    cmpBox.className = "print-focus-box";
    formatComparisonLines(analysis, state.previousAnalysis).forEach((line) => {
      const p = document.createElement("p");
      p.style.margin = "0 0 0.2rem";
      p.textContent = `• ${line}`;
      cmpBox.appendChild(p);
    });
    bodyCell.appendChild(cmpBox);

    // Confidence Calibration table
    const confHeading = document.createElement("h2");
    confHeading.className = "print-section-title";
    confHeading.textContent = `Behavioral Confidence & Time Insights (Avg Confidence: ${analysis.avgConfidenceScore}%)`;
    bodyCell.appendChild(confHeading);

    const confTable = document.createElement("table");
    confTable.className = "print-analysis-table";
    const cHeadRow = document.createElement("tr");
    ["Confidence Level", "Questions", "Correct", "Accuracy"].forEach((text) => {
      const th = document.createElement("th");
      th.textContent = text;
      cHeadRow.appendChild(th);
    });
    const cHead = document.createElement("thead");
    cHead.appendChild(cHeadRow);
    const cBody = document.createElement("tbody");
    analysis.confidenceStats.forEach((c) => {
      const tr = document.createElement("tr");
      [
        c.level,
        String(c.total),
        String(c.correct),
        c.accuracy === null ? "—" : `${c.accuracy}%`
      ].forEach((val) => {
        const td = document.createElement("td");
        td.textContent = val;
        tr.appendChild(td);
      });
      cBody.appendChild(tr);
    });
    confTable.append(cHead, cBody);
    bodyCell.appendChild(confTable);

    if (analysis.overconfidentMistakes > 0 || analysis.hesitantCorrect > 0) {
      const note = document.createElement("div");
      note.className = "print-focus-box";
      const parts = [];
      if (analysis.overconfidentMistakes > 0) {
        parts.push(
          `Overconfident mistakes (High confidence, wrong): ${analysis.overconfidentMistakes}`
        );
      }
      if (analysis.hesitantCorrect > 0) {
        parts.push(
          `Hesitant correct answers (Low confidence, right): ${analysis.hesitantCorrect}`
        );
      }
      note.textContent = parts.join("  |  ");
      bodyCell.appendChild(note);
    }

    // Mistakes review
    const mistakes = history
      .map((entry, idx) => ({ ...entry, num: idx + 1 }))
      .filter((entry) => !entry.isCorrect);

    const mHeading = document.createElement("h2");
    mHeading.className = "print-section-title";
    mHeading.textContent =
      mistakes.length > 0
        ? `Incorrect Questions Review (${mistakes.length})`
        : "Incorrect Questions Review";
    bodyCell.appendChild(mHeading);

    if (mistakes.length === 0) {
      const p = document.createElement("p");
      p.textContent = "No mistakes — every question was answered correctly!";
      bodyCell.appendChild(p);
    } else {
      mistakes.forEach((entry) => {
        const q = entry.question;
        const item = document.createElement("div");
        item.className = "print-answer-item";

        const qLine = document.createElement("strong");
        qLine.textContent = `Q${entry.num}. ${q.question} [${formatDuration(entry.timeSec)} • ${entry.confidence} confidence]`;

        const ansLine = document.createElement("p");
        const yours = `${LETTERS[entry.selectedIndex]}. ${q.options[entry.selectedIndex]}`;
        const right = `${LETTERS[q.answer]}. ${q.options[q.answer]}`;
        ansLine.textContent = `Your answer: ${yours}  |  Correct answer: ${right}`;

        const explLine = document.createElement("p");
        explLine.textContent = `Explanation: ${q.explanation}`;

        item.append(qLine, ansLine, explLine);
        bodyCell.appendChild(item);
      });
    }

    const originalTitle = document.title;
    const fileSlug = title.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    document.title = fileSlug || "NCERT-Test-Analysis";

    const restoreTitle = () => {
      document.title = originalTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };
    window.addEventListener("afterprint", restoreTitle);
    window.print();
    setTimeout(restoreTitle, 1000);
  }

  // CSV Export (RFC-4180 + UTF-8 BOM for Excel symbol compatibility)
  function escapeCsvCell(value) {
    const str = String(value ?? "");
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function downloadQuizAsCsv({ title, questions, history = null }) {
    if (!questions || questions.length === 0) return;

    const headers = history
      ? [
          "No.",
          "Class",
          "Chapter",
          "Question",
          "Option A",
          "Option B",
          "Option C",
          "Option D",
          "Your Answer",
          "Correct Answer",
          "Status",
          "Time (s)",
          "Confidence",
          "Explanation"
        ]
      : [
          "No.",
          "Class",
          "Chapter",
          "Question",
          "Option A",
          "Option B",
          "Option C",
          "Option D",
          "Correct Answer",
          "Explanation"
        ];

    const rows = [headers];
    questions.forEach((q, idx) => {
      const correctText = `${LETTERS[q.answer]}. ${q.options[q.answer]}`;
      const baseRow = [
        idx + 1,
        q.classLevel,
        q.chapter,
        q.question,
        q.options[0] ?? "",
        q.options[1] ?? "",
        q.options[2] ?? "",
        q.options[3] ?? ""
      ];

      if (history && history[idx]) {
        const entry = history[idx];
        const yourText = `${LETTERS[entry.selectedIndex]}. ${q.options[entry.selectedIndex]}`;
        rows.push([
          ...baseRow,
          yourText,
          correctText,
          entry.isCorrect ? "Correct" : "Incorrect",
          Math.round(entry.timeSec || 0),
          entry.confidence || "Medium",
          q.explanation
        ]);
      } else {
        rows.push([...baseRow, correctText, q.explanation]);
      }
    });

    const csvString =
      "\uFEFF" + rows.map((row) => row.map(escapeCsvCell).join(",")).join("\r\n");

    const fileSlug = title
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${fileSlug || "NCERT-Quiz"}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function startMixedQuiz() {
    const enabledSubjects = NCERT_SUBJECTS.filter((s) => s.enabled !== false);
    const enabledSubjectIds = new Set(enabledSubjects.map((s) => s.id));
    const subjectNameMap = Object.fromEntries(enabledSubjects.map((s) => [s.id, s.name]));
    const staticPool = enabledSubjects.flatMap((subject) =>
      filterQuestions(subject.questions).map((q) => ({
        ...q,
        subjectName: subject.name
      }))
    );
    const dynamicPool = generateFromTemplates(null, subjectNameMap).filter((q) =>
      enabledSubjectIds.has(
        Object.keys(subjectNameMap).find((id) => subjectNameMap[id] === q.subjectName)
      )
    );
    const allPool = [...staticPool, ...dynamicPool];
    if (allPool.length === 0) return;
    const selected = shuffle(allPool).slice(0, 10);
    state.selectedChapters = [];
    beginQuiz("mixed", `✨ Mixed NCERT Quiz${getClassSuffix()}`, selected);
  }

  function beginQuiz(subjectId, subjectLabel, questions) {
    state.activeSubjectId = subjectId;
    state.activeSubjectName = subjectLabel;
    state.questions = questions;
    state.selectedAnswers = new Array(questions.length).fill(null);
    state.optionChanges = new Array(questions.length).fill(0);
    state.visitCounts = new Array(questions.length).fill(0);
    state.questionTimes = new Array(questions.length).fill(0);
    state.currentIndex = 0;
    state.score = 0;
    state.history = [];
    state.previousAnalysis = null;
    state.showWrongOnly = false;

    quitBtn.textContent = "← Back";
    quizSubjectBadge.textContent = state.activeSubjectName;
    showView("quiz");
    renderQuestion();
  }

  // Render Current Question
  function getAnsweredCount() {
    return state.selectedAnswers.filter((ans) => ans !== null).length;
  }

  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    const total = state.questions.length;
    const chosen = state.selectedAnswers[state.currentIndex];
    const answeredCount = getAnsweredCount();
    state.visitCounts[state.currentIndex] += 1;

    quizScoreLive.textContent = `Answered: ${answeredCount} / ${total}`;
    questionCounter.textContent = `Question ${state.currentIndex + 1} of ${total}`;
    const subjectPrefix = q.subjectName ? `${q.subjectName} • ` : "";
    chapterTag.textContent = `${subjectPrefix}${q.classLevel} • ${q.chapter}`;
    if (q.isDynamic) {
      const chip = document.createElement("span");
      chip.className = "dynamic-chip";
      chip.textContent = "⚡ Dynamic";
      chapterTag.appendChild(chip);
    }

    const progressPct = Math.round((answeredCount / total) * 100);
    progressFill.style.width = `${progressPct}%`;
    progressBar.setAttribute("aria-valuenow", String(progressPct));

    questionText.textContent = q.question;
    if (q.figureSvg) {
      questionFigure.innerHTML = q.figureSvg;
      questionFigure.classList.remove("hidden");
    } else {
      questionFigure.textContent = "";
      questionFigure.classList.add("hidden");
    }
    optionsList.textContent = "";

    q.options.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      if (chosen === idx) btn.classList.add("selected");
      btn.dataset.index = String(idx);

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[idx];

      const text = document.createElement("span");
      text.className = "option-text";
      text.textContent = optionText;

      const mark = document.createElement("span");
      mark.className = "option-mark";
      mark.setAttribute("aria-hidden", "true");
      if (chosen === idx) mark.textContent = "●";

      btn.append(letter, text, mark);
      btn.addEventListener("click", () => handleAnswer(idx));
      optionsList.appendChild(btn);
    });

    feedbackBox.className = "feedback-box hidden";
    prevBtn.disabled = state.currentIndex === 0;
    const isLast = state.currentIndex === total - 1;
    nextBtn.textContent = isLast ? "Submit Quiz ✓" : "Next Question →";
    nextBtn.disabled = isLast ? answeredCount < total : chosen === null;
    startQuestionTimer();
  }

  function handleAnswer(selectedIndex) {
    const prev = state.selectedAnswers[state.currentIndex];
    if (prev !== null && prev !== selectedIndex) {
      state.optionChanges[state.currentIndex] += 1;
    }
    state.selectedAnswers[state.currentIndex] = selectedIndex;

    const total = state.questions.length;
    const answeredCount = getAnsweredCount();
    quizScoreLive.textContent = `Answered: ${answeredCount} / ${total}`;

    const buttons = optionsList.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      const isSelected = idx === selectedIndex;
      btn.classList.toggle("selected", isSelected);
      const mark = btn.querySelector(".option-mark");
      mark.textContent = isSelected ? "●" : "";
    });

    const completedPct = Math.round((answeredCount / total) * 100);
    progressFill.style.width = `${completedPct}%`;
    progressBar.setAttribute("aria-valuenow", String(completedPct));

    const isLast = state.currentIndex === total - 1;
    nextBtn.disabled = isLast ? answeredCount < total : false;
  }

  function submitQuiz() {
    recordCurrentQuestionTime();
    stopQuestionTimer();
    const totalTime = state.questionTimes.reduce((s, t) => s + t, 0);
    const avgTime = state.questions.length > 0 ? totalTime / state.questions.length : 15;

    state.score = 0;
    state.history = state.questions.map((q, idx) => {
      const selectedIndex = state.selectedAnswers[idx];
      const isCorrect = selectedIndex === q.answer;
      if (isCorrect) state.score += 1;
      const timeSec = state.questionTimes[idx] || 0;
      const optionChanges = state.optionChanges[idx] || 0;
      const revisits = Math.max(0, (state.visitCounts[idx] || 1) - 1);
      const { level, score } = inferConfidence(timeSec, optionChanges, revisits, avgTime);
      return {
        question: q,
        selectedIndex,
        isCorrect,
        timeSec,
        optionChanges,
        revisits,
        confidence: level,
        confidenceScore: score
      };
    });

    const currentAnalysis = computeAnalysis(state.history);
    state.previousAnalysis = saveAndGetPreviousAnalysis(state.activeSubjectId, currentAnalysis);
    showResults();
  }

  function advanceQuiz() {
    const isLast = state.currentIndex === state.questions.length - 1;
    if (isLast) {
      if (getAnsweredCount() === state.questions.length) {
        submitQuiz();
      }
      return;
    }
    if (state.selectedAnswers[state.currentIndex] === null) return;
    recordCurrentQuestionTime();
    state.currentIndex += 1;
    renderQuestion();
  }

  function goToPreviousQuestion() {
    if (state.currentIndex === 0) return;
    recordCurrentQuestionTime();
    state.currentIndex -= 1;
    renderQuestion();
  }

  // Results View
  function getFeedbackMessage(percent) {
    if (percent === 100) return "Perfect score! You've mastered these NCERT concepts.";
    if (percent >= 80) return "Great job! Strong grasp of the textbook fundamentals.";
    if (percent >= 50) return "Good effort! Review the missed chapters below to level up.";
    return "Keep practicing! Reading the NCERT explanations below will help.";
  }

  function showResults() {
    const total = state.questions.length;
    const percent = Math.round((state.score / total) * 100);
    const { best, isNewBest } = saveBestScore(
      getScoreKey(state.activeSubjectId, state.selectedChapters),
      percent
    );

    resultsSubject.textContent = state.activeSubjectName;
    finalPercent.textContent = `${percent}%`;
    finalFraction.textContent = `${state.score} / ${total}`;
    resultsMessage.textContent = getFeedbackMessage(percent);
    bestScoreNote.textContent = isNewBest
      ? `🎉 New personal best for this quiz (${best}%)!`
      : `Personal best: ${best}%`;

    retryBtn.textContent = "Retry Quiz";
    resultsChaptersBtn.classList.toggle("hidden", state.activeSubjectId === "mixed");

    const wrongCount = state.history.filter((h) => !h.isCorrect).length;
    toggleWrongBtn.classList.toggle("hidden", wrongCount === 0);
    toggleWrongBtn.textContent = "Show Incorrect Only";
    state.showWrongOnly = false;

    renderAnalysisPanel();
    renderReviewList();
    renderSubjects();
    showView("results");
  }

  function renderAnalysisPanel() {
    const analysis = computeAnalysis(state.history);

    analysisStats.textContent = "";
    [
      { value: formatDuration(analysis.totalTimeSec), label: "Total Time" },
      { value: formatDuration(analysis.avgTimeSec), label: "Avg / Question" },
      { value: `${analysis.avgConfidenceScore}%`, label: "Inferred Confidence" },
      { value: `${analysis.strongChapters.length} / ${analysis.weakChapters.length}`, label: "Strong / Weak Ch." }
    ].forEach((s) => {
      const card = document.createElement("div");
      card.className = "analysis-stat";
      const val = document.createElement("strong");
      val.textContent = s.value;
      const lbl = document.createElement("span");
      lbl.textContent = s.label;
      card.append(val, lbl);
      analysisStats.appendChild(card);
    });

    analysisChapters.textContent = "";
    analysis.chapters.forEach((ch) => {
      const row = document.createElement("div");
      row.className = "analysis-chapter-row";

      const left = document.createElement("span");
      left.textContent = `${ch.chapter} — ${ch.correct}/${ch.total} (${ch.accuracy}%) • Avg ${formatDuration(ch.avgTimeSec)}`;

      const tag = document.createElement("span");
      const cls = ch.status === "Strong" ? "strong" : ch.status === "Weak" ? "weak" : "practice";
      tag.className = `status-tag ${cls}`;
      tag.textContent = ch.status;

      row.append(left, tag);
      analysisChapters.appendChild(row);
    });

    analysisInsights.textContent = "";
    formatComparisonLines(analysis, state.previousAnalysis).forEach((line) => {
      const p = document.createElement("p");
      p.textContent = `📈 ${line}`;
      analysisInsights.appendChild(p);
    });
    const confSummary = analysis.confidenceStats
      .filter((c) => c.total > 0)
      .map((c) => `${c.level}: ${c.accuracy}% (${c.correct}/${c.total})`)
      .join(" • ");
    if (confSummary) {
      const p = document.createElement("p");
      p.textContent = `Confidence calibration (inferred from time, option switches & revisits) — ${confSummary}`;
      analysisInsights.appendChild(p);
    }
    if (analysis.overconfidentMistakes > 0) {
      const p = document.createElement("p");
      p.textContent = `⚠ Overconfident mistakes (High confidence, wrong): ${analysis.overconfidentMistakes}`;
      analysisInsights.appendChild(p);
    }
    if (analysis.hesitantCorrect > 0) {
      const p = document.createElement("p");
      p.textContent = `💡 Hesitant correct answers (Low confidence, right): ${analysis.hesitantCorrect}`;
      analysisInsights.appendChild(p);
    }
  }

  function renderReviewList() {
    reviewList.textContent = "";
    const items = state.showWrongOnly
      ? state.history.filter((entry) => !entry.isCorrect)
      : state.history;

    items.forEach((entry, idx) => {
      const { question: q, selectedIndex, isCorrect } = entry;
      const item = document.createElement("article");
      item.className = `review-item ${isCorrect ? "correct" : "wrong"}`;

      const meta = document.createElement("div");
      meta.className = "review-item-meta";
      const subjectPrefix = q.subjectName ? `${q.subjectName} • ` : "";
      meta.textContent = `${isCorrect ? "✓ Correct" : "✕ Incorrect"} • ${formatDuration(entry.timeSec)} • ${entry.confidence} confidence • ${subjectPrefix}${q.classLevel} — ${q.chapter}`;

      const heading = document.createElement("h3");
      heading.textContent = `${idx + 1}. ${q.question}`;

      item.append(meta, heading);

      if (q.figureSvg) {
        const fig = document.createElement("div");
        fig.className = "review-figure";
        fig.innerHTML = q.figureSvg;
        item.appendChild(fig);
      }

      const answers = document.createElement("p");
      answers.className = "review-answers";
      if (isCorrect) {
        answers.textContent = `Your answer: ${q.options[selectedIndex]}`;
      } else {
        answers.textContent = `Your answer: ${q.options[selectedIndex]}  |  Correct answer: ${q.options[q.answer]}`;
      }

      const expl = document.createElement("p");
      expl.className = "review-explanation";
      expl.textContent = q.explanation;

      item.append(answers, expl);
      reviewList.appendChild(item);
    });
  }

  // Event Listeners
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      state.selectedClass = btn.dataset.class;
      renderSubjects();
    });
  });

  startMixedBtn.addEventListener("click", startMixedQuiz);
  prevBtn.addEventListener("click", goToPreviousQuestion);
  nextBtn.addEventListener("click", advanceQuiz);

  const goHome = () => {
    renderSubjects();
    showView("home");
  };

  const goProductHome = () => {
    if (isDesktopApp) {
      goHome();
      return;
    }
    configureProductLandingPage();
    showView("product");
  };

  if (profileBadge && profileDropdown) {
    profileBadge.addEventListener("click", () => {
      const isHidden = profileDropdown.classList.contains("hidden");
      setProfileMenuOpen(isHidden);
    });

    document.addEventListener("click", (event) => {
      if (profileCorner && !profileCorner.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
      }
    });
  }

  if (loginUploadBtn && profileUploadInput) {
    loginUploadBtn.addEventListener("click", () => {
      profileUploadInput.value = "";
      profileUploadInput.click();
    });
    profileUploadInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (file) handleProfileUpload(file);
    });
  }

  if (saveDataBtn) saveDataBtn.addEventListener("click", downloadUserData);
  if (resultsSaveDataBtn) resultsSaveDataBtn.addEventListener("click", downloadUserData);

  if (brandBtn) brandBtn.addEventListener("click", goProductHome);
  if (navProductBtn) navProductBtn.addEventListener("click", goProductHome);
  if (navWebModeBtn) navWebModeBtn.addEventListener("click", goHome);
  if (enterWebModeBtn) enterWebModeBtn.addEventListener("click", goHome);
  if (cardEnterWebBtn) cardEnterWebBtn.addEventListener("click", goHome);
  if (backToProductBtn) backToProductBtn.addEventListener("click", goProductHome);
  chaptersBackBtn.addEventListener("click", goHome);
  chaptersHomeBtn.addEventListener("click", goHome);
  quizHomeBtn.addEventListener("click", goHome);
  resultsHomeTopBtn.addEventListener("click", goHome);
  homeBtn.addEventListener("click", goHome);

  const goBackFromQuizOrResults = () => {
    if (state.activeSubjectId && state.activeSubjectId !== "mixed") {
      openSubjectChapters(state.activeSubjectId, true);
    } else {
      goHome();
    }
  };

  quitBtn.addEventListener("click", goBackFromQuizOrResults);
  resultsBackBtn.addEventListener("click", goBackFromQuizOrResults);

  selectAllChaptersBtn.addEventListener("click", () => {
    chapterChecklist.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.checked = true;
    });
    updateSetupSummary();
  });

  clearAllChaptersBtn.addEventListener("click", () => {
    chapterChecklist.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.checked = false;
    });
    updateSetupSummary();
  });

  questionCountInput.addEventListener("input", updateSetupSummary);

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const max = Number(questionCountInput.max) || 50;
      const target = Math.min(Number(btn.dataset.count), max);
      questionCountInput.value = String(target);
      updateSetupSummary();
    });
  });

  quizSetupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const chosen = getCheckedChapterNames();
    const max = Number(questionCountInput.max) || 50;
    const count = Math.min(Math.max(1, Number(questionCountInput.value) || 1), max);
    if (state.activeSubjectId && chosen.length > 0) {
      startCustomSubjectQuiz(state.activeSubjectId, chosen, count);
    }
  });

  downloadSetupPdfBtn.addEventListener("click", () => {
    const chosen = getCheckedChapterNames();
    const max = Number(questionCountInput.max) || 50;
    const count = Math.min(Math.max(1, Number(questionCountInput.value) || 1), max);
    if (!state.activeSubjectId || chosen.length === 0) return;

    state.selectedChapters = [...chosen];
    state.questionCount = count;
    const built = buildCustomQuizData(state.activeSubjectId, chosen, count);
    if (!built) return;

    downloadQuizAsPdf({
      title: built.plainTitle,
      subtitle: `${built.questions.length} Questions • NCERT Practice Worksheet`,
      questions: built.questions
    });
  });

  downloadSetupCsvBtn.addEventListener("click", () => {
    const chosen = getCheckedChapterNames();
    const max = Number(questionCountInput.max) || 50;
    const count = Math.min(Math.max(1, Number(questionCountInput.value) || 1), max);
    if (!state.activeSubjectId || chosen.length === 0) return;

    state.selectedChapters = [...chosen];
    state.questionCount = count;
    const built = buildCustomQuizData(state.activeSubjectId, chosen, count);
    if (!built) return;

    downloadQuizAsCsv({
      title: built.plainTitle,
      questions: built.questions
    });
  });

  downloadQuizPdfBtn.addEventListener("click", () => {
    if (state.questions.length === 0) return;
    downloadQuizAsPdf({
      title: `NCERT Quiz — ${state.activeSubjectName.replace(/^[^\w]+/, "")}`,
      subtitle: `${state.questions.length} Questions • NCERT Practice Worksheet`,
      questions: state.questions
    });
  });

  downloadQuizCsvBtn.addEventListener("click", () => {
    if (state.questions.length === 0) return;
    downloadQuizAsCsv({
      title: `NCERT Quiz — ${state.activeSubjectName.replace(/^[^\w]+/, "")}`,
      questions: state.questions
    });
  });

  downloadAnalysisPdfBtn.addEventListener("click", () => {
    if (state.history.length === 0) return;
    downloadAnalysisAsPdf({
      title: `Test Analysis — ${state.activeSubjectName.replace(/^[^\w]+/, "")}`,
      history: state.history
    });
  });

  downloadResultsPdfBtn.addEventListener("click", () => {
    if (state.questions.length === 0) return;
    downloadQuizAsPdf({
      title: `NCERT Quiz Report — ${state.activeSubjectName.replace(/^[^\w]+/, "")}`,
      subtitle: `${state.questions.length} Questions • Completed Quiz Report`,
      questions: state.questions,
      history: state.history
    });
  });

  downloadResultsCsvBtn.addEventListener("click", () => {
    if (state.questions.length === 0) return;
    downloadQuizAsCsv({
      title: `NCERT Quiz Report — ${state.activeSubjectName.replace(/^[^\w]+/, "")}`,
      questions: state.questions,
      history: state.history
    });
  });

  resultsChaptersBtn.addEventListener("click", () => {
    if (state.activeSubjectId && state.activeSubjectId !== "mixed") {
      openSubjectChapters(state.activeSubjectId, true);
    }
  });

  retryBtn.addEventListener("click", () => {
    if (state.activeSubjectId === "mixed") {
      startMixedQuiz();
    } else if (state.activeSubjectId && state.selectedChapters.length > 0) {
      startCustomSubjectQuiz(state.activeSubjectId, state.selectedChapters, state.questionCount);
    }
  });

  toggleWrongBtn.addEventListener("click", () => {
    state.showWrongOnly = !state.showWrongOnly;
    toggleWrongBtn.textContent = state.showWrongOnly ? "Show All Questions" : "Show Incorrect Only";
    renderReviewList();
  });

  // Keyboard shortcuts during quiz
  document.addEventListener("keydown", (event) => {
    if (views.quiz.classList.contains("hidden")) return;

    const keyIndex = ["1", "2", "3", "4"].indexOf(event.key);
    if (keyIndex !== -1) {
      const btn = optionsList.querySelector(`.option-btn[data-index="${keyIndex}"]`);
      if (btn) btn.click();
    } else if (event.key === "Enter" && !nextBtn.disabled && document.activeElement !== nextBtn) {
      advanceQuiz();
    }
  });

  function loadScript(src) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = () => {
        console.warn(`Failed to load chapter file: ${src}`);
        resolve();
      };
      document.head.appendChild(script);
    });
  }

  if (addProfileBtn) {
    addProfileBtn.addEventListener("click", () => {
      openProfileModal("add");
    });
  }

  if (profileModalCancelBtn) {
    profileModalCancelBtn.addEventListener("click", closeProfileModal);
  }

  if (profileModal) {
    profileModal.addEventListener("click", (event) => {
      if (event.target === profileModal && profileModalMode !== "onboarding") {
        closeProfileModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        !profileModal.classList.contains("hidden") &&
        profileModalMode !== "onboarding"
      ) {
        closeProfileModal();
      }
    });
  }

  if (profileModalForm && profileNameInput) {
    profileModalForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const rawName = profileNameInput.value.trim();
      if (!rawName) {
        if (profileModalError) {
          profileModalError.textContent = "Please enter your name.";
          profileModalError.classList.remove("hidden");
        }
        profileNameInput.focus();
        return;
      }

      try {
        await window.NCERTDesktop.createProfile(rawName);
        if (profileModal) profileModal.classList.add("hidden");
        initTheme();
        updateProfileUI(`Signed in as ${rawName}. Progress is auto-saved locally.`);
        renderDesktopProfiles();
        renderSubjects();
        showView("home");
      } catch (err) {
        if (profileModalError) {
          profileModalError.textContent =
            err && err.message ? err.message : "Could not create profile.";
          profileModalError.classList.remove("hidden");
        }
      }
    });
  }

  async function init() {
    let desktopInfo = null;
    if (isDesktopApp) {
      desktopInfo = await window.NCERTDesktop.initDesktop();
      configureDesktopProfileUI();
    }
    initTheme();
    updateProfileUI();

    let loadedExternal = false;
    if (isDesktopApp) {
      const result = await window.NCERTDesktop.loadExternalQuestionBank();
      loadedExternal = Boolean(result && result.loadedExternal);
    }

    if (!loadedExternal) {
      const chapterFiles = window.NCERT_CHAPTER_FILES || [];
      await Promise.all(chapterFiles.map(loadScript));
    }

    renderSubjects();
    configureProductLandingPage();

    const params = new URLSearchParams(window.location.search);
    const launchWebDirectly =
      isDesktopApp ||
      params.get("mode") === "web" ||
      window.location.hash === "#web";
    showView(launchWebDirectly ? "home" : "product");

    if (isDesktopApp && desktopInfo && desktopInfo.needsOnboarding) {
      openProfileModal("onboarding");
    }
  }

  init();
})();
