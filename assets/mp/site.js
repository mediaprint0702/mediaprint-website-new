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
// press sequence: puzzle pieces join, prints come out, then the name appears
const COLS=6,ROWS=5,tiles=[];
if($('#name')&&!RM){const box=$('#machine'),img=box.querySelector('img');
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const d=document.createElement('div'),n=r*COLS+c,rnd=k=>{const v=Math.sin((n+1)*k)*43758.5453;return v-Math.floor(v)};
    d.className='tile';d.style.cssText=`left:${c*100/COLS}%;top:${r*100/ROWS}%;width:${100/COLS+.15}%;height:${100/ROWS+.15}%;background-image:url(${img.getAttribute('src')});background-size:${COLS*100}% ${ROWS*100}%;background-position:${c*100/(COLS-1)}% ${r*100/(ROWS-1)}%`;
    box.appendChild(d);tiles.push({d,x:(rnd(12.9)-.5)*520,y:(rnd(78.2)-.5)*520,a:(rnd(37.7)-.5)*220,s:rnd(5.3)*.35})}}
function press(){if(RM)return;const r=name.getBoundingClientRect(),h=innerHeight,p=clamp(-r.top/(r.height-h));
  const box=$('#machine'),img=box.querySelector('img'),lead=clamp((h-r.top)/h)*.12;
  const build=clamp((p+lead)/.4),done=build>=1;img.style.opacity=done?1:0;
  tiles.forEach(t=>{const q=ease(clamp((build-t.s)/.65));t.d.style.display=done?'none':'block';t.d.style.opacity=.15+.85*q;t.d.style.transform=`translate(${t.x*(1-q)}%,${t.y*(1-q)}%) rotate(${t.a*(1-q)}deg)`});
  const rig=$('#rig'),W=rig.clientWidth,H=rig.clientHeight,sheets=$$('.sheet');
  sheets.forEach((el,i)=>{const q=clamp((p-.4-i*.055)/.13),out=ease(clamp(q/.4)),fall=ease(clamp((q-.4)/.6)),sw=el.offsetWidth,sh=el.offsetHeight;
    const x0=W*.22,y0=H*.42,x1=W*.02,y1=H*.40,x2=W*(.02+i*.182),y2=H*.80+Math.abs(i-2)*H*.025;
    const x=x0+(x1-x0)*out+(x2-x1)*fall,y=y0+(y1-y0)*out+(y2-y0-(y1-y0))*fall-Math.sin(fall*Math.PI)*H*.12;
    el.style.opacity=clamp(q*6);el.style.transform=`translate(${x}px,${y}px) rotate(${-8*out*(1-fall)+(i-2)*5*fall}deg) scale(${.4+.6*out})`;el.style.zIndex=i+1});
  const w=ease(clamp((p-.74)/.16));$('#word').style.opacity=w;$('#word').style.transform=`translateY(${(1-w)*60}px) scale(${.92+.08*w})`;$('#tag').style.opacity=clamp((p-.86)/.08)}
let lenis=null;
if(!RM&&window.Lenis){lenis=new Lenis({lerp:.09});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
const hd=$('header'),bar=$('#bar'),name=$('#name'),story=$('#story'),panels=$$('.panel'),hcon=$('.hero .hcon');
const frame=()=>{const y=scrollY,h=innerHeight;hd.classList.toggle('solid',y>60);
  const busy=[name,story,$('footer'),$('#enquiry')].some(s=>{if(!s)return false;const r=s.getBoundingClientRect();return r.top<h*.6&&r.bottom>h*.4});
  if(bar){const on=y>h&&!busy;bar.classList.toggle('on',on)}
  if(RM)return;
  if(hcon){const p=clamp(y/h);hcon.style.transform=`translateY(${-p*14}vh)`;hcon.style.opacity=1-p*1.4}
  if(name)press();
  if(story){const r=story.getBoundingClientRect(),p=clamp(-r.top/(r.height-h)),seg=p*(panels.length-1);
    const Q=panels.map((_,i)=>i?clamp((seg-i+.75)*2):1);panels.forEach((el,i)=>{if(i)el.style.clipPath=`inset(0 0 0 ${(1-ease(Q[i]))*100}%)`;el.querySelector(".cap").style.opacity=(i?clamp((Q[i]-.6)/.4):1)*(i<panels.length-1?1-clamp(Q[i+1]/.3):1)});$('.sline').style.transform=`scaleX(${p})`}
};
addEventListener('scroll',frame,{passive:true});addEventListener('resize',frame);frame();
})();
