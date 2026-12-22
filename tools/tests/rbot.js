// valley-aware test bot: aims at a point further down whichever line it is following
const fs=require('fs');const src=fs.readFileSync(process.argv[2]||'/home/claude/shredle/index.html','utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function('seed','diff','useSC','shape',`globalThis.SHREDLE_SEED=seed;globalThis.SHREDLE_DIFF=diff; if(shape) globalThis.SHREDLE_SHAPE=shape; else delete globalThis.SHREDLE_SHAPE; ${sim}
resetSim(); st.spd=3.5; let hops=0, bounces=0, lastLand=-9, wasAir=false; const inp={left:false,right:false,up:false,down:false}; let steps=0, airMax=0, bigAir=0;
const MS=[0]; for(let i=1;i<mainPts.length;i++) MS.push(MS[i-1]+Math.hypot(mainPts[i][0]-mainPts[i-1][0],mainPts[i][1]-mainPts[i-1][1]));
const sAtU=u=>{ if(u<=0) return u; let j=0; while(j<mainPts.length-2&&mainPts[j+1][1]<u) j++; const f=clamp((u-mainPts[j][1])/((mainPts[j+1][1]-mainPts[j][1])||1),0,1); return MS[j]+f*(MS[j+1]-MS[j]); };
const ptAtS=sv=>{ if(sv<=0) return [0,sv]; if(sv>=MS[MS.length-1]) return [mainPts[mainPts.length-1][0], L+(sv-MS[MS.length-1])]; let j=0; while(j<MS.length-2&&MS[j+1]<sv) j++; const f=(sv-MS[j])/((MS[j+1]-MS[j])||1); return [mainPts[j][0]+(mainPts[j+1][0]-mainPts[j][0])*f, mainPts[j][1]+(mainPts[j+1][1]-mainPts[j][1])*f]; };
let lastTh=st.th;
// Measure only the middle section, on the ground: air time and the opening jump
// would otherwise look like idle steering even though they demand different skills.
let groundTicks=0, steerTicks=0, changes=0, lastDirection=0;
let idleStart=null, longestIdle={seconds:0,start:0,end:0}, obstacleTicks=0;
const avoidedTrees=new Set();
const finishIdle=()=>{ if(idleStart){ const seconds=st.t-idleStart.t; if(seconds>longestIdle.seconds) longestIdle={seconds:+seconds.toFixed(1),start:Math.round(idleStart.u),end:Math.round(st.u)}; idleStart=null; } };
ev.land=(t)=>{ if(st.u<400) bigAir=Math.max(bigAir,t); };
const inSc=()=>shortcuts.find(s=>st.u>s.za&&st.u<s.zb&&Math.abs(dSc(s,st.v,st.u))<s.w+2&&(useSC||Math.abs(dMain(st.v,st.u))>Wz(st.u)));
const path=u=>{ const cur=inSc(); if(cur&&u<=cur.zb) return csx(cur,u); if(useSC) for(const s of shortcuts) if(u>=s.za+2&&u<=s.zb&&st.u<s.za+30) return csx(s,u); return cx(u); };
while(!st.finished && steps<120*200){ steps++;
  const look=Math.max(12,st.spd*0.9); let u2, pv2; const cur=inSc();
  if(cur || (useSC && shortcuts.some(s=>st.u+look>=s.za+2&&st.u+look<=s.zb))) { u2=st.u+look*0.8; pv2=path(u2); }
  else { const q=ptAtS(sAtU(st.u)+look); pv2=q[0]; u2=q[1]; }      // look ahead ALONG the run, not down the valley
  let [tx,tz]=toW(pv2,u2);
  let avoiding=false; const kk=Math.floor(st.u/8); for(let b=kk;b<=kk+3;b++){const a=grid.get(b); if(!a)continue; for(const t of a){ if(!t.obst) continue; const du=t.z-st.u; if(du<2||du>22) continue; const lv=st.v+(path(u2)-st.v)*du/look; if(Math.abs(lv-t.x)<2.2){ avoiding=true; if(st.u>=LOCK_START && st.u<=L-LOCK_END) avoidedTrees.add(t); [tx,tz]=toW(path(u2)+(lv>=t.x?3:-3),u2);} }}
  const turning=(st.th-lastTh)/DT; lastTh=st.th;
  const err=wrapA(Math.atan2(tx-st.x,tz-st.z)-st.th) - turning*0.22;  // allow for the turn already under way
  if(!st.air||st.airT<0.2){ inp.left=err>0.04; inp.right=err<-0.04; } else inp.left=inp.right=false;
  const eligible=!st.air && st.u>=LOCK_START && st.u<=L-LOCK_END;
  const dir=inp.left?1:inp.right?-1:0;
  if(eligible){
    groundTicks++; if(avoiding) obstacleTicks++;
    if(dir){ steerTicks++; finishIdle(); if(lastDirection && dir!==lastDirection) changes++; lastDirection=dir; }
    else if(!idleStart) idleStart={t:st.t,u:st.u};
  } else { finishIdle(); }
  step(inp,true); if(st.air&&!wasAir){ hops++; if(st.t-lastLand<0.4) bounces++; } if(!st.air&&wasAir) lastLand=st.t; wasAir=st.air; }
finishIdle(); let stopU=0, stopD=0; if(st.finished){ for(let k=0;k<120*20&&st.spd>0.05;k++) step(inp,false); stopU=st.u-L; stopD=dMain(st.v,st.u); }
return {steering:{groundSeconds:+(groundTicks*DT).toFixed(1), inputPercent:groundTicks?Math.round(100*steerTicks/groundTicks):0, directionChanges:changes, longestIdle, obstacleTargets:avoidedTrees.size, obstacleTargetSeconds:+(obstacleTicks*DT).toFixed(1)}, hops, bounces, stop:Math.round(stopU)+'m past, '+stopD.toFixed(1)+'m off-centre', t:st.finished?+st.ft.toFixed(1):'DNF', crashes:st.crashes, taken:st.taken.map(x=>x?1:0).join(''), shape:valleyShape, turn:Math.round(valleyTurn), rmin:Math.round(SPINE_RMIN), nsc:shortcuts.length, nk:kickers.length, sin:SINUOSITY, big:+bigAir.toFixed(2), saves:shortcuts.map(s=>Math.round(s.saves)).join('/')};`);
module.exports=run;
if(require.main===module){
  const seeds=process.argv.slice(3).length?process.argv.slice(3):['2026-12-07','2026-12-08','2026-12-09','2026-12-10'];
  for(const sd of seeds) for(const d of [0,1,2,3]){ const a=run(sd,d,false), b=run(sd,d,true);
    console.log(sd,'d'+d,(a.shape+' '+a.turn+'°').padEnd(16),'Rmin',String(a.rmin).padEnd(5),'sc',a.nsc,'kick',a.nk,'| main',a.t,'crash',a.crashes,'| shortcuts',b.t,'crash',b.crashes,'taken',b.taken,'| big air',a.big+'s','| saves',a.saves,'| stop',a.stop,'| hops',a.hops,'bounces',a.bounces, '| steering main',JSON.stringify(a.steering), '| steering shortcuts',JSON.stringify(b.steering)); }
}
