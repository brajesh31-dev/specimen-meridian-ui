import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_DETAIL_PORT??4487);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Object Detail Map install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#detail-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/object-detail-map@1.0.0');
  }
  await page.getByRole('link',{name:'Try Object Detail Map',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-object-detail-map'));
  const card=page.locator('sm-object-detail-map');
  await page.evaluate(()=>{window.detailEvents=[];document.addEventListener('objectdetailmapchange',e=>window.detailEvents.push({id:e.detail.id,source:e.detail.source,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.detail)}));});
  return {page,card,button:name=>card.getByRole('button',{name,exact:true}),value:()=>card.evaluate(e=>e.value),
    events:()=>page.evaluate(()=>window.detailEvents)};
}
try{
  for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch(e){if(i===49)throw e;}if(i===49)throw Error('No preview server');await new Promise(r=>setTimeout(r,70));}
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  assert.equal((await d.value()).id,'rim');
  await d.button("Maker's stamp").focus();
  await d.page.keyboard.press('Space');
  assert.equal((await d.value()).id,'stamp');
  const note=d.card.getByRole('region',{name:'Object detail note',exact:true});
  assert((await note.innerText()).includes("Maker's stamp"));
  await d.button('Locate Tool trace').click();
  assert.equal((await d.value()).id,'tool');
  assert((await note.innerText()).includes('Tool trace'));
  assert.equal(await d.button('Tool trace').getAttribute('aria-pressed'),'true');
  assert.deepEqual(await d.events(),[{id:'stamp',source:'index',frozen:true},{id:'tool',source:'plate',frozen:true}]);
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.button("Maker's stamp").tap();
  assert.deepEqual((await m.value()).id,'stamp');
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Object Detail Map: synchronized spatial/index details, keyboard, immutable selection and 390px reduced-motion touch verified.');
} finally {
  await browser?.close();
  host?.kill();
}
