const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function('seed',`globalThis.SHREDLE_SEED=seed;globalThis.SHREDLE_DIFF=3; ${sim}
const res=[];
for(const s of shortcuts){ for(let z=s.za-30;z<s.za+120;z+=1){ const xs=[cx(z),csx(s,Math.max(z,s.za))]; const lo=Math.min(...xs)-25, hi=Math.max(...xs)+25;
  for(let x=lo;x<=hi;x+=1){ const inMain=Math.abs(dMain(x,z))<Wz(z)+6, inSc=z>=s.za&&Math.abs(dSc(s,x,z))<s.w+4; if(!inMain&&!inSc) continue;
    // curvature along the fall line (z) and across (x): convex = negative
    const c=(h(x,z+2)-2*h(x,z)+h(x,z-2))/4, cxv=(h(x+2,z)-2*h(x,z)+h(x-2,z))/4;
    const k=Math.min(c, cxv); if(k<-0.12) res.push({flav:s.flav,za:Math.round(s.za),z:Math.round(z),dz:Math.round(z-s.za),dM:+dMain(x,z).toFixed(1),W:+Wz(z).toFixed(1),dS:z>=s.za?+dSc(s,x,z).toFixed(1):null,c:+c.toFixed(2),cx:+cxv.toFixed(2),kick:kick(x,z)>0}); }}}
res.sort((a,b)=>Math.min(a.c,a.cx)-Math.min(b.c,b.cx)); return JSON.stringify(res.filter(r=>!r.kick).slice(0,12));`);
console.log(run(process.argv[3]));
