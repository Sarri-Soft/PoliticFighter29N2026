#!/bin/bash
# Munta index.html a partir dels mòduls de src/ (en ordre numèric).
set -e
cd "$(dirname "$0")"
{ cat src/00_shell.html; for f in src/[0-9][0-9]_*.js; do printf '\n/* ===== %s ===== */\n' "$(basename "$f")"; cat "$f"; done; printf '</script>\n</body>\n</html>\n'; } > index.html
echo "index.html: $(wc -c < index.html) bytes"
