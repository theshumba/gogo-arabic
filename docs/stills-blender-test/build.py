"""Blender test: one village screen modelled in 3D, rendered at the game's 16 px per square.

Run: blender -b --python docs/stills-blender-test/build.py
Writes raw renders and projected positions to /tmp/gogo-blender/, then compose.py finishes the still.
1 Blender unit = 1 square. X runs right, Y runs up the screen (north), Z is height.
"""
import bpy, math, json, os, random
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

OUT = '/tmp/gogo-blender'
os.makedirs(OUT, exist_ok=True)
HERE = Path(__file__).resolve().parent
W, H = 320, 240
TILT = math.radians(35)
FRAMES = 16
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
things = []


def rgb(r, g, b):
    def linear(v):
        v /= 255
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return (linear(r), linear(g), linear(b), 1)


MATS = {}


def mat(name, colour):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = rgb(*colour)
    p.inputs['Roughness'].default_value = 1.0
    p.inputs['Specular IOR Level'].default_value = 0.0
    MATS[name] = m
    return m


GROUP = [0]


def new_group():
    GROUP[0] += 1
    return GROUP[0]


def add(obj, material, group):
    obj.data.materials.clear()
    obj.data.materials.append(material)
    obj.pass_index = group
    return obj


def box(x0, y0, z0, x1, y1, z1, material, group):
    bpy.ops.mesh.primitive_cube_add(size=1, location=((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))
    o = bpy.context.object
    o.scale = (x1 - x0, y1 - y0, z1 - z0)
    return add(o, material, group)


def cyl(x, y, z0, z1, r, material, group, verts=16):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=z1 - z0, location=(x, y, (z0 + z1) / 2))
    return add(bpy.context.object, material, group)


def thing(name, kind, x, y, w, h, note=''):
    things.append(dict(name=name, kind=kind, x=x, y=y, w=w, h=h, note=note, groups=[GROUP[0]]))


SAND, SAND_D = (226, 164, 104), (206, 142, 86)
PAVE = (214, 176, 128)
MUD, MUD_D, MUD_TOP = (200, 128, 96), (170, 104, 78), (222, 158, 124)
STONE, STONE_D = (224, 190, 140), (190, 156, 110)
WOOD, WOOD_D = (128, 80, 50), (96, 58, 38)
DOOR, WIN = (102, 62, 40), (66, 44, 36)
TILE = (58, 132, 170)
LEAF, LEAF_D = (54, 150, 72), (36, 110, 56)
TRUNK, TRUNK_D = (138, 90, 56), (112, 70, 44)
ROCK = (150, 120, 100)

# Ground: sand, a paved square, a path north, a few soft drifts.
ground = new_group()
bpy.ops.mesh.primitive_plane_add(size=1, location=(10, 8, 0))
g = bpy.context.object
g.scale = (26, 22, 1)
add(g, mat('sand', SAND), 0)
box(3, 3.6, 0, 12.5, 8.2, 0.02, mat('pave', PAVE), 0)
box(9, 8.2, 0, 11, 16, 0.015, mat('path', (232, 180, 124)), 0)
for x, y, s in [(1.5, 2, 1.6), (16, 7.5, 1.2), (5, 1, 1.0), (19, 3, 1.3)]:
    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=s, depth=0.01, location=(x, y, 0.005))
    o = bpy.context.object
    o.scale.y = 0.55
    add(o, mat('drift', (236, 184, 128)), 0)


def house(x0, y0, x1, y1, h, trim=None, dome=None, door=None, windows=()):
    gid = new_group()
    box(x0, y0, 0, x1, y1, h, mat('mud', MUD), gid)
    box(x0 + 0.15, y0 + 0.15, h, x1 - 0.15, y1 - 0.15, h + 0.02, mat('mudtop', MUD_TOP), gid)
    # Parapet with crenellations.
    t = 0.18
    for (a, b, c, d) in [(x0, y0, x1, y0 + t), (x0, y1 - t, x1, y1), (x0, y0 + t, x0 + t, y1 - t), (x1 - t, y0 + t, x1, y1 - t)]:
        box(a, b, h, c, d, h + 0.25, mat('mud', MUD), gid)
    n = int((x1 - x0) / 0.5)
    for i in range(n):
        if i % 2 == 0:
            cx = x0 + (i + 0.5) * (x1 - x0) / n
            box(cx - 0.12, y0, h + 0.25, cx + 0.12, y0 + t, h + 0.42, mat('mud', MUD), gid)
    if trim:
        box(x0 - 0.02, y0 - 0.02, h - 0.12, x1 + 0.02, y0 + 0.02, h - 0.02, mat('trim', trim), gid)
    if door:
        dx = door
        box(dx - 0.35, y0 - 0.04, 0, dx + 0.35, y0 + 0.02, 1.0, mat('door', DOOR), gid)
        bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.35, depth=0.06, location=(dx, y0 - 0.01, 1.0),
                                            rotation=(math.radians(90), 0, 0))
        add(bpy.context.object, mat('door', DOOR), gid)
    for wx, wz in windows:
        box(wx - 0.22, y0 - 0.04, wz, wx + 0.22, y0 + 0.02, wz + 0.45, mat('win', WIN), gid)
        box(wx - 0.3, y0 - 0.09, wz - 0.08, wx + 0.3, y0, wz, mat('sill', MUD_TOP), gid)
        box(wx - 0.025, y0 - 0.07, wz, wx + 0.025, y0 - 0.05, wz + 0.45, mat('wood', WOOD), gid)
    if door:
        box(door - 0.48, y0 - 0.4, 0, door + 0.48, y0, 0.1, mat('step', STONE_D), gid)
        for dx in [-0.18, 0, 0.18]:
            box(door + dx, y0 - 0.08, 0.12, door + dx + 0.025, y0 - 0.05, 0.95, mat('wood_d', WOOD_D), gid)
    # A few visible mud-brick seams, not a uniform noisy texture.
    for i in range(13):
        bx = random.uniform(x0 + 0.15, x1 - 0.35)
        bz = random.choice([0.4, 0.8, 1.6, 1.85])
        if door and abs(bx - door) < 0.6:
            continue
        box(bx, y0 - 0.025, bz, bx + 0.18, y0, bz + 0.055, mat('brick', MUD_D), gid)
    if dome:
        dx, dy, r = dome
        cyl(dx, dy, h, h + 0.35, r, mat('mud', MUD), gid, 24)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=r, location=(dx, dy, h + 0.35))
        add(bpy.context.object, mat('dome', (236, 222, 196)), gid)
        cyl(dx, dy, h + 0.35 + r, h + 0.65 + r, 0.05, mat('gold', (212, 168, 67)), gid)
    return gid


house(2, 9, 7, 12, 2.2, trim=TILE, dome=(5.6, 10.6, 0.8), door=3.4, windows=[(5.2, 1.0)])
thing('House with the blue trim and dome', 'building', 2, 9, 5, 3)
house(13, 10.2, 17.5, 13.5, 3.8, door=14.3, windows=[(15.4, 1.1), (16.5, 1.1), (15.4, 2.5), (16.5, 2.5)])
thing('Tall house', 'building', 13, 10.2, 4.5, 3.3)

# Market stall with a striped awning.
sid = new_group()
for px, py in [(7.6, 7.6), (9.9, 7.6), (7.6, 8.5), (9.9, 8.5)]:
    cyl(px, py, 0, 1.25, 0.05, mat('wood', WOOD), sid, 8)
box(7.6, 7.6, 0, 9.9, 8.5, 0.6, mat('wood_d', WOOD_D), sid)
box(7.7, 7.7, 0.6, 9.8, 8.4, 0.66, mat('cloth', (236, 222, 196)), sid)
for i in range(6):
    col = (238, 146, 48) if i % 2 == 0 else (246, 236, 214)
    x = 7.5 + i * 2.5 / 6
    bpy.ops.mesh.primitive_plane_add(size=1, location=(x + 2.5 / 12, 8.0, 1.4))
    o = bpy.context.object
    o.scale = (2.5 / 6, 1.35, 1)
    o.rotation_euler = (math.radians(-22), 0, 0)
    add(o, mat('stripe%d' % (i % 2), col), sid)
for i, c in enumerate([(232, 196, 120), (196, 106, 74), (120, 150, 70)]):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=6, radius=0.18, location=(7.95 + i * 0.7, 7.95, 0.8))
    add(bpy.context.object, mat('goods%d' % i, c), sid)
thing('Bread stall', 'prop', 7.6, 7.6, 2.3, 0.9)

# Well: stone ring, water inside, two posts and a small roof.
wid = new_group()
cyl(11.2, 7.6, 0, 0.55, 0.5, mat('stone', STONE), wid, 20)
cyl(11.2, 7.6, 0.4, 0.56, 0.38, mat('wellwater', (40, 90, 110)), wid, 20)
for dx in (-0.5, 0.5):
    box(11.2 + dx - 0.05, 7.55, 0, 11.2 + dx + 0.05, 7.65, 1.3, mat('wood', WOOD), wid)
for side in (-1, 1):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(11.2 + side * 0.3, 7.6, 1.45))
    o = bpy.context.object
    o.scale = (0.7, 0.8, 1)
    o.rotation_euler = (0, math.radians(35 * side), 0)
    add(o, mat('roof', (150, 70, 50)), wid)
thing('Well', 'prop', 10.7, 7.1, 1, 1)

# The pool: stone rim and moving water.
pid = new_group()
PX0, PY0, PX1, PY1 = 12.5, 0.6, 18.5, 4.0
for (a, b, c, d) in [(PX0, PY0, PX1, PY0 + 0.4), (PX0, PY1 - 0.4, PX1, PY1), (PX0, PY0 + 0.4, PX0 + 0.4, PY1 - 0.4), (PX1 - 0.4, PY0 + 0.4, PX1, PY1 - 0.4)]:
    box(a, b, 0, c, d, 0.32, mat('rim', STONE_D), pid)
water_gid = new_group()
bpy.ops.mesh.primitive_plane_add(size=1, location=((PX0 + PX1) / 2, (PY0 + PY1) / 2, 0.14))
water = bpy.context.object
water.scale = (PX1 - PX0 - 0.8, PY1 - PY0 - 0.8, 1)
wm = bpy.data.materials.new('water')
wm.use_nodes = True
nt = wm.node_tree
bsdf = nt.nodes['Principled BSDF']
bsdf.inputs['Roughness'].default_value = 1.0
bsdf.inputs['Specular IOR Level'].default_value = 0.0
tc = nt.nodes.new('ShaderNodeTexCoord')
wave = nt.nodes.new('ShaderNodeTexWave')
wave.inputs['Scale'].default_value = 1.6
wave.inputs['Distortion'].default_value = 3.0
wave.inputs['Detail'].default_value = 1.0
ramp = nt.nodes.new('ShaderNodeValToRGB')
ramp.color_ramp.interpolation = 'CONSTANT'
ramp.color_ramp.elements[0].color = rgb(20, 190, 214)
ramp.color_ramp.elements[1].position = 0.82
ramp.color_ramp.elements[1].color = rgb(150, 236, 244)
nt.links.new(tc.outputs['Object'], wave.inputs['Vector'])
nt.links.new(wave.outputs['Fac'], ramp.inputs['Fac'])
nt.links.new(ramp.outputs['Color'], bsdf.inputs['Base Color'])
nt.links.new(ramp.outputs['Color'], bsdf.inputs['Emission Color'])
bsdf.inputs['Emission Strength'].default_value = 0.35
add(water, wm, water_gid)
thing('Pool', 'water', PX0, PY0, PX1 - PX0, PY1 - PY0, 'water moves')
things[-1]['groups'] = [pid, water_gid]

# Palms: ringed trunk, drooping fronds on a canopy that sways.
canopies = []


def palm(x, y, h=2.6, lean=0.25):
    gid = new_group()
    segs = 7
    for i in range(segs):
        z0, z1 = h * i / segs, h * (i + 1) / segs
        t = i / segs
        cyl(x + lean * t * t, y, z0, z1 + 0.01, 0.16 - 0.03 * t,
            mat('trunk' if i % 2 else 'trunk_d', TRUNK if i % 2 else TRUNK_D), gid, 10)
    top = Vector((x + lean, y, h))
    bpy.ops.object.empty_add(location=top)
    canopy = bpy.context.object
    for k in range(8):
        ang = k * math.tau / 8 + random.uniform(-0.15, 0.15)
        for j, (length, droop, w) in enumerate([(0.75, 10, 0.34), (0.7, 38, 0.3)]):
            bpy.ops.mesh.primitive_cube_add(size=1)
            f = bpy.context.object
            f.scale = (length, w, 0.05)
            off = 0.35 + j * 0.62
            f.location = (math.cos(ang) * off, math.sin(ang) * off, -0.05 - j * 0.28)
            f.rotation_euler = (0, math.radians(droop), ang)
            add(f, mat('leaf' if (k + j) % 2 else 'leaf_d', LEAF if (k + j) % 2 else LEAF_D), gid)
            f.parent = canopy
    bpy.ops.mesh.primitive_uv_sphere_add(segments=8, ring_count=5, radius=0.2, location=(0, 0, 0))
    c = bpy.context.object
    add(c, mat('leaf_d', LEAF_D), gid)
    c.parent = canopy
    canopy.location = top
    canopies.append((canopy, random.uniform(0, math.tau)))
    thing('Palm', 'tree', x - 1, y - 1, 2, 2)


for x, y, h in [(1.0, 5.2, 2.6), (19.2, 8.0, 3.0), (9.6, 2.2, 2.4), (0.8, 13.0, 3.2), (11.8, 14.6, 3.0), (19.0, 13.6, 2.8)]:
    palm(x, y, h, lean=random.choice([-0.3, 0.25, 0.3]))

for x, y, r in [(2.4, 1.2, 0.35), (3.1, 0.8, 0.25), (1.2, 2.6, 0.3), (6.3, 1.4, 0.28), (11.4, 3.6, 0.22)]:
    rid = new_group()
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=r, location=(x, y, r * 0.5))
    o = bpy.context.object
    o.scale.z = 0.7
    add(o, mat('rock', ROCK), rid)
    thing('Rock', 'rock', x - 0.5, y - 0.5, 1, 1)

# Small reusable pieces, grouped where somebody would use them.
for x, y in [(7.0, 7.5), (6.7, 8.0), (17.9, 9.6)]:
    gid = new_group()
    cyl(x, y, 0, 0.5, 0.23, mat('pot', (164, 83, 53)), gid, 12)
    cyl(x, y, 0.5, 0.56, 0.19, mat('potlip', (201, 116, 73)), gid, 12)
    cyl(x, y, 0.555, 0.56, 0.13, mat('potinside', (73, 45, 34)), gid, 12)
    thing('Clay jar', 'prop', x - 0.25, y - 0.25, 0.5, 0.5)
for x, y in [(12.5, 10.1), (12.4, 10.9)]:
    gid = new_group()
    box(x, y, 0, x + 0.6, y + 0.6, 0.55, mat('wood', WOOD), gid)
    for z in [0.1, 0.42]:
        box(x - 0.02, y - 0.025, z, x + 0.62, y, z + 0.06, mat('wood_d', WOOD_D), gid)
    thing('Delivery crate', 'prop', x, y, 0.6, 0.6)
gid = new_group()
for x in [2.3, 2.7]:
    box(x, 10.0, 2.2, x + 0.055, 11.2, 2.26, mat('wood_d', WOOD_D), gid)
for y in [10.0, 10.25, 10.5, 10.75, 11.0]:
    box(2.3, y, 2.26, 2.755, y + 0.055, 2.32, mat('wood', WOOD), gid)
thing('Roof ladder', 'prop', 2.3, 10.0, 0.5, 1.2)
for x in range(3, 13):
    for y in range(4, 8):
        if (x + y) % 3 == 0:
            box(x, y, 0.021, x + 0.8, y + 0.03, 0.023, mat('pavingjoint', (194, 152, 104)), 0)

# Light: low warm sun from the south-west, soft sky fill.
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(50), math.radians(-25), math.radians(-30)))
sun = bpy.context.object
sun.data.energy = 2.0
sun.data.color = (1.0, 0.95, 0.85)
sun.data.angle = math.radians(1)
world = bpy.data.worlds.new('sky')
sc.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.75, 0.72, 0.8, 1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.55

# Camera: fixed, tilted, orthographic, 20 squares across.
target = Vector((10, 8.0, 0))
d = 40
bpy.ops.object.camera_add(location=(target.x, target.y - d * math.sin(TILT), d * math.cos(TILT)), rotation=(TILT, 0, 0))
cam = bpy.context.object
cam.data.type = 'ORTHO'
cam.data.ortho_scale = 20
sc.camera = cam

sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.resolution_percentage = 100
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.samples = 48
sc.cycles.use_denoising = False
sc.cycles.pixel_filter_type = 'BOX'
sc.cycles.filter_width = 0.01
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'None'
sc.render.image_settings.file_format = 'PNG'
sc.render.film_transparent = False

# ID material: every group gets a flat colour so outlines can be drawn between things.
idm = bpy.data.materials.new('ids')
idm.use_nodes = True
n = idm.node_tree
for node in list(n.nodes):
    n.nodes.remove(node)
info = n.nodes.new('ShaderNodeObjectInfo')
em = n.nodes.new('ShaderNodeEmission')
out = n.nodes.new('ShaderNodeOutputMaterial')
comb = n.nodes.new('ShaderNodeCombineColor')
m1 = n.nodes.new('ShaderNodeMath'); m1.operation = 'MULTIPLY'; m1.inputs[1].default_value = 1 / 64
m2 = n.nodes.new('ShaderNodeMath'); m2.operation = 'FRACT'
m3 = n.nodes.new('ShaderNodeMath'); m3.operation = 'MULTIPLY'; m3.inputs[1].default_value = 7 / 64
m4 = n.nodes.new('ShaderNodeMath'); m4.operation = 'FRACT'
n.links.new(info.outputs['Object Index'], m1.inputs[0])
n.links.new(m1.outputs[0], m2.inputs[0])
n.links.new(info.outputs['Object Index'], m3.inputs[0])
n.links.new(m3.outputs[0], m4.inputs[0])
n.links.new(m2.outputs[0], comb.inputs[0])
n.links.new(m4.outputs[0], comb.inputs[1])
comb.inputs[2].default_value = 0.5
n.links.new(comb.outputs[0], em.inputs['Color'])
n.links.new(em.outputs[0], out.inputs['Surface'])

vl = sc.view_layers[0]


def render(path):
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)


vl.material_override = idm
sc.cycles.samples = 1
sc.cycles.use_denoising = False
render(f'{OUT}/ids.png')
vl.material_override = None
sc.cycles.samples = 48
sc.cycles.use_denoising = False

for f in range(FRAMES):
    sc.frame_set(f + 1)
    phase = f * math.tau / FRAMES
    wave.inputs['Phase Offset'].default_value = phase
    for canopy, ph in canopies:
        canopy.rotation_euler = (math.radians(3) * math.sin(phase + ph), math.radians(3) * math.cos(phase + ph), 0)
        canopy.keyframe_insert(data_path='rotation_euler', frame=f + 1)
    wave.inputs['Phase Offset'].keyframe_insert(data_path='default_value', frame=f + 1)
    render(f'{OUT}/frame{f}.png')
    vl.material_override = idm
    sc.cycles.samples = 1
    render(f'{OUT}/ids{f}.png')
    vl.material_override = None
    sc.cycles.samples = 48

# Where squares land on screen, so the 2D people can stand on the 3D ground.
bpy.context.view_layer.update()


def project(x, y, z=0):
    v = world_to_camera_view(sc, cam, Vector((x, y, z)))
    return [round(v.x * W, 2), round((1 - v.y) * H, 2)]


grid = {f'{x},{y}': project(x + 0.5, y + 0.5) for x in range(-1, 22) for y in range(-1, 17)}
for t in things:
    points = [project(*(o.matrix_world @ Vector(v))) for o in sc.objects
              if o.type == 'MESH' and o.pass_index in t['groups'] for v in o.bound_box]
    t['screen'] = [min(p[0] for p in points), min(p[1] for p in points),
                   max(p[0] for p in points), max(p[1] for p in points)]
json.dump(dict(grid=grid, things=things, frames=FRAMES, size=[W, H]), open(f'{OUT}/scene.json', 'w'))
sc.frame_start, sc.frame_end = 1, FRAMES
sc.render.fps = 25
sc.render.fps_base = 3
sc.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(HERE / 'village.blend'))

# A second view exposes the actual geometry behind the small game image.
cam.location = (27, -21, 28)
cam.rotation_euler = (Vector((10, 8, 0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.ortho_scale = 27
sc.render.resolution_x, sc.render.resolution_y = 960, 720
sc.cycles.samples = 64
sc.cycles.use_denoising = True
render(f'{OUT}/model.png')
print('done')
