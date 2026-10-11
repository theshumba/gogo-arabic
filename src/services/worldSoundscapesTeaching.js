// Environmental failures cannot earn evidence or change the native model promise.
const quietly=fn=>{try{return fn?.();}catch{return undefined;}};
export function createWorldSoundscapesTeaching(model,resolveMixer){
 const releases=new Set();
 return {
  play(id){
   const mixer=quietly(resolveMixer);quietly(()=>mixer?.refresh?.());
   const lease=quietly(()=>mixer?.beginVoice?.(id)),release=typeof lease==='function'?lease:()=>{};
   let closed=false;const done=()=>{if(closed)return;closed=true;releases.delete(done);quietly(()=>mixer?.refresh?.());quietly(release);};releases.add(done);
   try{return Promise.resolve(model.play(id)).then(value=>{done();return value;},error=>{done();throw error;});}catch(error){done();return Promise.reject(error);}
  },
  stop(){try{return model.stop();}finally{for(const done of [...releases])done();}},
  destroy(){return this.stop();},
 };
}
