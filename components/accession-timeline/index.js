const confidenceValues=new Set(['documented','estimated','unknown']);
const sample=[
 {id:'field',dateLabel:'c. 1902',order:10,title:'Field inventory',note:'A copied field list describes a shallow vessel but does not name its maker.',confidence:'estimated'},
 {id:'arrival',dateLabel:'1908–1910',order:20,title:'Collection arrival',note:'An undated shipping list is filed with correspondence from this interval.',confidence:'estimated'},
 {id:'register',dateLabel:'14 May 1912',order:30,title:'Catalogue entry',note:'The register assigns accession number M-041 and notes a repair to the rim.',confidence:'documented'},
 {id:'transfer',dateLabel:'Date unknown',order:40,title:'Store transfer',note:'A shelf card records a transfer to the study store. The card itself is not dated.',confidence:'unknown'}
];
const text=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';
export function normalizeAccessionEvents(records){
 const seen=new Set();
 return (Array.isArray(records)?records.slice(0,48):[]).flatMap((record,index)=>{
  const id=text(record?.id,80),dateLabel=text(record?.dateLabel,100),title=text(record?.title,140),order=record?.order;
  if(!id||!dateLabel||!title||!Number.isFinite(order)||seen.has(id))return [];
  seen.add(id);
  return [{index,event:{id,dateLabel,order,title,note:text(record.note,600),confidence:confidenceValues.has(record.confidence)?record.confidence:'unknown'}}];
 }).sort((a,b)=>a.event.order-b.event.order||a.index-b.index).map(item=>item.event);
}
export function resolveAccessionEvent(records,id){
 const events=normalizeAccessionEvents(records);
 return events.find(event=>event.id===id)??events[0]??null;
}
const style=`
:host{display:block;color:#3d483c;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{background:#f2ecda;border:1px solid #aea88f;padding:clamp(.7rem,2.6vw,1.4rem)}
.layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:1rem;align-items:start}
nav{min-width:0}
ol{list-style:none;position:relative;padding:0 0 0 .55rem;margin:0;display:grid;gap:.38rem}
ol::before{content:'';position:absolute;top:.45rem;bottom:.55rem;left:.72rem;width:1px;background:#a2ad92;pointer-events:none}
li{position:relative;min-width:0}
.event{width:100%;min-height:48px;display:grid;grid-template-columns:minmax(5.2rem,40%) minmax(0,1fr);gap:.5rem;align-items:center;padding:.38rem .45rem .38rem .48rem;text-align:left;overflow-wrap:anywhere;background:#f9f0d8;border-left:3px solid #9ba68a}
.event[aria-current=step]{border-left-color:#607d62;background:#e5ead8}
.date-stamp{color:#6e503f;font:700 .7rem/1.26 monospace;letter-spacing:.03em;padding:.24rem .31rem;border:1px solid #c3ab8e;background:#f4e6c7}
.title{font-size:.85rem}
.panel{min-width:0;position:relative;background:#dedfcb;border:1px solid #abac93;padding:.58rem;overflow:hidden}
.panel::before{content:'';position:absolute;inset:.24rem;border:1px solid #b9baa1;pointer-events:none}
.note-sheet{position:relative;background:#fbf1d9;border:1px solid #a39981;box-shadow:2px 3px 0 #c2b99b;padding:.63rem .7rem .78rem;min-height:9.4rem}
.note-sheet .date{font:700 .72rem monospace;color:#795844;letter-spacing:.08em;margin:0}
h3{font:500 clamp(1.4rem,4vw,2.1rem) Georgia,serif;color:#3e5848;margin:.35rem 0 .4rem}
.note-sheet p{margin:.37rem 0;overflow-wrap:anywhere}
.confidence{border-top:1px solid #c9b89a;padding-top:.45rem;font-size:.79rem;color:#605440}
.actions{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.68rem}
button{border:1px solid #9c9a83;border-radius:3px;color:#3c5040;font:inherit;min-height:44px;background:#fbf3dc;padding:.36rem .54rem}
button:focus-visible{outline:2px solid #345f4e;outline-offset:2px}
button[aria-disabled=true]{opacity:.55}button:not([aria-disabled=true]){cursor:pointer}
output{display:block;margin:.52rem 0 0;color:#536350;font-size:.86rem;overflow-wrap:anywhere}
.scope{margin:.45rem 0 0;font-size:.78rem;color:#665740}
[hidden]{display:none!important}
@media(max-width:605px){.layout{grid-template-columns:minmax(0,1fr);gap:.65rem}}
`;
const Base=globalThis.HTMLElement??class {};
export class AccessionTimeline extends Base {
 #events=normalizeAccessionEvents(sample);#index=0;#list;#sheet;#status;#buttons;#highlight;#animation;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Accession Timeline"><div class="layout"><nav aria-label="Accession events"><ol role="list"></ol></nav><div class="panel" role="region" aria-label="Accession event details"><div class="note-sheet"><p class="date"></p><h3></h3><p class="note"></p><p class="confidence"></p></div></div></div><div class="actions"><button type="button">Previous event</button><button type="button">Next event</button></div><output aria-live="polite" aria-label="Accession timeline status"></output><p class="scope">Dates and record confidence are supplied labels, not verified provenance.</p></section>`;
  const q=s=>root.querySelector(s);this.#list=q('ol');this.#sheet=q('.note-sheet');this.#status=q('output');this.#buttons=[...root.querySelectorAll('.actions button')];
  this.#list.addEventListener('click',e=>{
   const button=e.target.closest('button[data-event-index]');if(!button)return;
   this.#select(Number(button.dataset.eventIndex),'button');
  });
  this.#list.addEventListener('keydown',e=>{
   if(!e.target.matches('button[data-event-index]')||!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();
   const current=Number(e.target.dataset.eventIndex);
   const next=e.key==='Home'?0:e.key==='End'?this.#events.length-1:e.key==='ArrowUp'||e.key==='ArrowLeft'?current-1:current+1;
   this.#select(next,'keyboard',true);
  });
  this.#buttons[0].addEventListener('click',()=>this.#select(this.#index-1,'button'));
  this.#buttons[1].addEventListener('click',()=>this.#select(this.#index+1,'button'));
  this.#build();this.#draw();
 }
 connectedCallback(){for(const key of ['events','selectedId'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}}
 disconnectedCallback(){this.#animation?.cancel();}
 get events(){return this.#events.map(event=>({...event}));}
 set events(records){
  const id=this.selectedId,wasInList=this.#list.contains(this.shadowRoot.activeElement);
  this.#events=normalizeAccessionEvents(records);this.#index=this.#events.findIndex(event=>event.id===id);
  if(this.#index<0&&this.#events.length)this.#index=0;
  this.#build();this.#draw();
  if(wasInList)this.#highlight?.focus({preventScroll:true});
 }
 get selectedId(){return this.#events[this.#index]?.id??null;}
 set selectedId(id){const next=this.#events.findIndex(event=>event.id===id);if(next<0||next===this.#index)return;this.#index=next;this.#draw();}
 get value(){return this.#events[this.#index]?Object.freeze({...this.#events[this.#index]}):null;}
 #build(){
  const doc=this.ownerDocument;
  this.#list.replaceChildren(...this.#events.map((event,i)=>{
   const li=doc.createElement('li'),button=doc.createElement('button');button.type='button';button.className='event';button.dataset.eventIndex=String(i);button.dataset.eventId=event.id;
   button.setAttribute('aria-label',event.title);button.setAttribute('aria-describedby',`event-date-${i}`);
   const date=doc.createElement('span');date.id=`event-date-${i}`;date.className='date-stamp';date.textContent=event.dateLabel;
   const title=doc.createElement('span');title.className='title';title.textContent=event.title;
   button.append(date,title);li.append(button);return li;
  }));
 }
 #select(index,source,focus=false){
  if(!this.#events.length)return;
  const next=Math.max(0,Math.min(index,this.#events.length-1));
  if(next===this.#index){if(focus)this.#highlight?.focus();return;}
  this.#index=next;this.#draw(true);
  if(focus)this.#highlight?.focus();
  this.dispatchEvent(new CustomEvent('accessiontimelinechange',{detail:Object.freeze({id:this.selectedId,event:this.value,source}),bubbles:true,composed:true}));
 }
 #draw(animate=false){
  const event=this.value;
  this.#highlight=undefined;
  for(const button of this.#list.querySelectorAll('button')){
   const current=Number(button.dataset.eventIndex)===this.#index;
   if(current){button.setAttribute('aria-current','step');this.#highlight=button;}
   else button.removeAttribute('aria-current');
  }
  this.#sheet.querySelector('.date').textContent=event?.dateLabel??'';
  this.#sheet.querySelector('h3').textContent=event?.title??'No accession events available';
  this.#sheet.querySelector('.note').textContent=event?.note??'';
  this.#sheet.querySelector('.confidence').textContent=event?`Record confidence: ${event.confidence}.`:'';
  const label=event?`Event ${this.#index+1} of ${this.#events.length}: ${event.title}, ${event.dateLabel}.`:'No accession events.';
  if(this.#status.textContent!==label)this.#status.textContent=label;
  this.#buttons[0].setAttribute('aria-disabled',String(this.#index<=0));
  this.#buttons[1].setAttribute('aria-disabled',String(this.#index<0||this.#index>=this.#events.length-1));
  this.#animation?.cancel();
  if(animate&&typeof this.#sheet.animate==='function'&&!this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches){
   this.#animation=this.#sheet.animate([{transform:'translateX(-7px) translateY(3px)',opacity:.57},{transform:'translate(0)',opacity:1}],{duration:200,easing:'cubic-bezier(.22,.74,.42,1)'});
  }
 }
}
if(globalThis.customElements&&!customElements.get('sm-accession-timeline'))customElements.define('sm-accession-timeline',AccessionTimeline);
