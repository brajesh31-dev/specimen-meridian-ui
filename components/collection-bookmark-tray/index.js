const demo=[
 {id:'tide-cup',title:'Tide cup',code:'M-01'},
 {id:'fern-tile',title:'Fern tile',code:'M-02'},
 {id:'reed-flask',title:'Reed flask',code:'M-03'},
 {id:'shell-dish',title:'Shell dish',code:'M-04'}
];
const text=(value,limit)=>typeof value==='string'?value.trim().slice(0,limit):'';
const cap=value=>Number.isFinite(value)?Math.max(1,Math.min(12,Math.round(value))):3;
const same=(a,b)=>a.length===b.length&&a.every((id,i)=>id===b[i]);
export function normalizeBookmarkRecords(records){
 const seen=new Set();
 return (Array.isArray(records)?records.slice(0,72):[]).flatMap(record=>{
  const id=text(record?.id,80),title=text(record?.title,150);
  if(!id||!title||seen.has(id))return [];
  seen.add(id);return [{id,title,code:text(record.code,80)}];
 });
}
export function resolveBookmarkSelection(records,ids,capacity=3){
 const known=new Set(normalizeBookmarkRecords(records).map(record=>record.id));
 const saved=Array.isArray(ids)?ids.slice(0,96):[];
 return [...new Set(saved.filter(id=>known.has(id)))].slice(0,cap(capacity));
}
export function toggleBookmark(records,ids,id,capacity=3){
 const saved=resolveBookmarkSelection(records,ids,capacity);
 if(saved.includes(id))return saved.filter(key=>key!==id);
 if(saved.length>=cap(capacity)||!normalizeBookmarkRecords(records).some(record=>record.id===id))return saved;
 return [...saved,id];
}
const style=`
:host{display:block;color:#3a5248;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{background:#efecda;border:1px solid #aab096;padding:clamp(.7rem,2.6vw,1.38rem)}
.workspace{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:.65rem;align-items:start}
h3{font:500 1.33rem Georgia,serif;margin:.06rem 0 .43rem}
p{overflow-wrap:anywhere}
ol{list-style:none;padding:0;margin:0;display:grid;gap:.37rem}
li{min-width:0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.37rem;align-items:center;background:#fcf2dc;border:1px solid #a7a087;padding:.3rem .35rem .3rem .53rem;color:#415b4b}
.label{display:grid;overflow-wrap:anywhere;font-size:.9rem}
.label small{font:700 .67rem monospace;letter-spacing:.03em;color:#7c5f48}
button{min-width:44px;min-height:44px;padding:.35rem .52rem;border:1px solid #8e9b83;border-radius:3px;color:#365345;background:#f7efd6;font:inherit}
button[aria-disabled=true]{opacity:.56}button:not([aria-disabled=true]){cursor:pointer}
:focus-visible{outline:2px solid #426f5b;outline-offset:2px}
.available button{font-size:.78rem}
.envelope{position:relative;isolation:isolate;min-height:10.2rem;background:#e3e7d4;border:1px solid #9eac94;padding:.58rem .56rem 2.2rem}
.envelope::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2rem;z-index:-1;background:#d5dec6;clip-path:polygon(0 9%,50% 50%,100% 9%,100% 100%,0 100%);border-bottom:2px solid #a7b196;pointer-events:none}
.envelope svg{position:absolute;bottom:.14rem;right:.48rem;width:3.9rem;height:1.72rem;pointer-events:none}
.saved li{background:#f8edd5;border-left:4px solid #82967b;box-shadow:1px 2px 0 #bfc6aa;transform-origin:bottom}
.saved button{padding-inline:.34rem;font-size:.73rem}
.saved .label small{color:#6a7a61}
.empty{margin:.4rem 0 .1rem;font-size:.85rem;color:#586a57}
.undo{margin-top:.69rem}
output{display:block;font-size:.85rem;color:#506352;margin:.58rem 0 0;overflow-wrap:anywhere}
[hidden]{display:none!important}
@media(max-width:665px){.workspace{grid-template-columns:minmax(0,1fr)}}
`;
const Base=globalThis.HTMLElement??class {};
export class CollectionBookmarkTray extends Base {
 #records=normalizeBookmarkRecords(demo);#capacity=3;#ids=[];#history=null;#source;#saved;#empty;#emptyAvailable;#status;#undo;#rows=new Map();#chips=new Map();#animations=new Map();
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Collection Bookmark Tray"><div class="workspace"><div class="available" role="region" aria-label="Available specimens"><h3>Available specimens</h3><ol role="list"></ol><p class="empty">No specimens supplied.</p></div><div role="region" aria-label="Bookmarked specimens"><h3>Bookmarked specimens</h3><div class="envelope"><ol class="saved" role="list"></ol><p class="empty">The envelope is empty.</p><svg viewBox="0 0 70 34" aria-hidden="true"><path d="M4 29q20-14 53-19m-38 14Q14 12 23 5m8 13q-2-14 10-15m-11 16q11 4 22-2m-9-3q6-10 19-10" fill="none" stroke="#7d957c" stroke-width="1.4"/></svg></div></div></div><button class="undo" type="button">Undo last change</button><output aria-live="polite" aria-label="Bookmark tray status"></output></section>`;
  const q=s=>root.querySelector(s);this.#source=q('.available ol');this.#saved=q('.saved');this.#empty=q('.envelope .empty');this.#emptyAvailable=q('.available .empty');this.#status=q('output');this.#undo=q('.undo');
  this.#source.addEventListener('click',e=>{const button=e.target.closest('button[data-id]');if(button)this.#toggle(button.dataset.id,false);});
  this.#saved.addEventListener('click',e=>{const button=e.target.closest('button[data-id]');if(button)this.#toggle(button.dataset.id,true);});
  this.#undo.addEventListener('click',()=>this.#restore());this.#build();this.#draw();
 }
 connectedCallback(){for(const key of ['records','capacity','selectedIds'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}}
 disconnectedCallback(){this.#stop();}
 get records(){return this.#records.map(record=>({...record}));}
 set records(records){this.#records=normalizeBookmarkRecords(records);this.#ids=resolveBookmarkSelection(this.#records,this.#ids,this.#capacity);this.#history=null;this.#build();this.#draw();}
 get capacity(){return this.#capacity;}
 set capacity(value){this.#capacity=cap(value);this.#ids=resolveBookmarkSelection(this.#records,this.#ids,this.#capacity);this.#history=null;this.#draw();}
 get selectedIds(){return Object.freeze([...this.#ids]);}
 set selectedIds(ids){this.#ids=resolveBookmarkSelection(this.#records,ids,this.#capacity);this.#history=null;this.#draw();}
 get value(){
  const lookup=new Map(this.#records.map(item=>[item.id,item]));
  return Object.freeze({selectedIds:this.selectedIds,records:Object.freeze(this.#ids.map(id=>Object.freeze({...lookup.get(id)}))),capacity:this.#capacity});
 }
 #stop(){for(const animation of this.#animations.values())animation.cancel();this.#animations.clear();}
 #build(){
  const active=this.shadowRoot.activeElement?.dataset.id;
  this.#stop();
  this.#rows=new Map(this.#records.map(item=>[item.id,this.#row(item,false)]));
  this.#source.replaceChildren(...[...this.#rows.values()].map(row=>row.element));this.#saved.replaceChildren();this.#chips.clear();
  if(active)this.#rows.get(active)?.button.focus({preventScroll:true});
 }
 #row(item,saved){
  const doc=this.ownerDocument,element=doc.createElement('li');element.dataset.recordId=item.id;
  const label=doc.createElement('span');label.className='label';label.textContent=item.title;
  if(item.code){const code=doc.createElement('small');code.textContent=item.code;label.append(code);}
  const button=doc.createElement('button');button.type='button';button.dataset.id=item.id;
  if(saved){button.textContent='Remove';button.setAttribute('aria-label',`Remove bookmark for ${item.title}`);}
  element.append(label,button);return {element,button};
 }
 #draw(animateId=null,feedback=''){
  const state=this.value,chosen=new Set(this.#ids),full=chosen.size>=this.#capacity;
  for(const item of this.#records){
   const button=this.#rows.get(item.id).button,marked=chosen.has(item.id);
   button.textContent=marked?'Remove':'Bookmark';
   button.setAttribute('aria-label',marked?`Remove bookmark for ${item.title}`:`Bookmark ${item.title}`);
   button.setAttribute('aria-disabled',String(full&&!marked));
  }
  for(const [id,chip] of this.#chips)if(!chosen.has(id)){
   this.#animations.get(id)?.cancel();this.#animations.delete(id);chip.element.remove();this.#chips.delete(id);
  }
  state.records.forEach((item,index)=>{
   let chip=this.#chips.get(item.id);const fresh=!chip;
   if(fresh){chip=this.#row(item,true);this.#chips.set(item.id,chip);}
   if(this.#saved.children[index]!==chip.element)this.#saved.insertBefore(chip.element,this.#saved.children[index]??null);
   if(fresh&&item.id===animateId&&typeof chip.element.animate==='function'&&!this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const animation=chip.element.animate([{transform:'translateY(-8px) rotateX(-18deg)',opacity:.52},{transform:'translateY(0) rotateX(0)',opacity:1}],{duration:210,easing:'ease-out'});
    this.#animations.set(item.id,animation);animation.onfinish=()=>{if(this.#animations.get(item.id)===animation)this.#animations.delete(item.id);};
   }
  });
  this.#empty.hidden=!!this.#ids.length;this.#emptyAvailable.hidden=!!this.#records.length;this.#undo.setAttribute('aria-disabled',String(!this.#history));
  const message=`${this.#ids.length} of ${this.#capacity} bookmarks. ${full?'Tray full. Remove a bookmark to add another.':!this.#ids.length?'The envelope is empty.':''}`+(feedback?` ${feedback}`:'');
  if(this.#status.textContent!==message.trim())this.#status.textContent=message.trim();
 }
 #toggle(id,fromTray){
  const next=toggleBookmark(this.#records,this.#ids,id,this.#capacity);
  if(same(next,this.#ids))return;
  const title=this.#records.find(item=>item.id===id).title;
  const action=next.includes(id)?'add':'remove';
  this.#history={ids:[...this.#ids],changedId:id};this.#ids=next;
  this.#draw(action==='add'?id:null,action==='add'?`${title} bookmarked.`:`${title} removed.`);
  if(fromTray&&action==='remove')this.#rows.get(id)?.button.focus({preventScroll:true});
  this.#emit(action,id);
 }
 #restore(){
  if(!this.#history)return;
  const {ids,changedId}=this.#history;this.#history=null;
  const newlyAdded=ids.includes(changedId)&&!this.#ids.includes(changedId);
  this.#ids=ids;this.#draw(newlyAdded?changedId:null,'Last change undone.');
  this.#emit('undo',changedId);
 }
 #emit(action,changedId){this.dispatchEvent(new CustomEvent('collectionbookmarkchange',{detail:Object.freeze({...this.value,action,changedId}),bubbles:true,composed:true}));}
}
if(globalThis.customElements&&!customElements.get('sm-collection-bookmark-tray'))customElements.define('sm-collection-bookmark-tray',CollectionBookmarkTray);
