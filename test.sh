#!/bin/sh
# Repair-pass gate test for makefun-agent-standup.
# Runs the program, then checks /output/entry.txt the way the bounty gate
# will: valid UTF-8, exactly one line, at most 160 characters, and no
# trailing newline sneaking into the character count.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
from pathlib import Path

raw = Path("/output/entry.txt").read_bytes()
text = raw.decode("utf-8")  # raises if the bytes are not valid UTF-8
assert text, "entry file is empty"
assert "\n" not in text and "\r" not in text, "entry must be a single line"
assert len(text) <= 160, f"entry is {len(text)} chars, gate max is 160"
print(f"entry ({len(text)}/160 chars): {text}")
print("GATE PASS")
PY
