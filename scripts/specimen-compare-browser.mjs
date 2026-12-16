import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_COMPARE_PORT??4489);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Specimen Compare install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#compare-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/specimen-compare@1.0.0');
  }
  await page.getByRole('link',{name:'Try Specimen Compare',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-specimen-compare'));
  const card=page.locator('sm-specimen-compare');
  await page.evaluate(()=>{window.compareChanges=[];document.addEventListener('specimencomparechange',e=>window.compareChanges.push({action:e.detail.action,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.rows)}));});
  return {page,card,side:name=>card.getByRole('combobox',{name,exact:true}),
    flip:card.getByRole('button',{name:'Swap specimens',exact:true}),
    differences:card.getByRole('checkbox',{name:'Show differences only',exact:true}),
    table:card.getByRole('table',{name:'Specimen characteristics',exact:true}),
    ids:()=>card.evaluate(e=>[e.leftId,e.rightId]),state:()=>card.evaluate(e=>e.value),
    events:()=>page.evaluate(()=>window.compareChanges)};
}
try{
  for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch(e){if(i===49)throw e;}if(i===49)throw Error('No preview server');await new Promise(r=>setTimeout(r,70));}
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  assert.deepEqual(await d.ids(),['mist-cup','reed-dish']);
  assert((await d.table.innerText()).includes('Unknown'));
  await d.side('Right specimen').selectOption('river-flask');
  await d.differences.focus();
  await d.page.keyboard.press('Space');
  assert.equal((await d.state()).differencesOnly,true);
  let rows=await d.table.innerText();
  assert(!rows.includes('Material'));
  assert(rows.includes('Finish')&&rows.includes('Unknown'));
  await d.flip.focus();
  await d.page.keyboard.press('Enter');
  assert.deepEqual(await d.ids(),['river-flask','mist-cup']);
  assert.deepEqual(await d.events(),['right','filter','swap'].map(action=>({action,frozen:true})));
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.flip.tap();
  assert.deepEqual(await m.ids(),['reed-dish','mist-cup']);
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Specimen Compare: meaningful unknowns, native pair swap, keyboard and 390px reduced-motion touch verified.');
} finally {
  await browser?.close();
  host?.kill();
}
