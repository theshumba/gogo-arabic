"""Rebuild review bounds from the delivered editable files, without rendering."""
import bpy,json
from pathlib import Path
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
base=Path(__file__).resolve().parent
delivery=Path('/Users/theshumba/Desktop/GoGo-3D-Oasis-Experiment')
manifest={'screens':{}}
for style in ['animated','miniature','cinematic']:
    bpy.ops.wm.open_mainfile(filepath=str(delivery/f'oasis-{style}.blend'))
    bpy.context.view_layer.update()
    scene=bpy.context.scene;camera=scene.camera;things=[]
    for ob in scene.objects:
        if ob.type!='MESH' or ob.hide_render:continue
        if ob.name in ['Studio sand backdrop','Oasis earth foundation']:continue
        points=[world_to_camera_view(scene,camera,ob.matrix_world@Vector(v)) for v in ob.bound_box]
        if any(p.z<=0 for p in points):continue
        x0=max(0,min(p.x for p in points));x1=min(1,max(p.x for p in points))
        y0=max(0,min(1-p.y for p in points));y1=min(1,max(1-p.y for p in points))
        if x1>x0 and y1>y0:things.append({'name':ob.name,'kind':'3D mesh','x':x0*2800,'y':y0*2100,'w':(x1-x0)*2800,'h':(y1-y0)*2100,'note':'Projected mesh bounds; visibility may be occluded.'})
    manifest['screens'][style+'.png']={'label':'Spring Souk: '+style,'squarePx':1,'zoom':1,'camera':[0,0],'things':things}
    print(style,len(scene.objects),'objects',len(things),'projected bounds',flush=True)
(base/'things.json').write_text(json.dumps(manifest))
