/* Core: helpers, saved progress, screen control, shared level frame */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)], shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const I={ back:'<svg viewBox="0 0 24 24"><path d="M5 12H19M13 6l6 6-6 6"/></svg>', ear:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 010 7M19 6a8.500 8.500 0 010 12"/></svg>', help:'<svg viewBox="0 0 24 24"><path d="M8 8.500a4 4 0 118 .5c0 2.500-4 3-4 5.500M12 19v.2"/></svg>', gear:'<svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.300"/><circle cx="9" cy="17" r="2.300"/></svg>', check:'<svg viewBox="0 0 24 24"><path d="M5 13l5 5L20 6"/></svg>', lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>', lens:'<svg viewBox="0 0 48 48"><circle cx="20" cy="20" r="14" fill="#bfeaff" stroke="#5a3a1a" stroke-width="5"/><path d="M31 31L43 43" stroke="#5a3a1a" stroke-width="8" stroke-linecap="round"/><path d="M12 18q2-6 8-7" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>', home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/></svg>', shuffle:'<svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 0112-5l2 2M19 4v5h-5M19 12a7 7 0 01-12 5l-2-2M5 20v-5h5"/></svg>' };

/* ---------- saved progress ---------- */
const KEY='monsterish1';
const Store={ d:{profiles:{},cur:null}, db:null, uid:null, t:{} };
try{ const r=JSON.parse(localStorage.getItem(KEY)); if(r&&r.profiles) Store.d=r; }catch(e){}
let P=null; // current player
const VER='5.1';
const DEF={he:1,sfx:1,music:1,silly:1,scare:1,mic:1,unlock:0,limit:20};
const newPlayer=(name,look)=>({id:'p'+Date.now().toString(36)+rnd(1296).toString(36),name,look,bones:0,stars:{},words:{},letters:{},stories:{},mons:[],acc:[],wear:[],log:{},plays:{},made:null,daily:'',set:{...DEF},updated:Date.now()});
function save(){ if(!P) return; P.updated=Date.now(); Store.d.profiles[P.id]=P; persist(P.id); }
function persist(id){ try{localStorage.setItem(KEY,JSON.stringify(Store.d))}catch(e){} clearTimeout(Store.t[id]); Store.t[id]=setTimeout(()=>push(id),2500); }
let chain=Promise.resolve();
function push(id){ if(!Store.db) return; const v=JSON.parse(JSON.stringify(Store.d.profiles[id]||null)); if(v) chain=chain.then(()=>Store.db.doc(`data/users/${Store.uid}/${id}`).set(v)).catch(()=>{}); }
function merge(a,b){ if(!a) return b; if(!b) return a; if(a.deleted||b.deleted) return a.deleted?a:b; const [n,o]=a.updated>=b.updated?[a,b]:[b,a]; const r={...o,...n};
 r.stars={...o.stars}; for(const k in n.stars) r.stars[k]=Math.max(n.stars[k],r.stars[k]||0);
 r.words={...o.words}; for(const k in n.words) if(!r.words[k]||n.words[k].t>=r.words[k].t) r.words[k]=n.words[k];
 r.letters={...o.letters,...n.letters}; r.stories={...o.stories,...n.stories}; r.log={...o.log,...n.log}; r.mons=[...new Set([...n.mons,...o.mons])]; r.acc=[...new Set([...n.acc,...o.acc])]; return r; }
async function cloud(){ if(!(self.claude&&claude.use)) return; try{ const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]); if(!db||!user) return; const uid=await user.id(); if(!uid) return;
  const s=await db.collection('data/users/'+uid).get(); if(s.metadata&&s.metadata.fromCache&&!s.docs.length) return;
  Store.uid=uid; const seen={}; s.docs.forEach(x=>{ const v=JSON.parse(JSON.stringify(x.data())); const id=v.id; if(!id||!/^p[a-z0-9]+$/.test(id)) return; seen[id]=v.updated; Store.d.profiles[id]=merge(Store.d.profiles[id],v); });
  if(P){ const m=Store.d.profiles[P.id]; if(m&&!m.deleted&&m!==P) P=Object.assign(P,m), Store.d.profiles[P.id]=P; }
  Store.db=db; try{localStorage.setItem(KEY,JSON.stringify(Store.d))}catch(e){}
  for(const id in Store.d.profiles) if(!seen[id]||Store.d.profiles[id].updated>seen[id]) push(id);
  if(Scr.name==='who'||(Scr.name==='build'&&!P&&players().length)) show(Who); }catch(e){} }
/* closing the page in the middle of a level keeps what was learned so far */
addEventListener('pagehide',()=>{save();if(P)push(P.id)}); document.addEventListener('visibilitychange',()=>{ if(document.hidden){save();if(P)push(P.id)} });
const players=()=>Object.values(Store.d.profiles).filter(p=>!p.deleted).sort((a,b)=>b.updated-a.updated);
function rec(id,ok){ if(!P||!D.word[id]) return; const w=P.words[id]||(P.words[id]={s:0,n:0,ok:0,t:0}); w.n++; if(ok){w.ok++;w.s=Math.min(5,w.s+1)}else w.s=Math.max(0,w.s-1); w.t=Date.now(); const L=today(); L.a=(L.a||0)+1; if(ok) L.k=(L.k||0)+1; }
const today=()=>P.log[day()]||(P.log[day()]={m:0});
const GAP=[0,6e5,864e5,3*864e5,7*864e5,16*864e5];
const seenWords=()=>Object.keys(P.words).filter(k=>D.word[k]);
const dueWords=()=>seenWords().sort((a,b)=>(P.words[a].t+GAP[P.words[a].s])-(P.words[b].t+GAP[P.words[b].s]));
const st=(w,i)=>P.stars[w+'-'+i]||0;
const worldOpen=w=>w===0||P.set.unlock||[0,1,2,3,4,5].filter(i=>st(w-1,i)).length>=3;
const stepOpen=(w,i)=>i===0||P.set.unlock||st(w,i-1)>0;
let playMs=0,lastTick=Date.now();
setInterval(()=>{ const n=Date.now(); if(P&&!document.hidden&&n-lastTick<12e3){ playMs+=n-lastTick; const L=today(); L.m=(L.m||0)+(n-lastTick)/6e4; } lastTick=n; },5e3);

/* ---------- screens ---------- */
const stage=$('#stage'), Scr={tok:0,name:''}; const NEVER=new Promise(()=>{});
function show(fn,...a){ const tok=++Scr.tok; Scr.name=fn.name.toLowerCase(); Snd.stop(); stage.innerHTML=''; stage.className=Scr.name; stage.removeAttribute('style'); $('#modal').innerHTML=''; stage.scrollTop=0;
 const live=()=>tok===Scr.tok, gate=p=>p.then(v=>live()?v:NEVER);
 const c={ live, wait:ms=>gate(new Promise(r=>setTimeout(r,ms))), say:(id,r)=>live()?gate(Snd.say(id,r)):NEVER, he:t=>live()?gate(Snd.he(t)):NEVER, tap:e=>gate(new Promise(r=>e.addEventListener('click',r,{once:true}))), until:p=>gate(p),
  every:(ms,f)=>{const i=setInterval(()=>live()?f():clearInterval(i),ms)}, frame:f=>{let l=performance.now();const k=n=>{if(!live())return;f(Math.min(50,n-l),n);l=n;requestAnimationFrame(k)};requestAnimationFrame(k)} };
 Promise.resolve(fn(c,...a)).catch(e=>{ console.error(e); if(live()&&P&&fn!==Home) show(Home); }); }
const on=(e,f)=>(e.addEventListener('click',f),e);
const anim=(e,k,ms=600)=>{ if(!e) return; e.classList.remove(k); void e.getBoundingClientRect(); e.classList.add(k); clearTimeout(e['_'+k]); e['_'+k]=setTimeout(()=>e.classList.remove(k),ms); };
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function burst(x,y,n=22,cols=['#ff4f8b','#ffd21f','#7fe04a','#4fb7f0','#fff']){ if(calm()) return; const f=$('#fx'); for(let i=0;i<n;i++){ const p=document.createElement('i'),a=Math.random()*6.3,r=60+Math.random()*150; p.style.cssText=`left:${x}px;top:${y}px;background:${pick(cols)};width:${7+rnd(9)}px;height:${7+rnd(9)}px;border-radius:${pick(['50%','3px'])}`; f.append(p); p.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r-50}px) rotate(200deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*r*1.2}px,${Math.sin(a)*r+130}px) rotate(420deg)`,opacity:0}],{duration:900+rnd(500),easing:'cubic-bezier(.2,.7,.5,1)'}).onfinish=()=>p.remove(); } }
const mid=e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width,r.height]};
const burstOn=(e,n,c)=>{const m=mid(e);burst(m[0],m[1],n,c)};
/* throws a picture from one element to another */
async function toss(html,a,b,o={}){ const A=mid(a),B=mid(b),s=o.size||84,g=el(`<div class="toss" style="width:${s}px;height:${s}px;left:${A[0]-s/2}px;top:${A[1]-s/2}px">${html}</div>`); $('#fx').append(g); const dx=B[0]-A[0]+(o.dx||0),dy=B[1]-A[1]+(o.dy||0); const an=g.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx*.5}px,${dy*.5-90}px) scale(1.150) rotate(${o.spin||160}deg)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(${o.end||.6}) rotate(${(o.spin||160)*2}deg)`}],{duration:o.ms||520,easing:'ease-in'}); await Promise.race([an.finished.catch(()=>{}),new Promise(r=>setTimeout(r,(o.ms||520)+200))]); g.remove(); }
const me=(x={},cls)=>monster({...P.look,acc:P.wear,...x},cls);
const bonesTag=()=>`<span class="bones" aria-label="${P.bones} עצמות">${boneSVG}<b>${P.bones}</b></span>`;
function modal(html,cls=''){ const m=$('#modal'); m.innerHTML=`<div class="veil ${cls}"><div class="box" role="dialog" aria-modal="true">${html}<button class="rb x" aria-label="סְגִירָה"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>`; const close=()=>{m.innerHTML='';Snd.stop()}; on($('.x',m),close); on($('.veil',m),e=>e.target===e.currentTarget&&close()); return {box:$('.box',m),close}; }

/* ---------- level frame ---------- */
function frame(c,o){ // o: bg, bg2, he, total, back
 stage.style.setProperty('--bg',o.bg); stage.style.setProperty('--bg2',o.bg2||o.bg); stage.classList.add('lvl');
 stage.innerHTML=`<img class="back" src="${roomURL(o.room||'attic')}" alt=""><header class="top"><button class="rb" id="bk" aria-label="חֲזָרָה">${I.back}</button><div class="prog"><div class="fill"></div><div class="run">${me({},'mini')}</div></div><button class="rb hot" id="rp" aria-label="שְׁמִיעָה חוֹזֶרֶת">${I.ear}</button></header><section class="play"></section><footer class="foot"><button class="buddy" aria-label="הַמִּפְלֶצֶת שֶׁלִּי">${me()}</button><button class="bub" id="bub"><span></span></button></footer>`;
 const F={at:0,play:$('.play'),errs:0,n:0,total:o.total||8,rep:null};
 on($('#bk'),()=>{fx('tap');(o.back||(()=>show(Home)))()}); on($('#rp'),()=>{ if(F.rep) F.rep(); });
 F.tell=t=>{ $('#bub span').textContent=t; F.txt=t; anim($('#bub'),'pop'); }; on($('#bub'),()=>c.he(F.txt)); F.tell(o.he||'');
 on($('.buddy'),()=>{fx(pick(['giggle','boing','burp','fart']));anim($('.buddy'),'hop')});
 F.step=()=>{ F.n++; const q=clamp(F.n/F.total,0,1)*100; $('.fill').style.width=q+'%'; $('.run').style.insetInlineStart=q+'%'; };
 F.mood=(f,ms=1400)=>{ const b=$('.buddy'); if(!b) return; b.innerHTML=me({f,pose:f==='laugh'?'up':f==='scared'?'scare':'idle'}); anim(b,f==='laugh'?'hop':'shake'); clearTimeout(F.mt); F.mt=setTimeout(()=>{ if(c.live()&&$('.buddy')) $('.buddy').innerHTML=me(); },ms); };
 /* a question may be several clips long; any answer or new question cancels the rest */
 F.q=f=>{ const t=++F.at, g=p=>p.then(v=>t===F.at?v:NEVER), ok=()=>t===F.at; return f({say:(i,r)=>ok()?g(c.say(i,r)):NEVER,he:x=>ok()?g(c.he(x)):NEVER,wait:m=>ok()?g(c.wait(m)):NEVER}); };
 F.good=async e=>{ fx('ok'); F.mood('laugh'); if(e) burstOn(e); };
 F.stars=()=>F.errs<=Math.max(1,F.total*.13)?3:F.errs<=F.total*.45?2:1;
 F.intro=async kind=>{ const k=P.plays[kind]=(P.plays[kind]||0)+1; if(k<=3&&Snd.hasHe()&&P.set.he){ const sk=()=>Snd.stop(); stage.addEventListener('pointerdown',sk); await c.he(o.he); stage.removeEventListener('pointerdown',sk); await c.wait(150); } };
 return F; }
/* wait for the right answer. els: buttons with data-w. Returns number of mistakes */
function choose(c,F,els,target,o={}){ return new Promise(res=>{ let bad=0,done=0; els.forEach(b=>on(b,async()=>{ if(done||b.disabled||!c.live()) return; F.at++; const w=b.dataset.w;
   if(w===target){ done=1; els.forEach(x=>x!==b&&x.classList.add('dim')); b.classList.add('yes'); if(!o.quiet) F.good(b); if(o.word!==0) rec(o.word||target,!bad); F.errs+=bad?1:0; res({bad,b}); }
   else { bad++; b.disabled=true; b.classList.add('nope'); fx('no'); F.mood('silly',900); if(o.wrong) await o.wrong(b,w); else { await c.say(o.name?o.name(w):'w_'+w); await c.wait(120); } if(done) return; if(bad>=2) els.forEach(x=>x.dataset.w===target&&x.classList.add('hint')); if(o.ask) o.ask(); } })); }); }
const mentions=(s,w)=>new RegExp('\\b'+w+'(s|es)?\\b','i').test(s);
function options(target,n,sentence){ const T=D.word[target],W=D.worlds[T.w]; let pool=W.words.filter(w=>w.id!==target&&!(sentence&&mentions(sentence,w.en))); if(['in','on','under'].includes(target)) pool=pool.filter(w=>['in','on','under'].includes(w.id)).concat(pool.filter(w=>!['in','on','under'].includes(w.id))).slice(0,n-1); return shuf([T,...shuf(pool).slice(0,n-1)]); }
const nOpts=id=>{const s=(P.words[id]||{s:0}).s;return s<2?3:4};
const card=(w,x='')=>`<button class="card ${x}" data-w="${w.id}" aria-label="${w.he}">${pic(w.id)}</button>`;
const praise=c=>c.say('p'+rnd(10));
