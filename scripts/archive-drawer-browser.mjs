import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_DRAWER_PORT??4490);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Archive Drawer List install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#drawer-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/archive-drawer-list@1.0.0');
  }
  await page.getByRole('link',{name:'Try Archive Drawer List',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-archive-drawer-list'));
  const card=page.locator('sm-archive-drawer-list');
  await page.evaluate(()=>{window.drawerChanges=[];document.addEventListener('archivedrawerchange',e=>window.drawerChanges.push({id:e.detail.changedId,expanded:e.detail.expanded,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.openIds)}));});
  return {page,card,button:name=>card.getByRole('button',{name,exact:true}),
    openIds:()=>card.evaluate(e=>e.openIds),events:()=>page.evaluate(()=>window.drawerChanges)};
}
try{
  for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch(e){if(i===49)throw e;}if(i===49)throw Error('No preview server');await new Promise(r=>setTimeout(r,70));}
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  assert.deepEqual(await d.openIds(),['field']);
  const button=d.button('Material ledger');
  await button.focus();
  await d.page.keyboard.press('Space');
  assert.deepEqual(await d.openIds(),['material']);
  assert.equal(await d.button('Field notes').getAttribute('aria-expanded'),'false');
  assert.equal(await button.getAttribute('aria-expanded'),'true');
  assert(await button.evaluate(el=>el===el.getRootNode().activeElement));
  await d.card.evaluate(e=>{e.mode='multiple';});
  await d.button('Housing notes').click();
  assert.deepEqual(await d.openIds(),['material','housing']);
  assert.deepEqual(await d.events(),[{id:'material',expanded:true,frozen:true},{id:'housing',expanded:true,frozen:true}]);
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.button('Housing notes').tap();
  assert.deepEqual(await m.openIds(),['housing']);
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Archive Drawer List: focus-stable keyboard disclosure, single/multiple mode and 390px reduced-motion touch verified.');
} finally {
  await browser?.close();
  host?.kill();
}
