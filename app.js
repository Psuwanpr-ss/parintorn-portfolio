const toggle=document.querySelector('#menubtn'), menu=document.querySelector('#sidenav')
toggle?.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))})
const d=document.querySelector('#lightbox'), photo=d.querySelector('img');
let items=[],idx=0
function show(step=0){idx=(idx+step+items.length)%items.length;photo.src=items[idx].src;photo.alt=items[idx].alt;d.querySelector('[data-count]').textContent=(idx+1)+' / '+items.length;for(const b of d.querySelectorAll('[data-step]'))b.hidden=items.length<2}
document.querySelectorAll('.gallery button').forEach(b=>b.addEventListener('click',()=>{items=[...b.closest('.gallery').querySelectorAll('img')];idx=items.indexOf(b.querySelector('img'));show();d.showModal()}))
d.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>show(+b.dataset.step)))
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(-1);if(e.key==='ArrowRight')show(1)})
d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})
