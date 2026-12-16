import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_SHELF_PORT??4491);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Shelf Pagination install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#shelf-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/shelf-pagination@1.0.0');
  }
  await page.getByRole('link',{name:'Try Shelf Pagination',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-shelf-pagination'));
  const card=page.locator('sm-shelf-pagination');
  await page.evaluate(()=>{window.shelfChanges=[];document.addEventListener('shelfpaginationchange',e=>window.shelfChanges.push({page:e.detail.page,source:e.detail.source,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.records)}));});
  return {page,card,button:name=>card.getByRole('button',{name,exact:true}),
    go:card.getByRole('combobox',{name:'Go to page',exact:true}),
    list:card.getByRole('list',{name:'Shelf records',exact:true}),
    state:()=>card.evaluate(e=>e.value),events:()=>page.evaluate(()=>window.shelfChanges)};
}
try{
  for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch(e){if(i===49)throw e;}if(i===49)throw Error('No preview server');await new Promise(r=>setTimeout(r,70));}
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  let s=await d.state();
  assert.deepEqual([s.page,s.start,s.end,s.total],[1,1,3,7]);
  await d.button('Next page').focus();
  await d.page.keyboard.press('Space');
  s=await d.state();
  assert.deepEqual([s.page,s.start,s.end,s.total],[2,4,6,7]);
  assert((await d.list.innerText()).includes('Ash jar'));
  await d.go.selectOption('3');
  s=await d.state();
  assert.deepEqual([s.page,s.start,s.end,s.total],[3,7,7,7]);
  assert.deepEqual(await d.events(),[{page:2,source:'next',frozen:true},{page:3,source:'jump',frozen:true}]);
  await d.card.evaluate(e=>{e.records=[];});
  s=await d.state();
  assert.deepEqual([s.page,s.start,s.end,s.total],[0,0,0,0]);
  assert.equal((await d.events()).length,2);
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.button('Next page').tap();
  assert.equal((await m.state()).page,2);
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Shelf Pagination: accurate partial and empty ranges, immutable page changes, keyboard and 390px reduced-motion touch verified.');
} finally {
  await browser?.close();
  host?.kill();
}
