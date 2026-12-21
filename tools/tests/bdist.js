const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function('seed','d',`globalThis.SHREDLE_SEED=seed;globalThis.SHREDLE_DIFF=d; ${sim};
return boostPads.map(b=>{ const [lx,lz]=toW(b.k.x,b.k.z), [bx,bz]=toV(b.B[0],b.B[2]); return 'lip→B '+Math.hypot(b.B[0]-lx,b.B[2]-lz).toFixed(1)+'m, '+(b.B[1]-0.9-h(bx,bz)).toFixed(1)+'m up'; }).join(' | ');`);
let n=0; for (const sd of process.argv.slice(3)) for (const d of [0,3]) { const r=run(sd,d); n+=r.split('|').length; console.log(sd,d,r); }
