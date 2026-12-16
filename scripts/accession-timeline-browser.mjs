import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_TIMELINE_PORT??4486);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Accession Timeline install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#timeline-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/accession-timeline@1.0.0');
  }
  await page.getByRole('link',{name:'Try Accession Timeline',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-accession-timeline'));
  const card=page.locator('sm-accession-timeline');
  await page.evaluate(()=>{window.timelineEvents=[];document.addEventListener('accessiontimelinechange',e=>window.timelineEvents.push({id:e.detail.id,source:e.detail.source,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.event)}));});
  return {page,card,button:name=>card.getByRole('button',{name,exact:true}),value:()=>card.evaluate(e=>e.value),
    events:()=>page.evaluate(()=>window.timelineEvents)};
}
try{
  for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch(e){if(i===49)throw e;}if(i===49)throw Error('No preview server');await new Promise(r=>setTimeout(r,70));}
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  assert.equal((await d.value()).id,'field');
  await d.button('Field inventory').focus();
  await d.page.keyboard.press('End');
  assert.equal((await d.value()).id,'transfer');
  assert.equal((await d.value()).dateLabel,'Date unknown');
  assert(await d.button('Store transfer').evaluate(el=>el===el.getRootNode().activeElement));
  await d.page.keyboard.press('Home');
  assert.equal((await d.value()).id,'field');
  await d.button('Next event').click();
  assert.equal((await d.value()).dateLabel,'1908–1910');
  assert.deepEqual(await d.events(),[{id:'transfer',source:'keyboard',frozen:true},{id:'field',source:'keyboard',frozen:true},{id:'arrival',source:'button',frozen:true}]);
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.button('Catalogue entry').tap();
  assert.equal((await m.value()).id,'register');
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Accession Timeline: literal uncertain dates, keyboard focus, immutable selection and 390px reduced-motion touch verified.');
} finally {
  await browser?.close();
  host?.kill();
}
