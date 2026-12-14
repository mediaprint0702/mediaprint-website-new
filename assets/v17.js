(()=>{
 const intro=document.getElementById('mpIntro');
 if(intro){let done=false;const finish=()=>{if(done)return;done=true;intro.classList.add('is-leaving');setTimeout(()=>intro.remove(),900)};document.getElementById('mpIntroSkip')?.addEventListener('click',finish);setTimeout(finish,4300);if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)finish();}
 const toggle=document.getElementById('menuToggle');toggle?.addEventListener('click',()=>document.getElementById('nav')?.classList.toggle('open'));
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 document.querySelectorAll('.hover-video').forEach(v=>{const card=v.closest('.mp-video-card');const play=card?.querySelector('.video-play');const start=()=>{v.muted=true;v.play().catch(()=>{});};const stop=()=>{if(!v.classList.contains('brand-film')){v.pause();v.currentTime=0;}};if(card){card.addEventListener('mouseenter',start);card.addEventListener('mouseleave',stop);card.addEventListener('focusin',start);card.addEventListener('focusout',stop);play?.addEventListener('click',()=>{if(v.paused)start();else v.pause();});card.addEventListener('touchstart',()=>{if(v.paused)start();},{passive:true});}else if(v.classList.contains('brand-film')){v.addEventListener('mouseenter',()=>v.play().catch(()=>{}));}});
})();
