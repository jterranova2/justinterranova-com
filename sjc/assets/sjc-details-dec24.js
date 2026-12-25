// Keep the engine's original actions, callbacks, history, and panel lifecycle (matches Newark's single-row bar).
const card=document.querySelector('#card'), menu=card?.querySelector('#menu');
const runway=card?.querySelector('#ops'), oldSearch=card?.querySelector('#find');
const source=card?.querySelector('#bar .live'), feed=card?.querySelector('#feed');
const bar=document.querySelector('.ewr-details-bar');
const select=bar?.querySelector('select'), search=bar?.querySelector('button'), status=bar?.querySelector('.ewr-details-status');
if(card&&menu&&runway&&oldSearch&&source&&feed&&bar&&select&&search&&status){
  const names=['Runways and weather','Planes','Places','Lighting','Airport details','Collection','Attribution','TV Mode'];
  let actions=new Map(), returnTo=null, stroke=false, browsed=false, open=card.classList.contains('open');
  document.querySelector('#scene')?.addEventListener('ewr:empty-map',()=>{returnTo=null;});
  function add(name,button){
    actions.set(name,button);
    const option=new Option(name,name);option.disabled=button.disabled;select.add(option);
  }
  function draw(){
    const at=select.value;
    actions=new Map();select.replaceChildren(new Option('Map details',''));
    if(!menu.children.length)return;
    const buttons=new Map([...menu.querySelectorAll('button')].map(b=>[b.textContent.trim(),b]));
    buttons.set(names[0],runway);
    for(const name of names)if(buttons.has(name)){add(name,buttons.get(name));buttons.delete(name);}
    for(const [name,button] of buttons)if(name)add(name,button);
    if(browsed&&actions.has(at))select.value=at;
    select.disabled=false;search.disabled=false;
  }
  function updateStatus(){
    const label=source.textContent.trim();
    const span=document.createElement('span');span.textContent=label;
    status.replaceChildren(...(label?[span]:[]));status.title=feed.textContent.trim()||label;
    status.dataset.state=feed.dataset.state||'';
  }
  function resize(){if(bar.offsetHeight)document.documentElement.style.setProperty('--ewr-details-dock',(bar.offsetHeight+7)+'px');}
  new MutationObserver(draw).observe(menu,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled']});
  new MutationObserver(updateStatus).observe(source,{childList:true,characterData:true,subtree:true});
  new MutationObserver(updateStatus).observe(feed,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['data-state']});
  new MutationObserver(()=>{
    const next=card.classList.contains('open');
    if(open&&!next&&returnTo){returnTo.focus({preventScroll:true});returnTo=null;}
    open=next;
  }).observe(card,{attributes:true,attributeFilter:['class']});
  const tv=document.querySelector('#tv');
  if(tv)new MutationObserver(()=>{if(tv.hidden&&returnTo===select&&!card.classList.contains('open')){select.focus({preventScroll:true});returnTo=null;}}).observe(tv,{attributes:true,attributeFilter:['hidden']});
  // On Windows an arrow or a letter on the closed list changes its value at once, inside the key press itself: that only browses, and
  // Enter opens what it shows. A choice from the open list, by key or pointer, arrives after the key press is over, and acts.
  function go(){
    const action=actions.get(select.value);select.value='';browsed=false;
    if(action&&!action.disabled){returnTo=select;action.click();}
  }
  for(const n of ['keydown','keypress'])select.addEventListener(n,()=>{stroke=true;setTimeout(()=>{stroke=false;},0);});
  select.addEventListener('keydown',e=>{
    // Focus moves to Back in the panel that opens; this same key press must not press it.
    if(e.key==='Enter'){if(browsed&&select.value){e.preventDefault();go();}}
    // About to open: from the top, so that choosing the entry already shown counts as a change.
    else if(browsed&&(e.key===' '||e.key==='F4'||e.altKey&&/^Arrow(Up|Down)$/.test(e.key)))rest();
  });
  function rest(){select.value='';browsed=false;}
  select.addEventListener('pointerdown',()=>{if(browsed)rest();});
  select.addEventListener('blur',()=>{if(browsed)rest();});
  select.addEventListener('change',()=>{if(stroke)browsed=true;else go();});
  search.addEventListener('click',()=>{returnTo=search;oldSearch.click();});
  document.documentElement.classList.add('ewr-details');
  document.body.append(feed);
  new ResizeObserver(resize).observe(bar);
  draw();updateStatus();resize();
}
