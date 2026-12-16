const defaults=[
 {id:'material',label:'Material',options:[{id:'porcelain',label:'Porcelain'},{id:'stoneware',label:'Stoneware'},{id:'painted-clay',label:'Painted Clay'}]},
 {id:'finish',label:'Finish',options:[{id:'matte',label:'Matte'},{id:'glazed',label:'Glazed'}]}
];
const samples=[
 {id:'tide-bowl',title:'Tide bowl',tags:['porcelain','glazed'],note:'A translucent rim with a pooled blue glaze.'},
 {id:'rim-shard',title:'Rim shard',tags:['porcelain','matte'],note:'An unglazed white edge from an open vessel.'},
 {id:'kiln-weight',title:'Kiln weight',tags:['stoneware','matte'],note:'A compact firing weight with rough flat surfaces.'},
 {id:'river-jar',title:'River jar',tags:['stoneware','glazed'],note:'A rounded lip and a softly mottled glaze.'}
];
const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const same=(a,b)=>a.length===b.length&&a.every((key,i)=>b[i]===key);
export function normalizeExhibitFacets(values){
 const groups=new Set(),tags=new Set();
 return (Array.isArray(values)?values.slice(0,8):[]).flatMap(group=>{
  const id=text(group?.id,80),label=text(group?.label,120);
  if(!id||!label||groups.has(id))return [];
  const options=(Array.isArray(group.options)?group.options.slice(0,12):[]).flatMap(option=>{
   const id=text(option?.id,80),label=text(option?.label,120);
   if(!id||!label||tags.has(id))return [];
   tags.add(id);return [{id,label}];
  });
  if(!options.length)return [];
  groups.add(id);return [{id,label,options}];
 });
}
export function normalizeExhibitRecords(records){
 const seen=new Set();
 return (Array.isArray(records)?records.slice(0,80):[]).flatMap(record=>{
  const id=text(record?.id,80),title=text(record?.title,150);
  if(!id||!title||seen.has(id))return [];
  seen.add(id);
  const tags=[...new Set((Array.isArray(record.tags)?record.tags.slice(0,36):[]).map(id=>text(id,80)).filter(Boolean))];
  return [{id,title,tags,note:text(record.note,340)}];
 });
}
export function normalizeExhibitSelection(facets,selection){
 const desired=new Set(Array.isArray(selection)?selection.slice(0,96):[]);
 return normalizeExhibitFacets(facets).flatMap(group=>group.options.filter(option=>desired.has(option.id)).map(option=>option.id));
}
export function matchExhibitRecords(records,facets,selection){
 const accepted=new Set(normalizeExhibitSelection(facets,selection));
 const groups=normalizeExhibitFacets(facets).map(group=>group.options.map(option=>option.id).filter(id=>accepted.has(id))).filter(ids=>ids.length);
 return normalizeExhibitRecords(records).filter(record=>groups.every(group=>group.some(id=>record.tags.includes(id))));
}
const snapshot=(facets,records,selection)=>Object.freeze({
 selection:Object.freeze([...selection]),
 results:Object.freeze(matchExhibitRecords(records,facets,selection).map(record=>Object.freeze({...record,tags:Object.freeze(record.tags)})))
});
const style=`
:host{display:block;color:#30453c;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{background:#f0ecdd;border:1px solid #a8ac96;padding:clamp(.72rem,2.6vw,1.35rem)}
.layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.85rem}
h3{font:500 1.35rem Georgia,serif;margin:.15rem 0 .44rem}
h4{font:500 1.13rem Georgia,serif;margin:0;overflow-wrap:anywhere}
.facet-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9.5rem),1fr));gap:.48rem}
fieldset{border:1px solid #a7ad98;min-width:0;margin:0;background:#f8f0db;padding:.25rem .44rem .5rem}
legend{font-size:.83rem;font-weight:750;color:#3b5649;padding:0 .25rem;overflow-wrap:anywhere}
label{display:flex;align-items:center;gap:.45rem;min-height:44px;padding:.2rem .26rem;line-height:1.22;overflow-wrap:anywhere}
label[data-selected]{background:#e4e9d9}
input{width:1.04rem;height:1.04rem;flex:none;margin:0;accent-color:#486f5e}
:focus-visible{outline:2px solid #355f51;outline-offset:2px}
.tray{position:relative;margin:.62rem 0;display:flex;align-content:flex-start;flex-wrap:wrap;gap:.3rem;min-height:3.2rem;background:#dce1d2;border:1px solid #a0aa99;padding:.45rem;box-shadow:inset 0 2px 3px #5b6c5440}
.tray::before{content:'DRAFT CHITS';color:#4b6453;font:700 .65rem monospace;letter-spacing:.12em;flex-basis:100%}
.chit{--tint:#dbcea5;--ink:#553f31;display:inline-grid;align-items:center;min-height:1.57rem;max-width:100%;overflow-wrap:anywhere;padding:.21rem .48rem;background:var(--tint);color:var(--ink);border:1px solid #7d775e;clip-path:polygon(0 0,calc(100% - 6px) 0,100% 6px,100% 100%,0 100%);font:700 .74rem/1.22 monospace}
.chit[data-ink="1"]{--tint:#ccdccc;--ink:#315847}.chit[data-ink="2"]{--tint:#d9c8dc;--ink:#583952}.chit[data-ink="3"]{--tint:#edcdb3;--ink:#623c37}
.none{font-size:.78rem;color:#4e6352}
.actions{display:flex;flex-wrap:wrap;gap:.4rem}
button{min-height:44px;padding:.35rem .52rem;background:#fcf2dc;color:#364b3e;border:1px solid #8a947e;font:inherit;border-radius:3px}
button[aria-disabled=true]{opacity:.56}button:not([aria-disabled=true]){cursor:pointer}
output.preview-count{display:block;font-size:.83rem;color:#4e6254;margin:.52rem 0}
output.status{display:block;font-size:.85rem;color:#4c5549;margin:.59rem 0 0;overflow-wrap:anywhere}
.selection{margin:.2rem 0 .6rem;font-size:.84rem;color:#526655;overflow-wrap:anywhere}
.results{list-style:none;padding:0;margin:0;display:grid;gap:.43rem}
li.card{padding:.46rem .55rem .49rem;background:#faf1db;border:1px solid #a6a28e;border-left:4px solid #75917d;box-shadow:2px 2px 0 #d0cbb9}
.card p{font-size:.81rem;margin:.18rem 0;color:#546454;overflow-wrap:anywhere}
.card small{font:700 .68rem monospace;color:#86684e;overflow-wrap:anywhere}
.empty{font-size:.86rem;padding:.48rem .52rem;background:#f9efdb;border:1px dashed #a7a28c}
[hidden]{display:none!important}
@media(max-width:650px){.layout{grid-template-columns:minmax(0,1fr)}}
`;
const Base=globalThis.HTMLElement??class {};
export class ExhibitFilter extends Base {
 #facets=normalizeExhibitFacets(defaults);#records=normalizeExhibitRecords(samples);#selection=[];#draft=[];
 #controls;#tray;#previewCount;#status;#cards;#selected;#empty;#buttons;#chits=new Map();
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Exhibit Filter"><div class="layout"><div><h3>Curator index</h3><div class="facet-grid"></div><div class="tray" aria-hidden="true"></div><output class="preview-count" aria-label="Preview results"></output><div class="actions"><button type="button">Apply filters</button><button type="button">Clear all</button><button type="button">Cancel preview</button></div><output class="status" aria-label="Exhibit filter status" aria-live="polite"></output></div><div role="region" aria-label="Exhibit results"><h3>Exhibit results</h3><p class="selection"></p><ul class="results" role="list"></ul><p class="empty">No exhibits match the applied filters.</p></div></div></section>`;
  const q=s=>root.querySelector(s);this.#controls=q('.facet-grid');this.#tray=q('.tray');this.#previewCount=q('.preview-count');this.#status=q('.status');this.#cards=q('.results');this.#selected=q('.selection');this.#empty=q('.empty');this.#buttons=[...root.querySelectorAll('button')];
  this.#controls.addEventListener('change',e=>{
   const input=e.target;if(!input.matches('input[data-tag]'))return;
   const id=input.dataset.tag;
   this.#draft=normalizeExhibitSelection(this.#facets,input.checked?[...this.#draft,id]:this.#draft.filter(tag=>tag!==id));
   this.#drawDraft(true);
  });
  this.#buttons[0].addEventListener('click',()=>this.#apply());
  this.#buttons[1].addEventListener('click',()=>{if(this.#draft.length){this.#draft=[];this.#drawDraft(true);}});
  this.#buttons[2].addEventListener('click',()=>this.#restore());
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!same(this.#draft,this.#selection)){e.preventDefault();this.#restore();}});
  this.#build();this.#drawDraft();this.#drawResults();
 }
 connectedCallback(){for(const key of ['facets','records','selection'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}}
 get facets(){return this.#facets.map(group=>({...group,options:group.options.map(option=>({...option}))}));}
 set facets(values){this.#facets=normalizeExhibitFacets(values);this.#selection=normalizeExhibitSelection(this.#facets,this.#selection);this.#draft=[...this.#selection];this.#build();this.#drawDraft();this.#drawResults();}
 get records(){return this.#records.map(record=>({...record,tags:[...record.tags]}));}
 set records(values){this.#records=normalizeExhibitRecords(values);this.#drawDraft();this.#drawResults();}
 get selection(){return Object.freeze([...this.#selection]);}
 set selection(ids){this.#selection=normalizeExhibitSelection(this.#facets,ids);this.#draft=[...this.#selection];this.#drawDraft();this.#drawResults();}
 get value(){return snapshot(this.#facets,this.#records,this.#selection);}
 get preview(){return snapshot(this.#facets,this.#records,this.#draft);}
 #build(){
  const doc=this.ownerDocument;
  this.#controls.replaceChildren(...this.#facets.map(group=>{
   const field=doc.createElement('fieldset'),legend=doc.createElement('legend');legend.textContent=group.label;field.append(legend);
   for(const option of group.options){
    const label=doc.createElement('label'),input=doc.createElement('input'),span=doc.createElement('span');
    input.type='checkbox';input.dataset.tag=option.id;span.textContent=option.label;label.append(input,span);field.append(label);
   }
   return field;
  }));
  this.#chits.clear();this.#tray.replaceChildren();
 }
 #drawDraft(animate=false){
  const state=this.preview,dirty=!same(this.#draft,this.#selection),draft=new Set(this.#draft);
  for(const input of this.#controls.querySelectorAll('input')){input.checked=draft.has(input.dataset.tag);input.parentElement.toggleAttribute('data-selected',input.checked);}
  for(const [id,node] of this.#chits)if(!draft.has(id)){node.remove();this.#chits.delete(id);}
  this.#tray.querySelector('.none')?.remove();
  const opts=this.#facets.flatMap(group=>group.options);
  this.#draft.forEach((id,i)=>{
   let node=this.#chits.get(id);const fresh=!node;
   if(fresh){
    node=this.ownerDocument.createElement('span');node.className='chit';
    const index=opts.findIndex(option=>option.id===id);node.dataset.ink=String(index%4);node.textContent=opts[index]?.label??id;this.#chits.set(id,node);
   }
   if(this.#tray.children[i]!==node)this.#tray.insertBefore(node,this.#tray.children[i]??null);
   if(fresh&&animate&&typeof node.animate==='function'&&!this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches){
    node.animate([{transform:'translateY(-6px) rotate(-3deg)',opacity:.58},{transform:'translateY(0) rotate(0)',opacity:1}],{duration:185,easing:'ease-out'});
   }
  });
  if(!draft.size){const none=this.ownerDocument.createElement('span');none.className='none';none.textContent='No draft tags.';this.#tray.append(none);}
  this.#previewCount.textContent=`Preview: ${state.results.length} of ${this.#records.length} exhibits.`;
  [!dirty,!draft.size,!dirty].forEach((flag,i)=>this.#buttons[i].setAttribute('aria-disabled',String(flag)));
  const applied=this.value.results.length,message=`Preview ${state.results.length} of ${this.#records.length}. Applied ${applied} of ${this.#records.length}. ${dirty?'Draft filters not applied.':'Applied filters shown.'}`;
  if(this.#status.textContent!==message)this.#status.textContent=message;
 }
 #drawResults(){
  const state=this.value,doc=this.ownerDocument,labels=new Map(this.#facets.flatMap(group=>group.options).map(option=>[option.id,option.label]));
  this.#selected.textContent=state.selection.length?`Applied tags: ${state.selection.map(id=>labels.get(id)).join(', ')}.`:'No applied tags. All exhibits shown.';
  this.#empty.hidden=state.results.length>0;this.#empty.textContent=this.#records.length?'No exhibits match the applied filters.':'No exhibit records supplied.';
  this.#cards.replaceChildren(...state.results.map(record=>{
   const card=doc.createElement('li');card.className='card';card.dataset.recordId=record.id;
   const title=doc.createElement('h4');title.textContent=record.title;card.append(title);
   if(record.note){const note=doc.createElement('p');note.textContent=record.note;card.append(note);}
   const displayed=record.tags.filter(id=>labels.has(id));
   if(displayed.length){const tags=doc.createElement('small');tags.textContent=displayed.map(id=>labels.get(id)).join(' · ');card.append(tags);}
   return card;
  }));
 }
 #restore(){if(same(this.#draft,this.#selection))return;this.#draft=[...this.#selection];this.#drawDraft(true);}
 #apply(){
  if(same(this.#draft,this.#selection))return;
  this.#selection=[...this.#draft];this.#drawDraft();this.#drawResults();
  this.dispatchEvent(new CustomEvent('exhibitfilterchange',{detail:this.value,bubbles:true,composed:true}));
 }
}
if(globalThis.customElements&&!customElements.get('sm-exhibit-filter'))customElements.define('sm-exhibit-filter',ExhibitFilter);
