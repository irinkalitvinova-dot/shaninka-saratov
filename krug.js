/* Гончарный круг: глина – тело вращения, стенку тянут пальцем, потом глазурь и печь. */
(()=>{
const cv=document.getElementById("krug"),c=cv.getContext("2d"),st=document.querySelector(".hg"),W=420,H=430,S=2,CX=210,BY=322,TL=.2,N=48;
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,small=matchMedia("(max-width:860px)").matches,Q=small?1:1.5;
const $=i=>document.getElementById(i),sovet=$("sovet");
const forms={vaza:[182,t=>43+36*Math.sin(t*2.8)-9*t+(t>.84?(t-.84)*105:0)]};
let P=new Float32Array(N+1),h=182,spin=0,vel=1,heat=0,done=0,rez=0,kist=.55,vis=true,raf=0,stage="lepka",target=null;
const G=[["Васильковая",[38,88,150],[112,168,206]],["Бирюзовая",[18,104,112],[126,190,170]],["Мятно-зелёная",[60,112,58],[166,190,116]],["Медовая",[176,92,24],[238,182,88]],["Ягодная",[128,30,54],[214,108,112]]];let g=0;
const NW=256,NH=128,noise=new Float32Array(NW*NH);{let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(const [a,b,k] of [[8,6,.5],[16,14,.28],[48,40,.22]]){const m=Float32Array.from({length:a*(b+1)},r);for(let y=0;y<NH;y++)for(let x=0;x<NW;x++){const u=x/NW*a,v=y/NH*b,i=u|0,j=v|0,f=u-i,q=v-j,F=f*f*(3-2*f),K=q*q*(3-2*q),A=m[j*a+i],B=m[j*a+(i+1)%a],C=m[(j+1)*a+i],D=m[(j+1)*a+(i+1)%a];noise[y*NW+x]+=k*((A+(B-A)*F)*(1-K)+(C+(D-C)*F)*K)}}}
const set=k=>{const [a,f]=forms[k];target={h:a,p:Float32Array.from({length:N+1},(_,i)=>f(i/N))};if(reduce||!raf){h=a;P.set(target.p);target=null}};
const R=v=>{v=v<0?0:v>1?N:v*N;const i=v|0;return i>=N?P[N]:P[i]+(P[i+1]-P[i])*(v-i)};
const off=document.createElement("canvas"),oc=off.getContext("2d");off.width=W*Q;off.height=H*Q;const im=oc.createImageData(off.width,off.height),D=im.data,A=new Float32Array(1024);for(let i=0;i<1024;i++)A[i]=Math.asin(i/1023);
const mix=(a,b,k)=>a+(b-a)*k;
function telo(){D.fill(0);const w=off.width,top=Math.max(0,((BY-h)*Q-4)|0),bot=Math.min(off.height-1,((BY+P[0]*TL)*Q+3)|0),glazed=stage!=="lepka",C=G[g];let mx=0;for(const r of P)if(r>mx)mx=r;const x0=Math.max(0,((CX-mx)*Q-2)|0),x1=Math.min(w-1,((CX+mx)*Q+2)|0);
for(let y=top;y<=bot;y++){const Y=y/Q;for(let x=x0;x<=x1;x++){const X=x/Q-CX;let v=(BY-Y)/h,r=R(v),s=0,ok=true;for(let k=0;k<3;k++){const q=X/r;if(q>=1||q<=-1){if(k<2&&v<0){v=.02;r=R(v);continue}ok=false;break}s=Math.sqrt(1-q*q);v=(BY-Y+s*r*TL)/h;r=R(v)}
if(!ok||v>1||v<0||X>=r||X<=-r)continue;const q=X/r;s=Math.sqrt(1-q*q);
const th=(q<0?-A[(-q*1023)|0]:A[(q*1023)|0])+spin,sl=-(R(v+.03)-R(v-.03))/(.06*h),l=1/Math.sqrt(1+sl*sl),nx=q*l,ny=sl*l,nz=s*l;
const u=((th/6.2832*NW)%NW+NW)%NW|0,n=noise[Math.min(NH-1,(v*NH)|0)*NW+u];
let df=.38+.78*Math.max(0,-nx*.5+ny*.42+nz*.75),R0=206,G0=189,B0=170,gl=.3;const br=.955+.05*Math.sin(v*h*.55+th)+(n-.5)*.1;
if(glazed){const ed=.13+.05*(n-.5)+.018*Math.sin(th*5),raw=done?[196,150,112]:[216,170,140];R0=raw[0];G0=raw[1];B0=raw[2];gl=.04;
if(v>ed){let k=Math.min(1,Math.max(0,(n-.32)*2.3+(v-.5)*.35));let a=C[1],b=C[2];if(!done){k=.55+.25*(n-.5);R0=mix(mix(a[0],b[0],k),232,.42);G0=mix(mix(a[1],b[1],k),226,.42);B0=mix(mix(a[2],b[2],k),220,.42)}else{R0=mix(a[0],b[0],k);G0=mix(a[1],b[1],k);B0=mix(a[2],b[2],k);if(v>.955){const e=(v-.955)*14;R0=mix(R0,150,e);G0=mix(G0,96,e);B0=mix(B0,58,e)}if(v<ed+.025){R0*=.72;G0*=.72;B0*=.72}gl=1}}}
let sp=Math.max(0,-nx*.42+ny*.36+nz*.83);sp=sp*sp;sp=sp*sp;sp=sp*sp;const sp2=sp*sp*sp*sp;let L=df*br*(1-.28*q*q*q*q);
let rr=R0*L+gl*(sp*26+sp2*150),gg=G0*L+gl*(sp*26+sp2*150),bb=B0*L+gl*(sp*26+sp2*146);
if(heat>0){const e=heat*(.72+.5*(n-.3)+.25*s);rr=mix(rr,255,Math.min(1,e));gg=mix(gg,120+90*heat*s,Math.min(1,e*.95));bb=mix(bb,30+50*heat*s,Math.min(1,e))}
const i=(y*w+x)*4;D[i]=rr;D[i+1]=gg;D[i+2]=bb;D[i+3]=255*Math.min(1,(r-Math.abs(X))*Q*.8)}}
oc.putImageData(im,0,0)}
const el=(x,y,a,b,f)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=f;c.fill()};
const rgb=(a,k=1)=>`rgb(${a.map(x=>Math.min(255,x*k)|0)})`;
/* букет в готовой вазе, цвета росписи на стене */
function buket(y,r){const st=[[-52,74,"#e8743c","#f9c06a",13],[46,86,"#d9486a","#f7b7a8",12],[-6,112,"#f3a93b","#fbe08e",15],[-26,40,"#7fb0c9","#fff3cf",9],[24,46,"#f3a93b","#fbe08e",9]],k=Math.min(1,(r-10)/42);c.save();c.lineCap="round";
st.forEach((f,i)=>{const g=Math.max(0,Math.min(1,fl*1.5-i*.1)),e=1-Math.pow(1-g,3);if(!e)return;const x0=CX+f[0]*.28*k,x1=CX+f[0]*(.5+.5*e),y1=y+4-f[1]*e,mx=CX+f[0]*.35,my=y-f[1]*.55*e;
c.strokeStyle="#4b7d2f";c.lineWidth=3;c.beginPath();c.moveTo(x0,y+r*TL*.4);c.quadraticCurveTo(mx,my,x1,y1);c.stroke();
for(const s of[-1,1]){const lx=(x0+2*mx+x1)/4,ly=(y+2*my+y1)/4+(s>0?6:-5),a=s*(.75)-1.57,L=25*e;c.save();c.translate(lx,ly);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.5,-L*.36,L,0);c.quadraticCurveTo(L*.5,L*.36,0,0);c.fillStyle=i%2?"#8fae45":"#6f9b3a";c.fill();c.strokeStyle="#3d6b28";c.lineWidth=1.2;c.stroke();c.restore()}});
st.forEach((f,i)=>{const g=Math.max(0,Math.min(1,fl*1.7-.55-i*.05)),R=f[4]*(1-Math.pow(1-g,3)),e=1-Math.pow(1-Math.max(0,Math.min(1,fl*1.5-i*.1)),3);if(R<.5)return;c.save();c.translate(CX+f[0]*(.5+.5*e),y+4-f[1]*e);c.rotate(i*.7);
for(let j=0;j<7;j++){c.rotate(6.2832/7);c.beginPath();c.ellipse(0,-R*.85,R*.42,R*.72,0,0,7);c.fillStyle=f[2];c.fill();c.strokeStyle="#5b2a2240";c.lineWidth=1;c.stroke()}
c.beginPath();c.arc(0,0,R*.46,0,7);c.fillStyle=f[3];c.fill();c.restore()});c.restore()}
function draw(){c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,W,H);
let k=c.createLinearGradient(70,0,350,0);k.addColorStop(0,"#4a1c12");k.addColorStop(.25,"#8c3c20");k.addColorStop(.6,"#6d2a17");k.addColorStop(1,"#38130d");c.fillStyle=k;c.beginPath();c.moveTo(52,350);c.lineTo(368,350);c.lineTo(350,430);c.lineTo(70,430);c.fill();
el(CX,346,192,46,"#1d2b36");el(CX,341,188,43,"#34444f");el(CX,343,180,38,"#22313c");
el(CX,336,158,33,"#6f767a");k=c.createLinearGradient(52,0,368,0);["#8d9498","#e9ecec","#a9b0b3","#f3f4f3","#969da1"].forEach((x,i)=>k.addColorStop(i/4,x));el(CX,330,158,33,k);
c.strokeStyle="#6b737755";c.lineWidth=1;for(let i=1;i<7;i++){c.beginPath();c.ellipse(CX,330,158-i*15,33-i*3.1,0,0,7);c.stroke()}
if(!glad()){c.strokeStyle="#ffffff90";c.lineWidth=3;for(let i=0;i<2;i++){c.beginPath();c.ellipse(CX,330,146,30,0,spin+i*3.14,spin+i*3.14+.5);c.stroke()}}
el(CX+10,BY+8,P[0]+22,(P[0]+22)*TL,"#4a3a3a66");
if(heat>0){k=c.createRadialGradient(CX,BY-h/2,20,CX,BY-h/2,205);k.addColorStop(0,`rgba(255,150,40,${.75*heat})`);k.addColorStop(1,"rgba(255,110,20,0)");c.fillStyle=k;c.fillRect(0,0,W,H)}
const r=P[N],y=BY-h,ig=stage!=="lepka",ic=ig?(done?G[g][2]:G[g][2].map(v=>mix(v,228,.4))):[190,172,152];let q=heat?ic.map((v,i)=>mix(v,[255,150,50][i],heat)):ic;
el(CX,y,r,r*TL,rgb(q,1.1));k=c.createLinearGradient(CX-r,0,CX+r,0);k.addColorStop(0,rgb(q,.48));k.addColorStop(.55,rgb(q,.72));k.addColorStop(1,rgb(q,.98));el(CX,y+1.5,Math.max(4,r-6),Math.max(1,(r-6)*TL),k);
if(stage==="gotovo"&&fl>0)buket(y,r);
telo();c.drawImage(off,0,0,W,H);
c.lineWidth=2.2;c.strokeStyle=rgb(q,1.22);c.beginPath();c.ellipse(CX,y,r-1.6,(r-1.6)*TL,0,0,7);c.stroke();
if(stage==="lepka"&&!drag){const yy=BY-h*kist+10,x=R(kist)+15;c.globalAlpha=trog?.35:.95;c.strokeStyle="#c9551f";c.fillStyle="#c9551f";c.lineWidth=3.5;for(const s of [-1,1]){c.beginPath();c.moveTo(CX+s*x,yy);c.lineTo(CX+s*(x+26),yy);c.stroke();c.beginPath();c.moveTo(CX+s*(x+36),yy);c.lineTo(CX+s*(x+25),yy-7);c.lineTo(CX+s*(x+25),yy+7);c.fill()}c.globalAlpha=1}}
const glad=()=>stage!=="lepka";let drag=null,trog=false,t0=0,tf=0;
function tick(t){raf=0;const dt=Math.min(.05,(t-t0)/1000||.016);t0=t;
if(target){const e=1-Math.exp(-dt*8);h+=(target.h-h)*e;let m=Math.abs(target.h-h);for(let i=0;i<=N;i++){P[i]+=(target.p[i]-P[i])*e;m=Math.max(m,Math.abs(target.p[i]-P[i]))}if(m<.4)target=null}
vel+=((stage==="lepka"?1:0)-vel)*Math.min(1,dt*3);spin+=dt*5.2*vel;
if(stage==="ogon"){tf+=dt;heat=tf<1.3?tf/1.3:Math.max(0,1-(tf-1.7)/1.5);if(tf<=1.7&&tf>1.3)heat=1;if(tf>1.5)done=1;if(tf>3.2){heat=0;go("gotovo")}}
if(stage==="gotovo"&&fl<1)fl=Math.min(1,fl+dt/1.6);
draw();if(vis&&!reduce&&(fl<1&&stage==="gotovo"||stage==="lepka"||stage==="ogon"||vel>.01||target))raf=requestAnimationFrame(tick)}
const wake=()=>{if(reduce){draw();return}if(!raf&&vis){t0=performance.now();raf=requestAnimationFrame(tick)}};
let fl=0;
function go(s){fl=reduce?1:0;stage=s;st.dataset.stage=s;
if(s==="lepka"){done=heat=0;sovet.textContent="Шаг 1. Потяните глину в сторону, ваза меняет форму"}
if(s==="cvet")sovet.textContent="Шаг 2. Выберите цвет глазури. До печи он бледный";
if(s==="ogon"){tf=0;sovet.textContent="Шаг 3. Ваза в печи, цвет просыпается…";if(reduce){done=1;go("gotovo");return}}
if(s==="gotovo"){sovet.textContent="Готово! Сделайте такую у нас и заберите домой";$("takuyu").href="https://t.me/shaninka_64?text="+encodeURIComponent(`Здравствуйте! На вашем сайте у меня получилась ваза, глазурь ${G[g][0].toLowerCase()}. Хочу сделать такую в мастерской. Когда можно прийти?`)}wake()}
const pos=e=>{const b=cv.getBoundingClientRect(),k=Math.min(b.width/W,b.height/H);return[(e.clientX-b.left-b.width/2)/k,(e.clientY-b.top-(b.height-H*k))/k]};
const tyan=(v,to,f)=>{for(let i=0;i<=N;i++){const d=(i/N-v)/.17;P[i]=Math.max(24,Math.min(132,P[i]+(to-P[i])*Math.exp(-d*d)*f))}};
cv.addEventListener("pointerdown",e=>{if(stage!=="lepka")return;const [x,y]=pos(e),v=(BY-y+6)/h;if(v<-.12||v>1.2)return;drag={off:Math.abs(x)-R(v)};trog=true;target=null;cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",e=>{if(!drag)return;const [x,y]=pos(e),v=Math.max(0,Math.min(1,(BY-y+6)/h));kist=v;tyan(v,Math.abs(x)-drag.off,.5);wake()});
for(const n of ["pointerup","pointercancel","lostpointercapture"])cv.addEventListener(n,()=>{drag=null;wake()});
cv.addEventListener("keydown",e=>{if(stage!=="lepka")return;const k=e.key;if(!k.startsWith("Arrow"))return;e.preventDefault();target=null;if(k==="ArrowUp")kist=Math.min(1,kist+.08);if(k==="ArrowDown")kist=Math.max(0,kist-.08);if(k==="ArrowRight")tyan(kist,R(kist)+7,1);if(k==="ArrowLeft")tyan(kist,R(kist)-7,1);wake()});
const box=document.querySelector(".cveta");G.forEach((x,i)=>{const b=document.createElement("button");b.type="button";b.title=x[0];b.setAttribute("aria-label",x[0]);b.setAttribute("aria-pressed",i===g);b.style.background=`linear-gradient(145deg,${rgb(x[2])},${rgb(x[1])})`;b.onclick=()=>{g=i;[...box.children].forEach((q,j)=>q.setAttribute("aria-pressed",i===j));go("cvet")};box.append(b)});
$("dalshe").onclick=()=>go("cvet");$("vpech").onclick=()=>go("ogon");$("zanovo").onclick=()=>{go("lepka");set("vaza");wake()};
{const [a,f]=forms.vaza;h=a;for(let i=0;i<=N;i++)P[i]=f(i/N)}
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)wake();else{cancelAnimationFrame(raf);raf=0}}).observe(cv);wake();
})();
