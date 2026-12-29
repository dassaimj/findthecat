const $=id=>document.getElementById(id),cv=$('c'),x=cv.getContext('2d');
let W,H,D,G=null,sound=true,ac,last=0,touch=null;
function size(){D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0)}
addEventListener('resize',size);size();
const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const R=()=>clamp(Math.min(W,H)*.2,62,110);
