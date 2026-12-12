(() => {
  const STORAGE_KEY_SCORES = "ncert_quiz_best_scores_v1";
  const STORAGE_KEY_THEME = "ncert_quiz_theme_v1";
  const STORAGE_KEY_ANALYSIS = "ncert_quiz_analysis_history_v1";
  const STORAGE_KEY_SEEN = "ncert_quiz_seen_generated_v1";
  const STORAGE_KEY_PROFILE = "ncert_quiz_profile_name_v1";

  const isDesktop =
    typeof window !== "undefined" &&
    typeof window.Neutralino !== "undefined" &&
    typeof window.NL_TOKEN !== "undefined";

  function joinPath(...parts) {
    return parts
      .filter((p) => p !== null && p !== undefined && String(p).length > 0)
      .map((p, idx) => {
        const normalized = String(p).replace(/\\/g, "/");
        if (idx === 0) return normalized.replace(/\/+$/, "");
        return normalized.replace(/^\/+|\/+$/g, "");
      })
      .join("/");
  }

  function makeProfileId(name, existingIds = new Set()) {
    const base =
      String(name || "student")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 32) || "student";
    let candidate = base;
    let counter = 2;
    while (existingIds.has(candidate)) {
      candidate = `${base}-${counter}`;
      counter += 1;
    }
    return candidate;
  }

  function runScriptCode(code, label) {
    try {
      const script = document.createElement("script");
      script.textContent = `${code}\n//# sourceURL=${label}`;
      document.head.appendChild(script);
      script.remove();
      return true;
    } catch (err) {
      console.warn(`[Desktop] Failed to execute ${label}:`, err);
      return false;
    }
  }

  async function pathExists(targetPath) {
    try {
      await Neutralino.filesystem.getStats(targetPath);
      return true;
    } catch {
      return false;
    }
  }

  async function ensureDirectory(dirPath) {
    if (await pathExists(dirPath)) return true;
    try {
      await Neutralino.filesystem.createDirectory(dirPath);
      return true;
    } catch {
      return await pathExists(dirPath);
    }
  }

  async function collectJsFilesRecursively(rootDir, currentDir = rootDir, results = []) {
    let entries = [];
    try {
      entries = await Neutralino.filesystem.readDirectory(currentDir);
    } catch (err) {
      console.warn(`[Desktop] Could not read directory ${currentDir}:`, err);
      return results;
    }

    entries.sort((a, b) => a.entry.localeCompare(b.entry));

    for (const item of entries) {
      const name = item.entry;
      if (!name || name === "." || name === ".." || name.startsWith(".")) continue;
      const fullPath = joinPath(currentDir, name);
      if (item.type === "DIRECTORY") {
        await collectJsFilesRecursively(rootDir, fullPath, results);
      } else if (item.type === "FILE" && name.toLowerCase().endsWith(".js")) {
        const relPath = fullPath.slice(rootDir.length + 1);
        results.push({ fullPath, relPath });
      }
    }
    return results;
  }

  function readLocalJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function getCurrentTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_THEME);
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // Ignore
    }
    return "light";
  }

  let initialized = false;
  let userDataDir = "";
  let profilesDir = "";
  let profilesIndexFile = "";
  let questionBankDir = "";
  let userQuestionBankDir = "";
  let profiles = [];
  let activeProfileId = null;
  let saveTimer = null;
  let writeChain = Promise.resolve();

  function getProfileFilePath(profileId) {
    return joinPath(profilesDir, `${profileId}.json`);
  }

  function getActiveProfileMeta() {
    return profiles.find((p) => p.id === activeProfileId) || null;
  }

  function buildActiveProfilePayload() {
    const meta = getActiveProfileMeta();
    let studentName = meta ? meta.name : "";
    if (!studentName) {
      try {
        studentName = localStorage.getItem(STORAGE_KEY_PROFILE) || "Student";
      } catch {
        studentName = "Student";
      }
    }

    return {
      app: "ncert-quiz",
      version: 1,
      id: activeProfileId,
      studentName,
      updatedAt: new Date().toISOString(),
      theme: getCurrentTheme(),
      bestScores: readLocalJson(STORAGE_KEY_SCORES, {}),
      analysisHistory: readLocalJson(STORAGE_KEY_ANALYSIS, {}),
      seenGenerated: readLocalJson(STORAGE_KEY_SEEN, [])
    };
  }

  function applyProfileToLocalStorage(data) {
    try {
      const name =
        data && typeof data.studentName === "string" && data.studentName.trim()
          ? data.studentName.trim()
          : "";
      if (name) localStorage.setItem(STORAGE_KEY_PROFILE, name);
      else localStorage.removeItem(STORAGE_KEY_PROFILE);

      const bestScores =
        data && data.bestScores && typeof data.bestScores === "object" ? data.bestScores : {};
      localStorage.setItem(STORAGE_KEY_SCORES, JSON.stringify(bestScores));

      const analysisHistory =
        data && data.analysisHistory && typeof data.analysisHistory === "object"
          ? data.analysisHistory
          : {};
      localStorage.setItem(STORAGE_KEY_ANALYSIS, JSON.stringify(analysisHistory));

      const seenGenerated =
        data && Array.isArray(data.seenGenerated) ? data.seenGenerated : [];
      localStorage.setItem(STORAGE_KEY_SEEN, JSON.stringify(seenGenerated));

      const theme = data && (data.theme === "dark" || data.theme === "light") ? data.theme : "light";
      localStorage.setItem(STORAGE_KEY_THEME, theme);

      if (window.NCERTQuiz && typeof window.NCERTQuiz.reloadSeenQuestions === "function") {
        window.NCERTQuiz.reloadSeenQuestions();
      }
    } catch (err) {
      console.warn("[Desktop] Failed to hydrate localStorage:", err);
    }
  }

  async function resolveWritableUserDataDir() {
    const appDir = window.NL_PATH || ".";
    const localDir = joinPath(appDir, "userdata");

    if (await ensureDirectory(localDir)) {
      try {
        const probe = joinPath(localDir, ".write_test");
        await Neutralino.filesystem.writeFile(probe, "ok");
        await Neutralino.filesystem.remove(probe);
        return localDir;
      } catch {
        // Fall through to OS app-data directory if appDir is read-only
      }
    }

    try {
      const osDataDir = await Neutralino.os.getPath("data");
      const fallbackRoot = joinPath(osDataDir, "ncert-quiz");
      const fallbackDir = joinPath(fallbackRoot, "userdata");
      await ensureDirectory(fallbackRoot);
      await ensureDirectory(fallbackDir);
      return fallbackDir;
    } catch {
      return localDir;
    }
  }

  async function resolveQuestionBankDir() {
    const appDir = window.NL_PATH || ".";
    const candidates = [
      joinPath(appDir, "questionbank"),
      joinPath(appDir, "..", "Resources", "questionbank"),
      joinPath(appDir, "data")
    ];

    for (const candidate of candidates) {
      if (await pathExists(candidate)) {
        return candidate;
      }
    }
    return "";
  }

  async function resolveUserQuestionBankDir() {
    try {
      const osDataDir = await Neutralino.os.getPath("data");
      const rootDir = joinPath(osDataDir, "ncert-quiz");
      const qbDir = joinPath(rootDir, "questionbank");
      if (userDataDir && userDataDir.startsWith(rootDir)) {
        await ensureDirectory(rootDir);
        await ensureDirectory(qbDir);
        return qbDir;
      }
      if (await pathExists(qbDir)) {
        return qbDir;
      }
    } catch {
      // Ignore if OS data path is unavailable
    }
    return "";
  }

  function enqueueWrite(fn) {
    writeChain = writeChain.then(fn).catch((err) => {
      console.warn("[Desktop] File write error:", err);
    });
    return writeChain;
  }

  async function saveProfilesIndexNow() {
    if (!isDesktop || !profilesIndexFile) return;
    const payload = JSON.stringify(
      {
        version: 1,
        activeProfileId,
        profiles
      },
      null,
      2
    );
    await enqueueWrite(async () => {
      await ensureDirectory(userDataDir);
      await Neutralino.filesystem.writeFile(profilesIndexFile, payload);
    });
  }

  async function saveUserDataNow() {
    if (!isDesktop || !activeProfileId || !profilesDir) return;
    const targetFile = getProfileFilePath(activeProfileId);
    const payload = JSON.stringify(buildActiveProfilePayload(), null, 2);
    await enqueueWrite(async () => {
      await ensureDirectory(profilesDir);
      await Neutralino.filesystem.writeFile(targetFile, payload);
    });
  }

  function scheduleSave() {
    if (!isDesktop || !activeProfileId) return;
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      saveUserDataNow();
    }, 150);
  }

  async function readProfileData(profileId, fallbackName = "Student") {
    const filePath = getProfileFilePath(profileId);
    if (await pathExists(filePath)) {
      try {
        const raw = await Neutralino.filesystem.readFile(filePath);
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            app: "ncert-quiz",
            version: 1,
            id: profileId,
            studentName:
              typeof parsed.studentName === "string" && parsed.studentName.trim()
                ? parsed.studentName.trim()
                : fallbackName,
            theme: parsed.theme === "dark" ? "dark" : "light",
            bestScores:
              parsed.bestScores && typeof parsed.bestScores === "object" ? parsed.bestScores : {},
            analysisHistory:
              parsed.analysisHistory && typeof parsed.analysisHistory === "object"
                ? parsed.analysisHistory
                : {},
            seenGenerated: Array.isArray(parsed.seenGenerated) ? parsed.seenGenerated : []
          };
        }
      } catch (err) {
        console.warn(`[Desktop] Failed to read profile ${profileId}:`, err);
      }
    }

    return {
      app: "ncert-quiz",
      version: 1,
      id: profileId,
      studentName: fallbackName,
      theme: getCurrentTheme(),
      bestScores: {},
      analysisHistory: {},
      seenGenerated: []
    };
  }

  async function migrateLegacyProfileIfNeeded() {
    const legacyFile = joinPath(userDataDir, "profile.json");
    if (!(await pathExists(legacyFile))) return false;

    try {
      const raw = await Neutralino.filesystem.readFile(legacyFile);
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return false;

      const name =
        typeof parsed.studentName === "string" && parsed.studentName.trim()
          ? parsed.studentName.trim()
          : "Student";
      const id = makeProfileId(name);

      profiles = [{ id, name, createdAt: new Date().toISOString() }];
      activeProfileId = id;

      await ensureDirectory(profilesDir);
      await Neutralino.filesystem.writeFile(
        getProfileFilePath(id),
        JSON.stringify(
          {
            app: "ncert-quiz",
            version: 1,
            id,
            studentName: name,
            updatedAt: new Date().toISOString(),
            theme: parsed.theme === "dark" ? "dark" : "light",
            bestScores:
              parsed.bestScores && typeof parsed.bestScores === "object" ? parsed.bestScores : {},
            analysisHistory:
              parsed.analysisHistory && typeof parsed.analysisHistory === "object"
                ? parsed.analysisHistory
                : {},
            seenGenerated: Array.isArray(parsed.seenGenerated) ? parsed.seenGenerated : []
          },
          null,
          2
        )
      );
      await saveProfilesIndexNow();
      try {
        await Neutralino.filesystem.remove(legacyFile);
      } catch {
        // Non-fatal if legacy file cannot be deleted
      }
      return true;
    } catch (err) {
      console.warn("[Desktop] Legacy profile migration failed:", err);
      return false;
    }
  }

  async function createProfile(rawName) {
    const name = String(rawName || "").trim();
    if (!name) {
      throw new Error("Please enter a valid name.");
    }

    // Flush current profile before switching
    if (activeProfileId) {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      await saveUserDataNow();
    }

    const existingIds = new Set(profiles.map((p) => p.id));
    const id = makeProfileId(name, existingIds);
    const meta = {
      id,
      name,
      createdAt: new Date().toISOString()
    };

    profiles.push(meta);
    activeProfileId = id;

    const freshData = {
      app: "ncert-quiz",
      version: 1,
      id,
      studentName: name,
      updatedAt: new Date().toISOString(),
      theme: getCurrentTheme(),
      bestScores: {},
      analysisHistory: {},
      seenGenerated: []
    };

    applyProfileToLocalStorage(freshData);
    await saveProfilesIndexNow();
    await saveUserDataNow();

    return {
      profile: meta,
      data: freshData,
      profiles: [...profiles],
      activeProfileId
    };
  }

  async function switchProfile(profileId) {
    const target = profiles.find((p) => p.id === profileId);
    if (!target) {
      throw new Error("Profile not found.");
    }

    if (profileId === activeProfileId) {
      return {
        profile: target,
        profiles: [...profiles],
        activeProfileId
      };
    }

    // Flush current profile before switching
    if (activeProfileId) {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      await saveUserDataNow();
    }

    activeProfileId = target.id;
    const data = await readProfileData(target.id, target.name);
    applyProfileToLocalStorage(data);
    await saveProfilesIndexNow();

    return {
      profile: target,
      data,
      profiles: [...profiles],
      activeProfileId
    };
  }

  async function initDesktop() {
    if (!isDesktop || initialized) {
      return {
        isDesktop,
        needsOnboarding: isDesktop && profiles.length === 0,
        profiles: [...profiles],
        activeProfileId,
        activeProfile: getActiveProfileMeta(),
        userDataDir,
        questionBankDir
      };
    }

    initialized = true;
    Neutralino.init();

    let isExiting = false;
    async function quitDesktopApp() {
      if (isExiting) return;
      isExiting = true;
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      try {
        await saveUserDataNow();
      } catch {
        // Ignore save errors on exit
      }
      Neutralino.app.exit();
    }

    Neutralino.events.on("windowClose", quitDesktopApp);

    const isMac =
      window.NL_OS === "Darwin" ||
      (typeof navigator !== "undefined" && /Mac/i.test(navigator.platform || ""));

    if (isMac) {
      Neutralino.events.on("mainMenuItemClicked", (evt) => {
        if (evt && evt.detail && evt.detail.id === "quit") {
          quitDesktopApp();
        }
      });

      if (Neutralino.window && typeof Neutralino.window.setMainMenu === "function") {
        Neutralino.window
          .setMainMenu([
            {
              id: "app",
              text: "NCERT Quiz",
              menuItems: [
                { id: "quit", text: "Quit NCERT Quiz", shortcut: "q" }
              ]
            },
            {
              id: "edit",
              text: "Edit",
              menuItems: [
                { id: "cut", text: "Cut", action: "cut:", shortcut: "x" },
                { id: "copy", text: "Copy", action: "copy:", shortcut: "c" },
                { id: "paste", text: "Paste", action: "paste:", shortcut: "v" },
                { id: "selectAll", text: "Select All", action: "selectAll:", shortcut: "a" }
              ]
            }
          ])
          .catch((err) => {
            console.warn("[Desktop] Could not set macOS main menu:", err);
          });
      }

      window.addEventListener(
        "keydown",
        (event) => {
          if (
            event.metaKey &&
            !event.ctrlKey &&
            !event.altKey &&
            (event.key === "q" || event.key === "Q")
          ) {
            event.preventDefault();
            quitDesktopApp();
          }
        },
        true
      );
    }

    userDataDir = await resolveWritableUserDataDir();
    profilesDir = joinPath(userDataDir, "profiles");
    profilesIndexFile = joinPath(userDataDir, "profiles.json");
    questionBankDir = await resolveQuestionBankDir();
    userQuestionBankDir = await resolveUserQuestionBankDir();

    await ensureDirectory(userDataDir);
    await ensureDirectory(profilesDir);

    if (await pathExists(profilesIndexFile)) {
      try {
        const raw = await Neutralino.filesystem.readFile(profilesIndexFile);
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.profiles)) {
          profiles = parsed.profiles.filter(
            (p) => p && typeof p.id === "string" && typeof p.name === "string" && p.name.trim()
          );
          activeProfileId =
            typeof parsed.activeProfileId === "string" &&
            profiles.some((p) => p.id === parsed.activeProfileId)
              ? parsed.activeProfileId
              : profiles[0]
                ? profiles[0].id
                : null;
        }
      } catch (err) {
        console.warn("[Desktop] Could not parse profiles.json:", err);
      }
    } else {
      await migrateLegacyProfileIfNeeded();
    }

    const needsOnboarding = profiles.length === 0;

    if (!needsOnboarding && activeProfileId) {
      const meta = getActiveProfileMeta();
      const data = await readProfileData(activeProfileId, meta ? meta.name : "Student");
      applyProfileToLocalStorage(data);
    } else {
      // Clear any stale webview localStorage until the first profile is created
      applyProfileToLocalStorage({
        studentName: "",
        theme: getCurrentTheme(),
        bestScores: {},
        analysisHistory: {},
        seenGenerated: []
      });
    }

    return {
      isDesktop: true,
      needsOnboarding,
      profiles: [...profiles],
      activeProfileId,
      activeProfile: getActiveProfileMeta(),
      userDataDir,
      questionBankDir
    };
  }

  async function loadExternalQuestionBank() {
    if (!isDesktop || !questionBankDir) {
      return { loadedExternal: false, count: 0 };
    }

    // 1. Load registry.js from user questionbank/ (override) or app questionbank/
    const registryCandidates = [
      userQuestionBankDir ? joinPath(userQuestionBankDir, "registry.js") : "",
      joinPath(questionBankDir, "registry.js")
    ].filter(Boolean);

    for (const registryPath of registryCandidates) {
      if (await pathExists(registryPath)) {
        try {
          const code = await Neutralino.filesystem.readFile(registryPath);
          runScriptCode(code, registryPath);
          break;
        } catch (err) {
          console.warn(`[Desktop] Could not read ${registryPath}:`, err);
        }
      }
    }

    // 2. Load manifest.js from questionbank/ if present to preserve explicit ordering
    const manifestPath = joinPath(questionBankDir, "manifest.js");
    const orderedFiles = [];
    const seenRelPaths = new Set();

    if (await pathExists(manifestPath)) {
      try {
        const code = await Neutralino.filesystem.readFile(manifestPath);
        runScriptCode(code, manifestPath);
        const manifestList = Array.isArray(window.NCERT_CHAPTER_FILES)
          ? window.NCERT_CHAPTER_FILES
          : [];
        for (const entry of manifestList) {
          const normalized = String(entry)
            .replace(/\\/g, "/")
            .replace(/^\.?\//, "")
            .replace(/^data\//, "")
            .replace(/^questionbank\//, "");
          if (!normalized || seenRelPaths.has(normalized)) continue;
          const fullPath = joinPath(questionBankDir, normalized);
          if (await pathExists(fullPath)) {
            seenRelPaths.add(normalized);
            orderedFiles.push({ fullPath, relPath: normalized });
          }
        }
      } catch (err) {
        console.warn("[Desktop] Could not read questionbank/manifest.js:", err);
      }
    }

    // 3. Auto-discover any additional .js files placed anywhere inside questionbank/
    const discovered = await collectJsFilesRecursively(questionBankDir);
    for (const file of discovered) {
      const lower = file.relPath.toLowerCase();
      if (lower === "registry.js" || lower === "manifest.js") continue;
      if (seenRelPaths.has(file.relPath)) continue;
      seenRelPaths.add(file.relPath);
      orderedFiles.push(file);
    }

    // 3b. Also auto-discover extra chapter .js files from user-writable questionbank/
    if (userQuestionBankDir && userQuestionBankDir !== questionBankDir) {
      const extraDiscovered = await collectJsFilesRecursively(userQuestionBankDir);
      for (const file of extraDiscovered) {
        const lower = file.relPath.toLowerCase();
        if (lower === "registry.js" || lower === "manifest.js") continue;
        const userKey = `user:${file.relPath}`;
        if (seenRelPaths.has(userKey)) continue;
        seenRelPaths.add(userKey);
        orderedFiles.push(file);
      }
    }

    if (orderedFiles.length === 0) {
      return { loadedExternal: false, count: 0 };
    }

    // 4. Execute all discovered question bank files
    let loadedCount = 0;
    for (const file of orderedFiles) {
      try {
        const code = await Neutralino.filesystem.readFile(file.fullPath);
        if (runScriptCode(code, file.fullPath)) {
          loadedCount += 1;
        }
      } catch (err) {
        console.warn(`[Desktop] Failed to read question bank file ${file.fullPath}:`, err);
      }
    }

    return { loadedExternal: true, count: loadedCount };
  }

  const UPDATE_MANIFEST_URL =
    "https://raw.githubusercontent.com/aaryanmakwana/NCERT-quizer/main/update-manifest.json";
  const GITHUB_LATEST_RELEASE_API =
    "https://api.github.com/repos/aaryanmakwana/NCERT-quizer/releases/latest";
  const DEFAULT_DOWNLOAD_URL =
    "https://github.com/aaryanmakwana/NCERT-quizer/releases/latest";

  function getAppVersion() {
    if (typeof window !== "undefined" && window.NL_APPVERSION) {
      return String(window.NL_APPVERSION).replace(/^v/i, "").trim();
    }
    return "1.0.0";
  }

  function compareSemver(a, b) {
    const parse = (v) =>
      String(v || "0.0.0")
        .replace(/^v/i, "")
        .split("-")[0]
        .split(".")
        .map((n) => parseInt(n, 10) || 0);
    const pa = parse(a);
    const pb = parse(b);
    const len = Math.max(pa.length, pb.length, 3);
    for (let i = 0; i < len; i += 1) {
      const diff = (pa[i] || 0) - (pb[i] || 0);
      if (diff !== 0) return diff > 0 ? 1 : -1;
    }
    return 0;
  }

  function withTimeout(promise, ms) {
    let timer = null;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("Update check timed out")), ms);
    });
    return Promise.race([promise, timeout]).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  async function fetchJsonWithTimeout(url, timeoutMs = 5000) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const response = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
        signal: controller ? controller.signal : undefined
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function checkForUpdates({ timeoutMs = 5000 } = {}) {
    const currentVersion = getAppVersion();
    if (!isDesktop) {
      return { status: "unsupported", currentVersion };
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return { status: "offline", currentVersion };
    }

    let anySucceeded = false;
    let lastError = null;

    // 1. Primary: check GitHub latest release tag
    try {
      const release = await fetchJsonWithTimeout(GITHUB_LATEST_RELEASE_API, timeoutMs);
      if (release && release.tag_name) {
        anySucceeded = true;
        const latestVersion = String(release.tag_name).replace(/^v/i, "").trim();
        if (compareSemver(latestVersion, currentVersion) > 0) {
          const firstLine = String(release.body || "")
            .split(/\r?\n/)
            .map((l) => l.trim())
            .find((l) => l && !l.startsWith("#")) || "";
          return {
            status: "available",
            source: "github",
            currentVersion,
            latestVersion,
            releaseNotes: firstLine.slice(0, 160),
            downloadUrl: release.html_url || DEFAULT_DOWNLOAD_URL,
            canAutoInstall: false
          };
        }
      }
    } catch (err) {
      lastError = err;
    }

    // 2. Fallback: check Neutralino updater manifest (supports one-click in-app updates)
    if (window.Neutralino && Neutralino.updater && typeof Neutralino.updater.checkForUpdates === "function") {
      try {
        const manifest = await withTimeout(
          Neutralino.updater.checkForUpdates(UPDATE_MANIFEST_URL),
          timeoutMs
        );
        if (manifest && manifest.version) {
          anySucceeded = true;
          const latestVersion = String(manifest.version).replace(/^v/i, "").trim();
          if (compareSemver(latestVersion, currentVersion) > 0) {
            const extra = manifest.data && typeof manifest.data === "object" ? manifest.data : {};
            return {
              status: "available",
              source: "manifest",
              currentVersion,
              latestVersion,
              releaseNotes: typeof extra.releaseNotes === "string" ? extra.releaseNotes : "",
              downloadUrl:
                typeof extra.downloadUrl === "string" && extra.downloadUrl
                  ? extra.downloadUrl
                  : DEFAULT_DOWNLOAD_URL,
              canAutoInstall: Boolean(manifest.resourcesURL)
            };
          }
        }
      } catch (err) {
        lastError = err;
      }
    }

    if (anySucceeded) {
      return {
        status: "up-to-date",
        currentVersion,
        latestVersion: currentVersion
      };
    }

    return {
      status: "error",
      currentVersion,
      error: lastError && lastError.message ? lastError.message : "Could not reach update server"
    };
  }

  async function installUpdate() {
    if (!isDesktop || !window.Neutralino || !Neutralino.updater) {
      throw new Error("In-app updater is not available.");
    }
    await Neutralino.updater.install();
    if (Neutralino.app && typeof Neutralino.app.restartProcess === "function") {
      await Neutralino.app.restartProcess();
    }
  }

  async function openExternalUrl(url) {
    const safeUrl = String(url || "").trim();
    if (!/^https?:\/\//i.test(safeUrl)) return;
    if (isDesktop && window.Neutralino && Neutralino.os && typeof Neutralino.os.open === "function") {
      await Neutralino.os.open(safeUrl);
    } else {
      window.open(safeUrl, "_blank", "noopener,noreferrer");
    }
  }

  window.NCERTDesktop = {
    isDesktop,
    initDesktop,
    loadExternalQuestionBank,
    createProfile,
    switchProfile,
    getProfiles: () => ({
      profiles: [...profiles],
      activeProfileId,
      activeProfile: getActiveProfileMeta()
    }),
    scheduleSave,
    saveUserDataNow,
    getAppVersion,
    checkForUpdates,
    installUpdate,
    openExternalUrl,
    getPaths: () => ({
      userDataDir,
      profilesDir,
      profilesIndexFile,
      questionBankDir,
      userQuestionBankDir
    })
  };
})();
