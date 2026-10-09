from pathlib import Path
import importlib.util
root=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('departure_study',root/'scripts/study-bedouin-departure.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
m.main('.local/complete-game-evidence/departure-story-source-final.json','docs/stills-bedouin-departure-story-study')
