from pathlib import Path
import importlib.util
root=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('arrival_study',root/'scripts/study-mountain-arrival.py');module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
module.main('.local/complete-game-evidence/mountain-arrival-story-source.json','docs/stills-mountain-arrival-story-study')
