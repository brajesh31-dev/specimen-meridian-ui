const samples=[
 {id:'tide-cup',title:'Tide cup',code:'S-001',note:'A pale cup with a narrow blue rim.'},
 {id:'fluted-rim',title:'Fluted rim',code:'S-002',note:'One rim fragment with shallow grooves.'},
 {id:'index-shard',title:'Index shard',code:'S-003',note:'A thin labelled shard with a matte edge.'},
 {id:'ash-jar',title:'Ash jar',code:'S-004',note:'A grey storage jar with a mottled shoulder.'},
 {id:'writing-tile',title:'Writing tile',code:'S-005',note:'A flat tile with three accession marks.'},
 {id:'wash-bowl',title:'Wash bowl',code:'S-006',note:'A shallow bowl with a buff glaze wash.'},
 {id:'reed-neck',title:'Reed neck',code:'S-007',note:'A narrow vessel neck with a raised ring.'}
];
const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const bounded=(n,min,max,fallback)=>Number.isFinite(n)?Math.max(min,Math.min(max,Math.round(n))):fallback;
export function normalizeShelfRecords(records){
 const seen=new Set();
 return (Array.isArray(records)?records.slice(0,144):[]).flatMap(record=>{
  const id=text(record?.id,80),title=text(record?.title,150);
  if(!id||!title||seen.has(id))return [];
  seen.add(id);return [{id,title,code:text(record.code,80),note:text(record.note,430)}];
 });
}
export function paginateShelfRecords(records,page=1,pageSize=3){
 const source=normalizeShelfRecords(records),size=bounded(pageSize,1,12,3),total=source.length,pageCount=Math.ceil(total/size);
 if(!pageCount)return {page:0,pageSize:size,pageCount,total,start:0,end:0,records:[]};
 const at=bounded(page,1,pageCount,1),first=(at-1)*size,end=Math.min(first+size,total);
 return {page:at,pageSize:size,pageCount,total,start:first+1,end,records:source.slice(first,end)};
}
const freeze=page=>Object.freeze({...page,records:Object.freeze(page.records.map(record=>Object.freeze(record)))});
const style=`
:host{display:block;color:#3d5247;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{background:#efebda;border:1px solid #a9ae98;padding:clamp(.7rem,2.7vw,1.38rem)}
.tray{min-width:0;position:relative;background:#dfe5d5;border:1px solid #a3af99;padding:.57rem .58rem .65rem}
.tray::before{content:'';position:absolute;inset:4px;border:1px solid #aebba4;pointer-events:none}
ol{position:relative;list-style:none;margin:0;padding:0;display:grid;gap:.39rem}
.card{min-width:0;display:grid;grid-template-columns:minmax(2.6rem,14%) minmax(0,1fr);gap:.52rem;align-items:start;background:#fcf2da;border:1px solid #ac9f83;border-left:4px solid #78917e;box-shadow:2px 2px 0 #c2c7af;padding:.42rem .5rem .49rem}
.counter{font:700 .72rem/1.23 monospace;color:#6d5843;overflow-wrap:anywhere}
.content{overflow-wrap:anywhere}
h3{font:500 1.08rem Georgia,serif;margin:0}
.card p{font-size:.82rem;margin:.21rem 0 0;color:#546451}
.card small{font:700 .69rem monospace;color:#7b5a47}
.ticket{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.45rem;padding:.52rem .6rem;background:#f6ebd1;border:1px solid #a79b80;margin:.58rem 0 .46rem}
.ticket strong{font:700 .79rem monospace;color:#5e7055}
.ticket span{font-size:.85rem;color:#534b3f}
nav{display:flex;align-items:end;gap:.43rem;flex-wrap:wrap}
label{display:grid;gap:.22rem;min-width:0;font-size:.82rem;font-weight:650}
select,button{min-height:44px;padding:.38rem .5rem;background:#fbf1d7;color:#395343;border:1px solid #879983;border-radius:3px;font:inherit;min-width:0}
button[aria-disabled=true]{opacity:.54}button:not([aria-disabled=true]){cursor:pointer}
:focus-visible{outline:2px solid #3f6e59;outline-offset:2px}
.note{position:relative;font-size:.86rem;margin:.2rem 0;color:#536451}
.status{display:block;font-size:.85rem;color:#556453;margin:.53rem 0 0}
[hidden]{display:none!important}
`;
const Base=globalThis.HTMLElement??class {};
export class ShelfPagination extends Base {
 #records=normalizeShelfRecords(samples);#page=1;#pageSize=3;#list;#empty;#number;#interval;#status;#select;#buttons;#animation;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Shelf Pagination"><div class="tray"><ol role="list" aria-label="Shelf records"></ol><p class="note" hidden>No shelf records available.</p></div><div class="ticket" aria-hidden="true"><strong></strong><span></span></div><nav aria-label="Shelf pages"><button type="button">Previous page</button><button type="button">Next page</button><label>Go to page<select></select></label></nav><output class="status" aria-live="polite" aria-label="Shelf pagination status"></output></section>`;
  const q=s=>root.querySelector(s);this.#list=q('ol');this.#empty=q('.note');this.#number=q('.ticket strong');this.#interval=q('.ticket span');this.#status=q('output');this.#select=q('select');this.#buttons=[...root.querySelectorAll('button')];
  this.#buttons[0].addEventListener('click',()=>this.#navigate(this.#page-1,'previous'));
  this.#buttons[1].addEventListener('click',()=>this.#navigate(this.#page+1,'next'));
  this.#select.addEventListener('change',()=>this.#navigate(Number(this.#select.value),'jump'));
  this.#draw();
 }
 connectedCallback(){for(const key of ['records','pageSize','page'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}}
 disconnectedCallback(){this.#animation?.cancel();}
 get records(){return this.#records.map(record=>({...record}));}
 set records(records){this.#records=normalizeShelfRecords(records);this.#page=this.value.page;this.#draw();}
 get pageSize(){return this.#pageSize;}
 set pageSize(value){this.#pageSize=bounded(value,1,12,3);this.#page=this.value.page;this.#draw();}
 get page(){return this.#page;}
 set page(value){this.#page=paginateShelfRecords(this.#records,value,this.#pageSize).page;this.#draw();}
 get value(){return freeze(paginateShelfRecords(this.#records,this.#page,this.#pageSize));}
 #navigate(page,source){
  const next=paginateShelfRecords(this.#records,page,this.#pageSize).page;
  if(next===this.#page)return;
  this.#page=next;this.#draw(true);
  this.dispatchEvent(new CustomEvent('shelfpaginationchange',{detail:Object.freeze({...this.value,source}),bubbles:true,composed:true}));
 }
 #draw(animate=false){
  const state=this.value,doc=this.ownerDocument;
  this.#list.replaceChildren(...state.records.map((record,i)=>{
   const li=doc.createElement('li');li.className='card';li.dataset.recordId=record.id;
   const count=doc.createElement('span');count.className='counter';count.textContent=`NO. ${String(state.start+i).padStart(2,'0')}`;
   const content=doc.createElement('div');content.className='content';
   const title=doc.createElement('h3');title.textContent=record.title;content.append(title);
   if(record.code){const code=doc.createElement('small');code.textContent=record.code;content.append(code);}
   if(record.note){const note=doc.createElement('p');note.textContent=record.note;content.append(note);}
   li.append(count,content);return li;
  }));
  this.#list.hidden=!state.records.length;this.#empty.hidden=!!state.records.length;
  this.#number.textContent=state.pageCount?`PAGE ${state.page} / ${state.pageCount}`:'NO PAGES';
  this.#interval.textContent=state.total?`Items ${state.start}–${state.end} of ${state.total}`:'0 items';
  const options=Math.max(1,state.pageCount);
  if(this.#select.options.length!==options||Number(this.#select.options[0]?.value)!==(state.pageCount?1:0)){
   this.#select.replaceChildren(...Array.from({length:options},(_,index)=>{
    const option=doc.createElement('option');option.value=String(state.pageCount?index+1:0);option.textContent=state.pageCount?`Page ${index+1}`:'No pages';return option;
   }));
  }
  this.#select.value=String(state.page);this.#select.disabled=!state.pageCount;
  this.#buttons[0].setAttribute('aria-disabled',String(state.page<=1));
  this.#buttons[1].setAttribute('aria-disabled',String(!state.pageCount||state.page>=state.pageCount));
  const message=state.total?`Page ${state.page} of ${state.pageCount}. Items ${state.start}–${state.end} of ${state.total}.`:'No shelf records. 0 items.';
  if(this.#status.textContent!==message)this.#status.textContent=message;
  this.#animation?.cancel();
  if(animate&&state.total&&typeof this.#list.animate==='function'&&!this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches)this.#animation=this.#list.animate([{transform:'translateY(5px)',opacity:.55},{transform:'translateY(0)',opacity:1}],{duration:185,easing:'ease-out'});
 }
}
if(globalThis.customElements&&!customElements.get('sm-shelf-pagination'))customElements.define('sm-shelf-pagination',ShelfPagination);
