"""Render retained canonical Stars snapshots in a separate source study."""
from pathlib import Path
import importlib.util
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('stars_study',ROOT/'scripts/study-bedouin-stars.py');study=importlib.util.module_from_spec(spec);spec.loader.exec_module(study)
study.OUT=ROOT/'docs/stills-bedouin-stars-source-study';study.ART=study.OUT/'assets'
study.main(result_path='.local/complete-game-evidence/bedouin-stars-source-result.json')
