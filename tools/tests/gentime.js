const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const sim='//'+src.split('//#SIM-START')[1].split('//#SIM-END')[0];
globalThis.location={hash:''};
const run=new Function('seed','d',`globalThis.SHREDLE_SEED=seed;globalThis.SHREDLE_DIFF=d; ${sim}; return 1;`);
const t0=Date.now(); for (const sd of ['2026-12-10','2026-12-11','2027-06-01']) for (const d of [0,3]) run(sd,d); console.log('ms per course',(Date.now()-t0)/6);
