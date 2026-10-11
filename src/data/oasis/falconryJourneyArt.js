export const FALCONRY_JOURNEY_ART_STATUS={sourceOnly:true,suitableReviewedFalconEstablished:false,privateOriginalStudy:true,ownerReview:'pending',nativeArtistReview:'pending',animalCareExpertReview:'pending',releaseReady:false,delivered:false};
export const FALCONRY_JOURNEY_PALETTE={outline:'#292830',back:'#5f514a',wing:'#826b57',feather:'#b89a74',breast:'#dfcba7',beak:'#d4ac54',eye:'#191b24',glove:'#694b38',stitch:'#ab865e',paper:'#ded0aa',ink:'#4c5354'};
// Separate hand-authored native study. Never import any of the52 rejected animal originals.
export const FALCONRY_JOURNEY_BIRD=[
 '................','.....oo.........','....owwboo......','....wEEbbko.....','....wbbbo.......','.....wbo........','....owwbo.......','...owwfbbo......','...wwfffbo......','..owwwffbbo.....','..owwwwfbbo.....','...wwwwfbo......','....oooggo......','.....oggo.......','....ogggo.......','................'];
export const FALCONRY_JOURNEY_PIXEL_KEY={o:'outline',w:'wing',b:'breast',f:'feather',k:'beak',E:'eye',g:'glove'};
export const FALCONRY_JOURNEY_GRIPS=Object.fromEntries(['up','down','left','right'].map(dir=>[dir,[0,1,2,3].map(frame=>({frame,x:dir==='left'?-10:dir==='right'?10:dir==='up'?-8:8,y:0,layer:dir==='up'?'behind':'front',nativeW:16,nativeH:16}))]));
export const falconryJourneyHeldAnchor=(pose,frame)=>{const a=FALCONRY_JOURNEY_GRIPS[pose?.dir]?.[frame%4];return a?{x:Math.round(pose.x*16)+a.x,y:Math.round(pose.y*16)-8+a.y,depth:Math.round(pose.y*16)+16+(a.layer==='behind'?-2:2),asset:'falconryJourney-held-'+pose.dir,...a}:null;};
