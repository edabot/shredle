const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function('plan',`globalThis.SHREDLE_SEED='2026-12-10';globalThis.SHREDLE_DIFF=3; ${sim}
resetSim(); let res=null; const inp={left:false,right:false,up:false,down:false};
const u=400; [st.x,st.z]=toW(cx(u),u); syncUV(); setRel(0); st.spd=18; st.air=true; st.airT=0.5; st.y=h(st.v,st.u)+14; st.vy=4; st.t=5; latchKeys(inp); st.spinDir=st.flipDir=0; st.dirty=false;
let pre=0; ev.land=(t,i,tr)=>{ if(res===null) res={tr, gain:+(st.spd/pre).toFixed(3)}; };
let f=0; globalThis.__land=null; while(st.air && f<2000){ for(const k of ['up','down','left','right']) inp[k]=false; for(const [k,a,b] of plan) if(f>=a&&f<b) inp[k]=true; pre=st.spd; step(inp,true); step(inp,true); f++; }
res && (res.frames=f); return JSON.stringify(res);`);
// find when this drop lands, then end the flip just before it
const probe=run([]);
console.log('clean perfect  ', run([['down',3,60]]));
console.log('clean ok       ', run([['down',3,62]]));
console.log('reversed, perf ', run([['down',3,64],['up',70,74]]));

const L=JSON.parse(probe).frames; console.log('lands at frame',L);
console.log('tight perfect  ', run([['down',L-58,L-1]]));
console.log('tight reversed ', run([['down',L-62,L-6],['up',L-5,L-2]]));
console.log('early perfect  ', run([['down',L-80,L-23]]));
