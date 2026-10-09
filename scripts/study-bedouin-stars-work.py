"""Render the exact guarded source snapshots without changing the construction study."""
from pathlib import Path
import importlib.util
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('stars_study',ROOT/'scripts/study-bedouin-stars.py');study=importlib.util.module_from_spec(spec);spec.loader.exec_module(study)
study.OUT=ROOT/'docs/stills-bedouin-stars-work-study';study.ART=study.OUT/'assets'
study.main('scripts/verify-bedouin-stars-work.mjs')
