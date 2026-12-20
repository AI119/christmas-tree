(()=>{
const $=s=>document.querySelector(s),cfg=window.WINTER,space=document.body.classList.contains('space'),cover=$('.cover'),fast=matchMedia('(prefers-reduced-motion: reduce)').matches;
const q=new URLSearchParams(location.search);
$('.introtext').textContent=cfg.name+'，有一封雪夜来信';
const weather=$('#weather'),pen=weather.getContext('2d');
let flakes=Array.from({length:100},()=>[Math.random(),Math.random(),Math.random()*2+.45]),sparks=[],raf=0,last=0;
function snowfallFrame(t){
 raf=0;
 if(weather.width!==innerWidth||weather.height!==innerHeight){weather.width=innerWidth;weather.height=innerHeight}
 const w=weather.width,h=weather.height,d=Math.min(2.5,(t-last)/16.67);last=t;
 pen.clearRect(0,0,w,h);
 if(!cover.hidden)for(const f of flakes){
  f[1]=(f[1]+d*.42*f[2]/h)%1;
  pen.fillStyle='rgba(255,251,238,'+(.24+.19*f[2])+')';pen.beginPath();
  pen.arc(f[0]*w+12*Math.sin(t/2300+f[2]*4),f[1]*h,f[2],0,6.29);pen.fill()
 }
 sparks=sparks.filter(s=>s.life>0);
 for(const s of sparks){s.x+=s.dx*d;s.y+=s.dy*d;s.dy+=.065*d;s.life-=d;pen.globalAlpha=Math.max(0,s.life/40);pen.fillStyle=s.c;pen.fillRect(s.x,s.y,3,3)}
 pen.globalAlpha=1;if(!cover.hidden||sparks.length)raf=requestAnimationFrame(snowfallFrame)
}
function sparkle(x,y,n){
 if(fast)return;
 for(let i=0;i<n;i++){let a=i*6.28/n,v=Math.random()*4;sparks.push({x,y,dx:v*Math.cos(a),dy:v*Math.sin(a)-1,life:42,c:['#ffdf94','#fff','#9cdaff'][i%3]})}
 if(!raf)raf=requestAnimationFrame(snowfallFrame)
}
function enter(skip=false){
 if(cover.dataset.opened||cover.hidden)return;cover.dataset.opened=1;
 window.covered=false;
 if(!space&&!skip&&!fast)$('#btnRedrawTree').click();
 if(!skip&&!fast){$('.cover .mail').classList.add('open');sparkle(innerWidth/2,innerHeight/2,70)}
 const delay=skip||fast?0:550;
 if(!delay){cover.hidden=true;return}
 setTimeout(()=>{cover.classList.add('leaving');setTimeout(()=>cover.hidden=true,600)},delay)
}
if(q.get('inside')==='1')enter(true);
else {window.covered=true;if(!fast)raf=requestAnimationFrame(snowfallFrame)}
$('.cover .mail').onclick=$('.openmail').onclick=()=>enter();
$('.skip').onclick=()=>enter(true);
function explore(on){
 document.body.classList.toggle('card',!on);
 if(space&&on){if(document.body.classList.contains('ui-hidden'))$('#btnRestoreUi').click();if($('#hudPanel').classList.contains('collapsed'))$('#btnCollapse').click()}
 dispatchEvent(new Event('resize'))
}
$('#more').onclick=()=>explore(true);$('.back').onclick=()=>explore(false);
$('#capture').onclick=()=>$(space?'#btnShot':'#btnSave').click();
$('#surprise').onclick=e=>{$(space?'#btnFirework':'#btnSummonSleigh').click();sparkle(e.clientX,e.clientY,28)};
const music=$('#btnMusic');
function musicUI(){
 let on=music.classList.contains('active');$('#soundSwitch span').textContent=on?'音乐开':'音乐关';
 $('#soundSwitch').setAttribute('aria-pressed',String(on));$('#other').href=$('#other').getAttribute('href').split('&')[0]+'&music='+Number(on)
}
new MutationObserver(musicUI).observe(music,{attributes:true,attributeFilter:['class']});musicUI();
$('#soundSwitch').onclick=()=>music.click();
const letter=$('#giftLetter'),seal=$('.sealView .mail'),paper=$('.paper p'),finish=$('#finish'),bonus=$('[data-gift-game]');
$('#giftLetterTitle').textContent=cfg.name+'，圣诞快乐。';
let timer,unfold,characters,homeVolume;
function duck(enable){
 const audio=window.winterSound,vol=audio?.masterGain?.gain;if(!vol)return;
 if(enable)homeVolume=vol.value;
 vol.setTargetAtTime(enable?homeVolume*.33:homeVolume??1,audio.ctx.currentTime,.15)
}
window.openWinterLetter=withGame=>{
 if($('dialog[open]')||window.covered)return;
 bonus.hidden=!withGame;seal.classList.remove('open');letter.classList.add('sealed');
 letter.showModal();duck(true);
 seal.disabled=true;setTimeout(()=>seal.disabled=false,250)
};
seal.onclick=()=>{
 if(seal.classList.contains('open'))return;
 seal.classList.add('open');
 unfold=setTimeout(()=>{
 letter.classList.remove('sealed');letter.scrollTop=0;paper.replaceChildren();
 characters=Array.from(cfg.letter,ch=>{const s=document.createElement('span');s.textContent=ch;s.style.opacity=0;paper.append(s);return s});
 let i=0;finish.hidden=false;
 if(fast)return complete();
 timer=setInterval(()=>{characters[i++].style.opacity=1;if(i>=characters.length)complete()},60)
 },fast?0:620)
};
function complete(){clearInterval(timer);characters.forEach(s=>s.style.opacity=1);finish.hidden=true}
finish.onclick=complete;$('#later').onclick=()=>letter.close();
letter.addEventListener('close',()=>{clearInterval(timer);clearTimeout(unfold);duck(false)});
const memory=$('#memory');
window.winterPhoto=blob=>{
 const preview=$('#memory img');preview.src=URL.createObjectURL(blob);
 memory.showModal();memory.onclose=()=>URL.revokeObjectURL(preview.src)
};
$('#closeImage').onclick=()=>memory.close();
$('#saveImage').onclick=()=>{const a=document.createElement('a');a.download=space?'Christmas-3D.png':'Christmas-2D.png';a.href=$('#memory img').src;a.click()};
const ratio = Math.min(window.devicePixelRatio || 1, 2);
const TAU = Math.PI * 2;
const game = document.querySelector('.game');
const field = game.querySelector('.game-field');
const gameCanvas = field.querySelector('canvas');
const g = gameCanvas.getContext('2d');
const startButton = game.querySelector('.start-game');
const overlay = game.querySelector('.game-overlay');
const result = game.querySelector('.game-result');
const scoreLabel = game.querySelector('#score');
const timeLabel = game.querySelector('#time');
const gw = 400, gh = 290, catchY = 250, roundSeconds = 30, targetScore = cfg.goal;
gameCanvas.width = gw * ratio;
gameCanvas.height = gh * ratio;
g.scale(ratio, ratio);
const gifts = [
  {color:'#ff759d', dark:'#b73965', ribbon:'#ffe2bd', points:10},
  {color:'#70ddae', dark:'#309477', ribbon:'#fff1bd', points:20},
  {color:'#ffd474', dark:'#c78939', ribbon:'#fff6df', points:50}
];
const pressed = new Set();
const snowfall = Array.from({length:34},()=>[Math.random()*gw,Math.random()*gh,Math.random()*1.7+.3]);
let falling = [], bursts = [], catX = gw/2, dragging = null;
let total = 0, elapsed = 0, spawnIn = 0, lastTick = 0, gameFrame = 0;
let playing = false;

function oval(x,y,rx,ry,color) {
  g.beginPath();
  g.ellipse(x,y,rx,ry,0,0,TAU);
  g.fillStyle=color;
  g.fill();
}
function shape(points,color) {
  g.beginPath();
  g.moveTo(...points[0]);
  for (const point of points.slice(1)) g.lineTo(...point);
  g.closePath();
  g.fillStyle=color;
  g.fill();
}
function stroke(draw,color,width) {
  g.beginPath();
  draw();
  g.strokeStyle=color;
  g.lineWidth=width;
  g.lineCap='round';
  g.stroke();
}
function kittenFace(paint, blink=false) {
  function ellipse(x,y,rx,ry,color) {
    paint.beginPath();
    paint.ellipse(x,y,rx,ry,0,0,TAU);
    paint.fillStyle=color;
    paint.fill();
  }
  function curve(color,width,path) {
    paint.beginPath();
    path();
    paint.strokeStyle=color;
    paint.lineWidth=width;
    paint.lineCap='round';
    paint.stroke();
  }
  const cream='#fff5e8', lilac='#b3b4e4', rose='#f8abc7', ink='#423753';
  for (const side of [-1,1]) {
    paint.save();
    paint.scale(side,1);
    paint.beginPath();
    paint.moveTo(14,-13);
    paint.quadraticCurveTo(26,-30,32,-29);
    paint.quadraticCurveTo(38,-27,34,-3);
    paint.closePath();
    paint.fillStyle=lilac;
    paint.fill();
    ellipse(27,-16,5.7,8.3,rose);
    paint.restore();
  }
  const fur=paint.createLinearGradient(0,-18,0,24);
  fur.addColorStop(0,'#fffcf4');
  fur.addColorStop(1,'#ffe2e1');
  ellipse(0,2,34,24,fur);
  paint.save();
  paint.beginPath();
  paint.ellipse(0,2,34,24,0,0,TAU);
  paint.clip();
  ellipse(-25,-16,18,17,lilac);
  ellipse(26,-19,13,13,'#c2c7ed');
  paint.restore();
  for (const side of [-1,1]) {
    const x=side*12;
    if(paint===g&&sad>elapsed)ellipse(side*15,9,2,4,"#6abaef");
    if (blink) curve(ink,2,()=>{paint.moveTo(x-4,4);paint.quadraticCurveTo(x,0,x+4,4);});
    else {
      ellipse(x,2,4.7,6.1,ink);
      ellipse(x-1.1,-.1,1.65,1.9,'#ffffff');
      ellipse(x+1.7,4.1,.75,.85,'#b7baff');
    }
    ellipse(side*22,10,6.4,3.8,rose);
    curve('#a79ab6',1.15,()=>{
      paint.moveTo(side*22,9);paint.lineTo(side*31,7);
      paint.moveTo(side*23,13);paint.lineTo(side*31,14);
    });
  }
  ellipse(-4,11,5,4,cream);
  ellipse(4,11,5,4,cream);
  ellipse(0,8.5,2.9,2,'#af6789');
  curve(ink,1.4,()=>{
    paint.moveTo(0,10);paint.quadraticCurveTo(0,16,-5,13);
    paint.moveTo(0,10);paint.quadraticCurveTo(0,16,5,13);
  });
}

function drawCat() {
  g.save();
  g.translate(catX,gh-12-(joy>elapsed?6:0));
  oval(0,0,47,7,'#0a193677');
  stroke(()=>{g.moveTo(18,-7);g.bezierCurveTo(51,-1,56,-25,40,-25);},'#b4b8e5',10);
  oval(0,-15,26,19,'#fff0e5');
  oval(0,-18,24,8,'#7daee0');
  oval(0,-17,5.5,5,'#f7cd7b');
  g.save();
  g.translate(0,-43+(playing?Math.sin(elapsed*5)*.8:0));
  kittenFace(g,playing && (joy>elapsed||elapsed%3.7>3.57));
  g.restore();
  shape([[-31,-17],[31,-17],[26,-1],[-26,-1]],'#ad714e');
  stroke(()=>{g.moveTo(-26,-8);g.lineTo(26,-8);},'#d8a471',1.4);
  for (let x=-20;x<=20;x+=8) stroke(()=>{g.moveTo(x,-13);g.lineTo(x-2,-3);},'#d19b6c',1.4);
  stroke(()=>{g.moveTo(-32,-16);g.lineTo(32,-16);},'#efba81',5);
  oval(-27,-16,5.5,5.1,'#fff2e7');
  oval(27,-16,5.5,5.1,'#fff2e7');
  g.restore();
}

function drawPresent({x,y,type}) {
  if(type.star||type.sock){
    g.save();g.translate(x,y);g.rotate(.15*Math.sin(elapsed*5+x));
    if(type.star){
      g.shadowColor='#42c8ff';g.shadowBlur=14;g.fillStyle='#4cd6ff';g.strokeStyle='#edffff';g.lineWidth=2;
      g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?7:16;g.lineTo(r*Math.sin(a),-r*Math.cos(a))}g.closePath();g.fill();g.stroke()
    }else{
      stroke(()=>{g.moveTo(3,-9);g.lineTo(3,6);g.lineTo(-7,9)},'#ed5254',13);
      g.fillStyle='#fff5df';g.fillRect(-6,-14,19,7);oval(-8,9,5,6,'#fff5df')
    }g.restore();return
  }
  g.fillStyle=type.dark;
  g.fillRect(x-12,y-9,24,20);
  g.fillStyle=type.color;
  g.fillRect(x-13,y-10,26,6);
  g.fillRect(x-10,y-4,20,13);
  g.fillStyle=type.ribbon;
  g.fillRect(x-2,y-10,4,21);
  stroke(()=>{
    g.moveTo(x,y-10); g.bezierCurveTo(x-15,y-12,x-5,y-22,x,y-10);
    g.bezierCurveTo(x+5,y-22,x+15,y-12,x,y-10);
  },type.ribbon,1.8);
}
function drawGame() {
  const sky=g.createLinearGradient(0,0,0,gh);
  sky.addColorStop(0,'#111b3f');
  sky.addColorStop(1,'#426b9b');
  g.fillStyle=sky;
  g.fillRect(0,0,gw,gh);
  for (const [x,y,r] of snowfall) oval(x,(y+elapsed*13)%gh,r,r,'#e8f4ffa8');
  oval(70,gh+2,140,23,'#aac6e8');
  oval(320,gh+6,186,29,'#d7eaff');
  for (const gift of falling) drawPresent(gift);
  drawCat();
  for (const burst of bursts) {
    g.globalAlpha=burst.life/.7;
    g.fillStyle=burst.color;
    g.font='bold 17px system-ui';
    g.textAlign='center';
    g.fillText('+'+burst.points,burst.x,burst.y);
  }
  g.globalAlpha=1;
}
function boundCat(x) {
  catX=Math.max(40,Math.min(gw-40,x));
}
function positionCat(event) {
  const rect=gameCanvas.getBoundingClientRect();
  boundCat((event.clientX-rect.left)*gw/rect.width);
}
function spawnGift(first=false) {
  const r=Math.random();
  const type=!first&&r<.052?{star:true,points:100,ribbon:'#8aeaff'}:!first&&r<.095?{sock:true,points:0,ribbon:'#ffe5bd'}:r<.57?gifts[0]:r<.89?gifts[1]:gifts[2];
  const x=first?catX:17+Math.random()*(gw-34);
  falling.push({x,y:-15,speed:91+Math.random()*61+elapsed*3,type});
}
function tick(now) {
  const step=Math.max(0,Math.min((now-lastTick)/1000,.05));
  lastTick=now;
  elapsed=Math.min(roundSeconds,elapsed+step);
  if (pressed.has('ArrowLeft')) boundCat(catX-310*step);
  if (pressed.has('ArrowRight')) boundCat(catX+310*step);
  spawnIn-=step;
  if (spawnIn<=0) {
    spawnGift();
    if (elapsed>12 && Math.random()<.4) spawnGift();
    spawnIn=Math.max(.25,.74-elapsed*.016);
  }
  for (const gift of falling) {
    const previous=gift.y;
    if(magnet>elapsed&&gift.y>60)gift.x+=(catX-gift.x)*(1-Math.exp(-step*8));
    if(previous<catchY && previous+gift.speed*step>=catchY && Math.abs(gift.x-catX)>41){combo=0;sad=elapsed+.38;joy=0}
    gift.y+=gift.speed*step;
    if (previous<catchY && gift.y>=catchY && Math.abs(gift.x-catX)<=41) {
      combo++;joy=elapsed+.45;sad=0;
      if(gift.type.sock)magnet=elapsed+4;
      const points=gift.type.points+(combo%5===0?25:0);
      total+=points;
      scoreLabel.textContent=total;
      bursts.push({x:gift.x,y:catchY,life:.7,points:points||"吸附",color:gift.type.ribbon});
      gift.caught=true;
    }
  }
  falling=falling.filter(gift=>!gift.caught && gift.y<gh+18);
  bursts=bursts.filter(burst=>burst.life>step);
  for (const burst of bursts) {
    burst.life-=step;
    burst.y-=38*step;
  }
  refresh();timeLabel.textContent=Math.ceil(roundSeconds-elapsed);
  drawGame();
  if (elapsed<roundSeconds) gameFrame=requestAnimationFrame(tick);
  else {
    playing=false;
    best=Math.max(best,total);try{localStorage.setItem(key,String(best))}catch{}refresh();
    $('#redeem').hidden=total<targetScore;
    result.textContent = total >= targetScore
      ? '拿到 '+total+' 分！猫猫把礼物带回来了！'
      : '拿到 '+total+' 分，离兑换还差 '+(targetScore-total)+' 分。';
    startButton.textContent='再玩一局';
    overlay.hidden=false;
    startButton.focus();
  }
}
function resetGame() {
  cancelAnimationFrame(gameFrame);
  playing=false;
  pressed.clear();
  dragging=null;
  falling=[];
  bursts=[];
  catX=gw/2;
  total=0;combo=magnet=joy=sad=0;$('#redeem').hidden=true;
  elapsed=0;
  refresh();spawnIn=.55;
  scoreLabel.textContent='0';
  timeLabel.textContent=roundSeconds;
  drawGame();
}
startButton.addEventListener('click',()=>{
  resetGame();
  playing=true;
  overlay.hidden=true;
  field.focus();
  spawnGift(true);
  lastTick=performance.now();
  gameFrame=requestAnimationFrame(tick);
});
field.addEventListener('keydown',event=>{
  if (!playing || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  pressed.add(event.key);
});
field.addEventListener('keyup',event=>pressed.delete(event.key));
field.addEventListener('blur',()=>pressed.clear());
field.addEventListener('pointerdown',event=>{
  if (!playing || dragging!==null || event.button!==0) return;
  dragging=event.pointerId;
  field.setPointerCapture(event.pointerId);
  positionCat(event);
});
field.addEventListener('pointermove',event=>{
  if (playing && (dragging===event.pointerId || event.pointerType==='mouse')) positionCat(event);
});
field.addEventListener('lostpointercapture',()=>{ dragging=null; });

let best=0,combo=0,magnet=0,joy=0,sad=0,viaGift=false;
const key='snow-post-best-v2-'+cfg.name;
try{best=Number(localStorage.getItem(key))||0}catch{}
function refresh(){
 $('#earned').hidden=playing||best<targetScore;$('#best').textContent='最佳 '+best;
 $('#chain').textContent=magnet>elapsed?'吸附 '+Math.ceil(magnet-elapsed)+'s':'连击 ×'+combo;
}
function play(from){
 viaGift=from;
 if(from)letter.close();
 resetGame();result.textContent='';startButton.textContent='开始游戏';overlay.hidden=false;
 $('.game .close').textContent=from?'返回礼物信':'返回贺卡';
 game.showModal();startButton.focus()
}
$('.play').onclick=()=>play(false);bonus.onclick=()=>play(true);
game.addEventListener('close',()=>{resetGame();if(viaGift){letter.showModal();duck(true)}});
const ticket=$('#ticket'),pic=$('#ticket img');
$('#fold').onclick=()=>ticket.close();
$('#download').onclick=()=>{let a=document.createElement('a');a.href=pic.src;a.download='Christmas-ticket.png';a.click()};
function voucher(score=total){
 const c=document.createElement('canvas');c.width=900;c.height=1120;const p=c.getContext('2d');p.scale(2,2);
 p.fillStyle='#102744';p.fillRect(0,0,450,560);
 for(let i=0;i<200;i++){p.fillStyle='#c4e8ff66';p.beginPath();p.arc(Math.random()*450,Math.random()*560,Math.random()*1.4,0,TAU);p.fill()}
 p.strokeStyle='#dbb57e';p.strokeRect(12,12,426,536);p.strokeRect(17,17,416,526);
 function line(t,y,size,color='#fff1cd',font='system-ui'){p.fillStyle=color;p.font='bold '+size+'px '+font;p.textAlign='center';p.fillText(t,225,y,385)}
 line('W I N T E R   •   P O S T',62,14,'#edc898','Georgia');
 p.save();p.translate(225,145);p.scale(1.9,1.9);kittenFace(p,true);p.restore();
 p.fillStyle='#ba4949';p.fillRect(190,180,70,43);p.fillStyle='#efba6d';p.fillRect(220,180,10,43);p.fillRect(186,185,78,7);
 for(let i of [-1,1]){p.beginPath();p.ellipse(225+40*i,196,10,8,0,0,TAU);p.fillStyle='#fff1dc';p.fill()}
 line('圣诞礼物兑换券',276,35,'#ffe0a6','"Ma Shan Zheng",serif');
 line(cfg.name+'  ·  '+score+' 分',327,22);line(cfg.prize,374,18);
 p.setLineDash([3,5]);p.beginPath();p.moveTo(35,410);p.lineTo(415,410);p.stroke();
 line('凭这张券，找我兑换就好。',462,18);line('长期有效    ✦    圣诞限定',503,14,'#e3c48f');
 pic.src=c.toDataURL();ticket.showModal()
}
$('#redeem').onclick=()=>voucher();$('#earned').onclick=()=>voucher(best);
$('.gift-goal strong').textContent=targetScore+' 分';
})();
