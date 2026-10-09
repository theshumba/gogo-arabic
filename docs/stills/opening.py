"""Opening stills from the exact placement and ground contracts used at runtime."""
from pathlib import Path
from PIL import Image
import json, sys, subprocess
ROOT = Path(__file__).resolve().parents[2]
ART = ROOT / 'public/assets/opening'
OUT = ROOT / 'docs/stills-complete-opening/png'

def render(resolved_states=None, out_dir=OUT, views_override=None, *, art_dir=ART, placement_data=None):
    ART = Path(art_dir)
    data = placement_data if placement_data is not None else json.loads((ART / 'placements.json').read_text())
    out_dir.mkdir(parents=True, exist_ok=True)
    screens = {}
    states = {}
    # Resolve compact state recipes with the runtime's actual projection and worker walker.
    if resolved_states is None:
        resolved = subprocess.run(['node', str(ROOT / 'scripts/resolve-opening-states.mjs')], cwd=ROOT, capture_output=True, text=True, check=True)
        states.update(json.loads(resolved.stdout))
    else:
        states.update(resolved_states)
    for state_id, state in states.items():
        definition = state['map']; map_id = definition['id']
        ground_state = '-wet' if definition.get('groundState') == 'wet' else ''
        base = Image.open(ART / f'ground-{map_id}{ground_state}.png').convert('RGBA')
        items = []
        for sprite in definition['sprites']:
            if state.get('harvestWorkerPose') and sprite.get('carrierId') == state['harvestWorkerPose']['person']: continue
            art = Image.open(ART / f"{sprite['asset']}.png").convert('RGBA')
            if sprite['frames'] > 1:
                native_frame = sprite.get('nativeFrame', 0)
                assert isinstance(native_frame, int) and 0 <= native_frame < sprite['frames']
                art = art.crop((native_frame * sprite['width'], 0, (native_frame + 1) * sprite['width'], sprite['height']))
            items.append((sprite['depth'], sprite['x'], sprite['y'], art))
        people = Image.open(ART / 'people.png').convert('RGBA')
        def person(frame): return people.crop(((frame % 16) * 16, (frame // 16) * 24, (frame % 16 + 1) * 16, (frame // 16 + 1) * 24))
        worker_carry = None
        saved_carries = []
        for npc in definition['people']:
            pose = state.get('harvestWorkerPose')
            npc_frame = npc['frame']
            if pose and pose['person'] == npc['id']:
                assert pose['constructionOnly'] and definition['harvestCargo']['quantity'] == pose['quantity']
                npc_frame = npc_frame // 16 * 16 + {'down': 0, 'left': 4, 'right': 8, 'up': 12}[pose['dir']]
                worker_asset = 'farm-harvest-held-produce-'+str(pose['quantity'])
                worker_grip = data['harvestWorkerGrips'][pose['dir']][0]
                wx, wy = npc['xPx']+worker_grip['x'], npc['yPx']+worker_grip['y']
                items.append((npc['depth']+(1 if worker_grip['layer']=='front' else -1),wx,wy,Image.open(ART / f'{worker_asset}.png').convert('RGBA')))
                worker_carry = {'name': 'Munawar carries '+str(pose['quantity'])+' portions', 'kind': worker_asset, 'x': wx/16, 'y': wy/16, 'w': 1, 'h': .75, 'note': 'static construction grip, '+pose['dir']+'; '+worker_grip['layer']+'; no walking claim'}
            npc_art=person(npc_frame)
            if npc.get('poseAsset'):
                npc_art=Image.open(ART / (npc['poseAsset']+'.png')).convert('RGBA')
                frame_index=npc.get('poseFrame',0);npc_art=npc_art.crop((frame_index*16,0,(frame_index+1)*16,24))
            if npc.get('carryAsset'):
                held = Image.open(ART / (npc['carryAsset']+'.png')).convert('RGBA')
                held_grip = npc['carryGrip']
                hx, hy = npc['xPx']+held_grip['x'], npc['yPx']+held_grip['y']
                assert held_grip['layer'] in ('front', 'behind')
                items.append((npc['depth']+(1 if held_grip['layer']=='front' else -1),hx,hy,held))
                saved_carries.append({'name': npc['name']+' carries '+npc.get('carryName','feed'), 'kind': npc['carryAsset'], 'x': hx/16, 'y': hy/16, 'w': held.width/16, 'h': held.height/16, 'note': 'saved native cargo; '+npc['dir']+'; '+held_grip['layer']})
            items.append((npc['depth'], npc['xPx'], npc['yPx'], npc_art))
        start = state['player']; direction = start.get('dir', 'down')
        walk_frame=state.get('playerWalkFrame',0)
        assert isinstance(walk_frame,int) and 0 <= walk_frame < 4
        frame = {'down': 0, 'left': 4, 'right': 8, 'up': 12}[direction]+walk_frame
        player_x, player_y, player_depth = start['x'] * 16, start['y'] * 16 - 8, (start['y'] + 1) * 16
        items.append((player_depth, player_x, player_y, person(frame)))
        if state.get('playerCarry'):
            held = state['playerCarry']; grip = held['carryGrip']
            assert grip['layer'] in ('front','behind')
            art = Image.open(ART / (held['carryAsset']+'.png')).convert('RGBA')
            items.append((player_depth+(1 if grip['layer']=='front' else -1),player_x+grip['x'],player_y+grip['y'],art))
        if state.get('carryingWorkshops') or state.get('carryingOrchard') or state.get('carryingFarm') or state.get('carrying') or state.get('carryingWater') or state.get('carryingOrder') or state.get('carryingHarvest') or state.get('carryingHoney'):
            asset = 'farm-workshops-held-'+state['carryingWorkshops'] if state.get('carryingWorkshops') else 'orchard-carried-'+state['carryingOrchard'] if state.get('carryingOrchard') else 'farm-village-carried-produce' if state.get('carryingFarm') else 'souk-honey-order' if state.get('carryingHoney') else 'date-basket' if state.get('carryingHarvest') else 'carried-water' if state.get('carryingWater') else 'bread-order' if state.get('carryingOrder') else 'bread'
            grip = data['farmWorkshopsGrips'][state['carryingWorkshops']][direction][0] if state.get('carryingWorkshops') else data['orchardBasketGrips' if state.get('carryingOrchard') else 'farmProduceGrips' if state.get('carryingFarm') else 'honeyGrips' if state.get('carryingHoney') else 'harvestGrips' if state.get('carryingHarvest') else 'waterGrips' if state.get('carryingWater') else 'orderGrips' if state.get('carryingOrder') or state.get('carryingHarvest') or state.get('carryingHoney') else 'breadGrips'][direction][0]
            items.append((player_depth + (1 if grip['layer'] == 'front' else -1), player_x + grip['x'], player_y + grip['y'], Image.open(ART / f'{asset}.png').convert('RGBA')))
        for _, x, y, art in sorted(items, key=lambda item: item[0]): base.alpha_composite(art, (round(x), round(y)))
        views = [('full', base.width * 4, base.height * 4, 4), ('phone', 390, 844, 2), ('laptop', 1280, 768, 4), ('monitor', 1920, 1080, 4)] if state_id in data['maps'] else [('laptop', 1280, 768, 4)]
        if state.get('views'): views = state['views']
        if views_override is not None: views = views_override
        for label, width, height, zoom in views:
            native_w, native_h = (width + zoom - 1) // zoom, (height + zoom - 1) // zoom
            camera_x = round(max(0, min(start['x'] * 16 + 8 - native_w / 2, base.width - native_w))) if base.width > native_w else round((base.width - native_w) / 2)
            camera_y = round(max(0, min(start['y'] * 16 + 8 - native_h / 2, base.height - native_h))) if base.height > native_h else round((base.height - native_h) / 2)
            if label == 'full': camera_x = camera_y = 0
            view = Image.new('RGBA', (native_w, native_h), data['palette']['void']); view.alpha_composite(base, (-camera_x, -camera_y))
            filename = f'{state_id}-{label}.png'; view.resize((native_w * zoom, native_h * zoom), Image.Resampling.NEAREST).crop((0, 0, width, height)).save(out_dir / filename)
            things = [{'name': item['objectId'], 'kind': item['asset'], 'x': item['x'] / 16, 'y': item['y'] / 16, 'w': item['width'] / 16, 'h': item['height'] / 16, 'note': f"support={item.get('supportId', 'ground')}; layer={item['depth']}"} for item in definition['sprites'] if not (state.get('harvestWorkerPose') and item.get('carrierId') == state['harvestWorkerPose']['person'])]
            things += [{'name': item['id'], 'kind': item['kind'], 'x': item['x'], 'y': item['y'], 'w': item.get('w', 1), 'h': item.get('h', 1), 'note': f"shared ground bounds; jump={item.get('jumpDirection', 'none')}"} for item in definition['interactions'] if item.get('ground') or item['kind'] in ('channel', 'garden', 'bridge')]
            things += [{'name': npc['name'], 'kind': 'person', 'x': npc['x'], 'y': npc['y'] - .5, 'w': 1, 'h': 1.5, 'note': 'original faceless cast'+('; pose='+npc['poseAsset']+'; frame='+str(npc.get('poseFrame',0)) if npc.get('poseAsset') else '')} for npc in definition['people']]
            if worker_carry: things.append(worker_carry)
            things += saved_carries
            things.append({'name': 'Amal', 'kind': 'player', 'x': start['x'], 'y': start['y'] - .5, 'w': 1, 'h': 1.5, 'note': 'original faceless cast'})
            if state.get('playerCarry'):
                held=state['playerCarry']; grip=held['carryGrip']; meta=data['assets'][held['carryAsset']]
                things.append({'name': 'Amal carries '+held['carryName'], 'kind':held['carryAsset'], 'x':(player_x+grip['x'])/16, 'y':(player_y+grip['y'])/16, 'w':meta['w']/16, 'h':meta['h']/16, 'note': 'saved native cargo; '+direction+'; '+grip['layer']})
            if state.get('carryingWorkshops') or state.get('carryingOrchard') or state.get('carryingFarm') or state.get('carrying') or state.get('carryingWater') or state.get('carryingOrder') or state.get('carryingHarvest') or state.get('carryingHoney'):
                things.append({'name': f'carried {asset}', 'kind': asset, 'x': (player_x + grip['x']) / 16, 'y': (player_y + grip['y']) / 16, 'w': data['assets'][asset]['w'] / 16, 'h': data['assets'][asset]['h'] / 16, 'note': f"Amal's {direction} grip; {grip['layer']}"})
            screens[filename] = {'label': f"{definition['name']}, {label}", 'squarePx': 16, 'zoom': zoom, 'camera': [camera_x, camera_y], 'things': things}
    metadata = out_dir.parent / 'things.json'
    if metadata.exists():
        previous = json.loads(metadata.read_text()).get('screens', {})
        ordered = {name: screens[name] for name in previous if name in screens}
        ordered.update(screens)
        screens = ordered
    metadata.write_text(json.dumps({'screens': screens}, indent=2) + '\n')
    print(f'Rendered {len(screens)} opening stills from shared placements.')

if __name__ == '__main__': render()
