const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const DESKTOP_DIR = __dirname;
const ROOT_DIR = path.resolve(DESKTOP_DIR, "..");
const COMPILED_DIR = path.join(ROOT_DIR, "compiled app");
const STAGE_DIR = path.join(DESKTOP_DIR, "installer-stage");
const NSIS_BIN = path.join(DESKTOP_DIR, "tools", "nsis", "nsis-bundle", "makensis");

const neuConfig = JSON.parse(
  fs.readFileSync(path.join(DESKTOP_DIR, "neutralino.config.json"), "utf8")
);
const APP_NAME = "NCERT Quiz";
const APP_SLUG = "ncert-quiz";
const APP_ID = neuConfig.applicationId || "com.ncertquiz.desktop";
const APP_VERSION = String(neuConfig.version || "1.0.0").replace(/^v/i, "").trim();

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

function resetDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function getDirSizeKB(dir) {
  let total = 0;
  function walk(current) {
    for (const entry of fs.readdirSync(current)) {
      const full = path.join(current, entry);
      const st = fs.lstatSync(full);
      if (st.isDirectory()) walk(full);
      else total += st.size;
    }
  }
  walk(dir);
  return Math.max(1, Math.ceil(total / 1024));
}

// Pure POSIX ar archive writer for valid Debian .deb packages
function createArArchive(outputPath, members) {
  const chunks = [Buffer.from("!<arch>\n", "ascii")];
  const mtime = String(Math.floor(Date.now() / 1000));

  for (const { name, data } of members) {
    if (name.length > 16) {
      throw new Error(`ar member name too long: ${name}`);
    }
    const header =
      name.padEnd(16, " ") +
      mtime.padEnd(12, " ") +
      "0".padEnd(6, " ") +
      "0".padEnd(6, " ") +
      "100644".padEnd(8, " ") +
      String(data.length).padEnd(10, " ") +
      "`\n";
    chunks.push(Buffer.from(header, "ascii"));
    chunks.push(data);
    if (data.length % 2 === 1) {
      chunks.push(Buffer.from("\n", "ascii"));
    }
  }

  fs.writeFileSync(outputPath, Buffer.concat(chunks));
}

function buildMacInstallers() {
  console.log("\n[macOS] Building .app bundle, .dmg, and .pkg installers...");
  const macDistDir = path.join(COMPILED_DIR, "mac");
  const macStage = path.join(STAGE_DIR, "mac");
  resetDir(macStage);

  const appBundle = path.join(macStage, `${APP_NAME}.app`);
  const contentsDir = path.join(appBundle, "Contents");
  const macosDir = path.join(contentsDir, "MacOS");
  const resourcesDir = path.join(contentsDir, "Resources");

  fs.mkdirSync(macosDir, { recursive: true });
  fs.mkdirSync(resourcesDir, { recursive: true });

  // Place universal binary, resources.neu, and questionbank inside Contents/MacOS so NL_PATH resolves directly
  const destBin = path.join(macosDir, APP_SLUG);
  fs.copyFileSync(path.join(macDistDir, `${APP_SLUG}-mac_universal`), destBin);
  fs.chmodSync(destBin, 0o755);
  fs.copyFileSync(path.join(macDistDir, "resources.neu"), path.join(macosDir, "resources.neu"));
  copyRecursive(path.join(macDistDir, "questionbank"), path.join(macosDir, "questionbank"));

  const infoPlist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>${APP_NAME}</string>
  <key>CFBundleDisplayName</key>
  <string>${APP_NAME}</string>
  <key>CFBundleIdentifier</key>
  <string>${APP_ID}</string>
  <key>CFBundleVersion</key>
  <string>${APP_VERSION}</string>
  <key>CFBundleShortVersionString</key>
  <string>${APP_VERSION}</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>CFBundleExecutable</key>
  <string>${APP_SLUG}</string>
  <key>LSMinimumSystemVersion</key>
  <string>11.0</string>
  <key>NSHighResolutionCapable</key>
  <true/>
</dict>
</plist>
`;
  fs.writeFileSync(path.join(contentsDir, "Info.plist"), infoPlist, "utf8");

  // 1. Build .dmg (drag-to-Applications installer)
  const dmgStage = path.join(macStage, "dmg-root");
  fs.mkdirSync(dmgStage, { recursive: true });
  copyRecursive(appBundle, path.join(dmgStage, `${APP_NAME}.app`));
  fs.chmodSync(path.join(dmgStage, `${APP_NAME}.app`, "Contents", "MacOS", APP_SLUG), 0o755);
  fs.symlinkSync("/Applications", path.join(dmgStage, "Applications"));

  const dmgOut = path.join(macDistDir, `NCERT-Quiz-${APP_VERSION}-mac-universal.dmg`);
  fs.rmSync(dmgOut, { force: true });
  execFileSync(
    "hdiutil",
    [
      "create",
      "-volname",
      APP_NAME,
      "-srcfolder",
      dmgStage,
      "-ov",
      "-format",
      "UDZO",
      dmgOut
    ],
    { stdio: "inherit" }
  );

  // 2. Build .pkg (native macOS installer package)
  const componentPkg = path.join(macStage, `${APP_SLUG}-component.pkg`);
  const pkgOut = path.join(macDistDir, `NCERT-Quiz-${APP_VERSION}-mac-universal.pkg`);
  fs.rmSync(pkgOut, { force: true });

  execFileSync(
    "pkgbuild",
    [
      "--component",
      appBundle,
      "--install-location",
      "/Applications",
      "--identifier",
      APP_ID,
      "--version",
      APP_VERSION,
      componentPkg
    ],
    { stdio: "inherit" }
  );

  execFileSync(
    "productbuild",
    [
      "--package",
      componentPkg,
      pkgOut
    ],
    { stdio: "inherit" }
  );

  console.log(`[macOS] Created:\n  - ${dmgOut}\n  - ${pkgOut}`);
}

function buildWindowsInstaller() {
  console.log("\n[Windows] Building NSIS .exe Setup installer...");
  if (!fs.existsSync(NSIS_BIN)) {
    throw new Error(`NSIS compiler not found at ${NSIS_BIN}`);
  }

  const winDistDir = path.join(COMPILED_DIR, "windows");
  const winStage = path.join(STAGE_DIR, "windows");
  resetDir(winStage);

  const payloadDir = path.join(winStage, "payload");
  fs.mkdirSync(payloadDir, { recursive: true });

  fs.copyFileSync(
    path.join(winDistDir, `${APP_SLUG}-win_x64.exe`),
    path.join(payloadDir, "NCERT-Quiz.exe")
  );
  fs.copyFileSync(path.join(winDistDir, "resources.neu"), path.join(payloadDir, "resources.neu"));
  copyRecursive(path.join(winDistDir, "questionbank"), path.join(payloadDir, "questionbank"));
  fs.mkdirSync(path.join(payloadDir, "userdata"), { recursive: true });

  const outExe = path.join(winDistDir, `NCERT-Quiz-${APP_VERSION}-win-x64-Setup.exe`);
  fs.rmSync(outExe, { force: true });

  const nsiPath = path.join(winStage, "installer.nsi");
  const nsiScript = `!include "MUI2.nsh"

Name "${APP_NAME} ${APP_VERSION}"
OutFile "${outExe}"
Unicode True
InstallDir "$LOCALAPPDATA\\${APP_NAME}"
InstallDirRegKey HKCU "Software\\${APP_NAME}" "InstallDir"
RequestExecutionLevel user

!define MUI_ABORTWARNING
!define MUI_FINISHPAGE_RUN "$INSTDIR\\NCERT-Quiz.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Launch ${APP_NAME}"

!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH

!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES

!insertmacro MUI_LANGUAGE "English"

Section "Install"
  SetOutPath "$INSTDIR"
  File "${payloadDir}/NCERT-Quiz.exe"
  File "${payloadDir}/resources.neu"

  SetOutPath "$INSTDIR\\questionbank"
  File /r "${payloadDir}/questionbank/*"

  CreateDirectory "$INSTDIR\\userdata"

  WriteUninstaller "$INSTDIR\\Uninstall.exe"

  ; Registry keys for Add/Remove Programs
  WriteRegStr HKCU "Software\\${APP_NAME}" "InstallDir" "$INSTDIR"
  WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${APP_SLUG}" "DisplayName" "${APP_NAME}"
  WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${APP_SLUG}" "DisplayVersion" "${APP_VERSION}"
  WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${APP_SLUG}" "Publisher" "${APP_NAME}"
  WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${APP_SLUG}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${APP_SLUG}" "UninstallString" '"$INSTDIR\\Uninstall.exe"'
  WriteRegDWORD HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${APP_SLUG}" "NoModify" 1
  WriteRegDWORD HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${APP_SLUG}" "NoRepair" 1

  ; Start Menu & Desktop shortcuts
  CreateDirectory "$SMPROGRAMS\\${APP_NAME}"
  CreateShortCut "$SMPROGRAMS\\${APP_NAME}\\${APP_NAME}.lnk" "$INSTDIR\\NCERT-Quiz.exe"
  CreateShortCut "$SMPROGRAMS\\${APP_NAME}\\Question Bank Folder.lnk" "$INSTDIR\\questionbank"
  CreateShortCut "$SMPROGRAMS\\${APP_NAME}\\Uninstall ${APP_NAME}.lnk" "$INSTDIR\\Uninstall.exe"
  CreateShortCut "$DESKTOP\\${APP_NAME}.lnk" "$INSTDIR\\NCERT-Quiz.exe"
SectionEnd

Section "Uninstall"
  Delete "$DESKTOP\\${APP_NAME}.lnk"
  RMDir /r "$SMPROGRAMS\\${APP_NAME}"

  Delete "$INSTDIR\\NCERT-Quiz.exe"
  Delete "$INSTDIR\\resources.neu"
  Delete "$INSTDIR\\Uninstall.exe"
  RMDir /r "$INSTDIR\\questionbank"
  ; Leave userdata intact if user has saved progress, otherwise remove empty dir
  RMDir "$INSTDIR\\userdata"
  RMDir "$INSTDIR"

  DeleteRegKey HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${APP_SLUG}"
  DeleteRegKey HKCU "Software\\${APP_NAME}"
SectionEnd
`;

  fs.writeFileSync(nsiPath, nsiScript, "utf8");
  execFileSync(NSIS_BIN, ["-V2", nsiPath], { stdio: "inherit" });

  console.log(`[Windows] Created:\n  - ${outExe}`);
}

function buildLinuxInstallers() {
  console.log("\n[Linux] Building .deb package and universal .sh installer...");
  const linuxDistDir = path.join(COMPILED_DIR, "linux");
  const linuxStage = path.join(STAGE_DIR, "linux");
  resetDir(linuxStage);

  const tarEnv = { ...process.env, COPYFILE_DISABLE: "1" };

  // --- 1. Build Debian/Ubuntu .deb package (amd64) ---
  const debRoot = path.join(linuxStage, "deb-data");
  const optDir = path.join(debRoot, "opt", APP_SLUG);
  const usrBinDir = path.join(debRoot, "usr", "bin");
  const desktopDir = path.join(debRoot, "usr", "share", "applications");

  fs.mkdirSync(optDir, { recursive: true });
  fs.mkdirSync(usrBinDir, { recursive: true });
  fs.mkdirSync(desktopDir, { recursive: true });

  fs.copyFileSync(path.join(linuxDistDir, `${APP_SLUG}-linux_x64`), path.join(optDir, APP_SLUG));
  fs.chmodSync(path.join(optDir, APP_SLUG), 0o755);
  fs.copyFileSync(path.join(linuxDistDir, "resources.neu"), path.join(optDir, "resources.neu"));
  copyRecursive(path.join(linuxDistDir, "questionbank"), path.join(optDir, "questionbank"));

  const launcherScript = `#!/usr/bin/env sh
exec /opt/${APP_SLUG}/${APP_SLUG} "$@"
`;
  fs.writeFileSync(path.join(usrBinDir, APP_SLUG), launcherScript, "utf8");
  fs.chmodSync(path.join(usrBinDir, APP_SLUG), 0o755);

  const desktopEntry = `[Desktop Entry]
Name=${APP_NAME}
Comment=Practice NCERT concepts offline by subject and chapter
Exec=/usr/bin/${APP_SLUG}
Terminal=false
Type=Application
Categories=Education;
StartupNotify=true
`;
  fs.writeFileSync(path.join(desktopDir, `${APP_SLUG}.desktop`), desktopEntry, "utf8");

  const installedSize = getDirSizeKB(debRoot);
  const controlDir = path.join(linuxStage, "deb-control");
  fs.mkdirSync(controlDir, { recursive: true });

  const controlFile = `Package: ${APP_SLUG}
Version: ${APP_VERSION}
Section: education
Priority: optional
Architecture: amd64
Installed-Size: ${installedSize}
Maintainer: NCERT Quiz <support@ncertquiz.local>
Description: NCERT Quiz Desktop Application
 Offline NCERT practice quiz app with automatic local login,
 auto-saved progress, and an expandable question bank.
`;
  fs.writeFileSync(path.join(controlDir, "control"), controlFile, "utf8");

  const controlTarGz = path.join(linuxStage, "control.tar.gz");
  const dataTarGz = path.join(linuxStage, "data.tar.gz");

  execFileSync("tar", ["-czf", controlTarGz, "-C", controlDir, "."], { env: tarEnv });
  execFileSync("tar", ["-czf", dataTarGz, "-C", debRoot, "."], { env: tarEnv });

  const debOut = path.join(linuxDistDir, `${APP_SLUG}_${APP_VERSION}_amd64.deb`);
  createArArchive(debOut, [
    { name: "debian-binary", data: Buffer.from("2.0\n", "ascii") },
    { name: "control.tar.gz", data: fs.readFileSync(controlTarGz) },
    { name: "data.tar.gz", data: fs.readFileSync(dataTarGz) }
  ]);

  // --- 2. Build Universal Self-Extracting Linux Installer (.sh, x64 + arm64 + armhf) ---
  const shPayloadDir = path.join(linuxStage, "sh-payload");
  fs.mkdirSync(shPayloadDir, { recursive: true });

  for (const bin of [`${APP_SLUG}-linux_x64`, `${APP_SLUG}-linux_arm64`, `${APP_SLUG}-linux_armhf`]) {
    fs.copyFileSync(path.join(linuxDistDir, bin), path.join(shPayloadDir, bin));
    fs.chmodSync(path.join(shPayloadDir, bin), 0o755);
  }
  fs.copyFileSync(
    path.join(linuxDistDir, "resources.neu"),
    path.join(shPayloadDir, "resources.neu")
  );
  copyRecursive(path.join(linuxDistDir, "questionbank"), path.join(shPayloadDir, "questionbank"));

  const payloadTarGz = path.join(linuxStage, "linux-payload.tar.gz");
  execFileSync("tar", ["-czf", payloadTarGz, "-C", shPayloadDir, "."], { env: tarEnv });

  const shHeader = `#!/usr/bin/env bash
set -euo pipefail

APP_NAME="${APP_NAME}"
APP_SLUG="${APP_SLUG}"
INSTALL_DIR="\${HOME}/.local/share/\${APP_SLUG}"
BIN_DIR="\${HOME}/.local/bin"
DESKTOP_DIR="\${HOME}/.local/share/applications"

ARCH="$(uname -m)"
case "$ARCH" in
  x86_64|amd64) BIN_NAME="\${APP_SLUG}-linux_x64" ;;
  aarch64|arm64) BIN_NAME="\${APP_SLUG}-linux_arm64" ;;
  armv7l|armhf) BIN_NAME="\${APP_SLUG}-linux_armhf" ;;
  *)
    echo "Unsupported architecture: $ARCH" >&2
    exit 1
    ;;
esac

echo "Installing \${APP_NAME} (${APP_VERSION}) to \${INSTALL_DIR}..."
mkdir -p "\${INSTALL_DIR}" "\${BIN_DIR}" "\${DESKTOP_DIR}"

ARCHIVE_LINE=$(awk '/^__ARCHIVE_BELOW__$/ {print NR + 1; exit 0;}' "$0")
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "\${TMP_DIR}"' EXIT

tail -n+"\${ARCHIVE_LINE}" "$0" | tar -xzf - -C "\${TMP_DIR}"

cp "\${TMP_DIR}/\${BIN_NAME}" "\${INSTALL_DIR}/\${APP_SLUG}"
chmod +x "\${INSTALL_DIR}/\${APP_SLUG}"
cp "\${TMP_DIR}/resources.neu" "\${INSTALL_DIR}/resources.neu"

# Install questionbank without overwriting custom chapters if already present
mkdir -p "\${INSTALL_DIR}/questionbank" "\${INSTALL_DIR}/userdata"
cp -rn "\${TMP_DIR}/questionbank/." "\${INSTALL_DIR}/questionbank/" 2>/dev/null || cp -r "\${TMP_DIR}/questionbank/." "\${INSTALL_DIR}/questionbank/"

ln -sf "\${INSTALL_DIR}/\${APP_SLUG}" "\${BIN_DIR}/\${APP_SLUG}"

cat > "\${DESKTOP_DIR}/\${APP_SLUG}.desktop" <<EOF
[Desktop Entry]
Name=\${APP_NAME}
Comment=Practice NCERT concepts offline by subject and chapter
Exec=\${INSTALL_DIR}/\${APP_SLUG}
Path=\${INSTALL_DIR}
Terminal=false
Type=Application
Categories=Education;
StartupNotify=true
EOF

echo ""
echo "\${APP_NAME} installed successfully!"
echo "  App folder:    \${INSTALL_DIR}"
echo "  Question bank: \${INSTALL_DIR}/questionbank"
echo "  User data:     \${INSTALL_DIR}/userdata"
echo "  Launch via:    \${BIN_DIR}/\${APP_SLUG}  (or your Applications menu)"
exit 0
__ARCHIVE_BELOW__
`;

  const shOut = path.join(linuxDistDir, `NCERT-Quiz-${APP_VERSION}-linux-installer.sh`);
  const payloadBuf = fs.readFileSync(payloadTarGz);
  fs.writeFileSync(shOut, Buffer.concat([Buffer.from(shHeader, "utf8"), payloadBuf]));
  fs.chmodSync(shOut, 0o755);

  console.log(`[Linux] Created:\n  - ${debOut}\n  - ${shOut}`);
}

function main() {
  resetDir(STAGE_DIR);
  buildMacInstallers();
  buildWindowsInstaller();
  buildLinuxInstallers();
  fs.rmSync(STAGE_DIR, { recursive: true, force: true });
  console.log("\nAll OS installers built successfully!");
}

main();
