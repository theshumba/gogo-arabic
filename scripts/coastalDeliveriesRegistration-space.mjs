// Preserve the root evidence reserve before this namespace creates private output.
import fs from'node:fs/promises';import assert from'node:assert/strict';
export const DELIVERIES_REGISTRATION_RESERVE=1610612736;
export async function coastalDeliveriesRegistrationSpace(root){const s=await fs.statfs(root,{bigint:true}),available=s.bavail*s.bsize;assert(available>=BigInt(DELIVERIES_REGISTRATION_RESERVE),'Stop allocation below the1.5GiB root evidence reserve');return{availableBytes:available.toString(),reserveBytes:DELIVERIES_REGISTRATION_RESERVE};}
