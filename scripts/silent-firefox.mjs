// Owner requested silent background development. This affects disposable runs,
// leaving the game's controls and the owner's browser/audio settings unchanged.
// Installed Firefox greprefs.js declares media.volume_scale as a string pref.
export function silentFirefoxPrefs(extra={}) {
  return {...extra,'media.volume_scale':'0.0'};
}

export async function silenceFirefoxPage(page) {
  await page.addInitScript(()=>{
    const play=HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play=function(...args){
      this.muted=true;
      this.volume=0;
      return play.apply(this,args);
    };
    // Keep actual media decoding and ended events, with zero WebAudio output.
    const connect=globalThis.AudioNode?.prototype.connect;
    if(connect)AudioNode.prototype.connect=function(destination,...args){
      if(destination===this.context.destination){
        const gain=this.context.createGain();
        gain.gain.value=0;
        connect.call(gain,destination);
        return connect.call(this,gain,...args);
      }
      return connect.call(this,destination,...args);
    };
  });
}
