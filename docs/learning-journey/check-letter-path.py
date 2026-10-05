#!/usr/bin/env python3
"""Checks the Oasis letter path: all 28 letters once, and after the first word each
step's word contains exactly one letter the player does not know yet.
python3 docs/learning-journey/check-letter-path.py
"""
import json
import pathlib
import re
import sys

PATH = pathlib.Path(__file__).with_name("letter-path.json")
ALPHABET = "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي".split()
MARKS = re.compile(r"[\u064B-\u0652\u0670]")
SAME_LETTER = {"أ": "ء", "إ": "ء", "ؤ": "ء", "ئ": "ء", "آ": "ء", "ى": "ي"}


def letters_of(word):
    return {SAME_LETTER.get(c, c) for c in MARKS.sub("", word)}


steps = json.loads(PATH.read_text(encoding="utf-8"))["steps"]
known, problems = set(), []
for number, step in enumerate(steps, 1):
    target, word = step["letter"], step["word"]
    if target in known:
        problems.append(f"{number}: {target} is taught twice")
    unknown = letters_of(word) - known
    if target not in letters_of(word):
        problems.append(f"{number}: {word} does not contain {target}")
    if not step.get("firstWord") and unknown != {target}:
        problems.append(f"{number}: {word} has unknown letters {sorted(unknown)}, expected only {target}")
    known.add(target)

missing = [letter for letter in ALPHABET if letter not in known]
if missing:
    problems.append(f"letters never taught: {' '.join(missing)}")
print(f"{len(steps)} steps, {len([s for s in steps if s['letter'] in ALPHABET])} of 28 letters, plus {' '.join(s['letter'] for s in steps if s['letter'] not in ALPHABET)}")
if problems:
    print("\n".join(problems))
    sys.exit(1)
print("Every step after the first word lights exactly one new letter.")
