import{runPalacePublic}from'./palaceScholarPublicFirefox.mjs';
await runPalacePublic({namespace:'palaceEnding',profile:process.env.GOGO_PROFILE||'reader',dir:process.env.GOGO_PALACE_ENDING_PREDECESSOR,upstream:process.env.GOGO_PALACE_ENDING_PUBLIC_UPSTREAM||'http://127.0.0.1:3167/gogo-arabic'});
