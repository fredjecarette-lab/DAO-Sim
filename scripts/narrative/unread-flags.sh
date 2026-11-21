#!/usr/bin/env bash
# Flags a companion's own content sets that nothing anywhere reads (choices never followed up).
# Usage: bash scripts/narrative/unread-flags.sh <id> [id...]
cd "$(dirname "$0")/../.."
for id in "$@"; do
  unread=""; total=0
  for f in $(grep -rhoE "setFlag: \"${id}_[a-z_0-9]+\"" src/data | grep -oE "${id}_[a-z_0-9]+" | sort -u); do
    total=$((total+1))
    # quoted uses (req, flag gates…) plus bare object keys such as the epilogue's flagFates
    n=$(grep -rnE "\"$f\"|^\s+$f:" src | grep -v "setFlag: \"$f\"" | wc -l)
    [ "$n" = 0 ] && unread="$unread $f"
  done
  echo "$id: $total flags set; never read:${unread:- none}"
done
