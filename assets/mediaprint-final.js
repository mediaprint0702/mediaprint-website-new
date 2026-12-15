
(()=>{
 const slides=[...document.querySelectorAll('.mp-slide')];
 if(!slides.length)return;
 const dots=[...document.querySelectorAll('[data-mp-dot]')];
 let current=0,timer;
 function show(n){
  current=(n+slides.length)%slides.length;
  slides.forEach((s,i)=>s.classList.toggle('is-active',i===current));
  dots.forEach((d,i)=>{d.classList.toggle('is-active',i===current);d.setAttribute('aria-current',i===current?'true':'false')});
 }
 function next(){show(current+1)}
 function prev(){show(current-1)}
 function restart(){clearInterval(timer);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(next,6000)}
 document.querySelector('[data-mp-next]')?.addEventListener('click',()=>{next();restart()});
 document.querySelector('[data-mp-prev]')?.addEventListener('click',()=>{prev();restart()});
 dots.forEach(d=>d.addEventListener('click',()=>{show(Number(d.dataset.mpDot));restart()}));
 const slider=document.querySelector('.mp-banner-slider');
 let startX=0;
 slider?.addEventListener('touchstart',e=>{startX=e.touches[0].clientX},{passive:true});
 slider?.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>45){dx<0?next():prev();restart()}},{passive:true});
 show(0);restart();
})();
