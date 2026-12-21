const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function('useB',`globalThis.SHREDLE_SEED='2026-12-11';globalThis.SHREDLE_DIFF=3; ${sim}
resetSim(); let on=0; ev.boostOn=()=>on++; const u=600; [st.x,st.z]=toW(cx(u),u); syncUV(); st.y=h(st.v,st.u); st.th=phiAt(u); setRel(0); st.spd=15; st.t=5; st.charges=1;
const inp={left:false,right:false,up:false,down:false,boost:false}; const sp=[];
for(let f=0;f<120*6;f++){ inp.boost = useB && f>=10 && f<14; step(inp,true); if(f%120==0) sp.push(st.spd.toFixed(1)); }
return 'boost '+useB+' on '+on+' charges '+st.charges+' speeds '+sp.join(' ')+' u '+st.u.toFixed(0);`);
console.log(run(false)); console.log(run(true));
