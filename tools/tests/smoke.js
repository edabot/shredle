globalThis.window=globalThis;
const fs=require('fs');const js=fs.readFileSync('/tmp/g.js','utf8');
const U=()=>{const f=function(){};return new Proxy(f,{get:(t,k)=>k===Symbol.toPrimitive?(()=>0):k==='then'?undefined:(k==='classList'?{add(){},remove(){},contains:()=>true}:k==='style'?{}:U()),set:()=>true,apply:()=>U(),construct:()=>U()});};
let frames=0;
globalThis.THREE=U(); globalThis.document={getElementById:()=>U(),createElement:()=>U(),querySelectorAll:()=>[],activeElement:null,execCommand:()=>true};
globalThis.devicePixelRatio=1;globalThis.innerWidth=800;globalThis.innerHeight=600;
globalThis.addEventListener=()=>{};globalThis.matchMedia=()=>({matches:false});
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
globalThis.requestAnimationFrame=(cb)=>{ if(frames++<5) 0&&setTimeout(()=>cb(16*frames),0); };
globalThis.navigator={};globalThis.location={hash:"#black",reload(){}};
const patched=js.replace("reset(); showTitle(); requestAnimationFrame(frame);","reset(); showTitle(); requestAnimationFrame(frame); start(); state='run'; for(let i=0;i<120*70&&!st.finished;i++){step(input,true);} console.log('sim ok finished',st.finished, st.ft.toFixed(1)); frame(1000); st.ft=61.2; st.taken=[true,false,true]; ev.finish(); showResults(rec.best,true); console.log(shareText(rec.best)); showTitle();");
try{ eval(patched); setTimeout(()=>console.log('frames ran',frames),200);}catch(e){console.log('ERR',e.stack.split('\n').slice(0,3).join('\n'))}
