'use strict';
const cv=document.querySelector('#scene'),ctx=cv.getContext('2d'),stage=document.querySelector('#stage');
const audio=document.querySelector('#audio'),sound=document.querySelector('#sound'),soundLabel=document.querySelector('#soundLabel'),enter=document.querySelector('#enter'),msg=document.querySelector('#message'),replay=document.querySelector('#replay'),help=document.querySelector('#taphelp'),lines=[...document.querySelectorAll('.line')];
const TAU=Math.PI*2,rand=(a,b)=>a+Math.random()*(b-a),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=t=>{t=clamp(t);return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t;
let W,H,dpr,cx,base,size,mobile,started=false,begin=0,prev=0,bursts=[],turn=0,paused=false;
const green=['#26713b','#328947','#419950','#54a75a','#81c177','#b6e6a9','#e1efc2'],gold=['#f4bb55','#ffe0a0','#fff2cf','#e3a23c'],red=['#b42c30','#e0443e','#fd8770'],pink=['#fb8eb7','#ffb3cf','#e764a0','#ffe2eb'];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function sprite(color){const c=document.createElement('canvas');c.width=c.height=40;const x=c.getContext('2d');const g=x.createRadialGradient(20,20,0,20,20,20);g.addColorStop(0,color);g.addColorStop(.14,color);g.addColorStop(.35,color+'66');g.addColorStop(1,color+'00');x.fillStyle=g;x.fillRect(0,0,40,40);return c}
const glow={};[...green,...gold,...red,...pink,'#ffffff'].forEach(c=>glow[c]=sprite(c));
const tree=[],ribbon=[],orn=[],heart=[],snow=[],ground=[];
function radius(v){const layer=v*7.0;return .36*(1-v)*(.74+.26*(1-(layer-Math.floor(layer))))+.009}
for(let i=0;i<10500;i++){let v=Math.random()*.995;let a=rand(0,TAU),r=radius(v)*(Math.random()<.84?rand(.73,1.07):rand(.15,.8));tree.push({v,a,r,c:pick(green),s:rand(.45,1.45),p:rand(0,TAU),d:rand(0,1),bright:Math.random()<.11})}
for(let i=0;i<1600;i++){let v=i/1599*.95+.012;let a=v*TAU*4.7;let r=radius(v)*1.075; ribbon.push({v:v+rand(-.009,.009),a:a+rand(-.07,.07),r:r+rand(-.008,.012),c:pick(gold),s:rand(.45,1.38),p:rand(0,TAU)})}
for(let i=0;i<72;i++){let v=rand(.06,.84);orn.push({v,a:rand(0,TAU),r:radius(v)*1.03,c:pick(Math.random()<.66?red:gold),s:rand(3.1,6.8),p:rand(0,TAU)})}
for(let i=0;i<780;i++){let a=rand(0,TAU),r=Math.sqrt(Math.random()),x=16*Math.pow(Math.sin(a),3),y=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);heart.push({x:x/16*r,y:y/17*r,c:pick(pink),s:rand(.48,1.55),p:rand(0,TAU)})}
for(let i=0;i<200;i++)snow.push({x:Math.random(),y:Math.random(),s:rand(.45,2),v:rand(.013,.065),p:rand(0,TAU),a:rand(.13,.7)});
for(let i=0;i<620;i++){let a=rand(0,TAU),r=rand(.1,.55);ground.push({a,r,s:rand(.35,1.25),p:rand(0,TAU),c:pick(gold)})}
function resize(){const rect=cv.getBoundingClientRect(); W=rect.width;H=rect.height;dpr=Math.min(window.devicePixelRatio||1,2);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);mobile=W<751&&H>W;cx=mobile?W/2:(W<760?W*.31:W*.47);size=mobile?Math.min(W*1.08,H*.43):Math.min(H*.70,W*.37);base=mobile?Math.max(120+size,H*.55):H*.86;if(mobile&&base>H*.58){base=H*.58;size=Math.min(size,base-92)} }
addEventListener('resize',resize);resize();
function dot(x,y,c,s,a,g=false){if(a<.015)return;ctx.globalAlpha=clamp(a);if(g){let k=s*8;ctx.drawImage(glow[c],x-k/2,y-k/2,k,k)}else{ctx.fillStyle=c;ctx.fillRect(x-s/2,y-s/2,s,s)}}
function point(p,t){const a=p.a+t*.20;const z=Math.sin(a)*p.r;const x=Math.cos(a)*p.r;return [cx+x*size*(1+z*.16),base-p.v*size+z*size*.14,z]}
function light(x,y,r,c,a){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,c+'00');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
function drawGift(t,alpha){if(alpha<=0)return;let x=cx,y=base+size*.034,s=size*.065;ctx.globalAlpha=alpha;ctx.save();ctx.translate(x,y);
let g=ctx.createLinearGradient(-s,0,s,0);g.addColorStop(0,'#8d242e');g.addColorStop(.48,'#df5d47');g.addColorStop(1,'#76252c');ctx.fillStyle=g;ctx.fillRect(-s*.55,-s*.3,s*1.1,s*.82);ctx.fillStyle='#efca7d';ctx.fillRect(-s*.10,-s*.3,s*.2,s*.82);ctx.fillStyle='#bc423e';ctx.fillRect(-s*.65,-s*.43,s*1.3,s*.21);ctx.fillStyle='#ffe2a1';ctx.fillRect(-s*.10,-s*.43,s*.2,s*.21);ctx.strokeStyle='#e7be71';ctx.lineWidth=Math.max(1,s*.07);ctx.beginPath();ctx.ellipse(-s*.18,-s*.50,s*.2,s*.11,.35,0,TAU);ctx.ellipse(s*.18,-s*.50,s*.2,s*.11,-.35,0,TAU);ctx.stroke();ctx.restore();light(x,y-s*.45,s*3,'#f6cf7d',.11*alpha);}
function render(now){let time=now/1000,dt=Math.min(.04,(now-prev)/1000||.016);prev=now;const t=started?(now-begin)/1000:0;ctx.clearRect(0,0,W,H);
for(let p of snow){p.y+=p.v*dt;if(p.y>1.02){p.y=-.02;p.x=Math.random()}let x=p.x*W+Math.sin(time*.45+p.p)*12;dot(x,p.y*H,'#ffffff',p.s,p.a*(.65+.35*Math.sin(time+p.p)),p.s>1.6)}
if(started){const assemble=ease((t-1.8)/3.0),ga=ease((t-.5)/1.5),ribbonA=ease((t-4.3)/2.3),heartA=ease((t-6.3)/1.2);
light(cx,base+6,size*.66,'#317c3c',.095*assemble);light(cx,base+6,size*.36,'#f6cd79',.11*ga);
for(let p of ground){let a=p.a+time*.14;dot(cx+Math.cos(a)*p.r*size,base+Math.sin(a)*p.r*size*.18+size*.045,p.c,p.s,ga*(.2+.3*Math.sin(time*2+p.p)**2),p.s>1)}
drawGift(t,ga);
if(t<5.5){let v=clamp(t/4.8);for(let i=0;i<100;i++){let u=clamp(v-i*.0028),a=u*TAU*3.6+.4,r=radius(u)*1.4+(.12*(1-u));let x=cx+Math.cos(a)*r*size,y=base-u*size+Math.sin(a)*r*size*.20;let strength=(1-i/100)*(1-ease((t-4.6)/.9));dot(x,y,'#ffe0a0',i<3?4:1.3,strength,true)}}
if(t>1.55){for(let p of tree){let a=ease((t-1.5-p.d*1.6)/1.7);if(!a)continue;let [x,y,z]=point(p,time);let scatter=(1-assemble)*size;let ang=p.p+t*.65; x+=Math.cos(ang)*scatter*(.15+p.d*.6);y+=Math.sin(ang)*scatter*(.13+p.d*.4);let al=a*(.57+.43*(z/.36+.65)/1.65)*(.76+.24*Math.sin(time*2+p.p));dot(x,y,p.c,p.s*(size/390+.25),al,p.bright)}}
for(let p of ribbon){if(p.v>ribbonA)continue;let [x,y,z]=point(p,time);let a=(z>=-.045?1:.25)*(.65+.35*Math.sin(time*3+p.p));dot(x,y,p.c,p.s*(size/405+.35),a,p.s>1.18)}
if(ribbonA>0){for(let p of orn){let [x,y,z]=point(p,time);if(z<-.015||p.v>ribbonA)continue;const s=p.s*Math.max(.65,size/450);dot(x,y,p.c,s,.78*assemble,true);ctx.globalAlpha=assemble*.92;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(x,y,s*.44,0,TAU);ctx.fill();dot(x-s*.15,y-s*.17,'#fff2cf',s*.23,.75,true)}}
const hy=base-size-size*.075,hx=cx; if(heartA){light(hx,hy,size*.14,'#f893b8',heartA*.2);const pulse=1+.055*Math.sin(time*2.3);for(let p of heart){let x=hx+p.x*size*.052*pulse,y=hy-p.y*size*.052*pulse;dot(x,y,p.c,p.s,heartA*(.62+.38*Math.sin(time*3+p.p)**2),p.s>.85)}}
if(t>7.1&&!msg.classList.contains('show')){msg.classList.add('show');replay.classList.add('show');help.classList.add('show')}
lines.forEach((el,i)=>{if(t>.40+i*.76)el.classList.add('on')})
}else{light(cx,Math.min(H*.64,base),size*.45,'#deb15e',.04)}
bursts=bursts.filter(p=>time-p.at<1.5);for(const p of bursts){const age=time-p.at;dot(p.x+Math.cos(p.a)*p.v*age,p.y+Math.sin(p.a)*p.v*age+age*age*25,p.c,p.s*(1-age*.4),1-age/1.5,true)}
ctx.globalAlpha=1;requestAnimationFrame(render)}
function play(){const q=audio.play();if(q&&q.catch)q.catch(()=>{soundLabel.textContent='点击播放';sound.setAttribute('aria-pressed','false')})}
function start(){started=true;begin=performance.now();stage.classList.add('started');enter.classList.add('hide');msg.classList.remove('show');replay.classList.remove('show');help.classList.remove('show');lines.forEach(x=>x.classList.remove('on'));try{audio.currentTime=0}catch{} play()}
document.querySelector('#start').addEventListener('click',start);replay.addEventListener('click',start);sound.addEventListener('click',()=>{if(audio.paused){play()}else audio.pause()});audio.addEventListener('play',()=>{sound.classList.add('playing');soundLabel.textContent='音乐播放中';sound.setAttribute('aria-pressed','true');sound.setAttribute('aria-label','暂停音乐')});audio.addEventListener('pause',()=>{sound.classList.remove('playing');soundLabel.textContent='音乐';sound.setAttribute('aria-pressed','false');sound.setAttribute('aria-label','播放音乐')});
cv.addEventListener('pointerdown',e=>{if(!started)return;const t=performance.now()/1000;for(let i=0;i<75;i++)bursts.push({x:e.clientX,y:e.clientY,a:rand(0,TAU),v:rand(15,114),s:rand(.6,2.4),c:pick(gold.concat(pink)),at:t})});
requestAnimationFrame(render);
