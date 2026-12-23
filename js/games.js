/* Every level type. Each gets (c: screen control, F: frame, W: world) and resolves when finished */
const G={};
const order=(W,n)=>{ let a=shuf(W.words).sort((x,y)=>((P.words[x.id]||{s:0}).s)-((P.words[y.id]||{s:0}).s)); if(n>a.length) a=a.concat(shuf(W.words)).slice(0,n); return shuf(a.slice(0,n)); };

const PROP=Object.fromEntries(['door','jar','pot','gift'].map(k=>[k,one(k)]));

/* 1. meet the words */
G.meet=async(c,F,W)=>{ const ws=W.words; F.total=ws.length+2; await F.intro('meet'); let i=0;
 for(const w of ws){ F.tell(D.help.meet); F.play.innerHTML=`<div class="meet"><button class="prop" aria-label="${D.help.meet}">${PROP[W.meet]}</button></div>`; const p=$('.prop'); let k=0; F.rep=()=>{fx('knock');anim(p,'shake')};
  await c.until(new Promise(r=>on(p,()=>{ if(k>2) return; k++; fx(W.meet==='door'?'knock1':W.meet==='jar'||W.meet==='pot'?'pop':'tap'); anim(p,'shake',350); if(k===2){k=3;r()} })));
  await c.wait(300);
  if(i>0&&i%3===1&&P.set.scare){ fx('creak'); p.classList.add('open'); await c.wait(350); F.play.append(el(`<div class="jumps">${ghost('#f4f7ff','wow')}</div>`)); fx('boo'); F.mood('scared'); await c.say('boo'); await c.wait(200); $('.jumps')?.remove(); }
  else { fx(W.meet==='door'?'creak':'magic'); p.classList.add('open'); await c.wait(420); }
  F.play.innerHTML=`<div class="meet"><button class="show pop" aria-label="${w.en}">${pic(w.id)}</button><div class="lab"><b dir="ltr" class="en">${w.en}</b><span>${w.he}</span></div><button class="go" id="said" hidden>${'אָמַרְתִּי!'}</button></div>`;
  burstOn($('.show'),16); fx('pop'); const again=()=>{anim($('.show'),'hop');return c.say('w_'+w.id)}; F.rep=again; on($('.show'),()=>{fx(pick(['boing','giggle','pop']));again()});
  await c.say('m_'+w.id); await c.wait(250); F.tell(D.help.say); if(i<2) await c.say('sayit'); await again(); const b=$('#said'); const heard=self.Mic&&Mic.ready()&&await speak(c,F,w,again,i); if(!heard){ b.hidden=false; anim(b,'pop'); await c.tap(b); F.good($('.show')); } if(!P.words[w.id]) P.words[w.id]={s:0,n:0,ok:0,t:Date.now()}; if(heard==='ok') P.words[w.id].sp=(P.words[w.id].sp||0)+1; F.step(); await c.wait(450); i++;
  if(i===Math.ceil(ws.length/2)||i===ws.length){ const t=pick(ws.slice(i>5?Math.ceil(ws.length/2):0,i)); await findRound(c,F,t,3,ws.slice(0,i)); F.step(); } }
 F.errs=0; };

/* the child says the word and the phone checks it (only where the microphone part is installed).
   Two misses are enough: a small child is never stuck and never told "wrong". False = use the plain button */
const MICI='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="17" y="5" width="14" height="24" rx="7" fill="currentColor"/><path d="M10 23a14 14 0 0028 0M24 37v7M16 44h16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';
async function speak(c,F,w,again,i){ const box=el(`<div class="micr"><button class="micb" aria-label="לְדַבֵּר"><i></i>${MICI}</button><button class="mics" id="skip">${'אַחַר כָּךְ'}</button></div>`); $('.meet').append(box); const b=$('.micb',box),sk=$('#skip',box); let tries=0,quiet=0; anim(b,'pop'); F.tell(D.help.mic); if(i<2) c.he(D.help.mic);
 for(;;){ const go=await c.until(new Promise(r=>{ on(b,()=>r(1)); on(sk,()=>r(0)); })); Snd.stop(); if(!go){ box.remove(); return false; }
  sk.hidden=true; b.disabled=true; b.classList.add('on'); fx('tap'); await c.wait(180); const r=await c.until(Mic.listen(w.id,{tries,live:c.live,level:v=>b.style.setProperty('--v',v.toFixed(2)),thinking:()=>{b.classList.remove('on');b.classList.add('think')}})); b.classList.remove('on','think'); b.style.setProperty('--v',0); b.disabled=false;
  if(r==='denied'||r==='error'){ Mic.no=r; box.remove(); F.tell(D.help.say); return false; }
  if(r==='ok'||r==='heard'){ box.classList.add('yes'); F.good($('.show')); F.tell(D.help.micok); if(i%3===0) await c.he(D.help.micok); else await praise(c); box.remove(); return r; }
  if(r==='quiet'){ if(++quiet>2){ box.remove(); F.tell(D.help.say); return false; } F.mood('wow'); F.tell(D.help.micquiet); await c.he(D.help.micquiet); }
  else { if(++tries>1){ fx('pop'); F.mood('silly'); F.tell(D.help.micnice); await c.he(D.help.micnice); box.remove(); return 'tried'; } F.mood('silly'); F.tell(D.help.micno); await c.he(D.help.micno); await again(); }
  sk.hidden=false; anim(b,'pop'); } }

/* one word to say aloud, outside the first stage */
async function sayRound(c,F,w,i){ F.play.innerHTML=`<div class="meet"><button class="show pop" aria-label="${w.en}">${pic(w.id)}</button><div class="lab"><b dir="ltr" class="en">${w.en}</b><span>${w.he}</span></div></div>`; fx('pop'); const again=()=>{anim($('.show'),'hop');return c.say('w_'+w.id)}; F.rep=again; on($('.show'),()=>{fx('pop');again()}); await c.wait(250); if(!i) await c.say('sayit'); await again();
 const h=await speak(c,F,w,again,i); if(h==='ok'){ const p=P.words[w.id]=P.words[w.id]||{s:0,n:0,ok:0,t:Date.now()}; p.sp=(p.sp||0)+1; } await c.wait(300); return h; }
/* two words before every other stage, so speaking is part of the whole game. "Later" skips both */
async function sayFirst(c,F,W){ if(!(self.Mic&&Mic.ready())) return; let i=0; for(const w of order(W,2)){ if(!Mic.ready()||!await sayRound(c,F,w,i++)) break; } F.play.innerHTML=''; }
async function Talk(c){ const F=frame(c,{bg:'#8a2f74',bg2:'#4a1a52',room:'party',he:D.help.mic,total:6}); let ws=shuf(seenWords()).slice(0,6).map(k=>D.word[k]); if(ws.length<6) ws=ws.concat(shuf(D.worlds[0].words.filter(w=>!ws.includes(w)))).slice(0,6); let i=0,n=0; for(const w of ws){ if(Mic.ready()&&await sayRound(c,F,w,i)) n++; F.step(); i++; if(!Mic.ready()){ toast('הַמִּיקְרוֹפוֹן לֹא עוֹבֵד. אֶפְשָׁר לְבַקֵּשׁ עֶזְרָה מֵהַהוֹרִים.'); await c.wait(3000); return goHome(); } } finish(c,{stars:n>4?3:n>2?2:1,bones:5,again:()=>show(Talk)}); }

/* one listen and pick round */
async function findRound(c,F,w,n,pool){ F.tell(D.help.find); const op=pool?shuf([w,...shuf(pool.filter(x=>x!==w)).slice(0,n-1)]):options(w.id,n); F.play.innerHTML=`<div class="cards n${op.length}">${op.map(x=>card(x)).join('')}</div>`; const els=$$('.card'); fx('whoosh'); const ask=()=>F.q(q=>q.say('w_'+w.id)); F.rep=ask; F.q(async q=>{await q.wait(250);await q.say('w_'+w.id)});
 const r=await choose(c,F,els,w.id,{ask}); await c.say('w_'+w.id); r.b.insertAdjacentHTML('beforeend',`<em dir="ltr">${w.en}</em>`); await c.wait(350); if(Math.random()<.4) await praise(c); return r; }
G.find=async(c,F,W)=>{ const ws=order(W,8); F.total=8; await F.intro('find'); for(const w of ws){ await findRound(c,F,w,nOpts(w.id)); F.step(); } };

/* 2. slime lab */
G.slime=async(c,F,W)=>{ F.total=8; await F.intro('slime'); const singles=shuf(W.words).slice(0,5), mixes=shuf([['orange','red','yellow'],['green','blue','yellow'],['purple','red','blue']]); let col='#e6dff2';
 const draw=(f='happy',pose='idle')=>`${monster({s:'fuzz',c:col,e:3,t:'one',horns:'two',f,pose})}`;
 F.play.innerHTML=`<div class="slime"><div class="tgt">${draw()}</div><div class="row jars"></div></div>`; const T=$('.tgt'),J=$('.jars');
 const jars=ids=>{ J.innerHTML=ids.map(i=>card(D.word[i])).join(''); return $$('.card',J); };
 const splash=async(b,c2)=>{ await toss(slimeJar(D.colors[b.dataset.w]),b,T,{size:90}); fx('splat'); col=c2; T.innerHTML=draw('laugh','up'); T.insertAdjacentHTML('beforeend',`<div class="spl">${skel.splat(c2)}</div>`); burstOn(T,18,[c2]); anim(T,'squash'); };
 for(const w of singles){ const els=jars(options(w.id,4).map(x=>x.id)), ask=()=>{anim(T,'hop');return c.say('q_'+w.id,1.1)}; F.rep=ask; ask(); const r=await choose(c,F,els,w.id,{ask}); await splash(r.b,D.colors[w.id]); await c.say(Math.random()<.5?'tickle':'w_'+w.id); await c.wait(500); T.innerHTML=draw(); F.step(); }
 for(const [m,a,b] of mixes){ col='#e6dff2'; T.innerHTML=draw('hungry'); F.tell('בַּחֲרוּ שְׁנֵי צְבָעִים!'); let need=[a,b]; const els=jars(shuf(['red','yellow','blue','pink'])); const ask=()=>F.q(async q=>{await q.say('q_'+m,1.1);await q.say('mix'+m)}); F.rep=ask; ask(); let bad=0;
  await c.until(new Promise(res=>els.forEach(e=>on(e,async()=>{ const k=e.dataset.w; if(e.disabled||!need.length) return; F.at++; e.disabled=true; if(need.includes(k)){ need=need.filter(x=>x!==k); e.classList.add('yes'); fx('ok'); Snd.stop(); c.say('w_'+k); const left=need.length; await splash(e,left?D.colors[k]:D.colors[m]); if(!left) res(); } else { bad++; e.classList.add('nope'); fx('no'); await c.say('w_'+k); if(need.length) ask(); } })))); rec(m,!bad); F.errs+=bad?1:0; F.mood('laugh'); await c.say('mix'+m); await c.wait(400); F.step(); } };

/* 3. feed the monster */
G.feed=async(c,F,W)=>{ F.total=8; await F.intro('feed'); let fat=1; F.play.innerHTML=`<div class="feed"><div class="tgt">${mon('chompa','hungry')}</div><div class="row plates"></div></div>`; const T=$('.tgt'); await c.say('imhungry',1.1);
 const seq=[...order(W,8).map(w=>[w])]; for(let i=5;i<8;i++) seq[i].push(pick(W.words.filter(w=>w!==seq[i][0])));
 for(const ws of seq){ const op=shuf([...ws,...shuf(W.words.filter(w=>!ws.includes(w))).slice(0,4-ws.length)]); $('.plates').innerHTML=op.map(w=>card(w,'plate')).join(''); const els=$$('.plate'); let need=ws.map(w=>w.id),bad=0;
  const ask=()=>F.q(async q=>{ T.innerHTML=mon('chompa','hungry'); await q.say('q_'+ws[0].id,1.1); if(ws[1]){ await q.say('and',1.1); await q.say('w_'+ws[1].id,1.1); } }); F.rep=ask; ask();
  await c.until(new Promise(res=>els.forEach(e=>on(e,async()=>{ const k=e.dataset.w; if(e.disabled||!need.length) return; F.at++; e.disabled=true; const ok=need.includes(k); if(ok) need=need.filter(x=>x!==k); const left=need.length; e.classList.add('gone'); Snd.stop(); T.innerHTML=mon('chompa','eat'); await toss(pic(k),e,T,{size:80,dy:20}); if(!c.live()) return;
    if(ok){ fx('munch'); anim(T,'squash'); F.mood('laugh'); await c.wait(450); T.innerHTML=mon('chompa','laugh'); fat+=.022; T.style.setProperty('--fat',fat); rec(k,!bad); if(!left){ F.errs+=bad?1:0; await c.say(Math.random()<.6?'yum':'w_'+k,1.1); if(Math.random()<.4){fx('burp');await c.wait(600)} res(); } }
    else { bad++; T.innerHTML=mon('chompa','sick'); fx('no'); await c.say('yuck',1.1); await toss(pic(k),T,e,{size:60,end:1.1}); e.classList.remove('gone'); e.classList.add('nope'); if(need.length) ask(); } })))); F.step(); }
 T.innerHTML=mon('chompa','wow',{pose:'up'}); fx('burp'); anim(T,'shake',900); await c.wait(1100); };

/* 4. flashlight */
G.torch=async(c,F,W)=>{ F.total=7; await F.intro('torch'); const items=shuf(W.words), cells=shuf([...Array(8).keys()]); F.play.innerHTML=`<div class="torch"><div class="wall"><img class="back" src="art/rooms/dark.webp" alt=""></div>${items.map((w,i)=>{const k=cells[i],x=k%4,y=k/4|0;return `<button class="crit" data-w="${w.id}" data-k="${k}" aria-label="?" style="--x:${x};--y:${y};--px:${k%2};--py:${k>>1};--dx:${rnd(17)-8}%;--dy:${rnd(25)-12}%">${pic(w.id)}</button>`}).join('')}<div class="night"></div><div class="peeks">${[...Array(4)].map(()=>`<i style="left:${8+rnd(80)}%;top:${8+rnd(80)}%;animation-delay:${rnd(40)/10}s"></i>`).join('')}</div></div>`;
 const box=$('.torch'), nt=$('.night'); let L=[.5,.5]; const set=(x,y)=>{ L=[x,y]; nt.style.setProperty('--lx',x*100+'%'); nt.style.setProperty('--ly',y*100+'%'); }; const rad=()=>Math.min(box.clientWidth,box.clientHeight)*(box.clientHeight>box.clientWidth?.4:.32); nt.style.setProperty('--r',rad()+'px'); set(.5,.5);
 const lit=b=>{ const r=box.getBoundingClientRect(),m=mid(b); return Math.hypot(m[0]-r.left-L[0]*r.width,m[1]-r.top-L[1]*r.height)<rad(); };
 const mv=e=>{ const r=box.getBoundingClientRect(); set(clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)); };
 let was=null; box.addEventListener('pointerdown',e=>{ const b=e.target.closest('.crit'); was=b&&lit(b)?b:null; mv(e); try{box.setPointerCapture(e.pointerId)}catch(x){} }); box.addEventListener('pointermove',e=>{ if(e.pointerType==='mouse'||e.buttons) mv(e); });
 $$('.crit').forEach(b=>b.addEventListener('focus',()=>{ if(!b.matches(':focus-visible')) return; const r=box.getBoundingClientRect(),m=mid(b); set((m[0]-r.left)/r.width,(m[1]-r.top)/r.height); }));
 let target,bad,res,busy=0; const ask=()=>c.say('q_'+target); F.rep=ask;
 const hit=async b=>{ if(busy||b.classList.contains('found')) return; const k=b.dataset.w; if(k===target){ busy=1; b.classList.add('found'); F.good(b); rec(k,!bad); F.errs+=bad?1:0; await c.say('w_'+k); res(); } else { bad++; busy=1; fx('no'); anim(b,'shake'); await c.say('w_'+k); busy=0; if(bad>=2) $(`.crit[data-w=${target}]`).classList.add('glint'); ask(); } };
 box.addEventListener('pointerup',e=>{ const b=document.elementsFromPoint(e.clientX,e.clientY).map(x=>x.closest('.crit')).find(Boolean); if(b&&(b===was||e.pointerType==='mouse'&&lit(b))) hit(b); }); $$('.crit').forEach(b=>b.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();hit(b)} }));
 for(const w of shuf(items).slice(0,7)){ target=w.id; bad=0; busy=0; ask(); await c.until(new Promise(r=>res=r)); $$('.glint').forEach(x=>x.classList.remove('glint')); F.step(); await c.wait(250); }
 nt.classList.add('off'); fx('magic'); await c.wait(500); if(P.set.scare){ F.play.append(el(`<div class="jumps">${mon('shadow','wow',{pose:'scare'})}</div>`)); fx('boo'); F.mood('scared'); await c.say('boo'); } await c.wait(500); };

/* 5. catch n ghosts */
G.ghosts=async(c,F,W)=>{ F.total=6; await F.intro('ghosts'); const pickN=[1+rnd(2),3,4+rnd(2),6,7+rnd(2),9+rnd(2)]; const cols=['#ffffff','#ffd9ec','#d9f3ff','#e6ffd6','#fff2c4'];
 for(const n of pickN){ const id=NUM[n-1]; let bad=0,ok=0; while(!ok){ F.tell(D.help.ghosts); const tot=Math.min(12,n+2+rnd(2)); F.play.innerHTML=`<div class="gfield"></div><div class="gbar"><div class="trap" aria-hidden="true"></div><button class="go bell" aria-label="סִיַּמְתִּי">סִיַּמְתִּי!</button></div>`; const f=$('.gfield'),tr=$('.trap'); let got=0;
   const gs=[...Array(tot)].map((_,i)=>{ const b=el(`<button class="gho" aria-label="רוּחַ">${ghost(pick(cols),pick(['happy','silly','wow','scared']))}</button>`); f.append(b); const o={b,x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00011,vy:(Math.random()-.5)*.00011}; on(b,()=>{ if(o.got||got>=12) return; o.got=1; got++; b.remove(); fx('pop'); tr.insertAdjacentHTML('beforeend',`<span>${ghost('#fff','scared')}</span>`); c.say('w_'+NUM[Math.min(got,10)-1],1.05); }); return o; });
   c.frame((dt)=>{ if(!f.isConnected) return; const w=f.clientWidth,h=f.clientHeight; gs.forEach(o=>{ if(o.got) return; o.x+=o.vx*dt; o.y+=o.vy*dt; if(o.x<0||o.x>1){o.vx*=-1;o.x=clamp(o.x,0,1)} if(o.y<0||o.y>1){o.vy*=-1;o.y=clamp(o.y,0,1)} o.b.style.transform=`translate(${o.x*(w-o.b.offsetWidth)}px,${o.y*(h-o.b.offsetHeight)}px)`; }); });
   const ask=()=>c.say('q_'+id); F.rep=ask; ask(); await c.until(new Promise(r=>on($('.bell'),()=>{ if(got) r(); else ask(); }))); fx('bell'); await c.wait(400);
   if(got===n){ ok=1; tr.insertAdjacentHTML('beforeend',`<b>${n}</b>`); F.good(tr); rec(id,!bad); F.errs+=bad?1:0; await c.say('w_'+id); await praise(c); } else { bad++; fx('no'); F.mood('silly'); await c.say(got>n?'toomany':'toofew'); if(bad>=2) F.tell(`צָרִיךְ ${n} רוּחוֹת`); await c.wait(300); } } F.step(); } };

/* 6. build a monster */
G.maker=async(c,F,W)=>{ F.total=8; await F.intro('maker'); const look={s:pick(['blob','cube','hump','pear']),c:pick(['#8fbf4a','#ff8a3c','#4fb7f0','#ff7fc0','#b58cf0']),e:1+rnd(3),t:pick(['fangs','one']),hair:pick(['mohawk','curl','long']),ears:pick(['round','point','bunny'])}; let hide=['eye','nose','mouth','ear','hand','leg','hair','tooth'];
 const seq=shuf(['eye','nose','ear','hand','leg','hair']); seq.splice(1+rnd(3),0,'mouth'); seq.push('tooth');
 F.play.innerHTML=`<div class="maker"><div class="table"><div class="tgt"></div></div><div class="row belt"></div></div>`; const T=$('.tgt'),draw=(x={})=>T.innerHTML=monster({...look,showNose:1,hide,f:'happy',...x}); draw();
 for(const id of seq){ const els=(()=>{$('.belt').innerHTML=options(id,4).map(w=>card(w)).join('');return $$('.belt .card')})(); const ask=()=>c.say('q_'+id,1.08); F.rep=ask; ask(); const r=await choose(c,F,els,id,{ask}); await toss(part(id),r.b,T,{size:80}); fx(pick(['boing','pop','splat','fart'])); hide=hide.filter(h=>h!==id); draw(); anim(T,'squash'); await c.say('w_'+id); await c.wait(300); F.step(); }
 $('.belt').innerHTML=''; stage.classList.add('flash'); fx('thunder'); await c.wait(700); draw({f:'laugh',pose:'up'}); anim(T,'hop'); await c.say('alive'); P.made=look; await c.wait(300); };

/* 7. pies */
G.pies=async(c,F,W)=>{ F.total=8; await F.intro('pies'); const cols=['#4b9be8','#ffc62e','#e8412f','#b89cf0','#7bc86c','#ff8f3a'], shp=['blob','cube','hump','fuzz','tall','pear'];
 for(const w of order(W,8)){ const op=options(w.id,4); F.play.innerHTML=`<div class="booth"><div class="awn"></div><div class="wins">${op.map((o,i)=>`<button class="win" data-w="${o.id}" aria-label="${o.he}" style="--d:${i*.12}s"><span>${monster({s:pick(shp),c:pick(cols),e:2,t:pick(['fangs','one']),f:o.id,pose:o.id==='scared'?'scare':'idle'})}</span></button>`).join('')}</div><div class="shelf"><span id="pie">${skel.pie}</span></div></div>`; const els=$$('.win'); const ask=()=>c.say('q_'+w.id); F.rep=ask; ask();
  const hit=async b=>{ await toss(skel.pie,$('#pie'),b,{size:96,spin:20,end:1}); fx('splat'); b.insertAdjacentHTML('beforeend',`<div class="spl">${skel.splat('#fff6e6')}</div>`); anim(b,'shake'); };
  const r=await choose(c,F,els,w.id,{ask,quiet:1,wrong:async(b,k)=>{ await hit(b); await c.say('w_'+k); }}); await hit(r.b); F.good(r.b); await c.wait(250); await c.say('w_'+w.id); await c.wait(400); F.step(); } };

/* 8. hide and seek in a room */
const SPOT={ obed:[24,50,'on'],ubed:[24,82,'under'],ibox:[53,74,'in'],obox:[53,54,'on'],uchair:[80,86,'under'],ochair:[80,60,'on'],door:[86,28,'door'],window:[50,20,'window'] };
const roomSVG='<div class="room"><img class="back" src="art/rooms/empty.webp" alt=""><div class="pc" style="left:50%;top:20%;width:24%">'+'@window'+'</div><div class="pc" style="left:86%;top:30%;width:26%">'+'@door'+'</div><div class="pc" style="left:24%;top:66%;width:44%">'+'@bed'+'</div><div class="pc" style="left:53%;top:74%;width:20%">'+'@package'+'</div><div class="pc" style="left:80%;top:74%;width:22%">'+'@chair'+'</div></div>';
const room=()=>roomSVG.replace(/@(\w+)/g,(_,n)=>icon(n));
G.hide=async(c,F,W)=>{ F.total=8; await F.intro('hide'); F.play.innerHTML=`<div class="hideg">${room()}<div class="spots"></div></div>`; const pair={obed:'ubed',ubed:'obed',ibox:'obox',obox:'ibox',uchair:'ochair',ochair:'uchair',door:'window',window:'door'};
 for(const id of shuf(Object.keys(SPOT))){ const op=shuf([id,pair[id],...shuf(Object.keys(SPOT).filter(k=>k!==id&&k!==pair[id])).slice(0,2)]); $('.spots').innerHTML=op.map(k=>`<button class="spot" data-w="${k}" aria-label="מָקוֹם" style="left:${SPOT[k][0]}%;top:${SPOT[k][1]}%">?</button>`).join(''); const els=$$('.spot'); const ask=()=>c.say('h_'+id); F.rep=ask; ask();
  const word=SPOT[id][2]; const r=await choose(c,F,els,id,{word,ask,wrong:async b=>{ b.innerHTML=pick([sockSVG,icon('worm'),icon('bone'),icon('cat')]); b.classList.add('junk'); if(Math.random()<.5){fx('fart');await c.say('ew')} else await c.say('n'+rnd(4)); }});
  r.b.innerHTML=ghost('#f4f7ff','laugh'); r.b.classList.add('gotit'); fx('boo'); const f=id.slice(1); if(['bed','box','chair'].includes(f)) rec(f,!r.bad); await c.say('h_'+id); await c.wait(400); F.step(); } };

/* 9. monster says */
G.says=async(c,F,W)=>{ F.total=8; await F.intro('says'); const ws=order(W,8), seqs=[[0],[1],[2],[3],[4],[5,6],[7,0],[1,3,5]].map(a=>a.map(i=>ws[i]));
 F.play.innerHTML=`<div class="disco"><img class="back" src="art/rooms/disco.webp" alt=""><div class="lights"><i></i><i></i><i></i></div><div class="dj">${mon('boogie','sing',{pose:'up'})}</div><div class="star"></div></div><div class="pad">${W.words.map(w=>card(w,'key')).join('')}</div>`; const S=$('.star'); const idle=()=>S.innerHTML=me(); idle();
 const act={jump:['up','happy','a-jump'],dance:['hip','laugh','a-dance'],sleep:['idle','sleep','a-sleep'],run:['idle','wow','a-run'],eat:['hold','eat','a-eat'],clap:['clap','laugh','a-clap'],sing:['up','sing','a-sing'],fly:['up','happy','a-fly']}, snd={jump:'boing',dance:'ok',sleep:'snore',run:'whoosh',eat:'munch',clap:'clap',sing:'chime',fly:'whoosh'};
 for(const s of seqs){ let i=0,bad=0; const els=$$('.key'); const ask=()=>F.q(async q=>{ anim($('.dj'),'hop'); await q.say('q_'+s[0].id); for(const w of s.slice(1)) await q.say('w_'+w.id); }); F.rep=ask; ask();
  await c.until(new Promise(res=>{ let lock=0; const point=()=>els.forEach(e=>e.classList.toggle('hint',bad>=2&&i<s.length&&e.dataset.w===s[i].id)); els.forEach(e=>e.onclick=async()=>{ if(lock||i>=s.length) return; F.at++; const k=e.dataset.w; if(k===s[i].id){ i++; lock=1; Snd.stop(); anim(e,'yes'); fx(snd[k]); const a=act[k]; S.innerHTML=monster({...P.look,acc:k==='fly'?[...P.wear,'wings']:P.wear,pose:a[0],f:a[1]},a[2]); rec(k,!bad); await c.say('w_'+k); await c.wait(500); if(i>=s.length){F.good(S);await c.wait(400);res()} point(); lock=0; } else { bad++; lock=1; fx(pick(['fart','no'])); anim(e,'shake'); S.innerHTML=me({f:'silly'}); await c.say('w_'+k); lock=0; i=0; point(); ask(); } }); }));
  els.forEach(e=>e.classList.remove('hint')); F.errs+=bad?1:0; idle(); F.step(); } };

/* 10. claw machine */
G.claw=async(c,F,W)=>{ F.total=8; await F.intro('claw'); const ws=order(W,8); F.play.innerHTML=`<div class="arc"><div class="mach"><div class="sign" dir="ltr">MONSTER CLAW</div><div class="glass"><div class="claw"><i class="rope"></i><svg viewBox="0 0 80 70"><rect x="26" y="0" width="28" height="22" rx="5" fill="#cfd6e4"/><circle cx="40" cy="24" r="11" fill="#8d97ab"/><path class="jl" d="M34 28C8 34 8 52 24 68" /><path class="jr" d="M46 28C72 34 72 52 56 68"/></svg><div class="held"></div></div><div class="pit"></div></div><div class="panel"><i></i><i></i><div class="chute"></div></div></div></div>`; const cl=$('.claw'),gl=$('.glass'),pit=$('.pit');
 const go=(x,y,ms)=>{ cl.style.transition=`left ${ms}ms ease-in-out, top ${ms}ms ease-in-out`; cl.style.left=x; cl.style.top=y; return c.wait(ms+40); };
 for(const w of ws){ const op=shuf([w,...shuf(W.words.filter(x=>x!==w)).slice(0,5)]); pit.innerHTML=op.map((o,i)=>`<button class="prize" data-w="${o.id}" aria-label="${o.he}" style="--r:${rnd(24)-12}deg">${pic(o.id)}</button>`).join(''); await go('50%','0%',250); const ask=()=>c.say('q_'+w.id); F.rep=ask; ask(); let bad=0;
  await c.until(new Promise(res=>{ let lock=0; $$('.prize').forEach(b=>on(b,async()=>{ if(lock||b.disabled) return; lock=1; Snd.stop(); const k=b.dataset.w,g=gl.getBoundingClientRect(),m=mid(b),x=(m[0]-g.left)/g.width*100+'%',y=clamp((m[1]-g.top)/g.height*100-26,4,70)+'%'; fx('claw'); await go(x,'0%',420); await go(x,y,480); cl.classList.add('shut'); fx('tick'); $('.held').innerHTML=pic(k); b.style.visibility='hidden'; await c.wait(180); await go(x,'0%',450);
    if(k===w.id){ await go('14%','0%',420); cl.classList.remove('shut'); const h=$('.held'); h.classList.add('drop'); fx('coin'); await c.wait(380); h.innerHTML=''; h.classList.remove('drop'); F.good($('.chute')); rec(k,!bad); F.errs+=bad?1:0; await c.say('w_'+k); if(Math.random()<.4) await praise(c); res(); }
    else { bad++; await c.say('w_'+k); await go(x,y,380); cl.classList.remove('shut'); $('.held').innerHTML=''; b.style.visibility=''; b.disabled=true; fx('boing'); if(bad>=2) $(`.prize[data-w=${w.id}]`).classList.add('hint'); await go(x,'0%',300); lock=0; ask(); } })); })); F.step(); } };

/* 11. what do we say? */
G.talk=async(c,F,W)=>{ F.total=8; await F.intro('talk'); for(const [id,he] of shuf(D.talk)){ const op=options(id,3); F.play.innerHTML=`<div class="talk"><div class="scene pop">${pic(id)}</div><div class="says">${op.map(o=>`<button class="speech" data-w="${o.id}" dir="ltr">${I.ear}<b>${o.en}!</b></button>`).join('')}</div></div>`; F.tell(he); const els=$$('.speech');
  const ask=()=>F.q(async q=>{ els.forEach(e=>e.classList.remove('talk')); await q.he(he); for(const e of els){ if(e.disabled) continue; e.classList.add('talk'); await q.say('w_'+e.dataset.w); e.classList.remove('talk'); await q.wait(120); } }); F.rep=ask; ask();
  const r=await choose(c,F,els,id,{ask:0,wrong:async()=>{ await c.say('n'+rnd(4)); }}); await c.say('m_'+id); await c.wait(400); F.step(); } };

/* memory: picture + voice */
G.memory=async(c,F,W)=>{ const ws=order(W,5); F.total=5; await F.intro('memory'); const deck=shuf(ws.flatMap(w=>[[w,0],[w,1]])); F.play.innerHTML=`<div class="mem">${deck.map(([w,k],i)=>`<button class="mc" data-w="${w.id}" data-k="${k}" aria-label="קְלָף ${i+1}"><span class="bk">${eggSVG(['#7fd6c2','#ffd76a','#ff9cc4'][i%3],['#1f8f7a','#ff4f8b','#8e44d6'][i%3])}</span><span class="fr">${k?`<i class="spk">${I.ear}</i><b dir="ltr" class="en">${w.en}</b>`:pic(w.id)}</span></button>`).join('')}</div>`; let open=[],lock=0,miss=0,left=ws.length,seen={};
 F.rep=()=>open[0]&&c.say('w_'+open[0].dataset.w);
 await c.until(new Promise(res=>$$('.mc').forEach(b=>on(b,async()=>{ if(lock||b.classList.contains('up')) return; b.classList.add('up'); fx('tick'); open.push(b); const two=open.length===2; if(two) lock=1; await c.say('w_'+b.dataset.w); if(!two) return; const [x,y]=open; open=[];
   if(x.dataset.w===y.dataset.w){ [x,y].forEach(e=>e.classList.add('ok')); F.good(y); rec(x.dataset.w,true); F.step(); left--; lock=0; if(!left){ await c.wait(500); res(); } } else { if(seen[x.dataset.w+x.dataset.k]&&seen[y.dataset.w+y.dataset.k]) miss++; await c.wait(500); [x,y].forEach(e=>{e.classList.remove('up');seen[e.dataset.w+e.dataset.k]=1}); fx('whoosh'); lock=0; } })))); F.errs=miss<4?0:miss<8?2:4; };

/* bubbles */
G.pop=async(c,F,W)=>{ F.total=12; await F.intro('pop'); F.play.innerHTML='<div class="pops"></div>'; const f=$('.pops'), ws=order(W,4); let target=ws[0],need=0,bs=[],busy=0,res; const sz=()=>clamp(Math.min(f.clientWidth/4.2,f.clientHeight/3.6),78,150);
 const spawn=(first)=>{ const has=bs.filter(b=>b.w===target.id&&b.y>.15).length; const w=has<2?target:pick(W.words); const e=el(`<button class="bubl" data-w="${w.id}" aria-label="${w.he}">${pic(w.id)}</button>`); const lane=rnd(4); const o={e,w:w.id,x:lane/3,y:first?Math.random()*.9:1.15,v:.00007+Math.random()*.00005,p:Math.random()*6}; e.addEventListener('pointerdown',()=>hit(o)); e.addEventListener('keydown',k=>k.key==='Enter'&&hit(o)); f.append(e); bs.push(o); };
 const kill=o=>{o.dead=1;o.e.remove();bs=bs.filter(b=>b!==o)};
 const hit=async o=>{ if(busy||o.dead) return; if(o.w===target.id){ burstOn(o.e,10,['#fff','#bfeaff','#ffd9ec']); fx('pop'); kill(o); need--; F.step(); rec(target.id,true); if(!need){ busy=1; F.mood('laugh'); await c.say('w_'+target.id); res(); } else c.say('w_'+target.id,1.05); } else { F.errs+=.5; fx(pick(['fart','no'])); anim(o.e,'shake'); rec(target.id,false); await c.say('w_'+o.w); if(!busy) c.say('w_'+target.id); } };
 c.frame((dt,n)=>{ const s=sz(),w=f.clientWidth-s,h=f.clientHeight; if(bs.length<8&&!busy) spawn(bs.length<5&&F.n===0); bs.forEach(o=>{ o.y-=o.v*dt; o.e.style.width=o.e.style.height=s+'px'; o.e.style.transform=`translate(${clamp(o.x*w+Math.sin(n/700+o.p)*12,0,w)}px,${o.y*h}px)`; if(o.y*h<-s) kill(o); }); });
 for(const w of ws){ target=w; need=3; busy=0; const ask=()=>c.say('w_'+w.id); F.rep=ask; ask(); await c.until(new Promise(r=>res=r)); await c.wait(300); } };

/* boss fight */
G.boss=async(c,F,W)=>{ const B=D.mon[W.boss], old=seenWords().filter(k=>D.word[k].w<W.n), rev=dueWords().filter(k=>old.includes(k)).slice(0,2).map(k=>D.word[k]); const qs=shuf([...order(W,8-rev.length),...rev]); F.total=8; const col=pick(['#7fe04a','#ff7fc0','#ffd21f']);
 F.play.innerHTML=`<div class="fight"><div class="hp" aria-hidden="true">${'<i></i>'.repeat(8)}</div><div class="tgt boss">${mon(W.boss,'angry',{pose:'scare'})}</div><div class="cards n4 row"></div></div>`; const T=$('.tgt'); fx('thunder'); if(P.set.scare) stage.classList.add('flash'); await c.say('M_'+W.boss,B.p); await c.say('bossin'); await F.intro('boss'); let hp=8;
 for(const w of qs){ T.innerHTML=mon(W.boss,pick(['angry','hungry','silly','happy']),{pose:pick(['idle','hip','up'])}); const op=options(w.id,4,w.boss); $('.cards').innerHTML=op.map(x=>card(x)).join(''); const ask=()=>F.q(async q=>{ anim(T,'hop'); await q.say('b_'+w.id); await q.wait(150); if((P.words[w.id]||{s:0}).s<2) await q.say('w_'+w.id); }); F.rep=ask; ask();
  const r=await choose(c,F,$$('.fight .card'),w.id,{quiet:1,ask:()=>c.say('w_'+w.id),wrong:async()=>{ T.innerHTML=mon(W.boss,'laugh',{pose:'up'}); anim(T,'hop'); await c.say('bossha',B.p); }});
  Snd.stop(); await toss(`<div style="transform:scale(.7)">${skel.splat(col)}</div>`,r.b,T,{size:110,end:1}); fx('splat'); T.innerHTML=mon(W.boss,pick(['wow','sad','scared']),{pose:'scare'})+`<div class="spl" style="left:${rnd(40)-10}%;top:${rnd(40)}%">${skel.splat(col)}</div>`; anim(T,'shake'); F.mood('laugh'); burstOn(T,16,[col]); hp--; $$('.hp i')[hp].classList.add('off'); F.step(); await c.say(hp%2?'bosshit'+rnd(4):'w_'+w.id,hp%2?B.p:1); await c.wait(300); }
 $('.cards').innerHTML=''; T.innerHTML=mon(W.boss,'sad'); await c.say('bossout',B.p); T.innerHTML=`<div class="hug">${mon(W.boss,'laugh',{pose:'hold'})}${me({f:'laugh',pose:'hold'})}</div>`; fx('win'); burstOn(T,40); await c.wait(1500); };

/* detective */
async function Detective(c){ const ready=st(0,0)&&st(3,0)||P.set.unlock; const F=frame(c,{bg:'#6b4a2a',bg2:'#3f2a16',room:'ghosts',he:D.help.detective,total:6}); await F.intro('detective'); const cols=['red','blue','green','yellow','orange','purple','pink'],fe=['happy','sad','angry','scared','sleepy','silly'],shp=['blob','cube','hump','fuzz','pear'];
 for(let i=0;i<6;i++){ const t={c:pick(cols),e:1+rnd(4),f:pick(fe)}, set=[t], other=(a,x)=>pick(a.filter(q=>q!==x)); const E=[1,2,3,4]; set.push({c:t.c,e:other(E,t.e),f:t.f}); set.push({c:t.c,e:t.e,f:other(fe,t.f)}); set.push({c:other(cols,t.c),e:t.e,f:t.f}); if(i>2){ set.push({c:other(cols,t.c),e:other(E,t.e),f:t.f}); set.push({c:t.c,e:other(E,t.e),f:other(fe,t.f)}); } const line=shuf(set);
  F.play.innerHTML=`<div class="det"><div class="want"><b>דָּרוּשׁ!</b><div class="clues"><i>?</i><i>?</i><i>?</i></div></div><div class="line n${line.length}">${line.map(m=>`<button class="sus" data-w="${set.indexOf(m)}" aria-label="חָשׁוּד">${monster({s:pick(shp),c:D.colors[m.c],e:m.e,f:m.f,t:'one',pose:m.f==='scared'?'scare':'idle'})}</button>`).join('')}</div></div>`; const cl=$$('.clues i');
  const ask=()=>F.q(async q=>{ if(!i) await q.say('find'); await q.say('is_'+t.c); cl[0].innerHTML=`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="${D.colors[t.c]}"/></svg>`; await q.say('e'+t.e); cl[1].innerHTML=`<b>${t.e}</b>${part('eye')}`; await q.say('is_'+t.f); cl[2].innerHTML=monster({s:'blob',c:'#d9cdb8',f:t.f,hide:['hand','leg']}); }); F.rep=ask; ask();
  const r=await choose(c,F,$$('.sus'),'0',{word:0,ask,wrong:async()=>{await c.say('n'+rnd(4))}}); if(!r.bad){ rec(t.c,true); } fx('bell'); await praise(c); await c.wait(300); F.step(); }
 finish(c,{stars:F.stars(),bones:F.stars()*4,again:()=>show(Detective)}); }

/* today's surprise: spaced review */
async function Daily(c){ const F=frame(c,{bg:'#1c5f73',bg2:'#0f3b49',room:'party',he:D.help.daily,total:8}); let ws=dueWords().slice(0,8).map(k=>D.word[k]); while(ws.length<8) ws.push(pick(ws)); await F.intro('daily'); for(const w of shuf(ws)){ await findRound(c,F,w,nOpts(w.id)); F.step(); } const first=P.daily!==day(); P.daily=day(); finish(c,{stars:F.stars(),bones:first?25:5,again:null}); }
