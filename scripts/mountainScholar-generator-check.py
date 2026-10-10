"""Exercise compiled and source art metadata privately, with no production writes."""
from pathlib import Path
from PIL import Image
import copy,hashlib,importlib.util,json
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'.local/complete-game-evidence/mountainScholar-generator'
def main():
    spec=importlib.util.spec_from_file_location('mountainScholar_art',ROOT/'scripts/mountainScholar-art.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
    data=json.loads((ROOT/'public/assets/opening/placements.json').read_text());protected={str(p):hashlib.sha256(p.read_bytes()).hexdigest() for p in (ROOT/'public/assets/opening').rglob('*') if p.is_file()}
    OUT.mkdir(parents=True,exist_ok=True);m.generate(data,OUT);m.build_ground(data,OUT)
    for stage in ('closed','open'):assert Image.open(OUT/('mountain-scholar-folio-'+stage+'.png')).size==(32,24)
    assert Image.open(OUT/'ground-mountainscholarroom.png').size==(512,416)
    source=copy.deepcopy(data)
    for meta in source['assets'].values():meta.pop('path',None)
    m.generate(source,OUT/'source')
    for stage in ('closed','open'):assert Image.open(OUT/('mountain-scholar-folio-'+stage+'.png')).tobytes()==Image.open(OUT/'source'/('mountain-scholar-folio-'+stage+'.png')).tobytes()
    rejected=[]
    for field,value in [('w',33),('h',25),('original','scripts/other.py'),('path','assets/opening/wrong.png'),('path',None),('unexpected',True)]:
        invalid=copy.deepcopy(data);invalid['assets']['mountain-scholar-folio-closed'][field]=value
        try:m.generate(invalid,OUT/'malformed')
        except AssertionError:rejected.append(field)
        else:raise AssertionError('Accepted malformed '+field)
    for field in ('w','h','original'):
        invalid=copy.deepcopy(data);del invalid['assets']['mountain-scholar-folio-closed'][field]
        try:m.generate(invalid,OUT/'malformed')
        except AssertionError:rejected.append('missing-'+field)
        else:raise AssertionError('Accepted missing '+field)
    assert all(hashlib.sha256(Path(p).read_bytes()).hexdigest()==digest for p,digest in protected.items()),'Production art changed during this private check'
    result={'compiledMetadataAccepted':True,'optionalPathSourcePixelsIdentical':True,'rejectedMalformedCases':rejected,'productionFilesUnchanged':len(protected),'productionWrites':0,'privateOutput':str(OUT)}
    (OUT/'result.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result))
if __name__=='__main__':main()
