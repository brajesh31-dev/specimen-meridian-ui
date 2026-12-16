import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_FIT_PORT??4485);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Display Fit Gauge install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#fit-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/display-fit-gauge@1.0.0');
  }
  await page.getByRole('link',{name:'Try Display Fit Gauge',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-display-fit-gauge'));
  const card=page.locator('sm-display-fit-gauge');
  await page.evaluate(()=>{window.displayFitEvents=[];document.addEventListener('displayfitgaugechange',e=>window.displayFitEvents.push({turned:e.detail.turned,frozen:Object.isFrozen(e.detail)}));});
  return {page,card,turn:card.getByRole('checkbox',{name:'Turn 90 degrees',exact:true}),
    field:name=>card.getByRole('spinbutton',{name:new RegExp(name,'i')}),
    button:name=>card.getByRole('button',{name,exact:true}),
    state:()=>card.evaluate(e=>({draft:e.preview,applied:e.value,assessment:e.assessment})),
    events:()=>page.evaluate(()=>window.displayFitEvents)};
}
try{
  for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch(e){if(i===49)throw e;}if(i===49)throw Error('No preview server');await new Promise(r=>setTimeout(r,70));}
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  let s=await d.state();
  assert.equal(s.assessment.fits,false);
  assert.deepEqual([s.assessment.requiredWidth,s.assessment.requiredDepth],[180,120]);
  await d.turn.focus();
  await d.page.keyboard.press('Space');
  s=await d.state();
  assert.equal(s.draft.turned,true);
  assert.equal(s.applied.turned,false);
  assert.deepEqual([s.assessment.widthRemaining,s.assessment.depthRemaining,s.assessment.fits],[15,20,true]);
  await d.button('Apply fit').focus();
  await d.page.keyboard.press('Enter');
  assert.deepEqual(await d.events(),[{turned:true,frozen:true}]);
  await d.field('Mount width').fill('120');
  await d.field('Mount depth').fill('180');
  s=await d.state();
  assert.deepEqual([s.assessment.widthRemaining,s.assessment.depthRemaining,s.assessment.fits],[0,0,true]);
  await d.button('Cancel preview').click();
  assert.equal(await d.field('Mount width').inputValue(),'135');
  assert.equal((await d.events()).length,1);
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.turn.tap();
  await m.button('Apply fit').tap();
  assert.equal((await m.state()).applied.turned,true);
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Display Fit Gauge: both orientations, inclusive clearance, keyboard and 390px reduced-motion touch verified.');
} finally {
  await browser?.close();
  host?.kill();
}
