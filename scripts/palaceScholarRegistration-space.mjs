import fs from'node:fs/promises';
export async function palaceScholarRegistrationSpace(root=process.cwd(),extra=0){const s=await fs.statfs(root,{bigint:true}),free=s.bavail*s.bsize;if(free<1610612736n+BigInt(extra))throw Error('Stop before consuming the 1.5 GiB evidence reserve');return Number(free);}
