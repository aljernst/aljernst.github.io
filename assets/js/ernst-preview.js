(() => {
 for (const row of document.querySelectorAll('.ae-row')) {
  const btn=row.querySelector('.ae-toggle'), box=row.querySelector('.ae-preview');
  if(!btn||!box)continue;
  btn.hidden=false;
  let pinned=false, timer;
  function show(on){clearTimeout(timer);box.hidden=!on;btn.setAttribute('aria-expanded',String(on));btn.textContent=on?'Hide':'Preview'}
  row.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!pinned)timer=setTimeout(()=>show(true),150)});
  row.addEventListener('pointerleave',()=>{if(!pinned&&!row.contains(document.activeElement))show(false)});
  row.querySelector('h2 a').addEventListener('focus',e=>{if(e.target.matches(':focus-visible'))show(true)});
  row.addEventListener('focusout',e=>{if(!pinned&&!row.contains(e.relatedTarget))show(false)});
  btn.addEventListener('click',()=>{pinned=box.hidden;show(pinned)});
  row.addEventListener('keydown',e=>{if(e.key==='Escape'){pinned=false;show(false)}});
 }
})();