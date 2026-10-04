"""Build the authored world, export material batches and matching collision data."""
import bpy,sys,math,json,random
from pathlib import Path
from mathutils import Vector
ROOT=Path(__file__).resolve().parent
source=ROOT.parents[1]/'docs/stills-3d-oasis-experiment/build.py'
code=source.read_text().split("print('Lighting and cameras',flush=True)")[0]
code=code.replace("def person(x,y,z=0,key='teal',pose='walk',angle=0,scale=1):","def person(x,y,z=0,key='teal',pose='walk',angle=0,scale=1):\n    return # Characters are animated in the browser.")
code=code.replace("print('Building market goods and working moments',flush=True)", """_ground_stall=stall
def stall(x,y,*args):
    before=set(bpy.data.objects)
    _ground_stall(x,y,*args)
    if y>5.7:
        for ob in set(bpy.data.objects)-before:ob.location.z+=1.4
print('Building market goods and working moments',flush=True)""")
code=code.replace("(3,-5.8,'teal','fruit')","(3,-5.8,'teal','dates')")
code=code.replace("        elif goods=='bread':", """        elif goods=='dates':
            for j in range(18):uv('Harvested dates',(xx+random.uniform(-.16,.16),y-.4+random.uniform(-.16,.16),1.16+random.uniform(0,.08)),(.042,.065,.035),'wood')
        elif goods=='bread':""")
exec(compile(code,str(source),'exec'),globals())
ROOT=Path(__file__).resolve().parent
OUT=ROOT/'assets';OUT.mkdir(exist_ok=True)

# Original architectural additions: climbing flowers and inset ceramic bands.
random.seed(421)
for x,y,z in [(-11,-6.65,4.2),(-15,-6.65,4.2),(-12,8.5,6.4),(-8.1,8.5,6.4),(12.1,-6.5,3.3),(16.2,2.05,4.4),(-5,11.9,5.7),(3.3,11,5.3)]:
    for k in range(3):
        xx=x+(k-1)*.42
        line('Climbing bougainvillea stem',[(xx+.1*sin(t*5),y-.05,z-t*2) for t in [i/12 for i in range(13)]],.024,'wood')
        for j in range(13):
            zz=z-j*.15;xx1=xx+random.uniform(-.25,.25)
            uv('Bougainvillea foliage',(xx1,y-.13,zz),(.22,.16,.17),'green')
            if j%2==0:
                for q in range(3):uv('Bougainvillea flowers',(xx1+random.uniform(-.15,.15),y-.26,zz+random.uniform(-.12,.12)),(.07,.055,.06),'purple' if k%2 else 'red')
for x,y,z,w in [(-13.2,-6.57,2.65,6),(-10.3,8.55,5.7,6.4),(14.4,-6.37,2.5,5.4),(14.2,2.05,3.4,5.2)]:
    cube('Glazed architectural frieze',(x,y-.012,z),(w-.3,.035,.18),'teal')
    for j in range(int(w*3)):
        ob=cube('Frieze ceramic diamond',(x-w/2+.24+j*.32,y-.04,z),(.09,.025,.09),'cream');ob.rotation_euler.y=math.pi/4

# Shade structure for the teahouse garden, separate from the main route.
for x in [12.4,16.8]:
    for y in [-.2,2.0]:beam('Garden pergola posts',(x,y,0),(x,y,2.8),.08,'wood')
for j in range(12):
    x=12.4+j*.4;beam('Garden pergola slats',(x,-.4,2.8),(x,2.2,2.8),.055,'woodLight')

dynamic_prefixes=('Irrigation wheel','Waterwheel spoke','Waterwheel paddle','Canal water','Fine canal ripples','Fountain water','Upper water','Falling fountain stream')
for ob in list(bpy.data.objects):
    if ob.hide_render or ob.name.startswith(dynamic_prefixes):bpy.data.objects.remove(ob,do_unlink=True)

# Author collision from the visible building and prop bounds before batching.
bpy.context.view_layer.update()
building_names=['House of maps','Indigo dyer','Saffron bakery','Potters guild','Canal tea house','Terraced caravanserai','Botanical apothecary','Upper west residence','Distant east residence','Oasis observatory']
colliders=[]
def bounds(ob):
    pts=[ob.matrix_world@Vector(v) for v in ob.bound_box]
    return [min(p.x for p in pts),min(p.y for p in pts),max(p.x for p in pts),max(p.y for p in pts),min(p.z for p in pts),max(p.z for p in pts)]
for name in building_names:
    b=bounds(bpy.data.objects[name]);colliders.append({'type':'box','id':name,'x':(b[0]+b[2])/2,'n':(b[1]+b[3])/2,'w':b[2]-b[0]+.1,'d':b[3]-b[1]+.1,'base':b[4],'top':b[5]})
colliders.append({'type':'circle','id':'spring fountain','x':-2,'n':-.5,'r':2.55,'base':0,'top':2.3})
for ob in bpy.data.objects:
    if ob.name.startswith(('Market counter','Potters shelving','Dye vat','Bakery clay oven','Delivery handcart bed','Raised herb bed')):
        b=bounds(ob)
        colliders.append({'type':'box','id':ob.name,'x':(b[0]+b[2])/2,'n':(b[1]+b[3])/2,'w':b[2]-b[0],'d':b[3]-b[1],'base':b[4],'top':b[5]})
for x,n in [(-17.6,-7.7),(17,-13.5),(-17,-13.6),(6.1,7.5),(16,-1),(12,-.9),(-9,5.9)]:colliders.append({'type':'circle','id':'tree trunk','x':x,'n':n,'r':.23,'base':0,'top':7})
for x,n in [(-7,-5),(-2.3,-6.3),(3,-5.8),(-6.5,3),(3.1,3.2),(14.3,-7.6),(-8,8.1),(-2,9.1)]:
    for dx in [-1.55,1.55]:
        for dn in [-1.075,1.075]:colliders.append({'type':'circle','id':'canopy post','x':x+dx,'n':n+dn,'r':.065,'base':0,'top':2.7})

metadata={'basis':'Blender X east, Y north, Z up. GLB X east, Y up, Z south. Metres.','colliders':colliders,'sourceObjects':len(bpy.data.objects),'landmarks':{'bakery':[-11,-7.8],'dates':[3,-7.25],'water':[-4.8,-.8],'host':[13,.2],'garden':[12.8,8.3],'lookout':[-4.8,10.7]}}
(OUT/'world.json').write_text(json.dumps(metadata,indent=2))

# Resolve modifier geometry, then combine by material for real-time draw budgets.
for ob in bpy.data.objects:ob.select_set(False)
for ob in bpy.data.objects:
    if ob.type in ['MESH','CURVE']:ob.select_set(True)
bpy.context.view_layer.objects.active=next(ob for ob in bpy.data.objects if ob.type=='MESH')
bpy.ops.object.convert(target='MESH')
bpy.ops.object.select_all(action='DESELECT')
groups={}
for ob in list(bpy.data.objects):
    if ob.type!='MESH':continue
    key=ob.data.materials[0].name if ob.data.materials else 'stone'
    groups.setdefault(key,[]).append(ob)
for key,objects in groups.items():
    for ob in objects:ob.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    bpy.ops.object.join();ob=bpy.context.object;ob.name='World_'+key;ob.select_set(False)

# Export portable Principled materials; browser adds coherent surface textures.
for m in bpy.data.materials:
    if not m.use_nodes:continue
    key=m.name
    if key not in COL:continue
    n=m.node_tree.nodes;n.clear();p=n.new('ShaderNodeBsdfPrincipled');o=n.new('ShaderNodeOutputMaterial');m.node_tree.links.new(p.outputs[0],o.inputs[0])
    p.inputs['Base Color'].default_value=(*COL[key],1)
    p.inputs['Roughness'].default_value=.79
    if key in ['teal','tile','blue']:p.inputs['Roughness'].default_value=.35
    if key=='brass':p.inputs['Metallic'].default_value=.7;p.inputs['Roughness'].default_value=.35
    if key=='glow':p.inputs['Emission Color'].default_value=(1,.45,.10,1);p.inputs['Emission Strength'].default_value=2
    m.diffuse_color=(*COL[key],1)
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'playable-souk.blend'),compress=True)
bpy.ops.export_scene.gltf(filepath=str(OUT/'world.glb'),export_format='GLB',export_yup=True,export_apply=True,export_cameras=False,export_lights=False)
stats={'objects':len([o for o in bpy.data.objects if o.type=='MESH']),'triangles':sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in bpy.data.objects if o.type=='MESH'),'colliders':len(colliders),'glbBytes':(OUT/'world.glb').stat().st_size}
(OUT/'world-stats.json').write_text(json.dumps(stats,indent=2));print('EXPORT_COMPLETE',stats,flush=True)
