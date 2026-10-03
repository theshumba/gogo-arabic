"""Correct the studio backdrop and overlapping banks in delivered source scenes."""
import bpy
from pathlib import Path
out=Path(__file__).resolve().parent
delivery=Path('/Users/theshumba/Desktop/GoGo-3D-Oasis-Experiment')
for style in ['animated','miniature','cinematic']:
    bpy.ops.wm.open_mainfile(filepath=str(delivery/f'oasis-{style}.blend'))
    ob=bpy.data.objects['Studio sand backdrop'];ob.scale.x=2000;ob.scale.y=2000
    bank=bpy.data.objects['East canal bank'];bank.location.y=3.6;bank.scale.y=25.9/31
    bpy.context.preferences.filepaths.save_version=0
    prefs=bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type='METAL';prefs.get_devices()
    for d in prefs.devices:d.use=d.type=='METAL'
    bpy.context.scene.cycles.device='GPU'
    bpy.context.scene.render.filepath=str(out/'png'/f'{style}.png')
    bpy.ops.wm.save_as_mainfile(filepath=str(delivery/f'oasis-{style}.blend'),compress=True)
    bpy.ops.render.render(write_still=True)
    print('FINAL_RENDER',style,flush=True)
