#!/usr/bin/env bash
# Run from DAO-Sim root. Extra image paths may follow the output directory.
set -euo pipefail
out=${1:?Specify a fresh output directory}
shift
node scripts/portrait-review/audit.mjs "$out" \
  docs/art/yunxi-lotus.webp \
  src/assets/images/{char_yunxi_alt1*,yunxi_*}.webp \
  src/art/gemini/{boudoir,looks,milestones,realmnights,realmportraits,tablefigures,talks,weddings}/yunxi_*.webp \
  src/components/tea/portraits/{tea,atsteps,bridge,window,lotusnight}.webp "$@"
