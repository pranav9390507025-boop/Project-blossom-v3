/* PROJECT BLOSSOM V3 — V2 experience build */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let scene=1, highestUnlockedScene=1, timers=[], introDone=false;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function clearTimers(){timers.forEach(clearTimeout);timers=[]}
function later(fn,ms){const t=setTimeout(fn,ms);timers.push(t);return t}
function showScene(n, force=false){
  if(!force && n>highestUnlockedScene+1)return;
  if(!force && n<1)return;
  clearTimers(); if(scene===1)cancelAnimationFrame(introRAF); scene=n;
  highestUnlockedScene=Math.max(highestUnlockedScene,n);
  $$('.scene').forEach((s,i)=>s.classList.toggle('active',i===n-1));
  if(n===1) startIntro();
  if(n===2) startGift();
  if(n===3) startExistence();
  if(n===4) startBook();
  if(n===5) startLetter();
  if(n===6) startCake();
  if(n===7) startConstellation();
  if(n===8) startFinale();
}
function revealButton(id){$(id)?.classList.remove('hidden')}


/* ---------- PHOTO PATH FIX ---------- */
/* SPCK project structure: index.html + images/shivani.jpg */
document.querySelectorAll('img[alt="Shivani"]').forEach(img=>{
  img.src='images/shivani.jpg';
  img.onerror=()=>{
    if(!img.dataset.fallback){
      img.dataset.fallback='1';
      img.src='assets/shivani.jpg';
    }
  };
});

/* ---------- INTRO ---------- */
const intro=[
 {title:"For Someone Truly Special 💖",subtitle:"Made With Lots Of Love 🫶",duration:4700},
 {title:"Made With Unconditional Love 💓",special:"By Pranav",subtitle:"Because Some People Deserve More Than Just Wishes",duration:5200},
 {title:"Happy Birthday ....",special:"Shivani 💓🫂",subtitle:"A Beautiful Existence Of Yours Turns 18",duration:7200},
 {title:"Today Is All About Celebrating You",subtitle:"A Day Filled With Smiles And Beautiful Memories",duration:4300},
 {title:"I've Made Something Special For You",subtitle:"Something Crafted Only For You And For This Day",duration:4300},
 {title:"A Gift Filled With Memories",subtitle:"Lets Begin This Beautiful Journey Together",duration:4700}
];
const ic=$('#introCanvas'),ictx=ic.getContext('2d');
let W=0,H=0,stars=[],heartGalaxy=[],introStart=0,introRAF=0;
function resizeCanvas(c){c.width=Math.max(1,Math.floor(innerWidth*devicePixelRatio));c.height=Math.max(1,Math.floor(innerHeight*devicePixelRatio));c.style.width=innerWidth+'px';c.style.height=innerHeight+'px'}
function initIntroStars(){
 resizeCanvas(ic);W=innerWidth;H=innerHeight;stars=[];heartGalaxy=[];
 for(let i=0;i<(innerWidth<=600?170:260);i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.35+.16,a:.18+Math.random()*.7,phase:Math.random()*Math.PI*2,color:Math.random()<.1?'#c8bbff':(Math.random()<.16?'#ffd9a5':'#fff')});
 const cx=W/2,cy=H*.49,scale=Math.min(W,H)*.0205;
 for(let i=0;i<(innerWidth<=600?720:1100);i++){
   const t=Math.random()*Math.PI*2;
   const x0=16*Math.pow(Math.sin(t),3),y0=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
   const band=Math.random()<.64?((Math.random()-.5)*2.1):(Math.random()-.5)*7.0;
   heartGalaxy.push({x:cx+x0*scale+band*scale*.18,y:cy+y0*scale+band*scale*.18,r:.3+Math.random()*1.35,a:.3+Math.random()*.68,phase:Math.random()*6.28,color:Math.random()<.18?'#ff9fd1':(Math.random()<.34?'#c8bbff':'#fff')});
 }
 for(let i=0;i<(innerWidth<=600?180:300);i++){
   const a=Math.random()*Math.PI*2,rad=Math.pow(Math.random(),1.7)*Math.min(W,H)*.14;
   heartGalaxy.push({x:cx+Math.cos(a)*rad*1.5,y:cy+Math.sin(a)*rad*.32,r:.25+Math.random()*1.1,a:.2+Math.random()*.62,phase:Math.random()*6.28,color:Math.random()<.45?'#ffd27a':'#fff'});
 }
}
function drawStar(ctx,x,y,r,color,alpha){
 ctx.globalAlpha=Math.max(0,Math.min(1,alpha));ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,Math.max(.2,r),0,Math.PI*2);ctx.fill();
}
function drawIntro(now){
 const elapsed=now-introStart,cx=W/2,cy=H*.49;
 ictx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);ictx.clearRect(0,0,W,H);ictx.fillStyle='#000';ictx.fillRect(0,0,W,H);
 /* 0–1.5s: absolute black. */
 if(elapsed>=1500 && elapsed<3300){
   const p=Math.min(1,(elapsed-1500)/1800),ease=1-Math.pow(1-p,3),pulse=.86+.14*Math.sin(now*.022);
   const coreR=.35+2.2*ease*pulse,glowR=3+28*ease;
   const g=ictx.createRadialGradient(cx,cy,0,cx,cy,glowR);
   g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.08,'rgba(255,248,232,.9)');g.addColorStop(.24,'rgba(255,210,155,.28)');g.addColorStop(1,'rgba(255,255,255,0)');
   ictx.fillStyle=g;ictx.beginPath();ictx.arc(cx,cy,glowR,0,Math.PI*2);ictx.fill();
   drawStar(ictx,cx,cy,coreR,'#fff',1);
 }
 /* 3.3–4.3s: energy gathers around the star. */
 if(elapsed>=3300 && elapsed<4300){
   const q=(elapsed-3300)/1000,p=1-Math.pow(1-q,3),pulse=.86+.14*Math.sin(now*.026);
   const radius=8+64*p;
   const g=ictx.createRadialGradient(cx,cy,0,cx,cy,radius);
   g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.08,'rgba(255,246,222,.9)');g.addColorStop(.25,`rgba(255,185,110,${.34*p*pulse})`);g.addColorStop(.52,`rgba(170,130,255,${.12*p})`);g.addColorStop(1,'rgba(255,255,255,0)');
   ictx.fillStyle=g;ictx.beginPath();ictx.arc(cx,cy,radius,0,Math.PI*2);ictx.fill();
   const flare=5+25*p;ictx.strokeStyle=`rgba(255,250,238,${.48+.4*p})`;ictx.lineWidth=.4+1.2*p;ictx.beginPath();ictx.moveTo(cx-flare,cy);ictx.lineTo(cx+flare,cy);ictx.moveTo(cx,cy-flare);ictx.lineTo(cx,cy+flare);ictx.stroke();
 }
 /* 4.3–4.75s: the star is gone; only the blast remains. */
 if(elapsed>=4300 && elapsed<4750){
   const p=(elapsed-4300)/450,intensity=1-Math.pow(p,.7),maxR=Math.max(W,H)*.34,r=maxR*(.08+.92*(1-Math.pow(1-p,2)));
   const g=ictx.createRadialGradient(cx,cy,0,cx,cy,Math.max(2,r));
   g.addColorStop(0,`rgba(255,255,255,${intensity})`);g.addColorStop(.07,`rgba(255,247,225,${intensity*.86})`);g.addColorStop(.22,`rgba(255,192,112,${intensity*.25})`);g.addColorStop(1,'rgba(255,255,255,0)');
   ictx.fillStyle=g;ictx.beginPath();ictx.arc(cx,cy,Math.max(2,r),0,Math.PI*2);ictx.fill();
 }
 /* 4.75–6.25s: travelling shock waves, with NO central star. */
 if(elapsed>=4750 && elapsed<6250){
   const p=(elapsed-4750)/1500,maxD=Math.hypot(W,H)*.76;
   for(let k=0;k<3;k++){
     const q=Math.max(0,p-k*.14),r=maxD*Math.min(1,q),a=Math.max(0,1-q)*(.72-k*.15);
     if(r>0){ictx.globalAlpha=a;ictx.strokeStyle=k===1?'#bcb3ff':'#f2e9ff';ictx.lineWidth=Math.max(.3,3.5*(1-q));ictx.beginPath();ictx.arc(cx,cy,r,0,Math.PI*2);ictx.stroke()}
   }
   ictx.globalAlpha=.06*(1-p);ictx.fillStyle='#fff';ictx.fillRect(0,0,W,H);
 }
 /* New stars appear only after the wave has travelled away. */
 if(elapsed>=6250){
   const p=Math.min(1,(elapsed-6250)/1600),ease=1-Math.pow(1-p,3);
   ictx.globalAlpha=ease;
   for(const s of stars){
     const tw=.64+.36*Math.sin(now*.0018+s.phase);
     drawStar(ictx,s.x,s.y,s.r,s.color,s.a*ease*tw);
   }
   ictx.globalAlpha=1;
 }
 /* Heart galaxy begins after a clean 2s pause following the star-field arrival. */
 if(elapsed>=8250){
   const p=Math.min(1,(elapsed-8250)/1900),ease=1-Math.pow(1-p,3);
   for(const s of heartGalaxy){
     const x=cx+(s.x-cx)*ease,y=cy+(s.y-cy)*ease;
     drawStar(ictx,x,y,s.r,s.color,s.a*ease*(.72+.28*Math.sin(now*.0017+s.phase)));
   }
   const disk=ictx.createRadialGradient(cx,cy,0,cx,cy,Math.max(2,Math.min(W,H)*.14));
   disk.addColorStop(0,'rgba(255,255,255,.95)');disk.addColorStop(.05,'rgba(255,240,199,.74)');disk.addColorStop(.16,'rgba(255,181,106,.32)');disk.addColorStop(.42,'rgba(255,104,190,.14)');disk.addColorStop(1,'rgba(0,0,0,0)');
   ictx.fillStyle=disk;ictx.fillRect(0,0,W,H);
 }
 ictx.globalAlpha=1;
 if(scene===1)introRAF=requestAnimationFrame(drawIntro);
}
async function typeText(el,text,speed=105){
 el.textContent='';el.classList.add('typing');
 for(const ch of text){if(scene!==1)return;el.textContent+=ch;await sleep(speed)}
 el.classList.remove('typing');
}
async function startIntro(){
 initIntroStars();introStart=performance.now();cancelAnimationFrame(introRAF);introRAF=requestAnimationFrame(drawIntro);
 const title=$('#introTitle'),special=$('#introSpecial'),sub=$('#introSubtitle');
 $('#introNext').classList.add('hidden');title.textContent='';special.textContent='';sub.textContent='';
 /* 8.25s heart formation + 3.5s hold = cinematic text starts at 11.75s. */
 await sleep(11750);
 if(scene!==1)return;
 for(let i=0;i<intro.length;i++){
   title.className='intro-title';special.className='intro-special';sub.className='intro-subtitle';title.textContent='';special.textContent='';sub.textContent='';
   await sleep(120);title.textContent=intro[i].title;title.classList.add('show');
   await sleep(850);
   if(intro[i].special)await typeText(special,intro[i].special,110);
   await sleep(180);sub.textContent=intro[i].subtitle;sub.classList.add('show');
   await sleep(Math.max(800,intro[i].duration-1030)+1500);
   title.classList.remove('show');special.classList.remove('typing');sub.classList.remove('show');
   await sleep(850);
 }
 if(scene===1)revealButton('#introNext');
}
$('#introNext').onclick=()=>showScene(2);

/* ---------- GIFT ---------- */
function addBlossoms(){
 const layer=$('#blossomBg');
 for(let i=0;i<16;i++){const e=document.createElement('span');e.textContent=['🌹','🌸','🪻','🌷','🌺','🎀'][i%6];e.style.cssText=`position:absolute;left:${5+Math.random()*90}%;top:${10+Math.random()*82}%;font-size:${18+Math.random()*25}px;opacity:${.35+Math.random()*.45};transform:rotate(${Math.random()*50-25}deg)`;layer.appendChild(e)}
}
function startGift(){addBlossoms();$('#giftNext').classList.add('hidden');$('#revealFrame').classList.remove('show');$('#giftZone').classList.remove('opened')}
let giftOpened=false;
$('#giftZone').onclick=()=>{
 if(giftOpened)return;giftOpened=true;
 $('#giftZone').classList.add('opened');
 later(()=>$('#revealFrame').classList.add('show'),650);
 later(()=>revealButton('#giftNext'),1900);
}
$('#giftNext').onclick=()=>showScene(3);

/* ---------- EXISTENCE ---------- */
function ageParts(from,to){
 let years=to.getFullYear()-from.getFullYear();
 let anchor=new Date(from);anchor.setFullYear(from.getFullYear()+years);
 if(anchor>to){years--;anchor.setFullYear(from.getFullYear()+years)}
 let diff=to-anchor;
 const days=Math.floor(diff/86400000);diff-=days*86400000;
 const hours=Math.floor(diff/3600000);diff-=hours*3600000;
 const mins=Math.floor(diff/60000);diff-=mins*60000;
 const secs=Math.floor(diff/1000);
 return [years,days,hours,mins,secs]
}
function startExistence(){
 const birth=new Date(2008,7,24,6,0,0);
 const tick=()=>{const a=ageParts(birth,new Date());['years','days','hours','minutes','seconds'].forEach((id,i)=>$('#'+id).textContent=a[i].toLocaleString())};
 tick();const iv=setInterval(tick,1000);timers.push(()=>clearInterval(iv));
 $('#existNext').classList.add('hidden');later(()=>revealButton('#existNext'),5500);
}
$('#existNext').onclick=()=>showScene(4);

/* ---------- BOOK ---------- */
const journey = [
  CONFIG.journeyLetter.introduction,
  ...CONFIG.journeyLetter.content.split(/\n\s*\n/),
  ...CONFIG.journeyContinuation.content.split(/\n\s*\n/)
].map(v=>v.trim().replace(/,([A-Za-z])/g, ', $1').replace(/\.([A-Za-z])/g, '. $1'));

/*
 * The journey is paginated globally, not paragraph-by-paragraph.
 * This keeps the left page first, never cuts a sentence, and distributes
 * the complete story across an even 16 printed pages so the final spread
 * never has an accidental empty page.
 */
function sentenceList(text){
  return (text.match(/[^.!?]+(?:[.!?]+|$)/g)||[]).map(v=>v.trim()).filter(Boolean);
}
function buildJourneyPages(){
  const sentences=[];
  journey.forEach((paragraph,pIndex)=>{
    sentenceList(paragraph).forEach(sentence=>sentences.push({sentence,pIndex,words:sentence.split(/\s+/).filter(Boolean).length}));
  });
  const PAGE_COUNT=16;
  const totalWords=sentences.reduce((n,s)=>n+s.words,0);
  const target=totalWords/PAGE_COUNT;
  const prefix=[0];
  sentences.forEach(s=>prefix.push(prefix[prefix.length-1]+s.words));
  const INF=1e18;
  const dp=Array.from({length:sentences.length+1},()=>Array(PAGE_COUNT+1).fill(INF));
  const prev=Array.from({length:sentences.length+1},()=>Array(PAGE_COUNT+1).fill(-1));
  dp[0][0]=0;
  for(let i=1;i<=sentences.length;i++){
    for(let k=1;k<=Math.min(PAGE_COUNT,i);k++){
      for(let j=k-1;j<i;j++){
        const words=prefix[i]-prefix[j];
        let cost=Math.pow(words-target,2);
        if(words>70)cost+=Math.pow(words-70,2)*2;
        const value=dp[j][k-1]+cost;
        if(value<dp[i][k]){dp[i][k]=value;prev[i][k]=j;}
      }
    }
  }
  const cuts=[]; let i=sentences.length,k=PAGE_COUNT;
  while(k>0){const j=prev[i][k];cuts.push([j,i]);i=j;k--;}
  cuts.reverse();
  return cuts.map(([a,b])=>{
    const parts=[];
    let lastParagraph=-1;
    for(let n=a;n<b;n++){
      const item=sentences[n];
      if(item.pIndex!==lastParagraph){
        parts.push(item.sentence); lastParagraph=item.pIndex;
      }else{
        parts[parts.length-1]+=' '+item.sentence;
      }
    }
    return parts.join('\n\n');
  });
}
const journeyPages=buildJourneyPages();
const journeySpreads=[];
for(let i=0;i<journeyPages.length;i+=2)journeySpreads.push([journeyPages[i],journeyPages[i+1]||'']);
let bookPage=0,bookOpened=false,bookBusy=false;
function setBookControls(enabled){
 ['bookPrev','bookNext'].forEach(id=>{const b=$('#'+id);if(!b)return;b.disabled=!enabled;b.classList.toggle('is-disabled',!enabled)})
}
async function renderBookPage(){
 bookBusy=true;setBookControls(false);
 const total=journeySpreads.length;
 $('#bookCount').textContent=`${bookPage+1} / ${total}`;
 $('#bookPrev').style.visibility=bookPage===0?'hidden':'visible';
 $('#bookNext').textContent=bookPage===total-1?'Finished ✓':'Next page ›';
 const left=$('#bookLeftContent'),right=$('#bookRightContent');
 left.classList.remove('page-visible');right.classList.remove('page-visible');
 left.textContent=journeySpreads[bookPage][0]||'';
 right.textContent=journeySpreads[bookPage][1]||'';
 [left,right].forEach(el=>{
   let size=17;
   el.style.fontSize=size+'px';
   el.style.lineHeight='1.46';
   el.style.whiteSpace='pre-line';
   const max=Math.max(40,el.clientHeight-6);
   while(el.scrollHeight>max && size>12){size-=0.35;el.style.fontSize=size.toFixed(2)+'px'}
 });
 await sleep(180); if(scene!==4)return;
 left.classList.add('page-visible'); await sleep(280); if(scene!==4)return;
 right.classList.add('page-visible'); bookBusy=false; setBookControls(true);
}
async function startBook(){
 bookPage=0;bookOpened=false;bookBusy=false;setBookControls(false);$('#bookCover').classList.remove('open');$('#bookControls').classList.add('hidden');$('#bookDone').classList.add('hidden');$('#bookLeftContent').textContent='';$('#bookRightContent').textContent='';$('#openBookBtn').classList.remove('hidden');$('#bookCount').textContent=`1 / ${journeySpreads.length}`;
}
async function openBook(){
 if(bookOpened)return;bookOpened=true;$('#openBookBtn').classList.add('hidden');$('#bookCover').classList.add('open');await sleep(1450);if(scene!==4)return;$('#bookOpen').classList.add('visible');$('#bookControls').classList.remove('hidden');await renderBookPage();
}
$('#openBookBtn').onclick=openBook;
$('#bookPrev').onclick=async()=>{if(bookBusy)return;if(bookPage>0){bookPage--;await renderBookPage()}};
$('#bookNext').onclick=async()=>{if(bookBusy)return;if(bookPage===journeySpreads.length-1){showScene(5);return}bookPage++;await renderBookPage()};
$('#bookDone').onclick=()=>showScene(5);
$('#bookSkip').onclick=()=>showScene(5);

/* ---------- LETTER ---------- */
const letterPages=[
  CONFIG.birthdayLetter.content.trim(),
  CONFIG.birthdayLetterContinuation.content.trim()
];
let letterPage=0,letterObserver=null,letterUserScrolled=false;
function splitLetter(text){return text.split(/\n\n/).map(p=>p.trim()).filter(Boolean)}
function buildLetterPage(){
 const body=$('#letterBody'); body.innerHTML='';
 splitLetter(letterPages[letterPage]).forEach((txt,i)=>{
   const p=document.createElement('p'); p.className='letter-paragraph';
   p.textContent=txt; p.style.setProperty('--delay',`${i*70}ms`); body.appendChild(p);
 });
 $('#letterScroll').scrollTop=0; setupLetterObserver();
}
function setupLetterObserver(){
 if(letterObserver)letterObserver.disconnect();
 letterObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('letter-visible')});
 },{root:$('#letterScroll'),threshold:.08});
 $$('#letterBody .letter-paragraph').forEach(p=>letterObserver.observe(p));
}
function updateLetterButton(){
 const btn=$('#letterNext');btn.textContent=letterPage===1?'Finished ✓':'Read on ›';btn.disabled=letterPage===0?false:false;btn.classList.remove('is-disabled');
}
function startLetter(){
 letterPage=0;letterUserScrolled=false;$('#letterControls').classList.remove('hidden');$('#letterDone').classList.add('hidden');$('#letterCount').textContent='1 / 2';$('#letterPrev').style.visibility='hidden';$('#letterSkip').classList.remove('hidden');$('#letterScroll').scrollTop=0;$('.letter-scroll-hint')?.classList.remove('hide');updateLetterButton();buildLetterPage();
}
function switchLetterPage(n){letterPage=n;letterUserScrolled=false;$('#letterCount').textContent=`${letterPage+1} / 2`;$('#letterPrev').style.visibility=letterPage===0?'hidden':'visible';updateLetterButton();buildLetterPage();}
$('#letterPrev').onclick=()=>{if(letterPage>0)switchLetterPage(letterPage-1)};
$('#letterNext').onclick=()=>{if(letterPage===1){showScene(6);return}switchLetterPage(1)};
$('#letterDone').onclick=()=>showScene(6);
$('#letterSkip').onclick=()=>showScene(6);
$('#letterScroll').addEventListener('scroll',()=>{ if(scene===5){ letterUserScrolled=true; if($('#letterScroll').scrollTop>12) $('.letter-scroll-hint')?.classList.add('hide'); } },{passive:true});

/* ---------- CAKE ---------- */
let cakeCut=false,drag=false;
function startCake(){cakeCut=false;drag=false;$('#cake').classList.remove('cut');$('#knife').classList.remove('cut');$('#cakeDone').classList.add('hidden');$('#cakeHint').textContent='Drag the knife across the cake ✨';drawCakeStars()}
function drawCakeStars(){
 const c=$('#cakeStars'),x=c.getContext('2d');resizeCanvas(c);x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);let w=innerWidth,h=innerHeight;
 const ss=Array.from({length:260},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.7+.2,a:.25+Math.random()*.7,phase:Math.random()*6.28}));
 function loop(t){if(scene!==6)return;x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);x.clearRect(0,0,w,h);x.fillStyle='#000';x.fillRect(0,0,w,h);ss.forEach((s,i)=>{x.globalAlpha=s.a*(.55+.45*Math.sin(t*.0015+s.phase));x.fillStyle=i%13===0?'#ffd8ed':'#fff';x.beginPath();x.arc(s.x,s.y,s.r,0,Math.PI*2);x.fill()});requestAnimationFrame(loop)}requestAnimationFrame(loop)
}
function finishCake(){if(cakeCut)return;cakeCut=true;$('#cake').classList.add('cut');$('#knife').classList.add('cut');$('#cakeHint').textContent='Make a wish, Shivani. 💗';later(()=>revealButton('#cakeDone'),1300)}
$('#cakeDone').onclick=()=>showScene(7);
$('#knife').addEventListener('pointerdown',e=>{drag=true;$('#knife').setPointerCapture?.(e.pointerId);e.preventDefault()});
window.addEventListener('pointermove',e=>{if(!drag||scene!==6)return;const r=$('#cake').getBoundingClientRect();if(e.clientX>r.left-60&&e.clientX<r.right+60&&e.clientY>r.top-40&&e.clientY<r.bottom+60)finishCake()});window.addEventListener('pointerup',()=>drag=false);

/* ---------- CONSTELLATION ---------- */
const cc=$('#constellation'),ctx=cc.getContext('2d');
let cw,ch,field=[],constStart=0,formationTargets={};

function setupConst(){
  resizeCanvas(cc);
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  cw=innerWidth; ch=innerHeight; field=[];
  const count=innerWidth<=600?720:1150;
  for(let i=0;i<count;i++){
    field.push({x:Math.random()*cw,y:Math.random()*ch,r:Math.random()*1.15+.18,a:.22+Math.random()*.68,tw:Math.random()*6.28});
  }
  /* IMPORTANT: there is NO S stage. Stars go directly into SHIVANI. */
  formationTargets.name=textPoints('SHIVANI',.57);
}

function textPoints(text,yRatio=.56){
  const off=document.createElement('canvas'),o=off.getContext('2d');
  off.width=cw; off.height=ch;
  const size=text==='SHIVANI' ? Math.min(cw/(text.length*.62),ch*.19) : Math.min(cw/(text.length*.57),ch*.24);
  o.font=`700 ${size}px Playfair Display,sans-serif`;
  o.textAlign='center'; o.textBaseline='middle'; o.fillStyle='#fff';
  o.fillText(text,cw/2,ch*yRatio);
  const data=o.getImageData(0,0,cw,ch).data,pts=[];
  const step=Math.max(4,Math.floor(cw/150));
  for(let y=0;y<ch;y+=step)for(let x=0;x<cw;x+=step)if(data[(y*cw+x)*4+3]>100)pts.push({x,y});
  return pts;
}

function drawFormation(points,start,duration){
  const p=Math.min(1,Math.max(0,(performance.now()-constStart-start)/duration));
  const ease=1-Math.pow(1-p,3),n=Math.min(field.length,points.length);
  for(let i=0;i<n;i++){
    const s=field[i],q=points[i],x=s.x+(q.x-s.x)*ease,y=s.y+(q.y-s.y)*ease;
    ctx.globalAlpha=.96;ctx.fillStyle=i%29===0?'#fff6b8':(i%7===0?'#ffd4e9':'#fff');ctx.shadowBlur=5;ctx.shadowColor=ctx.fillStyle;
    ctx.beginPath();ctx.arc(x,y,s.r+.18*ease,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  }
  return p>=1;
}

function drawStatic(points){
  const n=Math.min(field.length,points.length);
  for(let i=0;i<n;i++){
    const q=points[i];ctx.globalAlpha=.96;ctx.fillStyle=i%29===0?'#fff6b8':(i%7===0?'#ffd4e9':'#fff');ctx.shadowBlur=5;ctx.shadowColor=ctx.fillStyle;
    ctx.beginPath();ctx.arc(q.x,q.y,field[i].r+.18,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  }
}

function drawConst(t){
  if(scene!==7)return;

  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  ctx.clearRect(0,0,cw,ch);
  ctx.fillStyle='#000';
  ctx.fillRect(0,0,cw,ch);

  const el=t-constStart;

  /* Stars appear first. */
  const fieldIn=Math.min(1,Math.max(0,el/900));
  field.forEach((s,i)=>{
    ctx.globalAlpha=s.a*fieldIn*(.55+.45*Math.sin(t*.0015+s.tw));
    ctx.fillStyle=i%31===0?'#ffe8ad':'#fff';
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
  });

  /*
   * After a 2-second pause, the stars directly form SHIVANI.
   * There is intentionally NO S formation stage.
   */
  if(el>=2000 && el<5000){
    drawFormation(formationTargets.name,2000,3000);
  }else if(el>=5000){
    drawStatic(formationTargets.name);
  }

  /*
   * Once SHIVANI is complete:
   * - only "Happy Birthday" appears above it
   * - the heart appears over the name
   */
  if(el>=5000){
    $('#starBirthday').classList.add('show');
  }

  /* Signature appears below the finished composition. */
  if(el>=7000){
    $('#starCaption').classList.add('show');
    $('#starCaption').textContent='With Unexplainable Love\n– Pranav 💗';
  }

  /* Hold the completed scene before the blossom finale. */
  if(el>=12000){
    showScene(8);
    return;
  }

  requestAnimationFrame(drawConst);
}

function startConstellation(){
  setupConst();
  $('#starBirthday').classList.remove('show');
  $('#starCaption').classList.remove('show');
  $('#starBirthday').textContent='Happy Birthday';
  $('#starCaption').textContent='';
  constStart=performance.now();
  requestAnimationFrame(drawConst);
}

/* ---------- BLOSSOM ENDING ---------- */
async function startFinale(){
  $('#relive').classList.add('hidden');
  $('#finalSub').textContent='Thank You For Being In My Life 💗🫂';
  await sleep(1200);
  revealButton('#relive');
}

$('#relive').onclick=()=>{highestUnlockedScene=1;showScene(1,true)};

window.addEventListener('keydown',e=>{if(scene===4&&e.key==='ArrowRight')$('#bookNext').click();if(scene===4&&e.key==='ArrowLeft')$('#bookPrev').click();if(scene===5&&e.key==='ArrowRight')$('#letterNext').click();if(scene===5&&e.key==='ArrowLeft')$('#letterPrev').click()});
window.addEventListener('resize',()=>{if(scene===1)initIntroStars();if(scene===7)setupConst();if(scene===6)drawCakeStars()});
startIntro();
