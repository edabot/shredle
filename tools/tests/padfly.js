const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function('seed','d','spd',`globalThis.SHREDLE_SEED=seed;globalThis.SHREDLE_DIFF=d; ${sim}
const out=[];
for (let i=0;i<boostPads.length;i++){ const b=boostPads[i], k=b.k; resetSim(); let picks=0, crashes=[], land=null; ev.pickup=()=>picks++; ev.crash=c=>crashes.push(c); const lands=[]; ev.land=(t)=>{ lands.push([+t.toFixed(2), Math.round(st.u), +dMain(st.v,st.u).toFixed(1)]); if(st.u>k.z) land=1; };
  const sa=Math.sin(k.ang), ca=Math.cos(k.ang), x0=k.x-sa*(k.len+4), z0=k.z-ca*(k.len+4);
  const [X0,Z0]=toW(x0,z0), [X1,Z1]=toW(k.x,k.z); st.x=X0; st.z=Z0; syncUV(); st.y=h(st.v,st.u); st.th=Math.atan2(X1-X0,Z1-Z0); st.spd=spd; st.t=5; st.air=false; st.vy=spd*(h(x0+sa*0.5,z0+ca*0.5)-h(x0,z0))/0.5; st.u0=st.u;
  const inp={left:false,right:false,up:false,down:false,boost:false};
  for (let f=0; f<120*8 && !land; f++){ step(inp,true); }
  out.push('pad'+i+' z'+k.z.toFixed(0)+' ht '+k.ht+' picks '+picks+' crashes '+crashes.join(',')+' lands '+JSON.stringify(lands)+' kick?'+kick(k.x-sa*2,k.z-ca*2).toFixed(2)+' startdM '+dMain(x0,z0).toFixed(1)+' charges '+st.charges);
}
return out.join('\\n');`);
for (const sd of process.argv.slice(3)) for (const v of [17,20,23]) console.log(sd,'v',v,'\n'+run(sd,3,v));
