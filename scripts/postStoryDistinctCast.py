"""Hand-authored native cast candidates. Only .local/postStoryDistinctCast is written.

The row strings below are the source drawings, one symbol per native pixel. They
use the approved style G proportions and palette conventions, without copying a
finished person. Profile and back views follow the same cloth outline; the face
is a plain continuous skin field. Walk frames move cuffs, shoes and the hem, never
resize a drawing. No new download, scene, runtime, owner review or save is made.
"""
from pathlib import Path
from PIL import Image, ImageDraw
import argparse
import hashlib
import json
import os

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / '.local/postStoryDistinctCast'
SOURCE = ROOT / 'scripts/postStoryDistinctCast.py'
PLACEMENTS = ROOT / '.local/postStoryCompletePreview/proof/placements.json'
INVENTORY = ROOT / '.local/postStoryCompletePreview/source-inventory.json'
RESERVE = 1610612736
ART_BUDGET = 4194304
DIRECTIONS = ('down', 'left', 'right', 'up')
SYMBOLS = set('.ahHcgGbpwWnfd')

# Semantic pixel inks, taken from the approved style G palette convention.
INK = (32, 20, 26, 255)
SKIN = {
    'light': ((246, 202, 159), (210, 159, 112)),
    'medium': ((224, 172, 122), (184, 130, 86)),
    'tan': ((198, 140, 92), (158, 104, 64)),
    'deep': ((150, 98, 64), (112, 70, 44)),
    'dark': ((108, 70, 48), (78, 48, 32)),
}
CLOTH = {
    'teal': ((47, 127, 134), (28, 88, 95)),
    'plum': ((107, 63, 94), (74, 42, 65)),
    'linen': ((239, 232, 218), (200, 189, 166)),
    'moss': ((71, 121, 71), (51, 90, 51)),
    'ochre': ((212, 168, 67), (160, 122, 40)),
    'indigo': ((58, 64, 128), (38, 42, 92)),
    'clay': ((196, 106, 74), (143, 70, 50)),
    'sage': ((143, 168, 118), (104, 128, 84)),
    'rose': ((120, 60, 90), (86, 40, 64)),
    'slate': ((88, 109, 130), (53, 70, 89)),
    'sand': ((216, 199, 163), (170, 150, 112)),
    'chestnut': ((106, 61, 46), (72, 40, 30)),
    'hair': ((43, 29, 22), (30, 20, 16)),
    'grey': ((176, 170, 164), (132, 126, 120)),
}


def rows(*authored):
    """Position an authored pixel row; dots are transparent, never scaled."""
    result = []
    for x, pixels in authored:
        assert 0 <= x and x + len(pixels) <= 16, (x, pixels, len(pixels))
        assert set(pixels) <= SYMBOLS, pixels
        result.append('.' * x + pixels + '.' * (16 - x - len(pixels)))
    return result


# Eighteen original covering outlines, folds and blank face fields. The names are
# descriptive fictional design labels, not claims about regional/period costume.
HEADS = {
    'soft_tuck': rows(
        (6,'aaaa'), (4,'aahhhhaa'), (3,'ahhhhhhhha'), (2,'ahhhhhhhhhHa'),
        (2,'ahhbccccbHha'), (2,'ahbccccccHha'), (2,'ahcccccccHha'),
        (2,'ahcccccccHha'), (2,'ahbccccccHha'), (3,'ahbccccbHa'),
        (3,'ahhbccbhHa'), (3,'ahhhhhhhHa'), (4,'ahhhhhhHa'), (5,'aaaaaa')),
    'long_khimar': rows(
        (5,'aaaaaa'), (3,'aahhhhhhaa'), (2,'ahhhhhhhhhha'), (1,'ahhhhhhhhhhHha'),
        (1,'ahhhbccccbhHha'), (1,'ahhbccccccHHha'), (1,'ahhcccccccHHha'),
        (1,'ahhcccccccHHha'), (1,'ahhbccccccHHha'), (1,'ahhhbccccbHHha'),
        (0,'ahhhhhbccbhhhhHa'), (0,'ahhhhhhhhhhhhHHa'),
        (0,'ahhhhhhhHhhhhHHa'), (1,'ahhhhhhhhhhhHa')),
    'side_shayla': rows(
        (5,'aaaaaaa'), (3,'aahhhhhHhaa'), (2,'ahhhhhhhhHHha'), (1,'ahhhhhhhhhHHha'),
        (1,'ahhbcccccbHHha'), (1,'ahbccccccchHha'), (1,'ahcccccccchHha'),
        (1,'ahcccccccchHha'), (1,'ahbccccccbhHha'), (1,'ahhbccccbhHHha'),
        (0,'ahhhhhhhbhHHha'), (0,'ahhhhhhhhhHHha'),
        (0,'ahHhhhhhhhhHha'), (0,'aHhaaaaaaaaHha')),
    'pinned_wrap': rows(
        (5,'aaaaaa'), (3,'aahhhHhhaa'), (2,'ahhhHHhhhhha'), (1,'ahhHHhhhhhhhHa'),
        (1,'ahhbcccccbhHpa'), (1,'ahbccccccchHaa'), (1,'ahcccccccchHa'),
        (1,'ahcccccccchHa'), (1,'ahbccccccbhHa'), (2,'ahhbccccbhHa'),
        (2,'ahhhhhHHhhHa'), (2,'ahhhHHhhhhHa'), (3,'ahhhhhhhhHa'), (4,'aaaaaaaa')),
    'narrow_sport': rows(
        (6,'aaaa'), (4,'aahhhhaa'), (3,'ahhpppphha'), (2,'ahhhhhhhhhHa'),
        (2,'ahbccccccbHa'), (2,'ahccccccccHa'), (2,'ahccccccccHa'),
        (2,'ahbccccccbHa'), (3,'ahbccccbHa'), (3,'ahhbccbhHa'),
        (4,'ahhhhhhHa'), (4,'ahhhhhHHa'), (5,'ahhhhHa'), (6,'aaaa')),
    'banded_wrap': rows(
        (4,'aaaaaaa'), (2,'aahhhhhhhaa'), (1,'ahHHhhhhhhhHha'),
        (1,'ahpppppppppHha'), (1,'ahhbcccccbhHha'), (1,'ahbccccccchHha'),
        (1,'ahcccccccchHha'), (1,'ahcccccccchHha'), (1,'ahbccccccbhHha'),
        (2,'ahhbccccbhHa'), (2,'ahhhhbcchhHa'), (2,'ahhhhhhhhhHa'),
        (3,'ahhhHHhhhHa'), (4,'aaaaaaaa')),
    'pleated_khimar': rows(
        (6,'aaaaa'), (4,'aahhhhHaa'), (2,'aahhhHhhhhhaa'), (1,'ahhhhHhhhhHHha'),
        (1,'ahhbcccccbHHha'), (1,'ahbcccccccHHha'), (1,'ahccccccccHHha'),
        (1,'ahccccccccHHha'), (1,'ahbccccccbHHha'), (1,'ahhbccccbhHHha'),
        (1,'ahhhHbccbhHHha'), (0,'ahhhHhhhhHhhhHHa'),
        (0,'ahhhHhhhhHhhhHHa'), (0,'aHhhhhhhhHhhhhHa')),
    'double_wrap': rows(
        (4,'aaaaaaaa'), (2,'aahhhhhHHhaa'), (1,'ahHHhhhhhhhhHha'),
        (1,'ahhhhHHhhhhhhHa'), (2,'ahhbcccccbhHa'), (2,'ahbccccccchHa'),
        (2,'ahcccccccchHa'), (2,'ahcccccccchHa'), (2,'ahbccccccbhHa'),
        (2,'ahhbccccbhhHa'), (2,'ahhhhbcchhhHa'), (1,'ahhhHHhhhhhHHha'),
        (1,'ahHHhhhhhhhHHha'), (2,'aaaaaaaaaaaa')),
    'corner_hijab': rows(
        (5,'aaaaa'), (3,'aahhhHhaa'), (2,'ahhhhHHhhha'), (1,'ahhhhhhhhhHha'),
        (1,'ahhbcccccbHha'), (1,'ahbcccccccHha'), (1,'ahccccccccHha'),
        (1,'ahccccccccHha'), (1,'ahbccccccbHha'), (2,'ahhbccccbHha'),
        (2,'ahhhhbccHHha'), (2,'ahhhhhhHHHha'), (2,'ahhhhhHHHha'), (3,'aaaaaaaaaa')),
    'short_khimar': rows(
        (5,'aaaaaaa'), (3,'aahhhhhHhaa'), (2,'ahhhhhhhhHha'), (1,'ahhhhhhhhhHHha'),
        (1,'ahhbcccccbHHha'), (1,'ahbcccccccHHha'), (1,'ahccccccccHHha'),
        (1,'ahccccccccHHha'), (1,'ahbccccccbHHha'), (2,'ahhbccccbHHha'),
        (1,'ahhhhhbcchHHha'), (1,'ahhhhhhhhhHHha'),
        (2,'ahHHhhhhhhHha'), (3,'aaaaaaaaaa')),
    'flat_kufi': rows(
        (5,'aaaaaa'), (3,'aahhhhhhaa'), (2,'ahhhhhhhhhha'), (2,'ahppppppppHa'),
        (2,'annnnnnnnnna'), (2,'abccccccccba'), (2,'acccccccccca'),
        (2,'acccccccccca'), (2,'abccccccccba'), (3,'abccccccba'),
        (4,'abccccba'), (5,'abbccba'), (6,'abca'), (6,'aaaa')),
    'ribbed_kufi': rows(
        (4,'aaaaaaaa'), (3,'ahHhhHhhHha'), (2,'ahHhhHhhHhHha'),
        (2,'ahhhhhhhhhhHa'), (2,'annnnnnnnnna'), (2,'abccccccccba'),
        (2,'acccccccccca'), (2,'acccccccccca'), (2,'abccccccccba'),
        (3,'abccccccba'), (4,'abccccba'), (5,'abbccba'), (6,'abca'), (6,'aaaa')),
    'low_turban': rows(
        (4,'aaaaaaa'), (2,'aahhhHhhhaa'), (1,'ahhhHHhhhhHhHa'),
        (1,'ahHHhhhhHHhhhHa'), (1,'ahhhHHhhhhHHHHa'), (2,'aaaaaaaaaaaa'),
        (2,'abccccccccba'), (2,'acccccccccca'), (2,'acccccccccca'),
        (2,'abccccccccba'), (3,'abccccccba'), (4,'abccccba'), (5,'abbccba'), (6,'aaaa')),
    'tall_turban': rows(
        (6,'aaaa'), (4,'aahhhhaa'), (2,'aahhHHhhhhaa'), (1,'ahHHhhhhhHhhHa'),
        (0,'ahhhhHhhhhHHhhHa'), (1,'ahHHhhhhHHhhhHa'), (2,'aaaaaaaaaaaa'),
        (2,'acccccccccca'), (2,'acccccccccca'), (2,'abccccccccba'),
        (3,'abccccccba'), (4,'abccccba'), (5,'abbccba'), (6,'aaaa')),
    'short_ghutra': rows(
        (5,'aaaaaa'), (3,'aannnnnnaa'), (2,'ahhhhhhhhhha'), (1,'ahhhhhhhhhHHha'),
        (1,'ahhbcccccbHHha'), (1,'ahbcccccccHHha'), (1,'ahccccccccHHha'),
        (1,'ahccccccccHHha'), (1,'ahbccccccbHHha'), (1,'ahhbccccbhHHha'),
        (2,'ahhbccccbhHa'), (2,'ahhHaaaahHHa'), (3,'aHHa..aHHa'), (4,'aa....aa')),
    'wide_ghutra': rows(
        (4,'aaaaaaaa'), (2,'aannnnnnnnaa'), (1,'ahhhhhhhhhhHHha'),
        (0,'ahhhhhhhhhhhhhHa'), (0,'ahhhbccccbhhhhHa'), (0,'ahhbccccccbhhhHa'),
        (0,'ahhcccccccchhhHa'), (0,'ahhcccccccchhhHa'), (0,'ahhbccccccbhhhHa'),
        (0,'ahhhbccccbhhhhHa'), (0,'ahhhhhbccbhhhhHa'), (1,'ahhhhhhhhhHHha'),
        (1,'ahHhaaaaahHHha'), (2,'aaa......aaa')),
    'bare_waves': rows(
        (6,'aaaa'), (4,'aannnnaa'), (3,'annnHnnnna'), (2,'annHnnnnnnna'),
        (2,'annnnnnnnnna'), (2,'anccccccccna'), (2,'acccccccccca'),
        (2,'acccccccccca'), (2,'abccccccccba'), (3,'abccccccba'),
        (4,'abccccba'), (5,'abbccba'), (6,'abca'), (6,'aaaa')),
    'wrapped_cap': rows(
        (4,'aaaaaaa'), (3,'ahhhhhhhHa'), (2,'ahhHHhhhhhHa'), (1,'ahHHhhhhhhhhHa'),
        (2,'ahhhhhhhhHHa'), (2,'annnnnnnnnna'), (2,'acccccccccca'),
        (2,'acccccccccca'), (2,'abccccccccba'), (3,'abccccccba'),
        (4,'abccccba'), (5,'abbccba'), (6,'abca'), (6,'aaaa')),
}

# Each garment has an independently drawn front outline and profile, with real
# construction details: apron, ties, front opening, layered hem or full trousers.
# Rows start at native y13. Hands are c/b; feet are f. Back details are derived
# explicitly below so an apron or coat opening does not appear on the back.
BODIES = {
    'ledger_coat': (
        rows((3,'agppppppGa'), (2,'acgwwwwgGca'), (2,'acgwwwwgGca'),
             (2,'abgwwwwgGba'), (3,'agwwwwgGa'), (3,'agppppgGa'),
             (3,'agwwwwgGa'), (3,'aggwwggGa'), (3,'aaggGGgaa'),
             (3,'affaaaaffa'), (2,'dddddddddddd')),
        rows((4,'agppppGa'), (4,'agwwwgcGa'), (4,'agwwwgcGa'),
             (4,'agwwwgbGa'), (4,'agwwwwgGa'), (4,'agppppgGa'),
             (4,'agwwwggGa'), (4,'agwwggGGa'), (4,'aaggGGgaa'),
             (4,'affaaaffa'), (2,'dddddddddddd'))),
    'paper_apron': (
        rows((2,'agpwwwwpgGa'), (1,'acgpwwwwpgGca'), (1,'acgwwwwwwgGca'),
             (1,'abgwwwwwwgGba'), (2,'agWwwwwwWgGa'), (2,'agWwwwwwWgGa'),
             (2,'agwwwwwwWgGa'), (2,'aggwwwwwGgGa'), (2,'aaagGGGGgaaa'),
             (2,'affaaaaaaffa'), (2,'dddddddddddd')),
        rows((3,'agpwwwwgGa'), (3,'agwwwwwgcGa'), (3,'agwwwwwgcGa'),
             (3,'agwwwwwgbGa'), (3,'agWwwwWggGa'), (3,'agWwwwWggGa'),
             (3,'agwwwwwGgGa'), (3,'aggwwwGGgGa'), (3,'aagGGGGgaa'),
             (3,'affaaaaffa'), (2,'dddddddddddd'))),
    'pleat_robe': (
        rows((3,'agggpgggGa'), (2,'acggpggggGca'), (2,'acggpggggGca'),
             (2,'abggpggggGba'), (3,'agggpgggGa'), (2,'agggpggggGga'),
             (2,'agGgpggGgGga'), (1,'agGggpggGggGga'), (1,'aagGggggGggGaa'),
             (3,'affaaaaffa'), (2,'dddddddddddd')),
        rows((4,'agggpggGa'), (4,'agggpgcGa'), (4,'agggpgcGa'),
             (4,'agggpgbGa'), (4,'agggpggGa'), (3,'agggpgggGa'),
             (3,'agGgpggGGa'), (2,'agGggpggGGga'), (2,'aagGgggGGgaa'),
             (4,'affaaaffa'), (2,'dddddddddddd'))),
    'open_jubba': (
        rows((2,'agppwwppgGa'), (1,'acgpwwpgGGca'), (1,'acggwwggGGca'),
             (1,'abggwwggGGba'), (2,'aggwWgggGGa'), (2,'aggwWgggGGa'),
             (1,'agggwWggggGGa'), (1,'agggwWggggGGa'), (1,'aaaagg.aggGaaa'),
             (3,'affaaaaffa'), (2,'dddddddddddd')),
        rows((3,'agpwwwgGa'), (3,'agpwwgcGa'), (3,'agwwwgcGa'),
             (3,'agwwwgbGa'), (3,'agwwWggGa'), (3,'agwwWggGa'),
             (2,'aggwWggGGa'), (2,'aggwWggGGa'), (2,'aaagg.aggGaa'),
             (4,'affaaaffa'), (2,'dddddddddddd'))),
    'work_tunic': (
        rows((3,'agggppggGa'), (2,'acggppgggGca'), (2,'acggppgggGca'),
             (2,'abggppgggGba'), (3,'apppppppGa'), (2,'aggggggggGga'),
             (2,'aaaggggggaaa'), (3,'awWaaawWWa'), (3,'awWa.awWWa'),
             (3,'affaaaaffa'), (2,'dddddddddddd')),
        rows((4,'aggppgGa'), (4,'aggppgcGa'), (4,'aggppgcGa'),
             (4,'aggppgbGa'), (4,'apppppgGa'), (3,'aggggggGGa'),
             (3,'aaaggggaaa'), (4,'awWaaawWa'), (4,'awWa.awWa'),
             (4,'affaaaffa'), (2,'dddddddddddd'))),
    'shawl_dress': (
        rows((2,'ahhhHHhhhHa'), (1,'acgghHHhgGGca'), (1,'acggghHggGGca'),
             (1,'abgggHHggGGba'), (2,'aggggHHggGGa'), (2,'aggggHHggGGa'),
             (2,'agggggggGGGa'), (1,'aggggggggGGGga'), (0,'aaagggggggGGGaaa'),
             (3,'affaaaaffa'), (2,'dddddddddddd')),
        rows((3,'ahhhHHhhHa'), (3,'aghHHhhgcGa'), (3,'aghHHhhgcGa'),
             (3,'agHHhhhgbGa'), (3,'agHHhhggGGa'), (3,'agHHhhggGGa'),
             (3,'aggggggGGGa'), (2,'agggggggGGGga'), (1,'aaaggggggGGGaaa'),
             (4,'affaaaffa'), (2,'dddddddddddd'))),
    'sash_thobe': (
        rows((3,'agggggggGa'), (2,'acgggggggGca'), (2,'acgggggggGca'),
             (2,'abgggggggGba'), (3,'apppppppGa'), (3,'agggpgpgGa'),
             (3,'agggpgpgGa'), (2,'agggpgpggGga'), (2,'aaggggpggGaa'),
             (4,'affaaaffa'), (2,'dddddddddddd')),
        rows((4,'agggggGa'), (4,'agggggcGa'), (4,'agggggcGa'),
             (4,'agggggbGa'), (4,'apppppgGa'), (4,'agggppgGa'),
             (4,'agggppgGa'), (3,'agggppgGGa'), (3,'aagggpgGGaa'),
             (5,'affaaaffa'), (2,'dddddddddddd'))),
    'short_tabard': (
        rows((3,'agpwwpgGa'), (2,'acgpwwpgGca'), (2,'acgpwwpgGca'),
             (2,'abgwwwwgGba'), (3,'agWwwWgGa'), (3,'agWwwWgGa'),
             (3,'aaaWWaaaa'), (2,'aggggggggGga'), (2,'aagggggggGaa'),
             (2,'affaaaaaaffa'), (2,'dddddddddddd')),
        rows((4,'agpwwwGa'), (4,'agwwwgcGa'), (4,'agwwwgcGa'),
             (4,'agwwwgbGa'), (4,'agWwwWgGa'), (4,'agWwwWgGa'),
             (4,'aaaWWaaaa'), (3,'aggggggGGa'), (3,'aagggggGGaa'),
             (3,'affaaaaffa'), (2,'dddddddddddd'))),
    'travel_coat': (
        rows((2,'agppggggpGa'), (1,'acgpgggpgGGca'), (1,'acggpgpgGGGca'),
             (1,'abgggpgGGGGba'), (2,'agggppgggGGa'), (2,'agggppgggGGa'),
             (2,'agggppggGGGa'), (1,'agggppgggGGGga'), (1,'aagggppggGGGaa'),
             (2,'affaaaaaaffa'), (2,'dddddddddddd')),
        rows((3,'agppggpgGa'), (3,'agpggpgcGa'), (3,'agggpgGcGa'),
             (3,'agggpgGbGa'), (3,'agggppggGa'), (3,'agggppggGa'),
             (3,'agggppgGGa'), (2,'agggppggGGga'), (2,'aagggppgGGgaa'),
             (3,'affaaaaffa'), (2,'dddddddddddd'))),
    'wide_abaya': (
        rows((2,'aggggggggGa'), (1,'acggggggggGca'), (1,'acggggggggGca'),
             (1,'abggggggggGba'), (2,'aggggggggGGa'), (1,'agggggggggGGga'),
             (1,'agggggggggGGga'), (0,'aggggggggggGGGga'), (0,'aagggggggggGGGaa'),
             (4,'affaaaffa'), (2,'dddddddddddd')),
        rows((3,'agggggggGa'), (3,'aggggggcGa'), (3,'aggggggcGa'),
             (3,'aggggggbGa'), (3,'aggggggGGa'), (2,'agggggggGGga'),
             (2,'agggggggGGga'), (1,'aggggggggGGGga'), (1,'aagggggggGGGaa'),
             (5,'affaaaffa'), (2,'dddddddddddd'))),
    'panel_robe': (
        rows((3,'agpppppgGa'), (2,'acggwwgggGca'), (2,'acggwwgggGca'),
             (2,'abggwwgggGba'), (3,'agwwwwggGa'), (3,'agwwwwggGa'),
             (2,'aggwwwwggGga'), (2,'aggwwwwggGga'), (1,'aaaggwwggGGaaa'),
             (3,'affaaaaffa'), (2,'dddddddddddd')),
        rows((4,'agppppgGa'), (4,'agwwggcGa'), (4,'agwwggcGa'),
             (4,'agwwggbGa'), (4,'agwwwggGa'), (4,'agwwwggGa'),
             (3,'aggwwwggGa'), (3,'aggwwwggGa'), (2,'aaaggwwgGGaaa'),
             (4,'affaaaffa'), (2,'dddddddddddd'))),
    'wrap_jubba': (
        rows((2,'agggpwwwgGa'), (1,'acggpwwwgGGca'), (1,'acgpwwwwgGGca'),
             (1,'abgpwwwwgGGba'), (2,'agpwwwwwgGGa'), (2,'agpwwwwwgGGa'),
             (2,'aggpwwwwGGGa'), (2,'aggpwwwgGGGa'), (2,'aaaapwwgGGaa'),
             (4,'affaaaffa'), (2,'dddddddddddd')),
        rows((3,'aggpwwwwGa'), (3,'agpwwwgcGa'), (3,'agpwwwgcGa'),
             (3,'agpwwwgbGa'), (3,'agpwwwwgGa'), (3,'agpwwwwgGa'),
             (3,'aggpwwwGGa'), (3,'aggpwwgGGa'), (3,'aaapwwgGGaa'),
             (5,'affaaaffa'), (2,'dddddddddddd'))),
}

# Every role/design choice is explicit. Occupations describe the actual fictional
# work scene, not a biographical or historical assertion. No random assignments.
# Format: stable role | covering | garment | skin | stance | scene role.
ROLE_SOURCE = '''
baghdadmaher|wrapped_cap|travel_coat|tan|ready|Book commission courier
baghdadlubna|soft_tuck|paper_apron|dark|ready|Paper stock keeper
baghdadiman|pinned_wrap|ledger_coat|medium|attentive|Copyist
baghdadfawzi|low_turban|open_jubba|deep|attentive|Copy comparison keeper
baghdadrawan|side_shayla|pleat_robe|light|relaxed|Reading-copy recipient
baghdadyunus|bare_waves|sash_thobe|medium|relaxed|Return appointment reader
cordobalayla|long_khimar|panel_robe|tan|ready|Shared cloth request host
cordobazayn|ribbed_kufi|paper_apron|deep|ready|Thread winding worker
cordobasara|narrow_sport|work_tunic|medium|ready|Loom and shuttle worker
cordobahakim|flat_kufi|short_tabard|light|ready|Supported dye-yard worker
cordobamuna|short_khimar|paper_apron|dark|attentive|Drying and sample account keeper
cordobahind|corner_hijab|pleat_robe|deep|relaxed|Household cloth recipient
timbuktunura|double_wrap|open_jubba|deep|ready|Reading-house invitation host
timbuktuamin|wide_ghutra|ledger_coat|dark|attentive|Supported study-copy keeper
timbuktusalim|wrapped_cap|short_tabard|medium|attentive|Attributed-account store keeper
timbuktubasira|pleated_khimar|shawl_dress|dark|relaxed|Guest account narrator
timbuktusafa|banded_wrap|panel_robe|tan|attentive|First account reader
timbuktuidris|low_turban|sash_thobe|deep|attentive|Second account reader
damascusdima|corner_hijab|travel_coat|light|ready|Makers-square coordinator
damascussamar|pinned_wrap|paper_apron|tan|ready|Cloth and early-sample worker
damascusrami|bare_waves|work_tunic|deep|ready|Two-model frame maker
damascusnabil|tall_turban|ledger_coat|medium|attentive|Paired specification keeper
damascusfarah|short_khimar|pleat_robe|deep|relaxed|Installed-model meeting host
damascuswalid|short_ghutra|wrap_jubba|light|attentive|Model meeting observer
cairolina|soft_tuck|panel_robe|tan|ready|Record-court host
cairohaytham|ribbed_kufi|ledger_coat|dark|attentive|Two-request catalogue keeper
cairomaha|banded_wrap|paper_apron|medium|ready|Matching-copy maker
cairoyusuf|flat_kufi|travel_coat|deep|relaxed|River question visitor
caironadia|side_shayla|open_jubba|light|attentive|Date-reading keeper
cairohuda|long_khimar|shawl_dress|medium|relaxed|River question companion
feznura|double_wrap|panel_robe|deep|ready|Shared makers-court host
fezsalwa|corner_hijab|short_tabard|tan|ready|Six-piece materials keeper
fezmina|narrow_sport|paper_apron|dark|ready|Two-round braid maker
fezfaris|wrapped_cap|ledger_coat|medium|attentive|Sequence-school guide
fezadil|low_turban|travel_coat|light|relaxed|Negotiated-pause visitor
fezrania|pleated_khimar|wide_abaya|deep|relaxed|Garden pause host
samarkandnura|pinned_wrap|travel_coat|medium|ready|Three-model observation host
samarkandsalwa|soft_tuck|work_tunic|tan|ready|Repeated-observation workshop worker
samarkandmina|tall_turban|short_tabard|deep|attentive|Supported-result recorder
samarkandfaris|ribbed_kufi|open_jubba|light|attentive|Qualified-explanation roof guide
samarkandadil|bare_waves|paper_apron|dark|ready|Repeated-observation assistant
samarkandrania|side_shayla|shawl_dress|medium|relaxed|Traveller account narrator
granadanura|long_khimar|travel_coat|deep|ready|Source-water court host
granadasalwa|short_ghutra|work_tunic|tan|ready|Garden branch worker
granadamina|short_khimar|short_tabard|light|ready|Garden branch account worker
granadafaris|flat_kufi|paper_apron|medium|ready|Stop-board maker
granadaadil|banded_wrap|ledger_coat|dark|attentive|Retained garden-plan keeper
granadarania|double_wrap|shawl_dress|tan|relaxed|Shared pavilion host
starOasissafa|corner_hijab|shawl_dress|medium|attentive|Model-star watch host
starOasiszayd|wide_ghutra|travel_coat|dark|ready|Two-entrance night-route guide
starOasisnada|soft_tuck|short_tabard|deep|ready|Water-stop route account keeper
starOasishuda|pleated_khimar|ledger_coat|tan|attentive|Clarification-chart keeper
starOasisrami|low_turban|work_tunic|light|attentive|Chart model assistant
starOasislayla|side_shayla|wide_abaya|medium|relaxed|Landmark ridge shelter host
mountainOfWordssafa|narrow_sport|travel_coat|tan|ready|Ascent-trail court host
mountainOfWordszayd|wrapped_cap|work_tunic|deep|ready|Action and event route guide
mountainOfWordsnada|short_khimar|wrap_jubba|dark|ready|Climb-route description keeper
mountainOfWordshuda|pinned_wrap|panel_robe|light|attentive|Explanation word-workshop guide
mountainOfWordsrami|ribbed_kufi|sash_thobe|medium|attentive|Related-form root-gallery guide
mountainOfWordslayla|long_khimar|wide_abaya|deep|relaxed|Person-description summit host
forestOfTalessafa|banded_wrap|travel_coat|dark|ready|Two-account story-clearing host
forestOfTaleszayd|bare_waves|travel_coat|tan|ready|Ordered-meeting route guide
forestOfTalesnada|double_wrap|pleat_robe|light|attentive|Second listening-shelter narrator
forestOfTaleshuda|tall_turban|open_jubba|medium|attentive|Retained story-accounts keeper
forestOfTalesrami|corner_hijab|open_jubba|deep|attentive|First listening-shelter narrator
forestOfTaleslayla|pleated_khimar|panel_robe|tan|relaxed|Remembered-return garden host
desertOfSilencesafa|short_ghutra|travel_coat|deep|ready|Absent-guide entry-stop host
desertOfSilencezayd|narrow_sport|panel_robe|light|ready|Arch and wall sign-route guide
desertOfSilencenada|side_shayla|wrap_jubba|medium|attentive|Quiet-shelter request keeper
desertOfSilencehuda|flat_kufi|ledger_coat|dark|attentive|Retained-request map keeper
desertOfSilencerami|soft_tuck|shawl_dress|tan|relaxed|Optional-quiet shelter host
desertOfSilencelayla|short_khimar|wide_abaya|deep|relaxed|Corrected-itinerary return host
merchantsIslandsafa|pinned_wrap|open_jubba|medium|ready|Two-offer arrival-quay host
merchantsIslandzayd|wide_ghutra|wrap_jubba|tan|ready|Offer-quantity inspection guide
merchantsIslandnada|banded_wrap|short_tabard|deep|cargo_ready|Reserved-stock carrier
merchantsIslandhuda|low_turban|ledger_coat|dark|attentive|Retained contract-terms keeper
merchantsIslandrami|double_wrap|paper_apron|light|ready|Reserved-stock supply keeper
merchantsIslandlayla|long_khimar|wrap_jubba|medium|relaxed|Consent and settlement host
fortressOfMemorysafa|short_khimar|ledger_coat|tan|ready|Retained-account entry host
fortressOfMemoryzayd|tall_turban|travel_coat|deep|ready|Ordered-account gallery guide
fortressOfMemorynada|soft_tuck|pleat_robe|light|attentive|Second account witness
fortressOfMemoryhuda|wrapped_cap|open_jubba|dark|attentive|Retained-version record keeper
fortressOfMemoryrami|narrow_sport|wrap_jubba|medium|attentive|First account witness
fortressOfMemorylayla|ribbed_kufi|wrap_jubba|tan|relaxed|Retelling and answer host
'''


def authored_roles():
    result = []
    for line in ROLE_SOURCE.strip().splitlines():
        role, covering, garment, skin, stance, occupation = line.split('|')
        assert covering in HEADS and garment in BODIES and skin in SKIN
        result.append(dict(role=role, covering=covering, garment=garment,
                           skin=skin, stance=stance, occupation=occupation))
    assert len(result) == 84 and len({r['role'] for r in result}) == 84
    assert len({(r['covering'], r['garment']) for r in result}) == 84
    return result


def head_grid(key, direction):
    original = HEADS[key]
    assert len(original) == 14
    if direction == 'down':
        return original[:]
    hair = key in ('flat_kufi', 'ribbed_kufi', 'bare_waves', 'wrapped_cap')
    if direction == 'up':
        # The cloth/hair occupies the formerly visible face, with a continuous
        # back panel. Neck skin only remains below the back of a short cap.
        return [row.replace('c', 'n' if hair else 'h').replace('b', 'H')
                for row in original]
    side = []
    for y, row in enumerate(original):
        pixels = list(row)
        skin = [x for x, ch in enumerate(row) if ch in 'cb']
        if skin:
            for x in skin:
                pixels[x] = 'n' if hair else 'h'
            solid = [x for x, ch in enumerate(row) if ch != '.']
            edge = max(solid)
            # A flat, blank three-pixel profile window, with no nose or eyes.
            for x in range(max(min(skin), edge - 3), edge):
                pixels[x] = 'c'
        side.append(''.join(pixels))
    return side


def body_grid(key, direction):
    down, side = BODIES[key]
    assert len(down) == len(side) == 11
    if direction == 'right':
        return side[:]
    if direction == 'down':
        return down[:]
    # Garment outline stays true; front apron and coat opening become a back
    # panel. Apron ties and coat centre seams are drawn, not colour variants.
    back = [row.replace('w', 'g').replace('W', 'G').replace('p', 'g') for row in down]
    if key in ('paper_apron', 'short_tabard'):
        for y in (3, 4):
            line = list(back[y])
            for x in range(5, 11):
                if line[x] == 'g':
                    line[x] = 'p' if y == 3 else 'G'
            back[y] = ''.join(line)
    elif key in ('ledger_coat', 'open_jubba', 'travel_coat', 'wrap_jubba'):
        for y in range(1, 8):
            line = list(back[y])
            if line[8] == 'g':
                line[8] = 'G'
            back[y] = ''.join(line)
    return back


def standing_grid(role, direction):
    source_dir = 'right' if direction == 'left' else direction
    grid = ['.' * 16 for _ in range(24)]
    for y, line in enumerate(body_grid(role['garment'], source_dir), 13):
        grid[y] = line
    # Transparent head pixels retain the garment at the overlapping neck row.
    for y, line in enumerate(head_grid(role['covering'], source_dir)):
        grid[y] = ''.join(c if c != '.' else grid[y][x] for x, c in enumerate(line))
    if role['stance'] == 'attentive':
        # The nearest cuff is raised one pixel. The full forearm cluster moves.
        grid = move_cuffs(grid, 0, -1, source_dir)
    elif role['stance'] == 'relaxed':
        grid = move_cuffs(grid, 1, 0, source_dir)
    elif role['stance'] == 'cargo_ready':
        # Hiba uses the available fourteen-pixel cargo's two-handed front grip.
        # Side views show a near cuff at y15. Both stay steady during walking.
        for y in range(13, 18):
            line = list(grid[y])
            for x, c in enumerate(line):
                if c in 'cb':
                    line[x] = 'g'
            grid[y] = ''.join(line)
        if source_dir in ('down', 'up'):
            for x in (2, 13):
                line = list(grid[14]); line[x] = 'c'; grid[14] = ''.join(line)
                line = list(grid[15]); line[x] = 'b'; grid[15] = ''.join(line)
        else:
            line = list(grid[14]); line[12] = 'c'; grid[14] = ''.join(line)
            line = list(grid[15]); line[12] = 'b'; grid[15] = ''.join(line)
    if direction == 'left':
        grid = [line[::-1] for line in grid]
    return grid


def move_cuffs(grid, left_dy, right_dy, direction):
    out = [list(row) for row in grid]
    for side, dy in (('left', left_dy), ('right', right_dy)):
        if not dy or direction == 'right' and side == 'left':
            continue
        points = [(x, y) for y in range(13, 19) for x in range(16)
                  if grid[y][x] in 'cb' and (x < 8 if side == 'left' else x >= 8)]
        if not points:
            continue
        minx, maxx = min(x for x, y in points), max(x for x, y in points)
        miny, maxy = min(y for x, y in points), max(y for x, y in points)
        # The cuff silhouette includes its outer ink edge, one pixel either side.
        area = [(x, y) for y in range(miny, maxy + 1)
                for x in range(max(0, minx - 1), min(15, maxx + 1) + 1)]
        stamp = [(x, y + dy, grid[y][x]) for x, y in area]
        for x, y in area:
            out[y][x] = '.' if x < 3 or x > 12 else 'g'
        for x, y, ch in stamp:
            if 13 <= y <= 20:
                out[y][x] = ch
    return [''.join(row) for row in out]


def walk_grid(role, direction, frame):
    grid = standing_grid(role, direction)
    if frame not in (1, 3):
        return grid
    sign = 1 if frame == 1 else -1
    if role['stance'] != 'cargo_ready':
        if direction in ('down', 'up'):
            grid = move_cuffs(grid, sign, -sign, direction)
        elif direction == 'right':
            grid = move_cuffs(grid, 0, -sign, direction)
        else:
            # Move the visible near cuff after the leftward profile mirror.
            mirrored = [line[::-1] for line in grid]
            grid = [line[::-1] for line in move_cuffs(mirrored, 0, -sign, 'right')]
    feet = list('.' * 16)
    source_feet = [(x, ch) for x, ch in enumerate(grid[22]) if ch in 'fa']
    for x, ch in source_feet:
        dx = (-sign if x < 8 else sign) if direction in ('down', 'up') else sign
        nx = x + dx
        if 1 <= nx <= 14:
            feet[nx] = ch
    grid[22] = ''.join(feet)
    # The lowest cloth row follows the leading leg by one native pixel, while
    # the planted shadow and upper clothing remain stable.
    line = list(grid[21])
    solid = [x for x, ch in enumerate(line) if ch != '.']
    if solid:
        edge = max(solid) if sign == 1 else min(solid)
        line[edge] = '.'
        grid[21] = ''.join(line)
    return grid


def palette(role, destination_index):
    wrap_keys = ('teal', 'linen', 'sand', 'clay', 'slate', 'plum', 'sage',
                 'ochre', 'indigo', 'grey', 'moss', 'sand', 'clay', 'slate')
    cloth_keys = ('chestnut', 'moss', 'indigo', 'slate', 'plum', 'clay',
                  'teal', 'sage', 'chestnut', 'indigo', 'moss', 'sand', 'teal', 'plum')
    h, H = CLOTH['hair' if role['covering'] == 'bare_waves' else wrap_keys[destination_index]]
    g, G = CLOTH[cloth_keys[destination_index]]
    c, b = SKIN[role['skin']]
    p, _ = CLOTH['ochre' if destination_index % 2 == 0 else 'linen']
    return {'a': INK, 'h': (*h, 255), 'H': (*H, 255), 'g': (*g, 255),
            'G': (*G, 255), 'c': (*c, 255), 'b': (*b, 255), 'p': (*p, 255),
            'w': (243, 237, 224, 255), 'W': (200, 189, 166, 255),
            'n': (43, 29, 22, 255), 'f': (74, 41, 32, 255), 'd': (0, 0, 0, 70)}


def paint(grid, colors):
    assert len(grid) == 24 and all(len(row) == 16 for row in grid)
    im = Image.new('RGBA', (16, 24))
    for y, row in enumerate(grid):
        for x, c in enumerate(row):
            if c != '.':
                im.putpixel((x, y), colors[c])
    assert im.getbbox() and im.getpixel((0, 23))[3] == 0
    return im


def hands(grid):
    pixels = [(x, y) for y in range(13, 21) for x in range(16) if grid[y][x] in 'cb']
    result = {}
    for key, test in (('left', lambda x: x < 8), ('right', lambda x: x >= 8)):
        group = [[x, y] for x, y in pixels if test(x)]
        if group:
            result[key] = {'pixels': group, 'contact': group[0]}
    assert result, 'Every ordinary frame retains a visible hand/cuff'
    return result


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def save_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')


def disk_guard():
    capacity = os.statvfs(ROOT)
    available = capacity.f_bavail * capacity.f_frsize
    if available < RESERVE + ART_BUDGET:
        raise RuntimeError('Keep the 1.5GiB shared build reserve; bounded cast art needs 4MiB')
    return available


def render_samples(authored, atlas, baseline):
    """One 4x nearest-neighbour cast sheet and one bounded old/new comparison."""
    # 84 front/right/back triplets, arranged by the fourteen actual destinations.
    native = Image.new('RGBA', (6 * 66, 14 * 40), (225, 163, 99, 255))
    draw = ImageDraw.Draw(native)
    things = []
    for i, role in enumerate(authored):
        x, y = (i % 6) * 66, (i // 6) * 40
        for column, facing in enumerate((0, 8, 12)):
            crop = atlas.crop((facing * 16, i * 24, (facing + 1) * 16, (i + 1) * 24))
            native.alpha_composite(crop, (x + column * 18 + 5, y + 2))
        draw.text((x + 3, y + 28), role['name'][:10], fill=INK)
        things.append({'name': role['role'], 'kind': 'original-faceless-person-sample',
                       'x': (x + 5) / 16, 'y': (y + 2) / 16, 'w': 3.25, 'h': 1.5,
                       'note': role['covering'] + ' / ' + role['garment']})
    native.resize((native.width * 4, native.height * 4), Image.Resampling.NEAREST).save(OUT / 'contact-sheet.png')
    selected = [0, 2, 8, 15, 27, 38, 49, 56, 68, 74, 79, 83]
    native = Image.new('RGBA', (12 * 34, 116), (225, 163, 99, 255))
    draw = ImageDraw.Draw(native)
    draw.text((4, 2), 'Existing reused study looks', fill=INK)
    draw.text((4, 60), 'New authored source candidates', fill=INK)
    for col, i in enumerate(selected):
        role = authored[i]
        oldrow = role['oldStudyRow']
        old = baseline.crop((0, oldrow * 24, 16, (oldrow + 1) * 24))
        new = atlas.crop((0, i * 24, 16, (i + 1) * 24))
        native.alpha_composite(old, (col * 34 + 9, 20))
        native.alpha_composite(new, (col * 34 + 9, 78))
    native.resize((native.width * 4, native.height * 4), Image.Resampling.NEAREST).save(OUT / 'old-vs-new.png')
    save_json(OUT / 'things.json', {'screens': {
        'contact-sheet.png': {'label': '84 original post-story cast candidates, owner review pending',
            'squarePx': 16, 'zoom': 4, 'camera': [0, 0], 'things': things},
        'old-vs-new.png': {'label': 'Existing reused study looks and new authored candidates',
            'squarePx': 16, 'zoom': 4, 'camera': [0, 0], 'things': [
                {'name': authored[i]['role'], 'kind': 'old/new-person-comparison',
                 'x': (col * 34 + 9) / 16, 'y': 78 / 16, 'w': 1, 'h': 1.5,
                 'note': 'new candidate; old study counterpart is directly above'}
                for col, i in enumerate(selected)]}}})


def carry_contract(role, frame_grids):
    """Actual supplied world props, attached to actual skin pixels in all frames."""
    if role['role'] != 'merchantsIslandnada':
        return None
    rows_out = []
    for dir_index, direction in enumerate(DIRECTIONS):
        for goods in ('dates', 'cloth'):
            asset = 'merchantsIsland-held-' + goods + '-' + direction
            path = ROOT / '.local/merchantsIsland/art' / (asset + '.png')
            assert path.exists(), 'Actual supplied world prop required, never an inventory icon'
            prop = Image.open(path).convert('RGBA')
            assert prop.size == (14, 9) and prop.getbbox()
            for frame in range(4):
                grid = frame_grids[dir_index * 4 + frame]
                hand_map = hands(grid)
                if direction in ('down', 'up'):
                    # Cargo edge under both visible hands. At up it draws behind
                    # the body, with exposed corners held by the outer cuffs.
                    contact = hand_map['left']['pixels'][-1]
                    prop_contact = [1, prop.getbbox()[1]]
                    contacts = [{'hand': contact, 'prop': prop_contact},
                                {'hand': hand_map['right']['pixels'][-1], 'prop': [12, prop.getbbox()[1]]}]
                else:
                    side = 'right' if direction == 'right' else 'left'
                    contact = hand_map[side]['pixels'][-1]
                    prop_contact = [7 if direction == 'right' else 6, prop.getbbox()[1]]
                    contacts = [{'hand': contact, 'prop': prop_contact}]
                grip = {'x': contact[0] - prop_contact[0],
                        'y': contact[1] - prop_contact[1],
                        'layer': 'back' if direction == 'up' else 'front'}
                for pair in contacts:
                    x, y = pair['prop']
                    assert prop.getpixel((x, y))[3] > 0
                    assert grid[pair['hand'][1]][pair['hand'][0]] in 'cb'
                    assert [grip['x'] + x, grip['y'] + y] == pair['hand']
                assert grip['y'] + prop.getbbox()[1] >= 13, 'Cargo stays below the head'
                rows_out.append({'asset': asset, 'direction': direction, 'frame': frame,
                                 'grip': grip, 'contacts': contacts,
                                 'visibleHandsAboveRim': [hand['pixels'][0] for hand in hand_map.values()],
                                 'candidate': str(path.relative_to(ROOT)), 'sha256': sha(path),
                                 'nativeSize': [14, 9], 'worldArtReusedExactly': True})
    assert len(rows_out) == 32
    return {'role': role['role'], 'actualWorkOrCommutePlayed': False,
            'suppliedWorldProps': 8, 'perFrameAttachments': rows_out}


def cargo_samples(authored, atlas, attachments):
    role = next(r for r in authored if r['role'] == 'merchantsIslandnada')
    native = Image.new('RGBA', (216, 16 + 8 * 34), (225, 163, 99, 255))
    draw = ImageDraw.Draw(native)
    for frame in range(4):
        draw.text((frame * 40 + 64, 2), str(frame), fill=INK)
    things = []
    for row in attachments[0]['perFrameAttachments']:
        direction, frame = row['direction'], row['frame']
        goods = row['asset'].split('-held-')[1].split('-')[0]
        line_index = DIRECTIONS.index(direction) * 2 + int(goods == 'cloth')
        x, y = frame * 40 + 64, 16 + line_index * 34 + 2
        character = atlas.crop(((DIRECTIONS.index(direction) * 4 + frame) * 16,
            role['sourceRow'] * 24, (DIRECTIONS.index(direction) * 4 + frame + 1) * 16,
            (role['sourceRow'] + 1) * 24))
        prop = Image.open(ROOT / row['candidate']).convert('RGBA')
        ox, oy = row['grip']['x'], row['grip']['y']
        if row['grip']['layer'] == 'back':
            native.alpha_composite(prop, (x + ox, y + oy))
            native.alpha_composite(character, (x, y))
        else:
            native.alpha_composite(character, (x, y))
            native.alpha_composite(prop, (x + ox, y + oy))
        # Inspect the actual composite relationship: the upper skin pixel stays
        # visible above the opaque cargo rim, with the lower grip touching it.
        for hx, hy in row['visibleHandsAboveRim']:
            assert native.getpixel((x + hx, y + hy)) == character.getpixel((hx, hy))
            assert character.getpixel((hx, hy))[3] == 255
        if frame == 0:
            draw.text((2, 16 + line_index * 34 + 3), goods, fill=INK)
            draw.text((2, 16 + line_index * 34 + 14), direction, fill=INK)
        things.append({'name': 'Hiba ' + goods + ' ' + direction + ' frame ' + str(frame),
                       'kind': 'native-world-cargo-attachment', 'x': x / 16, 'y': y / 16,
                       'w': 1.75, 'h': 1.5, 'note': 'source sample; no played work routine'})
    native.resize((native.width * 4, native.height * 4), Image.Resampling.NEAREST).save(OUT / 'cargo-frames.png')
    data = json.loads((OUT / 'things.json').read_text())
    data['screens']['cargo-frames.png'] = {'label': 'Hiba, supplied cargo in four directions and four frames',
        'squarePx': 16, 'zoom': 4, 'camera': [0, 0], 'things': things}
    save_json(OUT / 'things.json', data)


def write_grip_adapter(attachments):
    table = {row['asset'].removeprefix('merchantsIsland-held-') + '/' + str(row['frame']): row['grip']
             for role in attachments for row in role['perFrameAttachments']}
    assert len(table) == 32
    path = OUT / 'postStoryDistinctCastGrips.js'
    source = '''// Original source candidate: actual supplied cargo and visible Hiba cuffs.
// No work routine, runtime consumption, player or owner acceptance is implied.
const grips = Object.freeze(%s);
export function postStoryDistinctCastGrip(role, goods, dir, frame) {
  if (role !== 'merchantsIslandnada' || !['dates', 'cloth'].includes(goods) ||
      !['down', 'left', 'right', 'up'].includes(dir) ||
      !Number.isInteger(frame) || frame < 0 || frame > 3) {
    throw new RangeError('Unsupported distinct-cast world cargo attachment');
  }
  const grip = grips[goods + '-' + dir + '/' + frame];
  return {x: grip.x, y: grip.y, layer: grip.layer};
}
''' % json.dumps(table, separators=(',', ':'))
    path.write_text(source)
    return {'file': 'src/data/oasis/postStoryDistinctCastGrips.js',
            'candidate': str(path.relative_to(ROOT)), 'sha256': sha(path),
            'exportName': 'postStoryDistinctCastGrip'}


def build(samples=True):
    available = disk_guard()
    inventory = json.loads(INVENTORY.read_text())
    placements = json.loads(PLACEMENTS.read_text())
    source_roles = authored_roles()
    allowed = {}
    destination_index = {}
    destinations = [d for d in inventory['destinations'] if d['castPlaceholder']]
    fixture_pins = []
    for di, d in enumerate(destinations):
        fixture = ROOT / d['sourceFixture']
        data = json.loads(fixture.read_text())
        fixture_pins.append({'file': d['sourceFixture'], 'sha256': sha(fixture)})
        for role, oldrow in data['originalRows'].items():
            allowed[role] = {'destination': d['id'], 'destinationKey': d['key'], 'oldStudyRow': oldrow}
            destination_index[role] = di
    assert len(allowed) == 84 and set(allowed) == {r['role'] for r in source_roles}
    ordered = [id for id in placements['peopleRows'][286:] if id in allowed]
    assert ordered == [r['role'] for r in source_roles]
    prior_pins = dict(inventory['ownerMixedFilePins'])
    for file, digest in prior_pins.items():
        assert sha(ROOT / file) == digest, 'Owner mixed file changed: ' + file
    oldpath = ROOT / 'public/assets/opening/people.png'
    baseline = Image.open(oldpath).convert('RGBA')
    assert baseline.size == (256, 217 * 24)
    prior_media = json.loads((ROOT / '.local/palaceEndingRegistration/media-v1/media-candidates.json').read_text())
    prior_row = next(r for r in prior_media['rows'] if r['destination'].endswith('people-cohort-286.png'))
    assert sha(ROOT / prior_row['candidate']) == prior_row['sha256']
    preserved_rows = [{'kind': 'base286', 'file': prior_row['candidate'], 'sha256': prior_row['sha256']}]
    for d in inventory['destinations']:
        if d['castPlaceholder']:
            continue
        path = ROOT / d['artRoot'] / 'people.png'
        preserved_rows.append({'kind': d['key'], 'file': str(path.relative_to(ROOT)), 'sha256': sha(path)})
    # Atlas only contains the 84 new rows, never a copied full product atlas.
    OUT.mkdir(parents=True, exist_ok=True)
    atlas = Image.new('RGBA', (256, 84 * 24))
    semantic_keys, geometry_keys, art_keys = set(), set(), set()
    authored, attachments = [], []
    counts = {'dimensions': 0, 'blankFaceRegions': 0, 'visibleHands': 0,
              'walkingDirections': 0, 'uniqueUncoloredGeometry': 0}
    for i, role in enumerate(source_roles):
        row = dict(role, **allowed[role['role']], sourceRow=i, targetRow=placements['peopleRows'].index(role['role']))
        appearances = [dict(p, mapId=m['id'], sceneName=m.get('name', m['id']))
                       for m in placements['maps'].values() for p in m['people'] if p['id'] == role['role']]
        assert len(appearances) == 1, role['role']
        row['name'] = appearances[0]['name']
        row['scene'] = appearances[0]['mapId']
        row['sourceOccupationBasis'] = appearances[0]['sceneName']
        row['biographySupplied'] = False
        row['costumeIsAuthoredFiction'] = True
        row['periodCostumeClaim'] = False
        row['sourceFiles'] = ['src/data/oasis/' + row['destinationKey'] + suffix
                              for suffix in ('Places.js', 'Lines.js', '.js')]
        frames = []
        grids = []
        rolehands = []
        colors = palette(role, destination_index[role['role']])
        for direction in DIRECTIONS:
            direction_frames = []
            for f in range(4):
                grid = walk_grid(role, direction, f)
                assert all(set(line) <= SYMBOLS for line in grid)
                frame = paint(grid, colors)
                counts['dimensions'] += 1
                hand_map = hands(grid)
                if direction in ('down', 'up'):
                    assert set(hand_map) == {'left', 'right'}, 'Both front/back cuffs remain visible'
                counts['visibleHands'] += 1
                # A face has a solid uninterrupted skin window; no ink or trim
                # occurs inside it. The up view has no visible face window.
                face_grid = head_grid(role['covering'], 'right' if direction in ('left', 'right') else direction)
                for face_line in face_grid:
                    skinx = [x for x, c in enumerate(face_line) if c == 'c']
                    assert not skinx or skinx == list(range(min(skinx), max(skinx) + 1))
                    assert not skinx or all(face_line[x] == 'c' for x in skinx)
                if direction == 'up':
                    assert all('c' not in line and 'b' not in line for line in face_grid)
                counts['blankFaceRegions'] += 1
                column = DIRECTIONS.index(direction) * 4 + f
                atlas.alpha_composite(frame, (column * 16, i * 24))
                frames.append(frame)
                grids.append(grid)
                direction_frames.append(frame)
                rolehands.append({'direction': direction, 'frame': f, 'hands': hand_map})
            assert direction_frames[0].tobytes() != direction_frames[1].tobytes()
            assert direction_frames[1].tobytes() != direction_frames[3].tobytes()
            counts['walkingDirections'] += 1
        semantic = '\n'.join('\n'.join(grids[n]) for n in (0, 8, 12))
        # Uncoloured solid outlines exclude the common semitransparent shadow.
        geometry = bytes(c != '.' and c != 'd' for n in (0, 8, 12) for line in grids[n] for c in line)
        actual = b''.join(frames[n].tobytes() for n in (0, 8, 12))
        assert semantic not in semantic_keys, ('same pixel geometry', role['role'])
        assert geometry not in geometry_keys, ('same uncoloured silhouette', role['role'])
        assert actual not in art_keys, ('same rendered character', role['role'])
        semantic_keys.add(semantic); geometry_keys.add(geometry); art_keys.add(actual)
        counts['uniqueUncoloredGeometry'] += 1
        row.update({'grids': {d: grids[DIRECTIONS.index(d) * 4] for d in DIRECTIONS},
                    'palette': {key: list(color) for key, color in colors.items()},
                    'frames': rolehands, 'uncoloredGeometrySHA256': hashlib.sha256(geometry).hexdigest(),
                    'semanticGridSHA256': hashlib.sha256(semantic.encode()).hexdigest(),
                    'renderedGeometrySHA256': hashlib.sha256(actual).hexdigest(),
                    'wholePersonCopied': False, 'paletteOnlyVariant': False,
                    'ownerAcceptance': False, 'qualifiedAcceptance': False})
        held = carry_contract(role, grids)
        if held:
            attachments.append(held)
        authored.append(row)
    path = OUT / 'people-distinct-84.png'
    disk_guard(); atlas.save(path)
    assert Image.open(path).size == (256, 84 * 24)
    source_adapter = write_grip_adapter(attachments)
    manifest = {'schemaVersion': 1, 'sourceOnly': True,
                'author': 'Original hand-authored local style G pixel grids',
                'qualifiedAcceptance': False, 'ownerAcceptance': False,
                'sourceAdapter': source_adapter,
                'rows': [{'role': r['role'], 'candidate': str(path.relative_to(ROOT)),
                          'sha256': sha(path), 'sourceRow': r['sourceRow'], 'frameWidth': 16,
                          'frameHeight': 24, 'columns': 16, 'placeholder': False}
                         for r in authored]}
    save_json(OUT / 'cast-overlay.json', manifest)
    save_json(OUT / 'source-cast.json', {'schemaVersion': 1, 'sourceOnly': True,
              'nativePixels': [16, 24], 'directionOrder': list(DIRECTIONS),
              'framesPerDirection': 4, 'standFrames': [0, 2], 'stepFrames': [1, 3],
              'authoredCoveringGrids': len(HEADS), 'authoredGarmentGridPairs': len(BODIES),
              'roles': authored, 'carry': attachments})
    save_json(OUT / 'carry-anchors.json', {'schemaVersion': 1, 'sourceOnly': True,
              'worldPropsReusedExactly': 8, 'roles': attachments,
              'actualRuntimeConsumption': False, 'actualWorkOrCommutePlayed': False})
    if samples:
        render_samples(authored, atlas, baseline)
        cargo_samples(authored, atlas, attachments)
    for file, digest in prior_pins.items():
        assert sha(ROOT / file) == digest, 'Owner mixed file was modified'
    for pin in preserved_rows:
        assert sha(ROOT / pin['file']) == pin['sha256'], 'Preserved cohort changed'
    for pin in fixture_pins:
        assert sha(ROOT / pin['file']) == pin['sha256'], 'Role fixture changed during art build'
    written = [p for p in OUT.rglob('*') if p.is_file()
               and p.name not in ('receipt.json', 'tool-receipt.json', 'check-receipt.json', 'private-inventory.json')]
    actual_bytes = sum(p.stat().st_size for p in written)
    assert actual_bytes <= ART_BUDGET, 'Bounded source and art budget exceeded'
    receipt = {'schemaVersion': 1, 'sourceOnly': True, 'rolesAuthored': 84,
        'nativeFramesAuthored': 84 * 16, 'destinations': 14,
        'actualBitmapProduced': True, 'actualFullMediaBuild': False,
        'geometryDistinctWithoutPalette': 84, 'wholePeopleCopied': 0,
        'recoloredPeopleCountedAsDesigns': 0, 'reusedApprovedPaletteAndProportions': True,
        'reusedSuppliedWorldPropBitmaps': 8, 'worldPropFrameAnchors': 32,
        'priorBase286AndSeaGarden12Unchanged': True, 'priorPins': preserved_rows,
        'ownerMixedPinsUnchanged': prior_pins, 'sourceFixturePins': fixture_pins,
        'placementGraph': {'file': str(PLACEMENTS.relative_to(ROOT)), 'sha256': sha(PLACEMENTS)},
        'artSource': {'file': str(SOURCE.relative_to(ROOT)), 'sha256': sha(SOURCE)},
        'boundedChecks': counts, 'ownerJarCircleStillOpen': True,
        'referenceTasteRecordPresent': False, 'samplesMade': bool(samples),
        'availableBytesAtStart': available, 'reservedBytes': RESERVE,
        'actualSourceArtBytes': actual_bytes, 'boundedSourceArtBytes': ART_BUDGET,
        'files': [{'file': str(p.relative_to(ROOT)), 'sha256': sha(p), 'bytes': p.stat().st_size}
                  for p in sorted(written)],
        'actualGameIntegration': False, 'actualRuntimeCarryConsumption': False,
        'actualProductBuild': False, 'actualBrowser': False, 'actualPlayed': False,
        'nativeHumanAcceptance': False, 'qualifiedAcceptance': False,
        'rightsAcceptance': False, 'ownerAcceptance': False,
        'fullReleaseAcceptance': False,
        'limitations': ['The current source graph retains its honest study placeholders until the declared materializer consumes cast-overlay.json.',
                        'Carrying requires the separate per-frame anchor adapter to be consumed by the declared source compiler.',
                        'Walk frames are authored assets, not evidence of work routines or a played journey.',
                        'Costumes are original teaching fiction; no supplied full biographies or researched period reconstruction.']}
    save_json(OUT / 'receipt.json', receipt)
    print(json.dumps({'roles': 84, 'frames': 1344, 'uniqueUncoloredGeometry': 84,
                      'actualBitmap': str(path.relative_to(ROOT)), 'sourceArtBytes': actual_bytes,
                      'priorRowsUnchanged': 298, 'ownerAcceptance': False, 'actualPlayed': False}))
    return receipt


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--no-samples', action='store_true')
    args = parser.parse_args()
    build(samples=not args.no_samples)
