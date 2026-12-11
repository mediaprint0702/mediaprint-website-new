(() => {const intro=document.getElementById('intro');if(intro){let done=false;const finish=()=>{if(done)return;done=true;intro.classList.add('leave');setTimeout(()=>intro.remove(),900)};document.getElementById('skipIntro')?.addEventListener('click',finish);setTimeout(finish,4500);if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(finish,700)}const toggle=document.getElementById('menuToggle');toggle?.addEventListener('click',()=>document.getElementById('nav')?.classList.toggle('open'));const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();})();
// v6 unified portfolio slider: arrows, trackpad/touch scrolling, progress and responsive cards
(() => {
  const viewport=document.getElementById('galleryViewport');
  const track=document.getElementById('galleryTrack');
  if(!viewport||!track)return;
  const slides=[...track.querySelectorAll('.gallery-slide')];
  const prev=document.getElementById('galleryPrev');
  const next=document.getElementById('galleryNext');
  const count=document.getElementById('galleryCount');
  const progress=document.getElementById('galleryProgress');
  let index=0;
  const step=()=>{const s=slides[0];return s ? s.getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap||0) : 0};
  const visible=()=>Math.max(1,Math.floor((viewport.clientWidth+parseFloat(getComputedStyle(track).gap||0))/step()));
  const maxIndex=()=>Math.max(0,slides.length-visible());
  function update(){
    index=Math.max(0,Math.min(index,maxIndex()));
    track.style.transform=`translate3d(${-index*step()}px,0,0)`;
    if(count)count.textContent=`${String(index+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    if(progress)progress.style.width=`${((index+visible())/slides.length)*100}%`;
    if(prev)prev.disabled=index===0;
    if(next)next.disabled=index>=maxIndex();
  }
  prev?.addEventListener('click',()=>{index-=1;update()});
  next?.addEventListener('click',()=>{index+=1;update()});
  viewport.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){index+=1;update()}if(e.key==='ArrowLeft'){index-=1;update()}});
  viewport.setAttribute('tabindex','0');
  let startX=0, dragging=false;
  viewport.addEventListener('pointerdown',e=>{startX=e.clientX;dragging=true});
  viewport.addEventListener('pointerup',e=>{if(!dragging)return;const dx=e.clientX-startX;if(Math.abs(dx)>45){index+=dx<0?1:-1;update()}dragging=false});
  viewport.addEventListener('pointercancel',()=>dragging=false);
  window.addEventListener('resize',update,{passive:true});
  update();
})();
