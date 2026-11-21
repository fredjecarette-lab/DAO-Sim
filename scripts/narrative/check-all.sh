#!/usr/bin/env bash
# All four pre-commit checks; exits non-zero on the first failure.
# Usage: bash scripts/narrative/check-all.sh
# (audit:dialogue simulates days from the clock; if it fails once and passes on a rerun, note it.)
cd "$(dirname "$0")/../.."
npm run lint >/dev/null 2>&1 || { npm run lint; echo "✗ lint"; exit 1; }
t=$(npm run audit:text 2>&1); echo "$t" | grep -q " 0 finding(s)" || { echo "$t" | grep -v "^✓"; echo "✗ audit:text"; exit 1; }
d=$(npm run audit:dialogue 2>&1); echo "$d" | grep -q "^0 system(s)" || { echo "$d" | grep -v "^✓"; echo "✗ audit:dialogue"; exit 1; }
s=$(npm test 2>&1); echo "$s" | grep -q " 0 failed" || { echo "$s" | tail -20; echo "✗ test"; exit 1; }
echo "✓ lint, audit:text, audit:dialogue, test"
