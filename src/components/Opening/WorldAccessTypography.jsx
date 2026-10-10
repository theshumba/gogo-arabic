import React from 'react';import {worldAccessFontFace,WORLD_ACCESS_FONT} from '../../data/opening/worldAccessTypography.js';
// Register only after root copies the hash-pinned font and OFL alongside its offline content package.
export default function WorldAccessTypography({children,base='/',registered=false}){return <div style={registered?{'--world-access-font':"'"+WORLD_ACCESS_FONT.family+"', serif"}:undefined}>{registered&&<style>{worldAccessFontFace(base)}</style>}{children}</div>;}
