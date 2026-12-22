// Probe no-input coasting from states reached by the normal rider bot.
// Usage: node tools/tests/boring-bot.cjs index.html 2026-11-15 [difficulty 0-3] [main|shortcuts]
const fs = require('fs'), path = require('path'), Module = require('module');
const botPath = path.join(__dirname, 'rbot.js');
let source = fs.readFileSync(botPath, 'utf8');
const before = 'let lastTh=st.th;';
const setup = `let lastTh=st.th;
let boringBest=null, boringCandidates=[], nextProbe=LOCK_START+20, probes=0;
const noInput={left:false,right:false,up:false,down:false,boost:false,indy:false,weddle:false,melon:false,stalefish:false};
function probeCoast() {
  const original=st, savedHint=spHint, savedEvents={...ev}, brushTimes=trees.map(t=>t.brushT);
  st=JSON.parse(JSON.stringify(original)); let contact=false;
  for(const key of Object.keys(ev)) ev[key]=()=>{};
  ev.crash=()=>{contact=true;}; ev.brush=()=>{contact=true;}; ev.reset=()=>{contact=true;};
  const from={u:st.u,t:st.t,x:st.x,z:st.z}, startCrashes=st.crashes;
  let distance=0, groundTicks=0, reason='time limit', validTicks=0, endU=st.u;
  for(let i=0;i<120*30;i++) {
    const x=st.x,z=st.z; step(noInput,true);
    const onMain=Math.abs(dMain(st.v,st.u))<=Wz(st.u);
    const onBranch=shortcuts.some(s=>st.u>=s.za && st.u<=s.zb && Math.abs(dSc(s,st.v,st.u))<=s.w);
    if(contact || st.crashes>startCrashes) {reason='obstacle or crash';break;}
    if(!onMain&&!onBranch) {reason='left course';break;}
    if(st.spd<3) {reason='slowed below 3 m/s';break;}
    if(!st.air) {distance+=Math.hypot(st.x-x,st.z-z); groundTicks++;} validTicks++; endU=st.u;
    if(st.finished || st.u>=L-LOCK_END) {reason='finish approach';break;}
  }
  const result={start:Math.round(from.u),end:Math.round(endU),seconds:+(groundTicks*DT).toFixed(2),distance:Math.round(distance),airborneSeconds:+((validTicks-groundTicks)*DT).toFixed(2),reason,step:steps,ticks:validTicks};
  if(groundTicks) boringCandidates.push(result);
  if(!boringBest || result.seconds>boringBest.seconds) boringBest=result;
  probes++; st=original; spHint=savedHint; Object.assign(ev,savedEvents); trees.forEach((t,i)=>{ if(brushTimes[i]===undefined) delete t.brushT; else t.brushT=brushTimes[i]; });
}`;
const probe = `if(!coastPlan && st.u>=nextProbe && st.u<L-LOCK_END && !st.air && st.spd>=3 && !st.crash) { probeCoast(); nextProbe=st.u+20; }
  if(coastPlan && steps>=coastPlan.step && steps<coastPlan.step+coastPlan.ticks) Object.assign(inp,noInput);
  step(inp,true); if(st.air`;
if(!source.includes(before)||!source.includes('  step(inp,true); if(st.air')||!source.includes('return {steering:{')) throw Error('Rider bot structure changed');
source=source.replace("new Function('seed','diff','useSC','shape',","new Function('seed','diff','useSC','shape','coastPlan',").replace(before,setup).replace('  step(inp,true); if(st.air',probe).replace('return {steering:{','return {boring:{best:boringBest,probes,candidates:boringCandidates},steering:{');
const m=new Module(botPath,module);m.filename=botPath;m.paths=Module._nodeModulePaths(path.dirname(botPath));m._compile(source,botPath);
const date=process.argv[3]||'2026-11-15', diff=Number(process.argv[4]??3), route=process.argv[5]||'shortcuts';
if(![0,1,2,3].includes(diff)||!['main','shortcuts'].includes(route)) throw Error('Difficulty must be 0–3 and route main or shortcuts');
const search=m.exports(date,diff,route==='shortcuts');
const candidates=search.boring.candidates.sort((a,b)=>b.seconds-a.seconds);
let best=null, completed=null, checked=0;
for(const plan of candidates) {
  checked++; const trial=m.exports(date,diff,route==='shortcuts',null,plan);
  if(trial.t!=='DNF' && trial.crashes===0) {best=plan;completed=trial;break;}
}
if(best) { delete best.step; delete best.ticks; }
console.log(JSON.stringify({date,difficulty:diff,route,best,probes:search.boring.probes,checked,botTime:completed?.t??null,botCrashes:completed?.crashes??null, status:best?'zero-crash finish':'no zero-crash finish found'},null,2));
