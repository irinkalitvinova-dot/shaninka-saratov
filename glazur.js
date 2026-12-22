/* Первый экран: глина на круге сверху, по ней от середины растекается глазурь. Мышь закручивает. */
(()=>{
const cv=document.getElementById("glaz"),sec=cv.parentElement,gl=cv.getContext("webgl",{antialias:false,alpha:false});
if(!gl){sec.classList.add("bez");return}
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const F=`precision highp float;uniform vec2 S,C,M;uniform float U,T,R,W;
float h(vec3 p){p=fract(p*.3183+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n(p)*.52+n(p*2.03+3.1)*.27+n(p*4.1+7.7)*.14+n(p*8.3+1.3)*.07;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
/* x толщина глазури, y рисунок, z высота */
vec3 pole(vec2 p){vec2 d=p-M;p=M+rot(W*1.5*exp(-dot(d,d)*5.))*d;float r=length(p)+1e-4;vec2 u=rot(T*.13+r*.75)*(p/r);
float w=fb(vec3(u*1.7,r*1.5-T*.045));float s=fb(vec3(u*3.3+w*1.1,r*1.05-T*.07+w*1.3));
float e=R+(w-.5)*.75+(s-.5)*.55-r;float th=smoothstep(0.,.34,e);
float ring=sin(r*46.+w*3.)*.5+sin(r*19.-w*2.)*.5;
return vec3(e,s+(w-.5)*.55,ring*mix(.0075,.0022,th)+th*.05+(s*.085+w*.05)*th);}
void main(){vec2 p=(vec2(gl_FragCoord.x,S.y-gl_FragCoord.y)-C)/U;vec3 a=pole(p);float q=.011;
vec3 N=normalize(vec3((a.z-pole(p+vec2(q,0)).z)/q,(a.z-pole(p+vec2(0,q)).z)/q,.62));
float r=length(p),v=a.y;
vec3 L=normalize(vec3(-.55,-.62,.62));float df=max(0.,dot(N,L)),sp=max(0.,dot(N,normalize(L+vec3(0,0,1))));
vec3 clay=mix(vec3(.86,.80,.70),vec3(1.,.985,.95),smoothstep(.22,.86,df+.05*(fb(vec3(p*5.,2.))-.5)));
vec3 g=mix(vec3(.02,.13,.40),vec3(.02,.36,.62),smoothstep(.26,.42,v));
g=mix(g,vec3(.05,.62,.68),smoothstep(.40,.53,v));g=mix(g,vec3(.62,.88,.78),smoothstep(.54,.64,v));
g=mix(g,vec3(.98,.70,.25),smoothstep(.62,.72,v));g=mix(g,vec3(.90,.36,.20),smoothstep(.74,.86,v));
g*=1.-.35*exp(-r*r*5.);
float k=smoothstep(.0,.035,a.x),edge=smoothstep(.0,.05,a.x)*(1.-smoothstep(.05,.24,a.x));
g=mix(g,vec3(.93,.55,.20),edge*.75);
vec3 col=g*(.52+.72*df)+pow(sp,70.)*.95+pow(sp,14.)*.13;
clay=mix(clay,vec3(.55,.42,.30),.40*smoothstep(-.10,0.,a.x)*(1.-k));
gl_FragColor=vec4(pow(mix(clay,col,k),vec3(.94)),1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){sec.classList.add("bez");return}
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,"a");gl.vertexAttribPointer(gl.getAttribLocation(pr,"a"),2,gl.FLOAT,false,0,0);
const u=n=>gl.getUniformLocation(pr,n),I=Object.fromEntries([..."SCMUTRW"].map(k=>[k,u(k)]));
let k=1,w=0,h=0,cx=0,cy=0,un=1,mx=9,my=9,tx=9,ty=9,W=0,Wt=0,t=+(new URLSearchParams(location.search).get("t")||0),last=0,raf=0,vis=true,slow=0;
let q=1;
function size(){w=sec.clientWidth;h=sec.clientHeight;k=Math.min(q*Math.min(devicePixelRatio,1.5),700/w);cv.width=w*k;cv.height=h*k;cx=w/2;cy=h/2;un=w*.335;gl.viewport(0,0,cv.width,cv.height)}
function draw(){gl.uniform2f(I.S,cv.width,cv.height);gl.uniform2f(I.C,cx*k,cy*k);gl.uniform2f(I.M,mx,my);gl.uniform1f(I.U,un*k);gl.uniform1f(I.T,t+20);const e=1-Math.exp(-t*.75);gl.uniform1f(I.R,still?1.12:.12+1.0*e+.06*Math.sin(t*.35));gl.uniform1f(I.W,W);gl.drawArrays(gl.TRIANGLES,0,3)}
function tick(n){raf=0;const d=Math.min(.06,(n-last)/1000||.016);if(n-last<28){raf=requestAnimationFrame(tick);return}
if(d>.055&&++slow>25&&q>.45){q-=.15;slow=0;size()}last=n;t+=d;mx+=(tx-mx)*.12;my+=(ty-my)*.12;W+=(Wt-W)*.06;Wt*=.97;draw();if(vis)raf=requestAnimationFrame(tick)}
sec.addEventListener("pointermove",e=>{const b=cv.getBoundingClientRect(),x=(e.clientX-b.left-cx)/un,y=(e.clientY-b.top-cy)/un;if(mx>8){mx=x;my=y}Wt=Math.min(1.5,Wt+Math.hypot(x-tx>8?0:x-tx,y-ty>8?0:y-ty)*.7);tx=x;ty=y});
size();addEventListener("resize",()=>{size();draw()});draw();
if(!still)new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(tick)}).observe(cv);
})();
