"""The Farmland, the fourth world: six district maps and their rooms (from Codex's Farmland).

In story order: the Farm Square (Naim) with its fields and beds; the Canal Junction (Hamid) where the
canal splits right and left; the orchard Sorting yard (Salih); the Keeper's yard (Yahya) with its
animals, trough and pasture gate; the Workshop court (Sadiq) with the mill and joinery; the Harvest
green (Fathi) with the barn, and Akram in the seed library.
Run: python3 scripts/revamp/places/farm_world.py
"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Outdoor, shop_room, rect_squares, SQ   # noqa: E402
import exterior_kit as K                                   # noqa: E402
import souk_kit as U                                       # noqa: E402
import grove_kit as G                                      # noqa: E402
import farm_kit as F                                       # noqa: E402
import market_kit as M                                     # noqa: E402
import library_kit as B                                    # noqa: E402
import interior_kit as IK                                  # noqa: E402

W, H = 40, 28


def road(o, top_to, top_at, bottom_to=None, bottom_at=None, when=None):
    o.patch(rect_squares(18, 0, 21, H - 1), 'path', 1, wobble=1.6, soften=3)
    for c in (18, 19, 20, 21):
        o.p.door((c, 0), top_to, (c, top_at), 'up', kind='path')
        if bottom_to:
            o.p.door((c, H - 1), bottom_to, (c, bottom_at), 'down', kind='path', when=when)
    o.p.start(19, 1, 'down')


def fence_run(o, x0, y, n, gate_at=None, broken=False, when=None, name='fence'):
    for i in range(n):
        x = x0 + i
        gate = gate_at is not None and x == gate_at
        o.stand(name if not gate else 'pasture gate', 'fence', F.rail_fence(1, gate, broken and gate), x * SQ, y * SQ - 2, solid=[(x, y)], shadow=False)


def animals(o, kind, spots, look=None):
    for i, (c, r) in enumerate(spots):
        fr = [F.animal(kind, f)[0] for f in range(2)]
        o.stand(kind, 'animal', (fr[0], {'anchor': fr[0].height}), c * SQ + (16 - fr[0].width) // 2, (r + 1) * SQ - fr[0].height, solid=[(c, r)],
                frames=fr[1:], fps=1, look=look if i == 0 else None)


def farm_square():
    o = Outdoor('farm-square', 'The Farm Square', 'سَاحَةُ الْمَزْرَعَةِ', W, H, seed=191)
    road(o, 'council-court', 26, 'canal-junction', 1, 'farmVillagePassed')
    F.paint_wheat(o.g, 2, 3, 12, 6, ripe=False, seed=2)
    F.paint_wheat(o.g, 25, 3, 13, 6, ripe=True, seed=3)
    o.p.look('fields', [(8, 8), (30, 8)], word='haql', text='Fields as far as you can see, green on one side, gold on the other.', walkable=True)
    for i, (bx, by, grown) in enumerate(((3, 12, 0.15), (8, 12, 0.15), (24, 12, 1.0), (29, 12, 1.0))):
        bed, _ = G.seedling_bed(4, 2, grown, seed=i + 7)
        o.p.obj('bed', 'garden', bed, bx * SQ, by * SQ, solid=None, flat=True)
        o.p.block(*rect_squares(bx, by, bx + 3, by + 1))
    o.p.look('seed bed', [(3, 14), (4, 14), (8, 14)], word='turab', text='A bed of turned soil, waiting for seed.', walkable=False)
    o.p.look('carrot bed', [(24, 14), (25, 14), (29, 14)], word='jazar', text='Carrots, their green tops in a neat row.', walkable=False)
    o.building('the farmhouse', K.home_big(), 3, 17, look={'word': 'bayt', 'text': "Naim's farmhouse."})
    o.building('the farm kitchen', U.shop(5, 'green', 'tea', door_col=1, seed=91), 9, 18, 'farm-kitchen', (5, 6), look={'word': None, 'text': 'The farm kitchen. Something good is cooking.'})
    o.building('the tool shed', U.shop(4, 'gold', 'anvil', door_col=0, seed=92), 26, 18, 'tool-shed', (2, 6), look={'word': 'adah', 'text': 'The tool shed: forks, hoes and spades.'})
    o.stand('trough', 'trough', K.trough(), 32 * SQ, 20 * SQ, solid=[(32, 20), (33, 20)], look={'word': 'maa', 'text': 'Water for the animals and for washing muddy hands.'})
    for c, r in ((14, 15), (23, 15)):
        o.stand('basket', 'basket', K.basket(0), c * SQ + 2, r * SQ + 3, solid=[(c, r)], look={'word': 'salla', 'text': 'An empty basket by the beds.'} if c == 14 else None)
    o.stand('bell', 'bell', K.lantern_post(), 16 * SQ + 1, 17 * SQ - 15, solid=[(16, 16)], look={'word': 'sabahTime', 'text': 'The farm bell. It rings in the morning, and again in the evening.'})
    o.p.look('evening bell', [(16, 17)], word='masa', text='When the bell rings in the evening, work stops.', walkable=True)
    # fences round both fields, fruit trees along the road, hay, a cart and a well
    for y in (2, 9):
        fence_run(o, 2, y, 12); fence_run(o, 25, y, 13)
    for i, (c, r) in enumerate(((16, 4), (16, 8), (23, 4), (23, 8))):
        o.stand('fruit tree', 'tree', F.fruit_tree('apple' if i % 2 else 'orange', seed=30 + i), (c - 1) * SQ, (r + 1) * SQ - 44, solid=[(c - 1, r), (c, r)])
    for i, (c, r) in enumerate(((34, 15), (36, 16))):
        o.stand('hay', 'straw', G.straw_stack(seed=40 + i), c * SQ, r * SQ - 4, solid=[(c, r + 1), (c + 1, r + 1)])
    o.stand('cart', 'cart', K.cart(True), 2 * SQ, 23 * SQ, solid=[(x, y) for x in range(2, 5) for y in (23, 24)])
    o.stand('well', 'well', K.well(), 14 * SQ, 23 * SQ - 40, solid=[(14, 21), (15, 21), (14, 22), (15, 22)])
    animals(o, 'chicken', [(34, 23), (36, 24), (31, 24), (33, 25)])
    o.palms([(1, 26), (38, 26), (24, 25)])
    o.person('naim', 'naimfarmer', 20, 11, 'down', 'Naim', note='the farmer; gives the trial')
    o.person('hajar', 'hajarfieldkeeper', 15, 13, 'right', 'Hajar', note='at the beds')
    return o.finish()


def canal_junction():
    o = Outdoor('canal-junction', 'The Canal Junction', 'مُلْتَقَى الْقَنَوَاتِ', W, H, seed=201)
    road(o, 'farm-square', 26, 'sorting-yard', 1, 'canalPassed')
    o.patch(rect_squares(2, 10, 37, 22), 'grass', 2, wobble=4.0, soften=8)
    # the canal comes from the source in the north-east, splits at the junction: right to the garden, left to the fields
    fr = [K.channel(14, f, end_cap=False)[0] for f in range(4)]
    o.p.obj('canal', 'water', fr[0], 22 * SQ, 13 * SQ, solid=None, flat=True, frames=fr[1:], fps=4)
    o.p.block(*[(22 + i, 13) for i in range(14)]); o.p.flowing(*[(22 + i, 13) for i in range(14)])
    for x0 in (4,):
        frl = [K.channel(14, f, end_cap=True)[0] for f in range(4)]
        o.p.obj('left channel', 'water', frl[0], x0 * SQ, 13 * SQ, solid=None, flat=True, frames=frl[1:], fps=4)
        o.p.block(*[(x0 + i, 13) for i in range(14)]); o.p.flowing(*[(x0 + i, 13) for i in range(14)])
    for c in (18, 19, 20, 21):
        o.p.obj('bridge', 'bridge', K.plank_bridge()[0].crop((0, 0, 16, 16)), c * SQ, 13 * SQ, solid=None, flat=True)
    o.p.look('canal', [(23, 12), (27, 12), (31, 12)], word='qanaa', text='The canal, carrying water from the spring to every field.')
    o.p.look('the source', [(36, 12), (35, 12)], word='masdar', text='Where the canal begins: a spring bubbling up through stones.')
    o.stand('sluice', 'gate', G.sluice(True), 21 * SQ - 2, 14 * SQ - 8, solid=[(22, 14)], look={'word': None, 'text': 'The junction gate, worked from the sluice house.'})
    o.building('the sluice house', U.shop(5, 'teal', 'spice', door_col=1, seed=101), 24, 3, 'sluice-house', (5, 6), look={'word': None, 'text': "Lubna's sluice house, where the gates are worked."})
    o.building("the caretaker's house", K.home_small(), 6, 3, look={'word': 'bayt', 'text': "The canal caretaker's house."})
    pond = [K.pond(5, 3, f, seed=21) for f in range(4)]
    o.p.obj('basin', 'water', pond[0][0], 6 * SQ, 17 * SQ, solid=None, flat=True, frames=[q[0] for q in pond[1:]], fps=4)
    o.p.block(*rect_squares(6, 17, 10, 19)); o.p.flowing(*[(6 + a, 17 + b) for a, b in pond[0][1]['water']])
    o.p.look('basin', [(6, 20), (7, 20), (8, 20)], word='hawd', text='The garden basin, filling from the right-hand channel.')
    o.p.look('notice', [(17, 10)], word='tartib', text='A notice on a post: the order of the gates, first and then, before and after.')
    o.p.look('notice board', [(17, 11)], word='qabl', text='Before you open one gate, close the other.', walkable=True)
    o.p.look('notice line', [(16, 11)], word='baad', text='After the garden, the fields.', walkable=True)
    for c, r in ((26, 18), (30, 18), (33, 20)):
        o.stand('seedlings', 'plant', K.bush(c % 3), c * SQ, r * SQ, solid=[(c, r)], look={'word': 'nabta', 'text': 'Plants in the water garden, green and thriving.'} if c == 26 else None)
    o.palms([(1, 2), (38, 2), (1, 25), (38, 25), (14, 24), (25, 24)])
    o.person('hamid', 'hamzagrower', 20, 10, 'down', 'Hamid', note='the canal keeper; gives the trial')
    o.person('hanan', 'hanangardener', 28, 16, 'left', 'Hanan', note='in the water garden')
    o.person('shafi', 'shafichannelkeeper', 12, 15, 'up', 'Shafi', talk=['The water does what the gates tell it. Nothing more, nothing less.'])
    return o.finish()


def sorting_yard():
    o = Outdoor('sorting-yard', 'The orchard', 'الْبُسْتَانُ', W, H, seed=211)
    road(o, 'canal-junction', 26, 'keepers-yard', 1, 'orchardPassed')
    o.patch(rect_squares(1, 2, 16, 16) + rect_squares(23, 2, 38, 16), 'grass', 2, wobble=4.0, soften=8)
    for i, (c, r) in enumerate(((3, 4), (7, 4), (11, 4), (3, 9), (7, 9), (11, 9))):
        o.stand('apple tree', 'tree', F.fruit_tree('apple' if i % 2 == 0 else 'green', seed=i), (c - 1) * SQ, (r + 1) * SQ - 44, solid=[(c - 1, r), (c, r)],
                look={'word': 'tuffah', 'text': 'An apple tree, heavy with red and green apples.'} if i == 0 else None)
    for i, (c, r) in enumerate(((26, 4), (30, 4), (34, 4))):
        o.stand('pomegranate tree', 'tree', F.fruit_tree('pomegranate', seed=10 + i), (c - 1) * SQ, (r + 1) * SQ - 44, solid=[(c - 1, r), (c, r)],
                look={'word': 'rumman', 'text': 'Pomegranates, split open on the branch.'} if i == 0 else None)
    for x in (25, 30):
        o.stand('vines', 'vines', F.vine_trellis(3), x * SQ, 10 * SQ - 14, solid=[(x, 9), (x + 1, 9), (x + 2, 9)], look={'word': 'inab', 'text': 'Grapes, dusty purple, hanging in bunches.'} if x == 25 else None)
    o.p.look('red fruit', [(27, 6), (31, 6)], word='color_red', text='Red pomegranates against the leaves.', walkable=True)
    o.p.look('green fruit', [(5, 11), (9, 11)], word='color_green', text='Green apples, not quite ripe.', walkable=True)
    o.pave(8, 18, 31, 22, seed=23)
    for c in (10, 26):
        o.stand('sorting bench', 'table', K.bench(), c * SQ, 20 * SQ - 2, solid=[(c, 20), (c + 1, 20)], look={'word': 'munasib', 'text': 'A sorting bench: the suitable fruit goes left, the rest right.'} if c == 10 else None)
        for k in range(2):
            o.p.obj('basket', 'basket', K.basket(3)[0], c * SQ + 2 + k * 15, 20 * SQ - 9, solid=None, depth=21 * SQ)
    o.p.look('big and small', [(12, 20)], word='kabir', text='A big apple next to a small one.', walkable=True)
    o.p.look('small fruit', [(13, 20)], word='saghir', text='The small ones go to the preserving kitchen.', walkable=True)
    o.p.look('baskets', [(28, 20)], word='salla', text='Baskets of sorted fruit.', walkable=True)
    o.p.look('order', [(25, 21)], word='tartib', text='Fruit laid out in order, from ripest to firmest.', walkable=True)
    o.stand('well', 'well', K.well(), 34 * SQ, 22 * SQ - 40, solid=[(34, 20), (35, 20), (34, 21), (35, 21)], look={'word': 'maa', 'text': 'The orchard well.'})
    o.building('the preserving kitchen', U.shop(5, 'red', 'tea', door_col=1, seed=111), 2, 22, 'preserving-kitchen', (5, 6), look={'word': None, 'text': 'The preserving kitchen: jam, dried fruit, syrup.'})
    o.person('salih', 'salihsorter', 20, 17, 'down', 'Salih', note='the orchard keeper; gives the trial')
    o.person('dalia', 'dalialabelkeeper', 14, 19, 'right', 'Dalia', note='with the first batch')
    o.person('fouad', 'fouadstorekeeper', 28, 19, 'left', 'Fouad', note='at the sorting bench')
    o.person('husam', 'husamorchardwalker', 7, 14, 'up', 'Husam', talk=['I walk the rows every morning. I know every tree by its fruit.'])
    return o.finish()


def keepers_yard():
    o = Outdoor('keepers-yard', "The keeper's yard", 'سَاحَةُ الرَّاعِي', W, H, seed=221)
    road(o, 'sorting-yard', 26, 'workshop-court', 1, 'animalCarePassed')
    o.patch(rect_squares(1, 2, 16, 25), 'grass', 2, wobble=4.0, soften=8)
    o.p.look('pasture', [(8, 6), (12, 12)], word='maraa', text='The pasture: good grass, and plenty of it.', walkable=True)
    fence_run(o, 1, 16, 16, gate_at=10, broken=True)
    for y in range(2, 16):
        o.stand('fence', 'fence', F.rail_fence(1), 16 * SQ, y * SQ - 2, solid=[(16, y)], shadow=False)
    o.p.looks = [l for l in o.p.looks if l['name'] != 'pasture gate']
    o.p.look('pasture gate', [(10, 16)], word='bab', text='')
    animals(o, 'sheep', [(4, 6), (7, 8), (11, 5), (5, 11), (13, 9)], look={'word': 'ghanam', 'text': 'The flock, grazing.'})
    animals(o, 'cow', [(9, 13), (3, 14)], look={'word': 'baqara', 'text': 'A cow, chewing slowly.'})
    o.building('the stable', F.barn(), 24, 3, look={'word': 'hisan', 'text': 'The stable, where the horse and the camel sleep.'})
    animals(o, 'horse', [(31, 10)])
    o.p.look('camel', [(25, 10)], word='jamal', text='The camel has the corner of the stable to itself.')
    o.stand('trough', 'trough', K.trough(), 26 * SQ, 14 * SQ, solid=[(26, 14), (27, 14)])
    o.p.look('trough', [(26, 14), (27, 14)], word='hawd', text='')
    o.p.look('water', [(28, 14)], word='maa', text='Water seeping out of the trough into the dust.', walkable=True)
    o.stand('straw', 'straw', G.straw_stack(seed=4), 33 * SQ, 13 * SQ - 4, solid=[(33, 14), (34, 14)], look={'word': 'tibn', 'text': 'Straw for bedding.'})
    o.stand('rope', 'rope', __import__('caravan_kit').rope_coil(), 30 * SQ + 2, 14 * SQ + 6, solid=[], look={'word': 'habl', 'squares': [(30, 14)], 'text': 'A rope for leading the animals.'})
    o.building("the keeper's house", K.home_small(), 32, 20)
    for y in range(17, 26):
        o.stand('fence', 'fence', F.rail_fence(1), 23 * SQ, y * SQ - 2, solid=[(23, y)], shadow=False)
    fence_run(o, 23, 17, 8)
    animals(o, 'chicken', [(25, 20), (27, 22), (29, 19), (26, 24)])
    for i, (c, r) in enumerate(((36, 8), (37, 9))):
        o.stand('hay', 'straw', G.straw_stack(seed=50 + i), c * SQ, r * SQ - 4, solid=[(c, r + 1), (c + 1, r + 1)])
    o.stand('cart', 'cart', K.cart(False), 34 * SQ, 16 * SQ, solid=[(x, y) for x in range(34, 37) for y in (16, 17)])
    o.palms([(38, 2), (1, 26), (38, 26), (24, 25)])
    o.person('yahya', 'yahyaheadkeeper', 20, 12, 'down', 'Yahya', note='the head keeper; gives the trial')
    o.person('dawud', 'dawudstablekeeper', 29, 12, 'down', 'Dawud', note='the stable keeper')
    o.person('sumayya', 'sumayyaherder', 6, 20, 'up', 'Sumayya', talk=['The sheep follow me. Mostly.'])
    return o.finish()


def workshop_court():
    o = Outdoor('workshop-court', 'The Workshop court', 'سَاحَةُ الْوَرَشِ', W, H, seed=231)
    road(o, 'keepers-yard', 26, 'harvest-green', 1, 'farmWorkshopsPassed')
    o.pave(6, 12, 33, 19, seed=25)
    mf = [F.mill(f)[0] for f in range(3)]
    o.stand('the mill', 'building', (mf[0], {'anchor': 78}), 4 * SQ, 2 * SQ, solid=[(x, y) for x in range(5, 8) for y in range(4, 7) if (x, y) != (5, 6)], frames=mf[1:], fps=3,
            look={'word': 'mathana', 'text': 'The mill, its sails turning in the wind.'})
    o.p.look('mill door', [(5, 6)], word='daqiq', text='Flour dust drifts out of the mill door.', walkable=True)
    o.building('the joinery', U.shop(5, 'gold', 'anvil', door_col=1, seed=121), 24, 6, 'joinery', (5, 6), look={'word': 'khashab', 'text': 'The joinery. It smells of fresh-cut wood.'})
    o.building('the seed store', U.shop(4, 'green', 'spice', door_col=0, seed=122), 30, 6, look={'word': 'badhra', 'text': 'The seed store, full of little labelled sacks.'})
    o.stand('order board', 'board', B.join_board(), 15 * SQ, 13 * SQ - 10, solid=[(15, 12), (16, 12)], look={'word': 'awwalan', 'text': 'The order board: firstly the mill, then the joinery.'})
    o.p.look('order board line', [(17, 13)], word='thumma', text='Then the joinery.', walkable=True)
    o.p.look('board notes', [(14, 13)], word='qabl', text='Before noon: flour. After noon: the tray.', walkable=True)
    o.p.look('board footnote', [(13, 13)], word='baad', text='After that, delivery.', walkable=True)
    o.stand('delivery bench', 'table', K.bench(), 22 * SQ, 17 * SQ - 2, solid=[(22, 17), (23, 17)], look={'word': 'taslim', 'text': 'The delivery bench, where finished work waits to go.'})
    for i, (c, r) in enumerate(((9, 15), (10, 15), (9, 16))):
        o.stand('bag of wheat', 'sack', K.sack(i % 2), c * SQ + 1, r * SQ - 1, solid=[(c, r)], look={'word': 'kis', 'text': 'Bags of wheat waiting for the mill.'} if i == 0 else None)
    o.stand('timber', 'timber', M.timber(), 28 * SQ, 15 * SQ - 2, solid=[(28, 14), (29, 14)])
    o.p.look('carriers', [(12, 18), (13, 18)], word='ahmil', text='Carriers going back and forth with sacks on their shoulders.', walkable=True)
    o.palms([(1, 2), (38, 2), (1, 25), (38, 25)])
    for col, big in ((3, True), (10, False), (25, False), (31, True)):
        piece = K.home_big() if big else K.home_small()
        o.building('house', piece, col, H - 1 - piece[0].height // SQ)
    o.person('sadiq', 'sadiqcoordinator', 20, 11, 'down', 'Sadiq', note='the workshop master; gives the trial')
    o.person('sadiq2', 'sadiqcoordinator', 23, 16, 'down', 'Sadiq', when='step:farmWorkshops:2', note='waiting at the delivery bench')
    o.person('marwan', 'marwanmiller', 7, 8, 'down', 'Marwan', note='the miller at the mill door')
    o.person('nuh', 'nuhapprentice', 30, 17, 'left', 'Nuh', talk=['I sweep the joinery. One day I will build a tray of my own.'])
    return o.finish()


def harvest_green():
    o = Outdoor('harvest-green', 'The Harvest green', 'سَاحَةُ الْحَصَادِ', W, H, seed=241)
    road(o, 'workshop-court', 26, 'camp-arrival', 1, 'farmlandMasterPassed')
    F.paint_wheat(o.g, 2, 2, 14, 10, ripe=True, seed=6)
    F.paint_wheat(o.g, 24, 2, 14, 7, ripe=True, seed=7)
    o.p.look('the fields', [(8, 12), (30, 9)], word='ajma', text='Golden wheat, waiting to be gathered.', walkable=True)
    o.building('the barn', F.barn(), 26, 10, look={'word': None, 'text': 'The assembly barn, where a third of the harvest is kept.'})
    o.building('the communal kitchen', U.shop(5, 'red', 'tea', door_col=1, seed=131), 3, 15, 'harvest-kitchen', (5, 6), look={'word': None, 'text': 'The communal kitchen: harvest stew for everyone.'})
    o.building('the seed library', Q_library(), 9, 17, 'seed-library', (5, 6), look={'word': 'badhra', 'text': 'The seed library: a seed from every plant the farm has ever grown.'})
    o.stand('plan board', 'board', B.join_board(), 15 * SQ, 14 * SQ - 10, solid=[(15, 13), (16, 13)], look={'word': 'tartib', 'text': 'The harvest plan: who goes where, and in what order.'})
    o.stand('season board', 'board', B.join_board(), 22 * SQ, 14 * SQ - 10, solid=[(22, 13), (23, 13)], look={'word': 'sayf', 'text': 'The season board: summer, autumn, winter, spring.'})
    for i, (word, text) in enumerate((('kharif', 'Autumn: the harvest.'), ('shita', 'Winter: rest and repair.'), ('rabiSeason', 'Spring: sowing.'))):
        o.p.look('season ' + word, [(21 + i, 14)], word=word, text=text, walkable=True)
    for i, (c, r) in enumerate(((17, 18), (18, 18), (23, 19))):
        o.stand('sheaf', 'straw', G.straw_stack(seed=20 + i), c * SQ, r * SQ - 4, solid=[(c, r + 1)])
    o.p.look('carriers', [(24, 22)], word='ahmil', text='Harvesters carrying sheaves to the barn.', walkable=True)
    o.palms([(1, 25), (38, 25), (38, 18)])
    o.person('fathi', 'fathicoordinator', 20, 12, 'down', 'Fathi', note='the harvest master; gives the trial')
    o.person('bushra', 'bushraroutekeeper', 17, 15, 'right', 'Bushra', note='with the plan')
    o.person('hamza', 'hamzagrower', 10, 12, 'down', 'Hamza', note='in the field')
    o.person('munawar', 'munawarcarrier', 30, 18, 'up', 'Munawar', talk=['Sheaf after sheaf. My arms will remember this harvest for a week.'])
    return o.finish()


def Q_library():
    import scholars_kit as Q
    return Q.library(6, 2, seed=141)


def rooms():
    shelf = IK.goods_shelf()
    out = []
    out.append(shop_room('farm-kitchen', 'The farm kitchen', 'مَطْبَخُ الْمَزْرَعَةِ', 'farm-square', (10, 23), shell='kitchen',
        wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('water', IK.water_station(), 104, 57, [(6, 3), (7, 3)])],
        tables=[('kitchen table', 56, 96, [M.produce('carrots')[0], K.basket(0)[0]])],
        looks=[('basin', [(6, 3), (7, 3)], 'maa', 'A basin of water for washing the vegetables.', False)],
        people=[('samah', 'samahcook', 5, 4, 'down', 'Samah', None)]))
    out.append(shop_room('tool-shed', 'The tool shed', 'سَقِيفَةُ الْأَدَوَاتِ', 'farm-square', (26, 23), door=2, w=8,
        wall=[('tool rack', M.tool_rack(), 8, 57, [(0, 3), (1, 3)]), ('tool rack', M.tool_rack(), 88, 57, [(5, 3), (6, 3)])],
        looks=[('tools', [(0, 3), (1, 3)], 'adah', 'Forks and hoes, cleaned and hung up.', False), ('order', [(5, 3), (6, 3)], 'tartib', 'Every tool in its place: Zubayr insists.', False)],
        people=[('zubayr', 'zubayrtoolkeeper', 4, 5, 'down', 'Zubayr', None)]))
    out.append(shop_room('sluice-house', 'The sluice house', 'بَيْتُ الْبَوَّابَاتِ', 'canal-junction', (25, 8),
        wall=[('wheel', G.sluice(True), 40, 57, [(2, 3)]), ('wheel', G.sluice(False), 104, 57, [(6, 3)])],
        looks=[('right gate wheel', [(2, 3)], 'yamin', 'The wheel for the right-hand gate.', False), ('left gate wheel', [(6, 3)], 'yasar', 'The wheel for the left-hand gate.', False)],
        people=[('lubna', 'lubnasluicekeeper', 4, 5, 'up', 'Lubna', None)]))
    out.append(shop_room('preserving-kitchen', 'The preserving kitchen', 'مَطْبَخُ الْحِفْظِ', 'sorting-yard', (3, 27), shell='kitchen',
        wall=[('jars', IK.storage_jars(), 6, 57, [(0, 3), (1, 3)]), ('shelf', IK.wall_shelf(), 100, 26, None)],
        tables=[('jam table', 56, 96, [K.jar(1)[0], K.basket(3)[0]])],
        people=[('asma', 'asmafruitcook', 5, 4, 'down', 'Asma', None)]))
    out.append(shop_room('joinery', 'The joinery', 'وَرْشَةُ النِّجَارَةِ', 'workshop-court', (25, 11),
        wall=[('timber', M.timber(), 8, 57, [(0, 3), (1, 3)]), ('tool rack', M.tool_rack(), 120, 57, [(7, 3), (8, 3)])],
        tables=[('workbench', 56, 96, [])],
        looks=[('plank', [(3, 5), (4, 5), (5, 5)], 'lawh', 'A plank, planed smooth.', False)],
        people=[('imran', 'imranjoiner', 7, 5, 'left', 'Imran', None)]))
    out.append(shop_room('harvest-kitchen', 'The communal kitchen', 'الْمَطْبَخُ الْجَمَاعِيُّ', 'harvest-green', (4, 20), shell='kitchen',
        wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('shelf', IK.wall_shelf(), 100, 26, None)],
        tables=[('long table', 56, 96, [IK.bread_basket()[0] if isinstance(IK.bread_basket(), tuple) else IK.bread_basket()])],
        people=[('maimuna', 'maimunacook', 5, 4, 'down', 'Maimuna', None)]))
    out.append(shop_room('seed-library', 'The seed library', 'مَكْتَبَةُ الْبُذُورِ', 'harvest-green', (11, 24),
        wall=[('goods shelf', shelf, 3, 44, None), ('goods shelf', shelf, 35, 44, None), ('goods shelf', shelf, 112, 44, None)],
        tables=[('seed table', 56, 96, [M.produce('lentils')[0], M.produce('beans')[0]])],
        looks=[('seeds', [(3, 5), (4, 5), (5, 5)], 'badhra', 'Seeds in tiny labelled jars.', False)],
        people=[('rafa', 'rafaseedlibrarian', 2, 5, 'right', 'Rafa', ['Every seed here could start a farm.']), ('akram', 'akramfarmscholar', 7, 5, 'left', 'Akram', None)]))
    return out


if __name__ == '__main__':
    for b in (farm_square, canal_junction, sorting_yard, keepers_yard, workshop_court, harvest_green):
        b().export()
        print('built', b.__name__)
    for r in rooms():
        r.export()
        print('built', r.id)
