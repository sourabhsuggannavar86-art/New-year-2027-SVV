(() => {
"use strict";
const c=document.querySelector("#sky"),g=document.querySelector("#glow"),ctx=c.getContext("2d"),gc=g.getContext("2d");
const action=document.querySelector("#action"),sound=document.querySelector("#sound");
const newYearAudio=document.querySelector("#new-year-audio");
const secondNewYearAudio=document.querySelector("#second-new-year-audio");
const clearPhoto=document.querySelector("#clear-photo");
if(window.PHOTO_SRC)clearPhoto.src=window.PHOTO_SRC;
const name=window.LOVE_NAME||"Sourabh, Vishwa, Vardhman";
const mono='ui-monospace,"SF Mono",Menlo,Consolas,monospace', script='"Dancing Script","Snell Roundhand","Segoe Script","Brush Script MT",cursive';
const gold="#ffcf7a",rose="#ff5a8a",cream="#ffe9c7",lilac="#c9a7ff",dim="#8d86b8";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=a=>a[Math.floor(Math.random()*a.length)],pick=s=>s[Math.floor(Math.random()*s.length)];
const letter=`Dear Sourabh, Vishwa and Vardhman,\nA new year means a new beginning, new hopes and another chance to make wonderful memories.\nMay your friendship remain strong, your journeys be successful, and your lives always be filled with laughter.\nKeep smiling, keep dreaming and keep shining.\nWishing you a wonderful year ahead!`;
let countShapes={};
let W,H,D,FS,CW,CH,cols,rows,scene="wait",start=performance.now(),now=start,prev=now,stars=[],heart=[],digits=[],photo=[],finalPhoto=[],particles=[],rockets=[],floaters=[],hint=0,typed=0,finished=0,readyImage=false,photoImg=new Image(),soundOn=false,audio=null,musicTimer=0,step=0,lastLaunch=0,fromHeart=[],scatter=[];
const target=new Date(2027,0,1,0,0,0).getTime();
function sceneTo(s){scene=s;start=now;typed=0;finished=0;if(s==="open")frame.boom=false;action.textContent=({wait:"♥ preview midnight",count:"",ready:"♥ open the heart",open:"",portrait:"",letter:"next ♥",finale:"↺ replay"})[s];action.hidden=["count","open","portrait"].includes(s);if(s==="open"){chime();music();}if(s==="finale"){newYearAudio.play().catch(()=>{});soundOn=true;sound.textContent="♪ sound on";launch();}}
function label(t,x,y,size,color=cream,font=script,align="center"){ctx.font=`700 ${size}px ${font}`;ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillStyle=color;ctx.fillText(t,x,y);}
function lines(text,x,y,size,lineHeight,color=cream,font=script,align="center"){text.split("\n").forEach((line,i)=>label(line,x,y+i*lineHeight,size,color,font,align));}
function glyph(t,x,y,size,color){ctx.font=`bold ${size}px ${mono}`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=color;ctx.fillText(t,x,y);}
function sample(w,h,draw,chars){const a=document.createElement("canvas");a.width=w;a.height=h;const q=a.getContext("2d",{willReadFrequently:true});draw(q,w,h);const d=q.getImageData(0,0,w,h).data,out=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>110)out.push({x,y,ch:pick(chars)});return out;}
function heartPath(q,w,h){q.save();q.translate(w/2,h/2);q.scale(w/2.2,-h/2.4);q.beginPath();for(let i=0;i<=180;i++){let t=i*Math.PI*2/180,x=16*Math.pow(Math.sin(t),3)/16,y=(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16;i?q.lineTo(x,y):q.moveTo(x,y)}q.closePath();q.fill();q.restore();}
function shape(type,text,w,h){return sample(Math.max(2,Math.round(w)),Math.max(2,Math.round(h)),(q,a,b)=>{q.fillStyle="#fff";if(type==="heart"){heartPath(q,a,b);if(text){q.globalCompositeOperation="destination-out";q.font=`900 ${b*.33}px Arial`;q.textAlign="center";q.textBaseline="middle";q.fillText(text,a/2,b*.48,a*.8);}}else{q.font=`900 ${b*.95}px Arial`;q.textAlign="center";q.textBaseline="middle";q.fillText(text,a/2,b*.52,a*.96);}},type==="heart"?"+*=:%~x":"01#%@*+");}
function resize(){countShapes={};W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,2);for(const a of [c,g]){let d=a===g?D/2:D;a.width=Math.round(W*d);a.height=Math.round(H*d);}ctx.setTransform(D,0,0,D,0,0);gc.setTransform(1,0,0,1,0,0);
FS=clamp(Math.min(W,H)/52,10,16);CW=.62*FS;CH=1.12*FS;cols=Math.ceil(W/CW);rows=Math.ceil(H/CH);
stars=Array.from({length:Math.round(cols*rows*.02)},()=>({x:Math.random()*W,y:Math.random()*H,ch:pick(".`'*+"),phase:Math.random()*6}));
let hw=Math.min(W*.65,H*.34,350),hh=hw*.85;heart=shape("heart","2027",hw/CW,hh/CH);heart.forEach(p=>{p.x=(W-hw)/2+p.x*CW;p.y=H*.52-hh/2+p.y*CH});
let dw=Math.min(W*.68,500),dh=dw*.37;digits=shape("digit","2027",dw/CW,dh/CH);digits.forEach(p=>{p.x=(W-dw)/2+p.x*CW;p.y=H*.48-dh/2+p.y*CH});
heart.sort((a,b)=>a.x-b.x);digits.sort((a,b)=>a.x-b.x);if(readyImage)buildPhoto();}
function buildPhoto(){if(!photoImg.naturalWidth)return;const ar=photoImg.width/photoImg.height,phone=W<650;
let boxW=phone?W*.88:Math.min(W*.46,600),boxH=phone?H*.28:H*.60;
let h=Math.min(boxH,boxW/ar),w=h*ar;let gh=phone?5.2:6.4,gw=gh*.6;
let nx=Math.max(2,Math.round(w/gw)),ny=Math.max(2,Math.round(h/gh));let a=document.createElement("canvas");a.width=nx;a.height=ny;let q=a.getContext("2d",{willReadFrequently:true});q.drawImage(photoImg,0,0,nx,ny);let d=q.getImageData(0,0,nx,ny).data,N=nx*ny,lum=new Float32Array(N),removed=new Uint8Array(N),queue=[];
for(let i=0;i<N;i++)lum[i]=(.2126*d[i*4]+.7152*d[i*4+1]+.0722*d[i*4+2])/255;
function add(i){if(i<0||i>=N||removed[i])return;let j=i*4,r=d[j],b=d[j+2],v=d[j+1];if(lum[i]>.67&&Math.max(r,v,b)-Math.min(r,v,b)<32){removed[i]=1;queue.push(i)}}
for(let x=0;x<nx;x++){add(x);add((ny-1)*nx+x)}for(let y=0;y<ny;y++){add(y*nx);add(y*nx+nx-1)}
for(let k=0;k<queue.length;k++){let i=queue[k],x=i%nx;if(x)add(i-1);if(x<nx-1)add(i+1);add(i-nx);add(i+nx)}
let vals=[],cells=[];for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){let i=y*nx+x;if(removed[i]|| (x&&removed[i-1])||(x<nx-1&&removed[i+1])||(y&&removed[i-nx])||(y<ny-1&&removed[i+nx]))continue;let sum=0,n=0;for(let yy=Math.max(0,y-2);yy<=Math.min(ny-1,y+2);yy++)for(let xx=Math.max(0,x-4);xx<=Math.min(nx-1,x+4);xx++){sum+=lum[yy*nx+xx];n++}let v=lum[i]+1.6*(lum[i]-sum/n);vals.push(v);cells.push({x,y,v});}
vals.sort((a,b)=>a-b);let lo=vals[Math.floor(vals.length*.03)]||0,hi=vals[Math.floor(vals.length*.97)]||1;
const ramp="  .:-~=+*?!7%8@0",palette=[[72,16,44],[160,36,84],[255,96,140],[255,196,158],[255,246,230]];
photo=cells.map(p=>{let t=clamp((p.v-lo)/(hi-lo||1),0,1),ink=.2+.8*Math.pow(t,.85),v=ink*4,k=Math.min(3,Math.floor(v)),f=v-k,col=palette[k].map((z,i)=>Math.round(z+(palette[k+1][i]-z)*f));return {x:p.x*gw,y:p.y*gh,ch:ramp[Math.min(ramp.length-1,Math.floor(ink*(ramp.length-1)))],color:`rgb(${col.join(",")})`}}).sort((a,b)=>a.color.localeCompare(b.color));
photo.w=nx*gw;photo.h=ny*gh;
}
photoImg.onload=()=>{readyImage=true;buildPhoto()};photoImg.onerror=()=>{readyImage=false};if(window.PHOTO_SRC)photoImg.src=window.PHOTO_SRC;
function drawPhoto(x,y,scale=1,progress=1,heartMask=false){if(!readyImage||!photo.length)return;let w=photo.w*scale,h=photo.h*scale;for(const p of photo){let px=x+p.x*scale,py=y+p.y*scale;if(heartMask){let u=(p.x/photo.w-.5)*2.3,v=(.48-p.y/photo.h)*2.1;if(Math.pow(u*u+v*v-1,3)-u*u*v*v*v>0)continue;}if(p.y/photo.h>progress)continue;glyph(p.ch,px,py,(W<650?5.2:6.4)*scale,p.color);}}
function background(){let r=ctx.createRadialGradient(W*.5,H*.42,0,W*.5,H*.42,Math.max(W,H)*.72);r.addColorStop(0,"#1a1030");r.addColorStop(.55,"#0c0a1c");r.addColorStop(1,"#07060f");ctx.fillStyle=r;ctx.fillRect(0,0,W,H);for(const s of stars){ctx.globalAlpha=.35+.45*(.5+.5*Math.sin(now*.0015+s.phase));glyph(s.ch,s.x,s.y,FS,dim)}ctx.globalAlpha=1;}
function drawHeart(){let t=now*.001,beat=1+.035*Math.pow(Math.max(0,Math.sin(t*4)),8)+.02*Math.pow(Math.max(0,Math.sin(t*4-.8)),8);for(let i=0;i<heart.length;i++){let p=heart[i],x=W/2+(p.x-W/2)*beat,y=H*.52+(p.y-H*.52)*beat;let color=p.y<H*.48?rose:p.y<H*.57?"#d34273":"#943051";glyph(Math.random()<.07?pick("+*=:%~x"):p.ch,x,y,FS,Math.random()<.012?cream:color)}
for(let i=0;i<170;i++){let a=i/170*Math.PI*2+t*.12,x=16*Math.pow(Math.sin(a),3)/16,y=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;let hw=Math.min(W*.65,H*.34,350);glyph(i%7===0?"*":".",W/2+x*hw*.58,H*.52-y*hw*.51,FS*.75,gold);}}
function launch(x){rockets.push({x:x??W*(.15+Math.random()*.7),y:H+10,tx:x??W*(.15+Math.random()*.7),ty:H*(.16+Math.random()*.30),born:now});}
function burst(x,y){let color=rnd([gold,rose,lilac,cream]);for(let i=0;i<75;i++){let a=Math.random()*Math.PI*2,v=45+Math.random()*150;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,born:now,life:1100+Math.random()*1100,ch:pick("*+x.o'`"),color})}for(let i=0;i<12;i++){let a=i*Math.PI/6;particles.push({x,y,vx:Math.cos(a)*65,vy:Math.sin(a)*65,born:now,life:1500,ch:"♥",color})}pop();}
function effects(dt){for(let i=rockets.length-1;i>=0;i--){let r=rockets[i],t=clamp((now-r.born)/850,0,1),x=r.x+(r.tx-r.x)*t,y=r.y+(r.ty-r.y)*t;glyph("^",x,y,FS,gold);for(let j=1;j<5;j++)glyph(".",x,y+j*FS*.6,FS*.7,dim);if(t>=1){burst(x,y);rockets.splice(i,1)}}
for(let i=particles.length-1;i>=0;i--){let p=particles[i],t=(now-p.born)/1000;if(t*1000>p.life){particles.splice(i,1);continue}ctx.globalAlpha=1-t*1000/p.life;let drag=(1-Math.exp(-1.2*t))/1.2;glyph(p.ch,p.x+p.vx*drag,p.y+p.vy*drag+30*t*t,FS,p.color)}ctx.globalAlpha=1;}
function audioInit(){if(!audio){let A=window.AudioContext||window.webkitAudioContext;if(A)audio=new A()}if(audio&&audio.state==="suspended")audio.resume();}
function tone(f,d=.6,vol=.08,type="sine",delay=0){if(!soundOn||!audio)return;let t=audio.currentTime+delay;for(const [mult,v,typ] of [[1,1,type],[2,.22,"sine"],[3,.09,"triangle"]]){let o=audio.createOscillator(),a=audio.createGain();o.type=typ;o.frequency.value=f*mult;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(vol*v,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(audio.destination);o.start(t);o.stop(t+d+.02)}}
function pop(){if(!soundOn||!audio)return;let b=audio.createBuffer(1,audio.sampleRate*.15,audio.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);let s=audio.createBufferSource(),f=audio.createBiquadFilter(),a=audio.createGain();s.buffer=b;f.type="lowpass";f.frequency.value=900;a.gain.value=.08;s.connect(f);f.connect(a);a.connect(audio.destination);s.start()}
function chime(){[523.25,659.25,783.99].forEach((f,i)=>tone(f,.8,.09,"sine",i*.12))}
const melody=[72,76,79,76,74,77,81,77,76,79,84,79,77,76,74,0,72,76,79,84,83,79,77,74,76,79,77,74,72,0,72,0];
function music(){if(!soundOn||!audio)return;musicTick();}
function musicTick(){if(!soundOn||!audio||now<musicTimer)return;let n=melody[step%32];if(n)tone(440*Math.pow(2,(n-69)/12),.55,.055);if(step%4===0)tone([130.81,174.61,164.81,196][Math.floor(step/4)%4],1.1,.035,"triangle");step++;musicTimer=now+340;}
newYearAudio.addEventListener("ended",()=>{secondNewYearAudio.play().catch(()=>{});});
newYearAudio.loop=false;
function toggleSound(){soundOn=!soundOn;if(soundOn){audioInit();newYearAudio.play().catch(()=>{});musicTimer=0;if(["open","portrait","letter","finale"].includes(scene))music();}else{newYearAudio.pause();secondNewYearAudio.pause();}sound.textContent=soundOn?"♪ sound on":"♪ sound off";}
sound.onclick=toggleSound;
function tap(x,y){if(scene==="wait"){hint=now+3000;}else if(scene==="ready"){audioInit();soundOn=true;sound.textContent="♪ sound on";sceneTo("open");}else if(scene==="letter"){if(typed<letter.length){typed=letter.length;finished=now;}else sceneTo("finale");}else if(scene==="finale"){burst(x,y);} }
action.onclick=()=>{if(scene==="wait"){audioInit();soundOn=true;sound.textContent="♪ sound on";sceneTo("count");}else if(scene==="ready")tap(W/2,H/2);else if(scene==="letter")tap(W/2,H/2);else if(scene==="finale"){particles=[];rockets=[];sceneTo("wait");}};
c.addEventListener("pointerdown",e=>tap(e.clientX,e.clientY));document.addEventListener("keydown",e=>{if(e.target.tagName==="BUTTON")return;if(e.key==="Enter"||e.code==="Space"){e.preventDefault();if(scene==="wait")action.click();else if(scene==="finale")burst(W/2,H*.35);else tap(W/2,H/2);}});
function wrapText(str,x,y,width,size,line,progress){let idx=0;const paras=str.split("\n");for(let pi=0;pi<paras.length;pi++){let words=paras[pi].split(" "),lines=[],cur="";ctx.font=`600 ${size}px ${script}`;for(const word of words){let next=cur?cur+" "+word:word;if(ctx.measureText(next).width>width&&cur){lines.push(cur);cur=word}else cur=next}lines.push(cur);for(const l of lines){let n=clamp(progress-idx,0,l.length);label(l.slice(0,n),x,y,size,pi===0?rose:pi===paras.length-1?gold:cream,script,"left");idx+=l.length+1;y+=line;} }return y;}
function letterScene(elapsed){let phone=W<700,px,py,tx,ty,tw,ph;let size=phone?19:Math.min(27,W/48),line=size*1.25;
if(phone){tw=W*.88;tx=W*.06;ty=H*.37;ph=H*.21;px=(W-photo.w*Math.min(W*.8/photo.w,ph/photo.h))/2;py=H*.09;}else{tw=W*.43;tx=W*.53;ty=H*.24;px=W*.04;py=H*.22;ph=H*.5;}
let scale=readyImage?Math.min((phone?W*.8:W*.43)/photo.w,ph/photo.h):1;drawPhoto(px,py,scale);
let boxTop=ty-30,boxBottom=H*.86,boxLeft=tx-10,boxRight=tx+tw+10;
ctx.strokeStyle=gold;ctx.lineWidth=1;ctx.strokeRect(boxLeft,boxTop,boxRight-boxLeft,boxBottom-boxTop);
label("♥  a little note for "+name+"  ♥",(boxLeft+boxRight)/2,boxTop,Math.min(22,tw/15),rose);
label("♥",(boxLeft+boxRight)/2,boxBottom,20,rose);
typed=Math.max(typed,Math.min(letter.length,Math.floor(elapsed*.034)));if(typed===letter.length&&!finished)finished=now;
wrapText(letter,tx,ty,tw,size,line,typed);if(Math.sin(now*.006)>0)label("♥",boxRight-12,boxBottom-13,15,rose);
if(finished&&now-finished>5000)sceneTo("finale");}
function frame(t){now=t;let dt=Math.min(.1,(now-prev)/1000);prev=now;let elapsed=now-start;background();
clearPhoto.hidden=scene!=="finale";
if(scene==="wait"){let sec=Math.max(0,Math.ceil((target-Date.now())/1000));if(sec<=3&&target>Date.now()-1000){sceneTo("count");}else{lines("Hello everyone… ❤️\nA beautiful night is here, filled with dreams, happiness and endless memories.",W/2,H*.035,clamp(W/42,13,19),22,rose);label("♥ for "+name+", with love ♥",W/2,H*.13,clamp(W/24,21,40),gold);let h=String(Math.floor(sec/3600)).padStart(2,"0"),m=String(Math.floor(sec/60)%60).padStart(2,"0"),s=String(sec%60).padStart(2,"0");let sz=clamp(W/9,32,75);label(h+":"+m+":"+s,W/2,H*.23,sz,gold,mono);label("HOURS       MINS       SECS",W/2,H*.28,clamp(W/38,9,15),dim,mono);label("until 2027 begins",W/2,H*.33,23,lilac);drawHeart();label("for "+name,W/2,H*.74,clamp(W/23,19,34),gold);if(now<hint)label("not midnight yet, love ♥ tap preview midnight",W/2,H*.84,16,rose);}}
if(scene==="count"){let n=3-Math.floor(elapsed/1000);if(n<=0){sceneTo("ready");launch();}else{if(!frame.last||frame.last!==n){tone(523.25,.5);frame.last=n}let f=elapsed%1000/1000;lines("Get ready…\nbecause something magical is about to begin.",W/2,H*.12,clamp(W/38,15,23),25,lilac);let sz=Math.min(W*.65,H*.45)*(1-.2*f);let a=countShapes[n]||(countShapes[n]=shape("digit",String(n),Math.max(3,Math.min(W*.65,H*.45)/CW*.65),Math.max(3,Math.min(W*.65,H*.45)/CH)));ctx.globalAlpha=1-.65*f;for(let p of a)glyph(p.ch,W/2+(p.x-Math.min(W*.65,H*.45)/CW*.65/2)*CW*(1-.2*f),H*.48+(p.y-Math.min(W*.65,H*.45)/CH/2)*CH*(1-.2*f),FS,gold);ctx.globalAlpha=1;}}
if(scene==="ready"){label("Happy New Year 2027! 🎆",W/2,H*.17,clamp(W/16,26,50),gold);drawHeart();lines("Some moments are special, some memories are unforgettable,\nand some people make life more beautiful.\nThis little surprise is dedicated to three wonderful people…\nSourabh… Vishwa… and Vardhman.\nMay your friendship shine brighter than the stars.",W/2,H*.83,clamp(W/52,12,17),19,rose);}
if(scene==="open"){let p=clamp(elapsed/1300,0,1),n=Math.max(heart.length,digits.length);for(let i=0;i<n;i++){let a=heart[Math.floor(i*heart.length/n)],b=digits[Math.floor(i*digits.length/n)];if(!a||!b)continue;let f=clamp((p-i/n*.18)/.82,0,1),x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f-Math.sin(f*Math.PI)*H*.08;glyph(f===1?b.ch:pick("01#%@*+"),x,y,FS,gold)}if(p>=1){label("Happy New Year",W/2,H*.21,clamp(W/13,28,65),gold);lines("May this New Year bring you unlimited happiness, success,\ngood health and beautiful opportunities.\nMay every dream find its way, every challenge make you stronger,\nand every smile become a precious memory.",W/2,H*.72,clamp(W/55,12,17),20,rose);if(!frame.boom){burst(W/2,H*.45);launch(W*.18);launch(W*.82);frame.boom=true}if(elapsed>3800)sceneTo("portrait");}}
if(scene==="portrait"){let p=clamp(elapsed/1700,0,1);if(readyImage){let scale=Math.min(W*.84/photo.w,H*.64/photo.h);drawPhoto((W-photo.w*scale)/2,(H-photo.h*scale)/2,scale,p)}if(elapsed>3300)sceneTo("letter");}
if(scene==="letter")letterScene(elapsed);
if(scene==="finale"){label("Once again…",W/2,H*.12,clamp(W/18,22,42),gold);if(readyImage){let scale=Math.min(W*.72/photo.w,H*.40/photo.h);drawPhoto((W-photo.w*scale)/2,H*.48-photo.h*scale/2,scale,clamp(elapsed/1800,0,1),true)}let finaleLines=elapsed<4500?"Happy New Year 2027!\nLots of love, happiness and best wishes to all three of you.\nStay blessed, stay happy, and keep making beautiful memories together.":elapsed<9000?"Goodbye… and have an amazing year ahead!\nHappy New Year! ❤️":"Happy New Year 2027!\nLots of love, happiness and best wishes.\nStay blessed, stay happy, and keep making beautiful memories together.";lines(finaleLines,W/2,H*.76,clamp(W/48,13,19),22,rose);label("01 · 01 · 2027",W/2,H*.92,15,gold,mono);
if(now-lastLaunch>1200){launch();lastLaunch=now;}if(Math.random()<dt*10)floaters.push({x:Math.random()*W,y:H+10,born:now,ch:rnd(["♥","♥","♥","*","+"]),color:rnd([rose,gold,cream,lilac])});
for(let i=floaters.length-1;i>=0;i--){let f=floaters[i],age=(now-f.born)/1000;if(age>7){floaters.splice(i,1);continue}ctx.globalAlpha=1-age/7;glyph(f.ch,f.x+Math.sin(age*2)*18,f.y-age*H/7,FS,f.color)}ctx.globalAlpha=1;}
effects(dt);if(soundOn&&["open","portrait","letter","finale"].includes(scene))musicTick();
gc.clearRect(0,0,g.width,g.height);gc.drawImage(c,0,0,g.width,g.height);requestAnimationFrame(frame);}
window.addEventListener("resize",resize);resize();sceneTo("wait");
const params=new URLSearchParams(location.search);if(params.has("preview"))sceneTo("count");let jump=params.get("scene");if(["open","portrait","letter","finale"].includes(jump))sceneTo(jump);
requestAnimationFrame(frame);
})();
