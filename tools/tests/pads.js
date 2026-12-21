const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function('seed','d',`globalThis.SHREDLE_SEED=seed;globalThis.SHREDLE_DIFF=d; globalThis.__rej={}; ${sim}
return boostPads.map(b=>'z'+b.z1+'-'+(b.z2|0)+' save '+b.saved.toFixed(0)+'m B@'+b.B[1].toFixed(1)).join(' | ')+'  (L '+(L|0)+')';`);
const t0=Date.now();
for (const sd of process.argv.slice(3)) for (const d of [0,3]) console.log(sd,d,run(sd,d));
console.log('ms per course', (Date.now()-t0)/(2*(process.argv.length-3)));
