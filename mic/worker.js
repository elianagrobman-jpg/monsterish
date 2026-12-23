/* Listens for one word. Runs only on this device: the recording is never sent or stored. */
importScripts('ort.wasm.min.js','words.js');
const base=new URL('./',location.href).href; ort.env.wasm.numThreads=1; ort.env.wasm.wasmPaths=base; ort.env.logLevel='error';
let E,D; const ID=Object.keys(EAR), G={}; ID.forEach((k,i)=>{ const n=EAR[k][0].length; (G[n]=G[n]||[]).push(i); });
const SPEED=1.15, V=32768; /* children sound closer to the adults the model knows when slowed a little */
async function get(files){ const size=files.map(()=>0), have=files.map(()=>0), out=[];
  await Promise.all(files.map(async(f,i)=>{ const r=await fetch(base+f); if(!r.ok) throw Error(f); size[i]=+r.headers.get('content-length')||0; const rd=r.body.getReader(), ch=[]; for(;;){ const {done,value}=await rd.read(); if(done) break; ch.push(value); have[i]+=value.length; } const u=new Uint8Array(have[i]); let o=0; for(const c of ch){u.set(c,o);o+=c.length} out[i]=u; })); return out; }
function resample(x,from){ const to=16000*SPEED, st=from/to, cut=Math.min(1,to/from), H=16, n=Math.floor(x.length/st), y=new Float32Array(n), W=Math.ceil(H/cut);
  for(let i=0;i<n;i++){ const c=i*st, a=Math.max(0,Math.ceil(c-W)), b=Math.min(x.length-1,Math.floor(c+W)); let s=0; for(let j=a;j<=b;j++){ const d=j-c, p=Math.PI*d*cut; s+=x[j]*(d?Math.sin(p)/p:1)*cut*(.5+.5*Math.cos(Math.PI*d/W)); } y[i]=s; } return y; }
const lse=(a,o)=>{ let m=-1e9; for(let i=0;i<V;i++) if(a[o+i]>m) m=a[o+i]; let s=0; for(let i=0;i<V;i++) s+=Math.exp(a[o+i]-m); return [m+Math.log(s),m]; };
async function score(pcm,rate,id){ let x=resample(pcm,rate), pk=1e-4; for(const v of x) pk=Math.max(pk,Math.abs(v)); const a=new Float32Array(x.length+8000); for(let i=0;i<x.length;i++) a[i+4000]=x[i]/pk*.7;
  const h=(await E.run({input_values:new ort.Tensor('float32',a,[1,a.length])})).last_hidden_state||0; const L=h.dims[1], hd=h.data, S=new Float32Array(ID.length);
  for(const n in G){ const g=G[n], T=+n+1, ids=new BigInt64Array(g.length*T), H=new Float32Array(g.length*hd.length);
    g.forEach((w,r)=>{ ids[r*T]=1n; EAR[ID[w]][0].forEach((t,k)=>ids[r*T+k+1]=BigInt(t)); H.set(hd,r*hd.length); });
    const o=await D.run({input_ids:new ort.Tensor('int64',ids,[g.length,T]),encoder_hidden_states:new ort.Tensor('float32',H,[g.length,L,288])},['logits']), q=o.logits.data; let first=null;
    g.forEach((w,r)=>{ const tk=[...EAR[ID[w]][0],2]; let s=0; tk.forEach((t,k)=>{ const at=(r*T+k)*V; const z=k?lse(q,at)[0]:(first=first||lse(q,at))[0]; s+=q[at+t]-z; }); S[w]=s; }); o.logits.dispose&&o.logits.dispose(); }
  let free=0; const f=[1]; for(let k=0;k<10;k++){ const o=await D.run({input_ids:new ort.Tensor('int64',BigInt64Array.from(f.map(BigInt)),[1,f.length]),encoder_hidden_states:h},['logits']), q=o.logits.data, at=(f.length-1)*V, [z,m]=lse(q,at); let b=0; for(let i=0;i<V;i++) if(q[at+i]===m){b=i;break} free+=m-z; f.push(b); if(b===2) break; }
  const B=ID.map((k,i)=>S[i]-.3*EAR[k][1]), t=ID.indexOf(id); let b=0; B.forEach((v,i)=>{ if(v>B[b]) b=i; }); return {gap:B[b]-B[t],free:free-S[t],best:ID[b]}; }
onmessage=async e=>{ const m=e.data; try{
  if(m.load){ const [a,b]=await get(['enc.onnx','dec.onnx']); const o={executionProviders:['wasm'],graphOptimizationLevel:'all'}; E=await ort.InferenceSession.create(a,o); D=await ort.InferenceSession.create(b,o); await score(new Float32Array(8000),16000,ID[0]); postMessage({ready:1}); }
  else { const t=performance.now(); let r=null; for(const p of m.parts){ const s=await score(p,m.rate,m.id); if(!r||s.gap<r.gap||(s.gap===r.gap&&s.free<r.free)) r=s; } r.n=m.n; r.ms=Math.round(performance.now()-t); postMessage(r); }
 }catch(x){ postMessage({n:m.n,error:String(x&&x.message||x)}); } };
