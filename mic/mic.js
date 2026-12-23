/* The microphone: hears one word at a time and checks it on the device. Nothing is recorded to a file or sent. */
const Mic=self.Mic={ st:'off', w:null, n:0, cb:{}, stream:null,
 can:()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&self.Worker&&self.WebAssembly&&self.isSecureContext),
 /* the button always shows when the phone has a microphone. If the word check cannot run, hearing a voice is enough ('heard') */
 no:0, ready:()=>!!(P&&P.set.mic)&&Mic.can()&&!Mic.no,
 load(){ if(Mic.st!=='off'||!Mic.can()) return; Mic.st='loading'; let w; const bad=()=>{ Mic.st='failed'; for(const k in Mic.cb) Mic.cb[k](null); Mic.cb={}; try{w&&w.terminate()}catch(e){} };
  /* the page fetches every file and hands it to the worker: some phones do not let a worker fetch for itself */
  const get=(f,t)=>fetch('mic/'+f).then(r=>{ if(!r.ok) throw Error(f); return t?r.text():r.arrayBuffer(); }), js=x=>URL.createObjectURL(new Blob(x,{type:'text/javascript'}));
  Promise.all([get('ort.wasm.min.js',1),get('words.js',1),get('worker.js',1),get('ort-wasm-simd-threaded.mjs',1),get('ort-wasm-simd-threaded.wasm'),get('enc.onnx'),get('dec.onnx')]).then(([o,k,c,m,wasm,enc,dec])=>{
  w=Mic.w=new Worker(js([o,'\n',k,'\n',c])); w.onerror=bad; w.onmessage=e=>{ const m=e.data; if(m.ready) Mic.st='ready'; else if(m.error&&!m.n){ Mic.err=m.error; bad(); } else { const f=Mic.cb[m.n]; delete Mic.cb[m.n]; f&&f(m.error?null:m); } }; w.postMessage({load:1,mjs:js([m]),wasm,enc,dec},[wasm,enc,dec]); }).catch(e=>{ Mic.err=String(e); bad(); }); },
 warm(){ return new Promise(r=>{ const t0=Date.now(), i=setInterval(()=>{ if(Mic.st!=='loading'||Date.now()-t0>7000){ clearInterval(i); r(Mic.st==='ready'); } },100); }); },
 check(parts,rate,id){ return new Promise(r=>{ const n=++Mic.n; const t=setTimeout(()=>{ delete Mic.cb[n]; r(null); },15000); Mic.cb[n]=m=>{clearTimeout(t);r(m)}; Mic.w.postMessage({parts,rate,id,n}); }); },
 /* o: tries so far, live() still on this screen, level(0..1), thinking(). Answers ok, no, heard (a voice, word not checked), quiet, denied or error */
 async listen(id,o){ let s,src,sp; const ses=t=>{ try{ if(navigator.audioSession) navigator.audioSession.type=t; }catch(e){} };
  const music=Snd.playing; Snd.stop(); Snd.music(false); ses('play-and-record');
  const close=()=>{ try{sp&&(sp.onaudioprocess=null,sp.disconnect());src&&src.disconnect()}catch(e){} s&&s.getTracks().forEach(t=>t.stop()); ses('playback'); if(o.live()&&music) Snd.music(true); };
  const bad=e=>/NotAllowed|Security|Permission/.test(e.name); try{ s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true,channelCount:1}}).catch(e=>{ if(bad(e)) throw e; return navigator.mediaDevices.getUserMedia({audio:true}); }); }catch(e){ close(); Mic.why=e.name+': '+e.message; return bad(e)?'denied':'error'; }
  if(!o.live()){ close(); return 'error'; } let parts,rate;
  try{ const C=Snd.ctx; if(C.state!=='running') await C.resume(); rate=C.sampleRate; src=C.createMediaStreamSource(s); sp=C.createScriptProcessor(2048,1,1); const mute=C.createGain(); mute.gain.value=0;
   parts=await new Promise(done=>{ const B=2048/rate, ch=[], lv=[]; let on=0,last=-1,first=-1; const end=v=>{ clearInterval(iv); sp.onaudioprocess=null; done(v); }; const t0=performance.now();
    const iv=setInterval(()=>{ if(!o.live()) end(null); else if(performance.now()-t0>9000) end(first<0?[]:cut()); },250);
    const cut=()=>{ const pad=Math.ceil(.16/B), seg=[]; let a=-1,z=-1; for(let i=0;i<lv.length;i++) if(lv[i].v){ if(a<0) a=i; else if((i-z)*B>.4){ seg.push([a,z]); a=i; } z=i; } if(a>=0) seg.push([a,z]);
      const get=(x,y)=>{ x=Math.max(0,x-pad); y=Math.min(ch.length-1,y+pad); y=Math.min(y,x+Math.ceil(3/B)); const f=new Float32Array((y-x+1)*2048); for(let i=x;i<=y;i++) f.set(ch[i],(i-x)*2048); return f; };
      const big=seg.filter(q=>(q[1]-q[0]+1)*B>=.09); if(!big.length) return []; const out=[get(big[0][0],big[big.length-1][1])]; if(big.length>1) out.push(get(...big[big.length-1])); return out; };
    sp.onaudioprocess=e=>{ const d=new Float32Array(e.inputBuffer.getChannelData(0)); let r=0; for(const v of d) r+=v*v; r=Math.sqrt(r/d.length); ch.push(d); const quiet=lv.map(x=>x.r).sort((a,b)=>a-b)[Math.floor(lv.length*.15)]??r; const v=lv.length>2&&r>Math.max(.012,Math.min(quiet,.03)*3); lv.push({r,v}); o.level(Math.min(1,r*9));
     const i=lv.length-1; if(v){ on++; last=i; if(first<0) first=i; } const T=i*B; if(on*B>=.09&&(i-last)*B>.75) end(cut()); else if(on*B<.09&&T>5.5) end([]); else if(T>6.5) end(cut()); };
    src.connect(sp); sp.connect(mute); mute.connect(C.destination); }); }catch(e){ close(); Mic.why=String(e); return 'error'; }
  close(); if(!parts) return 'error'; if(!parts.length) return 'quiet'; o.thinking(); if(!await Mic.warm()) return 'heard'; const m=await Mic.check(parts,rate,id); if(!m) return 'heard'; Mic.last=m;
  return m.gap<=(o.tries?4:3)&&m.free<=(o.tries?12:10)?'ok':'no'; } };
