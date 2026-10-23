"""Place kit: one description of a place becomes both the Stillroom stills and the game data.

A place is composed at native 16 px. Flat things (floor, walls, rugs, paintings) are painted
into the ground layer. Standing things (furniture, trees, buildings) are separate objects drawn
in order of their base line, so the player can walk in front of and behind them. People come
from the shared cast atlas. Solid squares, doors and things to look at are declared next to
the art they belong to, so collision always matches the drawing.

Outputs for place <id>:
  public/revamp/places/<id>/ground.png, objects.png, place.json   (the game reads these)
  docs/stills-revamp/png/<id>-*.png and docs/stills-revamp/things.json   (Stillroom reads these)
"""
import fcntl
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SQ = 16
ZOOM = 4
PUBLIC = ROOT / 'public/revamp/places'
STILLS = ROOT / 'docs/stills-revamp'
CAST_ATLAS = ROOT / 'public/assets/opening/people.png'
CAST_ROWS = json.loads((ROOT / 'public/assets/opening/placements.json').read_text())['peopleRows']
DIRS = {'down': 0, 'left': 1, 'right': 2, 'up': 3}
# Visible squares per screen class (gogo-world-look: phone ~22x11, laptop ~30x19, monitor ~40x22).
VIEWS = {'phone': (22, 12), 'laptop': (30, 19), 'monitor': (40, 22)}

_cast_sheet = None


def cast_frame(cast, direction='down', frame=0):
    global _cast_sheet
    if _cast_sheet is None:
        _cast_sheet = Image.open(CAST_ATLAS).convert('RGBA')
    row = CAST_ROWS.index(cast)
    col = DIRS[direction] * 4 + frame
    return _cast_sheet.crop((col * 16, row * 24, col * 16 + 16, row * 24 + 24))


class Place:
    def __init__(self, pid, label, width, height, void=(14, 10, 18, 255), label_ar=None):
        self.id, self.label, self.w, self.h = pid, label, width, height
        self.label_ar = label_ar
        self.ground = Image.new('RGBA', (width * SQ, height * SQ), void)
        self.objects, self.people, self.doors, self.looks, self.water = [], [], [], [], []
        self.solid = set()
        self.start_at = {'x': 0, 'y': 0, 'dir': 'down'}
        self.things = []
        self.sounds, self.ambience, self.outdoor = [], [], False

    # ------------------------------------------------------------------ building
    def paint(self, img, x, y, name=None, kind='ground', note=''):
        """Flat art in the ground layer, never in front of the player."""
        self.ground.alpha_composite(img.convert('RGBA'), (int(x), int(y)))
        if name:
            self._thing(name, kind, x, y, img.width, img.height, note)

    def obj(self, name, kind, img, x, y, solid='base', look=None, depth=None, note='', frames=None, fps=6, flat=False, when=None):
        """A standing thing. solid='base' blocks the squares under its bottom 16 px;
        a list of (sx, sy) blocks exactly those squares; None blocks nothing.
        frames: extra images of the same size for something that moves (fire, water, cloth);
        flat=True draws it on the ground, under every person and standing thing.
        when: 'fact' or '!fact': the thing (and its solid squares) exists only while that story fact
        is set (or not set), e.g. when='!roadOpen' for a cart that leaves once the road opens."""
        img = img.convert('RGBA')
        x, y = int(x), int(y)
        base = depth if depth is not None else y + img.height
        if flat:
            base = -100000 + y
        anim = [img] + [f.convert('RGBA') for f in (frames or [])]
        entry = {'name': name, 'kind': kind, 'img': img, 'x': x, 'y': y, 'depth': base,
                 'frames': anim if len(anim) > 1 else None, 'fps': fps, 'when': when, 'solid': []}
        self.objects.append(entry)
        squares = []
        if solid == 'base':
            for sx in range(x // SQ, (x + img.width - 1) // SQ + 1):
                for sy in range(max(0, (y + img.height - SQ) // SQ), (y + img.height - 1) // SQ + 1):
                    squares.append((sx, sy))
        elif solid:
            squares = list(solid)
        if when:
            entry['solid'] = squares
        else:
            self.solid.update(squares)
        if look:
            self.looks.append({'name': name, 'squares': [list(s) for s in squares] or look.get('squares', []), **look,
                               **({'when': when} if when else {})})
        self._thing(name, kind, x, y, img.width, img.height, note)
        return squares

    def block(self, *squares):
        self.solid.update(squares)

    def block_rect(self, x0, y0, x1, y1):
        for sx in range(x0, x1 + 1):
            for sy in range(y0, y1 + 1):
                self.solid.add((sx, sy))

    def look(self, name, squares, word=None, text='', **extra):  # extra may carry when='fact'
        """Something flat to look at (a painting, a window): faced from any neighbouring square."""
        self.looks.append({'name': name, 'squares': [list(s) for s in squares], 'word': word, 'text': text, **extra})

    def door(self, square, to, at, facing='down', kind='door', when=None):
        d = {'x': square[0], 'y': square[1], 'to': to, 'at': {'x': at[0], 'y': at[1], 'dir': facing}, 'kind': kind}
        if when:
            d['when'] = when
        self.doors.append(d)

    def person(self, pid, cast, x, y, facing='down', name='', wander=None, talk=None, note='', when=None):
        p = {'id': pid, 'cast': cast, 'row': CAST_ROWS.index(cast), 'x': x, 'y': y, 'dir': facing,
             'name': name, 'wander': wander, 'talk': talk or []}
        if when:
            p['when'] = when
        self.people.append(p)
        self._thing(name or pid, 'person', x * SQ, y * SQ - 8, 16, 24, note)

    def flowing(self, *squares):
        """Water squares that ripple in the game."""
        self.water.extend([list(s) for s in squares])

    def sound(self, name, square, radius=6, volume=1.0):
        """A looping sound coming from one spot (fire, water, hens): louder as the player gets closer."""
        self.sounds.append({'name': name, 'x': square[0], 'y': square[1], 'radius': radius, 'volume': volume})

    def background(self, *names, outdoor=None):
        """Place-wide loops. Outdoor places also get birds by day and insects by night."""
        self.ambience.extend(names)
        if outdoor is not None:
            self.outdoor = outdoor

    def start(self, x, y, facing='down'):
        self.start_at = {'x': x, 'y': y, 'dir': facing}

    def _thing(self, name, kind, x, y, w, h, note):
        self.things.append({'name': name, 'kind': kind, 'x': round(x / SQ, 2), 'y': round(y / SQ, 2),
                            'w': round(w / SQ, 2), 'h': round(h / SQ, 2), 'note': note})

    # ------------------------------------------------------------------ checks
    def facts_used(self):
        names = set()
        for e in self.objects + self.people + self.doors + self.looks:
            if e.get('when'):
                names.update(t.lstrip('!') for t in e['when'].split('&'))
        return sorted(names)

    def states(self):
        """Every combination of the story facts this place reacts to (one empty state if none)."""
        names = self.facts_used()
        return [{n for i, n in enumerate(names) if mask >> i & 1} for mask in range(2 ** len(names))]

    @staticmethod
    def active(entry, facts):
        """when: 'fact', '!fact', or several joined with '&' (all must hold)."""
        w = entry.get('when')
        if not w:
            return True
        return all((t[1:] not in facts) if t.startswith('!') else (t in facts) for t in w.split('&'))

    def solid_in(self, facts):
        solid = set(self.solid)
        for o in self.objects:
            if o['when'] and self.active(o, facts):
                solid.update(o['solid'])
        return solid

    def check(self):
        """Hard rules from the gogo-world-look skill, applied to the data, not the picture,
        in every story state the place can be in."""
        for facts in self.states():
            self._check(facts)

    def _check(self, facts):
        problems = []
        solid = self.solid_in(facts)
        people = [p for p in self.people if self.active(p, facts)]
        doors = [d for d in self.doors if self.active(d, facts)]
        taken = set(solid)
        for p in people:
            if (p['x'], p['y']) in taken:
                problems.append(f"{p['id']} stands on a solid square {(p['x'], p['y'])}")
            taken.add((p['x'], p['y']))
        s = (self.start_at['x'], self.start_at['y'])
        if s in solid:
            problems.append(f'player starts on a solid square {s}')
        for d in doors:
            if (d['x'], d['y']) in solid:
                problems.append(f"door to {d['to']} is on a solid square")
        # every door and person must be reachable from the start; people block the way like walls do
        blocked = solid | {(p['x'], p['y']) for p in people}
        reach, todo = {s}, [s]
        while todo:
            cx, cy = todo.pop()
            for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                if 0 <= nx < self.w and 0 <= ny < self.h and (nx, ny) not in blocked and (nx, ny) not in reach:
                    reach.add((nx, ny)); todo.append((nx, ny))
        for d in doors:
            if (d['x'], d['y']) not in reach:
                problems.append(f"door to {d['to']} cannot be reached")
        for p in people:
            if not any((p['x'] + dx, p['y'] + dy) in reach for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                problems.append(f"nobody can walk up to {p['id']}")
        # every thing to look at can be faced from a square the player can reach (not a door square)
        stand_on = reach - {(d['x'], d['y']) for d in doors}
        for lk in [l for l in self.looks if self.active(l, facts)]:
            sq = [tuple(q) for q in lk['squares']]
            ok = any(q in stand_on for q in sq) if lk.get('walkable') else False
            ok = ok or any((x + dx, y + dy) in stand_on for x, y in sq for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            if not ok:
                problems.append(f"nobody can look at {lk['name']} {sq[:3]}")
        # a thing whose every square already belongs to an earlier thing can never be looked at
        active_looks = [l for l in self.looks if self.active(l, facts)]
        for i, lk in enumerate(active_looks):
            own = {tuple(q) for q in lk['squares']}
            earlier = {tuple(q) for l in active_looks[:i] if not l.get('when') for q in l['squares']}  # story-state cover is temporary
            if own and own <= earlier and lk.get('word'):
                problems.append(f"{lk['name']} is hidden behind something looked at first {sorted(own)[:3]}")
        if problems:
            state = f" (with {', '.join(sorted(facts))})" if facts else ''
            raise SystemExit(f'{self.id}{state}: ' + '; '.join(problems))

    # ------------------------------------------------------------------ rendering
    def compose(self, player=None, facts=frozenset()):
        """Whole place at native size, standing things and people sorted by base line."""
        img = self.ground.copy()
        draws = [(o['depth'], o['img'], o['x'], o['y']) for o in self.objects if self.active(o, facts)]
        for p in [q for q in self.people if self.active(q, facts)]:
            draws.append((p['y'] * SQ + SQ, cast_frame(p['cast'], p['dir']), p['x'] * SQ, p['y'] * SQ - 8))
        if player:
            cast, x, y, facing = player
            draws.append((y * SQ + SQ, cast_frame(cast, facing), x * SQ, y * SQ - 8))
        for _, im, x, y in sorted(draws, key=lambda d: d[0]):
            img.alpha_composite(im, (x, y))
        return img

    def view(self, img, centre, cols, rows):
        """Camera crop the way the game does it: centred on a square, clamped to the place."""
        vw, vh = cols * SQ, rows * SQ
        canvas = Image.new('RGBA', (vw, vh), (14, 10, 18, 255))
        cx = centre[0] * SQ + 8 - vw // 2
        cy = centre[1] * SQ + 8 - vh // 2
        if img.width <= vw:
            cx = -(vw - img.width) // 2
        else:
            cx = max(0, min(cx, img.width - vw))
        if img.height <= vh:
            cy = -(vh - img.height) // 2
        else:
            cy = max(0, min(cy, img.height - vh))
        canvas.alpha_composite(img, (max(0, -cx), max(0, -cy)), (max(0, cx), max(0, cy)))
        return canvas, (cx, cy)

    # ------------------------------------------------------------------ export
    def export(self, player_cast='amal', moments=()):
        """Write the game files and the Stillroom stills. moments: (file_suffix, label, centre, player)."""
        self.check()
        out = PUBLIC / self.id
        out.mkdir(parents=True, exist_ok=True)
        self.ground.save(out / 'ground.png')
        # pack standing things into one atlas, one shelf per row of similar height
        cells = []                      # (object index, frame index, image)
        for i, o in enumerate(self.objects):
            for j, im in enumerate(o['frames'] or [o['img']]):
                cells.append((i, j, im))
        cells.sort(key=lambda c: -c[2].height)
        width = max(256, max((c[2].width for c in cells), default=1))
        x = y = shelf = 0
        placed = {}
        for i, j, im in cells:
            if x + im.width > width:
                x, y, shelf = 0, y + shelf, 0
            placed[(i, j)] = (x, y, im)
            x += im.width
            shelf = max(shelf, im.height)
        atlas = Image.new('RGBA', (width, max(1, y + shelf)), (0, 0, 0, 0))
        objects = []
        for i, o in enumerate(self.objects):
            rects = []
            for j in range(len(o['frames'] or [o['img']])):
                fx, fy, im = placed[(i, j)]
                atlas.alpha_composite(im, (fx, fy))
                rects.append([fx, fy, im.width, im.height])
            entry = {'name': o['name'], 'kind': o['kind'], 'frame': rects[0], 'x': o['x'], 'y': o['y'], 'depth': o['depth']}
            if o['when']:
                entry['when'], entry['solid'] = o['when'], sorted([list(q) for q in o['solid']])
            if len(rects) > 1:
                entry['frames'], entry['fps'] = rects, o['fps']
            objects.append(entry)
        atlas.save(out / 'objects.png')
        data = {'id': self.id, 'label': self.label, 'labelAr': self.label_ar, 'width': self.w, 'height': self.h, 'squarePx': SQ,
                'start': self.start_at, 'solid': sorted([list(s) for s in self.solid]), 'doors': self.doors,
                'looks': self.looks, 'people': self.people, 'water': self.water, 'objects': objects,
                'sounds': self.sounds, 'ambience': self.ambience, 'outdoor': self.outdoor}
        (out / 'place.json').write_text(json.dumps(data, indent=1, ensure_ascii=False))

        # stills: full map, the three screen sizes around the start, then any named moments
        (STILLS / 'png').mkdir(parents=True, exist_ok=True)
        things_file = STILLS / 'things.json'
        start = (self.start_at['x'], self.start_at['y'])
        player = (player_cast, start[0], start[1], self.start_at['dir'])
        full = self.compose(player)
        shots = [(f'{self.id}-full.png', f'{self.label} · whole place', full, (0, 0))]
        for name, (cols, rows) in VIEWS.items():
            im, cam = self.view(full, start, cols, rows)
            shots.append((f'{self.id}-{name}.png', f'{self.label} · {name}', im, cam))
        for suffix, label, centre, who, *rest in moments:
            facts = frozenset(rest[0]) if rest else frozenset()
            im, cam = self.view(self.compose(who, facts), centre, *VIEWS['laptop'])
            shots.append((f'{self.id}-{suffix}.png', f'{self.label} · {label}', im, cam))
        for file, label, im, cam in shots:
            im.resize((im.width * ZOOM, im.height * ZOOM), Image.NEAREST).save(STILLS / 'png' / file)
        # Several builders may export at once: lock the shared Stillroom record while updating it.
        with open(STILLS / '.things.lock', 'w') as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            record = json.loads(things_file.read_text()) if things_file.exists() else {'screens': {}}
            for file, label, im, cam in shots:
                record['screens'][file] = {'label': label, 'squarePx': SQ, 'zoom': ZOOM,
                                           'camera': [cam[0], cam[1]], 'things': self.things}
            things_file.write_text(json.dumps(record, indent=1, ensure_ascii=False))
        return [s[0] for s in shots]
