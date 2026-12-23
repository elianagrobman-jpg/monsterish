/* Sound: recorded English voice, spoken Hebrew, synthesised effects, music */
const Snd={ ctx:null, out:null, buf:{}, raw:null, cur:null, set:{sfx:1,music:1,he:1,silly:1}, heReady:null, tts:null, loaded:0 };
Snd.init=()=>{ if(!Snd.ctx){ const C=window.AudioContext||window.webkitAudioContext; if(!C) return; try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){}
  Snd.ctx=new C(); Snd.out=Snd.ctx.createDynamicsCompressor(); Snd.out.connect(Snd.ctx.destination);
  Snd.fx=Snd.ctx.createGain(); Snd.fx.gain.value=.5; Snd.fx.connect(Snd.out); Snd.mus=Snd.ctx.createGain(); Snd.mus.gain.value=.0; Snd.mus.connect(Snd.out); Snd.vo=Snd.ctx.createGain(); Snd.vo.gain.value=1.5; Snd.vo.connect(Snd.out); }
 if(Snd.ctx.state!=='running') Snd.ctx.resume().catch(()=>{}); };
/* iPhones only unlock sound on a finished tap, so listen to those too */
['pointerdown','touchend','click','keydown'].forEach(k=>addEventListener(k,Snd.init,true));
document.addEventListener('visibilitychange',()=>{ if(!Snd.ctx) return; if(document.hidden){ Snd.stop(); Snd.ctx.suspend().catch(()=>{}); } else Snd.ctx.resume().catch(()=>{}); });

/* voice.mp3 is every clip back to back; VOICE maps id -> [offset, length] in bytes */
Snd.load=async on=>{ try{ const r=await fetch('voice.mp3'); if(!r.ok) throw 0; const rd=r.body.getReader(), all=new Uint8Array(VOICE_SIZE); let n=0; for(;;){ const {done,value}=await rd.read(); if(done) break; if(n+value.length>VOICE_SIZE) throw 0; all.set(value,n); n+=value.length; on&&on(n/VOICE_SIZE); } if(n!==VOICE_SIZE) throw 0; Snd.raw=all.buffer; }catch(e){ Snd.raw=null; } Snd.loaded=1; };
const enText=id=>{ if(D.lines[id]) return D.lines[id][1]; const k=id[0],r=id.slice(2),w=D.word[r]; return k==='M'?(D.mon[r]||{}).en:w?{w:w.en,m:w.meet,q:w.ask,b:w.boss}[k]:''; };
Snd.get=async id=>{ if(Snd.buf[id]) return Snd.buf[id]; const v=VOICE[id]; if(!v||!Snd.raw||!Snd.ctx) return null;
  const b=await new Promise((ok,no)=>{ const p=Snd.ctx.decodeAudioData(Snd.raw.slice(v[0],v[0]+v[1]),ok,no); p&&p.catch&&p.catch(()=>{}); }).catch(()=>null); if(b) Snd.buf[id]=b; return b; };
Snd.stop=()=>{ const c=Snd.cur; Snd.cur=null; if(c){ try{c.stop()}catch(e){} } };
/* resolves when finished, stopped or impossible */
Snd.say=(id,rate=1)=>{ Snd.stop(); Snd.duck(1); return new Promise(res=>{ let fin=0; const h={stop:()=>end()}; Snd.cur=h; const end=()=>{ if(fin) return; fin=1; if(h.s) try{h.s.stop()}catch(e){} if(h.t) clearTimeout(h.t); if(h.u) speechSynthesis.cancel(); if(Snd.cur===h){Snd.cur=null;Snd.duck(0)} document.body.classList.remove('talking'); res(); };
  document.body.classList.add('talking'); if(Snd.mute){ h.t=setTimeout(end,Snd.mute); return; }
  Snd.get(id).then(b=>{ if(fin) return; if(!b){ const t=enText(id); if(self.speechSynthesis&&t&&!Snd.mute){ const u=h.u=new SpeechSynthesisUtterance(t); u.lang='en-US'; u.rate=.8; u.onend=u.onerror=end; speechSynthesis.speak(u); h.t=setTimeout(end,1500+t.length*110); } else h.t=setTimeout(end,900); return; }
   const s=h.s=Snd.ctx.createBufferSource(); s.buffer=b; s.playbackRate.value=rate; s.connect(Snd.vo); s.onended=end; s.start(); h.t=setTimeout(end,b.duration/rate*1000+500); }); }); };

/* he.mp3 holds every Hebrew sentence, recorded; HEV maps the sentence -> [offset, length] in bytes.
   The device's own Hebrew voice is never used: a sentence with no recording is only shown. */
Snd.loadHe=async()=>{ try{ const r=await fetch('he.mp3'); if(!r.ok) throw 0; const b=await r.arrayBuffer(); if(b.byteLength!==HEV_SIZE) throw 0; Snd.heRaw=b; }catch(e){ Snd.heRaw=null; } };
Snd.he=async txt=>{ const v=HEV[txt]; if(!Snd.set.he||Snd.mute||!v||!Snd.heRaw||!Snd.ctx) return; Snd.stop(); Snd.duck(1); const h={}; let done; const fin=new Promise(r=>done=r); h.stop=()=>{ if(h.x) return; h.x=1; clearTimeout(h.t); if(h.s) try{h.s.stop()}catch(e){} if(Snd.cur===h){Snd.cur=null;Snd.duck(0)} done(); }; Snd.cur=h; h.t=setTimeout(h.stop,12000);
  Snd.ctx.decodeAudioData(Snd.heRaw.slice(v[0],v[0]+v[1])).then(b=>{ if(h.x) return; const s=h.s=Snd.ctx.createBufferSource(); s.buffer=b; s.connect(Snd.vo); s.onended=h.stop; s.start(); }).catch(h.stop); return fin; };
Snd.hasHe=()=>!!Snd.heRaw;
Snd.duck=on=>{ if(Snd.ctx) Snd.mus.gain.setTargetAtTime(Snd.set.music&&Snd.playing?(on?.035:.1):0,Snd.ctx.currentTime,.15); };

/* effects */
const fx=(()=>{ const T=()=>Snd.ctx.currentTime;
 const osc=(type,f0,f1,d,vol=.4,at=0,dest)=>{ const o=Snd.ctx.createOscillator(),g=Snd.ctx.createGain(),t=T()+at; o.type=type; o.frequency.setValueAtTime(f0,t); if(f1!==f0) o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.008); g.gain.exponentialRampToValueAtTime(.001,t+d); o.connect(g).connect(dest||Snd.fx); o.start(t); o.stop(t+d+.03); return o; };
 let nb; const noise=(d,f0,f1,vol=.4,at=0,q=1,type='bandpass')=>{ if(!nb){ nb=Snd.ctx.createBuffer(1,Snd.ctx.sampleRate*2,Snd.ctx.sampleRate); const a=nb.getChannelData(0); for(let i=0;i<a.length;i++) a[i]=Math.random()*2-1; } const s=Snd.ctx.createBufferSource(),f=Snd.ctx.createBiquadFilter(),g=Snd.ctx.createGain(),t=T()+at; s.buffer=nb; s.loop=true; f.type=type; f.Q.value=q; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(f1,t+d); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+d); s.connect(f).connect(g).connect(Snd.fx); s.start(t,Math.random()); s.stop(t+d+.03); };
 const rude=(base,d,lp,wob)=>{ const c=Snd.ctx,o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),t=T(); o.type='sawtooth'; f.type='lowpass'; f.frequency.value=lp; f.Q.value=5; let x=0; o.frequency.setValueAtTime(base,t); while(x<d){ x+=.03+Math.random()*.04; o.frequency.linearRampToValueAtTime(base*(1-wob/2+Math.random()*wob)*(1-.35*x/d),t+x); g.gain.linearRampToValueAtTime(.25+Math.random()*.6,t+x); } g.gain.linearRampToValueAtTime(0,t+d+.06); o.connect(f).connect(g).connect(Snd.fx); o.start(t); o.stop(t+d+.1); };
 const mel=(ns,step,type='triangle',v=.3)=>ns.forEach((n,i)=>n&&osc(type,n,n,step*1.8,v,i*step));
 const S={ pop:()=>osc('sine',420,1100,.09,.6), tap:()=>osc('triangle',620,520,.05,.3), tick:()=>osc('square',1400,1400,.02,.08), boing:()=>{ const o=osc('sine',160,520,.35,.5); o.frequency.setValueAtTime(160,T()); for(let i=1;i<8;i++) o.frequency.linearRampToValueAtTime(i%2?460-i*20:220,T()+i*.045); },
  fart:()=>Snd.set.silly?rude(80+Math.random()*60,.35+Math.random()*.5,420,.7):S.boing(), burp:()=>Snd.set.silly?rude(105,.6,900,.35):S.boing(), grumble:()=>rude(55,.8,260,.6),
  creak:()=>{ for(let i=0;i<14;i++) osc('sawtooth',260+i*22+Math.random()*40,240+i*20,.05,.09,i*.055+Math.random()*.02); }, boo:()=>{ osc('sine',300,620,.5,.4); osc('sine',620,240,.7,.4,.45); osc('triangle',306,630,.5,.15); },
  whimper:()=>[0,.25,.5].forEach(a=>osc('sine',700,480,.2,.25,a)), knock:()=>[0,.22,.44].forEach(a=>{osc('sine',190,90,.1,.9,a);noise(.05,900,400,.4,a)}), knock1:()=>{osc('sine',190,90,.1,.9);noise(.05,900,400,.4)}, stomp:()=>[0,.4].forEach(a=>osc('sine',110,35,.3,1,a)),
  munch:()=>[0,.17,.34].forEach(a=>noise(.1,1800,600,.6,a,2)), splat:()=>{ noise(.25,1400,180,.9,0,1,'lowpass'); osc('sine',240,60,.2,.6); }, whoosh:()=>noise(.3,400,2600,.4,0,1.5), coin:()=>{osc('square',988,988,.07,.14);osc('square',1319,1319,.28,.14,.07)},
  ok:()=>mel([523,659,784],.08), no:()=>{ osc('triangle',300,220,.18,.35); osc('triangle',220,150,.28,.35,.17); }, win:()=>mel([523,523,523,698,0,659,698,880,1047],.11,'square',.13), chime:()=>mel([1319,988,784,1047],.16,'sine',.25), crack:()=>[0,.05,.12].forEach(a=>noise(.04,3000,1200,.8,a,3)),
  magic:()=>mel([523,659,784,1047,1319,1568,2093],.06,'sine',.25), bell:()=>{ [1,2.4,3.8].forEach((m,i)=>osc('sine',880*m,880*m,1/(i+1),.3/(i+1))); }, thunder:()=>noise(1.6,300,50,1.2,0,.5,'lowpass'), giggle:()=>[0,.1,.2,.3,.4].forEach((a,i)=>osc('triangle',700+i%2*160,900+i%2*160,.08,.3,a)), bark:()=>[0,.22].forEach(a=>{osc('sawtooth',320,150,.12,.4,a);noise(.08,800,400,.4,a)}),
  snore:()=>rude(60,1,200,.3), claw:()=>osc('sawtooth',90,130,.5,.12), clap:()=>[0,.2,.4].forEach(a=>noise(.06,1600,1100,.9,a,1)) };
 return (n)=>{ if(!Snd.ctx||!Snd.set.sfx||Snd.mute||Snd.ctx.state!=='running') return; try{(S[n]||S.pop)()}catch(e){} };
})();

/* a sneaky pizzicato loop in D minor */
Snd.music=on=>{ if(!Snd.ctx) return; Snd.playing=on&&Snd.set.music&&!Snd.mute; Snd.duck(0); clearInterval(Snd.tm); if(!Snd.playing) return;
 const bass=[38,0,45,0,38,0,45,0,43,0,50,0,45,0,49,0], A=[[62,0,65,0,69,0,68,69,0,65,0,62,0,0,0,0],[67,0,70,0,74,0,73,74,0,69,0,67,0,64,61,0],[62,0,65,69,0,74,0,72,70,0,69,0,65,0,64,0],[61,0,64,0,69,67,0,64,62,0,0,62,62,0,0,0]]; const hz=m=>440*2**((m-69)/12); let i=0,next=Snd.ctx.currentTime+.1;
 const pl=(f,t,d,v,ty)=>{ const o=Snd.ctx.createOscillator(),g=Snd.ctx.createGain(); o.type=ty; o.frequency.value=f; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+d); o.connect(g).connect(Snd.mus); o.start(t); o.stop(t+d); };
 Snd.tm=setInterval(()=>{ if(Snd.ctx.state!=='running') return; if(next<Snd.ctx.currentTime) next=Snd.ctx.currentTime+.05; while(next<Snd.ctx.currentTime+.35){ const s=i%16,b=(i/16|0)%8; if(bass[s]) pl(hz(bass[s]),next,.3,.9,'triangle'); if(b>1){ const n=A[(b-2)%4][s]; if(n) pl(hz(n+(b>5?12:0)),next,.22,.5,'triangle'); } if(s%4===2) pl(1900,next,.03,.12,'square'); next+=.17; i++; } },110); };
