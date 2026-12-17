import{A as R}from"./RevampWorld-ycgloZsk.js";const W=([c,o])=>({ar:c,en:o});function B(c){return c.trim().split(`
`).map((o,f)=>{const[w,...M]=o.split("|");if(+w!==f+1)throw Error("Missing row "+(f+1));return M})}function C({id:c,teller:o,world:f,parts:w,summaries:M,prepare:N}){const l=w.flatMap(m=>m.trim().split(`

`)).map((m,a)=>{const[g,...r]=m.split(`
`).map(i=>i.split("|")),s=a+1,e=c+":"+s;if(+g[0]!==s||r.length!==11)throw Error("Incomplete reading "+e);const h=r.slice(0,3).map(W),b=r.slice(9).map(([i,n,d,k])=>({ar:i,en:n,after:d,meaning:k})),u=R([1,1,1,1,0,0,0,0,s%2],e);function t([i,n,d,k,I,q,A],v,P="What happened?"){const E=[{ar:d,en:k},{ar:I,en:q}];return u[v]&&E.reverse(),{ar:i,en:n,answer:d,choices:E,hint:A,page:Math.floor(v/3),task:P}}const{tasks:p,...x}=N({i:a,pages:h,number:s,night:e,reply:t});if(p.length!==3)throw Error("Missing activities "+e);const y=p.flatMap((i,n)=>[t(r[3+2*n],3*n),t(r[4+2*n],3*n+1),i]);return{id:e,world:f,teller:o,listener:o,number:s,title:g[1],pages:h,questions:y,keepsakes:b,...x}});for(const m of M.trim().split(`

`)){const[a,...g]=m.split(`
`);l[+a-1].recap=g.map(r=>{const[s,e,h]=r.split("|"),b=s.split(" ").map(u=>{const[t,p]=u.split(".").map(Number);if(t>+a||t<+a-5||!l[t-1]?.pages[p-1])throw Error("Invalid summary reference "+u);return{citation:"Night "+t+" · "+l[t-1].title+" · Page "+p,line:l[t-1].pages[p-1]}});return{ar:e,en:h,evidence:b}})}return l}export{B as o,C as t};
