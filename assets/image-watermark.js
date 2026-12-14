document.addEventListener('DOMContentLoaded',()=>{
 const selectors=['.v12-feature img','.v12-product-strip article img','.v12-catalogue-grid article img','.v12-signage-image img','.v12-work-grid a img'];
 document.querySelectorAll(selectors.join(',')).forEach(img=>{
   if(img.closest('.mp-watermarked-image')) return;
   const parent=img.parentElement;
   if(parent.classList.contains('v12-feature')){
     const mark=document.createElement('span'); mark.className='mp-photo-watermark'; mark.textContent='MEDIAPRINT'; parent.appendChild(mark); return;
   }
   const wrap=document.createElement('span'); wrap.className='mp-watermarked-image';
   img.parentNode.insertBefore(wrap,img); wrap.appendChild(img);
   const mark=document.createElement('span'); mark.className='mp-photo-watermark'; mark.textContent='MEDIAPRINT'; wrap.appendChild(mark);
 });
});