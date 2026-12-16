const demo=[
 {id:'rim',label:'Rim nick',x:46,y:24,note:'A small notch interrupts the top ridge of the carved tablet.'},
 {id:'stamp',label:"Maker's stamp",x:60,y:59,note:'A shallow rectangular impression appears below the centerline.'},
 {id:'tool',label:'Tool trace',x:29,y:70,note:'Three angled grooves remain visible near the lower left edge.'}
];
const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
export function normalizeObjectDetails(records){
 const seen=new Set();
 return (Array.isArray(records)?records.slice(0,24):[]).flatMap(record=>{
  const id=text(record?.id,80),label=text(record?.label,140),x=record?.x,y=record?.y;
  if(!id||!label||seen.has(id)||![x,y].every(n=>Number.isFinite(n)&&n>=0&&n<=100))return [];
  seen.add(id);return [{id,label,x,y,note:text(record.note,640)}];
 });
}
export function normalizeObjectImage(record){
 const src=text(record?.src,700),alt=text(record?.alt,180);
 if(!src||/[\p{Cc}\\]/u.test(src)||src.startsWith('//'))return null;
 try{const u=new URL(src,'https://local.invalid/');return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?{src,alt}:null;}catch{return null;}
}
const style=`
:host{display:block;color:#394c41;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{background:#efebdb;border:1px solid #a9ab93;padding:clamp(.66rem,2.7vw,1.35rem)}
.layout{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:.65rem;align-items:start}
.mat{border:1px solid #a4a895;padding:23px;background:#e1e3d4}
.plate{isolation:isolate;position:relative;aspect-ratio:1.47;background:#eee9d7;border:1px solid #adb09c}
.plate>.relief,.plate>img,.leader{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.plate>img{object-fit:fill}
.leader{z-index:2}
.leader line{stroke:#6c624f;stroke-width:.45;stroke-dasharray:1.4 .6}
.pin{position:absolute;z-index:3;transform:translate(-50%,-50%);width:44px;height:44px;display:grid;place-items:center;background:transparent;padding:0;border:0}
.pin span{display:grid;place-items:center;width:1.52rem;height:1.52rem;border:1.5px solid #623f39;background:#f8e0ae;color:#583a32;border-radius:50%;font:700 .78rem monospace}
.pin[aria-pressed=true]{z-index:4}
.pin[aria-pressed=true] span{border:3px double #6e463a;border-radius:2px;background:#f3d197;box-shadow:0 0 0 4px #ffefd7b0}
.pin:focus-visible{z-index:5}
.side{min-width:0}
h3{font:500 1.35rem Georgia,serif;margin:0 0 .42rem}
ol{list-style:none;padding:0;margin:0;display:grid;gap:.35rem}
button{font:inherit;color:#3e5144;cursor:pointer}
.index{width:100%;min-height:44px;display:grid;grid-template-columns:1.55rem minmax(0,1fr);gap:.38rem;align-items:center;text-align:left;padding:.34rem .46rem;border:1px solid #a39f8a;background:#fbf2dc;overflow-wrap:anywhere}
.index span:first-child{font:700 .72rem monospace;color:#805b48}
.index[aria-pressed=true]{border-left:4px solid #7b5b50;background:#e6e8d6}
:focus-visible{outline:2px solid #476e5d;outline-offset:2px}
.note{border:1px solid #aba38a;background:#f8eed8;padding:.55rem .63rem;margin:.64rem 0 0;box-shadow:2px 2px 0 #d4c9ad;overflow-wrap:anywhere}
.note p{font-size:.88rem;margin:.3rem 0 .12rem;color:#554b43}
output{display:block;margin:.55rem 0 0;font-size:.83rem;color:#536455}
[hidden]{display:none!important}
@media(max-width:640px){.layout{grid-template-columns:minmax(0,1fr)}}
`;
const art=`<svg class="relief" viewBox="0 0 450 306" preserveAspectRatio="none" aria-hidden="true">
<defs><pattern id="clay-grain" width="17" height="13" patternUnits="userSpaceOnUse"><path d="M0 6h2m8 4h3m0-8h1" stroke="#a8805c" opacity=".46" fill="none"/></pattern></defs>
<path d="M14 13h422v280H14z" fill="none" stroke="#c5bba0"/>
<path d="M26 25h16m-16 0v16m382-16h16m0 0v16m-398 224v16h16m382-16v16h-16" fill="none" stroke="#9b9e8a"/>
<path d="M103 72q26-16 66-12l30 6 7-5 10 8q49-5 98 9l25 28-12 121-34 20-170-3-29-23-16-118z" transform="translate(4 7)" fill="#765f4c" opacity=".2"/>
<path class="tablet" d="M103 72q26-16 66-12l30 6 7-5 10 8q49-5 98 9l25 28-12 121-34 20-170-3-29-23-16-118z" fill="#d7b48d" stroke="#95775c" stroke-width="2"/>
<path d="M103 72q26-16 66-12l30 6 7-5 10 8q49-5 98 9l25 28-12 121-34 20-170-3-29-23-16-118z" fill="url(#clay-grain)"/>
<path d="M105 85q27-14 71-9l28 6 15-4 83 11 22 22-11 106-27 17-157-3-23-17-14-107z" fill="none" stroke="#af8868" stroke-width="2"/>
<path d="M137 155q40-40 103-36 31 1 67 25l-24 5-7 24-17-14q-40 19-82 7l-21 8z" fill="#c59c77" stroke="#a67d60" stroke-width="2"/>
<path d="M146 151q49-30 94-23 30 4 55 17m-130 4q44-17 90-14m-105 83 19-13m-34 8 22-13m-32 8 22-14m111-16 28 3-1 17-29-4z" fill="none" stroke="#9c7352" stroke-width="2"/>
<path d="M265 183l12 3m-12 5 12 2" fill="none" stroke="#8e634b"/>
<circle cx="272" cy="139" r="3" fill="#805f4c"/>
<path d="M52 265h62m-62-4v8m20-8v8m21-8v8m21-8v8" stroke="#7d8c77"/>
</svg>`;
const Base=globalThis.HTMLElement??class {};
export class ObjectDetailMap extends Base {
 #details=normalizeObjectDetails(demo);#id='rim';#image=null;#plate;#relief;#picture;#leader;#index;#note;#title;#status;#pins=[];#buttons=[];#animation;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Object Detail Map"><div class="layout"><div class="mat"><div class="plate" role="group" aria-label="Object plate">${art}<img decoding="async" alt="" hidden><svg class="leader" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line/></svg></div></div><div class="side"><nav aria-label="Object detail index"><h3>Detail index</h3><ol role="list"></ol></nav><div class="note" role="region" aria-label="Object detail note"><h3></h3><p></p></div><output aria-label="Object detail status" aria-live="polite"></output></div></div></section>`;
  const q=s=>root.querySelector(s);this.#plate=q('.plate');this.#relief=q('.relief');this.#picture=q('img');this.#leader=q('.leader line');this.#index=q('ol');this.#note=q('.note');this.#title=q('.note h3');this.#status=q('output');
  this.#plate.addEventListener('click',e=>{const button=e.target.closest('button[data-detail-id]');if(button)this.#select(button.dataset.detailId,'plate');});
  this.#index.addEventListener('click',e=>{const button=e.target.closest('button[data-detail-id]');if(button)this.#select(button.dataset.detailId,'index');});
  this.#picture.addEventListener('load',()=>{if(this.#image){this.#picture.hidden=false;this.#relief.toggleAttribute('hidden',true);}});
  this.#picture.addEventListener('error',()=>{this.#picture.hidden=true;this.#relief.toggleAttribute('hidden',false);});
  this.#build();this.#draw();
 }
 connectedCallback(){for(const key of ['details','image','selectedId'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}}
 disconnectedCallback(){this.#animation?.cancel();}
 get details(){return this.#details.map(item=>({...item}));}
 set details(records){
  const active=this.shadowRoot.activeElement,kind=active?.classList.contains('index')?'index':active?.classList.contains('pin')?'pin':null;
  this.#details=normalizeObjectDetails(records);this.#id=(this.#details.find(item=>item.id===this.#id)??this.#details[0])?.id??null;
  this.#build();this.#draw();
  if(kind){const buttons=kind==='index'?this.#buttons:this.#pins;buttons.find(button=>button.dataset.detailId===this.#id)?.focus({preventScroll:true});}
 }
 get image(){return this.#image?Object.freeze({...this.#image}):null;}
 set image(value){
  this.#image=normalizeObjectImage(value);this.#picture.hidden=true;this.#relief.toggleAttribute('hidden',false);
  this.#picture.alt=this.#image?.alt??'';
  if(this.#image)this.#picture.src=this.#image.src;else this.#picture.removeAttribute('src');
 }
 get selectedId(){return this.#id;}
 set selectedId(id){if(this.#details.some(item=>item.id===id)){this.#id=id;this.#draw();}}
 get value(){const item=this.#details.find(record=>record.id===this.#id);return item?Object.freeze({...item}):null;}
 #build(){
  const doc=this.ownerDocument,rows=[];
  this.#pins.forEach(pin=>pin.remove());this.#pins=[];this.#buttons=[];
  this.#details.forEach((item,i)=>{
   const pin=doc.createElement('button');pin.className='pin';pin.type='button';pin.dataset.detailId=item.id;pin.setAttribute('aria-label',`Locate ${item.label}`);
   pin.style.left=`${item.x}%`;pin.style.top=`${item.y}%`;
   const num=doc.createElement('span');num.textContent=String(i+1);num.setAttribute('aria-hidden','true');pin.append(num);this.#pins.push(pin);
   const row=doc.createElement('li'),button=doc.createElement('button');button.className='index';button.type='button';button.dataset.detailId=item.id;
   const count=doc.createElement('span');count.textContent=String(i+1).padStart(2,'0');count.setAttribute('aria-hidden','true');
   const label=doc.createElement('span');label.textContent=item.label;button.append(count,label);row.append(button);
   rows.push(row);this.#buttons.push(button);
  });
  this.#plate.append(...this.#pins);this.#index.replaceChildren(...rows);
 }
 #select(id,source){
  if(id===this.#id||!this.#details.some(item=>item.id===id))return;
  this.#id=id;this.#draw(true);this.dispatchEvent(new CustomEvent('objectdetailmapchange',{detail:Object.freeze({id,detail:this.value,source}),bubbles:true,composed:true}));
 }
 #draw(animate=false){
  const item=this.value;
  for(const button of [...this.#pins,...this.#buttons])button.setAttribute('aria-pressed',String(button.dataset.detailId===this.#id));
  this.#title.textContent=item?.label??'No marked details';
  this.#note.querySelector('p').textContent=item?.note||'';
  this.#leader.parentElement.toggleAttribute('hidden',!item);
  if(item)for(const [key,value] of Object.entries({x1:item.x,y1:item.y,x2:item.x<49?99:1,y2:item.y}))this.#leader.setAttribute(key,String(value));
  this.#status.textContent=item?`Detail ${this.#details.findIndex(record=>record.id===item.id)+1} of ${this.#details.length}: ${item.label}.`:'No object details available.';
  this.#animation?.cancel();
  if(animate&&typeof this.#note.animate==='function'&&!this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches){
   this.#animation=this.#note.animate([{transform:'translateY(5px)',opacity:.62},{transform:'translateY(0)',opacity:1}],{duration:185,easing:'ease-out'});
  }
 }
}
if(globalThis.customElements&&!customElements.get('sm-object-detail-map'))customElements.define('sm-object-detail-map',ObjectDetailMap);
