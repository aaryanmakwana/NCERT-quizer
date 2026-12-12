# 📘 NCERT Quiz

**NCERT Quiz** was built for students who can't easily find a **100% free, ad-free website or study tool** to test their NCERT textbook knowledge without distractions, paywalls, or sign-up walls.

It works directly in any web browser (**Web Mode**) and as a lightweight **100% offline Desktop App** for macOS, Windows, and Linux.

---

## ✨ Purpose & Key Features

- **🧑‍🎓 Self-Quizzing for Students (Free & Ad-Free)**
  - Practice chapter-wise or mixed-subject NCERT MCQs with zero ads, zero trackers, and instant step-by-step explanations.
  - Combines **curated conceptual MCQs**, **labeled SVG diagrams** (cells, tissues, motion graphs, separation setups, force & machine diagrams, coordinate geometry), and **dynamic randomized question generators** so every quiz attempt feels fresh.

- **👩‍🏫 Quiz & Worksheet Generator for Parents & Teachers**
  - Select specific chapters and any custom question count (up to 50 unique questions per test) to generate tailored practice sets for students.
  - Export clean, print-ready **PDF Question Worksheets** (complete with a separate Answer Key & Explanations page) and **Excel-compatible CSV sheets** in one click—before, during, or after a quiz.

- **📊 Smart Student Performance Analysis & Results**
  - Automatically tracks **accuracy**, **per-question & total time**, and **behavioral confidence calibration** (inferred from response pace, option switches, and question revisits—flagging overconfident mistakes and hesitant correct answers).
  - Breaks down **chapter-wise Strong / Needs Practice / Weak status** and compares progress against previous attempts.
  - Exports a dedicated **Test Analysis PDF Report** for students, parents, and teachers to review mistakes together.

- **💻 Web Mode + Offline Desktop App**
  - **Web Mode**: Open in any browser and start practicing immediately, with portable JSON save/restore for student progress.
  - **Desktop App (macOS, Windows, Linux)**: Runs completely offline with multi-user local profiles, automatic progress saving, and an expandable `questionbank/` folder where teachers or students can drop new chapter `.js` files anytime.

---

## 🚀 Getting Started

### 1. Run in Web Mode
Open `index.html` in your browser (or serve the folder with any static server / GitHub Pages) and click **Enter Web Mode →**.

### 2. Install the Offline Desktop App
Pre-built installers are available inside [`compiled app/`](./compiled%20app) (and directly from the Home-Product page):
- **macOS (Apple Silicon & Intel Universal)**: `compiled app/mac/NCERT-Quiz-1.0.0-mac-universal.dmg` or `.pkg`
- **Windows (x64)**: `compiled app/windows/NCERT-Quiz-1.0.0-win-x64-Setup.exe` (or portable `ncert-quiz-win_x64.exe`)
- **Linux (x64 / ARM64)**: `compiled app/linux/ncert-quiz_1.0.0_amd64.deb` or `NCERT-Quiz-1.0.0-linux-installer.sh`

### 3. Rebuild Desktop Bundles & Installers from Source
```bash
./build.sh
```
*(Requires Node.js & npm; outputs updated binaries and installers into `compiled app/`.)*

---

## ➕ Adding New Chapters to the Question Bank

Create a JavaScript file under `data/class-<N>/<subject>/<chapter>.js` (or drop it into `questionbank/` in the desktop app) using `NCERTQuiz.registerChapter(...)` and add its path to `data/manifest.js`:

```js
NCERTQuiz.registerChapter({
  classLevel: "Class 9",
  subjectId: "science",
  chapter: "Ch 2: The Building Block of Life",
  questions: [
    // 1. Multiple Choice (default when `type` is omitted)
    {
      type: "mcq",
      question: "Which organelle is known as the powerhouse of the cell?",
      options: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"],
      answer: 1,
      explanation: "Mitochondria generate cellular energy in the form of ATP."
    },
    // 2. Number (supports decimals, fractions like 3/4, optional `unit` and `tolerance`)
    {
      type: "number",
      question: "How many haploid daughter cells are formed at the end of meiosis?",
      answer: 4,
      unit: "cells",
      explanation: "Meiosis produces 4 haploid (n) daughter cells from one diploid mother cell."
    },
    // 3. Name / Text string (`type: "text"` or `"string"` / `"name"`, case-insensitive by default)
    {
      type: "text",
      question: "Name the scientist who coined the term 'cell' in 1665.",
      answer: "Robert Hooke",
      acceptedAnswers: ["Hooke"],
      explanation: "Robert Hooke observed cork slices under his microscope in 1665."
    },
    // 4. True / False (`type: "true_false"` or `"boolean"`)
    {
      type: "true_false",
      question: "Plant cells have a cellulose cell wall outside the plasma membrane.",
      answer: true,
      explanation: "Plant cells possess a rigid cell wall made chiefly of cellulose."
    },
    // 5. Multi-Select (`type: "multi_select"`, array of correct option indices)
    {
      type: "multi_select",
      question: "Which organelles contain their own DNA and ribosomes?",
      options: ["Mitochondria", "Golgi apparatus", "Plastids", "Lysosomes"],
      answer: [0, 2],
      explanation: "Both mitochondria and plastids contain their own DNA and ribosomes."
    }
  ],
  templates: [
    // Optional dynamic question generator functions: (helpers) => ({ type?, question, options?, answer, explanation, figureSvg? })
  ]
});
```
