const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const DESKTOP_DIR = __dirname;
const ROOT_DIR = path.resolve(DESKTOP_DIR, "..");
const RESOURCES_DIR = path.join(DESKTOP_DIR, "resources");
const BIN_DIR = path.join(DESKTOP_DIR, "bin");
const DIST_DIR = path.join(DESKTOP_DIR, "dist", "ncert-quiz");
const COMPILED_DIR = path.join(ROOT_DIR, "compiled app");

const QUESTIONBANK_README = `NCERT Quiz - External Question Bank & User Data
===============================================

1. Expanding the Question Bank (questionbank/)
   - Drop any new chapter .js file anywhere inside this folder (for example:
     questionbank/class-9/mathematics/my-new-chapter.js).
   - New .js files are automatically discovered and loaded when the app starts.
   - You can also edit questionbank/registry.js to enable or disable classes
     (Class 6 through Class 10) or subjects, or add new subjects.
   - Chapter files call window.NCERTQuiz.registerChapter({ classLevel, subjectId, chapter, questions, templates }).

2. User Data (userdata/)
   - On first startup, the app asks for your name and creates your profile.
   - All subsequent launches sign you in automatically. You can also add and
     switch between multiple user profiles from the top-right profile menu.
   - Profiles and progress are automatically saved in:
       userdata/profiles.json
       userdata/profiles/<profile-id>.json
   - No manual upload or download is required.
`;

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (entry === ".DS_Store") continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function cleanDirExcept(dir, keepSet = new Set()) {
  fs.mkdirSync(dir, { recursive: true });
  for (const entry of fs.readdirSync(dir)) {
    if (keepSet.has(entry)) continue;
    fs.rmSync(path.join(dir, entry), { recursive: true, force: true });
  }
}

function prepareResources() {
  const neutralinoClient = path.join(RESOURCES_DIR, "neutralino.js");
  if (!fs.existsSync(neutralinoClient)) {
    throw new Error(`Missing ${neutralinoClient}. Run Neutralino client setup first.`);
  }

  cleanDirExcept(RESOURCES_DIR, new Set(["neutralino.js"]));

  // Copy static web assets
  for (const file of ["styles.css", "app.js", "desktop-bridge.js"]) {
    fs.copyFileSync(path.join(ROOT_DIR, file), path.join(RESOURCES_DIR, file));
  }

  // Copy data/ as an internal fallback inside resources.neu
  copyRecursive(path.join(ROOT_DIR, "data"), path.join(RESOURCES_DIR, "data"));

  // Copy index.html and inject neutralino.js before desktop-bridge.js
  const rawHtml = fs.readFileSync(path.join(ROOT_DIR, "index.html"), "utf8");
  const desktopHtml = rawHtml.replace(
    '<script src="desktop-bridge.js"></script>',
    '<script src="neutralino.js"></script>\n  <script src="desktop-bridge.js"></script>'
  );
  if (!desktopHtml.includes('src="neutralino.js"')) {
    throw new Error("Failed to inject neutralino.js into desktop index.html");
  }
  fs.writeFileSync(path.join(RESOURCES_DIR, "index.html"), desktopHtml, "utf8");
}

function ensureBinPermissions() {
  if (!fs.existsSync(BIN_DIR)) {
    throw new Error(`Missing ${BIN_DIR}. Download Neutralino binaries first.`);
  }
  for (const entry of fs.readdirSync(BIN_DIR)) {
    if (!entry.endsWith(".exe") && !entry.endsWith(".dll")) {
      fs.chmodSync(path.join(BIN_DIR, entry), 0o755);
    }
  }
}

function runNeuBuild() {
  const neuBin = path.join(DESKTOP_DIR, "node_modules", ".bin", "neu");
  execFileSync(neuBin, ["build"], {
    cwd: DESKTOP_DIR,
    stdio: "inherit"
  });
}

function populateDistribution(platformDir, binaries, extraFiles = []) {
  cleanDirExcept(platformDir);

  // Copy resources.neu
  fs.copyFileSync(path.join(DIST_DIR, "resources.neu"), path.join(platformDir, "resources.neu"));

  // Copy platform binaries
  for (const binName of binaries) {
    const src = path.join(DIST_DIR, binName);
    if (!fs.existsSync(src)) {
      console.warn(`Warning: expected binary not found: ${src}`);
      continue;
    }
    const dest = path.join(platformDir, binName);
    fs.copyFileSync(src, dest);
    if (!binName.endsWith(".exe") && !binName.endsWith(".dll")) {
      fs.chmodSync(dest, 0o755);
    }
  }

  // Copy any optional extra files (e.g., WebView2Loader.dll on Windows)
  for (const extraName of extraFiles) {
    const src = path.join(DIST_DIR, extraName);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(platformDir, extraName));
    }
  }

  // Copy external expandable questionbank/ folder
  const qbDir = path.join(platformDir, "questionbank");
  copyRecursive(path.join(ROOT_DIR, "data"), qbDir);
  fs.writeFileSync(path.join(qbDir, "README.txt"), QUESTIONBANK_README, "utf8");

  // Create external userdata/ folder
  const userDataDir = path.join(platformDir, "userdata");
  fs.mkdirSync(userDataDir, { recursive: true });
}

function main() {
  console.log("[1/4] Preparing Neutralinojs resources...");
  prepareResources();

  console.log("[2/4] Setting executable permissions on Neutralinojs binaries...");
  ensureBinPermissions();

  console.log("[3/4] Building Neutralinojs app with neu build...");
  runNeuBuild();

  console.log('[4/4] Packaging distributions into "compiled app/"...');
  populateDistribution(
    path.join(COMPILED_DIR, "mac"),
    ["ncert-quiz-mac_universal", "ncert-quiz-mac_arm64", "ncert-quiz-mac_x64"]
  );
  populateDistribution(
    path.join(COMPILED_DIR, "windows"),
    ["ncert-quiz-win_x64.exe"],
    ["WebView2Loader.dll"]
  );
  populateDistribution(
    path.join(COMPILED_DIR, "linux"),
    ["ncert-quiz-linux_x64", "ncert-quiz-linux_arm64", "ncert-quiz-linux_armhf"]
  );

  console.log("Done! All distributions built into:", COMPILED_DIR);
}

main();
