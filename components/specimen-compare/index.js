const forms=new Set(['cup','dish','flask']);
const fields=[['material','Material'],['finish','Finish'],['origin','Origin'],['heightMm','Height']];
const defaults=[
 {id:'mist-cup',title:'Mist cup',material:'Porcelain',finish:'Matte',origin:'Kiln A',heightMm:80,form:'cup'},
 {id:'reed-dish',title:'Reed dish',material:'Stoneware',finish:'Glazed',origin:null,heightMm:36,form:'dish'},
 {id:'river-flask',title:'River flask',material:'Porcelain',finish:'Glazed',origin:'Kiln A',heightMm:null,form:'flask'}
];
const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
export function normalizeCompareSpecimens(records){
 const seen=new Set();
 return (Array.isArray(records)?records.slice(0,36):[]).flatMap(record=>{
  const id=text(record?.id,80),title=text(record?.title,140);
  if(!id||!title||seen.has(id))return [];
  seen.add(id);
  return [{id,title,material:text(record.material,140)||null,finish:text(record.finish,140)||null,
   origin:text(record.origin,140)||null,heightMm:Number.isFinite(record.heightMm)&&record.heightMm>0&&record.heightMm<=10000?record.heightMm:null,
   form:forms.has(record.form)?record.form:null}];
 });
}
const present=(v,key)=>key==='heightMm'?typeof v==='number'?`${v} mm`:null:typeof v==='string'&&v?v:null;
export function compareSpecimenCharacteristics(left,right){
 const a=normalizeCompareSpecimens([left])[0],b=normalizeCompareSpecimens([right])[0];
 return fields.map(([key,label])=>{
  const left=present(a?.[key],key),right=present(b?.[key],key);
  return {key,label,left,right,status:left===null||right===null?'unknown':left===right?'same':'different'};
 });
}
const style=`
:host{display:block;color:#3f5044;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{background:#efebda;border:1px solid #a9af98;padding:clamp(.68rem,2.65vw,1.4rem)}
.selects{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.47rem}
label{display:grid;gap:.24rem;min-width:0;font-weight:650;font-size:.86rem}
select,button{color:#405548;background:#fbf2dc;border:1px solid #9ca48a;border-radius:3px;padding:.4rem .52rem;min-height:44px;font:inherit;min-width:0}
.actions{display:flex;flex-wrap:wrap;align-items:center;gap:.38rem .68rem;margin:.48rem 0 .58rem}
.toggle{display:flex;align-items:center;gap:.36rem;min-height:44px}
input{width:1.06rem;height:1.06rem;margin:0;accent-color:#557565}
button[aria-disabled=true]{opacity:.56}button:not([aria-disabled=true]){cursor:pointer}
:focus-visible{outline:2px solid #4c725f;outline-offset:2px}
.trays{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem;margin:.34rem 0 .61rem}
.tray{position:relative;min-width:0;border:1px solid #a0ad98;background:#e3e8d8;min-height:6rem;padding:.7rem .32rem .35rem;overflow:hidden}
.tray:nth-child(2){background:#ece2cf}
.tray::before{content:'';position:absolute;inset:.3rem;border:1px solid #b9bda7;pointer-events:none}
.tray svg{display:block;margin:auto;width:min(100%,11rem);height:clamp(4.2rem,15vw,7.4rem);overflow:visible}
.tray p{text-align:center;color:#4a5445;font:700 .69rem monospace;letter-spacing:.06em;margin:.25rem 0;overflow-wrap:anywhere}
.box{max-width:100%}
table{width:100%;border-collapse:collapse;table-layout:fixed;background:#faf2dd;font-size:.88rem}
caption{text-align:left;font:500 1.2rem Georgia,serif;margin:0 0 .36rem}
th,td{padding:.37rem .3rem;border-bottom:1px solid #c7c2a8;text-align:left;vertical-align:top;overflow-wrap:anywhere}
thead th{background:#e1e7d5;color:#425d4d}
thead th:first-child{width:23%}
thead th:last-child{width:22%}
td.unknown{color:#635f54;font-style:italic}
td[data-state=different]{color:#7b5144}
td[data-state=unknown]{color:#61584b}
.output{display:block;margin:.6rem 0 0;color:#536455;font-size:.85rem;overflow-wrap:anywhere}
.empty{font-size:.85rem}
[hidden]{display:none!important}
`;
const sketches={
 cup:`<path d="M49 35h111l-13 58q-5 22-42 24-34 0-44-19z" fill="#dce7d6" stroke="#6f8d7b" stroke-width="2"/><path d="M158 44q36-12 35 12-2 23-41 28" fill="none" stroke="#759482" stroke-width="6"/><ellipse cx="105" cy="35" rx="56" ry="12" fill="#eef0d9" stroke="#6f8d7b" stroke-width="2"/><path d="M62 77q37 14 85 0m-81 12q31 11 76 0m-66 20q26 8 55-2" fill="none" stroke="#9fbaa8"/>`,
 dish:`<path d="M29 59q11 39 48 51h75q35-11 48-51" fill="#d7b698" stroke="#976e54" stroke-width="2"/><ellipse cx="114" cy="59" rx="86" ry="21" fill="#e8c9a6" stroke="#976e54" stroke-width="2"/><ellipse cx="114" cy="61" rx="62" ry="12" fill="none" stroke="#af846b"/><path d="M92 62l16-6m-8 9 15-8m-3 9 13-6" stroke="#6d8e7c" stroke-width="1.6"/>`,
 flask:`<path d="M93 19h43l-2 38 27 19q18 18 6 35-8 13-52 13-47-1-55-15-8-14 12-34l23-17z" fill="#cadce0" stroke="#658591" stroke-width="2"/><ellipse cx="115" cy="19" rx="22" ry="6" fill="#e4ebe0" stroke="#658591" stroke-width="2"/><path d="M73 92q40-19 86 0m-91 6q40-17 97 0m-83 11q33-8 68 0" fill="none" stroke="#84a6ad" stroke-width="1.3"/>`
};
const makeSketch=record=>`<svg viewBox="0 0 230 136" aria-hidden="true"><path d="M17 122h196m-196-3v6m32-6v6m32-6v6m32-6v6m32-6v6m32-6v6m36-6v6" stroke="#9c9e85" fill="none"/>${record?.form?sketches[record.form]:''}</svg>`;
const Base=globalThis.HTMLElement??class {};
export class SpecimenCompare extends Base {
 #items=normalizeCompareSpecimens(defaults);#left='mist-cup';#right='reed-dish';#differences=false;#selects;#swap;#filter;#trays;#headers;#rows;#empty;#status;#last=[null,null];
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${style}</style><section aria-label="Specimen Compare"><div class="selects"><label>Left specimen<select></select></label><label>Right specimen<select></select></label></div><div class="actions"><button type="button">Swap specimens</button><label class="toggle"><input type="checkbox">Show differences only</label></div><div class="trays" aria-hidden="true"><div class="tray"></div><div class="tray"></div></div><div class="box"><table aria-label="Specimen characteristics"><caption>Specimen characteristics</caption><thead><tr><th scope="col">Field</th><th scope="col">Left</th><th scope="col">Right</th><th scope="col">Status</th></tr></thead><tbody></tbody></table><p class="empty" hidden></p></div><output class="output" aria-live="polite" aria-label="Specimen compare status"></output></section>`;
  const q=s=>root.querySelector(s);this.#selects=[...root.querySelectorAll('select')];this.#swap=q('button');this.#filter=q('input');
  this.#trays=[...root.querySelectorAll('.tray')];this.#headers=[...root.querySelectorAll('thead th')];this.#rows=q('tbody');this.#empty=q('.empty');this.#status=q('output');
  this.#selects.forEach((select,i)=>select.addEventListener('change',()=>{
   const action=i===0?'left':'right',id=select.value;
   if(action==='left'&&this.#left!==id){this.#left=id;this.#draw(true);this.#emit('left');}
   if(action==='right'&&this.#right!==id){this.#right=id;this.#draw(true);this.#emit('right');}
  }));
  this.#swap.addEventListener('click',()=>{if(!this.#left||this.#left===this.#right)return;[this.#left,this.#right]=[this.#right,this.#left];this.#draw(true);this.#emit('swap');});
  this.#filter.addEventListener('change',()=>{if(this.#differences===this.#filter.checked)return;this.differencesOnly=this.#filter.checked;this.#emit('filter');});
  this.#build();this.#draw();
 }
 connectedCallback(){for(const key of ['specimens','leftId','rightId','differencesOnly'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}}
 disconnectedCallback(){for(const tray of this.#trays)tray.getAnimations().forEach(animation=>animation.cancel());}
 get specimens(){return this.#items.map(item=>({...item}));}
 set specimens(records){
  this.#items=normalizeCompareSpecimens(records);
  if(!this.#items.some(item=>item.id===this.#left))this.#left=this.#items[0]?.id??null;
  if(!this.#items.some(item=>item.id===this.#right))this.#right=(this.#items.find(item=>item.id!==this.#left)??this.#items[0])?.id??null;
  this.#last=[null,null];this.#build();this.#draw();
 }
 get leftId(){return this.#left;}
 set leftId(value){if(this.#items.some(item=>item.id===value)){this.#left=value;this.#draw();}}
 get rightId(){return this.#right;}
 set rightId(value){if(this.#items.some(item=>item.id===value)){this.#right=value;this.#draw();}}
 get differencesOnly(){return this.#differences;}
 set differencesOnly(value){this.#differences=Boolean(value);this.#draw();}
 get value(){
  const left=this.#snapshot(this.#left),right=this.#snapshot(this.#right);
  return Object.freeze({left,right,rows:Object.freeze(compareSpecimenCharacteristics(left,right).map(row=>Object.freeze(row))),differencesOnly:this.#differences});
 }
 #snapshot(id){const item=this.#items.find(item=>item.id===id);return item?Object.freeze({...item}):null;}
 #build(){
  const list=this.#items.length?this.#items:[{id:'',title:'No specimens available'}];
  for(const select of this.#selects){
   select.replaceChildren(...list.map(item=>{const option=this.ownerDocument.createElement('option');option.value=item.id;option.textContent=item.title;return option;}));
   select.disabled=!this.#items.length;
  }
 }
 #draw(animate=false){
  const {left,right,rows,differencesOnly}=this.value,doc=this.ownerDocument;
  this.#filter.checked=differencesOnly;this.#swap.setAttribute('aria-disabled',String(!left||!right||left.id===right.id));
  for(const [index,item] of [left,right].entries()){
   this.#selects[index].value=item?.id??'';
   this.#headers[index+1].textContent=(index?'Right':'Left')+(item?`: ${item.title}`:'');
   if(this.#last[index]!==item?.id){
    const tray=this.#trays[index];tray.getAnimations().forEach(anim=>anim.cancel());tray.innerHTML=makeSketch(item);
    const label=doc.createElement('p');label.textContent=item?item.title:'No specimen';tray.append(label);
    if(animate&&item&&typeof tray.animate==='function'&&!this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches){
     tray.animate([{transform:'translateY(4px)',opacity:.59},{transform:'translateY(0)',opacity:1}],{duration:175,easing:'ease-out'});
    }
    this.#last[index]=item?.id;
   }
  }
  const visible=left&&right?rows.filter(row=>!differencesOnly||row.status!=='same'):[];
  this.#rows.replaceChildren(...visible.map(record=>{
   const row=doc.createElement('tr'),head=doc.createElement('th');head.scope='row';head.textContent=record.label;row.append(head);
   for(const value of [record.left,record.right]){const cell=doc.createElement('td');cell.textContent=value??'Unknown';if(value===null)cell.className='unknown';row.append(cell);}
   const cell=doc.createElement('td');cell.textContent=record.status==='same'?'Same':record.status==='different'?'Different':'Unknown';cell.dataset.state=record.status;row.append(cell);
   return row;
  }));
  this.#empty.hidden=visible.length>0;
  this.#empty.textContent=left&&right?'No differences or unknowns in the supplied characteristics.':'Supply specimens to compare characteristics.';
  const message=!left||!right?'No specimens to compare.':`${left.id===right.id?'Comparing the same specimen. ':''}${rows.filter(row=>row.status==='different').length} different, ${rows.filter(row=>row.status==='unknown').length} unknown. ${visible.length} of ${rows.length} characteristics shown.`;
  if(message!==this.#status.textContent)this.#status.textContent=message;
 }
 #emit(action){this.dispatchEvent(new CustomEvent('specimencomparechange',{detail:Object.freeze({...this.value,action}),bubbles:true,composed:true}));}
}
if(globalThis.customElements&&!customElements.get('sm-specimen-compare'))customElements.define('sm-specimen-compare',SpecimenCompare);
