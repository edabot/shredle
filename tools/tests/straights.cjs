// Approximate longest straight, main-piste corridor (includes collidable obstacle trees, assumes rider stays on the snow), sampled in world space.
const fs = require('fs');
const file = process.argv[2], count = +(process.argv[3] || 14), start = process.argv[4] || '2026-12-01';
const src = fs.readFileSync(file, 'utf8');
const sim = '//' + src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location = {hash:''};
const measure = new Function('seed','diff', `globalThis.SHREDLE_SEED=seed; globalThis.SHREDLE_DIFF=diff; ${sim}
const dz=20, offsets=[-.85,-.425,0,.425,.85], rows=[];
for(let u=0;u<=L;u+=dz) rows.push(offsets.map(f=>{let x=cx(u)+f*Wz(u)/cosA(u);return toW(x,u)}));
let best={distance:0,start:0,end:0}, middle={distance:0,start:0,end:0};
const obstacles=trees.filter(t=>t.obst), candidates=[];
for(let i=0;i<rows.length;i++) for(let j=i+1;j<rows.length;j++) {

 for(const a of rows[i]) for(const b of rows[j]) {
  const dist=Math.hypot(b[0]-a[0],b[1]-a[1]);
  let ok=true; const n=Math.ceil(dist/5);
  for(let k=1;k<n;k++){const t=k/n, [x,z]=toV(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);if(z<0||z>L||Math.abs(dMain(x,z))>Wz(z)-1){ok=false;break;}}
  if(ok) for(const t of obstacles){
    const vx=b[0]-a[0], vz=b[1]-a[1], f=clamp(((t.wx-a[0])*vx+(t.wz-a[1])*vz)/(dist*dist),0,1);
    if(Math.hypot(a[0]+f*vx-t.wx,a[1]+f*vz-t.wz)<0.85+0.45*t.s){ok=false;break;}
  }
  if(ok){let q={distance:Math.round(dist),start:i*dz,end:j*dz}; if(dist>best.distance)best=q;if(i*dz>=LOCK_START&&j*dz<=L-LOCK_END){ candidates.push(q); if(dist>middle.distance)middle=q; }}
 }
}
// Greedily count separate long opportunities, not overlapping variants of the same stretch.
candidates.sort((a,b)=>b.distance-a.distance); const breaks=[];
for(const q of candidates) if(q.distance>=120 && breaks.every(b=>q.end<=b.start||q.start>=b.end)) breaks.push(q);
return {best,middle,breaks,obstacles:obstacles.length,shape:valleyShape};`);
const results=[]; for(let day=0;day<count;day++){const dt=new Date(start+'T00:00:00Z');dt.setUTCDate(dt.getUTCDate()+day); const date=dt.toISOString().slice(0,10); for(let diff=0;diff<4;diff++){let r=measure(date,diff);results.push({date,diff,...r});console.log(JSON.stringify(results.at(-1)));}}
