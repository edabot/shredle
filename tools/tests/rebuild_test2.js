const THREE=require('/tmp/t/node_modules/three/build/three.js');
const src=require('fs').readFileSync('/home/claude/shredle/index.html','utf8');
const js=src.split('<script>').pop().split('</script>')[0];
const ctx2d={fillRect(){},strokeRect(){},fillText(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},fill(){},createLinearGradient(){return {addColorStop(){}}},arc(){},stroke(){},createRadialGradient(){return {addColorStop(){}}}};
const els={}; const el=(id)=>{ if(id&&els[id]) return els[id]; const e={id,style:{},classList:{add(){},remove(){},contains:()=>true},addEventListener(){},appendChild(){},querySelector(){return el()},insertAdjacentHTML(){},querySelectorAll:()=>[],getContext:()=>ctx2d,width:0,height:0,textContent:'',innerHTML:'',firstChild:{nodeValue:''},focus(){},blur(){}}; if(id) els[id]=e; return e; };
let renderers=0;
globalThis.window=globalThis;
globalThis.document={getElementById:el,createElement:(t)=>t==='script'?{set textContent(v){this.code=v},get textContent(){return this.code}}:el(),querySelectorAll:()=>[],body:{appendChild(sc){ (0,eval)(sc.code); }}};
THREE.WebGLRenderer=function(){renderers++; return {setPixelRatio(){},setSize(){},render(){},shadowMap:{},capabilities:{getMaxAnisotropy:()=>1}}};
globalThis.THREE=THREE; globalThis.innerWidth=800; globalThis.innerHeight=600; globalThis.devicePixelRatio=1;
let listeners=0; globalThis.addEventListener=()=>{listeners++}; globalThis.matchMedia=()=>({matches:false}); globalThis.localStorage={getItem:()=>null,setItem(){}}; globalThis.navigator={};
globalThis.location={hash:'#green',pathname:'/',search:'',reload(){ console.log('RELOAD CALLED (should not happen)'); }}; globalThis.history={replaceState(a,b,u){ location.hash=u.startsWith('#')?u:''; }};
globalThis.performance={now:()=>Date.now()}; globalThis.setTimeout=(f)=>f();
const rafQ=[]; globalThis.requestAnimationFrame=cb=>rafQ.push(cb);
const probe=';globalThis.__probe={shape:valleyShape, diff:D.name, live, frameFn:frame, gen:GEN};';
(0,eval)(js.replace(/}\s*};\s*window.__shredleBoot\(\);\s*$/, probe+'}};\nwindow.__shredleBoot();'));
const first=globalThis.__probe; console.log('build 1:', first.diff, '|', first.shape, '| generation', first.gen);
// pick double black in the dropdown
const sel=els['diffSel']; if(!sel||!sel.onchange) { console.log('no dropdown handler found'); process.exit(1); }
sel.onchange({target:{value:'3'}});
const second=globalThis.__probe; console.log('build 2:', second.diff, '|', second.shape, '| generation', second.gen);
console.log('old build still live?', first.live(), '| new build live?', second.live(), '| renderers created:', renderers, '| address now:', location.hash||'(none)');
let ran=0; const q=rafQ.splice(0); for(const cb of q){ try{ cb(1000); ran++; }catch(e){ console.log('frame error', e.message); } }
console.log('queued frames run without error:', ran);
