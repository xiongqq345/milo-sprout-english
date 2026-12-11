#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REPO_NAME="${1:-milo-sprout-english}"

if ! command -v gh >/dev/null 2>&1; then
  echo "Error: GitHub CLI (gh) is not installed. Run: brew install gh" >&2
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "GitHub CLI is not logged in. Run: gh auth login -h github.com -p https -s repo" >&2
  exit 1
fi

OWNER="$(gh api user --jq '.login')"
REMOTE_URL="https://github.com/${OWNER}/${REPO_NAME}.git"

if ! gh repo view "${OWNER}/${REPO_NAME}" >/dev/null 2>&1; then
  gh repo create "${OWNER}/${REPO_NAME}" --public --description "Milo Sprout — Landscape iOS US English App for 3-Year-Olds"
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT
cp -R "$ROOT_DIR"/. "$TMP_DIR"/
rm -rf "$TMP_DIR/.git" "$TMP_DIR/tests"

cd "$TMP_DIR"
git init -q -b main
git add .
git commit -q -m "Deploy Milo Sprout Kids English App"
gh auth setup-git
git push -f "$REMOTE_URL" main:main

if ! gh api "repos/${OWNER}/${REPO_NAME}/pages" >/dev/null 2>&1; then
  gh api "repos/${OWNER}/${REPO_NAME}/pages" -X POST \
    -f "source[branch]=main" \
    -f "source[path]=/" >/dev/null
fi

echo ""
echo "=================================================="
echo "Milo Sprout deployed!"
echo "iPad / iPhone Safari URL: https://${OWNER}.github.io/${REPO_NAME}/"
echo "在 Safari 中打开后，点击【分享 -> 添加到主屏幕】即可全屏横屏离线使用！"
echo "=================================================="
