/* ===== QUESTIONS: [question, correct answer, wrong, wrong, wrong] ===== */
const QUESTIONS=[
 ["I haven't been able to _____. I think I forgot my password.", "log in", "log out", "sign up", "delete"],
 ["To create an account", "sign up", "log in", "log out", "confirm"],
 ["You need to _____ the document before you can edit it.", "download", "upload", "delete", "report"],
 ["To copy or move programs or information to a larger computer system or the Internet", "upload", "download", "delete", "connect to"],
 ["I received your email, but no _____. You must have forgotten to add it.", "attachment", "password", "account", "comment"],
 ["To stop being connected to a computer system", "log out", "log in", "sign up", "connect to"],
 ["You'll get an e-mail to _____ your account.", "confirm", "upload", "click", "avoid"],
 ["To press a button on a computer or device", "click", "delete", "confirm", "log in"],
 ["I always use a _____ when I do my homework.", "search engine", "password", "trap", "stranger"],
 ["A computer program that allows you to read information on the Internet", "web browser", "attachment", "file", "account"],
 ["How do you _____ the Internet on this device?", "connect to", "log out", "develop", "confirm"],
 ["To remove something that has been stored on a computer", "delete", "download", "upload", "protect"],
 ["Unfortunately, you can't use the Internet because it is _____.", "broken", "harmful", "isolated", "inevitable"],
 ["An arrangement that gives you personalized access to a computer, website or app", "account", "password", "attachment", "file"],
 ["Don't share your personal information and _____ with anyone.", "password", "purpose", "trap", "arrangement"],
 ["Causing harm", "harmful", "isolated", "broken", "inevitable"],
 ["He used to be a video game _____ and spent all his free time playing.", "addict", "stranger", "comment", "purpose"],
 ["You should _____ visiting dangerous websites.", "avoid", "develop", "protect", "confirm"],
 ["The reason for which something is done", "purpose", "arrangement", "comment", "trap"],
 ["Websites that allow people to communicate and share information online", "social networking sites", "search engines", "web browsers", "attachments"],
 ["Someone you have never met before", "stranger", "addict", "comment", "report"],
 ["Some people think the Internet is a _____ for young people.", "trap", "file", "password", "stranger"],
 ["To keep something safe from harm", "protect", "avoid", "report", "delete"],
 ["He felt _____ even in the crowded room.", "isolated", "broken", "harmful", "inevitable"],
 ["A piece of text, picture or program stored on a computer", "file", "comment", "trap", "purpose"],
 ["The engineer managed to _____ a useful new app.", "develop", "log in", "avoid", "click"],
 ["Have you made the _____ for tomorrow's meeting?", "arrangement", "purpose", "account", "trap"],
 ["A verbal or written remark expressing an opinion", "comment", "report", "purpose", "attachment"],
 ["It is _____ that technology will continue to change the world.", "inevitable", "harmful", "isolated", "broken"],
 ["To give a spoken or written account of something observed or heard", "report", "comment", "confirm", "develop"],
];
/* ===== automatic performance levels ===== */
// flakes/snow: falling and settled snow; maxW: canvas resolution cap; glow: live shadow blur
const LEVELS=[
 {name:'FULL',  flakes:90,snowRate:4,  snowMax:1800,maxW:2400,glow:1,fx:1,  embers:3,fireGap:14,flames:true, ring:7,confetti:105,tracks:true},
 {name:'MEDIUM',flakes:45,snowRate:2,  snowMax:800, maxW:1500,glow:.4,fx:.6,embers:1,fireGap:30,flames:true, ring:5,confetti:60, tracks:true},
 {name:'LIGHT', flakes:18,snowRate:.8, snowMax:300, maxW:1100,glow:0,fx:.35,embers:0,fireGap:45,flames:false,ring:3,confetti:35, tracks:false},
];
const startLevel=(()=>{                      // first guess from the specs; frame rate has the final say
  const cores=navigator.hardwareConcurrency||8,mem=navigator.deviceMemory||8;
  return cores<=2||mem<=2?2:cores<=4||mem<=4?1:0;
})();
let level=startLevel;
let Q=LEVELS[level],perfTime=0,perfFrames=0,perfSlow=0,perfWait=2,autoPerf=true;
function setLevel(n){
  level=n;Q=LEVELS[n];
  document.body.classList.toggle('lite',n===2);
  size();                                        // redraw the board at the new resolution
}
function watchSpeed(ms){               // ms = time since the previous frame
  if(!autoPerf||level===2||!started||editingNames||document.hidden||ms>500)return;
  if(perfWait>0){perfWait-=ms/1000;return}       // skip the first moments after a change
  perfTime+=ms;perfFrames++;
  if(perfTime<2000)return;
  perfSlow=perfTime/perfFrames>22?perfSlow+1:0;  // under about 45 frames per second
  perfTime=perfFrames=0;
  if(perfSlow>=2){perfSlow=0;perfWait=2;setLevel(level+1)}   // only ever steps down, so no flickering
}
addEventListener('keydown',e=>{        // press Q to choose a level by hand
  if(e.key.toLowerCase()!=='q'||e.repeat||e.ctrlKey||e.metaKey||editingNames||['INPUT','TEXTAREA'].includes(e.target?.tagName))return;
  nextGraphics();
});
function nextGraphics(){               // Auto -> Full -> Medium -> Light -> Auto
  const choice=autoPerf?0:level===2?-1:level+1;
  autoPerf=choice<0;perfTime=perfFrames=perfSlow=0;perfWait=2;
  setLevel(autoPerf?startLevel:choice);
  const label='Graphics: '+(autoPerf?'AUTO':Q.name),b=document.getElementById('gfx');
  b.title=label;b.setAttribute('aria-label',label);
  document.getElementById('gfxTag').textContent=autoPerf?'A':Q.name[0];   // A, F, M or L
  notice(label);
}
let GAP=112,slip=false;
let GC=300;                                   // where the middle of the gate is (300 = centre)
const GLIDE=1.3,HOLD=1.4;                     // seconds to slide / seconds to stay still
let slide=null,moving=false,hold=0,gateSide=1;
function glideTo(x){slide={from:GC,to:x,t:0};beep(240,.15,.35,'sine')}
function moveGate(dt){
  if(slide){
    slide.t=Math.min(1,slide.t+dt/GLIDE);
    const k=(1-Math.cos(Math.PI*slide.t))/2;  // slow start, slow stop
    GC=slide.from+(slide.to-slide.from)*k;
    if(slide.t===1){slide=null;hold=HOLD}
  }else if(moving&&(hold-=dt)<=0){
    gateSide=-gateSide;                        // jump to the other half each time
    glideTo(300+gateSide*(90+Math.random()*100));
  }
}
const walls=()=>[[L,GC-GAP/2-DT/2],[GC+GAP/2+DT/2,R]];
const SHOTS=3,FREEZE=5,STREAK=2,ICE=4;
const POWERS={
  extra:{name:'➕ 2 EXTRA SHOTS',use:s=>team[s].shots+=2},
  laser:{name:'🎯 LASER AIM',use:s=>team[s].laser=true},
  ice:{name:'❄️ ICE THE RIVALS',use:s=>{const o=1-s;team[o].iced=ICE;
    for(const[id,h]of holds)if(h.s===o){h.p.held=false;h.p.spinReady=0;holds.delete(id)}}},
};
function usePower(s){
  const t=team[s];if(!started||editingNames||count>0||winner>=0||!t.power||!t.shots)return;
  const k=t.power;t.power=null;POWERS[k].use(s);
  [600,900,1200].forEach((f,i)=>setTimeout(()=>beep(f,.25,.12,'square'),i*70));
}
function powerBar(){
  team.forEach((t,s)=>{
    const b=document.getElementById('pw'+s),ready=!!t.power&&t.shots>0&&winner<0;
    const text=t.power?POWERS[t.power].name+(ready?' – TAP!':' – answer to use')
      :t.laser?'🎯 LASER AIM IS ON':'POWER-UP '+'★'.repeat(t.streak)+'☆'.repeat(STREAK-t.streak);
    if(b.textContent!==text)b.textContent=text;
    b.classList.toggle('ready',ready);
  });
}
const logo=new Image();logo.src="assets/logo.png";
const cv=document.getElementById('c'),g=cv.getContext('2d');
let S=1;
const blur=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'shadowBlur');
Object.defineProperty(g,'shadowBlur',{get(){return blur.get.call(this)},set(v){blur.set.call(this,v*Q.glow)}});
const W=600,H=1000,L=16,R=584,T=16,B=984,MID=500,PR=31,DT=18;
const BAND=[T+92,B-92];                 // [red (top), blue (bottom)]
const COL=[{c:'#ff1745',l:'#ff8aa0',n:'RED'},{c:'#00a8ff',l:'#8fe3ff',n:'BLUE'}];
let started=false,round=1,clock=0,pucks=[],holds=new Map(),score=[0,0],winner=-1,clear=[0,0],count=0,ac;
const byId=id=>document.getElementById(id);
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let editingNames=false,previousFocus=null,winAge=0,confetti=[],burstIndex=0;
const victory=byId('victory'),confettiCanvas=byId('confetti'),cg=confettiCanvas.getContext('2d');
function applyNames(prefix){
 for(let s=0;s<2;s++){
   const name=byId(prefix+s).value.trim().replace(/\s+/g,' ').toLocaleUpperCase().slice(0,18)||['RED','BLUE'][s];
   COL[s].n=name;byId('teamLabel'+s).textContent=name;byId('teamLabel'+s).title=name;
   byId('introName'+s).value=name;byId('editName'+s).value=name;
   const head=panel(s).querySelector('.head');if(head)head.textContent=name;
 }
 fitNames();
}
function fitNames(){for(let s=0;s<2;s++){const b=byId('teamLabel'+s);b.style.fontSize='';const base=parseFloat(getComputedStyle(b).fontSize);for(let n=base;n>9&&b.scrollWidth>b.clientWidth;n-=1)b.style.fontSize=(n-1)+'px'}}
function openNames(){
 if(!byId('intro').hidden)return;
 previousFocus=document.activeElement;editingNames=true;
 for(const id of ['bar','stage','powers','victory'])byId(id).inert=true;
 for(const h of holds.values()){h.p.held=false;h.p.spinReady=0}holds.clear();
 for(let s=0;s<2;s++)byId('editName'+s).value=COL[s].n;
 byId('editSwap').checked=nextPlayerOn;
 byId('renameOverlay').hidden=false;byId('editName0').focus();byId('editName0').select();
}
function closeNames(save){if(save){applyNames('editName');setNextPlayer(byId('editSwap').checked)}editingNames=false;byId('renameOverlay').hidden=true;for(const id of ['bar','stage','powers'])byId(id).inert=false;victory.inert=false;if(previousFocus?.focus)previousFocus.focus();}
function resizeConfetti(){const d=Math.min(2-level*.5,devicePixelRatio||1);confettiCanvas.width=Math.round(innerWidth*d);confettiCanvas.height=Math.round(innerHeight*d);cg.setTransform(d,0,0,d,0,0)}
function cannon(){
 const colors=[COL[winner].c,COL[winner].l,'#ffdc62','#ffffff','#51e4c1','#be9dff'];
 const scale=Math.min(innerWidth/1000,innerHeight/600);
 for(const side of [-1,1])for(let i=0;i<Q.confetti;i++){
   const angle=(-Math.PI/2+side*(.35+Math.random()*.85)),speed=(480+Math.random()*690)*Math.max(.45,scale);
   confetti.push({x:side===1?0:innerWidth,y:innerHeight*.88+Math.random()*innerHeight*.1,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,w:5+Math.random()*8,h:4+Math.random()*11,a:Math.random()*6.28,spin:(Math.random()-.5)*12,phase:Math.random()*6.28,color:colors[Math.random()*colors.length|0],life:4+Math.random()*2});
 }
}
function showVictory(){victory.hidden=false;resizeConfetti();confetti=[];burstIndex=0;}
function hideVictory(){victory.hidden=true;confetti=[];winAge=0;burstIndex=0;cg.clearRect(0,0,innerWidth,innerHeight);}
function celebrate(dt){
 if(winner<0)return;
 winAge+=dt;
 if(victory.hidden&&winAge>=.15)showVictory();
 if(victory.hidden||reducedMotion.matches)return;
 const schedule=[.15,.95,1.75,2.7];
 while(burstIndex<schedule.length&&winAge>=schedule[burstIndex]){cannon();burstIndex++;}
 cg.clearRect(0,0,innerWidth,innerHeight);
 const gravity=480*Math.max(.45,Math.min(innerWidth/1000,innerHeight/600));
 confetti=confetti.filter(p=>{p.life-=dt;p.vy+=gravity*dt;p.vx*=Math.exp(-.46*dt);
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.spin*dt;p.phase+=dt*8;
   if(p.life<=0||p.y>innerHeight+35)return false;
   cg.save();cg.translate(p.x,p.y);cg.rotate(p.a);cg.scale(Math.cos(p.phase)*.8+.2,1);cg.globalAlpha=Math.min(1,p.life*2);cg.fillStyle=p.color;cg.fillRect(-p.w/2,-p.h/2,p.w,p.h);cg.restore();return true;});
}


/* ---------- questions ---------- */
let team=[];
let nextPlayerOn=false;      // the "Next Player" toggle, off until switched on
const panel=s=>document.getElementById('p'+s);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function el(tag,text,parent){const e=document.createElement(tag);e.textContent=text;parent.append(e);return e}
function newTeam(){return{streak:0,power:null,iced:0,laser:false,reveal:0,right:false,rapid:0,heavy:0,shield:0,shots:0,frozen:0,melt:0,delay:0,q:null,think:0}}
function card(s){            // empty card with a team header; returns its body
  const box=panel(s);box.replaceChildren();box.hidden=false;box.style.fontSize='';
  box.style.animation='none';box.offsetWidth;box.style.animation='';
  el('div',COL[s].n,box).className='head';
  const body=el('div','',box);body.className='body';return body;
}
let deck=[],lastAsked=null;     // one pile for both teams, kept from round to round
function nextQuestion(){
  if(!deck.length){                                   // every question has been asked: shuffle again
    const busy=[lastAsked,...team.map(t=>t.q)];       // don't bring these straight back
    deck=shuffle([...QUESTIONS]).sort((a,b)=>busy.includes(b)-busy.includes(a));
  }
  return lastAsked=deck.pop();
}
function ask(s){
  const t=team[s],body=card(s);
  t.q=nextQuestion();
  el('h2',t.q[0],body);
  const grid=el('div','',body);grid.className='answers';
  const verdict=el('div','',body);verdict.className='verdict';
  shuffle(t.q.slice(1)).forEach((a,i)=>{
    const btn=el('button','',grid);el('b','ABCD'[i]||i+1,btn);el('span',a,btn);
    btn.onpointerdown=e=>{
      e.preventDefault();if(editingNames||count>0||winner>=0||!t.q)return;
      ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();
      const right=a===t.q[1];
      btn.className=right?'right':'wrong';
      verdict.textContent=right?'✔ Correct! '+SHOTS+' shots':'✘ Not quite!';
      verdict.style.color=right?'#00853a':'#c4123a';
      if(right)sparkle(btn);
      answer(s,right);
    };
  });
  const box=panel(s);                          // long question? shrink the card text until it all fits
  for(let k=96;k>=60&&box.scrollHeight>box.clientHeight+1;k-=4)box.style.fontSize=k+'%';
}
function sparkle(btn){
  const stage=document.getElementById('stage'),a=stage.getBoundingClientRect(),b=btn.getBoundingClientRect();
  for(let i=0;i<18;i++){
    const e=el('span',i%3?'✦':'★',stage),ang=i/18*7+Math.random()*.4,far=b.width*(.45+Math.random()*.45);
    e.className='spark';e.style.left=b.left-a.left+b.width/2+'px';e.style.top=b.top-a.top+b.height/2+'px';
    e.style.fontSize=14+Math.random()*18+'px';
    e.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},
      {transform:`translate(-50%,-50%) translate(${Math.cos(ang)*far}px,${Math.sin(ang)*far}px) scale(1.2) rotate(160deg)`,opacity:0}],
      {duration:600+Math.random()*300,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>e.remove();
  }
}
function answer(s,right){              // show the result briefly, then unlock or freeze
  const t=team[s];t.q=null;t.right=right;t.reveal=.8;
  t.streak=right?Math.min(STREAK,t.streak+1):0;
  if(t.streak===STREAK&&!t.power){const k=Object.keys(POWERS);t.power=k[Math.random()*k.length|0];t.streak=0}
  if(right)beep(880,.25,.2);else beep(110,.3,.4,'sawtooth');
}
function freeze(s){
  const t=team[s];t.frozen=FREEZE;t.melt=0;panel(s).hidden=true;
}
function quiz(dt){
  for(let s=0;s<2;s++){
    const t=team[s];
    if(t.iced>0)t.iced-=dt;
    if(t.melt>0)t.melt=Math.max(0,t.melt-dt);
    if(t.reveal>0){t.reveal-=dt;if(t.reveal<=0){if(t.right){t.shots=SHOTS;panel(s).hidden=true}else freeze(s)}continue}
    if(t.shots>0)continue;
    if(t.q)continue;
    if(t.swap==='shown'&&t.ready>0){countDown(s,dt);continue}
    if(t.frozen>0){t.frozen-=dt;
      if(t.frozen<=0){t.frozen=0;t.melt=1.65;ask(s)}continue}
    t.delay-=dt;if(t.delay>0)continue;
    if(!t.swap)ask(s);
    else if(t.swap!=='shown'){t.swap='shown';nextPlayer(s)}
  }
}
function nextPlayer(s){        // shown after a set of shots, before the next question
  const t=team[s],body=card(s);
  el('h2','🔁 Next Player!',body);
  el('p','Pass it on. Get ready!',body).className='pass';
  const btn=el('button','',body);btn.className='ready-btn counting';t.ready=READY_SECONDS;beep(520,.2,.12);   // the countdown starts by itself
  el('span',"I'M READY",btn);const dial=el('i','',btn);dial.className='dial';el('b',READY_SECONDS,dial);
  const go=e=>{
    e.preventDefault();if(editingNames||count>0||winner>=0||!t.swap)return;
    t.ready=0;t.swap=false;ask(s);            // tapping skips the rest of the countdown
  };
  btn.onpointerdown=go;btn.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)};
}
const READY_SECONDS=3;
function countDown(s,dt){     // runs on game time, so it pauses with the game
  const t=team[s],before=Math.ceil(t.ready);
  t.ready-=dt;
  if(t.ready<=0){t.ready=0;t.swap=false;beep(880,.25,.2);ask(s);return}
  const dial=panel(s).querySelector('.dial'),left=Math.ceil(t.ready);
  dial.style.setProperty('--p',t.ready/READY_SECONDS*100+'%');
  if(left!==before){dial.firstChild.textContent=left;beep(520,.2,.12)}
}
function setNextPlayer(on){
  nextPlayerOn=on;byId('introSwap').checked=byId('editSwap').checked=on;
  const b=byId('swapMode');b.setAttribute('aria-pressed',on);b.title='Next Player mode ('+(on?'on':'off')+')';
  if(!on)team.forEach((t,s)=>{if(t.swap==='shown')ask(s);t.swap=false});   // skip any prompt on screen
}
function hidePanels(){panel(0).hidden=panel(1).hidden=true}

/* ---------- sudden events ---------- */
const EVERY=45,LASTS=10;
const EVENTS=[
  {name:'TINY GATE',tip:'Aim carefully!',gap:76},
  {name:'MOVING GATE',tip:'Follow the gap!',gap:112,move:true},
  {name:'TURBO ICE',tip:'Super slippery!',gap:112,slip:true},
  {name:'BLACKOUT',tip:'Follow the neon!',gap:112,blackout:true},
];
let nextEvent=EVERY,event=null,eventLeft=0,bag=[],lastEvent=null;
let darkness=0;
function blackoutSound(on){
  if(!ac)return;
  const t=ac.currentTime,o=ac.createOscillator(),a=ac.createGain();
  o.type='triangle';o.frequency.setValueAtTime(on?165:55,t);
  o.frequency.exponentialRampToValueAtTime(on?40:165,t+.55);
  a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(.13,t+.08);
  a.gain.exponentialRampToValueAtTime(.001,t+.6);
  o.connect(a).connect(ac.destination);o.start(t);o.stop(t+.62);
}
function previewBlackout(){
  if(!started||editingNames||count>0||winner>=0||event)return;
  startEvent(EVENTS.find(e=>e.blackout));
}
function updateBlackout(dt){
  const target=event?.blackout?1:0;
  darkness=Math.max(0,Math.min(1,darkness+(target?1:-1)*dt/.48));
  document.body.classList.toggle('blackout',darkness>.5);
  document.getElementById('blackoutPreview').disabled=!started||count>0||winner>=0||!!event;
}
function setGap(v){GAP=v}
const SIREN_CLIP='SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//twAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAABhAAB4AAAFBwoNDxIUFxocHyEkJyksLzE0Njk8PkFDRklLTlBTVlhYW15gY2Voa21wcnV4en2AgoWHio2PkpSXmpyfoaSnqaysr7G0trm8vsHDxsnLztDT1tjb3uDj5ejr7fDy9fj6/f8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAOWAAAAAAAAeACeLBrxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7cGQAD/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3JkdI/wAABpAAAACAAADSAAAAEAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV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cYKvCxZPo3upXlV61bbiyhJTtxVAtQEGvtY1ooE2tZYAj7DtNAAAAAEDJ0Mjy1nAuk220nWtkZLvER2gLFxDQ5R8jhYzEJHhv2VU0YphEAAElW7iXRXSdpRLksVmZFPUbRYLfLGCU5Z1rVyGpatOintnmR0oA0t5A0/iJv/7cmRXgFK7Mtlp6yykJ4KaOyXnGgrsy1+sJFKQkoooFIeUeh+VLWaJq9nV++jYMv6fOpsEcTWb9RMq5TvXR0tHIfnQGd7jplB4oqADF2B41tYiqJyymROZtmCu1XmusnSo2j9AsdnDKhYvgOe7tdWpYIAAApO78SqM5EDUSqq1hCJRW0YpnhIZcQRAUcRmKi6kJVbvm9JWEj5vlepTR3rOqyYnFhQWDUtmVtmSMHPCxhsr0/JldhBxno+MKlBc6BXzVBMJPqSoXUeJWoIhRqEWPSklgAILRBRX6fgwaaPcuDTz5DWPs1pQHxcj9TWU1sIBdaYu1ddWKAAJkoFM/t9YW+z5h6OMMtaZ61hA9uz5tdEIEDkqofXap0CTIXSm5K2tMGnnZEVMnHW1YQKlnprshjOMY1NW0fgJ//twZGUEEx801msPKnQjwonVNecoC5z1RUwwVFCZCmWUF5wwYUBaqd/VtSlQ30e4YCehjOX/0ULCjKR6UyyQAgnGVJxMSRRgwmQ3TgO0m1zRQ6ALBKwuGP207ASFyloTMiX2cGkAFKW2EvponRgoxyKICgZrEoUCHnIrWGvJVFlkiYca8mkaZHETjsNS9YlFnCWNA2MBKBMupQQoBRmonDHuAgJMTqWzbbeFAQEHINVv//b+3/+d/w1/3WAzqBhppPRal2BzGNAZnrVS+pTlOnT+VcShpJUBG/yMEvl8vBNv8qUvcMDJCIcEh1qEWUo/gjoSYQUaJGCNk8NNOHyWRRnukF9dF0hDSNQahaKCWWDdEqWrkzax/n1W2iqv//VTDVBq6VkZ4mFIiOlEo8icZmhsemRJHIOhrP/7cmRqDtKvIskZ+BnwH8GY4RgvEoksZMosPYsImgmXAJYk4ZBu6ywhB4HhsgRsTSTOHFwNVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';   // first 2.5 s of the warning sound
let sirenBuffer=null;
function siren(){
  if(!ac)return;
  sirenBuffer=sirenBuffer||ac.decodeAudioData(Uint8Array.from(atob(SIREN_CLIP),c=>c.charCodeAt(0)).buffer);
  sirenBuffer.then(b=>{const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start()});
}
function startEvent(e){
  if(!e){if(!bag.length){bag=shuffle([...EVENTS]);if(bag[bag.length-1]===lastEvent)bag.unshift(bag.pop())}e=bag.pop()}
  event=lastEvent=e;eventLeft=e.lasts||LASTS;slip=!!e.slip;setGap(e.gap);if(!e.space)siren();
  moving=!!e.move;hold=.6;gateSide=Math.random()<.5?1:-1;
  if(e.blackout)blackoutSound(true);
}
function endEvent(){
  if(event?.blackout)blackoutSound(false);
  event=null;slip=false;setGap(112);nextEvent=EVERY;
  moving=false;if(GC!==300||slide)glideTo(300);          // slide back to the centre
  document.getElementById('alert').hidden=true;
}
function events(dt){
  const box=document.getElementById('alert');
  if(!event){nextEvent-=dt;if(nextEvent<=0)startEvent();return}
  eventLeft-=dt;if(eventLeft<=0){endEvent();beep(520,.2,.3);return}
  box.hidden=false;box.classList.toggle('big',eventLeft>(event.lasts||LASTS)-2);
  const icon=event.icon||'🚨',text=icon+' '+event.name+' '+icon+'|'+(eventLeft>(event.lasts||LASTS)-2?event.tip:Math.ceil(eventLeft)+' s');
  if(box.dataset.v!==text){box.dataset.v=text;const[a,b]=text.split('|');box.replaceChildren();el('b',a,box);el('span',b,box)}
}

/* ---------- secret: tap the planet in the logo 5 times ---------- */
const SPACE={name:'SPACE MODE',tip:'You found the secret!',gap:112,slip:true,space:true,icon:'🪐',lasts:30};
let planetTaps=[],eggUsed=false;
const stars=Array.from({length:110},(_,i)=>({x:16+Math.random()*968,y:16+Math.random()*568,r:.6+Math.random()*1.9,a:i}));
cv.addEventListener('pointerdown',e=>{
  if(!started||editingNames||eggUsed||count>0||winner>=0||event)return;
  const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*1000/r.width,y=(e.clientY-r.top)*600/r.height;
  if(Math.hypot(x-400,y-276)>42)return;
  const now=performance.now();
  planetTaps=[...planetTaps.filter(t=>now-t<3000),now];
  beep(500+planetTaps.length*130,.15,.12,'sine');
  if(planetTaps.length>=5){planetTaps=[];eggUsed=true;startEvent(SPACE);
    [523,784,1046,1318,1568].forEach((f,i)=>setTimeout(()=>beep(f,.2,.3,'sine'),i*130))}
});
function drawSpace(){                                // night sky over the ice, with a passing comet
  const now=performance.now()/1000;
  g.save();rr(16,16,968,568,9);g.clip();
  g.fillStyle='rgba(12,8,45,.82)';g.fillRect(16,16,968,568);
  g.fillStyle='#fff';
  for(let i=0;i<stars.length*Q.fx;i++){const s=stars[i];g.globalAlpha=.45+.45*Math.sin(now*2+s.a);circle(s.x,s.y,s.r,'#fff')}
  g.globalAlpha=1;
  if(logo.complete&&logo.naturalWidth){const w=430,h=w*logo.height/logo.width;g.drawImage(whiteLogo,500-w/2,300-h/2,w,h)}
  const k=(now%3)/3,x=-150+k*1300,y=70+k*260;
  const q=g.createLinearGradient(x-150,y-30,x,y);q.addColorStop(0,'rgba(120,220,255,0)');q.addColorStop(1,'#d9faff');
  g.strokeStyle=q;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x-150,y-30);g.lineTo(x,y);g.stroke();circle(x,y,6,'#fff');
  g.restore();
}
/* In space mode every puck becomes a ringed planet: red, blue or gold, painted once. */
const planets=[],TILT=-.36,FLAT=.34,PLANET_HALF=PR*2;
const PLANET_LOOK=[
  {glow:'255,70,100', base:['#ffd0b8','#ff4f66','#a30f3a'],band:['#ffb199','#c4163f','#ff7a7a','#8d0830'],ring:['#ffd9c2','#ff8f86','#fff0e2']},
  {glow:'70,190,255', base:['#d9fbff','#22a9f2','#0a4f9e'],band:['#a8ecff','#0b6fc4','#64d2ff','#06438a'],ring:['#c8f4ff','#6cc6f5','#f0fdff']},
  {glow:'255,200,40', base:['#fff6c4','#f5b820','#9a5b00'],band:['#ffe48a','#c47f00','#ffd34d','#8a5200'],ring:['#fff0b0','#e9b949','#fffbe6']},
];
function planetRing(c,look,from,to){             // half of the ring system: back or front
  c.save();c.rotate(TILT);c.scale(1,FLAT);
  for(const[r,w,col,a]of[[1.23,.13,0,.6],[1.4,.17,1,.95],[1.6,.1,2,.9],[1.72,.035,0,.55]]){
    c.globalAlpha=a;c.strokeStyle=look.ring[col];c.lineWidth=PR*w;c.beginPath();c.arc(0,0,PR*r,from,to);c.stroke();
  }
  c.restore();
}
function buildPlanets(){
  PLANET_LOOK.forEach((look,i)=>{
    const a=planets[i]=document.createElement('canvas');a.width=a.height=PLANET_HALF*2*S;
    const c=a.getContext('2d'),R0=PR*.94,r=rnd(411+i*53);c.setTransform(S,0,0,S,PLANET_HALF*S,PLANET_HALF*S);
    let q=c.createRadialGradient(0,0,R0*.8,0,0,PLANET_HALF);                  // atmosphere glow
    q.addColorStop(0,`rgba(${look.glow},.65)`);q.addColorStop(.35,`rgba(${look.glow},.2)`);q.addColorStop(1,`rgba(${look.glow},0)`);
    c.fillStyle=q;c.fillRect(-PLANET_HALF,-PLANET_HALF,PLANET_HALF*2,PLANET_HALF*2);
    planetRing(c,look,Math.PI,Math.PI*2);
    c.save();c.beginPath();c.arc(0,0,R0,0,7);c.clip();
    q=c.createLinearGradient(0,-R0,0,R0);look.base.forEach((col,k)=>q.addColorStop(k/2,col));c.fillStyle=q;c.fillRect(-R0,-R0,R0*2,R0*2);
    c.rotate(TILT);                                                         // cloud bands follow the ring's tilt
    for(let y=-R0,k=0;y<R0;k++){
      const h=3+r()*7,sag=R0*.22;
      c.globalAlpha=.3+r()*.45;c.strokeStyle=look.band[k%4];c.lineWidth=h;
      c.beginPath();c.moveTo(-R0*1.1,y);c.bezierCurveTo(-R0*.4,y+sag+r()*3,R0*.4,y+sag-r()*3,R0*1.1,y);c.stroke();
      y+=h*.95;
    }
    c.globalAlpha=.85;c.fillStyle=look.band[1];c.beginPath();c.ellipse(R0*.28,R0*.42,R0*.24,R0*.13,0,0,7);c.fill();   // storm
    c.fillStyle=look.band[0];c.beginPath();c.ellipse(R0*.28,R0*.42,R0*.11,R0*.055,0,0,7);c.fill();
    c.globalAlpha=.35;c.strokeStyle='#160a2c';c.lineWidth=PR*.16;c.beginPath();c.ellipse(0,R0*.08,R0*1.35,R0*1.35*FLAT,0,0,Math.PI);c.stroke();   // ring's shadow
    c.restore();
    q=c.createRadialGradient(-R0*.45,-R0*.5,R0*.1,-R0*.15,-R0*.2,R0*1.5);     // light from the top left, night side bottom right
    q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(.3,'rgba(255,255,255,0)');q.addColorStop(.6,'rgba(15,5,45,.2)');q.addColorStop(1,'rgba(10,3,35,.85)');
    c.fillStyle=q;c.beginPath();c.arc(0,0,R0,0,7);c.fill();
    c.strokeStyle=`rgba(${look.glow},.9)`;c.lineWidth=1.5;c.beginPath();c.arc(0,0,R0-.7,0,7);c.stroke();
    planetRing(c,look,0,Math.PI);
    c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.ellipse(-R0*.4,-R0*.55,R0*.17,R0*.09,-.6,0,7);c.fill();
  });
}
function drawPlanet(p,x,y,k){                     // the sprite plus a little moon in orbit
  const i=p.gold?2:p.s,a=performance.now()/650+pucks.indexOf(p)*1.7;
  const mx=Math.cos(a)*PR*1.9,my=Math.sin(a)*PR*1.9*FLAT;
  const moon=()=>circle(x+(mx*Math.cos(TILT)-my*Math.sin(TILT))*k,y+(mx*Math.sin(TILT)+my*Math.cos(TILT))*k,PR*.13*k,PLANET_LOOK[i].ring[2],`rgba(${PLANET_LOOK[i].glow},.6)`,3);
  if(my<0)moon();
  g.drawImage(planets[i],x-PLANET_HALF*k,y-PLANET_HALF*k,PLANET_HALF*2*k,PLANET_HALF*2*k);
  if(my>=0)moon();
}

/* ---------- golden puck: its own power-ups, won no other way ---------- */
const GOLD_EVERY=30,GOLD_STAYS=20;
const GOLD_POWERS=[
  {name:'🎯 SET-UP',tip:'One of your pucks moves in front of the gate!',use:s=>{
    const p=pucks.find(q=>!q.gold&&!q.held&&sideOf(q)===s);if(p)Object.assign(p,{x:GC,y:s?MID+140:MID-140,vx:0,vy:0,fly:0,px:undefined,trail:[]})}},
  {name:'⚡ RAPID FIRE',tip:'4 seconds of free shooting!',use:s=>{
    Object.assign(team[s],{swap:false,rapid:4,shots:Math.max(team[s].shots,1),free:false,q:null,frozen:0,melt:0,reveal:0});panel(s).hidden=true}},
  {name:'🛡️ GATE SHIELD',tip:"Rivals can't get through for 3 seconds!",use:s=>team[s].shield=3},
  {name:'🐌 HEAVY PUCKS',tip:"The rivals' shots are a bit slower for 6 seconds!",use:s=>team[1-s].heavy=6},
];
let goldWait=GOLD_EVERY,goldSide=0,goldBag=[],banner=null;
function freeSpot(s){                       // an empty place on that team's half
  let best,room=-1;
  for(let i=0;i<40;i++){
    const x=L+PR+Math.random()*(R-L-PR*2),y=s?MID+110+Math.random()*190:MID-110-Math.random()*190;
    const d=Math.min(...pucks.map(q=>Math.hypot(q.x-x,q.y-y)));
    if(d>room){room=d;best={x,y}}
  }
  return best;
}
function resetGold(){goldWait=GOLD_EVERY;goldSide=Math.random()<.5?0:1;banner=null}
function spawnGold(){
  if(!started||editingNames||count>0||winner>=0||pucks.some(p=>p.gold))return;
  goldSide=1-goldSide;                      // the two halves take turns
  pucks.push({gold:true,s:goldSide,...freeSpot(goldSide),vx:0,vy:0,held:false,fly:0,life:GOLD_STAYS});
  banner={big:'⭐ GOLDEN PUCK ⭐',small:COL[goldSide].n+', send it through the gate!',col:'#b45309',t:2.2};
  [784,988,1175].forEach((f,i)=>setTimeout(()=>beep(f,.2,.18,'sine'),i*90));
}
function removeGold(){
  for(const[id,h]of holds)if(h.p.gold)holds.delete(id);
  pucks=pucks.filter(p=>!p.gold);goldWait=GOLD_EVERY;
}
function gold(dt){
  if(banner&&(banner.t-=dt)<=0)banner=null;
  for(const t of team)for(const k of['rapid','heavy','shield'])if(t[k]>0)t[k]=Math.max(0,t[k]-dt);
  const p=pucks.find(q=>q.gold);
  if(!p){if((goldWait-=dt)<=0)spawnGold();return}
  const now=sideOf(p);
  if(!p.held&&now!==p.s){                   // it went through: the side it left wins the prize
    const s=p.s;removeGold();
    if(!goldBag.length)goldBag=shuffle([...GOLD_POWERS]);
    const k=goldBag.pop();k.use(s);
    banner={big:k.name,small:COL[s].n+': '+k.tip,col:COL[s].c,t:3};
    [523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>beep(f,.25,.15,'square'),i*80));
    return;
  }
  if(!p.held&&(p.life-=dt)<=0)removeGold();
}
function drawShields(){                     // screen space: a glowing bar across the gate
  team.forEach((t,s)=>{
    if(!(t.shield>0)||winner>=0)return;
    const x=500+(s?-7:7);                   // sits on the rivals' face of the gate
    g.save();g.lineCap='round';g.strokeStyle=COL[s].c;g.shadowColor=COL[s].c;g.shadowBlur=18*S;g.lineWidth=11;
    g.beginPath();g.moveTo(x,600-GC-GAP/2+4);g.lineTo(x,600-GC+GAP/2-4);g.stroke();
    g.strokeStyle='#fff';g.lineWidth=3;g.shadowBlur=0;g.stroke();g.restore();
  });
}
function drawGoldInfo(){
  const p=pucks.find(q=>q.gold);
  if(p){g.save();g.setTransform(S,0,0,S,0,0);g.strokeStyle='#f0a500';g.lineWidth=5;   // time left ring
    g.beginPath();g.arc(p.y,W-p.x,PR+9,-Math.PI/2,-Math.PI/2+Math.PI*2*p.life/GOLD_STAYS);g.stroke();g.restore()}
  if(winner>=0)return;
  team.forEach((t,s)=>{
    const msg=t.rapid>0?'⚡ RAPID '+Math.ceil(t.rapid):t.heavy>0?'🐌 HEAVY '+Math.ceil(t.heavy):t.shield>0?'🛡️ SHIELD '+Math.ceil(t.shield):'';
    if(msg)text(msg,s?750:250,552,30,COL[s].c);
  });
  if(banner){text(banner.big,500,200,56,banner.col);text(banner.small,500,252,28,'#101624')}
}
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='g'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!['INPUT','TEXTAREA'].includes(e.target?.tagName))spawnGold()});

function reset(){
  eggUsed=false;planetTaps=[];
  hideVictory();fireMarks=[];fireEmbers=[];
  endEvent();darkness=0;document.body.classList.remove('blackout');bag=[];clearSnow();sparks=[];flashes=[];slide=null;GC=300;
  if(winner>=0)round++;clock=0;
  team=[newTeam(),newTeam()];hidePanels();resetGold();
  team.forEach(t=>{t.shots=1;t.free=true});       // each round starts with one free shot
  pucks=[];holds.clear();winner=-1;clear=[0,0];count=2.4;
  for(let s=0;s<2;s++)for(let i=0;i<5;i++)
    pucks.push({s,x:122+i*89,y:s?BAND[1]-PR-6:BAND[0]+PR+6,vx:0,vy:0,held:false,fly:0});
}
/* seven-segment LED digits, unlit segments stay faintly visible like a real arena board */
const SEG=['8,2 32,2 27,9 13,9','34,4 34,31 30,34 27,29 27,11','34,37 34,64 27,57 27,39 30,34','13,59 27,59 32,66 8,66','6,37 10,34 13,39 13,57 6,64','6,4 13,11 13,29 10,34 6,31','11,34 14,30.5 26,30.5 29,34 26,37.5 14,37.5'];
const ON=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgedc','abc','abcdefg','abcdfg'];
function led(id,text){
  const box=document.getElementById(id);if(box.dataset.v===text)return;box.dataset.v=text;
  box.innerHTML=[...text].map(ch=>ch===':'?'<i></i>':'<svg viewBox="4 0 32 68">'+SEG.map((q,i)=>`<polygon points="${q}" opacity="${ON[ch].includes('abcdefg'[i])?1:.08}"/>`).join('')+'</svg>').join('');
}
function hud(){
  led('sc0',String(score[0]%100).padStart(2,'0'));led('sc1',String(score[1]%100).padStart(2,'0'));
}
function scoreboard(){             // clock, round and what each team is doing
  const t=Math.floor(clock);
  led('clock',String(Math.floor(t/60)%100).padStart(2,'0')+':'+String(t%60).padStart(2,'0'));
  document.getElementById('round').textContent=round;
  team.forEach((m,s)=>{
    const msg=winner>=0?(winner===s?'WINNER':''):count>0?'GET READY':m.iced>0?'ICED '+Math.ceil(m.iced):m.shots?(m.free?'FREE SHOT':'SHOTS '+m.shots):m.frozen>0?'FROZEN '+Math.ceil(m.frozen):m.swap==='shown'?'NEXT PLAYER':'QUESTION';
    const e=document.getElementById('st'+s);if(e.textContent!==msg)e.textContent=msg;
  });
}
function beep(f,v,d=.06,type='triangle'){
  if(!ac||v<.01||quiet)return;
  const o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.value=f;
  a.gain.setValueAtTime(Math.min(v,.3),ac.currentTime);a.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);
  o.connect(a).connect(ac.destination);o.start();o.stop(ac.currentTime+d);
}
const sideOf=p=>p.y<MID?0:1;
const depth=p=>p.s0===0?BAND[0]-(p.y-PR):(p.y+PR)-BAND[1];

/* ---------- input ---------- */
function pos(e){const r=cv.getBoundingClientRect();return{x:W-(e.clientY-r.top)*W/r.height,y:(e.clientX-r.left)*H/r.width}}   // landscape screen -> board
function limit(x,y,s){
  return{x:Math.max(L+PR,Math.min(R-PR,x)),
         y:s?Math.max(MID+130,Math.min(B-PR,y)):Math.max(T+PR,Math.min(MID-130,y))};
}
// Secret spin: circular gesture OR three seconds under tension.
const SPIN_CURVE=.00048, SPIN_DISTANCE=620, SPIN_CHARGE=3;
function resetCharge(h){h.charge=0;if(h.spinSource!=="gesture"){h.spin=0;h.p.spinReady=0;h.spinSource=null}}
function chargeSpin(h,dt){
  const t=team[h.s];
  if(!h.p.held||!t.shots||t.iced>0||t.frozen>0||!launchVector(h)){resetCharge(h);return}
  if(h.spin)return;
  h.charge=(h.charge||0)+dt;
  if(h.charge>=SPIN_CHARGE){
    // Mirror the default curve for opposing teams; lateral aim chooses the bend.
    const offset=h.ax-h.p.x;
    h.spin=Math.abs(offset)>5?Math.sign(offset)*(h.s?1:-1):(h.s?-1:1);
    h.spinSource="charge";h.p.spinReady=h.spin;beep(640,.12,.12,'triangle');
  }
}
function spinGesture(h,x,y){
  if(h.spin)return;
  const a=h.spinPoint;if(!a){h.spinPoint=[x,y];return}
  const dx=x-a[0],dy=y-a[1],d=Math.hypot(dx,dy);if(d<3)return;
  h.spinPoint=[x,y];const heading=Math.atan2(dy,dx);
  if(h.heading!==undefined){
    const turn=Math.atan2(Math.sin(heading-h.heading),Math.cos(heading-h.heading));
    if(Math.abs(turn)>2.6){h.turn=0;h.travel=0}else{
      h.turn=(h.turn||0)*.96+turn;h.travel=(h.travel||0)+d;
      if(Math.abs(h.turn)>2.0&&h.travel>35){h.spin=Math.sign(h.turn);h.p.spinReady=h.spin;h.spinSource="gesture";beep(640,.12,.12,'triangle')}
    }
  }h.heading=heading;
}
function bendVector(x,y,angle){const c=Math.cos(angle),s=Math.sin(angle);return [x*c-y*s,x*s+y*c]}
function grab(p,h){p.spinReady=0;p.spinLeft=0;p.spinSign=0;p.held=true;p.vx=p.vy=0;p.fly=0;h.p=p;h.s=sideOf(p);h.ax=null;h.charge=0;h.spin=0;h.spinSource=null;h.spinPoint=[p.x-h.dx,p.y-h.dy];p.fireUntil=0}
function move(h,x,y){
  const p=h.p,q=limit(x,y,h.s);p.x=q.x;p.y=q.y;p.s0=h.s;
  if(depth(p)>0){if(h.ax===null)h.ax=p.x}else h.ax=null;
  if(depth(p)<4)resetCharge(h);   // where the elastic was first touched
}
function launchVector(h){
  const p=h.p;p.s0=h.s;const d=depth(p);
  if(h.ax===null||d<4)return null;
  let dx=h.ax-p.x,dy=(h.s?-1:1)*d;
  const len=Math.hypot(dx,dy),sp=Math.min(2300,len*24)*(slip?1.25:1);
  return{x:dx/len*sp,y:dy/len*sp};
}
function release(h){
  const p=h.p,t=team[h.s],v=t.shots>0?launchVector(h):null;p.held=false;p.spinReady=0;
  if(v&&t.heavy>0){v.x*=.75;v.y*=.75}
  if(v&&!(t.rapid>0)&&--t.shots===0){t.swap=nextPlayerOn&&!t.free;t.delay=.9;t.laser=false;t.free=false}
  if(v){p.spinSign=h.spin||0;p.spinLeft=h.spin?SPIN_DISTANCE:0;p.fireUntil=h.spin?performance.now()+2000:0;p.fireSample=0;p.firePrev=null;p.vx=v.x;p.vy=v.y;p.fly=.3;beep(150,.3,.15,'sawtooth')}
}
cv.addEventListener('pointerdown',e=>{
  ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();
  if(winner>=0||editingNames)return;
  if(count>0)return;
  const m=pos(e);
  const p=pucks.filter(p=>!p.held&&Math.hypot(p.x-m.x,p.y-m.y)<PR*1.5&&team[sideOf(p)].shots>0&&!(team[sideOf(p)].iced>0))
    .sort((a,b)=>Math.hypot(a.x-m.x,a.y-m.y)-Math.hypot(b.x-m.x,b.y-m.y))[0];
  if(!p)return;
  const h={dx:p.x-m.x,dy:p.y-m.y};grab(p,h);holds.set(e.pointerId,h);cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove',e=>{const h=holds.get(e.pointerId);if(h){const m=pos(e);spinGesture(h,m.x,m.y);move(h,m.x+h.dx,m.y+h.dy)}});
function up(e){const h=holds.get(e.pointerId);if(h){release(h);holds.delete(e.pointerId)}}
cv.addEventListener('pointerup',up);
cv.addEventListener('pointercancel',e=>{const h=holds.get(e.pointerId);if(h){h.p.held=false;h.p.spinReady=0;holds.delete(e.pointerId)}});
function tap(id,action){        // one tap; also works while another finger is on the board
  const b=document.getElementById(id);let id0=null;
  b.addEventListener('pointerdown',e=>{id0=e.pointerId});
  b.addEventListener('pointerup',e=>{if(e.pointerId===id0)action();id0=null});
  b.addEventListener('pointercancel',()=>id0=null);
  b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action()}});
}
function notice(msg){
  let n=document.getElementById('notice');
  if(!n){n=document.createElement('div');n.id='notice';document.body.append(n)}
  n.textContent=msg;n.hidden=false;clearTimeout(n.t);n.t=setTimeout(()=>n.hidden=true,4500);
}
function fullScreen(){
  const d=document,r=d.documentElement,fail=()=>notice('Full screen is blocked here. Open the downloaded file in Chrome or Edge, or press F11.');
  const on=d.fullscreenElement||d.webkitFullscreenElement;
  const go=on?(d.exitFullscreen||d.webkitExitFullscreen):(r.requestFullscreen||r.webkitRequestFullscreen);
  if(!go)return fail();
  try{const q=go.call(on?d:r);if(q&&q.catch)q.catch(fail)}catch(e){fail()}
}
tap('new',()=>{if(!editingNames)reset()});
for(const s of[0,1])document.getElementById('pw'+s).addEventListener('pointerdown',()=>usePower(s));
/* walkthrough -> game: items lift away, the snow melts into the ice, the arena assembles, pucks land */
let entering=false,dropStart=0;
function enterGame(){
  if(entering)return;entering=true;
  const intro=byId('intro');
  applyNames('introName');setNextPlayer(byId('introSwap').checked);document.activeElement?.blur();reset();
  if(reducedMotion.matches){intro.hidden=true;started=true;return}
  const soft='cubic-bezier(.45,0,.2,1)',land='cubic-bezier(.2,.9,.25,1)';
  intro.classList.remove('arrive');
  intro.querySelectorAll('h1,.sub,.name-fields,.swap-toggle,.step,.warn,#start').forEach((e,i)=>e.animate(
    [{opacity:1,translate:'0 0',scale:1},{opacity:0,translate:'0 -36px',scale:.95}],{duration:380,delay:i*38,easing:'ease-in',fill:'forwards'}));
  byId('introSnow').animate([{scale:1},{scale:1.12}],{duration:1000,delay:300,easing:soft,fill:'forwards'});
  intro.animate([{opacity:1},{opacity:0}],{duration:900,delay:420,easing:soft,fill:'forwards'}).onfinish=()=>intro.hidden=true;
  const rise=(id,from)=>byId(id).animate([{opacity:0,translate:from},{opacity:1,translate:'0 0'}],{duration:650,delay:650,easing:land,fill:'backwards'});
  rise('bar','0 -100%');rise('powers','0 100%');
  byId('c').animate([{scale:1.07},{scale:1}],{duration:1200,delay:400,easing:land,fill:'backwards'});
  dropStart=performance.now()+750;
  for(let i=0;i<5;i++)setTimeout(()=>beep(420+i*55,.14,.09),1010+i*75);      // pucks clacking down
  setTimeout(()=>{started=true},1750);                                     // countdown begins once all is in place
}
function landing(p){                      // 0 = still in the air, 1 = on the ice
  if(!dropStart)return 1;
  const k=(performance.now()-dropStart-(pucks.indexOf(p)%5)*75)/420;
  return k<0?0:k>1?1:k;
}
tap('start',enterGame);
byId('rename').addEventListener('click',openNames);
byId('cancelNames').addEventListener('click',()=>closeNames(false));
byId('renameForm').addEventListener('submit',e=>{e.preventDefault();closeNames(true)});
addEventListener('keydown',e=>{if(editingNames&&e.key==='Escape'){e.preventDefault();closeNames(false)}});
addEventListener('resize',()=>{fitNames();if(!victory.hidden)resizeConfetti()});
tap('full',fullScreen);
tap('blackoutPreview',previewBlackout);
tap('gfx',()=>{if(!editingNames)nextGraphics()});
tap('swapMode',()=>{if(editingNames)return;setNextPlayer(!nextPlayerOn);notice('Next Player: '+(nextPlayerOn?'ON':'OFF'))});
addEventListener('keydown',e=>{if(!editingNames&&!['INPUT','TEXTAREA'].includes(e.target?.tagName)&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&e.key.toLowerCase()==='b')previewBlackout()});

/* ---------- snow ---------- */
const FLAKES=90;          // how many flakes are in the air
const SNOW_RATE=4;        // how fast it builds up (patches per second)
const SNOW_MAX=1800;      // where it stops, so the board stays easy to see
const drift=document.createElement('canvas');drift.width=1000;drift.height=600;   // the settled snow
const dc=drift.getContext('2d');
let settled=0,owed=0,snowTime=0,fallen=0;
const newFlake=y=>({x:Math.random()*1000,y,r:1+Math.random()*1.6,v:18+Math.random()*30,a:Math.random()*7});
const flakes=Array.from({length:FLAKES},()=>newFlake(Math.random()*600));
const flakeImg=document.createElement('canvas');flakeImg.width=flakeImg.height=32;
(()=>{const c=flakeImg.getContext('2d'),q=c.createRadialGradient(16,16,0,16,16,16);
  q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.4,'rgba(255,255,255,.95)');
  q.addColorStop(.65,'rgba(120,160,205,.45)');q.addColorStop(1,'rgba(120,160,205,0)');
  c.fillStyle=q;c.fillRect(0,0,32,32)})();
function blob(x,y,r,col,alpha){
  const q=dc.createRadialGradient(x,y,0,x,y,r);
  q.addColorStop(0,`rgba(${col},${alpha})`);q.addColorStop(1,`rgba(${col},0)`);
  dc.fillStyle=q;dc.fillRect(x-r,y-r,r*2,r*2);
}
function settle(){
  let x=Math.random()*1000,y=Math.random()*600,r=2+Math.random()*4,a=.55;
  if(Math.random()<.75){                        // most snow drifts against the edges
    const d=Math.random()**2*42,side=Math.random()*16|0;
    if(side<5)y=d;else if(side<10)y=600-d;else if(side<13)x=d;else x=1000-d;
    r=5+Math.random()*9;a=.5;
  }
  blob(x+1.5,y+2.5,r,'110,145,190',.16);        // soft shadow so it shows on white ice
  blob(x,y,r,'255,255,255',a);
  settled++;
  if(++fallen%40===0&&fallen<SNOW_MAX*1.5){dc.fillStyle='rgba(175,200,230,.018)';dc.fillRect(0,0,1000,600)}
}
function clearSnow(){dc.clearRect(0,0,1000,600);settled=owed=fallen=0}
function snow(){                                // move the flakes and let some snow settle
  const now=performance.now()/1000,dt=Math.min(.05,now-snowTime);snowTime=now;
  for(let i=0;i<Q.flakes;i++){const f=flakes[i];
    f.y+=f.v*dt;f.a+=dt;f.x+=Math.sin(f.a)*12*dt;
    if(f.y>606)Object.assign(f,newFlake(-6));
  }
  if(started&&winner<0&&settled<Q.snowMax){owed+=dt*Q.snowRate;while(owed>=1){owed--;settle()}}
}
function drawDrift(){g.drawImage(drift,0,0,1000,600)}
function drawFlakes(){
  g.globalAlpha=.85-darkness*.35;
  for(let i=0;i<Q.flakes;i++){const f=flakes[i];g.drawImage(flakeImg,f.x-f.r*1.6,f.y-f.r*1.6,f.r*3.2,f.r*3.2)}
  g.globalAlpha=1;
}

/* ---------- tracks in the snow and puck trails ---------- */
function track(p){                     // a sliding puck sweeps the snow away behind it
  const x=p.y,y=W-p.x;
  if(p.px===undefined){p.px=x;p.py=y}
  const ox=p.px,oy=p.py,d=Math.hypot(x-ox,y-oy);
  if(d<1.5)return;
  p.px=x;p.py=y;
  const line=(off,col,w)=>{const nx=-(y-oy)/d*off,ny=(x-ox)/d*off;
    dc.strokeStyle=col;dc.lineWidth=w;dc.beginPath();dc.moveTo(ox+nx,oy+ny);dc.lineTo(x+nx,y+ny);dc.stroke()};
  dc.save();dc.lineCap='round';
  dc.globalCompositeOperation='destination-out';line(0,'rgba(0,0,0,.3)',PR*1.3);
  dc.globalCompositeOperation='source-over';
  const k=Math.min(1,.35+settled/300);
  for(const side of[-1,1]){                    // little ridges of pushed snow
    line(side*(PR*.66+2),`rgba(115,150,195,${.09*k})`,2.5);
    line(side*PR*.66,`rgba(255,255,255,${.28*k})`,2.5);
  }
  dc.restore();
  settled=Math.max(0,settled-d*.05);             // so fresh snow can fall there again
}
function trail(p){                     // glowing streak behind a fast puck
  const t=p.trail||(p.trail=[]),fast=!p.held&&Math.hypot(p.vx,p.vy)>220;
  if(fast){t.push([p.y,W-p.x]);if(t.length>12)t.shift()}else t.splice(0,2);
  g.save();g.lineCap='round';g.strokeStyle=p.gold?'#f5b301':COL[p.s].c;
  for(let i=1;i<t.length;i++){
    const k=i/t.length;g.globalAlpha=k*.55;g.lineWidth=PR*1.5*k;
    g.beginPath();g.moveTo(...t[i-1]);g.lineTo(...t[i]);g.stroke();
  }
  g.restore();
}

/* ---------- sparks when enemy pucks collide ---------- */
let sparks=[],flashes=[],sparkTime=0;
const glowImg=document.createElement('canvas');glowImg.width=glowImg.height=128;   // warm glow, painted once
(()=>{const c=glowImg.getContext('2d'),q=c.createRadialGradient(64,64,0,64,64,64);
  [[0,'rgba(255,255,235,1)'],[.18,'rgba(255,235,120,.9)'],[.45,'rgba(255,150,20,.5)'],[1,'rgba(255,100,0,0)']].forEach(a=>q.addColorStop(...a));
  c.fillStyle=q;c.fillRect(0,0,128,128)})();
function clash(bx,by,speed){             // board position of the hit, and how hard it was
  const x=by,y=W-bx,n=Math.min(16,6+speed/120|0)*Q.fx|0;
  flashes.push({x,y,r:36+Math.min(30,speed/45),life:1});   // harder hit, bigger glow
  for(let i=0;i<n;i++){
    const a=Math.random()*7,v=90+Math.random()*Math.min(420,speed*.45);
    sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,age:.22+Math.random()*.2});
  }
}
function drawSparks(){
  const now=performance.now()/1000,dt=Math.min(.05,now-sparkTime);sparkTime=now;
  sparks=sparks.filter(k=>(k.life-=dt/k.age)>0);
  g.save();g.lineCap='round';
  flashes=flashes.filter(f=>(f.life-=dt/.32)>0);
  for(const f of flashes){
    const r=f.r*(1.25-.25*f.life);g.globalAlpha=f.life*(.85+darkness*.15);
    g.drawImage(glowImg,f.x-r,f.y-r,r*2,r*2);
  }
  for(const k of sparks){
    k.x+=k.vx*dt;k.y+=k.vy*dt;k.vx*=.92;k.vy*=.92;
    g.globalAlpha=k.life;g.beginPath();g.moveTo(k.x,k.y);g.lineTo(k.x-k.vx*.035,k.y-k.vy*.035);
    g.strokeStyle='#ff8a00';g.lineWidth=4.5*k.life;g.stroke();       // orange glow
    g.strokeStyle='#fff3a0';g.lineWidth=2*k.life;g.stroke();         // hot centre
  }
  g.restore();
}

/* ---------- physics ---------- */
function hitSegment(p,x1,x2){              // divider rail (rounded ends)
  const cx=Math.max(x1,Math.min(x2,p.x));
  let dx=p.x-cx,dy=p.y-MID,d=Math.hypot(dx,dy),min=PR+DT/2;
  if(d>=min)return;
  if(!d){dx=0;dy=p.vy>0?-1:1;d=1}
  const nx=dx/d,ny=dy/d;p.x=cx+nx*min;p.y=MID+ny*min;
  const vn=p.vx*nx+p.vy*ny;
  if(vn<0){p.spinLeft=0;p.vx-=1.7*vn*nx;p.vy-=1.7*vn*ny;beep(330,-vn/5000)}
}
function step(dt){
  moveGate(dt);
  for(const p of pucks){
    if(p.held)continue;
    if(p.spinLeft>0){const distance=Math.min(p.spinLeft,Math.hypot(p.vx,p.vy)*dt);[p.vx,p.vy]=bendVector(p.vx,p.vy,p.spinSign*SPIN_CURVE*distance);p.spinLeft-=distance}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.fly=Math.max(0,p.fly-dt);
    const sp=Math.hypot(p.vx,p.vy);
    if(sp&&winner<0){const n=Math.max(0,sp*Math.exp(-(slip?.06:.55)*dt)-(slip?10:90)*dt);p.vx*=n/sp;p.vy*=n/sp}
    p.s0=sideOf(p);const d=depth(p);       // elastic cushions loose pucks
    if(d>0&&!p.fly){const f=p.s0?-1:1;p.vy+=f*(d*520)*dt;p.vy*=1-2.5*dt}
    if(p.x<L+PR){p.spinLeft=0;p.x=L+PR;beep(220,Math.abs(p.vx)/6000);p.vx=Math.abs(p.vx)*.8}
    if(p.x>R-PR){p.spinLeft=0;p.x=R-PR;beep(220,Math.abs(p.vx)/6000);p.vx=-Math.abs(p.vx)*.8}
    if(p.y<T+PR){p.spinLeft=0;p.y=T+PR;p.vy=Math.abs(p.vy)*.7}
    if(p.y>B-PR){p.spinLeft=0;p.y=B-PR;p.vy=-Math.abs(p.vy)*.7}
  }
  for(let i=0;i<pucks.length;i++)for(let j=i+1;j<pucks.length;j++){
    const a=pucks[i],b=pucks[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
    if(d>=PR*2||!d)continue;
    const nx=dx/d,ny=dy/d,ma=a.held?0:1,mb=b.held?0:1,m=ma+mb;if(!m)continue;
    const o=PR*2-d;a.x-=nx*o*ma/m;a.y-=ny*o*ma/m;b.x+=nx*o*mb/m;b.y+=ny*o*mb/m;
    const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
    if(v<0){a.spinLeft=b.spinLeft=0;const J=-1.9*v/m;a.vx-=J*nx*ma;a.vy-=J*ny*ma;b.vx+=J*nx*mb;b.vy+=J*ny*mb;beep(700,-v/4000,.04);
      if(a.s!==b.s&&-v>120&&winner<0)clash(a.x+nx*PR,a.y+ny*PR,-v)}
  }
  for(const p of pucks)if(!p.held)for(const[x1,x2]of walls())hitSegment(p,x1,x2);
  for(const p of pucks)if(!p.held&&team[1-sideOf(p)].shield>0)hitSegment(p,GC-GAP/2,GC+GAP/2);
}
function check(dt){
  for(let s=0;s<2;s++){
    const empty=!pucks.some(p=>!p.gold&&sideOf(p)===s);
    clear[s]=empty?clear[s]+dt:0;
    if(clear[s]>.25&&winner<0){
      winner=s;winAge=0;score[s]++;removeGold();banner=null;endEvent();darkness=0;hidePanels();hud();holds.clear();pucks.forEach(p=>{p.held=false;p.spinReady=0});
      [523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.25,.25),i*110));
    }
  }
}

/* ---------- drawing ---------- */
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function circle(x,y,r,fill,stroke,w){g.beginPath();g.arc(x,y,r,0,7);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}}

/* Everything that never moves is painted once into "scene" (screen coordinates, 1000 x 600),
   which keeps the game smooth on smartboards. */
const scene=document.createElement('canvas'),darkScene=document.createElement('canvas'),whiteLogo=document.createElement('canvas'),sprites=[],neonSprites=[];
function rnd(seed){return()=>(seed=(seed*16807)%2147483647)/2147483647}
function grad(c,x0,y0,x1,y1,stops){const q=c.createLinearGradient(x0,y0,x1,y1);stops.forEach((s,i)=>q.addColorStop(i/(stops.length-1),s));return q}
function poly(c,pts){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()}
function timber(c,x,y,w,h,upright,seed){          // wood with grain running along the longer side
  const r=rnd(seed),len=upright?h:w,wid=upright?w:h;
  c.save();c.translate(x,y);if(upright){c.translate(w,0);c.rotate(Math.PI/2)}
  c.fillStyle=grad(c,0,0,0,wid,['#d9a566','#b97a3c','#9c602b']);c.fillRect(0,0,len,wid);
  for(let i=0;i<wid*2.2;i++){
    const yy=r()*wid,amp=r()*2.5,ph=r()*7,f=.006+r()*.02;
    c.strokeStyle=r()<.7?`rgba(78,40,12,${.1+r()*.3})`:`rgba(255,220,160,${.1+r()*.22})`;c.lineWidth=.4+r()*1.1;
    c.beginPath();for(let xx=0;xx<=len+12;xx+=12)c.lineTo(xx,yy+Math.sin(xx*f+ph)*amp);c.stroke();
  }
  c.restore();
}
function knob(c,x,y,r,light,dark){
  c.save();c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=7*S;c.shadowOffsetY=4*S;
  const q=c.createRadialGradient(x-r*.4,y-r*.45,1,x,y,r);q.addColorStop(0,light);q.addColorStop(1,dark);
  c.fillStyle=q;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore();
}
function screw(c,x,y){
  knob(c,x,y,4.5,'#f4f6f8','#6b727c');
  c.strokeStyle='#3d424a';c.lineWidth=1.2;c.beginPath();c.moveTo(x-2.6,y-1.6);c.lineTo(x+2.6,y+1.6);c.stroke();
}
function buildScene(){
  scene.width=cv.width;scene.height=cv.height;
  const c=scene.getContext('2d');c.setTransform(S,0,0,S,0,0);
  const E=16,X=1000-E,Y=600-E,r=rnd(7);

  // wooden frame: four mitred rails
  c.save();c.beginPath();c.roundRect(0,0,1000,600,20);c.clip();
  [[[[0,0],[1000,0],[X,E],[E,E]],0,0,1000,E,false],
   [[[0,600],[1000,600],[X,Y],[E,Y]],0,Y,1000,E,false],
   [[[0,0],[E,E],[E,Y],[0,600]],0,0,E,600,true],
   [[[1000,0],[X,E],[X,Y],[1000,600]],X,0,E,600,true]].forEach(([pts,x,y,w,h,up],i)=>{
    c.save();poly(c,pts);c.clip();timber(c,x,y,w,h,up,11+i*97);
    c.fillStyle=['rgba(255,235,200,.16)','rgba(40,15,0,.22)','rgba(255,235,200,.07)','rgba(40,15,0,.12)'][i];c.fill();c.restore();
  });
  c.strokeStyle='rgba(60,28,6,.5)';c.lineWidth=1;
  for(const[a,b]of[[[0,0],[E,E]],[[1000,0],[X,E]],[[0,600],[E,Y]],[[1000,600],[X,Y]]]){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}
  c.lineWidth=2.5;c.strokeStyle='rgba(255,230,190,.65)';c.beginPath();c.roundRect(1.5,1.5,997,597,19);c.stroke();
  c.restore();

  // ice surface
  c.save();c.beginPath();c.roundRect(E,E,X-E,Y-E,9);c.clip();
  c.fillStyle=grad(c,0,E,0,Y,['#ffffff','#f3f8fc','#e8f0f7']);c.fillRect(E,E,X-E,Y-E);
  for(let i=0;i<420;i++){                                  // faint skate scratches
    const x=E+r()*(X-E),y=E+r()*(Y-E),a=r()*7,n=8+r()*45;
    c.strokeStyle=r()<.5?'rgba(110,145,180,.10)':'rgba(255,255,255,.9)';c.lineWidth=.5+r()*.6;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*n/2,y+Math.sin(a)*n/2+5,x+Math.cos(a)*n,y+Math.sin(a)*n);c.stroke();
  }
  const line=(x,col,w)=>{c.fillStyle=col;c.fillRect(x-w/2,E,w,Y-E)};
  line(330,'rgba(20,100,215,.4)',9);line(670,'rgba(20,100,215,.4)',9);line(500,'rgba(215,30,60,.5)',7);
  const ring=(x,y,rad,col,w,a0=0,a1=7,fill)=>{c.beginPath();c.arc(x,y,rad,a0,a1);if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=col;c.lineWidth=w;c.stroke()};
  ring(500,300,190,'rgba(20,100,215,.38)',5);
  for(const x of[255,745])for(const y of[130,470]){
    ring(x,y,42,'rgba(215,30,60,.38)',3.5);c.fillStyle='rgba(215,30,60,.65)';c.beginPath();c.arc(x,y,8,0,7);c.fill();
  }
  ring(E,300,75,'rgba(215,30,60,.5)',3.5,-Math.PI/2,Math.PI/2,'rgba(80,170,255,.16)');
  ring(X,300,75,'rgba(215,30,60,.5)',3.5,Math.PI/2,Math.PI*1.5,'rgba(80,170,255,.16)');
  if(logo.complete&&logo.width){
    const w=430,h=w*logo.height/logo.width;
    c.save();c.translate(500,300);c.scale(1,.27);const q=c.createRadialGradient(0,0,150,0,0,240);
    q.addColorStop(0,'rgba(248,251,254,1)');q.addColorStop(1,'rgba(248,251,254,0)');c.fillStyle=q;c.fillRect(-240,-240,480,480);c.restore();
    c.globalCompositeOperation='multiply';c.drawImage(logo,500-w/2,300-h/2,w,h);c.drawImage(logo,500-w/2,300-h/2,w,h);c.globalCompositeOperation='source-over';
  }
  // the raised frame casts a shadow onto the ice
  c.shadowColor='rgba(25,35,60,.55)';c.shadowBlur=14*S;c.shadowOffsetY=5*S;c.strokeStyle='#7a4a20';c.lineWidth=20;
  c.beginPath();c.roundRect(E-10,E-10,X-E+20,Y-E+20,18);c.stroke();
  c.shadowColor='transparent';
  c.fillStyle=grad(c,200,0,760,600,['rgba(255,255,255,0)','rgba(255,255,255,0)','rgba(255,255,255,.35)','rgba(255,255,255,0)','rgba(255,255,255,0)']);c.fillRect(E,E,X-E,Y-E);
  c.restore();
  c.strokeStyle='#5e3512';c.lineWidth=1.5;c.beginPath();c.roundRect(E,E,X-E,Y-E,9);c.stroke();

  screw(c,500,E+16);screw(c,500,Y-16);
  buildWood();
  for(const[x,y]of[[8,8],[992,8],[8,592],[992,592]])screw(c,x,y);
  buildSprites();buildPlanets();buildDarkScene();
}
/* The original logo is a low-opacity transparent watermark. Recolour its alpha
   mask (never its bounding rectangle), increasing opacity for dark ice only. */
function buildWhiteLogo(){
  if(!logo.complete||!logo.naturalWidth)return;
  if(whiteLogo.width===logo.naturalWidth&&whiteLogo.height===logo.naturalHeight)return;
  whiteLogo.width=logo.naturalWidth;whiteLogo.height=logo.naturalHeight;
  const c=whiteLogo.getContext('2d');c.drawImage(logo,0,0);
  const img=c.getImageData(0,0,whiteLogo.width,whiteLogo.height),a=img.data;
  for(let i=0;i<a.length;i+=4){a[i]=a[i+1]=a[i+2]=255;a[i+3]=Math.min(255,a[i+3]*3.1)}
  c.putImageData(img,0,0);
}
function buildDarkScene(){
  darkScene.width=cv.width;darkScene.height=cv.height;
  const c=darkScene.getContext('2d');c.setTransform(S,0,0,S,0,0);
  const q=c.createRadialGradient(500,300,40,500,300,570);
  q.addColorStop(0,'#16253c');q.addColorStop(.65,'#0a1324');q.addColorStop(1,'#03060d');
  c.fillStyle='#050914';c.beginPath();c.roundRect(0,0,1000,600,20);c.fill();
  c.save();c.beginPath();c.roundRect(16,16,968,568,9);c.clip();
  c.fillStyle=q;c.fillRect(16,16,968,568);
  c.fillStyle=grad(c,16,0,984,0,['#ff174514','#ff174500','#0094ea00','#0094ea16']);c.fillRect(16,16,968,568);
  const r=rnd(7);
  for(let i=0;i<420;i++){
    const x=16+r()*968,y=16+r()*568,a=r()*7,n=8+r()*45;
    c.strokeStyle=r()<.5?'#91c5ff13':'#88b7ef08';c.lineWidth=.5+r()*.6;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*n/2,y+Math.sin(a)*n/2+5,x+Math.cos(a)*n,y+Math.sin(a)*n);c.stroke();
  }
  const line=(x,col)=>{c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(x,16);c.lineTo(x,584);c.stroke()};
  line(330,'#ff547e55');line(670,'#47bcff55');line(500,'#92dfff45');
  const ring=(x,y,r,col,w,a0=0,a1=7)=>{c.beginPath();c.arc(x,y,r,a0,a1);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
  ring(500,300,190,'#81ccff55',3);
  for(const x of[255,745])for(const y of[130,470]){const col=x<500?'#ff547e66':'#47bcff66';ring(x,y,42,col,2);ring(x,y,6,col,3)}
  ring(16,300,75,'#ff547e66',3,-Math.PI/2,Math.PI/2);ring(984,300,75,'#47bcff66',3,Math.PI/2,Math.PI*1.5);
  buildWhiteLogo();
  if(logo.complete&&logo.naturalWidth){
    const w=430,h=w*logo.height/logo.width;
    c.save();c.shadowColor='#74d7ff';c.shadowBlur=13*S;c.drawImage(whiteLogo,500-w/2,300-h/2,w,h);c.restore();
    c.drawImage(whiteLogo,500-w/2,300-h/2,w,h);
  }
  c.restore();
  c.save();c.shadowBlur=12*S;c.lineWidth=3;
  for(const [x,xx,col] of [[8,500,'#ff4e78'],[992,500,'#43c5ff']]){
    c.strokeStyle=c.shadowColor=col;c.beginPath();c.moveTo(xx,8);c.lineTo(x===8?18:982,8);c.quadraticCurveTo(x===8?8:992,8,x===8?8:992,18);c.lineTo(x===8?8:992,582);c.quadraticCurveTo(x===8?8:992,592,x===8?18:982,592);c.lineTo(xx,592);c.stroke();
  }
  c.restore();
}
const wood=document.createElement('canvas');          // one long plank, cut to size each frame
function buildWood(){
  wood.width=Math.ceil(DT*S);wood.height=Math.ceil(600*S);
  const c=wood.getContext('2d');c.setTransform(S,0,0,S,0,0);
  timber(c,0,0,DT,600,true,307);
  c.fillStyle=grad(c,0,0,DT,0,['rgba(255,235,200,.45)','rgba(255,235,200,0)','rgba(40,15,0,.4)']);c.fillRect(0,0,DT,600);
}
function drawWalls(){                               // screen space
  const E=16,x=500-DT/2,end=600-GC-GAP/2,start=600-GC+GAP/2;
  for(const[y0,y1]of[[E-4,end],[start,600-E+4]]){
    const h=y1-y0;
    g.save();g.shadowColor='rgba(20,20,40,.5)';g.shadowBlur=10*S;g.shadowOffsetY=8*S;g.fillStyle='#8a5425';rr(x,y0,DT,h,6);g.fill();g.restore();
    g.save();rr(x,y0,DT,h,6);g.clip();g.drawImage(wood,x,0,DT,600);g.restore();
    g.strokeStyle='#5e3512';g.lineWidth=1.2;rr(x,y0,DT,h,6);g.stroke();
  }
  screw(g,500,end-12);screw(g,500,start+12);
  if(darkness>0){
    g.save();g.globalAlpha=darkness;
    for(const [y0,y1] of [[E-4,end],[start,600-E+4]]){
      g.fillStyle='#0a1322';rr(x,y0,DT,y1-y0,6);g.fill();
      g.shadowColor='#50cfff';g.shadowBlur=9*S;g.strokeStyle='#61dbff';g.lineWidth=2;g.stroke();
    }
    for(const y of [end-9,start+9]){circle(500,y,3.5,'#e9fdff');}
    g.restore();
  }
}
function buildSprites(){                            // pucks: glow, side wall, bevelled and grooved top
  [...COL,{c:'#f5b301',l:'#fff3b0'}].forEach((col,i)=>{
    const half=PR+34,a=sprites[i]=document.createElement('canvas');a.width=a.height=half*2*S;
    const c=a.getContext('2d');c.setTransform(S,0,0,S,half*S,half*S);
    const disc=(y,r,fill)=>{c.fillStyle=fill;c.beginPath();c.arc(0,y,r,0,7);c.fill()};
    const dark=['#8d0826','#00568f','#8a5a00'][i];
    c.save();c.shadowColor=col.c;c.shadowBlur=24*S;disc(2,PR-2,col.c);c.restore();
    c.save();c.shadowColor='rgba(10,20,45,.6)';c.shadowBlur=8*S;c.shadowOffsetX=3*S;c.shadowOffsetY=8*S;disc(4,PR-1,dark);c.restore();
    disc(4,PR-1,grad(c,-PR,0,PR,0,[dark,col.c,dark]));             // side wall
    disc(-2,PR-1,grad(c,-PR,-PR,PR,PR,[col.l,col.c,dark]));        // outer bevel
    const q=c.createRadialGradient(-9,-13,2,0,-2,PR);q.addColorStop(0,col.l);q.addColorStop(.55,col.c);q.addColorStop(1,col.c);
    disc(-2,PR-5,q);
    for(const rad of[PR*.66,PR*.36]){                              // turned grooves
      c.lineWidth=2.5;c.strokeStyle='rgba(0,0,30,.32)';c.beginPath();c.arc(0,-2,rad,0,7);c.stroke();
      c.lineWidth=1.6;c.strokeStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(0,-.4,rad,0,7);c.stroke();
    }
    disc(-2,4,grad(c,0,-6,0,2,[dark,col.l]));
    c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-10,-17,11,5,-.55,0,7);c.fill();
    const n=neonSprites[i]=document.createElement('canvas');n.width=a.width;n.height=a.height;
    const z=n.getContext('2d');z.setTransform(S,0,0,S,half*S,half*S);
    const neon=['#ff476e','#43caff','#ffd23d'][i];
    z.shadowColor=neon;z.shadowBlur=23*S;z.fillStyle=['#540e29','#073458','#4a3600'][i];z.strokeStyle=neon;z.lineWidth=4;
    z.beginPath();z.arc(0,0,PR-2,0,7);z.fill();z.stroke();
    z.shadowBlur=8*S;z.strokeStyle=['#ffd0da','#baf5ff','#fff1b8'][i];z.lineWidth=1.8;
    for(const r of [PR*.66,PR*.36]){z.beginPath();z.arc(0,0,r,0,7);z.stroke()}
    z.fillStyle='#ffffff';z.beginPath();z.arc(0,0,3.5,0,7);z.fill();
  });
}
logo.onload=()=>buildScene();

function band(s){
  const y=BAND[s],f=s?1:-1;
  const touch=pucks.filter(p=>sideOf(p)===s&&(s?p.y+PR>y:p.y-PR<y)).sort((a,b)=>a.x-b.x);
  const h=[];
  for(const c of[[L+4,y],...touch.map(p=>[p.x,p.y+f*PR]),[R-4,y]]){
    while(h.length>1){const a=h[h.length-2],b=h[h.length-1];
      if(((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))*f>=0)h.pop();else break}
    h.push(c);
  }
  const path=()=>{g.beginPath();h.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p))};
  const stroke=(col,w,dash=[])=>{g.setLineDash(dash);g.strokeStyle=col;g.lineWidth=w;path();g.stroke()};
  g.save();g.lineJoin=g.lineCap='round';
  g.shadowColor='rgba(10,20,45,.45)';g.shadowBlur=5*S;g.shadowOffsetY=7*S;stroke('#15171c',9);
  g.shadowColor='transparent';
  stroke('#383d47',6.5);g.lineCap='butt';stroke('#666e7d',5,[2.5,3.5]);g.lineCap='round';   // braided cord
  if(darkness>0){g.globalAlpha=darkness;g.shadowColor=s?'#43caff':'#ff476e';g.shadowBlur=10*S;stroke(s?'#43caff':'#ff476e',5);stroke('#fff',1.4);g.globalAlpha=1;g.shadowBlur=0}
  g.translate(1.6,0);stroke('rgba(255,255,255,.3)',1.4);                                     // shine
  g.restore();
}
function posts(){                                   // metal posts holding the cords (screen space)
  for(const x of BAND)for(const y of[600-L-4,600-R+4]){
    knob(g,x,y,13,'#ffffff','#4e5662');knob(g,x,y,7,'#d5dae1','#737b87');screw(g,x,y);
  }
}
let fireMarks=[], fireEmbers=[];
function flame(x,y,angle,length,width,phase,alpha){
  g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha=alpha;
  const flick=Math.sin(phase)*width*.28;
  const grad=g.createLinearGradient(0,0,-length,0);grad.addColorStop(0,'#fff8b0');grad.addColorStop(.2,'#ffce35');grad.addColorStop(.55,'#ff6600');grad.addColorStop(1,'rgba(190,20,0,0)');
  g.fillStyle=grad;g.beginPath();g.moveTo(5,-width*.65);g.bezierCurveTo(-length*.35,-width,-length*.52,flick-width*.65,-length,flick);g.bezierCurveTo(-length*.6,flick+width*.45,-length*.25,width,5,width*.65);g.quadraticCurveTo(15,0,5,-width*.65);g.fill();g.restore();
}
function fireTrail(){
  const now=performance.now();
  for(const p of pucks){if(!p.held&&p.fireUntil>now&&Math.hypot(p.vx,p.vy)>70&&now-(p.fireSample||0)>Q.fireGap){
    const x=p.y,y=W-p.x,angle=Math.atan2(-p.vx,p.vy),prev=p.firePrev;
    if(prev&&Math.hypot(x-prev.x,y-prev.y)<100)fireMarks.push({x,y,px:prev.x,py:prev.y,t:now,angle});
    p.firePrev={x,y};p.fireSample=now;
    for(let i=0;i<Q.embers;i++)fireEmbers.push({x,y,t:now,vx:-Math.cos(angle)*70+(Math.random()-.5)*100,vy:-Math.sin(angle)*70+(Math.random()-.5)*100,r:1.5+Math.random()*3});
  }}
  fireMarks=fireMarks.filter(f=>now-f.t<2000);fireEmbers=fireEmbers.filter(f=>now-f.t<1100);
  g.save();g.lineCap='round';
  for(const f of fireMarks){const a=1-(now-f.t)/2000;for(const [w,c] of [[43,'rgba(255,45,0,'],[25,'rgba(255,110,0,'],[10,'rgba(255,220,60,']]){g.strokeStyle=c+(a*.65)+')';g.lineWidth=w*(.35+.65*a);g.beginPath();g.moveTo(f.px,f.py);g.lineTo(f.x,f.y);g.stroke()}if(Q.flames)flame(f.x,f.y,f.angle,46*a+12,16*a+3,f.t*.05,a*.65)}
  for(const f of fireEmbers){const t=(now-f.t)/1000,a=1-t/1.1;g.fillStyle=`rgba(255,${Math.round(80+150*a)},30,${a})`;g.beginPath();g.arc(f.x+f.vx*t,f.y+f.vy*t-25*t*t,f.r*a,0,Math.PI*2);g.fill()}
  g.restore();
}
function puck(p){                                   // drawn in screen space from a ready-made sprite
  const half=PR+34,x=p.y,y=W-p.x,k=p.held?1.08:1;
  const fall=landing(p);if(!fall)return;
  const drop=1+(1-fall)*(1-fall)*1.3;            // large and faint high up, settling onto the ice
  const args=[x-half*k*drop,y-half*k*drop-(p.held?5:0),half*2*k*drop,half*2*k*drop];
  if(event?.space){g.save();g.globalAlpha=fall;drawPlanet(p,x,y-(p.held?5:0),k*drop);g.restore()}
  else if(darkness<1){g.save();g.globalAlpha=(1-darkness)*fall;g.drawImage(sprites[p.gold?2:p.s],...args);g.restore()}
  if(darkness>0){g.save();g.globalAlpha=darkness;g.drawImage(neonSprites[p.gold?2:p.s],...args);g.restore()}
  const spin=p.spinReady||(p.fireUntil>performance.now()?p.spinSign:0);
  if(spin){const now=performance.now(),cy=y-(p.held?5:0),phase=now*.012*spin;
    g.save();const halo=g.createRadialGradient(x,cy,PR*.5,x,cy,PR*2.1);halo.addColorStop(0,'rgba(255,210,70,.1)');halo.addColorStop(.45,'rgba(255,110,0,.65)');halo.addColorStop(1,'rgba(255,50,0,0)');g.fillStyle=halo;g.fillRect(x-PR*2.1,cy-PR*2.1,PR*4.2,PR*4.2);
    for(let i=0;i<Q.ring;i++){const a=phase+i*Math.PI*2/Q.ring;flame(x+Math.cos(a)*PR*.9,cy+Math.sin(a)*PR*.9,a+spin*Math.PI/2,35+13*Math.sin(now*.018+i),10,now*.025+i,.9)}
    g.translate(x,cy);g.rotate(phase);g.lineWidth=3;g.strokeStyle='#fff0a0';g.shadowColor='#ff7800';g.shadowBlur=9;for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,PR*.8,i*2.094,i*2.094+1.05);g.stroke()}g.restore();
    if(!p.held&&Math.hypot(p.vx,p.vy)>70){const a=Math.atan2(-p.vx,p.vy);flame(x-Math.cos(a)*PR*.5,cy-Math.sin(a)*PR*.5,a,90,24,now*.025,1)}
  }
}
function text(t,x,y,size,col){
  g.save();g.setTransform(S,0,0,S,0,0);g.translate(x,y);
  g.font=`900 ${size}px system-ui`;g.textAlign='center';g.textBaseline='middle';
  g.lineWidth=8;g.strokeStyle=darkness>.5?'#070f20':'#fff';g.strokeText(t,0,0);g.fillStyle=darkness>.5&&col==='#0369a1'?'#9eeaff':col;g.fillText(t,0,0);g.restore();
}
/* short dotted guide: shows only the start of the shot */
function guide(h){
  const v=launchVector(h);if(!v||!team[h.s].shots)return;
  const me=h.p,sp=Math.hypot(v.x,v.y),STEP=4;
  let spinLeft=h.spin?SPIN_DISTANCE:0;
  let tail=0,x=me.x,y=me.y,dx=v.x/sp,dy=v.y/sp,bounces=0,hit=false;
  const pts=[[x,y]];
  for(let d=0;d<(team[h.s].laser?900:h.spin?410:170)&&bounces<2&&!hit;d+=STEP){
    if(spinLeft>0){const d=Math.min(STEP,spinLeft);[dx,dy]=bendVector(dx,dy,h.spin*SPIN_CURVE*d);spinLeft-=d}
    x+=dx*STEP;y+=dy*STEP;
    if(x<L+PR||x>R-PR){spinLeft=0;dx=-dx;x=Math.max(L+PR,Math.min(R-PR,x));bounces++}
    if(y<T+PR||y>B-PR){spinLeft=0;dy=-dy;y=Math.max(T+PR,Math.min(B-PR,y));bounces++}
    for(const[x1,x2]of walls()){
      const nx=x-Math.max(x1,Math.min(x2,x)),ny=y-MID,n=Math.hypot(nx,ny);
      if(n<PR+DT/2&&n){const vn=(dx*nx+dy*ny)/n;if(vn<0){spinLeft=0;dx-=2*vn*nx/n;dy-=2*vn*ny/n;bounces++}}
    }
    if(bounces&&(tail+=STEP)>130)d=900;      // keep the rebound short
    hit=pucks.some(q=>q!==me&&Math.hypot(q.x-x,q.y-y)<PR*2);
    pts.push([x,y]);
  }
  const col=h.spin?'#ff850b':COL[h.s].c;
  g.save();g.lineCap='round';g.setLineDash([2,18]);g.lineDashOffset=-performance.now()/25%20;
  if(h.spin){g.shadowColor="#ff7a00";g.shadowBlur=10;g.setLineDash([9,9])}g.strokeStyle=col;g.lineWidth=h.spin?6:9;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();
  g.setLineDash([]);
  g.restore();
}
/* Frozen lake: pre-rendered translucent ice, branching fractures and frost. */
const ICE_OPACITY=.60;
const ICEW=475, ICEH=568, iceLayers=[], thawCanvas=document.createElement('canvas');
thawCanvas.width=ICEW;thawCanvas.height=ICEH;
function lakeTexture(side){
  if(iceLayers[side])return iceLayers[side];
  const c=document.createElement('canvas');c.width=ICEW;c.height=ICEH;
  const k=c.getContext('2d'),r=rnd(9287+side*1921),w=ICEW,h=ICEH;
  const base=k.createLinearGradient(0,0,w,h);base.addColorStop(0,'rgba(213,246,255,.94)');base.addColorStop(.35,'rgba(69,145,177,.77)');base.addColorStop(.68,'rgba(126,202,223,.82)');base.addColorStop(1,'rgba(224,249,255,.96)');k.fillStyle=base;k.fillRect(0,0,w,h);
  // Cloudy subsurface layers and trapped air, fixed in place rather than flickering.
  for(let i=0;i<260;i++){const x=r()*w,y=r()*h,z=12+r()*100;const q=k.createRadialGradient(x,y,0,x,y,z);q.addColorStop(0,i%3?'rgba(235,252,255,.13)':'rgba(12,67,100,.13)');q.addColorStop(1,'rgba(150,220,240,0)');k.fillStyle=q;k.fillRect(x-z,y-z,z*2,z*2)}
  for(let i=0;i<3600;i++){const x=r()*w,y=r()*h;k.fillStyle=i%3?'rgba(255,255,255,.16)':'rgba(8,65,100,.12)';k.fillRect(x,y,.5+r()*2,.5+r()*2)}
  // Jagged stress fractures with dark depth and a bright refracted lip.
  function crack(x,y,a,len,depth){const pts=[[x,y]];let xx=x,yy=y;for(let j=0;j<Math.ceil(len/15);j++){a+=(r()-.5)*.72;xx+=Math.cos(a)*(9+r()*12);yy+=Math.sin(a)*(9+r()*12);pts.push([xx,yy]);if(depth>0&&j>1&&r()<.24)crack(xx,yy,a+(r()<.5?-1:1)*(.55+r()),len*.35,depth-1)}
    for(const [col,l,off] of [['rgba(14,66,99,.27)',depth+2.5,1.2],['rgba(241,255,255,.82)',depth*.65+.65,0]]){k.beginPath();pts.forEach(([x,y],i)=>i?k.lineTo(x+off,y+off):k.moveTo(x+off,y+off));k.strokeStyle=col;k.lineWidth=l;k.stroke()}}
  for(let i=0;i<12;i++){const edge=i%4,x=edge===0?0:edge===1?w:r()*w,y=edge===2?0:edge===3?h:r()*h;crack(x,y,Math.atan2(h/2-y,w/2-x)+(r()-.5)*.9,130+r()*210,2)}
  // Feathery frost growing inward from all four edges.
  function crystal(x,y,a,len,depth){const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len;k.beginPath();k.moveTo(x,y);k.lineTo(ex,ey);k.strokeStyle=depth===2?'rgba(255,255,255,.78)':'rgba(236,253,255,.47)';k.lineWidth=depth===2?1.5:.7;k.stroke();if(depth>0)for(let j=1;j<=3;j++){const f=j/4;for(const d of [-1,1])crystal(x+(ex-x)*f,y+(ey-y)*f,a+d*.86,len*(.42-f*.19),depth-1)}}
  for(let i=0;i<100;i++){const e=i%4,x=e===0?0:e===1?w:r()*w,y=e===2?0:e===3?h:r()*h;crystal(x,y,Math.atan2(h/2-y,w/2-x)+(r()-.5)*1.4,24+r()*85,2)}
  for(let i=0;i<130;i++){const x=r()*w,y=r()*h,z=.8+r()*3;k.beginPath();k.arc(x,y,z,0,Math.PI*2);k.strokeStyle='rgba(235,253,255,.45)';k.lineWidth=.7;k.stroke()}
  const rim=k.createRadialGradient(w/2,h/2,110,w/2,h/2,345);rim.addColorStop(0,'rgba(255,255,255,0)');rim.addColorStop(.7,'rgba(230,251,255,.08)');rim.addColorStop(1,'rgba(246,255,255,.8)');k.fillStyle=rim;k.fillRect(0,0,w,h);return iceLayers[side]=c;
}
function drawFrozenLake(t,s){
  if(!(t.frozen>0||t.melt>0))return;
  const x=s?MID+DT/2:T,y=L,w=ICEW,h=ICEH,tex=lakeTexture(s);
  g.save();g.setTransform(S,0,0,S,0,0);g.beginPath();g.rect(x,y,w,h);g.clip();
  if(t.frozen>0){const age=FREEZE-t.frozen;g.globalAlpha=ICE_OPACITY*Math.min(1,.3+age*3);g.drawImage(tex,x,y);g.globalAlpha=1;
    const cx=x+w/2,cy=y+h/2;
    const mist=g.createRadialGradient(cx,cy,20,cx,cy,170);mist.addColorStop(0,'rgba(4,35,62,.12)');mist.addColorStop(.65,'rgba(8,48,73,.08)');mist.addColorStop(1,'rgba(8,48,73,0)');g.fillStyle=mist;g.fillRect(x,y,w,h);
    g.textAlign='center';g.textBaseline='middle';g.shadowColor='#073653';g.shadowBlur=7*S;g.fillStyle='#f3fdff';g.font='900 43px system-ui';g.fillText('FROZEN',cx,cy-83);g.font='700 18px system-ui';g.fillText(COL[s].n,cx,cy-48,w-32);
    g.shadowBlur=0;g.lineWidth=5;g.strokeStyle='rgba(220,248,255,.28)';g.beginPath();g.arc(cx,cy+20,54,0,Math.PI*2);g.stroke();g.strokeStyle='#d9faff';g.lineCap='round';g.beginPath();g.arc(cx,cy+20,54,-Math.PI/2,-Math.PI/2+Math.PI*2*t.frozen/FREEZE);g.stroke();g.font='900 62px system-ui';g.fillText(Math.ceil(t.frozen),cx,cy+20);g.font='700 14px system-ui';g.fillText('THAWING SOON',cx,cy+105);
  }else{const p=1-t.melt/1.65,k=thawCanvas.getContext('2d');k.clearRect(0,0,w,h);k.globalCompositeOperation='source-over';k.drawImage(tex,0,0);k.globalCompositeOperation='destination-out';const r=rnd(123+s);for(let i=0;i<24;i++){const xx=r()*w,yy=r()*h,z=8+Math.pow(p,1.2)*190*(.5+r()*.7);const q=k.createRadialGradient(xx,yy,z*.45,xx,yy,z);q.addColorStop(0,'#000');q.addColorStop(1,'transparent');k.fillStyle=q;k.fillRect(xx-z,yy-z,z*2,z*2)}k.globalCompositeOperation='source-over';g.globalAlpha=ICE_OPACITY*Math.pow(1-p,.65);g.drawImage(thawCanvas,x,y);g.globalAlpha=1;for(let i=0;i<25;i++){const xx=x+r()*w,yy=y+r()*h+p*22;g.fillStyle=`rgba(219,250,255,${Math.sin(p*Math.PI)*.7})`;g.beginPath();g.ellipse(xx,yy,2+p*2,4+p*4,0,0,Math.PI*2);g.fill()}}
  g.restore();
}

function draw(){
  g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.drawImage(scene,0,0);if(darkness>0){g.globalAlpha=darkness;g.drawImage(darkScene,0,0)}g.restore();
  g.save();g.setTransform(S,0,0,S,0,0);if(event?.space)drawSpace();drawWalls();snow();g.globalAlpha=1-darkness*.88;drawDrift();g.restore();
  band(0);band(1);
  g.save();g.setTransform(S,0,0,S,0,0);pucks.forEach(p=>{if(Q.tracks)track(p);else p.px=undefined;trail(p)});fireTrail();posts();pucks.forEach(puck);drawShields();g.restore();
  holds.forEach(guide);
  g.save();g.setTransform(S,0,0,S,0,0);drawFlakes();drawSparks();g.restore();
  if(slip){g.fillStyle='rgba(0,220,255,.13)';rr(L,T,R-L,B-T,9);g.fill()}
  team.forEach((t,s)=>{if(t.iced>0&&winner<0){           // frosty sheet over the iced team's half
    g.fillStyle='rgba(120,200,255,.35)';rr(L,s?MID+DT/2:T,R-L,MID-T-DT/2,9);g.fill();
    text('❄️ ICED '+Math.ceil(t.iced),s?750:250,300,54,'#0369a1')}});
  if(winner<0)team.forEach(drawFrozenLake);
  if(winner<0)team.forEach((t,s)=>{if(t.shots)text(t.free?'FREE SHOT ●':'SHOTS '+'●'.repeat(t.shots),s?750:250,48,30,COL[s].c)});
  drawGoldInfo();
  if(started&&count>0){const t=count>.6?String(Math.ceil((count-.6)/.6)):'GO!';text(t,500,300,150,'#101624')}
  if(winner>=0){
    g.fillStyle='rgba(255,255,255,.4)';rr(L,T,R-L,B-T,10);g.fill();
    const msg=COL[winner].n+' WINS!';
    g.save();g.font='900 88px system-ui';const fs=Math.min(88,88*860/g.measureText(msg).width);g.restore();
    text(msg,500,260,fs,COL[winner].c);
  }
}
let last=0,acc=0,quiet=false;
const SLOWMO=.1;                         // 1 = normal speed, smaller = slower
function drifting(){                     // never let a puck come to rest behind the winner message
  for(const p of pucks){
    const sp=Math.hypot(p.vx,p.vy);
    if(sp>=380)continue;
    const a=sp>1?Math.atan2(p.vy,p.vx):Math.random()*7;
    p.vx=Math.cos(a)*420;p.vy=Math.sin(a)*420;
  }
}
function showdown(){
  const ring=byId('showdown');
  const s=[0,1].find(i=>pucks.filter(p=>!p.gold&&sideOf(p)===i).length===1);
  const on=started&&count<=0&&winner<0&&s!==undefined;
  if(on)ring.style.setProperty('--c',COL[s].c);
  ring.classList.toggle('on',on);
}
function loop(t){
  const dt=Math.min(.05,(t-last)/1000||0);if(last)watchSpeed(t-last);last=t;
  if(!started||editingNames){}
  else if(count>0)count-=dt;
  else if(winner<0){
    clock+=dt;quiz(dt);events(dt);gold(dt);holds.forEach(h=>chargeSpin(h,dt));
    acc+=dt;while(acc>=1/480){step(1/480);acc-=1/480}
    check(dt);
  }
  else{                                  // someone has won: keep everything gliding in slow motion
    acc+=dt*SLOWMO;quiet=true;                  // no knocking sounds in slow motion
    while(acc>=1/480){step(1/480);acc-=1/480}
    quiet=false;
    drifting();
  }
  if(!editingNames){updateBlackout(dt);celebrate(dt)}draw();showdown();scoreboard();powerBar();requestAnimationFrame(loop);
}
function size(){
  const k=Math.min(innerWidth/H,(innerHeight-120)/W),d=Math.min(devicePixelRatio||1,Q.maxW/(H*k));
  cv.style.width=H*k+'px';cv.style.height=W*k+'px';document.getElementById('powers').style.width=H*k+'px';cv.width=H*k*d;cv.height=W*k*d;
  document.getElementById('stage').style.fontSize=Math.max(11,W*k*.036)+'px';
  S=k*d;g.setTransform(S,0,0,S,0,0);g.transform(0,-1,1,0,0,W);buildScene();   // board is rotated onto its side
}
/* block browser gestures: zoom, scroll, long-press menu, text selection, dragging */
const block=e=>{if(e.target instanceof HTMLInputElement&&['selectstart','contextmenu','dblclick','touchmove'].includes(e.type))return;e.preventDefault()};
for(const n of['contextmenu','dblclick','selectstart','dragstart','gesturestart','gesturechange','gestureend','touchmove'])
  document.addEventListener(n,block,{passive:false});
document.getElementById('stage').addEventListener('touchstart',block,{passive:false});
addEventListener('wheel',block,{passive:false});          // includes pinch on touchpads and Ctrl+scroll
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['+','-','=','0'].includes(e.key))e.preventDefault()});
addEventListener('pointerdown',()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()},true);
document.body.classList.toggle('lite',level===2);addEventListener('resize',size);size();reset();hud();requestAnimationFrame(loop);

/* ---------- ice lettering: thick glassy letters with snow caps and icicles ---------- */
const ICE_TINT=[['#fff0f3','#ff8fa6','#ff2d55','#c20a34','#ff9db0','#7c0626'],     // red ice
                ['#effbff','#8fdcff','#12a4f4','#0469b4','#9fe2ff','#033f72']];    // blue ice
function paintIceTitle(h1){
  const words=[h1.querySelector('b'),h1.querySelector('em')],size=parseFloat(getComputedStyle(h1).fontSize);
  if(!size||!h1.offsetWidth)return;
  const pad=Math.ceil(size*.45),W0=h1.offsetWidth+pad*2,H0=h1.offsetHeight+pad*2,D=Math.min(2,(devicePixelRatio||1)*1.25);
  let cv2=h1.querySelector('canvas');
  if(!cv2){cv2=document.createElement('canvas');cv2.className='icetext';cv2.setAttribute('aria-hidden','true');h1.append(cv2)}
  cv2.width=W0*D;cv2.height=H0*D;Object.assign(cv2.style,{width:W0+'px',height:H0+'px',left:-pad+'px',top:-pad+'px'});
  const out=cv2.getContext('2d');out.scale(D,D);
  const spacing=getComputedStyle(h1).letterSpacing==='normal'?'0px':getComputedStyle(h1).letterSpacing;out.letterSpacing=spacing;
  const layer=()=>{const k=document.createElement('canvas');k.width=cv2.width;k.height=cv2.height;const x=k.getContext('2d');x.scale(D,D);x.font=`${size}px IceFont,system-ui`;x.textBaseline='middle';x.lineJoin='round';x.letterSpacing=spacing;return[k,x]};
  const depth=size*.11,R=rnd(77);
  words.forEach((word,i)=>{
    const[light,pale,main,deep,rim,dark]=ICE_TINT[i],text=word.textContent;
    const wx=pad+word.offsetLeft,cy=pad+h1.offsetHeight/2,top=cy-size*.4,bot=cy+size*.4;
    // thick slab of ice behind the face
    out.save();out.font=`${size}px IceFont,system-ui`;out.textBaseline='middle';out.lineJoin='round';
    out.shadowColor='rgba(8,45,80,.45)';out.shadowBlur=size*.16*D;out.shadowOffsetY=size*.1*D;out.fillStyle=dark;out.fillText(text,wx,cy+depth);out.shadowColor='transparent';
    for(let k=depth;k>0;k-=1){out.fillStyle=k>depth*.6?dark:k>depth*.25?deep:rim;out.fillText(text,wx,cy+k)}
    out.restore();
    // glassy face, painted on its own layer so details stay inside the letters
    const[face,x]=layer();
    const q=x.createLinearGradient(0,top,0,bot);[[0,light],[.3,pale],[.55,main],[.82,deep],[1,pale]].forEach(a=>q.addColorStop(...a));
    x.fillStyle=q;x.fillText(text,wx,cy);x.globalCompositeOperation='source-atop';
    const ww=word.offsetWidth;
    for(let n=0;n<90;n++){const px=wx+R()*ww,py=top+R()*size*.85,r=size*(.004+R()*.014);x.fillStyle=`rgba(255,255,255,${.25+R()*.55})`;x.beginPath();x.arc(px,py,r,0,7);x.fill()}   // trapped bubbles
    for(let n=0;n<9;n++){let px=wx+R()*ww,py=top+R()*size*.7;x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=Math.max(.7,size*.006);x.beginPath();x.moveTo(px,py);for(let j=0;j<3;j++){px+=(R()-.4)*size*.16;py+=R()*size*.12;x.lineTo(px,py)}x.stroke()}  // cracks
    for(const[off,w0,a]of[[.16,.11,.5],[.55,.04,.45]]){x.fillStyle=`rgba(255,255,255,${a})`;x.beginPath();const sx=wx+ww*off;x.moveTo(sx+size*.3,top);x.lineTo(sx+size*(.3+w0*2),top);x.lineTo(sx+size*w0*2-size*.1,bot);x.lineTo(sx-size*.1,bot);x.fill()}   // reflections
    // bevel: bright upper edges, shaded lower edges
    const bevel=(dx,dy,col)=>{const[m,mx]=layer();mx.fillStyle=col;mx.fillText(text,wx,cy);mx.globalCompositeOperation='destination-out';mx.fillText(text,wx+dx,cy+dy);x.setTransform(1,0,0,1,0,0);x.drawImage(m,0,0);x.setTransform(D,0,0,D,0,0)};
    bevel(size*.022,size*.032,'rgba(255,255,255,.95)');bevel(-size*.018,-size*.028,'rgba(0,25,70,.4)');
    out.drawImage(face,0,0,W0,H0);
    out.save();out.font=`${size}px IceFont,system-ui`;out.textBaseline='middle';out.lineJoin='round';out.strokeStyle='rgba(255,255,255,.85)';out.lineWidth=Math.max(1,size*.012);out.strokeText(text,wx,cy);out.restore();
  });
  // find the letters' outline, then settle snow on top and hang icicles underneath
  const[mask,m]=layer();m.fillStyle='#000';for(const w of words)m.fillText(w.textContent,pad+w.offsetLeft,pad+h1.offsetHeight/2);
  const a=m.getImageData(0,0,mask.width,mask.height).data,MW=mask.width,MH=mask.height,solid=(px,py)=>a[(py*MW+px)*4+3]>128;
  const step=Math.max(2,Math.round(size*.028*D));
  let nextIce=0;
  for(let px=0;px<MW;px+=step){
    let t=0;while(t<MH&&!solid(px,t))t++;
    if(t===MH)continue;
    let b=MH-1;while(b>0&&!solid(px,b))b--;
    const x=px/D,y=t/D,r=size*(.026+R()*.024);
    if(y<pad+h1.offsetHeight/2-size*.22){                     // snow only on the true top edges
      out.fillStyle='rgba(110,170,215,.55)';out.beginPath();out.arc(x,y+r*.55,r,0,7);out.fill();
      out.fillStyle='#fff';out.beginPath();out.arc(x,y+r*.05,r,0,7);out.fill();
    }
    if(px>nextIce&&b/D>pad+h1.offsetHeight/2+size*.2){
      const len=size*(.08+R()*R()*.26),wd=size*(.024+R()*.022),yy=b/D+depth*.8;
      const q=out.createLinearGradient(x-wd,0,x+wd,0);q.addColorStop(0,'#8fd3f7');q.addColorStop(.4,'#fff');q.addColorStop(1,'#6fbbe8');
      out.fillStyle=q;out.beginPath();out.moveTo(x-wd,yy-2);out.quadraticCurveTo(x-wd*.25,yy+len*.35,x,yy+len);out.quadraticCurveTo(x+wd*.25,yy+len*.35,x+wd,yy-2);out.fill();
      nextIce=px+size*(.09+R()*.13)*D;
    }
  }
  for(let n=0;n<7;n++){                                         // glints
    const x=pad+R()*h1.offsetWidth,y=pad+h1.offsetHeight*(.15+R()*.4),r=size*(.04+R()*.05);
    out.fillStyle='rgba(255,255,255,.95)';out.beginPath();
    for(let j=0;j<8;j++){const an=j*Math.PI/4,k=j%2?r*.16:r;out.lineTo(x+Math.cos(an)*k,y+Math.sin(an)*k)}
    out.fill();
  }
  h1.classList.add('iced');
}
function iceTitles(){for(const h of document.querySelectorAll('#splashTitle,#intro h1'))paintIceTitle(h)}
document.fonts.load('100px IceFont').then(()=>{iceTitles();dispatchEvent(new Event('resize'))});
addEventListener('resize',()=>requestAnimationFrame(iceTitles));

/* ---------- animated how-to-play cards ---------- */
(()=>{
 const intro=byId('intro'),steps=[...intro.querySelectorAll('.step')],svg=steps.map(e=>e.querySelector('svg'));
 const RED='#ff1745',BLUE='#0094ea';
 const puck=(id,col,r)=>`<g id="${id}"><circle r="${r}" fill="${col}"/><circle r="${r*.55}" fill="none" stroke="#fff" stroke-width="2"/></g>`;
 const finger=id=>`<g id="${id}"><circle r="9" fill="#14213d" opacity=".18"/><path d="M-2 1v-3a3 3 0 0 1 6 0v10l7 2q4 2 3 6l-2 9H0l-7-11q1-4 5-1l2 2z" fill="#ffd2a8" stroke="#7a4a2a" stroke-width="1.5" stroke-linejoin="round"/></g>`;
 const box=(id,x,y)=>`<rect id="${id}" x="${x}" y="${y}" width="50" height="22" rx="6" fill="#e2f4ff" stroke="${BLUE}" stroke-width="2"/>`;
 svg[0].innerHTML=`<rect x="8" y="6" width="104" height="22" rx="6" fill="${BLUE}"/><text x="60" y="23" text-anchor="middle" font-size="17" font-weight="900" fill="#fff">?</text>${box('a0',8,36)}${box('a1',62,36)}${box('a2',8,62)}${box('a3',62,62)}<path id="tick" d="M78 47l6 6 11-12" fill="none" stroke="#fff" stroke-width="4"/>${finger('f1')}`;
 svg[1].innerHTML=`<path id="cord" fill="none" stroke="#2b2f38" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="74" cy="6" r="5.5" fill="#8a919d"/><circle cx="74" cy="84" r="5.5" fill="#8a919d"/><path id="aim" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 10"/>${puck('p2',BLUE,12)}${finger('f2')}`;
 svg[2].innerHTML=`<path d="M60 4V27M60 63V86" stroke="#b97a3c" stroke-width="9" stroke-linecap="round"/><circle id="flash" cx="60" cy="45" fill="none" stroke="#ffc400" stroke-width="4"/><g transform="translate(14 18)">${puck('r0',RED,9)}</g><g transform="translate(14 72)">${puck('r1',RED,9)}</g>${puck('p3',BLUE,10)}<text id="goal" x="30" y="50" text-anchor="middle" font-size="15" font-weight="900" fill="#00a344">✔</text>`;
 svg[3].innerHTML=`<circle cx="60" cy="45" r="36" fill="#e2f4ff" stroke="#c4dcef" stroke-width="6"/><circle id="arc" cx="60" cy="45" r="36" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round" pathLength="100" transform="rotate(-90 60 45)"/><text id="num" x="60" y="57" text-anchor="middle" font-size="34" font-weight="900" fill="#14213d"></text>`;
 svg[4].innerHTML=`<circle id="halo" cx="60" cy="37" r="31" fill="#fff4cc" stroke="#f0a500" stroke-width="4"/><path id="bolt" d="M67 12L44 42h14l-5 22 25-32H64z" fill="#f0a500"/><text id="s0" x="47" y="87" text-anchor="middle" font-size="20">★</text><text id="s1" x="73" y="87" text-anchor="middle" font-size="20">★</text>`;
 const $=id=>intro.querySelector('#'+id),set=(id,o)=>{const e=$(id);for(const k in o)e.setAttribute(k,o[k])};
 const clamp=v=>v<0?0:v>1?1:v,ease=k=>(k=clamp(k),k*k*(3-2*k)),mix=(a,b,k)=>a+(b-a)*k,at=(id,x,y,k=1)=>$(id).setAttribute('transform',`translate(${x} ${y}) scale(${k})`);
 function answer(t){                       // finger taps the right answer
  t%=3.4;const go=ease((t-.4)/.8),done=t>1.35&&t<2.9;
  at('f1',mix(104,88,go),mix(84,50,go),t>1.2&&t<1.42?.82:1);$('f1').style.opacity=t<2.2?1:1-clamp((t-2.2)*3);
  set('a1',{fill:done?'#00b34a':'#e2f4ff',stroke:done?'#00853a':BLUE});$('tick').style.opacity=done?1:0;
 }
 function sling(t){                        // drag back, aim, let go
  t%=3.2;const REST=56,FULL=96,GO=1.9;
  let x=REST,bend=74;
  if(t>=.5&&t<GO){x=mix(REST,FULL,ease((t-.5)/.9));bend=Math.max(74,x+12)}
  else if(t>=GO){const a=t-GO;x=FULL-a*330;bend=74+34*Math.exp(-a*7)*Math.cos(a*30)*(a<.9?1:0);if(x>74-12)bend=x+12}
  else x=REST;
  set('cord',{d:`M74 6L${bend} 45L74 84`});at('p2',t>2.7?REST:x,45);$('p2').style.opacity=t>2.7?clamp((t-2.7)*3):x<-14?0:1;
  const pulling=t>=.9&&t<GO;set('aim',{d:pulling?`M${x-18} 45H${x-18-(x-REST)*1.1}`:''});
  const come=ease(t/.45),away=clamp((t-GO)*4);
  at('f2',(t<GO?mix(96,x,come):x<FULL?FULL+away*8:x),mix(72,48,come)+away*14,t>.45&&t<GO?.85:1);$('f2').style.opacity=t<GO?1:1-away;
 }
 function score(t){                        // through the gate
  t%=2.6;const k=clamp((t-.6)/.55),x=mix(100,27,1-Math.pow(1-k,2));
  at('p3',x,45);$('p3').style.opacity=t<.3?t/.3:t>2.3?1-clamp((t-2.3)*4):1;
  const f=clamp((t-.82)/.45);set('flash',{r:8+f*30});$('flash').style.opacity=f>0&&f<1?1-f:0;
  const g=clamp((t-1.2)*4);$('goal').setAttribute('x',44);$('goal').style.opacity=t<2.3?g:0;
 }
 function timer(t){                        // 5 ... 0, the card freezes, thaws, and it starts again
  t%=7;const left=Math.max(0,5-t),frozen=t>=5&&t<6.6;
  set('arc',{'stroke-dasharray':`${left*20} 100`});$('arc').style.opacity=left?1:0;
  const n=Math.ceil(left)+'s';if($('num').textContent!==n)$('num').textContent=n;
  $('num').setAttribute('fill',left<=2&&!frozen?RED:'#14213d');
  steps[3].classList.toggle('isfrozen',frozen);
  svg[3].style.translate=t>=5&&t<5.4?Math.sin(t*70)*4*(5.4-t)/.4+'px 0':'0 0';
 }
 function power(t){                        // two right answers light the bolt
  t%=3.6;const a=t>.7,b=t>1.5,ready=b&&t<3.2;
  set('s0',{fill:a&&t<3.2?'#f0a500':'#cbd5e1'});set('s1',{fill:ready?'#f0a500':'#cbd5e1'});
  const k=ready?1+Math.abs(Math.sin((t-1.5)*6))*.12:1;
  for(const id of['halo','bolt'])$(id).setAttribute('transform',`translate(60 37) scale(${k}) translate(-60 -37)`);
  $('bolt').setAttribute('fill',ready?'#f0a500':'#e3c98a');
 }
 let time=0,prev=0;
 function frame(now){
  if(intro.hidden)return;
  const dt=Math.min(.05,(now-prev)/1000||0);prev=now;
  if(byId('splash').hidden&&!entering)time+=dt;           // the demo begins once the cards are on screen
  [answer,sling,score,timer,power].forEach((f,i)=>f(time+(i===3?0:i*.15)));
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
})();

/* ---------- snow that slowly piles up on the start buttons ---------- */
function snowPile(btn,falling,gone){
  const cvs=document.createElement('canvas');cvs.className='pile';cvs.setAttribute('aria-hidden','true');btn.append(cvs);
  const c=cvs.getContext('2d'),STEP=4,FILL=22,RATE=26;          // about 22 seconds to a full cap
  let W0=0,H0=0,heights=[],caps=[],flakes=[],prev=0,owed=0;
  function layout(){
    const w=btn.offsetWidth,em=parseFloat(getComputedStyle(btn).fontSize);
    const H=Math.round(em*2.2),width=Math.round(w*.98);
    if(width===W0&&H===H0)return;
    const old=heights;W0=width;H0=H;
    const d=Math.min(2,devicePixelRatio||1);cvs.width=W0*d;cvs.height=H0*d;c.setTransform(d,0,0,d,0,0);
    Object.assign(cvs.style,{width:W0+'px',height:H0+'px',left:(w-W0)/2-btn.clientLeft+'px',top:-H0+em*.3-btn.clientTop+'px'});
    const n=Math.ceil(W0/STEP)+1;
    heights=Array.from({length:n},(_,i)=>old[Math.floor(i*old.length/n)]||0);
    caps=Array.from({length:n},(_,i)=>{const edge=Math.min(1,Math.min(i,n-1-i)/(n*.16));      // a rounded drift, thinner at the ends
      return em*.78*Math.sqrt(Math.max(0,edge))*(.82+.18*Math.sin(i*.23+1)*Math.sin(i*.071+2))});
  }
  function frame(now){
    if(gone())return;
    requestAnimationFrame(frame);
    const dt=Math.min(.05,(now-prev)/1000||0);prev=now;
    if(!falling())return;
    layout();if(!W0)return;
    const base=H0-parseFloat(getComputedStyle(btn).fontSize)*.12,n=heights.length,SPREAD=5;
    const gain=caps.reduce((a,b)=>a+b,0)/(RATE*FILL*SPREAD*.9);
    for(owed+=dt*RATE;owed>=1;owed--)flakes.push({x:Math.random()*W0,y:-4,r:1.5+Math.random()*2.5,v:H0*(.55+Math.random()*.45),a:Math.random()*7});
    flakes=flakes.filter(f=>{
      f.y+=f.v*dt;f.x+=Math.sin(now/300+f.a)*12*dt;
      const i=Math.max(0,Math.min(n-1,Math.round(f.x/STEP)));
      if(f.y<base-heights[i])return true;
      for(let k=-4;k<=4;k++){const j=i+k;if(j>=0&&j<n)heights[j]=Math.min(caps[j],heights[j]+gain*(1-Math.abs(k)/5))}
      return false;
    });
    for(let i=1;i<n-1;i++)heights[i]+=((heights[i-1]+heights[i+1])/2-heights[i])*Math.min(1,dt*3);   // soft, settling snow
    c.clearRect(0,0,W0,H0);
    const q=c.createLinearGradient(0,base-caps[n>>1],0,base+6);q.addColorStop(0,'#fff');q.addColorStop(.7,'#f4fbff');q.addColorStop(1,'#c4e3f8');
    c.fillStyle=q;
    for(let i=0;i<n;){                                   // draw each covered stretch
      if(heights[i]<.6){i++;continue}
      let j=i;while(j<n&&heights[j]>=.6)j++;
      c.beginPath();c.moveTo(i*STEP-3,base+1);
      for(let k=i;k<j;k++)c.lineTo(k*STEP,base-heights[k]);
      c.lineTo((j-1)*STEP+3,base+1);
      for(let k=j-1;k>=i;k--)c.lineTo(k*STEP,base+1+Math.min(1,heights[k]/6)*(2.5+2.5*Math.sin(k*.55)*Math.sin(k*.19+1)));   // lumpy overhang
      c.closePath();c.fill();
      i=j;
    }
  }
  requestAnimationFrame(frame);
}
snowPile(byId('splashStart'),()=>!byId('splashStart').disabled,()=>byId('splash').hidden);
snowPile(byId('start'),()=>byId('splash').hidden,()=>byId('intro').hidden);

/* ---------- snow-covered ground ---------- */
function paintSnowfield(c,w,h,d){
  c.setTransform(d,0,0,d,0,0);c.globalCompositeOperation='source-over';
  const blob=(x,y,r,col,a)=>{const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(.6,`rgba(${col},${a*.7})`);q.addColorStop(1,`rgba(${col},0)`);c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)};
  const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#f4f9fe');q.addColorStop(1,'#d8e7f5');c.fillStyle=q;c.fillRect(0,0,w,h);
  const mound=(x,y,r)=>{blob(x+r*.12,y+r*.3,r,'120,155,200',.3);blob(x,y,r*.92,'255,255,255',.97)};
  for(let i=0;i<150;i++)mound(Math.random()*w,Math.random()*h,18+Math.random()*Math.min(w,h)*.09);
  for(let i=0;i<34;i++)mound(i/33*w,h-Math.random()*h*.07,h*(.08+Math.random()*.09));   // deep pile along the ground
  for(let i=0;i<2600;i++){c.fillStyle=i%3?'#fff':'rgba(130,170,215,.5)';c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*1.6,1+Math.random()*1.6)}
}
(()=>{                                   // the same snow behind the game screen
 const cvs=document.createElement('canvas');cvs.id='ground';cvs.setAttribute('aria-hidden','true');document.body.prepend(cvs);
 function paint(){const d=Math.min(2-level*.5,devicePixelRatio||1);cvs.width=innerWidth*d;cvs.height=innerHeight*d;paintSnowfield(cvs.getContext('2d'),innerWidth,innerHeight,d)}
 addEventListener('resize',paint);paint();
})();
/* the walkthrough sits directly on the snow, with a light snowfall */
(()=>{
 const intro=byId('intro'),cvs=byId('introSnow'),c=cvs.getContext('2d'),ground=document.createElement('canvas');
 const air=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.5,v:.03+Math.random()*.06}));
 let w,h,d,prev=0,time=0;
 function layout(){
  w=innerWidth;h=innerHeight;d=Math.min(2-level*.5,devicePixelRatio||1);
  for(const k of[cvs,ground]){k.width=w*d;k.height=h*d}
  paintSnowfield(ground.getContext('2d'),w,h,d);
 }
 function frame(now){
  if(intro.hidden)return;
  const dt=Math.min(.05,(now-prev)/1000||0);prev=now;time+=dt;
  c.setTransform(1,0,0,1,0,0);c.drawImage(ground,0,0);c.setTransform(d,0,0,d,0,0);
  c.fillStyle='#fff';c.strokeStyle='#b4cfea';
  for(let i=0;i<air.length*Q.fx;i++){const f=air[i];f.y=(f.y+f.v*dt)%1;c.beginPath();c.arc(f.x*w+Math.sin(time+f.r*9)*8,f.y*h,f.r,0,7);c.fill();c.stroke()}
  requestAnimationFrame(frame);
 }
 addEventListener('resize',()=>{if(!intro.hidden)layout()});
 layout();requestAnimationFrame(frame);
})();

/* ---------- opening animation ---------- */
(()=>{
 const splash=byId('splash'),cvs=byId('splashSnow'),c=cvs.getContext('2d'),title=byId('splashTitle'),btn=byId('splashStart');
 const snowLayer=document.createElement('canvas'),sc=snowLayer.getContext('2d');   // the snow that gets swept
 const WAIT=.6,SHOT=.55,GAP_T=.15,END=WAIT+SHOT*2+GAP_T;
 let w,h,d,time=reducedMotion.matches?END:0,prev=0,shots,spray=[];
 const air=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.5,v:.03+Math.random()*.06}));
 byId('intro').inert=true;btn.disabled=true;
 function blob(x,y,r,col,a){const q=sc.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(.6,`rgba(${col},${a*.7})`);q.addColorStop(1,`rgba(${col},0)`);sc.fillStyle=q;sc.fillRect(x-r,y-r,r*2,r*2)}
 const paintSnow=()=>paintSnowfield(sc,w,h,d);
 function layout(){
  w=innerWidth;h=innerHeight;d=Math.min(2-level*.5,devicePixelRatio||1);
  for(const k of[cvs,snowLayer]){k.width=w*d;k.height=h*d}
  const lane=(el,side)=>{const r=Math.max(el.offsetHeight*(side?.98:.7),46);return{y:el.offsetTop,r,from:side?w+r*2:-r*2,to:side?-r*2:w+r*2,done:0}};
  shots=[lane(title,0),lane(btn,1)];spray=[];paintSnow();
 }
 const at=(s,k)=>[s.from+(s.to-s.from)*k,s.y+Math.sin(k*Math.PI*2)*s.r*.07];
 function sweep(s,upto,live){                 // clear the snow from the last position to this one
  const steps=Math.ceil(Math.abs(s.to-s.from)*(upto-s.done)/(s.r*.18));
  for(let i=1;i<=steps;i++){
    const [x,y]=at(s,s.done+(upto-s.done)*i/steps);
    sc.globalCompositeOperation='destination-out';
    sc.fillStyle='#000';sc.beginPath();sc.arc(x,y,s.r*(.96+Math.random()*.12),0,7);sc.fill();
    sc.globalCompositeOperation='source-over';
    for(const side of[-1,1]){                 // ridges of pushed snow along the path
      const yy=y+side*s.r*(1.06+Math.random()*.22),r=s.r*(.08+Math.random()*.14);
      blob(x+2,yy+4,r,'110,150,200',.35);blob(x,yy,r,'255,255,255',.95);
    }
    if(live&&i%2)spray.push({x,y:y+(Math.random()-.5)*s.r*1.6,vx:(Math.random()-.3)*260*Math.sign(s.to-s.from),vy:-60-Math.random()*280,r:2+Math.random()*6,life:1});
  }
  s.done=upto;
 }
 function puckAt(x,y,r,col,dark,light,spin){
  c.save();c.translate(x,y);c.shadowColor='rgba(10,20,45,.5)';c.shadowBlur=r*.3;c.shadowOffsetY=r*.18;
  c.fillStyle=dark;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.shadowColor='transparent';
  const q=c.createRadialGradient(-r*.3,-r*.4,r*.05,0,-r*.08,r);q.addColorStop(0,light);q.addColorStop(.55,col);q.addColorStop(1,col);
  c.fillStyle=q;c.beginPath();c.arc(0,-r*.08,r*.9,0,7);c.fill();
  c.rotate(spin);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=r*.08;
  for(const k of[.62,.34]){c.beginPath();c.arc(0,0,r*k,.3,5.9);c.stroke()}
  c.restore();
 }
 function frame(now){
  if(splash.hidden)return;
  const dt=Math.min(.05,(now-prev)/1000||0);prev=now;time+=dt;
  shots.forEach((s,i)=>{
    const k=Math.max(0,Math.min(1,(time-WAIT-i*(SHOT+GAP_T))/SHOT)),e=1-Math.pow(1-k,1.8);
    if(e>s.done){if(!s.done&&time<END)beep(150,.3,.2,'sawtooth');sweep(s,e,time<END)}
  });
  if(btn.disabled&&time>=END-.25){btn.disabled=false}
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cvs.width,cvs.height);c.drawImage(snowLayer,0,0);c.setTransform(d,0,0,d,0,0);
  shots.forEach((s,i)=>{if(s.done>0&&s.done<1){const[x,y]=at(s,s.done);
    puckAt(x,y,s.r*.86,i?'#00a8ff':'#ff1745',i?'#00568f':'#8d0826',i?'#8fe3ff':'#ff8aa0',s.done*18*(i?-1:1))}});
  spray=spray.filter(p=>(p.life-=dt*1.5)>0);
  for(const p of spray){p.vy+=620*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=p.life;c.fillStyle='#fff';c.strokeStyle='#a9c8e8';c.lineWidth=1;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();c.stroke()}
  c.globalAlpha=.9;c.fillStyle='#fff';c.strokeStyle='#b4cfea';
  for(const f of air){f.y=(f.y+f.v*dt)%1;c.beginPath();c.arc(f.x*w+Math.sin(time+f.r*9)*8,f.y*h,f.r,0,7);c.fill();c.stroke()}
  c.globalAlpha=1;
  requestAnimationFrame(frame);
 }
 /* blizzard: a wall of snow sweeps in, whites out the screen, then blows away to show the walkthrough */
 function windSound(){
  if(!ac)return;
  const T=2.5,t=ac.currentTime,len=ac.sampleRate*T,buf=ac.createBuffer(1,len,ac.sampleRate),data=buf.getChannelData(0);
  for(let i=0;i<len;i++)data[i]=Math.random()*2-1;
  const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g2=ac.createGain();src.buffer=buf;f.type='bandpass';f.Q.value=1.6;
  f.frequency.setValueAtTime(250,t);f.frequency.exponentialRampToValueAtTime(1300,t+.8);f.frequency.exponentialRampToValueAtTime(500,t+1.35);
  f.frequency.exponentialRampToValueAtTime(1000,t+1.7);f.frequency.exponentialRampToValueAtTime(200,t+T);
  g2.gain.setValueAtTime(.001,t);g2.gain.exponentialRampToValueAtTime(.55,t+.8);g2.gain.setValueAtTime(.45,t+1.4);g2.gain.exponentialRampToValueAtTime(.001,t+T);
  src.connect(f).connect(g2).connect(ac.destination);src.start();
 }
 function puffSprite(core,shade){          // one soft, lumpy snow cloud, painted once
  const a=document.createElement('canvas');a.width=a.height=256;const x=a.getContext('2d');
  for(let i=0;i<38;i++){
    const an=Math.random()*7,k=Math.random()*70,px=128+Math.cos(an)*k,py=128+Math.sin(an)*k,r=26+Math.random()*32;
    const q=x.createRadialGradient(px,py-r*.25,0,px,py,r);q.addColorStop(0,`rgba(${core},.9)`);q.addColorStop(.6,`rgba(${shade},.5)`);q.addColorStop(1,`rgba(${shade},0)`);
    x.fillStyle=q;x.fillRect(px-r,py-r,r*2,r*2);
  }
  return a;
 }
 function blizzard(){
  if(reducedMotion.matches){splash.classList.add('leaving');setTimeout(()=>splash.hidden=true,400);return}
  const out=document.createElement('canvas'),dp=Math.min(d,level===0?1.5:1);out.width=w*dp;out.height=h*dp;
  out.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:10';
  const x=out.getContext('2d');document.body.append(out);
  const amount=[1,.6,.35][level],soft=w*.35;
  const puffs=[puffSprite('255,255,255','232,242,252'),puffSprite('255,255,255','190,213,238')];
  const cloud=()=>({y:Math.random()*1.15-.07,off:(Math.random()-.5)*soft*.9,r:h*(.14+Math.random()*.22),img:puffs[Math.random()<.6?0:1],spin:Math.random()*7,v:(Math.random()-.5)*2});
  const front=Array.from({length:Math.round(34*amount)},cloud),back=Array.from({length:Math.round(34*amount)},cloud),body=Array.from({length:Math.round(26*amount)},()=>({...cloud(),x:Math.random()}));
  const flake=()=>({x:Math.random(),y:Math.random(),z:Math.random(),a:Math.random()*7});
  const flakes=Array.from({length:Math.round(650*amount)},flake),big=Array.from({length:Math.round(26*amount)},flake);
  const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
  const COVER=.85,CLEAR=1.3,END=2.5;let t0,arrived=false;
  const puff=(c,px,t)=>{const py=c.y*h+Math.sin(t*3+c.spin)*h*.025,r=c.r;x.save();x.translate(px,py);x.rotate(c.spin+t*c.v);x.drawImage(c.img,-r,-r,r*2,r*2);x.restore()};
  windSound();
  (function run(now){
    if(t0===undefined)t0=now;const t=(now-t0)/1000;
    if(t>=COVER+.1&&!arrived){arrived=true;splash.hidden=true;byId('intro').classList.add('arrive')}
    x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,w,h);
    const lead=-soft+ease(t/COVER)*(w+soft*2.4),tail=-soft*1.6+ease((t-CLEAR)/(END-CLEAR-.15))*(w+soft*3.2);
    const wind=Math.min(1,t/.35)*(1-ease((t-2)/(END-2)));
    // the wall of snow
    const L0=Math.max(0,tail-soft*.5),L1=Math.min(w,lead+soft*.3);
    if(L1>L0){
      const span=lead-tail+soft,q=x.createLinearGradient(tail-soft*.5,0,lead+soft*.5,0),k=Math.max(.02,Math.min(.45,soft/Math.max(span,1)));
      q.addColorStop(0,'rgba(236,245,253,0)');q.addColorStop(k,'rgba(240,247,254,1)');q.addColorStop(1-k,'rgba(240,247,254,1)');q.addColorStop(1,'rgba(236,245,253,0)');
      x.fillStyle=q;x.fillRect(L0,0,L1-L0,h);
    }
    for(const c of back)puff(c,tail+c.off,t);
    for(const c of body){const px=((c.x+t*.55)%1.3-.15)*w;if(px<lead-soft*.4&&px>tail+soft*.4){x.globalAlpha=.55;puff(c,px,t);x.globalAlpha=1}}
    for(const c of front)puff(c,lead+c.off,t);
    // driving snow
    x.lineCap='round';
    for(const f of flakes){
      const px=((f.x+t*(.7+f.z*1.6))%1.15-.07)*w,py=((f.y+t*(.12+f.z*.2)+Math.sin(t*5+f.a)*.012)%1)*h,len=14+f.z*70;
      x.globalAlpha=wind*(.45+f.z*.55);x.strokeStyle=f.z>.55?'#fff':'#a9c6e6';x.lineWidth=1+f.z*3;
      x.beginPath();x.moveTo(px,py);x.lineTo(px-len,py-len*.16);x.stroke();
    }
    for(const f of big){                    // large flakes rushing past the camera
      const px=((f.x+t*(1.3+f.z))%1.4-.2)*w,py=((f.y+t*.25)%1)*h,r=h*(.012+f.z*.03);
      x.globalAlpha=wind*.6;x.drawImage(puffs[0],px-r*3,py-r*1.6,r*6,r*3.2);
    }
    // frost creeping in from the edges
    const frost=ease(t/COVER)*(1-ease((t-1.7)/.7));
    if(frost>0){
      x.globalAlpha=frost;const q=x.createRadialGradient(w/2,h/2,Math.min(w,h)*(.75-.45*frost),w/2,h/2,Math.hypot(w,h)/2);
      q.addColorStop(0,'rgba(200,232,255,0)');q.addColorStop(1,'rgba(190,226,255,.85)');x.fillStyle=q;x.fillRect(0,0,w,h);
    }
    x.globalAlpha=1;
    if(t<END)requestAnimationFrame(run);else out.remove();
  })(performance.now());
 }
 splash.addEventListener('pointerdown',()=>{if(time<END){time=END;spray=[]}});   // tap to skip
 btn.addEventListener('click',()=>{
  if(btn.disabled)return;
  btn.disabled=true;byId('intro').inert=false;dispatchEvent(new Event('resize'));
  blizzard();
 });
 addEventListener('resize',()=>{if(!splash.hidden)layout()});
 layout();requestAnimationFrame(frame);
})();

/* Measure natural content, then scale only the welcome card if necessary. */
(()=>{
 const intro=document.getElementById('intro'), card=intro.querySelector('.box');
 function fitWalkthrough(){
   if(intro.hidden)return;
   card.style.transform='none';
   const availableW=intro.clientWidth-24, availableH=intro.clientHeight-24;
   const bounds=card.getBoundingClientRect();
   const scale=Math.max(.05,Math.min(1,availableW/bounds.width,availableH/bounds.height));
   card.style.transform=`scale(${scale})`;
   // Grid centers the unscaled card; explicit centering also works when its natural height exceeds the viewport.
   card.style.position='absolute';card.style.left='50%';card.style.top='50%';
   card.style.transform=`translate(-50%,-50%) scale(${scale})`;
 }
 addEventListener('resize',fitWalkthrough);
 document.addEventListener('fullscreenchange',fitWalkthrough);
 if(window.visualViewport)window.visualViewport.addEventListener('resize',fitWalkthrough);
 if(document.fonts)document.fonts.ready.then(fitWalkthrough);
 fitWalkthrough();
})();
