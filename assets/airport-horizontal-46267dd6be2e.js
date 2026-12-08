// Tag the engine's real controls rather than introducing duplicate/proxy buttons.
const card=document.querySelector('#card');
const menu=card?.querySelector('#menu'), runway=card?.querySelector('#ops'), brief=card?.querySelector('#bar .rw');
const primary=new Set(['Planes','Places','Lighting']);
const bar=card?.querySelector('#bar'), pin=card?.querySelector('#pin');
if(card&&bar&&pin){
  const compact=()=>{
    if(card.classList.contains('open')||pin.getAttribute('aria-pressed')==='true')return;
    if(!card.classList.contains('fold'))card.classList.add('fold');
    if(bar.getAttribute('aria-expanded')!=='false')bar.setAttribute('aria-expanded','false');
  };
  const initialize=new MutationObserver(compact);
  initialize.observe(card,{attributes:true,attributeFilter:['class']});
  initialize.observe(bar,{attributes:true,attributeFilter:['aria-expanded']});
  for(const event of ['pointerdown','keydown','pointermove'])window.addEventListener(event,()=>initialize.disconnect(),{capture:true,once:true});
  compact();
}
function classify(){
  for(const b of menu?.querySelectorAll('button')??[])b.toggleAttribute('data-airport-main',primary.has(b.textContent.trim()));
}
if(menu){ new MutationObserver(classify).observe(menu,{childList:true});classify(); }
if(runway&&brief){
  const sync=()=>{
    const short=brief.textContent.trim();
    runway.dataset.runways=short;
    runway.setAttribute('aria-label','Runways and weather'+(short?', '+short:''));
  };
  new MutationObserver(sync).observe(brief,{childList:true,characterData:true,subtree:true});sync();
}