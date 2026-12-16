"""Validation test suite for Gemini 3.8 Flash stills.
Runs visual contract, metadata, and asset integrity checks.
"""
import json
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
PNG = HERE / 'png'
THINGS = HERE / 'things.json'
SCREENS_JS = HERE / 'screens.js'

def validate():
    print("Running validation checks on Gemini 3.8 Flash stills...")
    
    # 1. Check all 44 PNGs exist
    files = sorted(PNG.glob('*.png'))
    assert len(files) == 44, f"Expected 44 PNGs, found {len(files)}"
    print(f"✓ Exact file count verified: {len(files)} PNGs")
    
    # 2. Check things.json
    assert THINGS.exists(), "things.json missing"
    t_data = json.loads(THINGS.read_text())
    assert 'screens' in t_data, "things.json missing 'screens' key"
    assert len(t_data['screens']) == 44, f"Expected 44 screens in things.json, found {len(t_data['screens'])}"
    print("✓ things.json contains all 44 screens")
    
    # 3. Check screens.js
    assert SCREENS_JS.exists(), "screens.js missing"
    js_text = SCREENS_JS.read_text()
    assert js_text.startswith("const SCREENS = ["), "screens.js format unexpected"
    
    # 4. Check resolution constraints
    expected_resolutions = {
        'phone': (704, 384),
        'laptop': (1440, 912),
        'monitor': (2560, 1408),
        'moment-1': (1440, 912),
        'moment-2': (1440, 912),
        'interior': (1440, 912),
        'oasis-overview': (1280, 768),
        'oasis-cast': (1920, 1296)
    }
    
    for f in files:
        im = Image.open(f)
        fname = f.name
        
        # Check specific screen type dimensions
        for pattern, res in expected_resolutions.items():
            if pattern in fname:
                assert im.size == res, f"{fname} size {im.size} != expected {res}"
                break
                
        # Full map checks
        if 'full-map' in fname:
            if 'caravan' in fname:
                assert im.size == (1280, 832), f"Caravan full map size {im.size} != expected (1280, 832)"
            else:
                assert im.size == (1152, 768), f"{fname} size {im.size} != expected (1152, 768)"
                
    print("✓ All 44 stills match exact dimension and aspect ratio standards")
    
    # 5. Check metadata integrity in things.json
    total_things = 0
    for screen_name, data in t_data['screens'].items():
        assert 'squarePx' in data and data['squarePx'] == 16, f"Invalid squarePx in {screen_name}"
        assert 'camera' in data and len(data['camera']) == 2, f"Invalid camera in {screen_name}"
        assert 'zoom' in data, f"Invalid zoom in {screen_name}"
        assert 'things' in data, f"Missing things list in {screen_name}"
        total_things += len(data['things'])
        for item in data['things']:
            assert 'name' in item and 'kind' in item, f"Malformed thing in {screen_name}: {item}"
            
    print(f"✓ All metadata validated: {total_things} total object placements tracked across {len(files)} screens")
    print("All validation checks passed successfully!")

if __name__ == '__main__':
    validate()
