import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_FILTER_PORT??4484);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Exhibit Filter install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#filter-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/exhibit-filter@1.0.0');
  }
  await page.getByRole('link',{name:'Try Exhibit Filter',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-exhibit-filter'));
  const card=page.locator('sm-exhibit-filter');
  await page.evaluate(()=>{window.exhibitChanges=[];document.addEventListener('exhibitfilterchange',e=>window.exhibitChanges.push({count:e.detail.results.length,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.selection)&&Object.isFrozen(e.detail.results)}));});
  return {page,card,check:name=>card.getByRole('checkbox',{name:new RegExp(name,'i')}),
    button:name=>card.getByRole('button',{name,exact:true}),
    resultCount:()=>card.evaluate(e=>[e.preview.results.length,e.value.results.length]),
    events:()=>page.evaluate(()=>window.exhibitChanges)};
}
try{
  for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch(e){if(i===49)throw e;}if(i===49)throw Error('No preview server');await new Promise(r=>setTimeout(r,70));}
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  assert.deepEqual(await d.resultCount(),[4,4]);
  await d.check('Porcelain').focus();
  await d.page.keyboard.press('Space');
  assert.deepEqual(await d.resultCount(),[2,4]);
  await d.check('Matte').check();
  assert.deepEqual(await d.resultCount(),[1,4]);
  assert.deepEqual(await d.events(),[]);
  await d.button('Apply filters').focus();
  await d.page.keyboard.press('Enter');
  assert.deepEqual(await d.resultCount(),[1,1]);
  assert.deepEqual(await d.events(),[{count:1,frozen:true}]);
  assert(await d.card.getByRole('region',{name:'Exhibit results',exact:true}).getByText('Rim shard',{exact:true}).isVisible());
  await d.button('Clear all').click();
  assert.deepEqual(await d.resultCount(),[4,1]);
  await d.button('Cancel preview').click();
  assert.deepEqual(await d.resultCount(),[1,1]);
  assert.equal((await d.events()).length,1);
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.check('Painted Clay').tap();
  assert.deepEqual(await m.resultCount(),[0,4]);
  await m.button('Apply filters').tap();
  assert.deepEqual(await m.resultCount(),[0,0]);
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Exhibit Filter: native keyboard and 390px touch, grouped matches, immutable apply, draft-only clear/cancel and zero results verified.');
} finally {
  await browser?.close();
  host?.kill();
}
