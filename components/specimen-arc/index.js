const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const tints=['jade','ochre','cobalt','chalk'];
const validImage=(value)=>{
 const src=text(value,700);
 if(!src||/[\p{Cc}\\]/u.test(src)||src.startsWith('//'))return '';
 try{const parsed=new URL(src,'https://local.invalid/');return /^https?:$/.test(parsed.protocol)&&!parsed.username&&!parsed.password?src:'';}catch{return '';}
};
export function normalizeSpecimens(records){
 const seen=new Set();
 return (Array.isArray(records)?records.slice(0,24):[]).flatMap(record=>{
  const id=text(record?.id,80),title=text(record?.title,120);
  if(!id||!title||seen.has(id))return [];
  seen.add(id);
  return [{id,title,description:text(record.description,480),image:validImage(record.image),alt:text(record.alt,150),
   tint:tints.includes(record.tint)?record.tint:tints[(seen.size-1)%tints.length]}];
 });
}
export function settleSpecimenIndex(position,velocity,step,count,origin){
 if(!Number.isInteger(count)||count<=0)return -1;
 const start=Number.isFinite(origin)?clamp(Math.round(origin),0,count-1):0;
 if(![position,velocity,step].every(Number.isFinite)||step<=0)return start;
 const projected=position+clamp(velocity,-2.1,2.1)*125/step;
 return clamp(Math.round(projected),Math.max(0,start-2),Math.min(count-1,start+2));
}
const style=`
:host{display:block;color:#294036;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{--paper:#f5f0e3;background:var(--paper);border:1px solid #aeb2a0;padding:clamp(.65rem,2.4vw,1.4rem)}
.strip{height:clamp(12.8rem,47vw,23rem);position:relative;overflow:hidden;isolation:isolate;touch-action:pan-y;outline-offset:3px;cursor:grab;border-block:1px solid #9da796;background:#e5e7d9;perspective:720px}
.strip[data-drag]{cursor:grabbing;user-select:none}
.strip:focus-visible,button:focus-visible{outline:2px solid #366152;outline-offset:2px}
.track{position:absolute;inset:0;pointer-events:none}
.entry{position:absolute;top:14%;bottom:11%;width:var(--card-width,72%);left:50%;margin-left:calc(var(--card-width,72%)*-.5);display:grid;align-content:end;padding:clamp(.55rem,2.4vw,1.4rem);background:#d9ddca;border:1px solid #a3ab97;color:#4a6654;transform-origin:center;overflow:hidden}
.entry::before{content:'';position:absolute;inset:.65rem;border:1px solid #b4baa5;pointer-events:none}
.entry strong{font:500 clamp(.95rem,3vw,2rem)/1.12 Georgia,serif}
.entry small{font:.67rem monospace;letter-spacing:.12em;margin:.28rem 0 .35rem}
.entry .engraving{display:block;position:absolute;top:17%;left:20%;width:60%;height:43%;opacity:.66}
@media(max-width:590px){.entry{display:none!important}}

.card{position:absolute;left:50%;top:10%;height:80%;width:var(--card-width,75%);margin-left:calc(var(--card-width,75%)*-.5);background:#c9d9c5;border:1px solid #8f9e8a;display:grid;align-items:center;justify-items:center;transform-origin:center;overflow:hidden;contain:layout paint}
.card[data-center]{border-color:#52705e}
.card[data-tint=ochre],.plate[data-tint=ochre]{background:#e6bea7}
.card[data-tint=cobalt],.plate[data-tint=cobalt]{background:#c1cfe5}
.card[data-tint=chalk],.plate[data-tint=chalk]{background:#e5d7ba}
.card-label{position:absolute;top:.54rem;left:.55rem;right:.55rem;border-bottom:1px solid #56665270;padding-bottom:.26rem;overflow-wrap:anywhere;font:700 .68rem monospace;letter-spacing:.11em}
.card img,.plate img{display:block;max-width:93%;max-height:76%;object-fit:contain;filter:drop-shadow(0 .55rem .3rem #29382d42);pointer-events:none}
.card img:not([src]),.plate img:not([src]){display:none}
.fallback{width:65%;height:57%;border:1px solid #657b6e;background:repeating-radial-gradient(ellipse at 36% 42%,#f9efce50 0 4px,transparent 5px 12px),#759789;border-radius:58% 35% 51% 38% / 54% 52% 45% 38%;transform:rotate(-13deg);box-shadow:0 9px 12px #29382d39}
.card[data-tint=ochre] .fallback,.plate[data-tint=ochre] .fallback{background-color:#bc7959}
.card[data-tint=cobalt] .fallback,.plate[data-tint=cobalt] .fallback{background-color:#6688b1}
.card[data-tint=chalk] .fallback,.plate[data-tint=chalk] .fallback{background-color:#d3bc95}
.meta{padding:.65rem 0 .35rem}
.meta h3{font:500 clamp(1.4rem,4vw,2rem) Georgia,serif;margin:0;overflow-wrap:anywhere}
.meta p{font-size:.9rem;color:#536353;margin:.21rem 0;overflow-wrap:anywhere}
.actions{display:flex;flex-wrap:wrap;gap:.42rem}
button{min-height:44px;padding:.4rem .55rem;border:1px solid #8ca18e;background:#f9f2dd;color:#34493b;font:inherit;border-radius:3px}
button[aria-disabled=true]{opacity:.56}button:not([aria-disabled=true]){cursor:pointer}
.help{font-size:.79rem;color:#51634f;margin:.5rem 0 0}
output{display:block;margin:.42rem 0 0;font:.75rem monospace;color:#54634e}
dialog{max-width:min(32rem,calc(100vw - 2rem));width:100%;max-height:calc(100dvh - 3rem);overflow:auto;border:1px solid #879882;padding:.7rem;background:#f6efdf;color:#294036}
dialog::backdrop{background:#293c3469}
.plate{display:grid;place-items:center;min-height:9rem;height:clamp(9rem,40vh,19rem);border:1px solid #9f9e88;background:#c9d9c5}
dialog h3{font:500 1.65rem Georgia,serif;margin:.55rem 0 .22rem;overflow-wrap:anywhere}
dialog p{margin:.28rem 0 .54rem;overflow-wrap:anywhere}
[hidden]{display:none!important}
`;
const Base=globalThis.HTMLElement??class {};
export class SpecimenArc extends Base {
 #items=[];#index=-1;#position=0;#width=0;#step=250;#drag=null;#frame=0;#suppressUntil=0;#observer;
 #strip;#track;#entry;#title;#description;#status;#buttons;#dialog;#detailTitle;#detailDescription;#detailPlate;#detailImg;#detailFallback;#returnFocus;#cards=[];
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Specimen Arc"><div class="strip" tabindex="0" role="group" aria-label="Specimen strip" aria-describedby="strip-help"><div class="track" aria-hidden="true"><div class="entry" hidden><svg class="engraving" viewBox="0 0 120 90"><g fill="none" stroke="#6a8272"><ellipse cx="60" cy="45" rx="51" ry="24"/><ellipse cx="60" cy="45" rx="51" ry="24" transform="rotate(38 60 45)"/><ellipse cx="60" cy="45" rx="51" ry="24" transform="rotate(-38 60 45)"/><path d="M7 45h106M60 7v76"/></g></svg><strong>Field index</strong><small></small></div></div></div><div class="meta"><h3></h3><p></p></div><div class="actions"><button type="button">Previous specimen</button><button type="button">Next specimen</button><button type="button">View specimen</button></div><p class="help" id="strip-help">Drag sideways or use Left, Right, Home and End. View specimen opens the close-up.</p><output aria-label="Specimen position" aria-live="polite"></output><dialog aria-label="Specimen details"><div class="plate"><img decoding="async"><span class="fallback" aria-hidden="true"></span></div><h3></h3><p></p><button type="button" autofocus>Close details</button></dialog></section>`;
  const q=s=>root.querySelector(s);this.#strip=q('.strip');this.#track=q('.track');this.#entry=q('.entry');this.#title=q('.meta h3');this.#description=q('.meta p');this.#status=q('output');this.#buttons=[...root.querySelectorAll('.actions button')];this.#dialog=q('dialog');this.#detailTitle=q('dialog h3');this.#detailDescription=q('dialog p');this.#detailPlate=q('.plate');this.#detailImg=q('.plate img');this.#detailFallback=q('.plate .fallback');
  this.#buttons[0].addEventListener('click',()=>this.#select(this.#index-1,'button'));this.#buttons[1].addEventListener('click',()=>this.#select(this.#index+1,'button'));this.#buttons[2].addEventListener('click',()=>this.#open(this.#buttons[2]));
  this.#strip.addEventListener('keydown',event=>{
   const key=event.key;if(!['ArrowLeft','ArrowRight','Home','End','Enter',' '].includes(key))return;event.preventDefault();
   if(key==='Enter'||key===' ')this.#open(this.#strip);
   else this.#select(key==='ArrowLeft'?this.#index-1:key==='ArrowRight'?this.#index+1:key==='Home'?0:this.#items.length-1,'keyboard');
  });
  this.#strip.addEventListener('pointerdown',e=>this.#start(e));
  this.#strip.addEventListener('pointermove',e=>this.#move(e));
  this.#strip.addEventListener('pointerup',e=>this.#finish(e));
  for(const type of ['pointercancel','lostpointercapture'])this.#strip.addEventListener(type,e=>{if(e.pointerId===this.#drag?.id)this.#rollback();});
  this.#strip.addEventListener('click',e=>{
   if(performance.now()<this.#suppressUntil||!this.#items.length)return;
   const card=this.#cards.findIndex((element,i)=>!element.hidden&&this.#hit(e.clientX,e.clientY,element.getBoundingClientRect()));
   if(card===this.#index)this.#open(this.#strip);
   else if(card>=0)this.#select(card,'pointer');
  });
  q('dialog button').addEventListener('click',()=>this.#dialog.close());
  this.#dialog.addEventListener('close',()=>{this.#detailImg.removeAttribute('src');if(this.isConnected)this.#returnFocus?.focus({preventScroll:true});});
  this.#summary();
 }
 connectedCallback(){
  for(const key of ['specimens','selectedId'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}
  this.#observer=new ResizeObserver(()=>this.#measure());this.#observer.observe(this.#strip);this.#measure();
  this.ownerDocument.defaultView?.addEventListener('blur',this.#rollback);
  this.ownerDocument.defaultView?.addEventListener('keydown',this.#escape);
 }
 disconnectedCallback(){
  this.#observer?.disconnect();this.#stop();this.#release();if(this.#dialog.open)this.#dialog.close();
  this.ownerDocument.defaultView?.removeEventListener('blur',this.#rollback);
  this.ownerDocument.defaultView?.removeEventListener('keydown',this.#escape);
 }
 get specimens(){return this.#items.map(item=>({...item}));}
 set specimens(records){
  const id=this.selectedId;this.#stop();this.#release();if(this.#dialog.open)this.#dialog.close();
  this.#items=normalizeSpecimens(records);const index=this.#items.findIndex(item=>item.id===id);
  this.#index=index>=0?index:this.#items.length?0:-1;this.#position=Math.max(0,this.#index);
  this.#cards=this.#items.map(record=>this.#build(record));this.#track.replaceChildren(this.#entry,...this.#cards);this.#entry.querySelector('small').textContent=String(this.#items.length).padStart(2,'0')+' / SPECIMENS';this.#summary();this.#layout();
 }
 get selectedId(){return this.#items[this.#index]?.id??null;}
 set selectedId(id){const index=this.#items.findIndex(item=>item.id===id);if(index<0)return;this.#stop();this.#release();this.#index=index;this.#position=index;this.#summary();this.#layout();if(this.#dialog.open)this.#populate();}
 get value(){return this.#items[this.#index]?Object.freeze({...this.#items[this.#index]}):null;}
 #escape=e=>{if(e.key==='Escape'&&this.#drag){e.preventDefault();this.#rollback();}};
 #hit(x,y,r){return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;}
 #build(record){
  const doc=this.ownerDocument,card=doc.createElement('div');card.className='card';card.dataset.tint=record.tint;
  const label=doc.createElement('span');label.className='card-label';label.textContent=record.id.toUpperCase();
  const img=doc.createElement('img');img.decoding='async';img.alt='';
  const fallback=doc.createElement('span');fallback.className='fallback';
  img.addEventListener('load',()=>{img.hidden=false;fallback.hidden=true;});
  img.addEventListener('error',()=>{img.hidden=true;fallback.hidden=false;});
  card.append(label,img,fallback);
  return card;
 }
 #measure(){
  this.#width=this.#strip.clientWidth;
  this.#step=Math.max(115,Math.min(340,this.#width*.67));
  this.#strip.style.setProperty('--card-width',`${this.#step-7}px`);this.#layout();
 }
 #layout(){
  if(!this.#width)return;
  this.#entry.hidden=!this.#items.length||this.#position>1.35;
  const entryDistance=1+this.#position;
  this.#entry.style.transform=`translate3d(${-entryDistance*this.#step}px,${Math.min(16,entryDistance*12)}px,0) rotateY(15deg) scale(.86)`;
  for(let i=0;i<this.#cards.length;i++){
   const card=this.#cards[i],record=this.#items[i],distance=i-this.#position,absolute=Math.abs(distance);
   card.hidden=absolute>2.2;
   if(card.hidden)continue;
   const depth=Math.min(1.5,absolute),x=distance*this.#step;
   card.style.transform=`translate3d(${x}px,${depth*12}px,0) rotateY(${Math.sign(distance)*-depth*13}deg) scale(${1-depth*.135})`;
   card.style.zIndex=String(100-Math.round(depth*30));
   card.toggleAttribute('data-center',i===this.#index);
   const image=card.querySelector('img');
   if(record.image&&absolute<=1.65&&!image.hasAttribute('src'))image.src=record.image;
  }
 }
 #summary(){
  const item=this.value;
  this.#title.textContent=item?.title??'No specimens supplied';this.#description.textContent=item?.description??'';
  [this.#index<=0,this.#index<0||this.#index>=this.#items.length-1,!item].forEach((flag,i)=>this.#buttons[i].setAttribute('aria-disabled',String(flag)));
  this.#status.textContent=item?`${this.#index+1} of ${this.#items.length}: ${item.title}.`:'No specimens available.';
 }
 #open(trigger){
  if(!this.value||this.#dialog.open||typeof this.#dialog.showModal!=='function')return;
  this.#returnFocus=trigger;this.#populate();this.#dialog.showModal();
 }
 #populate(){
  const item=this.value;if(!item)return;
  this.#detailTitle.textContent=item.title;this.#detailDescription.textContent=item.description;
  this.#detailPlate.dataset.tint=item.tint;this.#detailImg.alt=item.alt;
  this.#detailImg.hidden=true;this.#detailFallback.hidden=false;
  this.#detailImg.onload=()=>{this.#detailImg.hidden=false;this.#detailFallback.hidden=true;};
  this.#detailImg.onerror=()=>{this.#detailImg.hidden=true;this.#detailFallback.hidden=false;};
  if(item.image)this.#detailImg.src=item.image;else this.#detailImg.removeAttribute('src');
 }
 #stop(){if(this.#frame){this.ownerDocument.defaultView?.cancelAnimationFrame(this.#frame);this.#frame=0;}}
 #settle(target,velocity=0){
  this.#stop();const from=this.#position,view=this.ownerDocument.defaultView;
  if(!view||view.matchMedia('(prefers-reduced-motion: reduce)').matches||Math.abs(target-from)<.004){this.#position=target;this.#layout();return;}
  const start=view.performance.now(),duration=clamp(180+Math.abs(target-from)*100+Math.abs(velocity)*23,180,425);
  const tick=(now)=>{
   const t=clamp((now-start)/duration,0,1),ease=1-(1-t)**3;
   this.#position=from+(target-from)*ease;this.#layout();
   if(t<1)this.#frame=view.requestAnimationFrame(tick);else this.#frame=0;
  };
  this.#frame=view.requestAnimationFrame(tick);
 }
 #select(index,source,velocity=0){
  if(!this.#items.length)return;
  const target=clamp(index,0,this.#items.length-1),changed=target!==this.#index;
  this.#index=target;this.#settle(target,velocity);
  if(!changed)return;
  this.#summary();
  this.dispatchEvent(new CustomEvent('specimenarcchange',{detail:Object.freeze({id:this.selectedId,specimen:this.value,source}),bubbles:true,composed:true}));
 }
 #start(e){
  if(!e.isPrimary||e.button!==0||this.#drag||!this.#items.length)return;
  this.#stop();this.#drag={id:e.pointerId,x:e.clientX,y:e.clientY,position:this.#position,origin:this.#index,captured:false,lastX:e.clientX,lastT:e.timeStamp,velocity:0};
 }
 #move(e){
  const g=this.#drag;if(!g||e.pointerId!==g.id)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.captured){
   if(Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)*1.1){this.#release();this.#settle(this.#index);return;}
   if(Math.abs(dx)<7||Math.abs(dx)<=Math.abs(dy))return;
   try{this.#strip.setPointerCapture(e.pointerId);}catch{this.#rollback();return;}
   g.captured=true;this.#strip.setAttribute('data-drag','');
  }
  const elapsed=Math.max(10,e.timeStamp-g.lastT);
  g.velocity=clamp(.25*g.velocity+.75*(g.lastX-e.clientX)/elapsed,-2.1,2.1);
  g.lastX=e.clientX;g.lastT=e.timeStamp;
  this.#position=clamp(g.position-dx/this.#step,0,this.#items.length-1);this.#layout();
 }
 #finish(e){
  const g=this.#drag;if(!g||e.pointerId!==g.id)return;
  this.#release();
  if(!g.captured){this.#settle(this.#index);return;}
  this.#suppressUntil=performance.now()+370;
  const velocity=e.timeStamp-g.lastT>105?0:g.velocity;
  this.#select(settleSpecimenIndex(this.#position,velocity,this.#step,this.#items.length,g.origin),'pointer',velocity);
 }
 #release(){
  const id=this.#drag?.id;this.#drag=null;this.#strip.removeAttribute('data-drag');
  if(id!==undefined&&this.#strip.hasPointerCapture(id))this.#strip.releasePointerCapture(id);
 }
 #rollback=()=>{const captured=this.#drag?.captured;if(!this.#drag)return;this.#release();if(captured)this.#suppressUntil=performance.now()+370;this.#settle(this.#index);};
}
if(globalThis.customElements&&!customElements.get('sm-specimen-arc'))customElements.define('sm-specimen-arc',SpecimenArc);
