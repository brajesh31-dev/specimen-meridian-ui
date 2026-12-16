import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_BOOKMARK_PORT??4492);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Collection Bookmark Tray install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#bookmark-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/collection-bookmark-tray@1.0.0');
  }
  await page.getByRole('link',{name:'Try Collection Bookmark Tray',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-collection-bookmark-tray'));
  const card=page.locator('sm-collection-bookmark-tray');
  await page.evaluate(()=>{window.bookmarkChanges=[];document.addEventListener('collectionbookmarkchange',e=>window.bookmarkChanges.push({action:e.detail.action,ids:e.detail.selectedIds,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.selectedIds)&&Object.isFrozen(e.detail.records)}));});
  return {page,card,button:name=>card.getByRole('button',{name,exact:true}),
    ids:()=>card.evaluate(e=>e.selectedIds),events:()=>page.evaluate(()=>window.bookmarkChanges)};
}
try{
  for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch(e){if(i===49)throw e;}if(i===49)throw Error('No preview server');await new Promise(r=>setTimeout(r,70));}
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  assert.deepEqual(await d.ids(),[]);
  await d.button('Bookmark Fern tile').focus();
  await d.page.keyboard.press('Space');
  await d.button('Bookmark Tide cup').click();
  assert.deepEqual(await d.ids(),['fern-tile','tide-cup']);
  await d.card.getByRole('region',{name:'Bookmarked specimens',exact:true}).getByRole('button',{name:'Remove bookmark for Fern tile',exact:true}).click();
  assert(await d.button('Bookmark Fern tile').evaluate(el=>el===el.getRootNode().activeElement));
  assert.deepEqual(await d.ids(),['tide-cup']);
  await d.button('Undo last change').click();
  assert.deepEqual(await d.ids(),['fern-tile','tide-cup']);
  await d.button('Bookmark Reed flask').click();
  assert.deepEqual(await d.ids(),['fern-tile','tide-cup','reed-flask']);
  const extra=d.button('Bookmark Shell dish');
  if(await extra.isEnabled())await extra.click();
  assert.deepEqual(await d.ids(),['fern-tile','tide-cup','reed-flask']);
  assert.deepEqual((await d.events()).map(e=>[e.action,e.frozen]),['add','add','remove','undo','add'].map(action=>[action,true]));
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.button('Bookmark Shell dish').tap();
  assert.deepEqual(await m.ids(),['shell-dish']);
  await m.button('Undo last change').tap();
  assert.deepEqual(await m.ids(),[]);
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Collection Bookmark Tray: selection order, native keyboard and touch, undo, limit state, and immutable events verified.');
} finally {
  await browser?.close();
  host?.kill();
}
