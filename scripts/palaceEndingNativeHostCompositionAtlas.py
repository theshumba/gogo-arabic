"""Read-only atlas prefix comparison. It never renders, saves pixels or admits a player."""
import sys,pathlib,json,hashlib
from PIL import Image
def compare(before,after):
    before,after=pathlib.Path(before),pathlib.Path(after)
    b,a=before.read_bytes(),after.read_bytes()
    with Image.open(before)as old,Image.open(after)as new:
        old.load();new.load()
        assert old.size==(256,285*24)and new.size==(256,286*24)
        oldPixels=old.convert('RGBA').tobytes();newPixels=new.convert('RGBA').crop((0,0,256,285*24)).tobytes()
        assert oldPixels==newPixels,'All285 earlier cast rows must remain pixel-exact'
    assert before.read_bytes()==b and after.read_bytes()==a
    return{'schemaVersion':1,'artifactComparisonOnly':True,'actualPlayerAcceptance':False,'actualEndingPlayed':False,'beforeSHA256':hashlib.sha256(b).hexdigest(),'afterSHA256':hashlib.sha256(a).hexdigest(),'originalPrefixRows':285,'originalPrefixPixelsExact':True,'originalPrefixPixelSHA256':hashlib.sha256(oldPixels).hexdigest(),'rawInputBytesUnchanged':True,'atlasRows':286,'published':False}
if __name__=='__main__':
    assert len(sys.argv)==3
    print(json.dumps(compare(sys.argv[1],sys.argv[2])))
