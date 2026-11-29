#!/bin/bash
# Munta index.html a partir dels mòduls de src/ (en ordre numèric).
# La intro de Sarri Soft (vendor/sarrisoft-intro.js) s'hi inclou sense modificar, al lloc de <!--INTRO-->.
set -e
cd "$(dirname "$0")"
{ awk -v f=vendor/sarrisoft-intro.js '$0=="<!--INTRO-->"{print "<script>";while((getline l < f)>0)print l;print "</script>";next}1' src/00_shell.html
  for f in src/[0-9][0-9]_*.js; do printf '\n/* ===== %s ===== */\n' "$(basename "$f")"; cat "$f"; done
  printf '</script>\n</body>\n</html>\n'; } > index.html
echo "index.html: $(wc -c < index.html) bytes"
