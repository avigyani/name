const menuBtn=document.getElementById('menuBtn'),sidebar=document.getElementById('sidebar'),menuOverlay=document.getElementById('menuOverlay');
function toggleMenu(open){sidebar.classList.toggle('open',open);menuOverlay.classList.toggle('show',open);menuBtn.setAttribute('aria-expanded',open)}
menuBtn.addEventListener('click',()=>toggleMenu(!sidebar.classList.contains('open')));
menuOverlay.addEventListener('click',()=>toggleMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
