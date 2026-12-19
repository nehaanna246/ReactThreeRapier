#!/bin/sh
# Pull the latest pmndrs/react-three-rapier into this copy, keeping claude-plugin/, .claude-plugin/ and the readme note.
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd -P)
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
git clone --quiet --depth 1 https://github.com/pmndrs/react-three-rapier.git "$TMP/up"
echo "upstream: $(git -C "$TMP/up" rev-parse HEAD)"
NOTE=$(awk '/^>/{print; next} {exit}' "$ROOT/readme.md")
(cd "$TMP/up" && git archive HEAD) | tar -x -C "$ROOT"
{ printf '%s\n\n' "$NOTE"; cat "$ROOT/readme.md"; } > "$TMP/readme" && mv "$TMP/readme" "$ROOT/readme.md"
git -C "$ROOT" status --short | head -20
