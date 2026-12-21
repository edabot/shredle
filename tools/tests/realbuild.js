globalThis.window=globalThis;
const THREE=require('/tmp/t/node_modules/three/build/three.js');
const src=require('fs').readFileSync('/home/claude/shredle/index.html','utf8');
const js=src.split('<script>').pop().split('</script>')[0];
const noop=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?(()=>0):k==='then'?undefined:noop,apply:()=>noop,construct:()=>noop,set:()=>true});
const ctx2d={fillRect(){},strokeRect(){},fillText(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},fill(){},createLinearGradient(){return {addColorStop(){}}},arc(){},stroke(){},createRadialGradient(){return {addColorStop(){}}},set fillStyle(v){},set strokeStyle(v){},set font(v){},set textAlign(v){},set textBaseline(v){},set lineWidth(v){}};
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>true},addEventListener(){},appendChild(){},querySelector(){return el()},insertAdjacentHTML(){},querySelectorAll:()=>[],getContext:()=>ctx2d,width:0,height:0,set textContent(v){},set innerHTML(v){},firstChild:{nodeValue:''},focus(){},blur(){}});
globalThis.document={getElementById:el,createElement:el,querySelectorAll:()=>[]};
THREE.WebGLRenderer=function(){return {setPixelRatio(){},setSize(){},render(){},shadowMap:{},capabilities:{getMaxAnisotropy:()=>1},outputEncoding:0}};
globalThis.THREE=THREE; globalThis.innerWidth=800; globalThis.innerHeight=600; globalThis.devicePixelRatio=1;
globalThis.addEventListener=()=>{}; globalThis.matchMedia=()=>({matches:false}); globalThis.localStorage={getItem:()=>null,setItem(){}}; globalThis.navigator={};
globalThis.location={hash:process.argv[2]||'',reload(){}}; let frames=0; globalThis.requestAnimationFrame=cb=>{ if(frames++<3) cb(16*frames); };
globalThis.performance={now:()=>Date.now()};
const patched=js.replace("reset(); showTitle(); requestAnimationFrame(frame);",
 "reset(); showTitle(); start(); state='run'; requestAnimationFrame(frame); const UU=+(process.argv[3]||900); [st.x,st.z]=toW(cx(UU),UU); syncUV(); setRel(0); st.y=h(st.v,st.u); st.spd=20; prevS.x=st.x; prevS.z=st.z; prevS.y=st.y; prevS.th=st.th; for(let f=0;f<30;f++) frame(1000+f*16);  let nan=0; scene.traverse(o=>{ if(o.isMesh&&o.geometry&&o.geometry.attributes.position){ const a=o.geometry.attributes.position.array; for(let i=0;i<a.length;i++) if(!isFinite(a[i])){nan++;break;} } }); console.log('shape',valleyShape,'| meshes with bad vertices:',nan,'| rider at u',st.u.toFixed(0),'world',st.x.toFixed(0),st.z.toFixed(0),'| camera',camera.position.toArray().map(v=>v.toFixed(0)).join(','),'| camera-to-rider',Math.hypot(camera.position.x-st.x,camera.position.z-st.z).toFixed(1),'m','| valley heading',(phiAt(st.u)*57.3).toFixed(0),'deg, rider heading',(st.th*57.3).toFixed(0),'deg, camera yaw',(camYaw*57.3).toFixed(0),'deg');");
try { (0,eval)(patched); } catch(e) { console.log('ERROR', e.stack.split('\n').slice(0,4).join('\n')); }
