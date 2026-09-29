"""Rebuild every still in this folder: python3 docs/stills-sonnet-test/build.py"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lib import OUT
import overview, village, groves, spring, souk, scholars, caravan, interiors

if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    overview.overview()
    village.village(); groves.groves(); spring.spring(); souk.souk(); scholars.scholars(); caravan.caravan()
    interiors.bakery(); interiors.kuttab(); interiors.cave()
    print(sorted(p.name for p in OUT.iterdir()))
