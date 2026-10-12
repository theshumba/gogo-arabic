"""Declared byte recipes only, no graph compilation, media generation or application."""
import difflib, hashlib

def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()

def once(text, before, after):
    if text.count(before) != 1:
        raise AssertionError('Sparse source anchor must be unique: '+before[:80])
    return text.replace(before, after, 1)

def compose(ordinary, ending, native, kind):
    a, b = ordinary.splitlines(True), ending.splitlines(True)
    changes=[(i,j,b[k:l]) for tag,i,j,k,l in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes() if tag!='equal']
    rows=[]
    for i,j,lines in changes:
        old, new=''.join(a[i:j]), ''.join(lines)
        if not old:
            if i==0: native=new+native
            else:
                anchor=''.join(a[max(0,i-1):i])
                # Ending's guarded enter travels through the finite gate, before any input/commit.
                if kind=='scene' and anchor=='  enter(id, position) {\n': anchor='  enter(id,position) {\n'
                if kind=='scene' and anchor=="      if (command === 'freeze') { this.frozen = true; this.walker.path = []; }\n": anchor="      if (command === 'freeze') { this.frozen = true; if(this.walker)this.walker.path = []; }\n"
                native=once(native,anchor,anchor+new)
            mode='exact-insertion'
        elif old in native:
            native=once(native,old,new);mode='exact-replacement'
        elif kind=='scene' and 'const projected = Boolean(' in old:
            # Native preload is intentionally empty; its exact pack includes the authored art.
            if '  preload() {this.loadFailed=false;}' not in native: raise AssertionError('Native finite preload required')
            mode='finite-pack-replaces-eager-preload'
        elif kind=='world' and 'const names = {' in old:
            target=next(line for line in native.splitlines(True) if 'const names = {' in line)
            if '...COASTAL_BOATYARD_NAMES' not in target: raise AssertionError('Retained six Boatyard destinations required')
            if '...COASTAL_BOATYARD_NAMES' in new: raise AssertionError('Unexpected duplicate spread')
            new=new.replace('const names = {','const names = {...COASTAL_BOATYARD_NAMES,',1)
            native=once(native,target,new);mode='exact-independent-menu-composition'
        else: raise AssertionError('Undeclared conflicting Ending/native source span '+str((kind,i,j)))
        rows.append({'before':old,'after':new,'beforeSHA256':digest(old),'afterSHA256':digest(new),'mode':mode})
    if kind=='scene':
        anchor='    const keys=[];\n'
        added='    if(COASTAL_PLAYER_INTEGRATION_IDS[id])keys.push("opening:table");\n'
        native=once(native,anchor,anchor+added)
        rows.append({'before':anchor,'after':anchor+added,'mode':'retained-streaming-dynamic-carry-picture'})
    return native, rows
