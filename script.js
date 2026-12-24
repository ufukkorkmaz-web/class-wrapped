/* ===== EDIT YOUR CONTENT HERE (all sample data) ===== */
const DATA={
 className:"Grade 8", year:"2026",
 lessons:95, choices:[60,75,95], words:"200+",
 topics:[["Friendship","friends"],["Teen Life","teen"],["In the Kitchen","kitchen"],["On the Phone","phone"],["The Internet","web"]],
 word:"Deneme", wordCount:"20",
 type:"The Test Survivors", typeText:"Powered by pencils and hope, still asking<br>“Will this be in the exam?”"
};
/* ==================================================== */
const I=(id,x,y,s,d=0)=>`<svg class="item" data-k="${id}" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;animation-delay:-${d}s"><use href="#${id}"/></svg>`;
const colors=["#ccec74","#f4948c","#a0a0f4","#86b3f7","#ff6fb5"];
const S=[
`<div class="abs c in shadow" style="top:225px"><p style="font-size:50px;margin:0 0 20px">${DATA.className} English:</p><h1><span id="wrapword">WRAPPED</span></h1></div><div class="abs c in d2" style="top:560px"><span class="pill">${DATA.year}</span></div>
 ${I("notebook",90,90,170)}${I("pencil",1040,80,170,1)}${I("books",110,460,190,2)}${I("phones",1000,450,180,3)}${I("disc",175,270,90,4)}${I("note",935,270,80,2)}`,
`<div class="abs shadow" style="left:90px;top:95px;width:660px"><p class="in lime">Pop quiz! (Don't worry, it's not graded.)</p><h2 class="in d1" style="margin-top:18px;line-height:1.12">How many English lessons do you think we've had this year?</h2></div>
 <div id="quiz">${DATA.choices.map((n,i)=>`<button type="button" class="opt in d${i+2}" data-n="${n}"><b>${n}</b><span>lessons</span></button>`).join("")}</div>
 <p id="verdict" class="abs shadow" aria-live="polite"></p>
 ${I("bag",900,100,220)}${I("ruler",800,420,200,2)}${I("pencil",1100,390,130,1)}`,
`<div class="abs shadow" style="left:90px;top:105px;width:720px"><p class="in">But the number of words we learned?</p><p class="in d1 coral" style="margin-top:6px">Far, far beyond that.</p><div class="in d2 lime" style="font-size:250px;line-height:1.15">200+</div><h2 class="in d3">More than 200 new words.</h2><p class="in d5" style="margin-top:30px">Our brains have officially requested more storage.</p></div>
 ${I("books",900,180,250)}${I("notebook",1080,60,130,2)}${I("note",830,500,110,1)}`,
`<div class="abs shadow" style="left:90px;top:80px;width:700px"><h2 class="in lav" style="margin-bottom:22px">Your top topics</h2>${DATA.topics.map((t,i)=>`<div class="row in d${i+1}"><b>${i+1}</b><span class="tile" style="background:#ffffff1c"><svg><use href="#${t[1]}"/></svg></span>${t[0]}</div>`).join("")}</div>
 ${I("disc",900,210,290)}${I("pencil",1080,70,130,2)}`,
`<div class="abs c shadow" style="top:140px"><p class="in">Our most used word was…</p><h1 class="in d2 coral" style="font-size:190px;margin:45px 0">“${DATA.word}”</h1><p class="in d4">We heard it more than <b class="lime">${DATA.wordCount}</b> times. Some of us still flinch.</p></div>
 ${I("pencil",100,100,150)}${I("note",1060,110,130,2)}${I("notebook",1040,500,140,1)}${I("phones",110,490,150,3)}`,
`<div class="abs c shadow" style="top:170px"><p class="in">As a class, we are officially…</p><h1 class="in d1 lime" style="font-size:112px;margin:35px auto;width:850px">${DATA.type}</h1><p class="in d3" style="margin:0 auto;width:780px;line-height:1.4">${DATA.typeText}</p></div>
 ${I("books",80,270,200)}${I("bag",1010,260,200,2)}${I("ruler",170,70,120,1)}${I("disc",980,540,120,3)}`,
`<div class="card in"><p class="lav" style="font-weight:900">${DATA.className} · ${DATA.year}</p><h2>Our year,<br>wrapped.</h2><div class="cols"><div><h3>Top topics</h3>${DATA.topics.map((t,i)=>`${i+1}&nbsp; ${t[0]}`).join("<br>")}</div><div><h3>Most used word</h3><div class="coral" style="font-size:36px;line-height:1.3">“${DATA.word}”</div>heard ${DATA.wordCount}+ times</div><div><h3>Lessons</h3><div class="big lime">${DATA.lessons}</div></div><div><h3>New words</h3><div class="big coral">${DATA.words}</div></div></div><div class="learner-glass"><h3>Class type</h3><p class="mint" style="font-weight:900">${DATA.type}</p></div></div>
 ${I("notebook",150,120,170)}${I("books",160,440,180,2)}${I("pencil",970,130,170,1)}${I("phones",960,440,170,3)}`,
`<div class="abs c shadow" style="top:105px"><p class="in">${DATA.year} was a fun year… but</p><div id="year" class="in d1" aria-label="${+DATA.year+1}">${[...String(+DATA.year+1)].map(d=>`<span>${d}</span>`).join("")}</div><h2 class="in d2">will be <span class="lime">YOUR</span> year.</h2><p class="in d4" style="margin-top:30px;font-size:36px">Time for a standoff!</p></div>
 <div class="game-launch-wrap in d5"><a id="game-launch" class="game-launch" href="game/index.html"><span class="game-play" aria-hidden="true">&#9654;</span><span><strong>Let’s Play!</strong><small>FAST SLING · TEAM CHALLENGE</small></span><span class="game-arrow" aria-hidden="true">&#8594;</span></a></div>
 ${I("disc",105,110,150)}${I("bag",1030,100,170,2)}${I("phones",100,470,170,3)}${I("pencil",1030,470,170,1)}`
];
const $=q=>document.querySelector(q);
$("#slides").innerHTML=S.map(h=>`<section class="slide">${h}</section>`).join("");
$("#bars").innerHTML=S.map(()=>"<i><span></span></i>").join("");
const slides=document.querySelectorAll(".slide"),bars=document.querySelectorAll("#bars span");
let cur=0,t=0,paused=false,DUR=7000,busy=[],run=0,surge=0,shownAt=0;
const QUIZ_WAIT=12000,QUIZ_REVEAL=6000; /* slide 2: time to pick, then time to reveal */
const music=$("#recap-music"),musicToggle=$("#music-toggle");
let started=false, launchingGame=false;
// Hold full volume for 8 seconds on the final slide, then fade over 5 seconds.
const MUSIC_VOLUME=.65, FINAL_MUSIC_HOLD=8000, FINAL_MUSIC_FADE=5000;
let finalMusicElapsed=0, finalMusicLast=null, musicEnded=false;
music.volume=MUSIC_VOLUME;
function updateFinalMusic(now=performance.now()){
 if(!started||cur!==S.length-1||paused||musicEnded||launchingGame)return;
 if(finalMusicLast!==null)finalMusicElapsed+=Math.max(0,now-finalMusicLast);
 finalMusicLast=now;
 const progress=Math.max(0,Math.min(1,(finalMusicElapsed-FINAL_MUSIC_HOLD)/FINAL_MUSIC_FADE));
 music.volume=MUSIC_VOLUME*(1-progress);
 if(progress>=1){musicEnded=true;music.pause();updateMusicButton();}
}
function resetFinalMusic(){
 const wasEnded=musicEnded;
 finalMusicElapsed=0;finalMusicLast=cur===S.length-1&&!paused?performance.now():null;
 musicEnded=false;music.volume=MUSIC_VOLUME;
 updateMusicButton();
 if(wasEnded&&started&&!paused)playMusic();
}
function updateMusicButton(){
 musicToggle.disabled=musicEnded;
 if(musicEnded){musicToggle.textContent="♫ Music ended";musicToggle.setAttribute("aria-label","Music ended");return;}
 musicToggle.textContent=music.muted?"♫ Music off":"♫ Music on";
 musicToggle.setAttribute("aria-label",music.muted?"Unmute music":"Mute music");
 musicToggle.setAttribute("aria-pressed",String(music.muted));
}
function playMusic(){
 if(musicEnded)return;
 music.play().catch(()=>{
  if(!paused){music.muted=true;updateMusicButton();}
 });
}
function startRecap(){
 if(started)return;
 started=true;paused=false;
 $("#start-screen").hidden=true;musicToggle.hidden=false;
 loadSheets();show(0);playMusic();
}
function toggleMusic(){
 if(musicEnded)return;
 music.muted=!music.muted;updateMusicButton();
 if(!paused&&!music.muted&&music.paused)playMusic();
}
function togglePause(){
 if(!paused)updateFinalMusic();
 paused=!paused;
 $("#stage").classList.toggle("paused",paused);
 finalMusicLast=!paused&&cur===S.length-1?performance.now():null;
 if(paused)music.pause();else playMusic();
}
musicToggle.addEventListener("click",e=>{e.stopPropagation();toggleMusic();if(e.detail>0)musicToggle.blur();});
/* ===== TRANSITIONS: one special trick for each slide you arrive on ===== */
const fx=$("#fx").getContext("2d"),EASE="cubic-bezier(.7,0,.2,1)";
function anim(el,frames,o){const a=el.animate(frames,{duration:1300,easing:EASE,fill:"both",...o});busy.push(a);return a}
/* wobbly blob as a clip-path */
const blob=(r,ph)=>"polygon("+Array.from({length:48},(_,i)=>{const a=i/48*6.283,k=r*(1+.16*Math.sin(3*a+ph)+.09*Math.sin(5*a-ph*2));return `${640+Math.cos(a)*k}px ${360+Math.sin(a)*k}px`}).join(",")+")";
/* giant pencil scribbles over the screen, then rubs itself out */
function scribble(id){
 const pts=[];for(let i=0;i<=12;i++)pts.push([i%2?1400:-120,-60+i*72+(i%3)*18]);
 const start=performance.now();
 (function step(now){
  fx.clearRect(0,0,1280,720);if(id!==run)return;
  const q=Math.max(0,Math.min((now-start)/1700,1)),head=Math.min(q*2,1)*12,tail=Math.max(q*2-1,0)*12;
  const at=v=>{const i=Math.min(Math.floor(v),11),m=v-i;return[pts[i][0]+(pts[i+1][0]-pts[i][0])*m,pts[i][1]+(pts[i+1][1]-pts[i][1])*m]};
  if(q<1){
   fx.lineCap=fx.lineJoin="round";
   for(const[w,col,dy]of[[150,"#a0a0f4",0],[60,"#f4948c",16],[16,"#ccec74",-20]]){
    fx.beginPath();const a=at(tail);fx.moveTo(a[0],a[1]+dy);
    for(let i=Math.floor(tail)+1;i<head;i++)fx.lineTo(pts[i][0],pts[i][1]+dy);
    const b=at(head);fx.lineTo(b[0],b[1]+dy);fx.lineWidth=w;fx.strokeStyle=col;fx.stroke();
   }
   requestAnimationFrame(step);
  }
 })(start);
}
/* cut a slide into falling / rising strips */
function strips(src,entering){
 const made=[];
 for(let i=0;i<10;i++){
  const c=src.cloneNode(true);c.classList.add("on","clone");c.querySelectorAll(".in").forEach(e=>e.classList.remove("in"));
  c.style.cssText=`font-family:${getComputedStyle(src).fontFamily};font-style:${getComputedStyle(src).fontStyle};clip-path:inset(0 ${1280-(i+1)*128}px 0 ${i*128}px)`;
  c.dataset.from=[...$("#slides").children].indexOf(src)+1;
  $("#slides").append(c);made.push(c);
  const away=`translateY(${i%2?-760:760}px)`;
  anim(c,[{transform:entering?away:"none"},{transform:entering?"none":away}],{duration:900,delay:i*45+(entering?350:0)});
 }
 return made;
}
function transition(n,a,b){
 const id=run,O={opacity:1},keep=[{visibility:"visible"},{visibility:"visible"}];
 a.style.zIndex=2;b.style.zIndex=3;surge=1;
 if(n===1){ /* warp: fly straight through the old slide */
  anim(a,[{transform:"none",...O},{transform:"scale(2.6) rotate(8deg)",opacity:0}],{duration:800,easing:"cubic-bezier(.5,0,.75,0)"});
  anim(b,[{transform:"scale(.35) rotate(-10deg)",opacity:0},{transform:"none",...O}],{duration:900,delay:250,easing:"cubic-bezier(.2,.8,.2,1)"});
 }else if(n===2){ /* notebook page turn */
  anim(a,[{transformOrigin:"left center",transform:"rotateY(0deg)",...O},{transformOrigin:"left center",transform:"rotateY(-110deg)",opacity:0}],{duration:1200});
  anim(b,[{transformOrigin:"right center",transform:"rotateY(95deg)",opacity:0},{transformOrigin:"right center",transform:"rotateY(0deg)",...O}],{duration:1200,delay:350});
 }else if(n===3){ /* pencil scribble */
  scribble(id);
  anim(a,[{...O},{opacity:1,offset:.99},{opacity:0}],{duration:780,easing:"linear"});
  anim(b,[{opacity:0},{opacity:0,offset:.99},{...O}],{duration:780,easing:"linear"});
 }else if(n===4){ /* vinyl vortex */
  anim(a,[{transform:"none",...O},{transform:"rotate(540deg) scale(0)",opacity:0}],{duration:900});
  anim(b,[{transform:"rotate(-540deg) scale(0)",opacity:0},{transform:"none",...O}],{duration:1100,delay:650,easing:"cubic-bezier(.2,1.25,.3,1)"});
 }else if(n===5){ /* slice into strips */
  strips(a,false);strips(b,true);
  anim(a,[{opacity:0},{opacity:0}],{duration:1});
  anim(b,[{opacity:0},{opacity:0,offset:.99},{...O}],{duration:1660,easing:"linear"});
 }else{ /* liquid portal */
  anim(a,[{transform:"none",...O},{transform:"scale(.6) translateY(120px)",opacity:0}],{duration:900});
  anim(b,[0,.25,.5,.75,1].map((q,i)=>({clipPath:blob(q*1100,i*1.6),transform:`rotate(${(1-q)*-20}deg)`})),{duration:1500});
 }
}
function cleanup(){
 busy.forEach(x=>x.cancel());busy=[];fx.clearRect(0,0,1280,720);
 document.querySelectorAll(".clone").forEach(e=>e.remove());
}
/* ===== THE TRAVELLER: one object spins in 3D as it flies, and comes out of the spin as the next ===== */
const HERO=["pencil","bag","books","disc","notebook","books","phones","disc"]; /* one per slide, in order */
/* 30 rendered angles of each object: [size compared with the still picture, sprite sheet] */
const TURN={"pencil": [1.0144, "assets/pencil-spin.webp"], "bag": [0.9905, "assets/bag-spin.webp"], "disc": [1.0146, "assets/disc-spin.webp"], "notebook": [0.9905, "assets/notebook-spin.webp"], "books": [1.1104, "assets/books-spin.webp"], "phones": [1.0265, "assets/phones-spin.webp"]};
const sheets={};
function loadSheets(){
 for(const k in TURN){if(!sheets[k]){sheets[k]=new Image();sheets[k].src=TURN[k][1];}}
}
$("#stage").insertAdjacentHTML("beforeend",`<canvas id="spin" width="600" height="600"></canvas>`);
const spinner=$("#spin"),sx=spinner.getContext("2d");
let spinRun=0;
function endSpin(){
 spinRun++;spinner.style.display="none";
 document.querySelectorAll(".slide .item").forEach(e=>e.style.visibility="");
}
function travel(prev,next){
 const a=slides[prev].querySelector(`.item[data-k="${HERO[prev]}"]`),b=slides[next].querySelector(`.item[data-k="${HERO[next]}"]`);
 if(!a||!b||!sheets[HERO[prev]]?.naturalWidth||!sheets[HERO[next]]?.naturalWidth)return;
 const box=e=>({x:parseFloat(e.style.left)+parseFloat(e.style.width)/2,y:parseFloat(e.style.top)+parseFloat(e.style.width)/2,s:parseFloat(e.style.width)});
 const A=box(a),B=box(b),id=spinRun,start=performance.now(),TIME=1700;
 a.style.visibility=b.style.visibility="hidden";spinner.style.display="block";
 /* the arc always bows toward the middle of the screen */
 const cx=(A.x+B.x)/2,cy=(A.y+B.y)/2+(A.y+B.y<720?260:-260);
 const smooth=v=>{v=Math.max(0,Math.min(v,1));return v*v*(3-2*v)};
 const angle=q=>1080*smooth(q); /* three full turns */
 function draw(kind,deg,size,alpha){
  const i=((Math.round(deg/12)%30)+30)%30,d=size*TURN[kind][0];
  sx.globalAlpha=alpha;sx.drawImage(sheets[kind],(i%6)*320,Math.floor(i/6)*320,320,320,300-d/2,300-d/2,d,d);
 }
 (function step(now){
  if(id!==spinRun)return;
  const q=Math.max(0,Math.min((now-start)/TIME,1)),e=smooth(q),m=Math.sin(Math.PI*q);
  const x=(1-e)*(1-e)*A.x+2*(1-e)*e*cx+e*e*B.x,y=(1-e)*(1-e)*A.y+2*(1-e)*e*cy+e*e*B.y;
  const size=(A.s+(B.s-A.s)*e)*(1+m*.25),mix=smooth((q-.44)/.12),deg=angle(q),blur=deg-angle(q-.035);
  spinner.style.transform=`translate(${x-300}px,${y-300}px)`;
  sx.clearRect(0,0,600,600);
  for(const g of[2,1,0]){ /* two faint trailing copies give motion blur */
   const fade=g?.22*m*m:1;
   if(mix<1)draw(HERO[prev],deg-g*blur/2,size,fade*(1-mix));
   if(mix>0)draw(HERO[next],deg-g*blur/2,size,fade*mix);
  }
  if(q<1){requestAnimationFrame(step);return;}
  spinner.style.display="none";a.style.visibility="";
  b.style.animationDelay="0s";b.style.visibility=""; /* lands, then starts its own move */
 })(start);
}
/* the other objects spin in from the nearest edge */
function arrive(slide,skip){
 slide.querySelectorAll(".item").forEach((el,i)=>{
  if(el.dataset.k===skip)return;
  const s=parseFloat(el.style.width),dx=parseFloat(el.style.left)+s/2-640,dy=parseFloat(el.style.top)+s/2-360,k=420/Math.hypot(dx,dy);
  anim(el,[{transform:`translate(${dx*k}px,${dy*k}px) rotate(${i%2?220:-220}deg) scale(.2)`,opacity:0},{transform:"none",opacity:1}],{duration:1100,delay:350+i*110,easing:"cubic-bezier(.2,1.4,.35,1)",fill:"backwards"});
 });
}
/* objects drift with the mouse, nearer (bigger) ones further */
addEventListener("pointermove",e=>{
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;
 document.querySelectorAll(".slide .item").forEach(el=>{const k=parseFloat(el.style.width)/6;el.style.marginLeft=dx*k+"px";el.style.marginTop=dy*k+"px"});
});
function show(n){
 const next=(n+S.length)%S.length,prev=cur;cleanup();endSpin();run++;cur=next;t=0;shownAt=performance.now();
 resetFinalMusic();
 if(next===QUIZ)resetQuiz();
 const a=slides[prev],b=slides[cur],id=run;
 slides.forEach(s=>{s.classList.remove("on");s.style.zIndex=""});b.classList.add("on");
 a.querySelectorAll(".in").forEach(e=>e.style.animation="none");b.querySelectorAll(".in").forEach(e=>e.style.animation="");
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 if(prev===cur){arrive(b);return;}
 a.classList.add("on");travel(prev,cur);arrive(b,HERO[cur]);transition(cur,a,b);
 Promise.all(busy.map(x=>x.finished)).then(()=>{if(id!==run)return;a.classList.remove("on");cleanup()}).catch(()=>{});
}
const gameLaunch=$("#game-launch");
gameLaunch.addEventListener("click",e=>{
 e.stopPropagation();
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(launchingGame)return;
 launchingGame=true;
 const destination=gameLaunch.href, volume=music.volume, start=performance.now();
 const fadeMs=matchMedia("(prefers-reduced-motion:reduce)").matches?0:550;
 const go=()=>{music.pause();location.assign(destination);};
 $("#stage").classList.add("game-leaving");
 if(!fadeMs){go();return;}
 function fade(now){
  const progress=Math.min(1,(now-start)/fadeMs);
  music.volume=volume*(1-progress);
  if(progress<1)requestAnimationFrame(fade);else go();
 }
 requestAnimationFrame(fade);
});
gameLaunch.addEventListener("keydown",e=>{
 if(e.code==="Space"){e.preventDefault();e.stopPropagation();if(!e.repeat)gameLaunch.click();}
});
addEventListener("pageshow",e=>{
 if(e.persisted&&launchingGame){launchingGame=false;$("#stage").classList.remove("game-leaving");musicEnded=true;music.pause();updateMusicButton();}
});
$("#stage").onclick=e=>{if(launchingGame)return;if(!started){startRecap();return;}const r=$("#stage").getBoundingClientRect();show(e.clientX-r.left<r.width/3?cur-1:cur+1)};
addEventListener("keydown",e=>{
 if(launchingGame)return;
 if(e.key.toLowerCase()==="f"){document.documentElement.requestFullscreen?.();return;}
 if(!started){if(e.code==="Space"||e.key==="Enter"||e.key==="ArrowRight"){e.preventDefault();startRecap();}return;}
 if(e.key==="ArrowRight")show(cur+1);
 if(e.key==="ArrowLeft")show(cur-1);
 if(e.code==="Space"&&e.target!==musicToggle){e.preventDefault();if(!e.repeat)togglePause();}
 if(e.key.toLowerCase()==="m"&&!e.repeat)toggleMusic();
});
function fit(){const k=Math.min(innerWidth/1280,innerHeight/720);$("#stage").style.transform=`translate(-50%,-50%) scale(${k})`}
addEventListener("resize",fit);fit();

/* rippling contour "globe" */
const c=$("#bg").getContext("2d");
const pal=["#3d3180","#6c7bd3","#86b3f7","#3fae6a","#ccec74","#f4948c","#ff6fb5","#a0a0f4"];
const place=[[640,360,560],[1010,330,470],[1060,360,430],[640,360,600],[640,350,560],[640,360,520],[640,360,600],[640,360,560]];
let px=640,py=360,pr=560;
function rings(cx,cy,R,time){
 for(let k=18;k>0;k--){
  const base=R*k/18;c.beginPath();
  for(let a=0;a<=6.30;a+=.05){
   const r=base*(1+.09*Math.sin(3*a+time+k*.35)+.06*Math.sin(5*a-time*1.3+k*.2));
   const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;a?c.lineTo(x,y):c.moveTo(x,y);
  }
  c.closePath();c.strokeStyle=pal[(k+cur*2)%pal.length];c.lineWidth=22;c.globalAlpha=.16;c.stroke();c.lineWidth=11;c.globalAlpha=.92;c.stroke();
 }
 c.globalAlpha=1;
}
const g=$("#grain").getContext("2d"),img=g.createImageData(640,360);
for(let i=0;i<img.data.length;i+=4){img.data[i]=img.data[i+1]=img.data[i+2]=Math.random()*255;img.data[i+3]=255}
g.putImageData(img,0,0);
/* ===== "WRAPPED" changes font non-stop ===== */
const FONT_EVERY=500; /* half a second */
const FACES=[["F1",900,"normal"],["F2",400,"normal"],["F3",800,"normal"],["F4",400,"normal"],["F5",900,"italic"],["F6",700,"normal"],["F5",500,"italic"]];
const word=$("#wrapword");
let face=0;
Promise.all(FACES.map(([f,w,st])=>document.fonts.load(`${st} ${w} 100px ${f}`,"WRAPPED"))).then(()=>{
 /* give every font the same width, so the title does not jump around */
 const m=document.createElement("canvas").getContext("2d");
 FACES.forEach(F=>{m.font=`${F[2]} ${F[1]} 100px ${F[0]}`;F[3]=Math.min(180,100*700/m.measureText("WRAPPED").width)});
 setFace(0);
});
function setFace(i){
 face=i;const[f,w,st,size]=FACES[i];
 word.style.cssText=`font-family:${f},sans-serif;font-weight:${w};font-style:${st};font-size:${size}px;letter-spacing:0`;
}
const FAMILIES=[0,1,2,3,4,5,6];
/* each list deals out every font once before any repeats */
function dealer(){let deck=[],prev=-1;return()=>{
 if(!deck.length){deck=FAMILIES.slice().sort(()=>Math.random()-.5);if(deck[deck.length-1]===prev)deck.unshift(deck.pop());}
 return prev=deck.pop();
}}
const nextWordFace=dealer();
const WORD_COLORS=["#ccec74","#f4948c","#ff6fb5","#a0a0f4","#86b3f7","#3fae6a"];
let wordColor=0;
function changeWord(){
 if(!FACES[0][3])return;
 setFace(nextWordFace());
 /* a new palette colour with every font, never the same twice in a row */
 wordColor=(wordColor+1+Math.floor(Math.random()*(WORD_COLORS.length-1)))%WORD_COLORS.length;
 word.style.color=WORD_COLORS[wordColor];
 word.animate([{scale:1.09},{scale:1}],{duration:260,easing:"ease-out"});
}
/* ===== QUIZ (slide 2): click a box or press 1, 2, 3 ===== */
const QUIZ=1,opts=[...document.querySelectorAll(".opt")],verdict=$("#verdict");
const JOKES={60:"60? Did someone sleep through 35 lessons? 😴",75:"So close! 20 lessons went missing. 🕵️"};
let answered=false,revealTimer=0,quizEnd=0,autoStep=0;
function resetQuiz(){
 clearTimeout(revealTimer);answered=false;verdict.textContent="";autoStep=0;quizEnd=QUIZ_WAIT+QUIZ_REVEAL;
 opts.forEach(o=>o.classList.remove("right","wrong","picked","slow"));
}
function answer(o){
 if(answered||cur!==QUIZ)return;
 answered=true;
 const n=+o.dataset.n,right=opts.find(x=>+x.dataset.n===DATA.lessons);
 const reveal=()=>{right.classList.add("right");opts.forEach(x=>{if(x!==right)x.classList.add("wrong")});right.animate([{scale:1},{scale:1.13},{scale:1}],{duration:600})};
 o.classList.add("picked");
 quizEnd=Math.max(QUIZ_WAIT,t+4500); /* a late answer still gets time to be seen */
 if(o===right){verdict.textContent=`${n}! Correct. Someone has been counting… 👀`;reveal();return;}
 o.classList.add("wrong");verdict.textContent=JOKES[n]||"Nice try!";
 o.animate([{translate:"0"},{translate:"-14px"},{translate:"12px"},{translate:"-8px"},{translate:"0"}],{duration:450});
 revealTimer=setTimeout(()=>{reveal();verdict.textContent+=` It was ${DATA.lessons}!`},1300);
}
/* nobody picked: wrong boxes fade to red one by one, then the right one lights up */
function autoReveal(time){
 const right=opts.find(x=>+x.dataset.n===DATA.lessons),order=[...opts.filter(x=>x!==right),right];
 while(autoStep<order.length&&time>=QUIZ_WAIT+autoStep*1300){
  const o=order[autoStep++];answered=true;o.classList.add("slow",o===right?"right":"wrong");
  if(o===right){o.animate([{scale:1},{scale:1.13},{scale:1}],{duration:1600,easing:"ease-in-out"});verdict.textContent=`Time’s up! It was ${DATA.lessons}.`}
  else if(autoStep===1)verdict.textContent="Time’s up…";
 }
}
opts.forEach(o=>o.addEventListener("click",e=>{e.stopPropagation();answer(o);o.blur()}));
addEventListener("keydown",e=>{if(started&&cur===QUIZ&&opts[+e.key-1])answer(opts[+e.key-1])});

/* ===== each digit of next year gets its own random font, at its own pace ===== */
const digitEls=[...document.querySelectorAll("#year span")];
let digitFaces=[0,1,4,3];
const digitDealers=digitEls.map(dealer);
function setDigits(){
 const m=document.createElement("canvas").getContext("2d");
 digitEls.forEach((el,i)=>{
  const[f,w,st]=FACES[digitFaces[i]];m.font=`${st} ${w} 100px ${f}`;
  const b=m.measureText(el.textContent);
  /* same height and box width for every font, so nothing jumps */
  const size=Math.min(100*170/b.actualBoundingBoxAscent,100*180/b.width);
  el.style.cssText=`font-family:${f},sans-serif;font-weight:${w};font-style:${st};font-size:${size}px;letter-spacing:0`;
 });
}
const DIGIT_EVERY=[500,300,700,900]; /* ms for 2, 0, 2, 7 */
function changeDigit(i){
 digitFaces[i]=digitDealers[i]();
 setDigits();
 digitEls[i].animate([{scale:1.12},{scale:1}],{duration:260,easing:"ease-out"});
}
setInterval(()=>{if(started&&cur===0&&!paused)changeWord();},FONT_EVERY);
DIGIT_EVERY.forEach((ms,i)=>setInterval(()=>{if(started&&cur===S.length-1&&!paused)changeDigit(i);},ms));
document.fonts.ready.then(()=>Promise.all(FACES.map(([f,w,st])=>document.fonts.load(`${st} ${w} 100px ${f}`,"0123456789")))).then(setDigits);
let last=performance.now(),spin=0,lastPaint=-Infinity;
function loop(now){
 const dt=Math.min(now-last,50);last=now;
 const p=place[cur];px+=(p[0]-px)*.05;py+=(p[1]-py)*.05;pr+=(p[2]-pr)*.05;
 surge*=Math.pow(.997,dt);spin+=dt*(1+surge*4);
 if(now-lastPaint>=30){lastPaint=now;
 c.fillStyle="#0b0b0d";c.fillRect(0,0,1280,720);rings(px,py,pr*(1+surge*.15),spin/1400);
 const shade=c.createRadialGradient(640,360,80,640,360,620);
 shade.addColorStop(0,"#0b0b0dbb");shade.addColorStop(1,"#0b0b0d00");c.fillStyle=shade;c.fillRect(0,0,1280,720);
 }
 const dur=cur===QUIZ?quizEnd:DUR;
 if(started&&!paused&&cur<S.length-1){t+=dt;if(cur===QUIZ&&(autoStep||!answered))autoReveal(t);if(t>dur)show(cur+1)}
 updateFinalMusic(now);
 bars.forEach((b,i)=>b.style.width=(i<cur?100:i>cur?0:cur===S.length-1?100:t/dur*100)+"%");
 const n=slides[cur].querySelector("[data-count]");if(n)n.textContent=Math.round(n.dataset.count*Math.min((now-shownAt)/1800,1));
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
