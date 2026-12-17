(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v)=>Math.max(0,Math.min(1,v)),ease=t=>1-Math.pow(1-t,3);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv,.rvi').forEach(e=>RM?e.classList.add('shown'):io.observe(e));
// counting numbers
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;so.unobserve(e.target);const b=e.target,n=+b.dataset.n,t0=performance.now();
  const step=t=>{const q=clamp((t-t0)/1800);b.textContent=Math.round(n*ease(q))+(b.dataset.s||'');if(q<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
if(!RM)$$('[data-n]').forEach(b=>so.observe(b));
// client logos: a file added to assets/client-logos replaces the text name automatically
$$('[data-logo]').forEach(box=>{const exts=['svg','png','jpg','webp'];const tryOne=i=>{if(i>=exts.length)return;const img=new Image();img.alt=box.textContent.trim();
  img.onload=()=>box.replaceChildren(img);img.onerror=()=>tryOne(i+1);img.src=`assets/client-logos/${box.dataset.logo}.${exts[i]}`};tryOne(0)});
// videos
$$('.vid').forEach(v=>{const m=v.querySelector('video'),b=v.querySelector('button');
  const set=on=>{if(on){m.play().catch(()=>{})}else m.pause()};
  m.onplay=()=>b.textContent='PAUSE';m.onpause=()=>b.textContent='PLAY';
  v.onclick=()=>set(m.paused);v.onpointerenter=e=>{if(e.pointerType==='mouse')set(true)};v.onpointerleave=e=>{if(e.pointerType==='mouse')set(false)}});
// banner gallery
const strip=$('#strip');
if(strip){$$('[data-go]').forEach(b=>b.onclick=()=>strip.scrollBy({left:+b.dataset.go*strip.clientWidth*.8,behavior:'smooth'}));
  const lb=$('#lb');$$('#strip button').forEach(b=>b.onclick=()=>{lb.querySelector('img').src=b.querySelector('img').src;lb.classList.add('on')});
  lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')})}
// enquiry forms open WhatsApp with the details filled in
$$('form[data-wa]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const lines=['Hello MediaPrint, I would like a printing quote.'];
  new FormData(f).forEach((v,k)=>{if(String(v).trim())lines.push(k+': '+v)});
  location.href='https://wa.me/916304504191?text='+encodeURIComponent(lines.join('\n'))});
const map=$('.mapbox svg');if(map){const full=map.getAttribute('viewBox'),mq=matchMedia('(max-width:700px)'),fit=()=>map.setAttribute('viewBox',mq.matches?map.dataset.mobile:full);mq.addEventListener('change',fit);fit()}
let lenis=null;
if(!RM&&window.Lenis){lenis=new Lenis({lerp:.09});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
const hd=$('header'),bar=$('#bar'),name=$('#name'),story=$('#story'),panels=$$('.panel'),hcon=$('.hero .hcon');
const frame=()=>{const y=scrollY,h=innerHeight;hd.classList.toggle('solid',y>60);
  const busy=[name,story,$('footer'),$('#enquiry')].some(s=>{if(!s)return false;const r=s.getBoundingClientRect();return r.top<h*.6&&r.bottom>h*.4});
  if(bar){const on=y>h&&!busy;bar.classList.toggle('on',on)}
  if(RM)return;
  if(hcon){const p=clamp(y/h);hcon.style.transform=`translateY(${-p*14}vh)`;hcon.style.opacity=1-p*1.4}
  if(name){const r=name.getBoundingClientRect(),p=clamp(-r.top/(r.height-h));const q=ease(clamp(p/.65));
    $('#word').style.transform=`translateY(${(1-q)*48}vh)`;$('#machine').style.transform=`translateX(-50%) scale(${1.08-.08*q})`;$('#tag').style.opacity=clamp((p-.45)/.25)}
  if(story){const r=story.getBoundingClientRect(),p=clamp(-r.top/(r.height-h)),seg=p*(panels.length-1);
    const Q=panels.map((_,i)=>i?clamp((seg-i+.75)*2):1);panels.forEach((el,i)=>{if(i)el.style.clipPath=`inset(0 0 0 ${(1-ease(Q[i]))*100}%)`;el.querySelector(".cap").style.opacity=(i?clamp((Q[i]-.6)/.4):1)*(i<panels.length-1?1-clamp(Q[i+1]/.3):1)});$('.sline').style.transform=`scaleX(${p})`}
};
addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);frame();
})();
