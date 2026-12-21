const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function('key','frames','spf',`globalThis.SHREDLE_SEED='2026-12-10';globalThis.SHREDLE_DIFF=3; ${sim}
resetSim(); let res=null; ev.land=(t,i,tr)=>{ if(res===null) res=tr===undefined?'plain':tr===null?'crooked':(tr.perfect?'PERFECT':'ok'); };
const inp={left:false,right:false,up:false,down:false};
// put the rider high in the air over the main run with plenty of hang time
const u=400; [st.x,st.z]=toW(cx(u),u); syncUV(); setRel(0); st.spd=18; st.air=true; st.airT=0.5; st.y=h(st.v,st.u)+14; st.vy=4; st.t=5; latchKeys(inp);
let f=0; while(st.air && f<2000){ inp[key]= f>=3 && f<3+frames; for(let k=0;k<spf;k++) step(inp,true); f++; }
const fl=st.flip; return res;`);
const key=process.argv[3], spf=+process.argv[4];
const out=[]; for(let n=+process.argv[5]; n<=+process.argv[6]; n++){ out.push(n+':'+run(key,n,spf)); } console.log(key,'steps/frame',spf,out.join(' '));
