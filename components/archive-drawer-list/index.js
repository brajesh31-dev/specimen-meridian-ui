const fixtures=[
 {id:'field',label:'Field notes',code:'FN-02',note:'The field inventory records an undecorated rim and a chalky underside. The original sample bag was marked “north shelf.”'},
 {id:'material',label:'Material ledger',code:'ML-06',note:'The object has a dense, pale body and a thin translucent wash. The studio ledger does not identify the clay source.'},
 {id:'housing',label:'Housing notes',code:'HN-03',note:'The study tray uses an indexed insert. Keep the orientation drawing with the object when it returns to the cabinet.'}
];
const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
export function normalizeArchiveDrawers(records){
 const seen=new Set();
 return (Array.isArray(records)?records.slice(0,24):[]).flatMap(entry=>{
  const id=text(entry?.id,80),label=text(entry?.label,150);
  if(!id||!label||seen.has(id))return [];
  seen.add(id);return [{id,label,code:text(entry.code,64),note:text(entry.note,2800)}];
 });
}
export function resolveOpenDrawers(drawers,ids,mode='single'){
 const ordered=normalizeArchiveDrawers(drawers).map(entry=>entry.id),valid=new Set(ordered);
 const requested=[...new Set((Array.isArray(ids)?ids.slice(0,48):[]).filter(id=>valid.has(id)))];
 if(mode!=='multiple')return requested.slice(0,1);
 const set=new Set(requested);return ordered.filter(id=>set.has(id));
}
export function toggleArchiveDrawer(drawers,ids,id,mode='single'){
 const entries=normalizeArchiveDrawers(drawers);
 const open=resolveOpenDrawers(entries,ids,mode);
 if(!entries.some(entry=>entry.id===id))return open;
 if(open.includes(id))return open.filter(value=>value!==id);
 return mode==='multiple'?resolveOpenDrawers(entries,[...open,id],mode):[id];
}
const same=(a,b)=>a.length===b.length&&a.every((id,i)=>b[i]===id);
const style=`
:host{display:block;color:#3e5246;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{padding:clamp(.68rem,2.6vw,1.38rem);background:#efeada;border:1px solid #a8ae97}
.cabinet{position:relative;display:grid;gap:.43rem;min-width:0;background:#dce4d4;border:1px solid #9eaa94;padding:.53rem;box-shadow:inset 0 2px 0 #bac6af}
.cabinet::before{content:'';position:absolute;inset:4px;border:1px solid #b1bba5;pointer-events:none}
.drawer{min-width:0}
.drawer h3{font:inherit;margin:0}
button{display:grid;grid-template-columns:auto minmax(0,1fr) 1.5rem;width:100%;align-items:center;gap:.46rem;min-height:48px;color:#3f5547;font:inherit;background:#f8edd4;text-align:left;border:1px solid #a8a187;border-bottom:3px solid #baae91;padding:.36rem .45rem;border-radius:2px;cursor:pointer;overflow-wrap:anywhere}
button[aria-expanded=true]{background:#eaf0da;border-color:#809480}
button:focus-visible{outline:2px solid #3b6a59;outline-offset:2px}
.code{font:700 .69rem/1.2 monospace;letter-spacing:.045em;color:#745842;border:1px solid #bda88b;padding:.23rem .27rem;background:#f4e6c7;max-width:8rem;overflow-wrap:anywhere}
.handle{justify-self:center;display:grid;place-items:center;width:1.25rem;height:1.25rem;border:1px solid #807c63;font:700 .87rem monospace;border-radius:50%;color:#4f6351}
.note{position:relative;overflow:hidden;margin:0 .35rem .25rem;background:#faf1db;border:1px solid #aca087;border-top:0;box-shadow:2px 3px 0 #c1c4ac;min-width:0;transform-origin:top}
.note p{margin:0;padding:.65rem .64rem .7rem;white-space:pre-wrap;overflow-wrap:anywhere;color:#4b594a;font-size:.91rem}
output{display:block;margin:.51rem 0 0;font-size:.86rem;color:#546455}
.empty{margin:.38rem;padding:.35rem;font-size:.87rem}
[hidden]{display:none!important}
`;
const Base=globalThis.HTMLElement??class {};
export class ArchiveDrawerList extends Base {
 #drawers=normalizeArchiveDrawers(fixtures);#mode='single';#open=['field'];#cabinet;#empty;#status;#nodes=new Map();#motions=new Map();
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Archive Drawer List"><div class="cabinet" role="group" aria-label="Archive drawers"><p class="empty">No archive drawers supplied.</p></div><output aria-label="Archive drawer status" aria-live="polite"></output></section>`;
  this.#cabinet=root.querySelector('.cabinet');this.#empty=root.querySelector('.empty');this.#status=root.querySelector('output');
  this.#cabinet.addEventListener('click',event=>{
   const button=event.target.closest('button[data-drawer-id]');if(!button)return;
   const changedId=button.dataset.drawerId,next=toggleArchiveDrawer(this.#drawers,this.#open,changedId,this.#mode);
   if(same(next,this.#open))return;
   this.#open=next;this.#draw(changedId);
   this.dispatchEvent(new CustomEvent('archivedrawerchange',{detail:Object.freeze({...this.value,changedId,expanded:next.includes(changedId)}),bubbles:true,composed:true}));
  });
  this.#build();this.#draw();
 }
 connectedCallback(){for(const key of ['drawers','mode','openIds'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}}
 disconnectedCallback(){this.#stop();}
 get drawers(){return this.#drawers.map(drawer=>({...drawer}));}
 set drawers(records){this.#drawers=normalizeArchiveDrawers(records);this.#open=resolveOpenDrawers(this.#drawers,this.#open,this.#mode);this.#build();this.#draw();}
 get mode(){return this.#mode;}
 set mode(value){this.#mode=value==='multiple'?'multiple':'single';this.#open=resolveOpenDrawers(this.#drawers,this.#open,this.#mode);this.#draw();}
 get openIds(){return Object.freeze([...this.#open]);}
 set openIds(ids){this.#open=resolveOpenDrawers(this.#drawers,ids,this.#mode);this.#draw();}
 get value(){return Object.freeze({mode:this.#mode,openIds:this.openIds});}
 #stop(){for(const animation of this.#motions.values())animation.cancel();this.#motions.clear();}
 #build(){
  const doc=this.ownerDocument,active=this.shadowRoot.activeElement?.dataset.drawerId;
  this.#stop();
  for(const node of this.#nodes.values())node.row.remove();
  this.#nodes.clear();
  for(const [i,drawer] of this.#drawers.entries()){
   const row=doc.createElement('div');row.className='drawer';
   const heading=doc.createElement('h3');
   const button=doc.createElement('button');button.type='button';button.dataset.drawerId=drawer.id;button.id=`drawer-${i}`;
   button.setAttribute('aria-label',drawer.label);button.setAttribute('aria-controls',`note-${i}`);
   const code=doc.createElement('span');code.className='code';code.id=`reference-${i}`;code.textContent=drawer.code||String(i+1).padStart(2,'0');
   if(drawer.code)button.setAttribute('aria-describedby',code.id);
   const label=doc.createElement('span');label.textContent=drawer.label;
   const handle=doc.createElement('span');handle.className='handle';handle.setAttribute('aria-hidden','true');
   button.append(code,label,handle);heading.append(button);
   const panel=doc.createElement('div');panel.className='note';panel.id=`note-${i}`;panel.setAttribute('role','region');panel.setAttribute('aria-labelledby',button.id);panel.hidden=true;
   const note=doc.createElement('p');note.textContent=drawer.note||'No note recorded.';panel.append(note);row.append(heading,panel);
   this.#nodes.set(drawer.id,{row,button,panel,handle});this.#cabinet.append(row);
  }
  this.#empty.hidden=this.#drawers.length>0;
  if(active)this.#nodes.get(active)?.button.focus({preventScroll:true});
 }
 #draw(animateId=null){
  const open=new Set(this.#open),descriptions=[];
  for(const drawer of this.#drawers){
   const {button,panel,handle}=this.#nodes.get(drawer.id),expanded=open.has(drawer.id),wasHidden=panel.hidden;
   button.setAttribute('aria-expanded',String(expanded));handle.textContent=expanded?'−':'+';
   if(!expanded){this.#motions.get(drawer.id)?.cancel();this.#motions.delete(drawer.id);}
   panel.hidden=!expanded;
   if(expanded)descriptions.push(drawer.label);
   if(!wasHidden||!expanded||drawer.id!==animateId||typeof panel.animate!=='function'||this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches)continue;
   const animation=panel.animate([{transform:'perspective(250px) rotateX(-15deg) translateY(-3px)',opacity:.5,clipPath:'inset(0 0 24% 0)'},{transform:'perspective(250px) rotateX(0) translateY(0)',opacity:1,clipPath:'inset(0 0 0 0)'}],{duration:205,easing:'ease-out'});
   this.#motions.set(drawer.id,animation);animation.onfinish=()=>{if(this.#motions.get(drawer.id)===animation)this.#motions.delete(drawer.id);};
  }
  const message=`${descriptions.length} of ${this.#drawers.length} drawers open.`+(descriptions.length?` ${descriptions.join('; ')}.`:'');
  if(this.#status.textContent!==message)this.#status.textContent=message;
 }
}
if(globalThis.customElements&&!customElements.get('sm-archive-drawer-list'))customElements.define('sm-archive-drawer-list',ArchiveDrawerList);
