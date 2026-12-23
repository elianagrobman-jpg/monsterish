/* All drawings. Bodies, limbs, hats and rooms are 3D renders (tools/r3, made with Blender); this file colours
   them, puts them together and adds the faces, which stay vector so that they can move. */
let UID=0;
const hex=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const icon=(n,cls='')=>`<img class="ic ${cls}" src="art/e/${n}.webp" alt="" draggable="false">`;
const roomURL=id=>`art/rooms/${id}.webp`;

/* ---- colouring. A tinted picture holds the light (left half) and the shine (right half). Key: name|colour|pattern|pattern colour */
const Tint={ url:{}, img:{}, q:[], on:0,
 load(n){ return this.img[n]||(this.img[n]=new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=()=>{ delete this.img[n]; no(); }; i.src=`art/${n}.webp`; })); },
 lin:Float32Array.from({length:256},(_,i)=>{const v=i/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}),
 enc:Uint8ClampedArray.from({length:4097},(_,i)=>{const v=i/4096;return 255*(v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055)}),
 async paint(key){ const [n,c,pat,c2]=key.split('|'), S=SPR[n], w=S[4], h=S[5], I=await this.load(n);
  const cv=document.createElement('canvas'); cv.width=w*2; cv.height=h; const g=cv.getContext('2d',{willReadFrequently:true}); g.drawImage(I,0,0,w*2,h); const L=g.getImageData(0,0,w,h), G=g.getImageData(w,0,w,h).data, a=L.data;
  g.setTransform(w/S[2],0,0,h/S[3],-S[0]*w/S[2],-S[1]*h/S[3]); g.clearRect(S[0],S[1],S[2]*2,S[3]); if(c==='rainbow'){ const r=g.createLinearGradient(30,20,170,200); ['#ff5a5a','#ffb02e','#ffe54a','#58d364','#3fa7ff','#b46bff'].forEach((q,i)=>r.addColorStop(i/5,q)); g.fillStyle=r; } else g.fillStyle=c; g.fillRect(S[0],S[1],S[2],S[3]); if(pat&&PAT[pat]) PAT[pat](g,c2,c); g.setTransform(1,0,0,1,0,0);
  const C=g.getImageData(0,0,w,h).data, lin=this.lin, enc=this.enc;
  for(let i=0;i<a.length;i+=4){ if(!a[i+3]) continue; const d=lin[a[i]]*2, s=lin[G[i]], k=d<1?(1-d)*.32:0; for(let j=0;j<3;j++){ const v=lin[C[i+j]], o=v*d*(1-k*(1-v))+s; a[i+j]=enc[o>=1?4096:o*4096|0]; } }
  cv.width=w; cv.height=h; cv.getContext('2d').putImageData(L,0,0); return URL.createObjectURL(await new Promise(r=>cv.toBlob(r,'image/png'))); },
 /* two at a time, with a breath in between, so that touches and animations stay smooth */
 line(key){ return new Promise((ok,no)=>{ this.q.push([key,ok,no]); this.next(); }); },
 next(){ if(this.on>1||!this.q.length) return; this.on++; const [k,ok,no]=this.q.shift(); this.paint(k).then(ok,no).finally(()=>setTimeout(()=>{ this.on--; this.next(); })); },
 get(key){ return this.url[key]||(this.url[key]=this.line(key).then(u=>this.url[key]=u,()=>{ delete this.url[key]; return ''; })); },
 fill(root){ const L=root.querySelectorAll?[...root.querySelectorAll('image[data-s]')]:[]; if(root.matches&&root.matches('image[data-s]')) L.push(root); for(const e of L){ const k=e.dataset.s, v=this.get(k), done=u=>{ if(u) e.setAttribute('href',u); e.removeAttribute('data-s'); const s=e.closest('.pend'); if(s&&!s.querySelector('image[data-s]')) s.classList.remove('pend'); }; typeof v==='string'?done(v):v.then(done); } } };
new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(n=>n.nodeType===1&&Tint.fill(n)))).observe(document.documentElement,{childList:true,subtree:true});
const PAT={ dots:(g,c,p)=>{ g.fillStyle=c; p.forEach(q=>{g.beginPath();g.arc(q[0],q[1],q[2],0,7);g.fill()}); },
 spots:(g,c)=>PAT.dots(g,c,[[62,150,11],[140,165,14],[145,70,9],[56,95,7],[84,178,8],[152,120,7],[44,128,6],[118,182,6]]),
 stripes:(g,c)=>{ g.strokeStyle=c; g.lineWidth=11; [48,72,150,171,192].forEach(q=>{g.beginPath();g.moveTo(6,q);g.quadraticCurveTo(100,q+(q<100?-14:24),194,q);g.stroke()}); },
 belly:(g,c)=>{ g.save(); g.translate(100,196); g.scale(1,.8); const r=g.createRadialGradient(0,0,36,0,0,56); r.addColorStop(0,c); r.addColorStop(1,c+'00'); g.fillStyle=r; g.fillRect(-70,-70,140,140); g.restore(); },
 egg:(g,c)=>PAT.dots(g,c,[[52,80,16],[106,58,12],[112,124,19],[56,140,13],[84,168,8],[84,102,7],[30,108,7]]) };
/* one picture inside a drawing. c: colour for the ones that take it */
function spr(n,c,o={}){ const S=SPR[n]; if(!S) return ''; const at=`x="${S[0]}" y="${S[1]}" width="${S[2]}" height="${S[3]}"${o.t?` transform="${o.t}"`:''}`; if(!S[6]) return `<image href="art/${n}.webp" ${at}/>`; const k=[n,c,o.pat||'',o.c2||''].join('|'), u=Tint.get(k); return `<image ${typeof u==='string'?`href="${u}"`:`data-s="${k}"`} ${at}/>`; }
const pend=s=>s.includes('data-s=')?s.replace('class="','class="pend '):s;

function fuzz(cx,cy,rx,ry,n,amp){ let d=''; for(let i=0;i<=n;i++){const a=i/n*Math.PI*2-Math.PI/2,m=(i-.5)/n*Math.PI*2-Math.PI/2; const r=1+amp*(i%2?.7:1); const X=cx+Math.cos(a)*rx,Y=cy+Math.sin(a)*ry,Mx=cx+Math.cos(m+.05)*rx*r*1.1,My=cy+Math.sin(m+.05)*ry*r*1.1; d+=i?`Q${Mx.toFixed(1)} ${My.toFixed(1)} ${X.toFixed(1)} ${Y.toFixed(1)}`:`M${X} ${Y}`;} return d+'Z'; }
const SHAPES={
 blob:{d:'M100 35C150 35 168 80 168 125C168 170 145 190 100 190C55 190 32 170 32 125C32 80 50 35 100 35Z',ey:88,my:132,top:36,ax:40,ay:128,hw:46},
 tall:{d:'M100 18C138 18 146 50 146 100C146 160 146 190 100 190C54 190 54 160 54 100C54 50 62 18 100 18Z',ey:66,my:112,top:19,ax:57,ay:122,hw:32},
 cube:{d:'M52 45H148Q166 45 166 63V170Q166 188 148 188H52Q34 188 34 170V63Q34 45 52 45Z',ey:88,my:136,top:46,ax:38,ay:128,hw:54},
 ghost:{d:'M100 25C148 25 160 65 160 105V192Q148 178 135 192Q121 206 107 192Q100 184 93 192Q79 206 65 192Q52 178 40 192V105C40 65 52 25 100 25Z',ey:82,my:126,top:26,ax:44,ay:128,hw:40,noleg:1},
 pear:{d:'M100 30C128 30 135 55 140 85C146 112 172 130 170 158C168 184 140 190 100 190C60 190 32 184 30 158C28 130 54 112 60 85C65 55 72 30 100 30Z',ey:78,my:128,top:31,ax:48,ay:128,hw:28},
 tri:{d:'M100 20C112 20 120 35 130 55L170 155C178 178 165 190 145 190H55C35 190 22 178 30 155L70 55C80 35 88 20 100 20Z',ey:98,my:144,top:22,ax:44,ay:130,hw:20},
 fuzz:{d:fuzz(100,115,68,73,26,.13),ey:92,my:136,top:42,ax:38,ay:130,hw:46},
 wide:{d:'M100 75C160 75 184 100 184 135C184 175 160 190 100 190C40 190 16 175 16 135C16 100 40 75 100 75Z',ey:112,my:152,top:76,ax:24,ay:140,hw:60},
 hump:{d:'M66 34C90 34 94 54 100 54C106 54 110 34 134 34C162 34 168 72 168 120C168 170 150 190 100 190C50 190 32 170 32 120C32 72 38 34 66 34Z',ey:88,my:134,top:50,ax:38,ay:128,hw:46},
};
const EYES={1:[[0,0,27]],2:[[-23,0,20],[23,0,20]],3:[[-31,6,16],[31,6,16],[0,-14,17]],4:[[-38,4,14],[38,4,14],[-13,-8,14],[13,-8,14]],5:[[-40,8,12],[40,8,12],[-20,-12,12],[20,-12,12],[0,8,14]],
 6:[[-40,8,11],[40,8,11],[-20,-12,11],[20,-12,11],[-13,12,11],[13,12,11]],7:[[-40,8,11],[40,8,11],[-22,-12,11],[22,-12,11],[0,-18,11],[-14,12,11],[14,12,11]]};
const EYCOL=[['#4fe0a8','#0c6b49'],['#ffb84a','#8a3d08'],['#6fb8ff','#1c449c'],['#ff8ac0','#8a1f5d']];
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="gE" cx=".42" cy=".34" r=".72"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#f7f6ff"/><stop offset="1" stop-color="#b9b6dc"/></radialGradient>
<radialGradient id="gS"><stop offset=".7" stop-color="#12081f" stop-opacity=".55"/><stop offset="1" stop-color="#12081f" stop-opacity="0"/></radialGradient>
${EYCOL.map((c,i)=>`<radialGradient id="gI${i}" cx=".5" cy=".72" r=".68"><stop offset="0" stop-color="${c[0]}"/><stop offset=".62" stop-color="${mix(c[0],c[1],.6)}"/><stop offset="1" stop-color="${mix(c[1],'#0a0414',.35)}"/></radialGradient>`).join('')}
<radialGradient id="gM" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#8a1c44"/><stop offset=".6" stop-color="#4a0f30"/><stop offset="1" stop-color="#22061c"/></radialGradient>
<linearGradient id="gT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9db0"/><stop offset="1" stop-color="#ea4a74"/></linearGradient>
<linearGradient id="gW" gradientUnits="userSpaceOnUse" x1="0" y1="-10" x2="0" y2="22"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e9dfcf"/></linearGradient>
<radialGradient id="gB"><stop offset="0" stop-color="#ff4f7d" stop-opacity=".6"/><stop offset="1" stop-color="#ff4f7d" stop-opacity="0"/></radialGradient>
<radialGradient id="gF"><stop offset="0" stop-opacity=".5"/><stop offset=".6" stop-opacity=".3"/><stop offset="1" stop-opacity="0"/></radialGradient>
<radialGradient id="gG" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#eef0ff"/><stop offset="1" stop-color="#a9b2ea"/></radialGradient>
</defs></svg>`);

function lid(x,y,r,a1,a2,fill){ const p=a=>[(x+Math.cos(a*Math.PI/180)*r).toFixed(1),(y+Math.sin(a*Math.PI/180)*r).toFixed(1)],A=p(a1),B=p(a2); return `<path d="M${A} A${r} ${r} 0 ${a2-a1>180?1:0} 1 ${B}Z" fill="${fill[0]}"/><path d="M${A}L${B}" stroke="${fill[1]}" stroke-width="${(r*.16).toFixed(1)}" stroke-linecap="round"/>`; }
function eye(x,y,r,f,c,i){
 const side=x<98?-1:x>102?1:0, lc=[mix(c,'#1a1030',.12),mix(c,'#1a1030',.5)], R=r+1.2, ln=(d,w)=>`<path d="${d}" fill="none" stroke="#1d0f2c" stroke-width="${w}" stroke-linecap="round"/>`, sock=`<circle cx="${x}" cy="${y+r*.12}" r="${r*1.32}" fill="url(#gS)"/>`;
 if(f==='sleep') return ln(`M${x-r*.8} ${y}Q${x} ${y+r*.7} ${x+r*.8} ${y}`,5.5);
 if(f==='laugh') return ln(`M${x-r*.8} ${y+r*.3}Q${x} ${y-r*.8} ${x+r*.8} ${y+r*.3}`,6);
 if(f==='sick') return `${sock}<circle cx="${x}" cy="${y}" r="${r}" fill="url(#gE)"/>${ln(`M${x} ${y}c${r*.3} ${-r*.4} ${r*.7} 0 ${r*.35} ${r*.4}c${-r*.6} ${r*.4} ${-r*1.1} ${-r*.4} ${-r*.6} ${-r*.8}c${r*.8} ${-r*.5} ${r*1.3} ${r*.3} ${r*.9} ${r*.9}`,3)}${lid(x,y,R,190,350,lc)}`;
 let px=-side*r*.08,py=r*.04,pr=r*.6;
 if(f==='scared'||f==='wow'){pr=r*.34} if(f==='silly'){px=-side*r*.38;py=(i%2?-1:1)*r*.28;pr=r*.52} if(f==='hungry'){py=-r*.24;pr=r*.66} if(f==='sad'){py=r*.18;pr=r*.64} if(f==='sleepy'){py=r*.3}
 const X=x+px,Y=y+py,n=v=>v.toFixed(1);
 let s=`${sock}<g class="eye" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gE)"/><g class="pup"><circle cx="${n(X)}" cy="${n(Y)}" r="${n(pr)}" fill="url(#gI${i%4})"/><circle cx="${n(X)}" cy="${n(Y)}" r="${n(pr*.56)}" fill="#0d0616"/><ellipse cx="${n(X)}" cy="${n(Y+pr*.62)}" rx="${n(pr*.5)}" ry="${n(pr*.2)}" fill="#fff" opacity=".28"/><ellipse cx="${n(X-pr*.34)}" cy="${n(Y-pr*.42)}" rx="${n(Math.max(2,pr*.32))}" ry="${n(Math.max(1.7,pr*.26))}" fill="#fff"/><circle cx="${n(X+pr*.42)}" cy="${n(Y+pr*.3)}" r="${n(Math.max(1,pr*.13))}" fill="#fff" opacity=".9"/></g>`;
 if(f==='angry') s+=side<0?lid(x,y,R,212,372,lc):side?lid(x,y,R,168,328,lc):lid(x,y,R,200,340,lc);
 if(f==='sad') s+=side<0?lid(x,y,R,168,322,lc):side?lid(x,y,R,218,372,lc):lid(x,y,R,200,340,lc);
 if(f==='sleepy') s+=lid(x,y,R,176,364,lc);
 return s+'</g>';
}
function mouth(f,t,y,w=1){
 const g=b=>`<g transform="translate(100 ${y}) scale(${w})"><g class="mouth">${b}</g></g>`, id='mo'+(++UID), W='fill="url(#gW)" stroke="url(#gW)" stroke-width="2.5" stroke-linejoin="round"';
 const teeth={fangs:`<path d="M-20 -9l5 13 6-11zM20 -9l-5 13-6-11z" ${W}/>`,one:`<path d="M-4 -8h15v10q-7 4-15 0z" ${W}/>`,many:`<path d="M-28 -10l6 11 6-9 6 11 6-9 5 9 6-11 6 9 6-11 6 9 5-12z" ${W}/><path d="M-20 24l6-10 7 11 7-11 7 11 7-11 6 9v8h-40z" ${W}/>`,none:''}[t||'none'];
 const open=(p,x='')=>g(`<clipPath id="${id}"><path d="${p}"/></clipPath><path d="${p}" fill="url(#gM)" stroke="#1a0618" stroke-opacity=".5" stroke-width="3" stroke-linejoin="round"/><g clip-path="url(#${id})"><ellipse cx="0" cy="25" rx="19" ry="13" fill="url(#gT)"/><ellipse cx="-5" cy="18" rx="7" ry="2.500" fill="#fff" opacity=".4"/>${teeth}</g>${x}`);
 const line=(p,x='')=>g(`<path d="${p}" fill="none" stroke="#1d0f2c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${x}`);
 switch(f){
  case 'sad': return line('M-20 10Q0 -12 20 10', t==='one'?`<path d="M-5 1h10v8h-10z" ${W}/>`:'');
  case 'angry': return g(`<rect x="-30" y="-10" width="60" height="25" rx="11" fill="url(#gM)"/><path d="M-26 -7l7 9 7-9 6 9 6-9 7 9 6-9 7 9 6-9zM-26 12l7-8 7 8 6-8 6 8 7-8 6 8 7-8 6 8z" ${W}/>`);
  case 'scared': return g(`<path d="M-26 2q6 -12 13 0t13 0 13 0 13 0v8q-6 10 -13 0t-13 0-13 0-13 0z" fill="url(#gW)" stroke="#1d0f2c" stroke-width="5" stroke-linejoin="round"/>`);
  case 'sleepy': return g('<ellipse cx="0" cy="4" rx="9" ry="11" fill="url(#gM)"/>');
  case 'sleep': return g('<ellipse cx="0" cy="4" rx="7" ry="6" fill="url(#gM)"/>');
  case 'sick': return line('M-24 4q6 -9 12 0t12 0 12 0 12 0','<ellipse cx="-34" cy="-8" rx="11" ry="8" fill="#a5ef4f" opacity=".6"/><ellipse cx="34" cy="-8" rx="11" ry="8" fill="#a5ef4f" opacity=".6"/>');
  case 'silly': return open('M-28 -8Q0 -2 28 -8Q26 20 0 20Q-26 20 -28 -8Z','<path class="tongue" d="M-4 8c-2 14 -2 32 9 32s12 -18 10 -32z" fill="url(#gT)"/><path d="M6 12v16" stroke="#d6456a" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="2" cy="22" rx="2" ry="7" fill="#fff" opacity=".45"/>');
  case 'hungry': return open('M-28 -8Q0 -2 28 -8Q26 24 0 24Q-26 24 -28 -8Z','<path class="drool" d="M20 6c-6 12 -5 22 0 22s6 -10 0 -22z" fill="#c4f0ff"/>');
  case 'wow': case 'eat': return open('M0 -18C22 -18 28 0 28 10C28 28 14 32 0 32C-14 32 -28 28 -28 10C-28 0 -22 -18 0 -18Z');
  case 'sing': return open('M0 -12C12 -12 15 -2 15 6C15 18 8 20 0 20C-8 20 -15 18 -15 6C-15 -2 -12 -12 0 -12Z');
  case 'smile': return line('M-22 -2Q0 18 22 -2', t==='one'?`<path d="M-2 9h10v9q-4 2-10 0z" ${W}/>`:'');
  default: return open('M-28 -8Q0 -2 28 -8Q26 24 0 24Q-26 24 -28 -8Z');
 }}

/* o: s shape, c colour, e eyes, t teeth, f feeling, pose, hair, horns, ears, nose, pat, acc[], hide[]
   Every picture was rendered on the "blob" body (half width 46, top 36, eyes at 88), and moves from there to fit the others */
const FURRY={blob:1,tall:1,tri:1,fuzz:1,hump:1,wide:1};
function monster(o={},cls=''){
 const S=SHAPES[o.s]||SHAPES.blob, sh=SHAPES[o.s]?o.s:'blob', c=o.c||'#4cc13c', f=o.f||'happy', hide=o.hide||[], acc=o.acc||[], has=x=>acc.includes(x), no=x=>hide.includes(x);
 const ink='#1a1030', l=mix(c,'#ffffff',.5), pc=mix(c,ink,.42), hc=mix(c,ink,.3), ma=FURRY[sh]?'F':'C', hx=S.hw, top=S.top, ey=S.ey, pose=o.pose||'idle', n=v=>+v.toFixed(2), mir='translate(200 0) scale(-1 1) ', wide=(100-S.ax)/60;
 const pair=(k,q,t,g)=>[0,1].map(i=>g?`<g class="${g} ${i?'r':'l'}">${spr(k,q,{t:(i?mir:'')+t})}</g>`:spr(k,q,{t:(i?mir:'')+t})).join(''), side=`translate(${46-hx} ${top-36})`, onTop=`translate(0 ${top-36})`, fit=k=>`translate(${n(100-100*k)} ${top-36}) scale(${n(k)} 1)`, hat=`translate(100 ${top+10}) scale(${hx<34?.84:1}) translate(-100 -46)`;
 let back='',front='',arms='';
 if(has('wings')) back+=pair('a_wing','','','wing');
 if(has('cape')) back+=`<g class="cape">${spr('a_cape','',{t:`translate(0 ${S.ay-128})`})}</g>`;
 if(!S.noleg&&!no('leg')) back+=['l','r'].map((k,i)=>`<g class="leg ${k}">${spr('leg'+ma,mix(c,ink,.1),{t:`translate(${i?126:74} 176)`})}</g>`).join('');
 if(!no('ear')&&o.ears) back+=o.ears==='bolt'?pair('bolt','',`translate(${S.ax-40} ${ey-88})`):pair('ear_'+o.ears,mix(c,ink,.08),side);
 if(o.horns==='two') back+=pair('horn','',side); if(o.horns==='uni') back+=spr('uni','',{t:onTop});
 if(!no('hair')&&o.hair) ({ tuft:()=>back+=spr('tuft',hc,{t:onTop}), mohawk:()=>back+=spr('mohawk','',{t:onTop}), curl:()=>back+=spr('curl',hc,{t:fit(Math.max(.7,hx/50))}), long:()=>back+=spr('long',hc,{t:fit(Math.max(.68,(hx+8)/54))}), flat:()=>front+=spr('flat','',{t:fit(hx/46)}), ant:()=>back+=spr('antS',hc,{t:onTop})+spr('antB','',{t:onTop}), bow:()=>front+=spr('bow','',{t:onTop}) }[o.hair]||(()=>{}))();
 const pat={spots:pc,stripes:pc,belly:l}[o.pat], body=spr('b_'+sh,has('rainbow')?'rainbow':c,pat?{pat:o.pat,c2:pat}:{})+(o.pat==='drip'?spr('drip',mix(c,'#e8ffb0',.18),{t:`translate(${n(100-100*wide)} 0) scale(${n(wide)} 1)`}):'')+(o.pat==='stitch'?`<path d="M140 58l14 26M138 72l12 -6M144 82l12 -6M52 160h34M58 153v14M68 153v14M78 153v14" stroke="${mix(c,ink,.6)}" stroke-width="4.500" stroke-linecap="round"/>`:'');
 if(!no('hand')){ const y=S.ay,P={idle:[[S.ax-16,y+36],[S.ax-16,y+36]],wave:[[S.ax-16,y+36],[S.ax-20,y-42]],up:[[S.ax-18,y-44],[S.ax-18,y-44]],clap:[[84,y+20],[84,y+20]],hold:[[76,y+22],[76,y+22]],scare:[[S.ax-22,y-34],[S.ax-22,y-34]],hip:[[S.ax-2,y+38],[S.ax-18,y-40]]}[pose]||[[S.ax-16,y+36],[S.ax-16,y+36]];
  arms=P.map(([X,Y],i)=>{ const x=S.ax+7,dx=X-x,dy=Y-y,up=dy<-8,a=up?Math.atan2(dx,-dy):Math.atan2(-dx,dy),k=clampN(Math.hypot(dx,dy)/44,.9,1.25); return `<g class="arm ${i?'r':'l'}" style="transform-origin:${i?200-x:x}px ${y}px">${spr('arm'+(up?'U':'D')+ma,mix(c,ink,.06),{t:`${i?mir:''}translate(${x} ${y}) rotate(${n(a*57.3)}) scale(1 ${n(k)})`})}</g>`; }).join(''); }
 const E=EYES[no('eye')?0:(o.e||2)]||[], small=sh==='tall'||sh==='pear'?.86:1;
 let face=no('eye')?'':`<g transform="translate(100 ${ey}) scale(${small}) translate(-100 ${-ey})">${E.map((q,i)=>eye(100+q[0],ey+q[1],q[2],f,c,i)).join('')}</g>`;
 if((o.nose||o.showNose)&&!no('nose')){ const ny=(ey+S.my)/2+4; face+=spr('nose',mix(c,ink,.3),{t:`translate(0 ${n(ny-108)})`})+(o.nose?`<path class="drool" d="M106 ${ny+7}c-3 10 0 18 4 18s5 -10 1 -18z" fill="#c8f060"/>`:''); }
 if(!no('mouth')) face+=mouth(f,no('tooth')?'none':o.t,S.my+(o.nose||o.showNose?6:0),small);
 if(f==='sad') face+=`<path class="tear" d="M70 ${ey+20}c-7 11 -5 17 0 17s7 -6 0 -17z" fill="#a8e6ff"/>`;
 if(f==='angry') face+=`<g class="steam" fill="#fff" opacity=".85">${[[S.ax-6,-20,7],[S.ax-18,-28,5],[206-S.ax,-20,7],[218-S.ax,-28,5]].map(q=>`<circle cx="${q[0]}" cy="${ey+q[1]}" r="${q[2]}"/>`).join('')}</g>`;
 if(f==='happy'||f==='laugh') face+=[-1,1].map(k=>`<ellipse cx="${n(100+k*hx*.9)}" cy="${S.my-9}" rx="14" ry="10" fill="url(#gB)"/>`).join('');
 const put=(k,t)=>has(k)&&(front+=spr('a_'+k,'',{t})), w=dy=>`translate(${n(100-100*wide)} ${dy}) scale(${n(wide)} 1)`;
 put('glasses',`translate(0 ${ey-88})`); put('ninja',w(ey-88)); put('patch',w(ey-88)); put('bowtie',`translate(0 ${S.my-132})`); if(has('phones')) front+=spr('a_phones','',{t:`translate(${n(100-100*wide)} ${top-36-(ey-top-52)*.2}) scale(${n(wide)} ${n(1+(ey-top-52)/90)})`}); put('partyhat',hat); put('tophat',hat); put('crown',hat); put('propeller',hat); if(has('propeller')) front+=`<g transform="${hat}"><g class="prop">${spr('a_blades','')}</g></g>`;
 const zz=f==='sleep'?'<g class="zz" fill="#fff" font-family="Andika,sans-serif" font-weight="700"><text x="150" y="50" font-size="26">Z</text><text x="170" y="28" font-size="18">z</text></g>':'', pv=['clap','hold'].includes(pose);
 return pend(`<svg class="mon ${pose} f-${f} ${cls}" viewBox="-14 -34 228 252" aria-hidden="true"><ellipse class="shadow" cx="100" cy="211" rx="${n(76*Math.max(.8,wide))}" ry="9" fill="url(#gF)"/><g class="all">${back}${pv?'':arms}<g class="bod">${body}${face}${front}</g>${pv?arms:''}</g>${zz}</svg>`);
}
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
const mon=(id,f,x={},cls)=>{const m=D.mon[id]; return monster({...m.look,...(f?{f}:{}),...x},cls)};

/* a small round ghost */
const ghost=(c='#f4f7ff',f='happy',cls='')=>monster({s:'ghost',c,e:2,t:'none',f,hide:['hand']},'gh '+cls);

/* word pictures */
const one=(n,vb)=>`<svg viewBox="${vb||SPR[n].slice(0,4).join(' ')}" class="ic">${spr(n)}</svg>`;
const slimeJar=c=>pend(`<svg viewBox="0 0 120 120" class="ic">${spr("jarS",c)}<g opacity=".55">${spr("jarG")}</g></svg>`);
const boxScene=k=>one('x_'+k);
const part=k=>one('p_'+k);
const actLook={s:'blob',c:'#8a5be0',e:2,t:'one',horns:'two',pat:'belly'};
const talkLook={s:'hump',c:'#4fb7f0',e:2,t:'one',hair:'ant'};
const NUM=['one','two','three','four','five','six','seven','eight','nine','ten'];
function wrap(a,over=''){ return `<span class="combo">${a}${over}</span>`; }
const sym={ yes:'<svg class="ov tr" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#2fae4a"/><path d="M10 21l7 8 14-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 no:'<svg class="ov tr" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#e0303c"/><path d="M12 12l16 16M28 12L12 28" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>',
 heart:'<svg class="ov tr" viewBox="0 0 40 40"><path d="M20 37C4 25 2 17 4 11C7 3 17 4 20 12C23 4 33 3 36 11C38 17 36 25 20 37Z" fill="#ff3d6e"/></svg>',
 goo:'<svg class="ov goo" viewBox="0 0 200 90" preserveAspectRatio="none"><path d="M0 40Q24 14 50 34T100 30 150 34 200 34V90H0Z" fill="#58c936"/><circle cx="30" cy="60" r="7" fill="#a6ee86"/><circle cx="160" cy="66" r="9" fill="#a6ee86"/><circle cx="90" cy="72" r="5" fill="#a6ee86"/></svg>',
 away:'<svg class="ov bl" viewBox="0 0 60 40"><path d="M22 4L6 20L22 36M7 20H54" fill="none" stroke="#2d7ff0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
function pic(id){
 if(D.emoji[id]) return icon(D.emoji[id]);
 if(D.colors[id]) return slimeJar(D.colors[id]);
 const n=NUM.indexOf(id)+1; if(n) return `<span class="num"><b>${one('n_'+n)}</b><i>${Array.from({length:n},()=>'<svg viewBox="0 0 60 70"><path d="M30 2C54 2 56 24 56 40V66Q48 56 40 66Q30 74 20 66Q12 56 4 66V40C4 24 6 2 30 2Z" fill="url(#gG)" stroke="#6f7fd0" stroke-width="2"/><ellipse cx="21" cy="30" rx="4.500" ry="6" fill="#160c22"/><ellipse cx="39" cy="30" rx="4.500" ry="6" fill="#160c22"/></svg>').join('')}</i></span>`;
 if(['eye','nose','mouth','ear','hand','leg','hair','tooth'].includes(id)) return part(id);
 if(['in','on','under'].includes(id)) return boxScene(id);
 if(['happy','sad','angry','scared','sleepy','hungry','silly','sick'].includes(id)) return monster({s:'blob',c:{happy:'#ffc62e',sad:'#4b9be8',angry:'#e8412f',scared:'#b89cf0',sleepy:'#6f86c9',hungry:'#ff8f3a',silly:'#ff7fc0',sick:'#a9cf6d'}[id],e:2,t:id==='happy'?'one':'fangs',f:id,ears:'round',pose:id==='scared'?'scare':'idle'});
 switch(id){
  case 'jump': return monster({...actLook,pose:'up'},'a-jump'); case 'dance': return monster({...actLook,pose:'hip',f:'laugh'},'a-dance');
  case 'sleep': return monster({...actLook,f:'sleep'},'a-sleep'); case 'run': return monster({...actLook,f:'wow'},'a-run');
  case 'eat': return wrap(monster({...actLook,f:'eat',pose:'hold'},'a-eat'),icon('hamburger','ov mid')); case 'clap': return monster({...actLook,pose:'clap',f:'laugh'},'a-clap');
  case 'sing': return wrap(monster({...actLook,f:'sing',pose:'up'},'a-sing'),'<svg class="ov tr" viewBox="0 0 40 40"><path d="M14 32V8L34 4V28" fill="none" stroke="#ff4f8b" stroke-width="5"/><circle cx="9" cy="32" r="6" fill="#ff4f8b"/><circle cx="29" cy="28" r="6" fill="#ff4f8b"/></svg>');
  case 'fly': return monster({...actLook,acc:['wings'],pose:'up'},'a-fly');
  case 'hello': return monster({...talkLook,pose:'wave'},'a-wave'); case 'goodbye': return wrap(monster({...talkLook,pose:'wave',f:'smile'},'a-wave a-leave'),sym.away);
  case 'please': return wrap(monster({...talkLook,pose:'hold',f:'hungry'}),icon('soft-ice-cream','ov tr')); case 'thankyou': return wrap(monster({...talkLook,pose:'hold',f:'laugh'}),icon('wrapped-gift','ov mid')+sym.heart);
  case 'yes': return wrap(monster({...talkLook,pose:'up',f:'laugh'},'a-nod'),sym.yes); case 'no': return wrap(monster({...talkLook,f:'angry'},'a-shakeh'),sym.no);
  case 'help': return wrap(monster({...talkLook,pose:'up',f:'scared'}),sym.goo); case 'goodnight': return wrap(monster({...talkLook,f:'sleep'}),icon('full-moon','ov tl'));
 }
 const L={queen:'princess',van:'minibus',king:'',zombie:'',yellow:''}[id];
 if(L) return icon(L); if(id==='king') return mon('king'); if(id==='zombie') return mon('zumba');
 return '';
}
const skel={ pie:one('pie'), splat:c=>pend(`<svg viewBox="0 0 200 200" class="ic">${spr('splat',c)}</svg>`) };
const sockSVG=one('sock');
const eggSVG=(c='#ffd76a',c2='#ff4f8b')=>pend(`<svg viewBox="0 0 160 190" class="eggs"><ellipse cx="80" cy="180" rx="58" ry="9" fill="url(#gF)"/>${spr('egg',c,{pat:'egg',c2})}<path class="ck c1" d="M34 96l16 12 12 -18 16 20 14 -18"/><path class="ck c2" d="M92 92l14 18 14 -14 20 10M76 110l8 24 -12 14"/></svg>`);
const boneSVG=one('bone').replace('class="ic"','class="bone"');
const stars=(n,t=3)=>`<span class="stars">${Array.from({length:t},(_,i)=>`<svg viewBox="0 0 48 48" class="${i<n?'on':''}">${spr('star')}</svg>`).join('')}</span>`;
