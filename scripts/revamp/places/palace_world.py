"""The Royal Palace, the eighth world: six district maps and their rooms (from Codex's Palace).

In story order along the palace road from the coast: the Petition court (Shakir) inside the outer
gate; the Chancery court (Maha) where letters are written and sent; the Reading gallery (Husayn) with
its reading stands; the Palace gardens (Naima) with two water channels and the pavilion; the
Consultation court (Nizar) where the council meets; and the Royal court (Rafid) before the white
palace itself, with the scholar's hall where Rashida waits and the manuscript hall where Sakina puts
the eight pages together.
Run: python3 scripts/revamp/places/palace_world.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Outdoor, shop_room, rect_squares, SQ   # noqa: E402
import exterior_kit as K                                   # noqa: E402
import souk_kit as U                                       # noqa: E402
import scholars_kit as Q                                   # noqa: E402
import library_kit as B                                    # noqa: E402
import market_kit as M                                     # noqa: E402
import road_kit as R                                       # noqa: E402
import caravan_kit as V                                    # noqa: E402
import farm_kit as F                                       # noqa: E402
import grove_kit as G                                      # noqa: E402
import interior_kit as IK                                  # noqa: E402
from camp_world import dress                               # noqa: E402

W, H = 40, 28
IVORY = (240, 236, 226)


def road(o, top_to, top_at, bottom_to=None, bottom_at=None, when=None, bottom_dir='down'):
    o.patch(rect_squares(18, 0, 21, H - 1), 'path', 1, wobble=1.6, soften=3)
    for c in (18, 19, 20, 21):
        o.p.door((c, 0), top_to, (c, top_at), 'up', kind='path')
        if bottom_to:
            o.p.door((c, H - 1), bottom_to, (c, bottom_at), bottom_dir, kind='path', when=when)
    o.p.start(19, 1, 'down')


def whiten(piece):
    """The palace is white: warm sandstone goes to ivory plaster, keeping its shading; ink, blue tiles
    and gold stay as they are."""
    img, m = piece
    out = img.copy()
    px = out.load()
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            if not a or r + g + b < 150 or b > r or (r > 190 and g > 140 and b < 80):
                continue
            light = (r * 3 + g * 6 + b) / 10 / 200
            px[x, y] = (min(255, int(IVORY[0] * light)), min(255, int(IVORY[1] * light)), min(255, int(IVORY[2] * light)), a)
    return out, m


def court(o, x0, y0, x1, y1, seed):
    o.pave(x0, y0, x1, y1, seed=seed)
    o.bare = getattr(o, 'bare', set()) | set(rect_squares(x0, y0, x1, y1))


def hedges(o, spots):
    for c, r, n in spots:
        o.stand('hedge', 'plant', Q.hedge(n), c * SQ, (r + 1) * SQ - 22, solid=[(c + i, r) for i in range(n)])


def lamps(o, spots):
    for c, r in spots:
        o.stand('lamp', 'light', K.lantern_post(), c * SQ, (r + 1) * SQ - 32, solid=[(c, r)])


def flags(o, spots):
    for c, r in spots:
        fr = [B.flag_pole(f)[0] for f in range(3)]
        o.stand('flag', 'flag', (fr[0], {'anchor': 40}), c * SQ - 1, (r + 1) * SQ - 40, solid=[(c, r)], frames=fr[1:], fps=3)


def benches(o, spots):
    for c, r in spots:
        o.stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])


def fountain(o, c, r, look=None, running=True):
    fr = [U.fountain(f)[0] for f in range(4)]
    o.stand('fountain', 'fountain', (fr[0], {'anchor': 46}), c * SQ, r * SQ - 16, solid=[(x, y) for x in range(c, c + 4) for y in (r, r + 1)],
            frames=fr[1:] if running else None, fps=4, look=look)


def trees(o, spots, kind='orange'):
    for i, (c, r) in enumerate(spots):
        o.stand('fruit tree', 'tree', F.fruit_tree(kind, seed=c + r), c * SQ, (r + 1) * SQ - 44, solid=[(c, r), (c + 1, r)])


def home(o, name, c, r, to=None, back=None, big=False, look=None):
    o.building(name, whiten(K.home_big() if big else K.home_small()), c, r, to, back, look=look)


def hall(o, name, c, r, to=None, look=None, w=6, door=2):
    o.building(name, whiten(Q.school(w, door, seed=c + r)), c, r, to, (5, 6), look=look)


def outer_wall(o, row, gate_look=None):
    o.wall(1, 17, row=row, seed=1)
    o.wall(22, 17, row=row, seed=22)
    o.stand('the palace gate', 'gate', V.fort_arch(), 18 * SQ + 8, (row + 1) * SQ - 64, solid=[])
    if gate_look:
        o.p.look('the palace gate', [(17, row)], **gate_look)


def petition_court():
    o = Outdoor('palace-gate', 'The Petition court', 'سَاحَةُ الْعَرَائِضِ', W, H, seed=501)
    court(o, 2, 8, 37, 24, 51)
    road(o, 'departure-quay', 26, 'chancery-court', 1, 'palaceArrivalPassed')
    outer_wall(o, 6, gate_look={'word': 'palaceArrivalJustice', 'text': 'The outer gate. A single word is carved over the arch: justice.'})
    flags(o, [(16, 5), (23, 5)])
    o.palms([(2, 2), (8, 3), (12, 1), (27, 2), (33, 3), (37, 1)])
    o.small('milestone', 'stone', R.milestone(), 22, 2)
    hall(o, 'the petition register', 4, 16, 'petition-register', look={'word': None, 'text': 'The petition register, where every request is written in first.'})
    home(o, 'the library office', 26, 9, 'library-office', (5, 6), look={'word': 'maktaba', 'text': 'The library office. Requests for books come here.'})
    home(o, 'the garden office', 32, 9, 'garden-office', (5, 6), look={'word': 'hadiqa', 'text': 'The garden office, with a lemon tree by its door.'})
    fountain(o, 8, 10, look={'word': None, 'text': 'A fountain in the forecourt, cool in the heat.'})
    hedges(o, [(3, 14, 3), (13, 14, 3), (24, 15, 3), (32, 15, 3)])
    lamps(o, [(16, 9), (23, 9), (16, 20), (23, 20)])
    benches(o, [(11, 20), (25, 21), (32, 21)])
    trees(o, [(36, 13), (2, 23)], 'orange')
    o.stand('petition board', 'board', B.join_board(), 12 * SQ, 18 * SQ - 10, solid=[(12, 17), (13, 17)], look={'word': 'palaceArrivalPetition', 'text': 'A board of petitions waiting to be heard.'})
    o.person('shakir', 'palaceshakir', 22, 11, 'left', 'Shakir', note='the petition assessor; gives the trial')
    o.person('mundhir', 'palacemundhir', 17, 8, 'down', 'Mundhir', note='the gatekeeper')
    o.person('lina', 'palacelina', 10, 15, 'right', 'Lina', note='with two petitions')
    o.person('faris', 'palacefaris', 22, 7, 'down', 'Faris', note='a guard at the gate')
    dress(o, 501, avoid=o.bare, drifts=False)
    return o.finish()


def chancery_court():
    o = Outdoor('chancery-court', 'The Chancery court', 'سَاحَةُ الدِّيوَانِ', W, H, seed=511)
    court(o, 3, 9, 36, 22, 52)
    road(o, 'palace-gate', 26, 'gallery-court', 1, 'palaceChanceryPassed')
    home(o, 'the address desk', 4, 4, 'address-desk', (5, 6), look={'word': None, 'text': 'The address desk. Raif writes every envelope.'})
    hall(o, 'the writing room', 9, 3, 'writing-room', look={'word': 'risala', 'text': 'The writing room. You can hear pens scratching inside.'})
    home(o, 'the collation room', 27, 4, 'collation-room', (5, 6), big=True, look={'word': None, 'text': 'The collation room, where every letter is checked before it leaves.'})
    o.stand('rail', 'rail', M.hitching_rail(3), 31 * SQ, 15 * SQ - 2, solid=[(31, 14), (33, 14)])
    fr = [V.horse(f)[0] for f in range(2)]
    o.stand("the runner's horse", 'animal', (fr[0], {'anchor': fr[0].height}), 31 * SQ, 17 * SQ - fr[0].height, solid=[(31, 16), (32, 16)], frames=fr[1:], fps=1,
            look={'word': 'palaceChanceryMail', 'text': "The mail runner's horse, saddled and waiting."})
    for c, r in ((28, 16), (29, 16)):
        o.small('mail bag', 'bag', R.travel_bag(), c, r)
    o.stand('wash fountain', 'fountain', Q.wash_fountain(), 8 * SQ, 15 * SQ - 2, solid=[(8, 15), (9, 15), (10, 15)])
    hedges(o, [(3, 19, 3), (13, 19, 3), (24, 20, 3), (33, 20, 3)])
    lamps(o, [(16, 10), (23, 10), (16, 21), (23, 21)])
    benches(o, [(5, 12), (12, 12)])
    o.palms([(2, 25), (12, 26), (27, 26), (37, 25), (37, 8)])
    o.person('maha', 'palacemaha', 22, 12, 'left', 'Maha', note='the chancery coordinator; gives the trial')
    o.person('marwa', 'palacemarwa', 27, 15, 'right', 'Marwa', note='sends the letters')
    o.person('wafiq', 'palacewafiq', 14, 15, 'left', 'Wafiq', note='a scribe')
    dress(o, 511, avoid=o.bare, drifts=False)
    return o.finish()


def gallery_court():
    o = Outdoor('gallery-court', 'The Reading gallery', 'رِوَاقُ الْقِرَاءَةِ', W, H, seed=521)
    court(o, 3, 9, 36, 23, 53)
    road(o, 'chancery-court', 26, 'palace-gardens', 1, 'palaceGalleryPassed')
    home(o, 'the endings room', 3, 4, 'endings-room', (5, 6), look={'word': None, 'text': 'The endings room. Rasha teaches the little marks.'})
    home(o, 'the comparison room', 9, 4, 'comparison-room', (5, 6), look={'word': None, 'text': 'The comparison room: two copies of everything.'})
    hall(o, 'the amendment room', 26, 3, 'amendment-room', look={'word': None, 'text': 'The amendment room, where corrections are written above the line.'})
    # the gallery itself: two rows of reading stands under the shade, each with a passage on a board
    for c in (6, 10, 14, 25, 29, 33):
        o.stand('shade', 'shade', K.shade_cloth(3), (c - 1) * SQ, 14 * SQ - 30, solid=[(c - 1, 13), (c + 1, 13)])
        o.small('reading stand', 'stand', Q.reading_stand(), c, 14, solid=True)
    o.p.look('a passage', [(6, 14)], word='qiraa', text='A short passage on a reading stand, every letter marked.')
    o.p.look('another passage', [(25, 14)], word='palaceGalleryPassage', text='Another passage, with its corrections above the line.')
    o.stand('passage board', 'board', B.join_board(), 12 * SQ, 21 * SQ - 10, solid=[(12, 20), (13, 20)], look={'word': 'kitab', 'text': 'Pages copied out of a book and pinned up to compare.'})
    hedges(o, [(3, 18, 3), (30, 18, 3)])
    lamps(o, [(16, 10), (23, 10), (16, 22), (23, 22)])
    benches(o, [(6, 21), (26, 21), (32, 21)])
    o.palms([(2, 25), (12, 26), (27, 26), (37, 25), (37, 9), (16, 3)])
    o.person('husayn', 'palacehusayn', 22, 12, 'left', 'Husayn', note='keeper of the gallery; gives the trial')
    o.person('rawan', 'palacerawan', 14, 18, 'up', 'Rawan', note='with the third passage')
    o.person('kinda', 'palacekinda', 28, 17, 'left', 'Kinda', note='reading at the stands')
    dress(o, 521, avoid=o.bare, drifts=False)
    return o.finish()


def palace_gardens():
    o = Outdoor('palace-gardens', 'The Palace gardens', 'حَدَائِقُ الْقَصْرِ', W, H, seed=531)
    o.patch([(x, y) for x in range(W) for y in range(2, H) if not 17 <= x <= 22], 'grass', 4, wobble=3.0, soften=6)
    road(o, 'gallery-court', 26, 'consultation-court', 1, 'palaceGardensPassed')
    home(o, "the keeper's room", 3, 2, 'keeper-room', (5, 6), look={'word': 'palaceGardensGardener', 'text': "Hazim's room, with tools hung by the door."})
    home(o, 'the seed room', 31, 2, 'seed-room', (5, 6), look={'word': None, 'text': 'The seed room. Trays of seedlings stand in the window.'})
    # the two water channels: east running, west shut for repair
    fr = [K.channel(10, f, end_cap=True)[0] for f in range(4)]
    o.p.obj('east channel', 'water', fr[0], 26 * SQ, 14 * SQ, solid=None, flat=True, frames=fr[1:], fps=4)
    o.p.block(*[(26 + i, 14) for i in range(10)]); o.p.flowing(*[(26 + i, 14) for i in range(10)])
    dry = K.channel(10, 0, end_cap=True)[0].copy()
    px = dry.load()
    for y in range(dry.height):
        for x in range(dry.width):
            r, g, b, a = px[x, y]
            if a and b > r + 20:
                px[x, y] = (150, 126, 92, a) if (x + y) % 5 else (132, 110, 80, a)
    o.p.obj('west channel', 'water', dry, 2 * SQ, 14 * SQ, solid=None, flat=True)
    o.p.block(*[(2 + i, 14) for i in range(10)])
    o.small('sluice', 'gate', G.sluice(False), 12, 14)
    o.p.look('the water channels', [(13, 14)], word=None, text='Two water channels run through the garden, east and west.')
    o.p.look('the east channel', [(30, 15)], word='sharq', text='The east channel, running clear.', walkable=True)
    o.p.look('the west channel', [(6, 15)], word='gharb', text='The west channel, shut with a notice on its gate.', walkable=True)
    fountain(o, 9, 9, look={'word': 'palaceGardensFountain', 'text': 'The garden fountain, quiet today to save water.'}, running=False)
    for i, (c, r) in enumerate(((3, 17), (8, 17), (26, 17), (31, 17))):
        bed, _ = G.seedling_bed(4, 2, 0.5 + 0.5 * (i % 2), seed=60 + i)
        o.p.obj('seedling bed', 'garden', bed, c * SQ, r * SQ, solid=None, flat=True)
        o.p.block(*rect_squares(c, r, c + 3, r + 1))
    o.p.look('the young beds', [(4, 19), (5, 19)], word='palaceGardensSeedling', text='Two beds of seedlings, planted last week.', walkable=True)
    o.stand('the pavilion', 'shade', K.shade_cloth(3), 31 * SQ, 23 * SQ - 30, solid=[(31, 22), (33, 22)], look={'word': 'zill', 'text': 'The pavilion: shade, cushions and a view of the fountain.'})
    o.stand('pergola', 'plant', F.vine_trellis(3), 25 * SQ, 9 * SQ - 30, solid=[(25, 8), (26, 8), (27, 8)])
    trees(o, [(3, 8), (13, 8), (24, 11), (34, 9), (2, 23), (13, 23), (26, 24)], 'orange')
    trees(o, [(6, 23), (36, 13)], 'pomegranate')
    hedges(o, [(23, 21, 3), (14, 12, 3)])
    benches(o, [(29, 24), (10, 21)])
    o.person('naima', 'palacenaima', 22, 11, 'left', 'Naima', note='custodian of the gardens; gives the trial')
    o.person('zuhair', 'palacezuhair', 30, 21, 'up', 'Zuhair', note='a visitor at the pavilion')
    o.person('wajdi', 'palacewajdi', 8, 20, 'up', 'Wajdi', note='custodian of the east beds')
    o.person('yasmin', 'palaceyasmin', 15, 10, 'left', 'Yasmin', note='among the blossoms')
    dress(o, 531, drifts=False)
    return o.finish()


def council_court():
    o = Outdoor('consultation-court', 'The Consultation court', 'سَاحَةُ الشُّورَى', W, H, seed=541)
    court(o, 3, 9, 36, 23, 54)
    road(o, 'palace-gardens', 26, 'audience-court', 26, 'palaceCouncilPassed', bottom_dir='up')
    home(o, 'the small council room', 4, 3, 'small-council', (5, 6), big=True, look={'word': None, 'text': 'The small council room, for proposals.'})
    home(o, 'the waiting room', 27, 4, 'waiting-room', (5, 6), look={'word': None, 'text': 'The waiting room, where decisions are written down.'})
    o.building('the council hall', whiten(Q.library(7, 3, seed=33)), 30, 13, look={'word': 'palaceCouncilSession', 'text': 'The council hall. Its doors open only for a session.'})
    o.stand('notice board', 'board', B.join_board(), 13 * SQ, 16 * SQ - 10, solid=[(13, 15), (14, 15)])
    o.p.look('the session notice', [(13, 15), (14, 15)], word=None, text='The session notice, pinned to the board.')
    o.stand('shade', 'shade', K.shade_cloth(3), 5 * SQ, 21 * SQ - 30, solid=[(5, 20), (7, 20)])
    seat = IK.majlis_seat(3, False)
    o.p.obj('cushions', 'seat', seat[0], 5 * SQ, 21 * SQ, solid=None, flat=True)
    o.p.look('the discussion circle', [(6, 21)], word='palaceCouncilCircle', text='Cushions in a ring under the shade: a place to talk things through.', walkable=True)
    fountain(o, 8, 11)
    hedges(o, [(24, 11, 3), (24, 22, 3)])
    lamps(o, [(16, 10), (23, 10), (16, 22), (23, 22)])
    benches(o, [(11, 22), (26, 18)])
    o.palms([(2, 25), (12, 26), (27, 26), (37, 25), (16, 3), (37, 9)])
    o.person('nizar', 'palacenizar', 22, 12, 'left', 'Nizar', note='head of the council; gives the trial')
    o.person('afaf', 'palaceafaf', 11, 17, 'right', 'Afaf', note='with her objection')
    o.person('lama', 'palacelama', 25, 16, 'left', 'Lama', note='keeper of the sessions')
    o.person('ghaydaa', 'palaceghaydaa', 9, 21, 'left', 'Ghaydaa', note='in the discussion circle')
    dress(o, 541, avoid=o.bare, drifts=False)
    return o.finish()


def audience_court():
    o = Outdoor('audience-court', 'The Royal court', 'سَاحَةُ الْمَجْلِسِ الْمَلَكِيِّ', W, H, seed=551)
    court(o, 2, 11, 37, 26, 55)
    # the road arrives from the council court at the bottom and runs up to the palace door
    o.patch(rect_squares(18, 11, 21, H - 1), 'path', 1, wobble=1.6, soften=3)
    for c in (18, 19, 20, 21):
        o.p.door((c, H - 1), 'consultation-court', (c, 26), 'up', kind='path')
    o.p.start(19, 25, 'up')
    front = whiten(B.great_library(13, 6, seed=41))
    o.building('the palace', front, 13, 3, 'audience-hall', (5, 6), look={'word': 'palaceArrivalPalace', 'text': 'The palace: white walls, blue tiles and a gold finial over the door.'})
    for c in (10, 27):
        o.stand('minaret', 'tower', whiten(Q.minaret()), c * SQ, 11 * SQ - 128, solid=[(c, 10), (c + 1, 10)])
    flags(o, [(12, 10), (26, 10)])
    home(o, 'the manuscript room', 3, 12, 'manuscript-room', (5, 6), look={'word': None, 'text': 'The manuscript room. Ghassan keeps the travellers\' accounts.'})
    home(o, "the teachers' room", 3, 19, 'teachers-room', (5, 6), look={'word': None, 'text': "The teachers' room, full of corrected pages."})
    o.building("the palace scholar's hall", whiten(Q.library(7, 3, seed=45)), 29, 12, 'palace-scholar-room', (5, 6),
               look={'word': None, 'text': "The palace scholar's hall, under its white dome."})
    hall(o, 'the manuscript hall', 29, 21, 'manuscript-hall', look={'word': None, 'text': 'The manuscript hall, where the eight pages are put together.'})
    fountain(o, 10, 15, look={'word': None, 'text': 'The great fountain of the royal court.'})
    fountain(o, 24, 15)
    hedges(o, [(9, 22, 3), (24, 22, 3), (13, 12, 3), (23, 12, 3)])
    lamps(o, [(16, 13), (23, 13), (16, 24), (23, 24)])
    benches(o, [(10, 19), (25, 19)])
    o.palms([(2, 2), (7, 4), (32, 2), (37, 4), (2, 26), (37, 26)])
    o.person('rafid', 'palacerafid', 22, 17, 'left', 'Rafid', note='receives the journey; gives the trial')
    o.person('hilal', 'palacehilal', 16, 17, 'right', 'Hilal', note='in the royal court')
    o.person('hamid', 'palacehamid', 26, 21, 'left', 'Hamid', note='an elder of the court')
    o.person('sumayya', 'palacesumayya', 13, 25, 'up', 'Sumayya', note='a teacher with a booklet')
    dress(o, 551, avoid=o.bare, drifts=False)
    return o.finish()


# ------------------------------------------------------------------ rooms
def office(pid, label, label_ar, back_to, at, people, looks=(), tables=None, wall=None, shell='bakery'):
    shelf = IK.goods_shelf()
    return shop_room(pid, label, label_ar, back_to, at, shell=shell,
                     wall=wall or [('books', shelf, 3, 44, None), ('books', shelf, 112, 44, None)],
                     tables=tables if tables is not None else [('desk', 56, 96, [M.bill()[0]])],
                     looks=looks, people=people)


def rooms():
    shelf = IK.goods_shelf()
    desk = [(3, 5), (4, 5), (5, 5)]
    return [
        office('petition-register', 'The petition register', 'سِجِلُّ الْعَرَائِضِ', 'palace-gate', (6, 21),
               [('ruwayda', 'palaceruwayda', 7, 5, 'left', 'Ruwayda', None), ('nuri', 'palacenuri', 2, 5, 'right', 'Nuri', None)],
               looks=[('desk', desk, 'palaceArrivalRegister', 'The petition register, a correction in the margin.', False)]),
        office('library-office', 'The library office', 'مَكْتَبُ الْمَكْتَبَةِ', 'palace-gate', (27, 13),
               [('saleh', 'palacesaleh', 7, 5, 'left', 'Saleh', None)]),
        office('garden-office', 'The garden office', 'مَكْتَبُ الْحَدِيقَةِ', 'palace-gate', (33, 13),
               [('hiba', 'palacehiba', 7, 5, 'left', 'Hiba', None)], wall=[('plants', IK.herb_pot(), 20, 57, [(1, 3)]), ('books', shelf, 112, 44, None)]),
        office('address-desk', 'The address desk', 'مَكْتَبُ الْعَنَاوِينِ', 'chancery-court', (5, 8),
               [('raif', 'palaceraif', 7, 5, 'left', 'Raif', None)],
               looks=[('desk', desk, 'palaceChanceryEnvelope', 'Envelopes in two neat piles.', False)]),
        office('writing-room', 'The writing room', 'غُرْفَةُ الْكِتَابَةِ', 'chancery-court', (11, 8),
               [('jumana', 'palacejumana', 7, 5, 'left', 'Jumana', None), ('badia', 'palacebadia', 2, 5, 'right', 'Badia', None)],
               looks=[('desk', desk, 'palaceChanceryDraft', 'A draft letter, with crossings-out.', False)]),
        office('collation-room', 'The collation room', 'غُرْفَةُ الْمُقَابَلَةِ', 'chancery-court', (28, 9),
               [('talal', 'palacetalal', 7, 5, 'left', 'Talal', None)],
               looks=[('desk', desk, 'palaceArrivalAttachment', 'Two letters with their attachments laid out beside them.', False)]),
        office('endings-room', 'The endings room', 'غُرْفَةُ الْحَرَكَاتِ', 'gallery-court', (4, 8),
               [('rasha', 'palacerasha', 7, 5, 'left', 'Rasha', None)]),
        office('comparison-room', 'The comparison room', 'غُرْفَةُ الْمُقَارَنَةِ', 'gallery-court', (10, 8),
               [('anas', 'palaceanas', 7, 5, 'left', 'Anas', None), ('muadh', 'palacemuadh', 2, 5, 'right', 'Muadh', None)]),
        office('amendment-room', 'The amendment room', 'غُرْفَةُ التَّصْحِيحِ', 'gallery-court', (28, 8),
               [('thurayya', 'palacethurayya', 7, 5, 'left', 'Thurayya', None)]),
        office('keeper-room', "The keeper's room", 'غُرْفَةُ الْبُسْتَانِيِّ', 'palace-gardens', (4, 6),
               [('hazim', 'palacehazim', 7, 5, 'left', 'Hazim', None)], shell='kitchen',
               wall=[('tool rack', M.tool_rack(), 8, 57, [(0, 3), (1, 3)]), ('jars', IK.storage_jars(), 120, 57, [(7, 3), (8, 3)])], tables=[('table', 56, 96, [])]),
        office('seed-room', 'The seed room', 'غُرْفَةُ الْبُذُورِ', 'palace-gardens', (32, 6),
               [('nashwa', 'palacenashwa', 7, 5, 'left', 'Nashwa', None)], shell='kitchen',
               wall=[('herbs', IK.herb_pot(), 20, 57, [(1, 3)]), ('shelf', shelf, 112, 44, None)], tables=[('seed table', 56, 96, [])]),
        office('small-council', 'The small council room', 'غُرْفَةُ الْمَجْلِسِ الصَّغِيرِ', 'consultation-court', (5, 8),
               [('sadiqa', 'palacesadiqa', 7, 5, 'left', 'Sadiqa', None)], tables=[('folio table', 56, 96, [])]),
        office('waiting-room', 'The waiting room', 'غُرْفَةُ الِانْتِظَارِ', 'consultation-court', (28, 8),
               [('abeer', 'palaceabeer', 7, 5, 'left', 'Abeer', None)]),
        office('audience-hall', 'The audience hall', 'قَاعَةُ الْمَجْلِسِ', 'audience-court', (19, 11),
               [('zakiyya', 'palacezakiyya', 7, 5, 'left', 'Zakiyya', None)], tables=[('the frame', 56, 96, [])],
               looks=[('the frame', desk, None, 'A frame with eight places for eight pages.', False)]),
        office('manuscript-room', 'The manuscript room', 'غُرْفَةُ الْمَخْطُوطَاتِ', 'audience-court', (4, 16),
               [('ghassan', 'palaceghassan', 7, 5, 'left', 'Ghassan', None)]),
        office('teachers-room', "The teachers' room", 'غُرْفَةُ الْمُعَلِّمِينَ', 'audience-court', (4, 23),
               [('afnan', 'palaceafnan', 7, 5, 'left', 'Afnan', None)]),
        office('palace-scholar-room', "The palace scholar's hall", 'قَاعَةُ الْعَالِمَةِ', 'audience-court', (32, 19),
               [('rashida', 'palacerashida', 7, 5, 'left', 'Rashida', None)], tables=[('folio table', 56, 96, [])],
               looks=[('folio table', desk, None, 'Seven manuscript pages beside an eighth, still blank.', False)]),
        office('manuscript-hall', 'The manuscript hall', 'قَاعَةُ الْمَخْطُوطِ', 'audience-court', (31, 26),
               [('sakina', 'palacesakina', 7, 5, 'left', 'Sakina', None)], tables=[('the manuscript', 56, 96, [])],
               looks=[('the manuscript', desk, None, 'The manuscript, its pages bound together in order.', False)]),
    ]


if __name__ == '__main__':
    for b in (petition_court, chancery_court, gallery_court, palace_gardens, council_court, audience_court):
        b().export()
        print('built', b.__name__)
    for r in rooms():
        r.export()
        print('built', r.id)
