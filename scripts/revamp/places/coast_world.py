"""The Coastal Port, the seventh world: six district maps and their rooms (from Codex's Coast).

In story order down the coast road from the mountain pass: the Arrival quay (Amin) with the ship that
came in last night; the Boatyard (Marwan) with a hull up on its stocks; the Travel office lane (Bashir)
round the junction; the Islets (Qasim), a causeway out over the sea; the Delivery quay (Hani) with its
warehouses; the Departure quay (Captain Safiya), where the land road to the palace begins and Maryam
waits in the scholar's room.
Run: python3 scripts/revamp/places/coast_world.py
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Outdoor, shop_room, rect_squares, SQ   # noqa: E402
import exterior_kit as K                                   # noqa: E402
import coast_kit as C                                      # noqa: E402
import souk_kit as U                                       # noqa: E402
import scholars_kit as Q                                   # noqa: E402
import library_kit as B                                    # noqa: E402
import market_kit as M                                     # noqa: E402
import road_kit as R                                       # noqa: E402
import caravan_kit as V                                    # noqa: E402
import farm_kit as F                                       # noqa: E402
import interior_kit as IK                                  # noqa: E402
from camp_world import dress                               # noqa: E402

W, H = 40, 28


def road(o, top_to, top_at, bottom_to=None, bottom_at=None, when=None):
    o.patch(rect_squares(18, 0, 21, H - 1), 'path', 1, wobble=1.6, soften=3)
    for c in (18, 19, 20, 21):
        o.p.door((c, 0), top_to, (c, top_at), 'up', kind='path')
        if bottom_to:
            o.p.door((c, H - 1), bottom_to, (c, bottom_at), 'down', kind='path', when=when)
    o.p.start(19, 1, 'down')


def sea(o, water, seed):
    """The sea over the given squares: animated glints, a lighter shallow band and a foam line that
    laps against the shore. The squares are solid and ripple in the game; wet sand rims the land."""
    water = sorted(set(water))
    mask = K.organic_mask(water, W * SQ, H * SQ, seed=seed, wobble=2.6, soften=4)
    depth = K.depth_inside(mask, 6)
    frames = []
    for f in range(4):
        im, _ = C.sea(W, H, f, shore=None, seed=seed)
        a = np.array(im)
        shallow = mask & (depth >= 2) & (depth <= 4)
        a[shallow, :3] = (a[shallow, :3] * 0.55 + np.array(C.SEA_L) * 0.45).astype(np.uint8)
        foam = mask & (depth <= (1 if f % 2 else 2))
        a[foam, :3] = C.FOAM
        a[~mask, 3] = 0
        frames.append(Image.fromarray(a))
    ws = set(water)
    rim = {(x + dx, y + dy) for x, y in ws for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))} - ws
    o.patch([s for s in rim if 0 <= s[0] < W and 0 <= s[1] < H], 'wet', seed + 3, wobble=2.0, soften=4)
    o.p.obj('sea', 'water', frames[0], 0, 0, solid=None, flat=True, frames=frames[1:], fps=3)
    o.p.block(*water)
    o.p.flowing(*water)


def east_sea(x0, wobble_seed=1, straight=(0, -1)):
    """Water from about column x0 to the east edge, the shoreline wandering a square either way except
    along the quay (rows straight[0] to straight[1]), where it runs straight against the planks."""
    import random
    rnd = random.Random(wobble_seed)
    out, x = [], x0
    for y in range(H):
        x = max(x0 - 1, min(x0 + 1, x + rnd.choice((-1, 0, 0, 1))))
        out += [(c, y) for c in range(x0 if straight[0] <= y <= straight[1] else x, W)]
    return out


def ship(o, c, r, look=None, at=None):
    """A moored ship; `at` is a square beside the quay where the player can look at it."""
    fr = [C.ship(f)[0] for f in range(2)]
    o.stand('ship', 'ship', (fr[0], {'anchor': 80}), c * SQ, r * SQ, solid=[], shadow=False, frames=fr[1:], fps=1)
    if look:
        o.p.look('the ship', at, word=look['word'], text=look['text'])


def boat(o, c, r, colour=(60, 120, 160), on_water=True):
    fr = [C.small_boat(f, colour)[0] for f in range(2)]
    o.stand('boat', 'boat', (fr[0], {'anchor': 26}), c * SQ, r * SQ - 4, solid=[] if on_water else [(c, r), (c + 1, r), (c + 2, r)],
            shadow=not on_water, frames=fr[1:] if on_water else None, fps=1)


def deck(o, c0, r0, c1, r1, name='quay', look=None):
    img, _ = C.quay(c1 - c0 + 1, r1 - r0 + 1, seed=c0 + r0)
    o.p.obj(name, 'deck', img, c0 * SQ, r0 * SQ, solid=None, flat=True)
    o.bare = getattr(o, 'bare', set()) | set(rect_squares(c0, r0, c1, r1))
    if look:
        o.p.look(name, [(c0 + 1, r0 + 2)], word=look[0], text=look[1], walkable=True)


def palms(o, spots):
    o.palms(spots)


def posts(o, spots):
    for c, r in spots:
        o.small('mooring post', 'post', C.mooring_post(), c, r)


def crates(o, spots, look=None):
    for i, (c, r) in enumerate(spots):
        o.small('crate', 'crate', K.crate(i % 2), c, r, look=look if i == 0 else None)


def nets(o, c, r):
    o.stand('nets', 'nets', C.nets(), c * SQ, (r + 2) * SQ - 30, solid=[(c, r + 1), (c + 2, r + 1)])


def crane(o, c, r, look=None):
    fr = [C.crane(f)[0] for f in range(2)]
    o.stand('crane', 'crane', (fr[0], {'anchor': 79}), c * SQ, (r + 1) * SQ - 80, solid=[(c, r)], frames=fr[1:], fps=1, look=look)


def lighthouse(o, c, r, look=None):
    fr = [C.lighthouse(f)[0] for f in range(2)]
    o.stand('lighthouse', 'light', (fr[0], {'anchor': 79}), c * SQ, (r + 1) * SQ - 80, solid=[(c, r), (c + 1, r)], frames=fr[1:], fps=1, look=look)


def home(o, name, c, r, to=None, back=None, big=False, look=None):
    o.building(name, K.home_big() if big else K.home_small(), c, r, to, back, look=look)


def stall(o, name, awning, goods, c, r, look=None):
    img, m = U.stall(awning, goods, seed=c + r)
    o.stand(name, 'stall', (img, m), c * SQ, r * SQ, solid=[(c + a, r + b) for a, b in m['solid']], look=look)


def rocks(o, spots):
    for i, (c, r) in enumerate(spots):
        o.small('rock', 'rock', K.rock_small(i % 3), c, r)


def gulls(o, spots):
    """Gulls standing on the sand, bobbing."""
    for c, r in spots:
        fr = [C.gull(f)[0] for f in range(2)]
        o.stand('gull', 'animal', (fr[0], {'anchor': fr[0].height}), c * SQ + 2, (r + 1) * SQ - fr[0].height, solid=[(c, r)], frames=fr[1:], fps=2)


# ------------------------------------------------------------------ the six districts
def harbour_quay():
    o = Outdoor('harbour-quay', 'The Arrival quay', 'رَصِيفُ الْوُصُولِ', W, H, seed=401)
    road(o, 'pass-gate', 26, 'boatyard', 1, 'coastalArrivalPassed')
    water = east_sea(32, 4, straight=(5, 23))
    sea(o, water, 401)
    deck(o, 25, 6, 31, 22, 'the quay', look=('rasif', 'The quay: wide planks, wet with spray.'))
    ship(o, 32, 6, look={'word': 'safina', 'text': 'The ship that came in last night, tied up and quiet.'}, at=[(32, 9), (32, 10)])
    o.p.look('the harbour', [(32, 15), (32, 16)], word='mina', text='The harbour, full of masts.')
    boat(o, 33, 16); boat(o, 35, 21, (170, 80, 60))
    posts(o, [(31, 8), (31, 13), (31, 18), (31, 21)])
    crane(o, 25, 20, look={'word': 'rafia', 'text': 'The harbour crane, its net of sacks swinging.'})
    crates(o, [(28, 12), (29, 12)], look={'word': 'sunduq', 'text': 'Two crates, just off the ship, each with a label.'})
    o.small('bags', 'sack', K.sack(1), 29, 20)
    boat(o, 2, 10, (176, 96, 70), on_water=False)
    for c, r in ((16, 9), (16, 10), (3, 12)):
        o.small('jar', 'jar', K.jar(c % 2), c, r)
    o.small('anchor', 'anchor', C.anchor(), 25, 23, look={'word': 'mirsat', 'text': 'A big iron anchor, leaning against a post.'})
    lighthouse(o, 28, 24, look={'word': 'manara', 'text': 'The lighthouse at the end of the quay.'})
    arch = V.fort_arch()
    o.stand('the harbour gate', 'gate', arch, 18 * SQ + 8, 6 * SQ - 64, solid=[])
    o.p.look('harbour gate', [(17, 5)], word='bawwaba', text='The harbour gate: an old stone arch over the road.')
    for x0 in (12, 23):
        o.wall(x0, 5, row=5, seed=x0)
    home(o, 'the storehouse', 4, 7, 'quay-store', (5, 6), big=True, look={'word': 'makhzan', 'text': 'The harbour storehouse, its doors wide open.'})
    home(o, 'the record room', 11, 8, 'record-room', (4, 6), look={'word': None, 'text': 'The record room. Fadil writes everything down.'})
    o.pave(3, 17, 15, 24, seed=41)
    fr = [U.fountain(f)[0] for f in range(4)]
    o.stand('fountain', 'fountain', (fr[0], {'anchor': 46}), 7 * SQ, 19 * SQ - 2, solid=[(x, y) for x in range(7, 11) for y in (19, 20)], frames=fr[1:], fps=4)
    o.p.look("the travellers' court", [(6, 18)], word=None, text="The travellers' court, where people off the boats sit and wait.", walkable=True)
    for c, r in ((4, 22), (12, 22)):
        o.stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    nets(o, 2, 14)
    stall(o, 'thread stall', 'teal', 'thread', 12, 13, look={'word': None, 'text': 'A stall selling thread and twine for mending nets.'})
    palms(o, [(2, 3), (9, 3), (15, 3), (2, 26), (15, 26), (23, 2)])
    gulls(o, [(24, 10), (23, 20)])
    rocks(o, [(1, 9), (16, 12), (24, 26), (16, 16)])
    o.person('amin', 'coastamin', 23, 9, 'left', 'Amin', note='the harbour mentor; gives the trial')
    o.person('adil', 'coastadil', 27, 10, 'left', 'Adil', note='the sailor on the quay')
    o.person('huda', 'coasthuda', 16, 7, 'down', 'Huda', note='at the harbour gate')
    o.person('salwa', 'coastsalwa', 6, 22, 'up', 'Salwa', note="in the travellers' court")
    o.person('jamil', 'coastjamil', 28, 13, 'left', 'Jamil', note='a porter by the crates')
    o.person('rima', 'coastrima', 13, 16, 'right', 'Rima', note='a girl watching the sea')
    dress(o, 401, avoid=set(water) | getattr(o, 'bare', set()), drifts=False)
    return o.finish()


def boatyard():
    o = Outdoor('boatyard', 'The Boatyard', 'حَوْضُ السُّفُنِ', W, H, seed=411)
    road(o, 'harbour-quay', 26, 'travel-lane', 1, 'coastalBoatyardPassed')
    water = east_sea(32, 7, straight=(16, 25))
    sea(o, water, 411)
    o.patch(rect_squares(23, 7, 30, 15), 'earth', 2, wobble=2.0, soften=5)
    o.stand('the hull', 'hull', C.hull_on_stocks(False), 24 * SQ, 13 * SQ - 44, solid=[(x, 12) for x in range(24, 29)], when='!step:coastalBoatyard:2')
    o.stand('the hull', 'hull', C.hull_on_stocks(True), 24 * SQ, 13 * SQ - 44, solid=[(x, 12) for x in range(24, 29)], when='step:coastalBoatyard:2')
    o.p.look('the hull', [(25, 12), (26, 12), (27, 12)], word='lawh', text='A boat up on its stocks. One plank in its side is new.')
    deck(o, 28, 17, 31, 24, 'the slipway')
    boat(o, 34, 12); boat(o, 35, 20, (90, 140, 80))
    boat(o, 24, 18, (160, 110, 60), on_water=False)
    crane(o, 30, 9)
    for c, r in ((5, 12), (8, 12)):
        o.stand('timber', 'timber', M.timber(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    o.small('tar pot', 'jar', K.jar(1), 22, 14, look={'word': 'qitran', 'text': 'A pot of black tar, warm and sticky.'})
    o.stand('work board', 'board', B.join_board(), 12 * SQ, 12 * SQ - 10, solid=[(12, 11), (13, 11)], look={'word': None, 'text': 'The work account, pinned up for everyone to see.'})
    home(o, 'the timber shop', 4, 4, 'timber-shop', (5, 6), big=True, look={'word': 'khashab', 'text': 'The timber shop. Planks are stacked against the wall.'})
    o.building('the sail loft', Q.school(6, 2, seed=8), 9, 16, 'sail-loft', (5, 6), look={'word': 'shiraa', 'text': 'The sail loft. A sail hangs from the upper window.'})
    nets(o, 2, 21)
    o.small('rope', 'rope', V.rope_coil(), 23, 9, look={'word': 'habl', 'text': 'Rope, coiled ready for the launch.'})
    for c, r in ((15, 6), (15, 7)):
        o.small('crate', 'crate', K.crate(c % 2), c, r)
    palms(o, [(2, 3), (11, 3), (2, 17), (16, 24), (5, 26)])
    gulls(o, [(26, 22), (22, 5)])
    rocks(o, [(1, 12), (16, 14), (24, 26)])
    o.person('marwan', 'coastmarwan', 22, 10, 'left', 'Marwan', note='the boatyard master; gives the trial')
    o.person('ruqayya', 'coastruqayya', 26, 14, 'up', 'Ruqayya', note='checking the hull')
    o.person('yasir', 'coastyasir', 14, 12, 'left', 'Yasir', note='at the work account')
    o.person('nasir', 'coastnasir', 23, 16, 'right', 'Nasir', note='tarring')
    o.person('yunus', 'coastyunus', 8, 23, 'up', 'Yunus', note='a boy with a compass')
    dress(o, 411, avoid=set(water) | getattr(o, 'bare', set()), drifts=False)
    return o.finish()


def travel_lane():
    o = Outdoor('travel-lane', 'The Travel office lane', 'دَرْبُ مَكْتَبِ السَّفَرِ', W, H, seed=421)
    road(o, 'boatyard', 26, 'islets', 1, 'coastalTravelPassed')
    o.patch(rect_squares(0, 13, W - 1, 15), 'path', 3, wobble=1.6, soften=3)
    o.patch(rect_squares(32, 15, 35, 24), 'path', 4, wobble=1.6, soften=3)
    o.p.look('the junction', [(19, 14), (20, 14)], word='muftaraq', text='The junction, where the coast road crosses the lane.', walkable=True)
    o.p.look('the bend', [(33, 17), (34, 17)], word='munataf', text='The lane bends south here.', walkable=True)
    o.small('first stop', 'stone', R.milestone(), 36, 23)
    o.p.look('the first stop', [(36, 23)], word=None, text='A marker for the first stop, past the bend.')
    o.building('the travel office', Q.school(6, 2, seed=12), 3, 3, 'travel-office', (5, 6), look={'word': None, 'text': 'The travel office. A queue of travellers waits outside.'})
    home(o, 'the logbook room', 11, 4, 'logbook-room', (4, 6), look={'word': None, 'text': 'The logbook room. Every date on the coast is written in here.'})
    home(o, "Hind's house", 25, 3, 'hind-home', (4, 6), look={'word': None, 'text': "Hind's house. She kept the travel book for thirty years."})
    o.building('a shop', U.shop(5, 'teal', 'cloth', 1, seed=21), 31, 3, look={'word': None, 'text': 'A shop selling travel bags and rope sandals.'})
    o.stand('announcement board', 'board', B.join_board(), 13 * SQ, 18 * SQ - 10, solid=[(13, 17), (14, 17)], look={'word': 'ilan', 'text': 'The announcement board: the meeting is now in the evening.'})
    o.stand('route board', 'board', V.route_board(), 24 * SQ, 18 * SQ - 30, solid=[(24, 17), (25, 17)], look={'word': 'kharita', 'text': 'A map of the coast road, painted on a board.'})
    home(o, 'a house', 3, 19, big=True)
    home(o, 'a house', 25, 19)
    for c, r in ((9, 22), (14, 22)):
        o.stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    stall(o, 'soap stall', 'plum', 'soap', 9, 8, look={'word': None, 'text': 'Soap for the road, wrapped in paper.'})
    o.small('travel bag', 'bag', R.travel_bag(), 16, 11)
    palms(o, [(1, 11), (16, 3), (25, 11), (38, 11), (30, 18), (38, 26), (1, 26)])
    rocks(o, [(37, 8), (16, 24)])
    o.person('bashir', 'coastbashir', 22, 10, 'left', 'Bashir', note='the travel mentor; gives the trial')
    o.person('samir', 'coastsamir', 23, 16, 'left', 'Samir', note='at the junction')
    o.person('ghada', 'coastghada', 15, 12, 'down', 'Ghada', note='a traveller with her papers')
    dress(o, 421, drifts=False)
    return o.finish()


def islets():
    o = Outdoor('islets', 'The Islets', 'الْجُزُرُ', W, H, seed=431)
    road(o, 'travel-lane', 26, 'delivery-quay', 1, 'coastalIsletsPassed')
    land = set(rect_squares(16, 0, 23, H - 1))
    land |= set(o.ellipse(9, 10, 7, 5.5)) | set(rect_squares(12, 1, 14, 5)) | set(o.ellipse(31, 16, 8.5, 7.5)) | set(rect_squares(12, 6, 16, 9)) | set(rect_squares(23, 14, 25, 18))
    land |= set(o.ellipse(6, 23, 5, 3.5)) | set(rect_squares(8, 15, 9, 20))
    water = [(x, y) for x in range(W) for y in range(H) if (x, y) not in land]
    sea(o, water, 431)
    o.patch([s for s in land if s[0] < 16 or s[0] > 23], 'sand_light', 5, wobble=2.0, soften=5)
    deck(o, 12, 1, 14, 5, 'the ferry pier')
    ship(o, 2, -1)
    o.p.look('the ferry', [(11, 2)], word='abbara', text='The ferry, tied up for the day.')
    o.stand('ferry post', 'post', C.marker_pole(), 15 * SQ, 7 * SQ - 40, solid=[(15, 6)])
    o.p.look('the ferry stop', [(15, 6)], word=None, text='The ferry stop: a post with the times painted on it.')
    # the east islet: the low hill, the pole in line with it, the slope down to the landmark
    hill = K.ledge_big(5, 1)
    o.stand('the low hill', 'rock', hill, 28 * SQ, 11 * SQ, solid=[(x, y) for x in range(28, 33) for y in (11, 12)])
    o.p.look('the low hill', [(30, 12), (31, 12)], word='hadba', text='A low hill of sand and rock.')
    o.stand('the pole', 'post', C.marker_pole(), 26 * SQ, 17 * SQ - 40, solid=[(26, 16)])
    o.p.look('the pole', [(26, 16)], word='amud', text='A tall sighting pole with a red rag at the top.')
    o.stand('the landmark', 'rock', C.arch_rock(), 36 * SQ, 18 * SQ - 48, solid=[(36, 17), (37, 17)])
    o.p.look('the landmark', [(36, 17), (37, 17)], word='maalam', text='The landmark: a tall rock with a hole worn through it.')
    for i, (c, r) in enumerate(((35, 19), (37, 19), (34, 18))):
        o.small('pebbles', 'rock', K.rock_small(i), c, r)
    # the west islet: watch shelter and the fisher's house
    o.stand('watch shelter', 'shade', K.shade_cloth(3), 5 * SQ, 13 * SQ - 30, solid=[(5, 12), (7, 12)], look={'word': None, 'text': 'The watch shelter, open to the sea on every side.'})
    home(o, "the fisher's house", 4, 7, 'fisher-house', (4, 6), look={'word': None, 'text': "Layla's house. Fish dry on a line by the door."})
    nets(o, 9, 4)
    boat(o, 11, 12, (190, 150, 60), on_water=False)
    boat(o, 27, 24, (60, 120, 160))
    palms(o, [(4, 10), (12, 11), (30, 21), (33, 11), (25, 13), (5, 23)])
    gulls(o, [(29, 19), (10, 7), (7, 24)])
    o.person('qasim', 'coastqasim', 22, 6, 'left', 'Qasim', note='the ferry master; gives the trial')
    o.person('mays', 'coastmays', 14, 7, 'left', 'Mays', note='at the ferry stop')
    o.person('rafiq', 'coastrafiq', 28, 17, 'right', 'Rafiq', note='on the islet path')
    o.person('nadia', 'coastnadia', 6, 14, 'up', 'Nadia', note='in the watch shelter')
    o.person('usama', 'coastusama', 6, 22, 'right', 'Usama', talk=['I count the boats out in the morning and back in the evening. Same number, every day, God willing.'])
    dress(o, 431, avoid=set(water) | getattr(o, 'bare', set()), drifts=False)
    return o.finish()


def delivery_quay():
    o = Outdoor('delivery-quay', 'The Delivery quay', 'رَصِيفُ التَّوْصِيلِ', W, H, seed=441)
    road(o, 'islets', 26, 'departure-quay', 1, 'coastalDeliveriesPassed')
    water = east_sea(32, 9, straight=(3, 25))
    sea(o, water, 441)
    deck(o, 26, 4, 31, 24, 'the delivery quay')
    o.stand('railing', 'fence', F.rail_fence(3), 26 * SQ, 12 * SQ - 6, solid=[(26, 11), (27, 11), (28, 11)], look={'word': 'hajiz', 'text': 'A railing along the wet boards.'})
    for i, (c, r) in enumerate(((24, 15), (25, 15))):
        o.small('crates', 'crate', K.crate(i), c, r)
    o.p.look('the cart', [(24, 15)], word=None, text='A hand cart, stacked with crates, blocking the lane.')
    o.stand('plank bridge', 'bridge', K.plank_bridge(), 23 * SQ, 18 * SQ, solid=[], shadow=False)
    o.p.look('the little bridge', [(23, 18)], word=None, text='A little plank bridge round the side.', walkable=True)
    ship(o, 33, 14)
    boat(o, 34, 6)
    crane(o, 30, 8)
    posts(o, [(31, 6), (31, 20)])
    home(o, 'the cargo store', 4, 3, 'cargo-store', (5, 6), big=True, look={'word': None, 'text': 'The cargo store. Mazen packs everything that leaves the coast.'})
    home(o, 'the repair shed', 11, 4, 'repair-shed', (4, 6), look={'word': None, 'text': 'The repair shed, for anything that arrives broken or wet.'})
    o.building('the dispatch office', Q.school(6, 2, seed=14), 3, 15, 'dispatch-office', (5, 6), look={'word': None, 'text': 'The dispatch office: every packet is written up here.'})
    home(o, "Hani's house", 12, 17, 'hani-home', (4, 6), look={'word': None, 'text': "Hani's house, right by the quay."})
    for c, r in ((10, 11), (11, 11), (12, 11), (6, 12)):
        o.small('sack', 'sack', K.sack(c % 2), c, r)
    for c, r in ((28, 18), (29, 18), (28, 19)):
        o.small('crate', 'crate', K.crate(c % 2), c, r)
    palms(o, [(2, 11), (16, 3), (23, 3), (2, 25), (16, 25)])
    gulls(o, [(27, 22), (24, 7)])
    o.person('hani', 'coasthani', 22, 9, 'left', 'Hani', note='the delivery mentor; gives the trial')
    o.person('alya', 'coastalya', 28, 8, 'left', 'Alya', note='with the packet')
    o.person('taha', 'coasttaha', 26, 14, 'left', 'Taha', note='in the warehouse lane')
    dress(o, 441, avoid=set(water) | getattr(o, 'bare', set()), drifts=False)
    return o.finish()


def departure_quay():
    o = Outdoor('departure-quay', 'The Departure quay', 'رَصِيفُ الْمُغَادَرَةِ', W, H, seed=451)
    road(o, 'delivery-quay', 26, 'palace-gate', 1, 'coastalMasterPassed')
    water = east_sea(32, 11, straight=(4, 21))
    sea(o, water, 451)
    deck(o, 25, 5, 31, 20, 'the departure quay')
    ship(o, 32, 7, look={'word': 'marsa', 'text': "Captain Safiya's ship, at anchor for the week."}, at=[(32, 9), (32, 10)])
    o.p.look('gangway', [(31, 12)], word=None, text='The gangway, pulled up: nobody boards this week.', walkable=True)
    posts(o, [(31, 7), (31, 15), (31, 19)])
    boat(o, 34, 18); boat(o, 33, 23, (150, 70, 90))
    o.small('anchor', 'anchor', C.anchor(), 26, 21)
    lighthouse(o, 28, 23)
    home(o, 'the departure office', 4, 4, 'departure-office', (5, 6), big=True, look={'word': None, 'text': 'The departure office. Tickets, permits and stamps.'})
    o.building("the scholar's room", Q.library(7, 3, seed=19), 7, 15, 'coastal-scholar-room', (5, 6), look={'word': None, 'text': "The scholar's room, a quiet domed hall by the sea."})
    o.small('marker stone', 'stone', R.milestone(), 17, 25)
    o.p.look('the palace road marker', [(17, 25)], word=None, text='A marker stone where the land road to the palace begins.')
    for c, r in ((12, 10), (13, 10)):
        o.small('bags', 'bag', R.travel_bag(), c, r)
    for c, r in ((26, 9), (27, 9)):
        o.small('crate', 'crate', K.crate(c % 2), c, r)
    palms(o, [(2, 3), (12, 3), (2, 13), (16, 12), (2, 25), (23, 25)])
    gulls(o, [(24, 14), (15, 22)])
    o.person('safiya', 'coastsafiya', 22, 9, 'left', 'Safiya', note='the captain; gives the trial')
    o.person('zaki', 'coastzaki', 27, 12, 'left', 'Zaki', note='a passenger with nowhere to go')
    o.person('bassam', 'coastbassam', 24, 18, 'left', 'Bassam', note='on the boarding walk')
    dress(o, 451, avoid=set(water) | getattr(o, 'bare', set()), drifts=False)
    return o.finish()


# ------------------------------------------------------------------ rooms
def rooms():
    shelf = IK.goods_shelf()
    jars = IK.storage_jars()
    return [
        shop_room('quay-store', 'The storehouse', 'الْمَخْزَنُ', 'harbour-quay', (5, 12), shell='kitchen', w=11,
                  wall=[('sacks', IK.sacks_pile(), 6, 57, [(0, 3), (1, 3)]), ('shelf', shelf, 64, 44, None), ('jars', jars, 136, 57, [(8, 3), (9, 3)])],
                  tables=[('manifest table', 56, 96, [M.bill()[0]])],
                  looks=[('manifest table', [(3, 5), (4, 5), (5, 5)], 'sijill', 'The register, open at last night\'s ship.', False)],
                  people=[('basma', 'coastbasma', 7, 5, 'left', 'Basma', None)]),
        shop_room('record-room', 'The record room', 'غُرْفَةُ السِّجِلَّاتِ', 'harbour-quay', (12, 12), w=9, door=4,
                  wall=[('records', shelf, 3, 44, None), ('records', shelf, 98, 44, None)],
                  tables=[('record table', 40, 96, [M.bill()[0]])],
                  looks=[('record table', [(2, 5), (3, 5), (4, 5)], 'tasheeh', 'A register with a correction written neatly beside the old line.', False)],
                  people=[('fadil', 'coastfadil', 6, 5, 'left', 'Fadil', None)]),
        shop_room('timber-shop', 'The timber shop', 'مَتْجَرُ الْخَشَبِ', 'boatyard', (5, 9), shell='kitchen',
                  wall=[('timber', M.timber(), 8, 57, [(0, 3), (1, 3)]), ('tool rack', M.tool_rack(), 120, 57, [(7, 3), (8, 3)])],
                  tables=[('workbench', 56, 96, [])],
                  looks=[('tool rack', [(7, 3), (8, 3)], 'mishbak', 'Clamps and planes on the rack.', False)],
                  people=[('bilal', 'coastbilal', 7, 5, 'left', 'Bilal', None)]),
        shop_room('sail-loft', 'The sail loft', 'مَشْغَلُ الْأَشْرِعَةِ', 'boatyard', (11, 21), w=11,
                  wall=[('cloth', shelf, 3, 44, None), ('thread', jars, 136, 57, [(8, 3), (9, 3)])],
                  tables=[('cutting table', 56, 96, [])],
                  looks=[('cutting table', [(3, 5), (4, 5), (5, 5)], 'qumash', 'The sail spread out, a measuring cord across the tear.', False)],
                  people=[('dana', 'coastdana', 7, 5, 'left', 'Dana', None)]),
        shop_room('travel-office', 'The travel office', 'مَكْتَبُ السَّفَرِ', 'travel-lane', (5, 8), w=11,
                  wall=[('records', shelf, 3, 44, None), ('water', IK.water_station(), 136, 57, [(8, 3), (9, 3)])],
                  tables=[('ticket counter', 56, 96, [M.bill()[0]])],
                  looks=[('ticket counter', [(3, 5), (4, 5), (5, 5)], 'taqwim', 'The calendar, with every sailing marked.', False)],
                  people=[('nawal', 'coastnawal', 7, 5, 'left', 'Nawal', None)]),
        shop_room('logbook-room', 'The logbook room', 'غُرْفَةُ الدَّفْتَرِ', 'travel-lane', (12, 8), w=9, door=4,
                  wall=[('logbooks', shelf, 3, 44, None), ('logbooks', shelf, 98, 44, None)],
                  tables=[('logbook table', 40, 96, [M.bill()[0]])],
                  looks=[('logbook table', [(2, 5), (3, 5), (4, 5)], 'tasjil', 'The dated logbook, open at this week.', False)],
                  people=[('luay', 'coastluay', 6, 5, 'left', 'Luay', None)]),
        shop_room('hind-home', "Hind's house", 'بَيْتُ هِنْد', 'travel-lane', (26, 7), shell='kitchen', w=9, door=4,
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('shelf', IK.wall_shelf(), 100, 26, None)],
                  tables=[('table', 56, 96, [IK.dallah()])],
                  people=[('hind', 'coasthind', 6, 5, 'left', 'Hind', None)]),
        shop_room('fisher-house', "The fisher's house", 'بَيْتُ الصَّيَّادَةِ', 'islets', (5, 11), shell='kitchen', w=9, door=4,
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('jars', jars, 100, 57, [(6, 3), (7, 3)])],
                  tables=[('table', 56, 96, [])],
                  people=[('layla', 'coastlayla', 6, 5, 'left', 'Layla', ['The tide comes in twice a day. I have never once seen it forget.'])]),
        shop_room('cargo-store', 'The cargo store', 'مَخْزَنُ الْبَضَائِعِ', 'delivery-quay', (5, 8), shell='kitchen', w=11,
                  wall=[('sacks', IK.sacks_pile(), 6, 57, [(0, 3), (1, 3)]), ('jars', jars, 136, 57, [(8, 3), (9, 3)])],
                  tables=[('packing table', 56, 96, [])],
                  people=[('mazen', 'coastmazen', 7, 5, 'left', 'Mazen', ['Wrap it twice, tie it once, write it down three times.'])]),
        shop_room('repair-shed', 'The repair shed', 'سَقِيفَةُ الْإِصْلَاحِ', 'delivery-quay', (12, 8), shell='kitchen', w=9, door=4,
                  wall=[('tool rack', M.tool_rack(), 8, 57, [(0, 3), (1, 3)]), ('shelf', IK.wall_shelf(), 100, 26, None)],
                  tables=[('repair bench', 40, 96, [])],
                  looks=[('repair bench', [(2, 5), (3, 5), (4, 5)], None, 'A damp packet on the repair bench.', False)],
                  people=[('suhaila', 'coastsuhaila', 6, 5, 'left', 'Suhaila', None)]),
        shop_room('dispatch-office', 'The dispatch office', 'مَكْتَبُ الْإِرْسَالِ', 'delivery-quay', (5, 20), w=11,
                  wall=[('records', shelf, 3, 44, None), ('records', shelf, 136, 44, None)],
                  tables=[('dispatch desk', 56, 96, [M.bill()[0]])],
                  people=[('nisrin', 'coastnisrin', 7, 5, 'left', 'Nisrin', None)]),
        shop_room('hani-home', "Hani's house", 'بَيْتُ هَانِي', 'delivery-quay', (13, 21), shell='kitchen', w=9, door=4,
                  wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('shelf', IK.wall_shelf(), 100, 26, None)],
                  tables=[('table', 56, 96, [IK.dallah()])],
                  people=[('lubaba', 'coastlubaba', 6, 5, 'left', 'Lubaba', ['My son Hani has carried packets on this quay since he was twelve. Not one has ever been lost.'])]),
        shop_room('departure-office', 'The departure office', 'مَكْتَبُ الْمُغَادَرَةِ', 'departure-quay', (5, 9), w=11,
                  wall=[('records', shelf, 3, 44, None), ('water', IK.water_station(), 136, 57, [(8, 3), (9, 3)])],
                  tables=[('permit desk', 56, 96, [M.bill()[0]])],
                  looks=[('permit desk', [(3, 5), (4, 5), (5, 5)], 'rukhsa', 'Permits, stamped and waiting.', False)],
                  people=[('amira', 'coastamira', 7, 5, 'left', 'Amira', None)]),
        shop_room('coastal-scholar-room', "The scholar's room", 'غُرْفَةُ الْعَالِمَةِ', 'departure-quay', (10, 22),
                  wall=[('books', shelf, 3, 44, None), ('books', shelf, 35, 44, None), ('books', shelf, 112, 44, None)],
                  tables=[('folio table', 56, 96, [])],
                  looks=[('folio table', [(3, 5), (4, 5), (5, 5)], None, 'Six manuscript pages beside a seventh, still blank.', False)],
                  people=[('maryam', 'coastmaryam', 7, 5, 'left', 'Maryam', None)]),
    ]


if __name__ == '__main__':
    for b in (harbour_quay, boatyard, travel_lane, islets, delivery_quay, departure_quay):
        b().export()
        print('built', b.__name__)
    for r in rooms():
        r.export()
        print('built', r.id)
