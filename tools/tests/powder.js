const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function(`globalThis.SHREDLE_SEED='2026-12-11';globalThis.SHREDLE_DIFF=3; ${sim}
resetSim(); let resets=0, at=null; ev.reset=()=>{ resets++; if(at===null) at=st.t; };
const u=600, x=cx(u)+(Wz(u)+9)/cosA(u); [st.x,st.z]=toW(x,u); syncUV(); st.y=h(st.v,st.u); st.th=phiAt(u)+1.2; st.spd=6; st.t=5;
const inp={left:false,right:false,up:false,down:false,boost:false};
for(let f=0;f<120*3;f++) step(inp,true);
return 'resets '+resets+' after '+(at-5).toFixed(2)+'s, back on run dM '+dMain(st.v,st.u).toFixed(1)+' W '+Wz(st.u).toFixed(1);`);
console.log(run());
