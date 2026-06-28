#!/usr/bin/env bash
# mm-backup — backup MagicMirror config files and commit to git
# Usage: mm-backup
# Place in ~/bin and make executable: chmod +x ~/bin/mm-backup

set -euo pipefail

# ── Paths ────────────────────────────────────────────────────────────────────
SRC_CONFIG="$HOME/MagicMirror/config/config.js"
SRC_CSS="$HOME/MagicMirror/config/custom.css"
DEST_DIR="$HOME/development/MagicMirrorConfigs"
COUNTER_FILE="$DEST_DIR/.commit_count"
PUSH_EVERY=10

# ── Sanity checks ────────────────────────────────────────────────────────────
for src in "$SRC_CONFIG" "$SRC_CSS"; do
  if [[ ! -f "$src" ]]; then
    echo "ERROR: Source file not found: $src" >&2
    exit 1
  fi
done

if [[ ! -d "$DEST_DIR/.git" ]]; then
  echo "ERROR: $DEST_DIR is not a git repository." >&2
  echo "       Run 'git init' and add a remote origin first." >&2
  exit 1
fi

# ── Copy files ───────────────────────────────────────────────────────────────
cp "$SRC_CONFIG" "$DEST_DIR/config.js"
cp "$SRC_CSS"    "$DEST_DIR/custom.css"
echo "Copied config.js and custom.css → $DEST_DIR"

# ── Commit counter ───────────────────────────────────────────────────────────
if [[ -f "$COUNTER_FILE" ]]; then
  COUNT=$(< "$COUNTER_FILE")
else
  COUNT=0
fi
COUNT=$(( COUNT + 1 ))
echo "$COUNT" > "$COUNTER_FILE"

# ── Git commit ───────────────────────────────────────────────────────────────
cd "$DEST_DIR"
git add config.js custom.css .commit_count
git commit -m "backup #${COUNT}: sync config.js and custom.css"
echo "Committed as backup #${COUNT}"

# ── Push every N commits ─────────────────────────────────────────────────────
if (( COUNT % PUSH_EVERY == 0 )); then
  echo "Reached commit #${COUNT} — pushing to GitHub..."
  git push origin "$(git rev-parse --abbrev-ref HEAD)"
  echo "Push complete."
fi
