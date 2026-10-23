"""The Desert Marketplace, the third world: six district maps and their rooms (from Codex's Marketplace).

Districts, in story order: the Caravan arrival yard (Qasim), the Produce square (Rami), the Makers'
Court (Nabil), the Exchange Plaza (Firas), the Evening Square (Safwan) and the Council court (Sabir,
with Tahir the Marketplace scholar in the contract room). Each map is placed by hand round one strong
centrepiece; each room holds the goods its errand needs.
Run: python3 scripts/revamp/places/market_world.py
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from common import Outdoor, shop_room, rect_squares, SQ   # noqa: E402
import exterior_kit as K                                   # noqa: E402
import souk_kit as U                                       # noqa: E402
import road_kit as R                                       # noqa: E402
import library_kit as B                                    # noqa: E402
import scholars_kit as Q                                   # noqa: E402
import market_kit as M                                     # noqa: E402
import interior_kit as IK                                  # noqa: E402
import grove_kit as G                                      # noqa: E402

W, H = 40, 28


def frame(o, top_to=None, top_at=None, bottom_to=None, bottom_at=None, when_bottom=None):
    """Walls along the top with a gap for the road, and the road through the middle of the map."""
    o.wall(0, 18); o.wall(22, 18)
    o.patch(rect_squares(18, 0, 21, H - 1), 'path', 1, wobble=1.6, soften=3)
    for c in (18, 19, 20, 21):
        if top_to:
            o.p.door((c, 0), top_to, (c, top_at), 'up', kind='path')
        if bottom_to:
            o.p.door((c, H - 1), bottom_to, (c, bottom_at), 'down', kind='path', when=when_bottom)
    o.p.start(19, 1, 'down')


def lower_houses(o, skip=()):
    """A row of houses along the bottom either side of the road, so the edge of the map is a street."""
    for col, big in ((2, True), (8, False), (13, False), (23, False), (28, True), (34, False)):
        if col in skip:
            continue
        piece = K.home_big() if big else K.home_small()
        row = H - 1 - piece[0].height // SQ
        o.building('house', piece, col, row, look={'word': 'bayt', 'text': 'A house on the market street.'} if col == 8 else None)


def arrival():
    o = Outdoor('market-arrival', 'The Caravan arrival yard', 'سَاحَةُ وُصُولِ الْقَوَافِلِ', W, H, seed=131)
    frame(o, 'archive-gate', 3, 'provision-square', 1, 'marketArrivalPassed')
    o.patch(rect_squares(3, 15, 36, 25), 'earth', 2, wobble=3.0)
    o.building('the caravanserai', U.inn(7, 3, seed=31), 4, 4, look={'word': 'mustawda', 'text': 'The caravanserai: stables below, a warehouse for goods behind.'})
    o.building('the weigh house', U.shop(5, 'gold', 'spice', door_col=1, seed=32), 24, 6, 'weigh-house', (5, 6), look={'word': 'wazn', 'text': 'The weigh house, where every load is weighed before it is sold.'})
    o.building('the order desk', U.shop(5, 'teal', 'letter', door_col=1, seed=33), 30, 6, 'order-desk', (5, 6), look={'word': 'talab', 'text': 'The order desk, where requests come in from every world.'})
    o.building('house', K.home_small(), 13, 5)
    o.stand('great scale', 'scale', M.big_scale(), 18 * SQ, 15 * SQ - 44 + 16, solid=[(19, 14)], look={'word': 'mizan', 'text': 'The great scale of the yard. A whole camel load can be weighed at once.'})
    for i, (c, r) in enumerate(((5, 17), (11, 17), (27, 17), (31, 17), (8, 21), (29, 21))):
        o.stand('camel', 'animal', R.camel_lying(i % 2), c * SQ, r * SQ - 6, solid=[(c + 1, r + 1), (c + 2, r + 1)], frames=[R.camel_lying(1 - i % 2)[0]], fps=1,
                look={'word': 'jamal', 'text': 'A caravan camel, resting after the long road.'} if i == 0 else None)
    o.stand('hitching rail', 'rail', M.hitching_rail(4), 4 * SQ, 16 * SQ - 2, solid=[(4, 15), (7, 15)])
    o.stand('hitching rail', 'rail', M.hitching_rail(4), 27 * SQ, 16 * SQ - 2, solid=[(27, 15), (30, 15)])
    for i, (c, r) in enumerate(((14, 19), (15, 19), (14, 20), (24, 20), (25, 20), (23, 23))):
        o.stand('parcel', 'crate', K.crate(i % 2), c * SQ + 1, r * SQ - 1, solid=[(c, r)], look={'word': 'tard', 'text': 'Parcels from the last caravan, each tied with rope.'} if i == 0 else None)
    for i, (c, r) in enumerate(((11, 12), (12, 12), (26, 12))):
        o.stand('sacks', 'sack', K.sack(i % 2), c * SQ + 1, r * SQ - 1, solid=[(c, r)])
    st = U.stall('gold', 'honey')
    o.stand("traders' stall", 'stall', st, 33 * SQ, 21 * SQ, solid=[(33 + a, 21 + b) for a, b in st[1]['solid']], look={'word': 'tajir', 'text': 'Traders from every world, calling out their goods.'})
    o.palms([(1, 12), (1, 26), (14, 26), (25, 26), (38, 26), (38, 14), (16, 3), (23, 3)])
    o.person('qasim', 'qasimdispatcher', 20, 12, 'down', 'Qasim', note='the caravan master; gives the trial')
    o.person('usama', 'usamahost', 9, 11, 'down', 'Usama', note='at the caravanserai')
    o.person('salmatrader', 'salmatrader', 34, 25, 'up', 'Salma', talk=['Salt from the coast! Cloth from the palace! Everything comes through here.'])
    o.person('kamaltrader', 'kamaltrader', 22, 20, 'left', 'Kamal', wander=[21, 18, 25, 22], talk=['I have crossed the desert forty times and I still get lost in this yard.'])
    return o.finish()


def provisions():
    o = Outdoor('provision-square', 'The Produce square', 'سَاحَةُ الْمُؤَنِ', W, H, seed=141)
    frame(o, 'market-arrival', 26, 'makers-court', 1, 'provisionsPassed')
    o.pave(8, 12, 31, 20, seed=11)
    o.building("Bashir's grocery", U.shop(5, 'green', 'spice', door_col=1, seed=41), 4, 5, 'grocer', (5, 6), look={'word': 'baqqal', 'text': "Bashir's grocery."})
    o.building('the grain store', U.shop(5, 'gold', 'spice', door_col=1, seed=42), 10, 5, 'grain-store', (5, 6), look={'word': None, 'text': "Harun's grain store. Dust hangs in the doorway."})
    o.building('the shared kitchen', U.shop(6, 'red', 'tea', door_col=2, seed=43), 24, 5, 'shared-kitchen', (5, 6), look={'word': 'matbakh', 'text': 'The shared kitchen, where the whole market eats.'})
    o.building('house', K.home_big(), 31, 3)
    stalls = [('tomato stall', 10, 13, 'red', 'tamatim', 'tomatoes', 'Tomatoes, red and shining.'), ('potato stall', 14, 13, 'gold', 'batatis', 'potatoes', 'Potatoes, still dusty from the field.'),
              ('onion stall', 23, 13, 'plum', 'basal', 'onions', 'Onions in great golden heaps.'), ('carrot stall', 27, 13, 'teal', 'jazar', 'carrots', 'Carrots with their green tops on.')]
    for name, c, r, aw, word, kind, text in stalls:
        st = U.stall(aw, 'soap')
        o.stand(name, 'stall', st, c * SQ, r * SQ, solid=[(c + a, r + b) for a, b in st[1]['solid']], look={'word': word, 'text': text})
        for k in range(3):
            o.p.obj(kind, 'goods', M.produce(kind)[0], c * SQ + 4 + k * 13, r * SQ + 26, solid=None, depth=(r + 3) * SQ + 1)
    o.stand('bread table', 'table', K.bench(), 16 * SQ, 19 * SQ - 2, solid=[(16, 19), (17, 19)], look={'word': 'khubz', 'text': 'Bread from the bread lane, stacked high.'})
    for k in range(2):
        o.p.obj('bread', 'goods', K.basket(1)[0], 16 * SQ + 2 + k * 15, 19 * SQ - 9, solid=None, depth=20 * SQ)
    o.palms([(1, 12), (38, 14), (16, 3), (23, 3), (1, 20), (38, 20)])
    lower_houses(o)
    o.bushes([(6, 20, 1), (33, 20, 0)])
    o.person('rami', 'ramiprovisioner', 20, 11, 'down', 'Rami', note='the provisioner; gives the trial')
    o.person('suha', 'suhabaker', 18, 19, 'right', 'Suha', talk=['Bread lane bread, still warm. Do not tell Fatima, but it is the best in three worlds.'])
    o.person('duha', 'duhaplanner', 30, 21, 'up', 'Duha', wander=[28, 20, 34, 23], talk=['Forty guests tonight. Forty! I have planned every plate.'])
    return o.finish()


def makers():
    o = Outdoor('makers-court', "The Makers' Court", 'سَاحَةُ الصُّنَّاعِ', W, H, seed=151)
    frame(o, 'provision-square', 26, 'exchange-plaza', 1, 'makersPassed')
    o.pave(8, 12, 31, 19, seed=13)
    o.building('the pottery', U.shop(5, 'red', 'spice', door_col=1, seed=51), 4, 5, 'pottery', (5, 6), look={'word': 'warsha', 'text': 'The pottery workshop, its kiln still warm.'})
    o.building('the metalwork shop', U.shop(5, 'gold', 'anvil', door_col=1, seed=52), 10, 5, 'metalwork', (5, 6), look={'word': 'hadid', 'text': 'The metalwork shop. Iron rings on iron inside.'})
    o.building('the textile room', U.shop(6, 'plum', 'cloth', door_col=2, seed=53), 24, 5, 'textile-room', (5, 6), look={'word': None, 'text': 'The textile room: looms, thread and cloth.'})
    o.building("the maker's house", K.home_big(), 31, 3)
    o.stand('tool rack', 'tools', M.tool_rack(), 10 * SQ, 14 * SQ - 30 + 16, solid=[(10, 13), (11, 13)], look={'word': 'adah', 'text': 'A rack of tools, each one in its place.'})
    o.stand('timber', 'timber', M.timber(), 27 * SQ, 14 * SQ - 18 + 16, solid=[(27, 13), (28, 13)], look={'word': 'khashab', 'text': 'Planks and logs of good dry wood.'})
    o.stand('workbench', 'table', K.bench(), 22 * SQ, 16 * SQ - 2, solid=[(22, 16), (23, 16)], look={'word': 'mismar', 'text': 'A workbench scattered with nails.'})
    o.stand('anvil', 'tool', U.anvil(), 14 * SQ, 17 * SQ - 2, solid=[(14, 16)])
    o.p.look('pieces', [(24, 16)], word='qita', text='Pieces of wood, cut and waiting to be joined.')
    o.stand('jars', 'jar', K.jar(1), 6 * SQ + 2, 12 * SQ - 1, solid=[(6, 11)], look={'word': 'jarra', 'text': 'New jars from the pottery, drying in the sun.'})
    o.p.look('makers', [(33, 15), (34, 15)], word='sani', text='Makers at work all along the court.', walkable=True)
    o.palms([(1, 12), (38, 14), (16, 3), (23, 3), (1, 20), (38, 20)])
    lower_houses(o)
    o.bushes([(6, 20, 1), (33, 20, 0)])
    o.person('nabil', 'nabilrepairkeeper', 20, 11, 'down', 'Nabil', note='the master of repairs; gives the trial')
    o.person('lutfi', 'lutficardkeeper', 33, 16, 'left', 'Lutfi', talk=['A maker without tools is just a person with ideas.'])
    o.person('rima', 'ridamaker', 8, 18, 'up', 'Rida', wander=[6, 17, 12, 20], talk=['I make handles. Thousands of them. Every tool needs one.'])
    return o.finish()


def exchange():
    o = Outdoor('exchange-plaza', 'The Exchange Plaza', 'سَاحَةُ الصَّرْفِ', W, H, seed=161)
    frame(o, 'makers-court', 26, 'evening-square', 1, 'exchangePassed')
    o.pave(6, 12, 33, 20, seed=15)
    o.building('the exchange house', U.inn(7, 3, seed=61), 3, 4, 'exchange-house', (5, 6), look={'word': 'nuqud', 'text': 'The exchange house: money from every world changes hands here.'})
    o.building('the shared counter', U.shop(5, 'teal', 'letter', door_col=1, seed=62), 24, 6, 'shared-counter', (5, 6), look={'word': None, 'text': 'The shared counter, where bills are paid.'})
    o.building('the account room', U.shop(5, 'gold', 'book', door_col=1, seed=63), 30, 6, 'account-room', (5, 6), look={'word': 'hisab', 'text': 'The account room, where every account is kept.'})
    o.building('house', K.home_small(), 13, 5)
    for c, r in ((12, 15), (26, 15)):
        o.stand('coin table', 'table', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)], look={'word': 'umla', 'text': 'Coins in neat towers on the table.'})
        for k in range(3):
            o.p.obj('coins', 'goods', U.goods('coin')[0], c * SQ + 4 + k * 9, r * SQ - 6, solid=None, depth=(r + 1) * SQ)
    o.p.look('dirhams', [(14, 15)], word='dirham', text='Silver dirhams, stamped with a palm.', walkable=True)
    fr = [U.fountain(f)[0] for f in range(4)]
    o.stand('fountain', 'fountain', (fr[0], {'anchor': 46}), 18 * SQ, 15 * SQ, solid=[(x, y) for x in range(18, 22) for y in (16, 17)], frames=fr[1:], fps=5)
    o.p.sound('water', (20, 17), radius=8)
    o.palms([(1, 12), (38, 14), (16, 3), (23, 3), (1, 20), (38, 20)])
    lower_houses(o)
    o.bushes([(6, 20, 1), (33, 20, 0)])
    o.person('firas', 'firasaccountkeeper', 22, 13, 'down', 'Firas', note='the exchange master; gives the trial')
    o.person('zainab', 'zainabcardkeeper', 10, 19, 'up', 'Zainab', talk=['Ledger Lane keeps every account. Nothing is ever forgotten here.'])
    o.person('masud', 'masudaccountant', 30, 19, 'left', 'Masud', wander=[27, 18, 33, 21], talk=['Count twice, pay once. My grandfather taught me that.'])
    return o.finish()


def evening():
    o = Outdoor('evening-square', 'The Evening Square', 'سَاحَةُ الْمَسَاءِ', W, H, seed=171)
    frame(o, 'exchange-plaza', 26, 'council-court', 1, 'eveningPassed')
    o.pave(6, 12, 33, 22, seed=17)
    o.building('the coffee room', U.shop(5, 'red', 'tea', door_col=1, seed=71), 4, 5, 'coffee-room', (5, 6), look={'word': 'qahwa', 'text': 'The coffee room. The smell of cardamom drifts across the square.'})
    o.building('the story room', U.shop(5, 'plum', 'book', door_col=1, seed=72), 10, 5, 'story-room', (5, 6), look={'word': None, 'text': 'The story room, where storytellers sit on winter nights.'})
    o.building('the great hall', U.inn(7, 3, seed=73), 25, 4, look={'word': 'qaa', 'text': 'The great hall: spacious, and very noisy on a market night.'})
    for c in (8, 13, 17, 22, 26, 31):
        o.stand('lantern', 'light', K.lantern_post(), c * SQ + 1, 12 * SQ - 15, solid=[(c, 12)], look={'word': 'fanus', 'text': 'A lantern on a post, lit as the sun goes down.'} if c == 8 else None)
    o.p.look('lamps', [(13, 12), (17, 12)], word='misbah', text='Lamps hung along the square, one for every stall.')
    for c, r in ((10, 17), (14, 17), (24, 17), (28, 17)):
        o.stand('bench', 'seat', K.bench(), c * SQ, r * SQ - 2, solid=[(c, r), (c + 1, r)])
    o.p.look('the courtyard', [(19, 18), (20, 18)], word='saha', text='The inn courtyard, cool and open to the stars.', walkable=True)
    sc = K.shade_cloth(4)
    o.stand('shade cloth', 'shade', sc, 17 * SQ, 22 * SQ - 30, solid=[(17, 21), (20, 21)])
    o.palms([(1, 12), (38, 14), (16, 3), (23, 3), (1, 20), (38, 20)])
    lower_houses(o)
    o.person('safwan', 'safwanhost', 20, 13, 'down', 'Safwan', note='the evening host; gives the trial')
    o.person('walid', 'walidguest', 22, 19, 'left', 'Walid', note='speaks for the guests in the inn court')
    o.person('khawla', 'khawlaguest', 18, 19, 'right', 'Khawla', talk=['We have come so far, and the night market is everything they said.'])
    o.person('othman', 'othmanguest', 27, 21, 'up', 'Othman', talk=['Is there a quieter corner anywhere? My ears are ringing.'])
    return o.finish()


def council():
    o = Outdoor('council-court', 'The Council court', 'سَاحَةُ الْمَجْلِسِ', W, H, seed=181)
    frame(o, 'evening-square', 26, 'farm-square', 1, 'marketMasterPassed')
    o.pave(8, 12, 31, 20, seed=19)
    o.building('the council hall', Q.library(7, 3, seed=81), 4, 4, 'council-room', (5, 6), look={'word': 'muwafaqa', 'text': 'The council hall, where every agreement must be approved.'})
    o.building('the contract room', U.shop(5, 'teal', 'letter', door_col=1, seed=82), 24, 6, 'contract-room', (5, 6), look={'word': 'wathiqa', 'text': 'The contract room, full of documents and seals.'})
    o.building('the council warehouse', K.home_big(), 31, 4, 'warehouse', (5, 6), look={'word': 'humula', 'text': 'The council warehouse, packed with cargo.'})
    o.stand('cart', 'cart', K.cart(True), 26 * SQ, 16 * SQ, solid=[(x, y) for x in range(26, 29) for y in (16, 17)], look={'word': 'araba', 'text': 'The salt cart, loaded and ready for the road.'})
    o.stand('council board', 'board', B.join_board(), 14 * SQ, 13 * SQ - 10, solid=[(14, 12), (15, 12)], look={'word': 'yawm', 'text': "The council board: today's agreements, and the day each one is due."})
    for i, (c, r) in enumerate(((30, 18), (31, 18), (30, 19))):
        o.stand('sacks of salt', 'sack', K.sack(i % 2), c * SQ + 1, r * SQ - 1, solid=[(c, r)])
    o.palms([(1, 12), (38, 14), (16, 3), (23, 3), (1, 20), (38, 20)])
    lower_houses(o)
    o.bushes([(6, 20, 1), (33, 20, 0)])
    o.person('sabir', 'sabircouncil', 20, 12, 'down', 'Sabir', note='the council head; gives the trial')
    o.person('mazhar', 'mazharcarrier', 27, 19, 'up', 'Mazhar', talk=['I drive the cart at dawn. The farmland road is long, but I know every stone of it.'])
    return o.finish()


def g(kind):
    return M.produce(kind)[0]


def rooms():
    shelf = IK.goods_shelf()
    out = []
    out.append(shop_room('weigh-house', 'The weigh house', 'دَارُ الْوَزْنِ', 'market-arrival', (25, 11),
        wall=[('goods shelf', shelf, 3, 44, None), ('scale', M.big_scale(), 64, 92, [(4, 5), (5, 5)])],
        looks=[('scale', [(4, 5), (5, 5)], 'mizan', 'The weigh-house scales, balanced to a grain.', False)],
        people=[('iman', 'imanweigher', 7, 5, 'left', 'Iman', None)]))
    out.append(shop_room('order-desk', 'The order desk', 'مَكْتَبُ الطَّلَبَاتِ', 'market-arrival', (31, 11),
        wall=[('goods shelf', shelf, 3, 44, None), ('goods shelf', shelf, 112, 44, None)],
        tables=[('desk', 56, 96, [B.goods('letters')[0], M.bill()[0]])],
        looks=[('requests', [(3, 5), (4, 5), (5, 5)], 'talab', 'Requests from every corner of the world, in neat piles.', False)],
        people=[('nawal', 'nawalscribe', 7, 5, 'left', 'Nawal', None)]))
    out.append(shop_room('grocer', "Bashir's grocery", 'دُكَّانُ بَشِير', 'provision-square', (5, 11),
        wall=[('goods shelf', shelf, 3, 44, None), ('goods shelf', shelf, 112, 44, None)],
        tables=[('counter', 48, 96, [g('onions'), g('carrots'), g('oil')])],
        looks=[('onions', [(3, 5)], 'basal', 'Onions.', False), ('carrots', [(4, 5)], 'jazar', 'Carrots.', False), ('oil', [(5, 5)], 'zayt', 'Olive oil in clay jars.', False)],
        people=[('bashir', 'bashirgrocer', 7, 5, 'left', 'Bashir', None)]))
    out.append(shop_room('grain-store', 'The grain store', 'مَخْزَنُ الْحُبُوبِ', 'provision-square', (11, 11),
        wall=[('sacks', IK.sacks_pile(), 2, 67, [(0, 3), (1, 3), (0, 4)]), ('sacks', IK.sacks_pile(), 130, 67, [(8, 3), (9, 3), (9, 4)])],
        tables=[('grain table', 48, 96, [g('rice'), g('lentils'), g('beans')])],
        looks=[('rice', [(3, 5)], 'ruzz', 'Rice, long-grained.', False), ('lentils', [(4, 5)], 'adas', 'The lentil bin: empty, except for the last few.', False),
               ('fava beans', [(5, 5)], 'ful', 'Fava beans, a whole bin of them.', False), ('flour', [(0, 3), (1, 3)], 'daqiq', 'Flour in tall sacks.', False)],
        people=[('harun', 'harungrainkeeper', 7, 5, 'left', 'Harun', None)]))
    out.append(shop_room('shared-kitchen', 'The shared kitchen', 'الْمَطْبَخُ الْمُشْتَرَكُ', 'provision-square', (26, 11), shell='kitchen',
        wall=[('hearth', IK.hearth(0), 16, 57, [(1, 3), (2, 3), (3, 3)]), ('shelf', IK.wall_shelf(), 100, 26, None)],
        tables=[('kitchen table', 64, 96, [g('salt'), g('sugar'), K.basket(0)[0]])],
        looks=[('salt', [(4, 5)], 'milh', 'A bowl of salt from the coast.', False), ('sugar', [(5, 5)], 'sukkar', 'A bowl of sugar for the tea.', False),
               ('basket', [(6, 5)], 'salla', 'An empty basket, waiting for the shopping.', False)],
        people=[('sanaa', 'sanaacook', 7, 4, 'down', 'Sanaa', None)]))
    out.append(shop_room('pottery', 'The pottery', 'وَرْشَةُ الْفَخَّارِ', 'makers-court', (5, 11),
        wall=[('jars', IK.storage_jars(), 6, 57, [(0, 3), (1, 3)]), ('goods shelf', shelf, 112, 44, None)],
        tables=[('potter table', 48, 96, [K.jar(0)[0], K.jar(2)[0]])],
        looks=[('clay', [(3, 5), (4, 5)], 'tin', 'Wet clay, ready for the wheel.', False), ('jars', [(0, 3), (1, 3)], 'jarra', 'Finished jars.', False)],
        people=[('salma', 'salmapotter', 7, 5, 'left', 'Salma', None)]))
    out.append(shop_room('metalwork', 'The metalwork shop', 'وَرْشَةُ الْحِدَادَةِ', 'makers-court', (11, 11),
        wall=[('forge', IK.bread_oven(0), 8, 57, [(0, 3), (1, 3), (2, 3)]), ('tool rack', M.tool_rack(), 120, 57, [(7, 3), (8, 3)])],
        tables=[('bench', 56, 96, [])],
        looks=[('iron', [(0, 3), (1, 3), (2, 3)], 'hadid', 'Iron glowing in the forge.', False), ('bench', [(3, 5), (4, 5), (5, 5)], 'mitraqa', 'A hammer on the bench, its handle snapped.', False)],
        people=[('idris', 'idrismetalworker', 7, 5, 'left', 'Idris', None)]))
    out.append(shop_room('textile-room', 'The textile room', 'غُرْفَةُ النَّسِيجِ', 'makers-court', (26, 11), shell='kitchen',
        wall=[('shelf', IK.wall_shelf(), 8, 26, None)],
        tables=[('cutting table', 48, 96, [U.goods('cloth')[0], U.goods('thread')[0]])],
        looks=[('cloth', [(3, 5)], 'qumash', 'Cloth with a hole in the middle.', False), ('thread', [(4, 5)], 'khayt', 'Thread in every colour.', False),
               ('needle', [(5, 5)], 'ibra', 'A fine needle.', False)],
        people=[('huda', 'hudamender', 7, 5, 'left', 'Huda', None)]))
    out.append(shop_room('shared-counter', 'The shared counter', 'الْمِنْضَدَةُ الْمُشْتَرَكَةُ', 'exchange-plaza', (25, 11),
        wall=[('goods shelf', shelf, 3, 44, None)],
        tables=[('counter', 48, 96, [M.bill()[0], M.bill()[0]])],
        looks=[('bill', [(3, 5)], 'khata', 'A bill with an error in the total.', False), ('corrected bill', [(4, 5)], 'sahih', 'A corrected bill, the total right.', False)],
        people=[('hala', 'halacashier', 7, 5, 'left', 'Hala', None)]))
    out.append(shop_room('account-room', 'The account room', 'غُرْفَةُ الْحِسَابَاتِ', 'exchange-plaza', (31, 11),
        wall=[('goods shelf', shelf, 3, 44, None), ('goods shelf', shelf, 112, 44, None)],
        tables=[('ledger desk', 56, 96, [B.goods('books')[0]])],
        looks=[('ledgers', [(3, 5), (4, 5), (5, 5)], 'hisab', 'Ledgers of accounts, every coin recorded.', False)],
        people=[('mahir', 'mahirauditor', 7, 5, 'left', 'Mahir', None)]))
    out.append(shop_room('exchange-house', 'The exchange house', 'دَارُ الصَّرْفِ', 'exchange-plaza', (6, 11),
        wall=[('goods shelf', shelf, 3, 44, None)],
        tables=[('coin desk', 56, 96, [U.goods('coin')[0], U.goods('coin')[0], U.goods('coin')[0]])],
        looks=[('coins', [(3, 5), (4, 5), (5, 5)], 'naqd', 'Cash in stacks, counted twice.', False)],
        people=[('adnan', 'adnanseller', 7, 5, 'left', 'Adnan', None)]))
    out.append(shop_room('coffee-room', 'The coffee room', 'غُرْفَةُ الْقَهْوَةِ', 'evening-square', (5, 11), shell='kitchen',
        wall=[('shelf', IK.wall_shelf(), 8, 26, None)],
        tables=[('coffee table', 32, 96, [B.goods('tea')[0]]), ('coffee table', 104, 96, [B.goods('tea')[0]])],
        looks=[('seats', [(2, 6), (7, 6)], 'maqad', 'Cushioned seats round the low tables.', True), ('coffee', [(2, 5)], 'qahwa', 'Coffee with cardamom, poured from a tall pot.', False),
               ('tea', [(7, 5)], 'shay', 'Glasses of tea.', False)],
        people=[('maysun', 'maysunhost', 5, 3 + 1, 'down', 'Maysun', None)]))
    out.append(shop_room('story-room', 'The story room', 'غُرْفَةُ الْحِكَايَاتِ', 'evening-square', (11, 11), shell='kitchen',
        wall=[('shelf', IK.wall_shelf(), 8, 26, None)],
        looks=[('cushions', [(3, 5), (4, 5), (5, 5)], 'hudu', 'Cushions in a circle, and a deep calm.', True)],
        people=[('razan', 'razanhost', 6, 4, 'down', 'Razan', None)]))
    out.append(shop_room('council-room', 'The council room', 'غُرْفَةُ الْمَجْلِسِ', 'council-court', (7, 11),
        wall=[('goods shelf', shelf, 3, 44, None), ('goods shelf', shelf, 112, 44, None)],
        tables=[('council table', 56, 96, [B.goods('letters')[0]])],
        looks=[('council table', [(3, 5), (4, 5), (5, 5)], None, 'The offer from the farmers, open on the table.', False)],
        people=[('fadila', 'fadilabuyer', 7, 5, 'left', 'Fadila', None), ('basira', 'basirabuyer', 2, 5, 'right', 'Basira', ['Two carts for four. A fair offer, I think.'])]))
    out.append(shop_room('contract-room', 'The contract room', 'غُرْفَةُ الْعُقُودِ', 'council-court', (25, 11),
        wall=[('goods shelf', shelf, 3, 44, None)],
        tables=[('contract table', 56, 96, [B.goods('letters')[0], M.bill()[0]])],
        looks=[('contracts', [(3, 5)], 'tawqi', 'A contract, signed at the bottom.', False), ('dates', [(4, 5)], 'tarikh', 'Every contract dated in the corner.', False)],
        people=[('rim', 'rimscribe', 7, 5, 'left', 'Rim', None), ('tahir', 'tahirmarketscholar', 2, 5, 'right', 'Tahir', None)]))
    out.append(shop_room('warehouse', 'The council warehouse', 'مَخْزَنُ الْمَجْلِسِ', 'council-court', (32, 9),
        wall=[('sacks', IK.sacks_pile(), 2, 67, [(0, 3), (1, 3), (0, 4)]), ('crates', IK.crate('onions'), 120, 57, [(7, 3), (8, 3)])],
        tables=[('loading table', 56, 96, [g('salt')])],
        looks=[('cargo', [(3, 5), (4, 5), (5, 5)], 'miqdar', 'Four sacks of salt, counted and tied.', False)],
        people=[('suhayl', 'suhaylwarehouse', 7, 5, 'left', 'Suhayl', None)]))
    return out


if __name__ == '__main__':
    for b in (arrival, provisions, makers, exchange, evening, council):
        b().export()
        print('built', b.__name__)
    for r in rooms():
        r.export()
        print('built', r.id)
