import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_PREVIEW_PORT??4483);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Specimen Arc install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#arc-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/specimen-arc@1.0.0');
  }
  await page.getByRole('link',{name:'Try Specimen Arc',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-specimen-arc'));
  const control=page.locator('sm-specimen-arc');
  const button=name=>control.getByRole('button',{name,exact:true});
  await page.evaluate(()=>{window.meridianSelections=[];document.addEventListener('specimenarcchange',e=>window.meridianSelections.push({id:e.detail.id,source:e.detail.source,immutable:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.specimen)}));});
  return {page,control,button,current:()=>control.evaluate(e=>e.selectedId),
    events:()=>page.evaluate(()=>window.meridianSelections)};
}
try{
  for(let i=0;;i++){
    try{if((await fetch(base)).ok)break;}catch(error){if(i===49)throw error;}
    if(i===49)throw Error('No preview server');
    await new Promise(r=>setTimeout(r,70));
  }
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  const arc=d.control;
  assert.equal(await d.current(),'celadon');
  const strip=arc.getByLabel('Specimen strip',{exact:true});
  await strip.focus();
  await d.page.keyboard.press('ArrowRight');
  await d.page.waitForFunction(()=>document.querySelector('sm-specimen-arc')?.selectedId==='ochre');
  await d.page.keyboard.press('End');
  await d.page.waitForFunction(()=>document.querySelector('sm-specimen-arc')?.selectedId==='chalk');
  const detail=d.button('View specimen');
  await detail.focus();
  await d.page.keyboard.press('Enter');
  await arc.getByRole('dialog',{name:'Specimen details',exact:true}).waitFor({state:'visible'});
  await d.page.keyboard.press('Escape');
  await arc.getByRole('dialog',{name:'Specimen details',exact:true}).waitFor({state:'hidden'});
  assert(await detail.evaluate(el=>el===el.getRootNode().activeElement));
  assert.deepEqual((await d.events()).map(e=>[e.id,e.source,e.immutable]),[['ochre','keyboard',true],['chalk','keyboard',true]]);
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.button('Next specimen').tap();
  await m.page.waitForFunction(()=>document.querySelector('sm-specimen-arc')?.selectedId==='ochre');
  await m.button('View specimen').tap();
  await m.control.getByRole('dialog',{name:'Specimen details',exact:true}).waitFor({state:'visible'});
  await m.button('Close details').tap();
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Specimen Arc: live gallery route, native keyboard and 390px touch, specimen event, dialog dismissal and focus restore verified.');
} finally {
  await browser?.close();
  host?.kill();
}
