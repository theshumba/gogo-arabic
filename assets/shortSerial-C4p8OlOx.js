import{L as R}from"./RevampWorld-DNeblV6O.js";const W=([c,o])=>({ar:c,en:o});function A(c){return c.trim().split(`
`).map((o,f)=>{const[w,...M]=o.split("|");if(+w!==f+1)throw Error("Missing row "+(f+1));return M})}function B({id:c,teller:o,world:f,parts:w,summaries:M,prepare:N}){const l=w.flatMap(m=>m.trim().split(`

`)).map((m,a)=>{const[g,...s]=m.split(`
`).map(i=>i.split("|")),r=a+1,e=c+":"+r;if(+g[0]!==r||s.length!==11)throw Error("Incomplete reading "+e);const h=s.slice(0,3).map(W),b=s.slice(9).map(([i,n,d,k])=>({ar:i,en:n,after:d,meaning:k})),u=R([1,1,1,1,0,0,0,0,r%2],e);function t([i,n,d,k,I,q,L],v,P="What happened?"){const E=[{ar:d,en:k},{ar:I,en:q}];return u[v]&&E.reverse(),{ar:i,en:n,answer:d,choices:E,hint:L,page:Math.floor(v/3),task:P}}const{tasks:p,...x}=N({i:a,pages:h,number:r,night:e,reply:t});if(p.length!==3)throw Error("Missing activities "+e);const y=p.flatMap((i,n)=>[t(s[3+2*n],3*n),t(s[4+2*n],3*n+1),i]);return{id:e,world:f,teller:o,listener:o,number:r,title:g[1],pages:h,questions:y,keepsakes:b,...x}});for(const m of M.trim().split(`

`)){const[a,...g]=m.split(`
`);l[+a-1].recap=g.map(s=>{const[r,e,h]=s.split("|"),b=r.split(" ").map(u=>{const[t,p]=u.split(".").map(Number);if(t>+a||t<+a-5||!l[t-1]?.pages[p-1])throw Error("Invalid summary reference "+u);return{citation:"Night "+t+" · "+l[t-1].title+" · Page "+p,line:l[t-1].pages[p-1]}});return{ar:e,en:h,evidence:b}})}return l}export{W as l,A as o,B as t};
