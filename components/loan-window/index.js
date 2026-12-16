const defaults={min:'2026-08-01',max:'2026-08-31'};
const initial={start:'2026-08-04',end:'2026-08-07'};
const monthDays=[31,28,31,30,31,30,31,31,30,31,30,31];
export function civilDay(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;
 const [year,month,days]=value.split('-').map(Number);
 if(year<1||month<1||month>12||days<1)return null;
 const leap=y=>y%4===0&&(y%100!==0||y%400===0);
 if(days>monthDays[month-1]+(month===2&&leap(year)?1:0))return null;
 const y=year-1;
 return y*365+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)+monthDays.slice(0,month-1).reduce((sum,value)=>sum+value,0)+(month>2&&leap(year)?1:0)+days-1;
}
export function normalizeLoanBounds(bounds){
 const a=civilDay(bounds?.min),b=civilDay(bounds?.max);
 return a!==null&&b!==null&&a<=b?{min:bounds.min,max:bounds.max}:{...defaults};
}
export function normalizeLoanBlackouts(records){
 return [...new Set((Array.isArray(records)?records.slice(0,64):[]).filter(date=>civilDay(date)!==null))].sort();
}
export function validateLoanWindow(range,bounds,blackouts=[]){
 const {min,max}=normalizeLoanBounds(bounds);
 const start=typeof range?.start==='string'?range.start.slice(0,16):'',end=typeof range?.end==='string'?range.end.slice(0,16):'';
 const a=civilDay(start),b=civilDay(end);
 let reason=null;
 if(!start||!end)reason='missing';
 else if(a===null||b===null)reason='invalid-date';
 else if(a>b)reason='reversed';
 else if(start<min||end>max)reason='out-of-bounds';
 else if(normalizeLoanBlackouts(blackouts).some(date=>date>=start&&date<=end))reason='blackout';
 return {valid:reason===null,reason,start,end,days:reason===null?b-a+1:null};
}
const same=(a,b)=>a?.start===b?.start&&a?.end===b?.end;
const style=`
:host{display:block;color:#394e43;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{padding:clamp(.68rem,2.6vw,1.36rem);border:1px solid #a6ac93;background:#efebd9}
.rail{border:1px solid #a9ac8f;background:#e4e8d7;padding:.47rem .64rem .58rem;margin-bottom:.7rem}
.rail-title{font:700 .72rem monospace;color:#536f5a;letter-spacing:.1em;margin:.05rem 0 .45rem}
.slot{position:relative;height:2.5rem;border:1px solid #96a489;background:repeating-linear-gradient(90deg,#aab89f 0 1px,transparent 1px 8%),#f7f0d9;overflow:hidden}
.fill{position:absolute;top:.47rem;bottom:.47rem;left:var(--start,0%);width:var(--width,0%);background:#9eb9a0;border:1px solid #536e5c;box-shadow:0 2px 0 #778d7560;transition:left 160ms ease-out,width 160ms ease-out}
.fill[data-conflict]{background:#dfbf9b;border-color:#8d5f49}
.blackout{position:absolute;width:2px;top:.2rem;bottom:.2rem;transform:translateX(-50%);background:#8c554a;z-index:2}
.blackout::after{content:'×';position:absolute;top:-.36rem;left:-.23rem;font:700 .73rem monospace;color:#743f37}
.rail-labels{display:flex;justify-content:space-between;gap:.25rem;margin:.35rem 0 0;font:700 .71rem monospace;overflow-wrap:anywhere;color:#5c6e52}
.fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem}
label{display:grid;gap:.28rem;font-weight:650;font-size:.88rem}
input,button{min-width:0;min-height:44px;background:#fbf1d9;color:#344d40;border:1px solid #8a9a84;border-radius:3px;padding:.4rem .48rem;font:inherit}
input[type=date]{width:100%;appearance:auto}
input[aria-invalid=true]{border-color:#a05b4c}
button[aria-disabled=true]{opacity:.55}button:not([aria-disabled=true]){cursor:pointer}
:focus-visible{outline:2px solid #3b6c58;outline-offset:2px}
.blackouts{font-size:.84rem;margin:.58rem 0;color:#624d42;overflow-wrap:anywhere}
.actions{display:flex;flex-wrap:wrap;gap:.44rem;margin:.52rem 0 0}
output{display:block;margin:.56rem 0 0;font-size:.87rem;color:#536352;overflow-wrap:anywhere}
.note{margin:.43rem 0 0;font-size:.78rem;color:#665944}
[hidden]{display:none!important}
@media(max-width:355px){.fields{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){.fill{transition:none}}
`;
const Base=globalThis.HTMLElement??class {};
export class LoanWindow extends Base {
 #bounds=normalizeLoanBounds();#blackouts=['2026-08-13','2026-08-24'];#applied={...initial};#draft={...initial};
 #fields;#labels;#fill;#slot;#markers;#blackoutText;#status;#buttons;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Loan Window"><div class="rail" aria-hidden="true"><p class="rail-title">LENDING DESK / DATE STRIP</p><div class="slot"><div class="fill"></div><div class="markers"></div></div><p class="rail-labels"><span></span><span></span></p></div><form><div class="fields"><label>Start date<input type="date" name="start" required></label><label>End date<input type="date" name="end" required></label></div><p class="blackouts"></p><div class="actions"><button type="submit">Apply window</button><button type="button">Cancel preview</button></div></form><output aria-label="Loan window status" aria-live="polite"></output><p class="note">Both dates count. This is a local plan, not a booking.</p></section>`;
  const q=s=>root.querySelector(s);this.#fields=[...root.querySelectorAll('input')];this.#labels=[...root.querySelectorAll('.rail-labels span')];this.#fill=q('.fill');this.#slot=q('.slot');this.#markers=q('.markers');this.#blackoutText=q('.blackouts');this.#status=q('output');this.#buttons=[...root.querySelectorAll('button')];
  for(const field of this.#fields){
   const changed=()=>{const value=field.value;if(this.#draft[field.name]!==value){this.#draft[field.name]=value;this.#draw();}};
   field.addEventListener('input',changed);field.addEventListener('change',changed);
  }
  q('form').addEventListener('submit',e=>{e.preventDefault();this.#apply();});
  this.#buttons[1].addEventListener('click',()=>this.#cancel());
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#dirty()){e.preventDefault();this.#cancel();}});
  this.#sync();
 }
 connectedCallback(){for(const key of ['bounds','blackouts','range'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}}
 get bounds(){return Object.freeze({...this.#bounds});}
 set bounds(value){this.#bounds=normalizeLoanBounds(value);this.#refreshConstraints();}
 get blackouts(){return Object.freeze([...this.#blackouts]);}
 set blackouts(value){this.#blackouts=normalizeLoanBlackouts(value);this.#refreshConstraints();}
 get range(){return this.#applied?Object.freeze({...this.#applied}):null;}
 set range(value){
  const output=validateLoanWindow(value,this.#bounds,this.#blackouts);
  this.#applied=output.valid?{start:output.start,end:output.end}:null;this.#resetDraft();
 }
 get value(){
  const window=this.#applied&&validateLoanWindow(this.#applied,this.#bounds,this.#blackouts);
  return window?.valid?Object.freeze({start:window.start,end:window.end,days:window.days}):null;
 }
 get preview(){return Object.freeze(validateLoanWindow(this.#draft,this.#bounds,this.#blackouts));}
 #dirty(){return !same(this.#draft,this.#applied??{start:'',end:''});}
 #refreshConstraints(){if(!this.value)this.#applied=null;this.#resetDraft();}
 #resetDraft(){this.#draft=this.#applied?{...this.#applied}:{start:'',end:''};this.#sync();}
 #sync(){
  for(const field of this.#fields){field.min=this.#bounds.min;field.max=this.#bounds.max;field.value=this.#draft[field.name];}
  this.#draw(true);
 }
 #draw(markers=false){
  const preview=this.preview,applied=this.value,dirty=this.#dirty();
  const min=civilDay(this.#bounds.min),max=civilDay(this.#bounds.max),slots=max-min+1;
  this.#labels[0].textContent=this.#bounds.min;this.#labels[1].textContent=this.#bounds.max;
  const local=this.#blackouts.filter(d=>d>=this.#bounds.min&&d<=this.#bounds.max);
  this.#blackoutText.textContent=local.length?`Blackout dates: ${local.join(', ')}.`:'No blackout dates in this range.';
  if(markers)this.#markers.replaceChildren(...local.map(d=>{
   const marker=this.ownerDocument.createElement('span');marker.className='blackout';marker.style.left=`${(civilDay(d)-min+.5)*100/slots}%`;return marker;
  }));
  const start=civilDay(preview.start),end=civilDay(preview.end);
  const drawable=start!==null&&end!==null&&start<=end&&start>=min&&end<=max;
  this.#fill.style.setProperty('--start',drawable?`${(start-min)*100/slots}%`:'0%');
  this.#fill.style.setProperty('--width',drawable?`${(end-start+1)*100/slots}%`:'0%');
  this.#fill.toggleAttribute('data-conflict',preview.reason==='blackout');
  this.#buttons[0].setAttribute('aria-disabled',String(!preview.valid||!dirty));this.#buttons[1].setAttribute('aria-disabled',String(!dirty));
  for(const field of this.#fields)field.setAttribute('aria-invalid',String(!preview.valid&&preview.reason!=='missing'));
  const hints={missing:'Choose a start and end date.', 'invalid-date':'Enter valid civil dates.',reversed:'End date must be on or after the start date.','out-of-bounds':`Dates must be within ${this.#bounds.min} to ${this.#bounds.max}.`,blackout:`The selected range includes a blackout date: ${local.find(d=>d>=preview.start&&d<=preview.end)}.`};
  const message=(preview.valid?`Preview ${preview.start} to ${preview.end}: ${preview.days} ${preview.days===1?'day':'days'} inclusive.`:hints[preview.reason])+(applied?` Applied ${applied.start} to ${applied.end}.`:' No applied window.');
  if(this.#status.textContent!==message)this.#status.textContent=message;
 }
 #cancel(){if(this.#dirty())this.#resetDraft();}
 #apply(){
  const preview=this.preview;if(!preview.valid||!this.#dirty())return;
  this.#applied={start:preview.start,end:preview.end};this.#draw();
  this.dispatchEvent(new CustomEvent('loanwindowchange',{detail:this.value,bubbles:true,composed:true}));
 }
}
if(globalThis.customElements&&!customElements.get('sm-loan-window'))customElements.define('sm-loan-window',LoanWindow);
