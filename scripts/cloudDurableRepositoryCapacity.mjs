import fs from 'node:fs/promises';
// Actual disk capacity, never synthetic allowance. Reserve belongs to root's live journey evidence.
export async function cloudDurableRepositoryCapacity(){const s=await fs.statfs(process.cwd()),availableBytes=s.bavail*s.bsize,reserveBytes=1.5*1024*1024*1024;if(availableBytes<reserveBytes)throw Error('Stop owned allocations: live reader evidence reserve is below 1.5 GiB.');return{availableBytes,reserveBytes,actualFilesystem:true};}
