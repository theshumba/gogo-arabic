"""Bounded read-only parsing of actual public Playwright trace bytes. No browser or replay."""
import hashlib
import json
import pathlib
import sys
import zipfile

def inspect_trace(file, expected_point=None):
    file = pathlib.Path(file)
    assert file.is_file() and not file.is_symlink()
    raw = file.read_bytes()
    assert 0 < len(raw) <= 8388608
    with zipfile.ZipFile(file) as archive:
        assert sorted(archive.namelist()) == ['trace.network', 'trace.stacks', 'trace.trace']
        assert all(info.file_size <= 33554432 for info in archive.infolist())
        records = [json.loads(line) for line in archive.read('trace.trace').decode().splitlines()]
    contexts = [row for row in records if row.get('type') == 'context-options']
    assert len(contexts) == 1 and contexts[0]['browserName'] == 'firefox'
    assert contexts[0]['playwrightVersion'] == '1.60.0'
    assert contexts[0]['options']['viewport'] == {'width':390,'height':844}
    assert not any(row.get('type') in ['frame-snapshot', 'screencast-frame', 'resource-snapshot'] for row in records)
    inputs = [row for row in records if row.get('type') == 'before' and row.get('method') in ['click','dblclick','tap','dispatchEvent','mouseClick','mouseDown','mouseUp']]
    assert len(inputs) == 1, 'Exactly one original trusted canvas locator action in this trace'
    call = inputs[0]
    assert call['class'] == 'Frame' and call['method'] == 'click'
    params = call['params']
    assert params['selector'] == '[aria-label="Opening world"] canvas:visible'
    assert params['strict'] is True and params['timeout'] == 1500
    assert params.get('force', False) is False and params.get('trial', False) is False
    if expected_point is not None:
        assert params['position'] == expected_point
    ends = [row for row in records if row.get('type') == 'after' and row.get('callId') == call['callId']]
    assert len(ends) == 1 and ends[0]['endTime'] >= call['startTime']
    assert ends[0].get('error') is None, 'An actual failed traced target remains a failed diagnostic'
    return {'schemaVersion':1,'readOnlyActualTraceBytes':True,'parsedTraceOnlyNeverWhole':True,'file':str(file),'sha256':hashlib.sha256(raw).hexdigest(),'bytes':len(raw),'inputCalls':1,'method':'Frame.click','canvasSelector':params['selector'],'strict':params['strict'],'timeout':params['timeout'],'force':False,'position':params['position'],'actualCallId':call['callId'],'callStartMonotonicMilliseconds':call['startTime'],'callEndMonotonicMilliseconds':ends[0]['endTime'],'pageId':call['pageId'],'noSnapshotsScreenshotsOrSources':True,'actualWholeAcceptance':False}

if __name__ == '__main__':
    assert len(sys.argv) in [2,3]
    print(json.dumps(inspect_trace(sys.argv[1], json.loads(sys.argv[2]) if len(sys.argv) == 3 else None), separators=(',',':')))
