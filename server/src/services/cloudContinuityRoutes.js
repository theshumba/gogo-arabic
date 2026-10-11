import {cloudContinuityBackend,cloudContinuityHandlers} from './cloudContinuityBackend.js';
import {cloudContinuityLimits,cloudContinuityBytes} from '../../../src/services/cloudContinuityPolicy.js';
// Inject the project's actual Router/auth/CSRF/rate limiter. Does not create a second server.
export function cloudContinuityRoutes({Router,authenticate,validateCsrfToken,apiLimiter,repository,validateSave}){
 const router=Router();router.use(apiLimiter,authenticate,validateCsrfToken);
 router.use((req,res,next)=>{if(req.method==='POST'&&cloudContinuityBytes(JSON.stringify(req.body||{}))>cloudContinuityLimits.payloadBytes+4096)return res.status(413).json({success:false,message:'Cloud snapshot exceeds the bounded request limit.'});next();});
 const unavailable=(_req,res)=>res.status(503).json({success:false,message:'Cloud continuity requires a configured durable service and account setup.'});
 const h=repository&&validateSave?cloudContinuityHandlers(cloudContinuityBackend({repository,validateSave})):{push:unavailable,pull:unavailable,list:unavailable};
 router.post('/push',h.push);router.get('/pull',h.pull);router.get('/list',h.list);return router;
}
