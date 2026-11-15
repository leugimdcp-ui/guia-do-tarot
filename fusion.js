'use strict';
document.getElementById('footer-year').textContent=new Date().getFullYear();
const dialog=document.getElementById('image-dialog');
document.querySelectorAll('.zoom').forEach(button=>button.addEventListener('click',()=>{
  dialog.querySelector('img').src=button.dataset.image;
  dialog.querySelector('img').alt=button.querySelector('img').alt;
  document.getElementById('image-dialog-title').textContent=button.querySelector('img').alt;
  dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
const motion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-rail]').forEach(button=>button.addEventListener('click',()=>{
  const rail=document.getElementById(button.dataset.rail);
  rail.scrollBy({left:Number(button.dataset.direction)*(rail.firstElementChild.getBoundingClientRect().width+14),behavior:motion?'instant':'smooth'});
}));
const sticky=document.querySelector('.sticky-cta');
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{sticky.style.visibility=entries[0].isIntersecting?'hidden':'visible';},{threshold:.1}).observe(document.getElementById('precos'));
