(()=>{
const pan=document.getElementById("pan"),tabs=[...document.querySelectorAll("[role=tab]")];
const pick=i=>{const z=ZAN[i];tabs.forEach((t,j)=>{t.setAttribute("aria-selected",i===j);t.tabIndex=i===j?0:-1});pan.setAttribute("aria-labelledby","t"+i);pan.style.cssText=tabs[i].style.cssText;const m=pan.querySelector("img");m.src="assets/"+z.i+".webp";m.alt=z.a;pan.querySelector("p").textContent=z.t;const r=document.querySelector(`#forma [value="${z.n}"]`);r.checked=true;dvoe();upd()};
const f=document.getElementById("forma"),puz=document.getElementById("puz"),ot=document.getElementById("otpr");
const dvoe=()=>{if(f.f.value==="Гончарное свидание"&&+f.n.value<2)f.n.value=2};
function upd(){const n=Math.max(1,Math.min(40,+f.n.value||1)),w=n%10>1&&n%10<5&&(n<12||n>14)?"человека":"человек",t=`Здравствуйте! Хочу записаться: ${f.f.value.toLowerCase()}. Удобно ${f.k.value}, ${n===1?"один человек":"нас "+n+" "+w}. Какие есть свободные места?`;puz.textContent=t;}
ot.addEventListener("click",()=>{navigator.clipboard?.writeText(puz.textContent).catch(()=>{})});
tabs.forEach((t,i)=>{t.tabIndex=i?-1:0;t.addEventListener("click",()=>pick(i));t.addEventListener("keydown",e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const j=(i+d+tabs.length)%tabs.length;pick(j);tabs[j].focus()})});
f.addEventListener("input",e=>{if(e.target.name==="f")dvoe();upd()});f.addEventListener("submit",e=>e.preventDefault());upd();
const l=document.querySelector(".lenta"),s=()=>l.classList.toggle("stop");l.addEventListener("click",s);l.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();s()}});new IntersectionObserver(e=>l.classList.toggle("off",!e[0].isIntersecting)).observe(l);
for(const e of["contextmenu","dragstart","copy","cut"])document.addEventListener(e,v=>v.preventDefault());document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&["KeyC","KeyX","KeyS","KeyU","KeyA"].includes(e.code)&&e.target.tagName!=="INPUT")e.preventDefault()});
})();
