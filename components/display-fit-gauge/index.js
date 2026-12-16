const dims=['specimenWidth','specimenDepth','mountWidth','mountDepth'];
const defaults={specimenWidth:160,specimenDepth:100,mountWidth:135,mountDepth:200,clearance:10,turned:false};
const clamp=(n,min,max,fallback)=>Number.isFinite(n)?Math.max(min,Math.min(max,Math.round(n))):fallback;
export function normalizeDisplayFit(value){
 return {...Object.fromEntries(dims.map(key=>[key,clamp(value?.[key],1,2000,defaults[key])])),clearance:clamp(value?.clearance,0,250,defaults.clearance),turned:value?.turned===true};
}
export function assessDisplayFit(value){
 const {specimenWidth,specimenDepth,mountWidth,mountDepth,clearance,turned}=normalizeDisplayFit(value);
 const requiredWidth=(turned?specimenDepth:specimenWidth)+2*clearance,requiredDepth=(turned?specimenWidth:specimenDepth)+2*clearance;
 const widthRemaining=mountWidth-requiredWidth,depthRemaining=mountDepth-requiredDepth;
 return {requiredWidth,requiredDepth,widthRemaining,depthRemaining,fits:widthRemaining>=0&&depthRemaining>=0};
}
const same=(a,b)=>Object.keys(defaults).every(key=>a[key]===b[key]);
const signed=n=>n>0?'+'+n:String(n);
const summary=a=>`${a.fits?'Fits':'Does not fit'} · needs ${a.requiredWidth} × ${a.requiredDepth} mm · width ${signed(a.widthRemaining)} mm, depth ${signed(a.depthRemaining)} mm remaining.`;
const style=`
:host{display:block;color:#38453f;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{border:1px solid #aba88d;padding:clamp(.72rem,2.6vw,1.4rem);background:#f0ecda}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.55rem}
label{display:grid;gap:.23rem;min-width:0;font-size:.85rem;font-weight:650}
input,button{min-height:44px;min-width:0;padding:.4rem .55rem;background:#fbf2dc;border:1px solid #96866f;border-radius:3px;color:inherit;font:inherit}
input[aria-invalid=true]{border:2px solid #8d4038}
:focus-visible{outline:2px solid #4c6755;outline-offset:2px}
.turn{display:flex;align-items:center;gap:.44rem;min-height:44px}
.turn input{min-height:0;width:1.05rem;height:1.05rem;margin:0;accent-color:#526b58}
.layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:.7rem;margin:.54rem 0}
.tray{position:relative;background:#e8e9d7;border:1px solid #a8ad93;padding:.4rem;min-height:10rem}
svg{display:block;width:100%;height:auto}
#ceramic{transform-box:fill-box;transform-origin:center}
.mount-key{display:flex;flex-wrap:wrap;gap:.3rem .6rem;margin:.28rem .28rem .38rem;font-size:.72rem;color:#526358}
.mount-key span::before{display:inline-block;content:'';width:.8rem;height:.08rem;background:#617c68;margin:0 .27rem .22rem 0}
.mount-key span:nth-child(2)::before{background:#865443}
.mount-key span:nth-child(3)::before{background:#b48e6a}
.comparison{display:grid;align-content:start;gap:.42rem}
.comparison p{margin:0;font-size:.82rem;overflow-wrap:anywhere}
.result{padding:.52rem .6rem;background:#faf0d9;border:1px solid #aca386}
.result[data-active]{border-left:4px solid #647b60}
.result strong{display:block;font:700 .76rem monospace;text-transform:uppercase;color:#534d3e}
.actions{display:flex;flex-wrap:wrap;gap:.44rem;margin-top:.54rem}
button[aria-disabled=true]{opacity:.55}button:not([aria-disabled=true]){cursor:pointer}
output{display:block;margin:.56rem 0 0;color:#5c4b40;font-size:.86rem;overflow-wrap:anywhere}
.note{font-size:.78rem;color:#635647;margin:.43rem 0 0}
@media(max-width:620px){.layout{grid-template-columns:1fr}}
@media(max-width:460px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;
const art=`<svg viewBox="0 0 420 250" aria-hidden="true"><defs><pattern id="grid" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0v14" stroke="#aab7a0" stroke-width=".65" fill="none"/></pattern><pattern id="slip" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M2 6h3m6 7h4" stroke="#997657" stroke-width=".7" opacity=".54"/><circle cx="5" cy="14" r="1" fill="#f4ddb7"/></pattern></defs>
<path d="M0 0h420v250H0z" fill="url(#grid)"/>
<path d="M15 125h390M210 14v222" stroke="#a9a886" stroke-dasharray="3 5"/>
<rect class="mount" stroke="#536f60" stroke-width="1.8" fill="#b6c6a1" fill-opacity=".34"/>
<rect class="required" stroke="#855042" stroke-width="1.7" stroke-dasharray="4 4" fill="none"/>
<g id="ceramic"><rect class="footprint" fill="none" stroke="#a57b59" stroke-width="1.25"/><g class="silhouette"><path class="clay" fill="#d8b58b" stroke="#896c58" stroke-width="1.5"/><path class="grit" fill="url(#slip)"/></g></g>
<path class="calipers" fill="none" stroke="#6f7a5a" stroke-width="2"/>
<path d="M18 20h47m-47 6h23m314 198h47m-22 6h22" stroke="#7b8a71"/>
</svg>`;
const Base=globalThis.HTMLElement??class {};
export class DisplayFitGauge extends Base {
 #applied=normalizeDisplayFit();#draft=normalizeDisplayFit();#valid=true;#fields;#turn;#apply;#cancel;#status;#original;#turned;#svg;#lastTurn=false;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Display Fit Gauge"><form><div class="grid"><label>Specimen width<input type="number" name="specimenWidth" min="1" max="2000" step="1" required></label><label>Specimen depth<input type="number" name="specimenDepth" min="1" max="2000" step="1" required></label><label>Mount width<input type="number" name="mountWidth" min="1" max="2000" step="1" required></label><label>Mount depth<input type="number" name="mountDepth" min="1" max="2000" step="1" required></label><label>Clearance per side<input type="number" name="clearance" min="0" max="250" step="1" required></label></div><label class="turn"><input type="checkbox">Turn 90 degrees</label><div class="layout"><div class="tray">${art}<p class="mount-key"><span>Mount</span><span>Required with clearance</span><span>Footprint</span></p></div><div class="comparison" role="region" aria-label="Orientation comparison"><div class="result original"><strong>As drawn</strong><p></p></div><div class="result turned"><strong>Turned 90°</strong><p></p></div></div></div><div class="actions"><button type="submit">Apply fit</button><button type="button">Cancel preview</button></div></form><output aria-label="Display fit status" aria-live="polite"></output><p class="note">All dimensions in millimeters. This is a rectangular footprint comparison, not a mount safety or installation assessment.</p></section>`;
  const q=s=>root.querySelector(s);this.#fields=[...root.querySelectorAll('input[type=number]')];this.#turn=q('input[type=checkbox]');
  [this.#apply,this.#cancel]=root.querySelectorAll('button');this.#status=q('output');this.#original=q('.original');this.#turned=q('.turned');this.#svg=q('svg');
  for(const field of this.#fields)field.addEventListener('input',()=>this.#edit());
  this.#turn.addEventListener('change',()=>{this.#draft.turned=this.#turn.checked;this.#draw(true);});
  q('form').addEventListener('submit',e=>{e.preventDefault();this.#commit();});
  this.#cancel.addEventListener('click',()=>this.#restore());
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&(!this.#valid||!same(this.#draft,this.#applied))){e.preventDefault();this.#restore();}});
  this.#sync();
 }
 connectedCallback(){if(Object.hasOwn(this,'settings')){const value=this.settings;delete this.settings;this.settings=value;}}
 get settings(){return this.value;}
 set settings(value){this.#applied=normalizeDisplayFit(value);this.#draft={...this.#applied};this.#sync();}
 get value(){return Object.freeze({...this.#applied});}
 get preview(){return Object.freeze({...this.#draft});}
 get assessment(){return Object.freeze(assessDisplayFit(this.#draft));}
 #sync(){this.#valid=true;for(const field of this.#fields){field.value=String(this.#draft[field.name]);field.removeAttribute('aria-invalid');}this.#turn.checked=this.#draft.turned;this.#draw();}
 #edit(){
  this.#valid=this.#fields.every(field=>field.validity.valid);
  for(const field of this.#fields)field.setAttribute('aria-invalid',String(!field.validity.valid));
  if(this.#valid)for(const field of this.#fields)this.#draft[field.name]=field.valueAsNumber;
  this.#draw();
 }
 #draw(animate=false){
  const value=this.#draft,a=this.assessment,b=this.#applied,dirty=!same(value,b);
  for(const [element,turned] of [[this.#original,false],[this.#turned,true]]){
   element.toggleAttribute('data-active',value.turned===turned);
   element.querySelector('p').textContent=summary(assessDisplayFit({...value,turned}));
  }
  this.#apply.setAttribute('aria-disabled',String(!this.#valid||!dirty));this.#cancel.setAttribute('aria-disabled',String(this.#valid&&!dirty));
  const clear=this.#valid?`Preview ${value.turned?'turned':'as drawn'}: ${summary(a)} Applied ${b.turned?'turned':'as drawn'}: ${assessDisplayFit(b).fits?'fits':'does not fit'}.`:'Use whole dimensions from 1 to 2000 mm and clearance from 0 to 250 mm. Last valid dimensions remain shown.';
  if(this.#status.textContent!==clear)this.#status.textContent=clear;
  this.#drawing(value,a,animate);
 }
 #drawing(value,a,animate){
  // Uniform scale for the mount, footprint and clearance outline (both axes).
  const scale=Math.min(318/Math.max(value.mountWidth,a.requiredWidth),192/Math.max(value.mountDepth,a.requiredDepth));
  const rect=(cls,w,h)=>{const element=this.#svg.querySelector(cls);const x=210-w*scale/2,y=125-h*scale/2;
   for(const [key,value] of Object.entries({x,y,width:w*scale,height:h*scale}))element.setAttribute(key,String(value));return [x,y,w*scale,h*scale];};
  const [mx,my,mw,mh]=rect('.mount',value.mountWidth,value.mountDepth);
  rect('.required',a.requiredWidth,a.requiredDepth);
  rect('.footprint',value.turned?value.specimenDepth:value.specimenWidth,value.turned?value.specimenWidth:value.specimenDepth);
  const w=value.specimenWidth*scale,h=value.specimenDepth*scale,x=210-w/2,y=125-h/2;
  this.#svg.querySelector('.silhouette').setAttribute('transform',value.turned?'rotate(90 210 125)':'rotate(0 210 125)');
  const shape=`M${x+w*.15} ${y+h*.15} Q${x+w*.46} ${y-h*.015} ${x+w*.78} ${y+h*.11} Q${x+w*.96} ${y+h*.18} ${x+w*.94} ${y+h*.63} Q${x+w*.92} ${y+h*.94} ${x+w*.61} ${y+h*.93} Q${x+w*.38} ${y+h*.95} ${x+w*.14} ${y+h*.82} Q${x-w*.02} ${y+h*.57} ${x+w*.15} ${y+h*.15}Z`;
  for(const cls of ['.clay','.grit'])this.#svg.querySelector(cls).setAttribute('d',shape);
  this.#svg.querySelector('.calipers').setAttribute('d',`M${mx-4} ${my-8}v-8h9 M${mx+mw-5} ${my-16}h9v8 M${mx-4} ${my+mh+8}v8h9 M${mx+mw-5} ${my+mh+16}h9v-8`);
  const source=this.#svg.querySelector('#ceramic');
  if(this.#lastTurn!==value.turned){
   source.getAnimations().forEach(anim=>anim.cancel());
   if(animate&&typeof source.animate==='function'&&!this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches)source.animate([{transform:`rotate(${value.turned?-20:20}deg)`,opacity:.58},{transform:'rotate(0)',opacity:1}],{duration:205,easing:'ease-out'});
  }
  this.#lastTurn=value.turned;
 }
 #restore(){if(this.#valid&&same(this.#draft,this.#applied))return;this.#draft={...this.#applied};this.#sync();}
 #commit(){
  if(!this.#valid||same(this.#draft,this.#applied))return;
  this.#applied={...this.#draft};this.#draw();
  this.dispatchEvent(new CustomEvent('displayfitgaugechange',{detail:this.value,bubbles:true,composed:true}));
 }
}
if(globalThis.customElements&&!customElements.get('sm-display-fit-gauge'))customElements.define('sm-display-fit-gauge',DisplayFitGauge);
