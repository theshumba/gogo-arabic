"""Original editable oasis scene. Run with Blender 5.2, no external asset dependencies.
blender -b --python build.py -- --style miniature --preview
"""
import bpy, math, random, json, sys, argparse
from pathlib import Path
from mathutils import Vector
from math import sin, cos, pi

ap=argparse.ArgumentParser()
ap.add_argument('--style',choices=['animated','miniature','cinematic'],default='miniature')
ap.add_argument('--preview',action='store_true')
args=ap.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
STYLE=args.style
OUT=Path(__file__).resolve().parent
DELIVERY=Path('/Users/theshumba/Desktop/GoGo-3D-Oasis-Experiment')
random.seed(41)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=24 if args.preview else 96
scene.cycles.use_denoising=True
prefs=bpy.context.preferences.addons['cycles'].preferences
try:
    prefs.compute_device_type='METAL';prefs.get_devices()
    for d in prefs.devices:d.use=d.type=='METAL'
    scene.cycles.device='GPU'
except Exception:scene.cycles.device='CPU'
scene.cycles.max_bounces=7
scene.render.resolution_x=1400 if args.preview else 2800
scene.render.resolution_y=1050 if args.preview else 2100
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.film_transparent=False
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'

COL={
 'plaster':(0.73,.48,.27),'cream':(.9,.75,.49),'stone':(.53,.37,.24),
 'sand':(.63,.46,.3),'grout':(.35,.27,.2),'white':(.95,.86,.65),
 'wood':(.19,.075,.026),'woodLight':(.43,.22,.078),'dark':(.048,.059,.058),
 'teal':(.028,.34,.33),'blue':(.025,.19,.36),'tile':(.03,.4,.53),
 'red':(.56,.12,.065),'ochre':(.93,.48,.065),'purple':(.24,.13,.25),
 'green':(.16,.31,.095),'leaf':(.25,.42,.10),'leafLight':(.44,.54,.15),
 'water':(.025,.38,.38),'brass':(.68,.37,.08),'terracotta':(.53,.20,.105),
 'orange':(.98,.29,.025),'lemon':(.9,.68,.065),'olive':(.24,.3,.055),
 'bread':(.65,.34,.12),'skin':(.38,.21,.12),'ink':(.08,.12,.13),
 'glow':(1,.55,.18),'sky':(.5,.64,.7)
}
materials={}
def mat(key):
    if key in materials:return materials[key]
    color=COL[key];m=bpy.data.materials.new(key);m.use_nodes=True
    n=m.node_tree.nodes;l=m.node_tree.links;p=n.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=.75
    if key=='brass':p.inputs['Metallic'].default_value=.72;p.inputs['Roughness'].default_value=.28
    if key in ['tile','teal']:p.inputs['Roughness'].default_value=.28
    if key=='water':
        p.inputs['Roughness'].default_value=.15;p.inputs['Metallic'].default_value=.25
        p.inputs['Transmission Weight'].default_value=.24;p.inputs['IOR'].default_value=1.333
    if key=='glow':
        p.inputs['Emission Color'].default_value=(*color,1);p.inputs['Emission Strength'].default_value=3
    if key not in ['glow','dark','sky']:
        noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=7 if key=='water' else 5
        noise.inputs['Detail'].default_value=3
        coord=n.new('ShaderNodeTexCoord');l.new(coord.outputs['Generated'],noise.inputs['Vector'])
        ramp=n.new('ShaderNodeValToRGB')
        strength=.26 if STYLE=='cinematic' else .10
        ramp.color_ramp.elements[0].color=(*(v*(1-strength) for v in color),1)
        ramp.color_ramp.elements[1].color=(*(min(1,v*(1+strength)) for v in color),1)
        l.new(noise.outputs['Fac'],ramp.inputs[0]);l.new(ramp.outputs[0],p.inputs['Base Color'])
        bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.28 if STYLE=='cinematic' else .09
        bump.inputs['Distance'].default_value=.06 if key!='water' else .09
        l.new(noise.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs[0],p.inputs['Normal'])
    materials[key]=m;return m

cache={};parts=[]
def mesh(name,verts,faces,key):
    me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.materials.append(mat(key));me.update()
    ob=bpy.data.objects.new(name,me);scene.collection.objects.link(ob);return ob
def cube(name,loc,scale,key,bevel=0):
    sig=('cube',key)
    if sig not in cache:
        verts=[(x,y,z) for x in [-.5,.5] for y in [-.5,.5] for z in [-.5,.5]]
        faces=[(0,4,6,2),(1,3,7,5),(0,1,5,4),(2,6,7,3),(0,2,3,1),(4,5,7,6)]
        ob=mesh(name,verts,[tuple(reversed(f)) for f in faces],key);cache[sig]=ob.data
    else:ob=bpy.data.objects.new(name,cache[sig]);scene.collection.objects.link(ob)
    ob.location=loc;ob.scale=scale
    if bevel:
        ob.data=ob.data.copy()
        for v in ob.data.vertices:
            v.co.x*=scale[0];v.co.y*=scale[1];v.co.z*=scale[2]
        ob.scale=(1,1,1)
        mod=ob.modifiers.new('Soft masonry edges','BEVEL');mod.width=bevel;mod.segments=3
        mod=ob.modifiers.new('Weighted corner normals','WEIGHTED_NORMAL')
    return ob
def uv(name,loc,scale,key):
    sig=('uv',key)
    if sig not in cache:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8)
        ob=bpy.context.object;ob.name=name;ob.data.materials.append(mat(key));cache[sig]=ob.data
        for poly in ob.data.polygons:poly.use_smooth=True
    else:ob=bpy.data.objects.new(name,cache[sig]);scene.collection.objects.link(ob)
    ob.location=loc;ob.scale=scale;return ob
def lathe(name,loc,rings,key,N=24):
    verts=[(loc[0]+r*cos(j*2*pi/N),loc[1]+r*sin(j*2*pi/N),loc[2]+z) for r,z in rings for j in range(N)]
    faces=[]
    for k in range(len(rings)-1):
        for j in range(N):a=k*N+j;b=k*N+(j+1)%N;faces.append((a,b,b+N,a+N))
    faces.append(tuple(reversed(range(N))))
    ob=mesh(name,verts,faces,key)
    for p in ob.data.polygons:p.use_smooth=True
    return ob
def cylinder(name,loc,r,depth,key,N=24):return lathe(name,loc,[(r,-depth/2),(r,depth/2),(0,depth/2)],key,N)
def line(name,points,r,key):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=2
    sp=cu.splines.new('POLY');sp.points.add(len(points)-1)
    for p,v in zip(sp.points,points):p.co=(*v,1)
    ob=bpy.data.objects.new(name,cu);scene.collection.objects.link(ob);cu.materials.append(mat(key));return ob
def beam(name,a,b,r,key):return line(name,[a,b],r,key)
def ring(name,loc,r,thick,key,N=48):return line(name,[(loc[0]+r*cos(2*pi*j/N),loc[1]+r*sin(2*pi*j/N),loc[2]) for j in range(N+1)],thick,key)
def pot(x,y,z,s=.5,key='terracotta',plant=False):
    lathe('Thrown clay vessel',(x,y,z),[(.25*s,0),(.42*s,.16*s),(.47*s,.6*s),(.25*s,.85*s),(.24*s,1*s),(.29*s,1.02*s),(.29*s,.93*s),(.22*s,.91*s)],key)
    cylinder('Dark vessel opening',(x,y,z+.935*s),.21*s,.01,'dark')
    if plant:
        for i in range(7):
            a=i*2*pi/7;leaf('Herb spray',(x,y,z+.88*s),(x+cos(a)*s*.7,y+sin(a)*s*.7,z+s*1.7),.15*s,'green')
def leaf(name,a,b,w,key):
    a=Vector(a);b=Vector(b);v=b-a;side=Vector((-v.y,v.x,0)).normalized()*w
    mid=a+v*.58+Vector((0,0,.12))
    return mesh(name,[a,mid+side,b,mid-side,mid+Vector((0,0,.075))],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],key)
def arch_face(name,x,y,z,w,h,key):
    r=w/2;spring=h-r
    verts=[(x-r,y,z),(x+r,y,z),(x+r,y,z+spring)]
    verts += [(x+r*cos(i*pi/20),y,z+spring+r*sin(i*pi/20)) for i in range(1,21)]
    return mesh(name,verts,[tuple(range(len(verts)))],key)
def arch(name,x,y,z,w,h,key='cream',trim=.13):
    arch_face(name+' shadow',x,y+.01,z,w,h,'dark')
    r=w/2;spring=h-r
    for s in [-1,1]:cube(name+' jamb',(x+s*(r+trim/2),y,z+spring/2),(trim,.2,spring),key)
    for i in range(15):
        a=i*pi/15;b=(i+1)*pi/15
        verts=[]
        for yy in [y-.11,y+.09]:
            verts.extend([(x+rr*cos(t),yy,z+spring+rr*sin(t)) for rr,t in [(r,a),(r,b),(r+trim,b),(r+trim,a)]])
        mesh(name+' voussoir',verts,[(0,1,2,3),(4,7,6,5),(0,4,5,1),(1,5,6,2),(2,6,7,3)],key)
def window(x,y,z,w=.75,h=1.25):
    arch('Carved window',x,y,z,w,h,'cream',.1)
    for dx in [-.25,0,.25]:cube('Window screen upright',(x+dx*w,y-.02,z+h*.43),(.035,.05,h*.78),'wood')
    for dz in [.24,.5,.76]:cube('Window screen crossbar',(x,y-.03,z+h*dz),(w*.84,.05,.035),'wood')
    cube('Window sill',(x,y-.18,z-.05),(w+.3,.4,.12),'cream',.025)
def building(name,x,y,w,d,h,z=0,key='plaster',floors=2):
    cube(name,(x,y,z+h/2),(w,d,h),key,.065)
    cube(name+' footing',(x,y,z+.15),(w+.16,d+.12,.3),'stone',.025)
    for zz in [z+h-.15,z+h+.12]:cube(name+' cornice',(x,y,zz),(w+.22,d+.22,.15),'cream',.025)
    cube(name+' terrace',(x,y,z+h+.17),(w,d,.12),'sand')
    for yy in [y-d/2,y+d/2]:cube(name+' parapet',(x,yy,z+h+.43),(w+.14,.18,.5),key,.035)
    for xx in [x-w/2,x+w/2]:cube(name+' parapet',(xx,y,z+h+.43),(.18,d,.5),key,.035)
    arch(name+' entrance',x,y-d/2-.03,z+.08,1.15,2.15,'cream',.18)
    for f in range(floors):
        zz=z+1+f*2.25
        for dx in [-w*.3,w*.3]:window(x+dx,y-d/2-.065,zz,.72,1.2)
    for yy in [y-d*.25,y+d*.25]:
        ob=arch_face('Side window',0,0,0,.7,1.1,'dark');ob.rotation_euler.z=pi/2;ob.location=(x+w/2+.02,yy,z+h*.54)
    for i in range(max(2,int(w))):cube('Exposed cedar roof joist',(x-w*.42+i*w*.84/max(1,int(w)-1),y-d/2-.16,z+h-.38),(.12,.45,.13),'wood')
    return z+h+.24

def canopy(name,x,y,z,w,d,key):
    for dx in [-w/2,w/2]:
        for dy in [-d/2,d/2]:cylinder(name+' supported post',(x+dx,y+dy,z/2),.055,z,'wood',12)
    for j in range(9):
        xa=x-w/2+w*j/9;xb=xa+w/9
        pts=[]
        for xx in [xa,xb]:
            for k in range(9):
                yy=y-d/2+d*k/8;zz=z+.3*sin(k*pi/8)
                pts.append((xx,yy,zz))
        ob=mesh(name+' woven stripe',pts,[(k,k+1,k+10,k+9) for k in range(8)],key if j%2==0 else 'white')
        so=ob.modifiers.new('Cloth thickness','SOLIDIFY');so.thickness=.018
        # A hanging curved valance.
        verts=[(xa,y-d/2,z),(xb,y-d/2,z),(xb,y-d/2,z-.22),((xa+xb)/2,y-d/2-.02,z-.34),(xa,y-d/2,z-.22)]
        mesh('Scalloped cloth edge',verts,[(0,1,2,3,4)],key if j%2==0 else 'white')
    beam('Awning front rail',(x-w/2,y-d/2,z),(x+w/2,y-d/2,z),.045,'wood')

def table(x,y,z=0,w=2,d=.85):
    cube('Market counter',(x,y,z+.9),(w,d,.12),'woodLight',.03)
    for dx in [-w*.42,w*.42]:
        for dy in [-d*.38,d*.38]:cube('Counter leg',(x+dx,y+dy,z+.45),(.085,.085,.9),'wood')
def basket(x,y,z,r=.28,key='woodLight'):
    lathe('Woven market basket',(x,y,z),[(r*.8,0),(r,.24),(r*.95,.27)],key,16)
    for h in [.05,.12,.19,.25]:ring('Basket weave',(x,y,z+h),r*(.8+h*.8),.012,'cream',20)
def lantern(x,y,z,s=.3):
    cylinder('Lantern base',(x,y,z),s*.65,.06,'brass',8)
    uv('Warm lantern glass',(x,y,z+s*.6),(s*.43,s*.43,s*.65),'glow')
    lathe('Lantern pierced cap',(x,y,z+s*1.2),[(s*.6,0),(s*.2,s*.3),(0,s*.45)],'brass',8)
    for a in range(4):
        t=a*pi/2;beam('Lantern cage',(x+s*.48*cos(t),y+s*.48*sin(t),z),(x+s*.48*cos(t),y+s*.48*sin(t),z+s*1.2),.018,'brass')
def stall(x,y,key='red',goods='fruit'):
    canopy('Market awning',x,y,2.65,3.1,2.15,key);table(x,y-.4,w=2.7)
    for i in range(4):
        xx=x-1+i*.66;basket(xx,y-.4,.96,.29)
        if goods=='fruit':
            for j in range(12):uv('Market citrus',(xx+random.uniform(-.17,.17),y-.4+random.uniform(-.17,.17),1.19+random.uniform(0,.13)),(.09,.09,.085),['orange','lemon','olive','red'][i])
        elif goods=='spice':lathe('Pyramid of ground spice',(xx,y-.4,1.12),[(.24,0),(.17,.1),(.02,.27)],['ochre','red','cream','purple'][i],18)
        elif goods=='bread':
            for j in range(3):uv('Baked flatbread',(xx,y-.55+j*.14,1.18),(.23,.13,.075),'bread')
        else:pot(xx,y-.4,1,.4,['teal','terracotta','white','blue'][i])
    cube('Goods shelf',(x,y+.64,.42),(2.65,.38,.12),'wood')
    for i in range(4):pot(x-.95+i*.65,y+.65,.48,.45)
    basket(x+1.65,y+.5,0,.36)

def palm(x,y,z=0,h=6):
    pts=[(x+.23*sin(i*.22),y+.1*sin(i*.4),z+h*i/12) for i in range(13)]
    line('Curved date palm trunk',pts,.14,'woodLight')
    for i in range(24):
        zz=h*i/24;ring('Palm leaf scars',(x+.23*sin(i*.11),y+.1*sin(i*.2),z+zz),.145,.025,'wood',10)
    c=Vector(pts[-1])
    for i in range(11):
        a=i*2*pi/11+random.random()*.2;L=random.uniform(2.2,3.2)
        fr=[c+Vector((cos(a)*L*t,sin(a)*L*t,1.4*sin(pi*t)-.5*t)) for t in [k/10 for k in range(11)]]
        line('Palm frond rib',fr,.022,'leafLight')
        for j in range(1,10):
            t=j/10;p=fr[j]
            for s in [-1,1]:
                end=p+Vector((cos(a+s*.9)*(.7*sin(pi*t)+.1),sin(a+s*.9)*(.7*sin(pi*t)+.1),-.20))
                leaf('Palm leaflet',p,end,.09,'green' if i%3 else 'leaf')
    for i in range(3):uv('Date cluster',(c.x+.3*cos(i*2),c.y+.3*sin(i*2),c.z-.35),(.18,.18,.35),'ochre')

def person(x,y,z=0,key='teal',pose='walk',angle=0,scale=1):
    # Blank featureless heads; clothing and body language distinguish the cast.
    before=set(bpy.data.objects)
    for dx in [-.13,.13]:uv('Leather slipper',(x+dx,y-.04,z+.07),(.1,.18,.07),'wood')
    lathe('Flowing garment',(x,y,z+.13),[(.3,0),(.25,.65),(.20,1.03),(.09,1.2)],key,16)
    uv('Faceless head',(x,y,z+1.48),(.17,.16,.23),'skin')
    if key in ['purple','blue','red']:
        lathe('Draped head covering',(x,y+.055,z+1.03),[(.29,0),(.22,.36),(.19,.57),(.12,.68),(0,.72)],key,16)
    else:
        uv('Wrapped headcloth',(x,y,z+1.64),(.22,.20,.10),'white')
        ring('Headcloth band',(x,y,z+1.66),.19,.018,'wood')
    for s in [-1,1]:
        a=(x+s*.2,y,z+1.13);b=(x+s*.35,y-.12,z+.87);c=(x+s*.27,y-.25,z+.72)
        if pose=='carry':b=(x+s*.34,y-.14,z+1.02);c=(x+s*.27,y-.44,z+1.02)
        beam('Sleeve',a,b,.085,key);beam('Sleeve cuff',b,c,.07,key);uv('Hand',c,(.075,.075,.085),'skin')
    if pose=='carry':basket(x,y-.43,z+1,.3)
    bpy.context.view_layer.update()
    for ob in set(bpy.data.objects)-before:
        old=ob.matrix_world.copy()
        from mathutils import Matrix
        ob.matrix_world=Matrix.Translation((x,y,z)) @ Matrix.Rotation(angle,4,'Z') @ Matrix.Scale(scale,4) @ Matrix.Translation((-x,-y,-z)) @ old

def bridge(x,y,w=2.5,length=4.4,axis='y',z=0):
    for i in range(19):
        t=(i/18-.5)*length;h=z+.22+.55*cos((i/18-.5)*pi)
        xx,yy=(x,y+t) if axis=='y' else (x+t,y)
        cube('Arched bridge paving',(xx,yy,h),(w,length/18,.22) if axis=='y' else (length/18,w,.22),'cream',.015)
        for side in [-1,1]:
            px,py=(xx+side*w/2,yy) if axis=='y' else (xx,yy+side*w/2)
            if i%3==0:cube('Bridge baluster',(px,py,h+.42),(.15,.15,.8),'cream',.025)
    for side in [-1,1]:
        points=[]
        for i in range(30):
            t=(i/29-.5)*length;h=z+1.03+.55*cos((i/29-.5)*pi)
            points.append((x+side*w/2,y+t,h) if axis=='y' else (x+t,y+side*w/2,h))
        line('Continuous bridge handrail',points,.09,'cream')

def stair(x,y,z,w=2.5,steps=9,rise=.16,run=.31):
    for i in range(steps):cube('Terrace stair',(x,y+i*run,z+(i+1)*rise/2),(w,run,(i+1)*rise),'cream',.015)
def rug(x,y,z,w,d,key='red'):
    cube('Woven rug',(x,y,z+.02),(w,d,.035),key)
    for s in [-1,1]:
        cube('Rug border',(x+s*(w/2-.12),y,z+.043),(.07,d-.12,.008),'ochre')
        cube('Rug border',(x,y+s*(d/2-.12),z+.043),(w-.12,.07,.008),'ochre')
    for j in range(5):
        ob=cube('Rug lozenge',(x,y-d*.33+j*d*.165,z+.045),(w*.27,w*.27,.008),'cream');ob.rotation_euler.z=pi/4
    for i in range(17):
        for s in [-1,1]:beam('Rug fringe',(x-w*.45+i*w*.9/16,y+s*d/2,z+.03),(x-w*.45+i*w*.9/16,y+s*(d/2+.1),z+.02),.008,'white')

print('Building ground and water',flush=True)
cube('Oasis earth foundation',(0,1,-.85),(39,35,1.5),'stone',.45)
cube('Lower souk ground',(-5.5,-1.9,-.12),(26.7,14.9,.3),'sand',.08)
cube('East canal bank',(14.5,3.6,-.12),(6.7,25.9,.3),'sand',.08)
cube('Arrival promenade',(0,-14,-.12),(39,3,.3),'sand',.08)
cube('Spring terrace',(-5.1,13.7,.65),(25.8,16,1.5),'plaster',.1)
cube('East garden terrace',(14.6,13.7,.65),(6.8,16,1.5),'plaster',.1)
cube('Canal water front',(0,-11.2,-.12),(38,3.3,.12),'water')
cube('Canal water east',(9.5,2,-.12),(3,23,.12),'water')
for y in [-12.95,-9.45]:cube('Canal coping',(0,y,.07),(38,.26,.24),'cream',.025)
for x in [7.85,11.15]:cube('Canal coping',(x,2,.07),(.26,23,.24),'cream',.025)
for i in range(45):
    x=random.uniform(-18,18);y=random.uniform(-12.6,-9.8)
    line('Fine canal ripples',[(x,y,.0),(x+.15,y+.03,.0),(x+.4,y,.0)],.008,'tile')
bridge(-5,-11.2);bridge(9.5,1.1,w=2.6,length=4.5,axis='x')
stair(-1,4.1,0,w=4,steps=9,rise=.16,run=.28)
for side in [-1,1]:cube('Stair cheek',(-1+side*2.15,5.2,.67),(.23,2.8,1.34),'plaster',.04)
# Handmade plaza paving, with a readable open route through the density.
for iy in range(21):
    for ix in range(20):
        x=-10+ix*.8+(iy%2)*.4;y=-8.6+iy*.62
        if ((x+2)**2+(y+.5)**2)<8:continue
        ob=cube('Individual plaza limestone',(x,y,.05),(.76,.58,.075),random.choice(['cream','cream','sand','plaster']))
        ob.rotation_euler.z=random.uniform(-.012,.012)
for i in range(55):
    a=random.uniform(0,2*pi);r=random.uniform(19,24)
    ob=uv('Weathered perimeter rock',(cos(a)*r,sin(a)*r+2,-.8),(random.uniform(.5,1.8),random.uniform(.4,1.5),random.uniform(.4,1.0)),'stone')

# Main spring fountain, patterned octagonal basin and concentric ceramic bands.
lathe('Octagonal fountain dais',(-2,-.5,.02),[(2.75,0),(2.75,.15),(2.55,.15),(2.55,.27)],'cream',8)
lathe('Azure fountain basin',(-2,-.5,.27),[(2.15,0),(2.15,.55),(1.95,.57),(1.95,.2)],'teal',8)
cylinder('Fountain water',(-2,-.5,.66),1.94,.035,'water',64)
lathe('Fountain pedestal',(-2,-.5,.66),[(.38,0),(.24,.5),(.34,.58),(.24,.7),(.16,1.25)],'cream')
lathe('Upper fountain bowl',(-2,-.5,1.7),[(.16,0),(.85,.2),(.9,.33),(.84,.35),(.3,.23)],'cream')
cylinder('Upper water',(-2,-.5,2.01),.8,.02,'water')
uv('Fountain finial',(-2,-.5,2.2),(.12,.12,.24),'brass')
for i in range(8):
    a=i*pi/4
    line('Falling fountain stream',[(-2+(.74+.45*t)*cos(a),-.5+(.74+.45*t)*sin(a),2.01-.95*t*t) for t in [j/12 for j in range(13)]],.026,'water')
for i in range(64):
    a=i*2*pi/64
    ob=cube('Fountain mosaic tessera',(-2+2.27*cos(a),-.5+2.27*sin(a),.43),(.16,.08,.13),'tile' if i%2 else 'ochre');ob.rotation_euler.z=a

print('Building architecture',flush=True)
roof=building('House of maps',-10.3,11.4,6.4,5.6,5.3,z=1.4,key='cream')
building('Indigo dyer',-13.8,3.4,5.4,5,4.3,key='plaster')
building('Saffron bakery',-13.2,-4.4,6,4.3,4.4,key='cream')
building('Potters guild',14.2,4.9,5.2,5.6,4.6,key='plaster')
building('Canal tea house',14.4,-4.1,5.4,4.5,3.5,key='cream')
building('Terraced caravanserai',-3.5,14.2,5.6,4.5,4.5,z=1.4,key='plaster')
building('Botanical apothecary',5,13.7,5.4,5.2,4,z=1.4,key='cream')
building('Upper west residence',-15.7,14.4,3.6,4.4,3.6,z=1.4,key='plaster')
building('Distant east residence',14.8,13.8,4.5,4.6,4,z=1.4,key='cream')
# Observatory with cobalt ribbed dome and an open telescope terrace.
building('Oasis observatory',2.6,18.0,5.8,4.1,6.8,z=1.4,key='plaster')
cylinder('Dome drum',(2.6,18,8.8),2.24,.65,'cream',48)
lathe('Glazed observatory dome',(2.6,18,9.1),[(2.23*cos(t*pi/2),2.35*sin(t*pi/2)) for t in [j/24 for j in range(25)]],'blue',64)
for i in range(24):
    a=i*2*pi/24;line('Dome ceramic rib',[(2.6+2.25*cos(t*pi/2)*cos(a),18+2.25*cos(t*pi/2)*sin(a),9.1+2.37*sin(t*pi/2)) for t in [j/20 for j in range(21)]],.025,'tile')
uv('Observatory geometric finial',(2.6,18,11.65),(.12,.12,.22),'brass')
# Wind tower, with real louvres.
for x,y,h in [(-7.2,15.4,8.2),(12.8,16.5,7.9)]:
    cube('Windcatcher tower',(x,y,h/2+1.4),(1.5,1.5,h),'cream',.07)
    cube('Windcatcher cap',(x,y,h+1.45),(1.9,1.9,.24),'plaster',.04)
    for i in range(6):cube('Windcatcher louvre',(x,y-.77,h+.8-i*.18),(1.15,.12,.07),'wood')
# Arched aqueduct feeding spring, set behind buildings.
for i in range(8):
    x=-17+i*2.6
    cube('Aqueduct pier',(x,19.8,2.3),(.5,1.0,4.6),'stone',.04)
    arch('Aqueduct arch',x+1.3,19.3,2.1,2.1,2.4,'plaster',.3)
cube('Aqueduct channel',(-7.9,19.8,4.7),(21.6,1.3,.3),'cream',.05)
cube('Water inside aqueduct',(-7.9,19.8,4.88),(21.5,.7,.06),'water')
# Roof garden and shaded rooftop manuscript workshop.
canopy('Rooftop reading pergola',-10.3,11.3,roof+2.2,4.6,3.4,'teal')
# The pergola's poles must start on the roof, not pass through the building.
for ob in bpy.data.objects:
    if ob.name.startswith('Rooftop reading pergola supported post'):
        # Cylinder was generated at ground. Replace by a supported roof-to-awning pole.
        for v in ob.data.vertices:pass
        ob.hide_render=True
for dx in [-2.3,2.3]:
    for dy in [-1.7,1.7]:beam('Roof pergola support',(-10.3+dx,11.3+dy,roof),(-10.3+dx,11.3+dy,roof+2.2),.065,'wood')
table(-10.3,11,roof,3,.9)
for i in range(5):
    cube('Open manuscript',(-11.35+i*.52,10.98,roof+.98),(.42,.57,.035),'white')
    for j in range(4):cube('Manuscript ruled lines',(-11.35+i*.52,10.84+j*.08,roof+1.003),(.30,.012,.005),'ink')
for i in range(5):pot(-12.5+i*1.1,13.6,roof,.65,plant=True)
for x,y,z in [(-3.5,14.2,6.14),(5,13.7,5.64),(14.4,-4.1,3.74)]:
    rug(x,y,z,2,2.8,'red')
    for dx in [-1.5,1.5]:pot(x+dx,y,z,.65,plant=True)
    cube('Rooftop low seat',(x,y+.7,z+.22),(1.3,.6,.4),'teal',.07)

print('Building market goods and working moments',flush=True)
for data in [(-7,-5,'red','bread'),(-2.3,-6.3,'ochre','spice'),(3,-5.8,'teal','fruit'),(-6.5,3,'teal','pots'),(3.1,3.2,'red','fruit'),(14.3,-7.6,'blue','pots'),(-8.0,8.1,'ochre','spice'),(-2,9.1,'teal','pots')]:stall(*data)
# Bakery: open oven, stocked shelves, kneading table and hand cart.
uv('Bakery clay oven',(-12,-6.9,.75),(1.05,.85,.9),'terracotta')
arch('Oven mouth',-12,-7.73,.18,.72,.68,'stone',.1)
uv('Oven embers',(-12,-7.75,.3),(.25,.025,.10),'glow')
table(-14.3,-6.95,0,1.7,.8)
for i in range(5):uv('Fresh bread on cooling table',(-14.9+i*.3,-6.95,1.02),(.16,.22,.085),'bread')
for i in range(8):beam('Stacked firewood',(-11+random.uniform(-.2,.2),-7+i*.08,.12),(-10.3+random.uniform(-.2,.2),-7+i*.08,.12),.07,'wood')
# Potters work yard, pieces belong on shelving and benches.
for z in [.4,1,1.6]:
    cube('Potters shelving',(16.5,1.8,z),(2.0,.55,.09),'wood')
    for i in range(5):pot(15.7+i*.4,1.8,z+.05,.38,['terracotta','teal','cream'][i%3])
for x in [15.5,17.5]:cube('Pottery rack uprights',(x,1.8,.95),(.08,.1,1.9),'wood')
cylinder('Potters wheel',(13.4,1.7,.55),.48,.12,'woodLight');pot(13.4,1.7,.61,.65)
# Indigo drying rack with cloth panels and dye vats.
for x in [-17,-15.5,-14]:cylinder('Dye vat',(x,.1,.45),.55,.85,'wood',16);cylinder('Indigo dye surface',(x,.1,.89),.49,.025,'blue')
for x in [-17.5,-13.5]:beam('Drying rack support',(x,1.6,0),(x,1.6,3.1),.06,'wood')
beam('Drying rack line',(-17.5,1.6,3),(-13.5,1.6,3),.04,'wood')
for i in range(4):
    xx=-17.1+i*.95
    verts=[(xx+u*.75,1.6+.09*sin(v*pi*4),3-v*1.65) for u in [0,1] for v in [j/12 for j in range(13)]]
    mesh('Indigo cloth drying',verts,[(j,j+1,j+14,j+13) for j in range(12)],'blue' if i%2 else 'teal')
# Caravan cart stocked with sacks, wheels, axles and a shade.
cube('Delivery handcart bed',(-7.7,-13.8,.62),(1.65,1,.12),'woodLight')
for x in [-8.4,-7.0]:
    wheel=ring('Handcart wheel',(0,0,0),.43,.065,'wood');wheel.rotation_euler.x=pi/2;wheel.location=(x,-13.8,.43)
    for a in range(8):beam('Wheel spoke',(x,-13.8,.43),(x+.39*cos(a*pi/4),-13.8,.43+.39*sin(a*pi/4)),.025,'wood')
for i in range(4):uv('Flour sack',(-8.2+i*.35,-13.8,.94),(.24,.31,.32),'white')
for x in [-8.25,-7.25]:beam('Cart handle',(x,-14.1,.6),(x,-15.3,.6),.055,'wood')
# Canal waterwheel with wooden paddles, beside the east terrace.
wheel=ring('Irrigation wheel',(0,0,0),1.65,.13,'wood');wheel.rotation_euler.x=pi/2;wheel.location=(10,7.4,1.7)
wheel=ring('Irrigation wheel outer rim',(0,0,0),1.65,.13,'wood');wheel.rotation_euler.x=pi/2;wheel.location=(10,8.1,1.7)
for i in range(16):
    a=i*2*pi/16
    beam('Waterwheel spoke',(10,7.4,1.7),(10+1.6*cos(a),7.4,1.7+1.6*sin(a)),.055,'wood')
    ob=cube('Waterwheel paddle',(10+1.65*cos(a),7.75,1.7+1.65*sin(a)),(.28,.85,.12),'woodLight');ob.rotation_euler.y=-a
beam('Wheel axle',(10,7.1,1.7),(12.4,7.1,1.7),.13,'wood')
# Orchards in rear terrace, irrigation rills, aromatic kitchen garden.
for x,y in [(13,10),(16,10),(-15.5,8),(-17.6,-7.7),(6.1,7.5),(17,-13.5),(-17,-13.6),(-17.2,16),(7.3,17),(17.4,16.2)]:palm(x,y,1.4 if y>7.7 else 0,random.uniform(5.4,7))
for x in [11.8,13.5,15.2,16.9]:
    cube('Raised herb bed',(x,10.5,1.62),(1.3,3,.35),'stone',.04)
    cube('Garden soil',(x,10.5,1.81),(1.1,2.8,.05),'wood')
    for i in range(4):
        for j in range(2):
            xx=x-.3+j*.6;yy=9.5+i*.6
            for k in range(5):a=k*2*pi/5;leaf('Garden herb',(xx,yy,1.85),(xx+.3*cos(a),yy+.3*sin(a),2.16),.12,'leaf')
# A citrus tree and flowers soften the tea garden.
for x,y in [(16,-1),(12,-.9),(-9,5.9)]:
    beam('Citrus trunk',(x,y,0),(x,y,2),.1,'wood')
    for i in range(9):
        a=i*2.4;uv('Citrus crown',(x+.65*cos(a),y+.65*sin(a),2.3+random.uniform(-.25,.5)),(.7,.7,.6),'green')
    for i in range(18):
        a=i*2.4;uv('Ripe citrus on tree',(x+.93*cos(a),y+.93*sin(a),2.3+random.uniform(-.3,.5)),(.09,.09,.10),'orange')
for x,y,z in [(-10,-3,0),(-10,-2,0),(12,-6,0),(17,-6,0),(-5,7,1.4),(6,9,1.4),(-16,10,1.4)]:
    pot(x,y,z,.7,plant=True)
    for k in range(5):uv('Bougainvillea blossom',(x+random.uniform(-.3,.3),y+random.uniform(-.3,.3),z+1.05+random.uniform(0,.3)),(.1,.1,.075),'purple')
# Teahouse terrace, stools and brass serving trays.
for x,y in [(13,-1.5),(15.5,-1.5),(-6,0.8)]:
    cylinder('Tea table',(x,y,.65),.55,.08,'woodLight');cylinder('Tea table pedestal',(x,y,.33),.09,.65,'wood')
    cylinder('Brass tea tray',(x,y,.70),.35,.025,'brass')
    pot(x,y,.72,.22,'brass')
    for dx,dy in [(-.23,0),(.23,0),(0,.2)]:cylinder('Tea glass',(x+dx,y+dy,.78),.045,.12,'teal')
    for dx in [-.8,.8]:cylinder('Tea stool',(x+dx,y,.32),.23,.12,'woodLight');cylinder('Tea stool leg',(x+dx,y,.14),.07,.28,'wood')
# Rooftop rain chains, lanterns on supported brackets, fabric pennants.
for x,y,z in [(-9.9,-6.55,3),(-11.2,8.55,4.5),(11.55,2.1,3.7),(11.7,-6.4,2.8),(-1,11.8,4.6)]:
    beam('Lantern wall bracket',(x,y,z+.6),(x,y-.55,z+.6),.035,'wood')
    beam('Lantern chain',(x,y-.55,z+.6),(x,y-.55,z+.4),.012,'brass');lantern(x,y-.55,z,.28)
for start,end,z in [((-9,-3),(6,-3),4),((-9,5),(6,5),4.6),((-8,-8),(5,-8),3.8)]:
    a=Vector((*start,z));b=Vector((*end,z));pts=[a+(b-a)*t-Vector((0,0,.5*sin(pi*t))) for t in [j/32 for j in range(33)]]
    line('Festival pennant rope',pts,.012,'wood')
    for i in range(1,22):
        t=i/23;p=a+(b-a)*t-Vector((0,0,.5*sin(pi*t)))
        mesh('Woven festival pennant',[p+Vector((-.13,0,0)),p+Vector((.13,0,0)),p+Vector((0,.04,-.36))],[(0,1,2)],['ochre','teal','red','white'][i%4])
    # Real poles support both ends of every line.
    for p in [a,b]:beam('Pennant support pole',(p.x,p.y,0),p,.045,'wood')
# People grouped around work and routes, rather than random decoration.
people=[(-7,-4,0,'white','carry',0),(-6.1,-6.6,0,'teal','walk',.4),(-2.5,-7.5,0,'blue','walk',-.4),(3,-4.6,0,'white','carry',pi),
(-.3,-2.2,0,'red','walk',.7),(-3.9,1.4,0,'teal','walk',-.6),(-.7,1.9,0,'purple','carry',0),(4,-1,0,'ochre','walk',1.1),
(-8.3,2.6,0,'white','walk',-.4),(-6.5,4.2,0,'red','carry',pi),(3.7,4.5,0,'blue','walk',.5),
(-13.8,-7.5,0,'white','carry',1.4),(-12.5,-8.1,0,'ochre','walk',-.5),(-15,1,0,'blue','walk',0),
(13,2.9,0,'white','walk',pi),(15.4,-.4,0,'purple','walk',.2),(12.3,-7.5,0,'teal','carry',1.4),
(-5,-11,.82,'red','walk',.2),(-6.2,-14.2,0,'white','walk',0),(1,-13.9,0,'blue','carry',-.4),
(9.5,1.1,.82,'ochre','walk',1.3),(-1,7,1.4,'purple','walk',pi),(-2.4,8.4,1.4,'white','carry',0),
(-7,8.3,1.4,'teal','walk',1.2),(13.2,9,1.4,'white','walk',.2),(-10.2,11.8,roof,'white','walk',0)]
for p in people:person(*p)
person(.8,-2,0,'ochre','walk',-.4,.68);person(1.5,-2.7,0,'teal','walk',.4,.7)
# Small side stories: washing fountain, a mapmaker's telescope, laundry and rugs.
for i in range(3):rug(-15+i*1.0,6.65,.03,.75,1.6,['red','teal','purple'][i])
beam('Telescope tripod',(-1,15.5,6.14),(-1,15.5,7.5),.06,'brass')
for i in range(3):a=i*2*pi/3;beam('Telescope tripod leg',(-1,15.5,7.0),(-1+.6*cos(a),15.5+.6*sin(a),6.14),.035,'wood')
beam('Brass rooftop telescope',(-1.4,15.5,7.3),(-.5,15.5,7.9),.15,'brass')
# Flower boxes are attached to windows, not floating in front of walls.
for x,y,z in [(-12.1,-6.57,3),(-14.7,-6.57,3),(13,-6.37,2.3),(15.8,-6.37,2.3)]:
    cube('Window herb box',(x,y-.15,z),(.9,.38,.3),'woodLight')
    for j in range(5):leaf('Window herbs',(x-.32+j*.16,y-.15,z+.15),(x-.4+j*.18,y-.22,z+.5),.12,'green')

for ob in scene.objects:
    if ob.name.startswith('Weathered perimeter rock'):ob.location.z=-2.1+ob.scale.z

print('Lighting and cameras',flush=True)
def light(name,typ,loc,power,color,size=1):
    dat=bpy.data.lights.new(name,typ);dat.energy=power;dat.color=color
    if typ=='AREA':dat.shape='DISK';dat.size=size
    ob=bpy.data.objects.new(name,dat);scene.collection.objects.link(ob);ob.location=loc;return ob
def aim(ob,target):ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()
world=bpy.data.worlds.new('Oasis atmosphere');world.use_nodes=True;scene.world=world
world.node_tree.nodes.get('Background').inputs[0].default_value=(.5,.64,.78,1)
world.node_tree.nodes.get('Background').inputs[1].default_value=.45
sun=light('Late afternoon sunlight','SUN',(-20,-14,35),2.8,(1,.82,.61));sun.data.angle=.13;aim(sun,(0,0,0))
fill=light('Sky softbox','AREA',(8,-10,27),1800,(.72,.86,1),25);aim(fill,(0,4,0))
rim=light('Warm western bounce','AREA',(-20,10,20),1200,(1,.65,.33),18);aim(rim,(0,4,0))
if STYLE=='cinematic':
    sun.data.energy=3.2;sun.data.angle=.065;sun.location=(-25,-7,21);aim(sun,(0,3,0))
    world.node_tree.nodes.get('Background').inputs[1].default_value=.32
    scene.view_settings.look='AgX - Medium High Contrast'
elif STYLE=='animated':
    sun.data.angle=.16;sun.data.energy=2.7
    fill.data.energy=2300
    scene.view_settings.look='AgX - Medium High Contrast'
else:sun.data.angle=.2

backdrop=cube('Studio sand backdrop',(0,0,-2.2),(2000,2000,.2),'sand')
camera_data=bpy.data.cameras.new('Delivery camera');camera=bpy.data.objects.new('Delivery camera',camera_data);scene.collection.objects.link(camera);scene.camera=camera
if STYLE=='miniature':
    camera.location=(37,-48,42);aim(camera,(0,3.7,2.0));camera_data.type='ORTHO';camera_data.ortho_scale=57
elif STYLE=='animated':
    camera.location=(31,-42,30);aim(camera,(0,3,2.8));camera_data.type='PERSP';camera_data.lens=43
else:
    camera.location=(29,-38,24);aim(camera,(0,3,3.5));camera_data.type='PERSP';camera_data.lens=42
camera_data.clip_end=500
# Camera-adjacent contact shadow and physically based lighting are rendered, not painted.
scene.render.image_settings.color_mode='RGB'
scene.render.filepath=str(OUT/'png'/f'{STYLE}{"-preview" if args.preview else ""}.png')
scene['Study']='The Spring Souk: original GoGo Arabic outdoor 3D experiment'
scene['Treatment']=STYLE
scene['Disclosure']='Original procedural Blender geometry; no image-generation replacement, no gameplay implementation.'
scene['Seed']=41
scene['Composition']='One connected souk: bakery, dyer, pottery, citrus and spices, roof library, herb garden, waterwheel and observatory.'
scene.render.fps=24
DELIVERY.mkdir(exist_ok=True)
if not args.preview:
    bpy.ops.wm.save_as_mainfile(filepath=str(DELIVERY/f'oasis-{STYLE}.blend'),compress=True)
    from bpy_extras.object_utils import world_to_camera_view
    things=[]
    for ob in scene.objects:
        if ob.type!='MESH' or ob.hide_render:continue
        corners=[world_to_camera_view(scene,camera,ob.matrix_world@Vector(v)) for v in ob.bound_box]
        if any(p.z<=0 for p in corners):continue
        xs=[p.x for p in corners];ys=[1-p.y for p in corners]
        x0=max(0,min(xs));y0=max(0,min(ys));x1=min(1,max(xs));y1=min(1,max(ys))
        if x1>x0 and y1>y0:things.append({'name':ob.name,'kind':'3D mesh','x':x0*2800,'y':y0*2100,'w':(x1-x0)*2800,'h':(y1-y0)*2100,'note':'Projected mesh bounds; visibility may be occluded.'})
    manifest={'screens':{f'{STYLE}.png':{'label':f'Spring Souk: {STYLE}','squarePx':1,'zoom':1,'camera':[0,0],'things':things}}}
    (OUT/f'things-{STYLE}.json').write_text(json.dumps(manifest))
print('SCENE_READY',STYLE,len(scene.objects),'objects',flush=True)
bpy.ops.render.render(write_still=True)
print('RENDER_COMPLETE',scene.render.filepath,flush=True)
