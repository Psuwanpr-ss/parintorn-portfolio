(() => {
 const host=document.querySelector('.case-switch'), data=JSON.parse(document.querySelector('#case-model').textContent);
 const tabs=[...host.querySelectorAll('[role=tab]')], panels=[...host.querySelectorAll('[role=tabpanel]')];
 const positions=[0,0]; let selected=0;
 const slides=data.map(groups=>groups.flatMap((g,group)=>g.images.map((src,i)=>({...g,group,src,i}))));
 function render(direction){
  const panel=panels[direction], items=slides[direction], frame=items[positions[direction]];
  const image=panel.querySelector('img'), link=panel.querySelector('.case-art');
  if(image.getAttribute('src')!==frame.src) image.src=frame.src;
  image.alt=frame.label+' · artwork '+(frame.i+1); link.href=frame.src;
  panel.querySelector('figcaption h3').textContent=frame.label;
  panel.querySelector('figcaption p').textContent=frame.copy;
  panel.querySelector('.case-count').textContent=(positions[direction]+1)+' / '+items.length;
  for(const b of panel.querySelectorAll('[data-scene]'))b.setAttribute('aria-pressed',String(Number(b.dataset.scene)===frame.group));
  panel.querySelector('[data-step-case="-1"]').disabled=positions[direction]===0;
  panel.querySelector('[data-step-case="1"]').disabled=positions[direction]===items.length-1;
 }
 function choose(i,focus=false){
  selected=i;
  tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1;panels[j].hidden=i!==j;});
  render(i); if(focus)tabs[i].focus();
 }
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>choose(i));t.addEventListener('keydown',ev=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(ev.key)){ev.preventDefault();choose(ev.key==='Home'?0:ev.key==='End'?tabs.length-1:(selected+1)%tabs.length,true);}});});
 panels.forEach((p,i)=>{
  p.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>{positions[i]=slides[i].findIndex(x=>x.group===+b.dataset.scene);render(i);}));
  p.querySelectorAll('[data-step-case]').forEach(b=>b.addEventListener('click',()=>{const n=positions[i]+Number(b.dataset.stepCase);if(n>=0&&n<slides[i].length){positions[i]=n;render(i);}}));
 });
 choose(0);
})();