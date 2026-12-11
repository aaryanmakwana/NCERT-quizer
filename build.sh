#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DESKTOP_DIR="${SCRIPT_DIR}/desktop"

MODE="all"
for arg in "$@"; do
  case "$arg" in
    --binaries-only)
      MODE="binaries"
      ;;
    --installers-only)
      MODE="installers"
      ;;
    -h|--help)
      cat <<EOF
Usage: ./build.sh [option]

Builds the NCERT Quiz Neutralinojs desktop app and OS installers into "compiled app/".

Options:
  --binaries-only    Build only the Neutralinojs binaries and distribution folders
  --installers-only  Build only the macOS, Windows, and Linux installers
  -h, --help         Show this help message
EOF
      exit 0
      ;;
    *)
      echo "Unknown option: $arg" >&2
      echo "Run ./build.sh --help for usage." >&2
      exit 1
      ;;
  esac
done

if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "Error: Node.js and npm are required to build NCERT Quiz." >&2
  exit 1
fi

if [ ! -d "${DESKTOP_DIR}/node_modules" ]; then
  echo "Installing desktop build dependencies..."
  npm --prefix "${DESKTOP_DIR}" install
fi

case "$MODE" in
  binaries)
    npm --prefix "${DESKTOP_DIR}" run build
    ;;
  installers)
    npm --prefix "${DESKTOP_DIR}" run build:installers
    ;;
  all)
    npm --prefix "${DESKTOP_DIR}" run build:all
    ;;
esac

echo ""
echo "Build complete. Outputs are in: ${SCRIPT_DIR}/compiled app"
