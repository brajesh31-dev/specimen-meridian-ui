import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.MERIDIAN_LOAN_PORT??4488);
const base=process.env.MERIDIAN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.MERIDIAN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await(await browser.newContext(options)).newPage();
  page.on('pageerror',e=>errors.push(e.message));
  assert((await page.goto(base))?.ok());
  if(options.permissions?.includes('clipboard-read')){
    await page.getByRole('button',{name:'Copy Loan Window install command',exact:true}).click();
    await page.waitForFunction(()=>document.querySelector('#loan-install-status')?.textContent==='Install command copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'npm install @brajesh31-dev/loan-window@1.0.0');
  }
  await page.getByRole('link',{name:'Try Loan Window',exact:true}).click();
  await page.evaluate(()=>customElements.whenDefined('sm-loan-window'));
  const card=page.locator('sm-loan-window');
  await page.evaluate(()=>{window.loanChanges=[];document.addEventListener('loanwindowchange',e=>window.loanChanges.push({...e.detail,frozen:Object.isFrozen(e.detail)}));});
  return {page,card,field:name=>card.getByLabel(name,{exact:true}),button:name=>card.getByRole('button',{name,exact:true}),
    status:card.getByLabel('Loan window status',{exact:true}),
    state:()=>card.evaluate(e=>({applied:e.value,draft:e.preview})),events:()=>page.evaluate(()=>window.loanChanges)};
}
try{
  for(let i=0;;i++){try{if((await fetch(base)).ok)break;}catch(e){if(i===49)throw e;}if(i===49)throw Error('No preview server');await new Promise(r=>setTimeout(r,70));}
  browser=await chromium.launch({executablePath:process.env.MERIDIAN_CHROMIUM||undefined,args:['--no-sandbox']});
  const d=await open({viewport:{width:1360,height:1000},permissions:['clipboard-read','clipboard-write']});
  assert.equal((await d.state()).applied.days,4);
  await d.field('End date').fill('2026-08-13');
  assert.equal((await d.state()).draft.valid,false);
  assert.equal((await d.state()).applied.days,4);
  assert((await d.status.innerText()).toLowerCase().includes('blackout'));
  assert.deepEqual(await d.events(),[]);
  await d.button('Cancel preview').click();
  assert.equal(await d.field('End date').inputValue(),'2026-08-07');
  await d.field('End date').fill('2026-08-04');
  assert.equal((await d.state()).draft.days,1);
  await d.button('Apply window').focus();
  await d.page.keyboard.press('Enter');
  assert.deepEqual(await d.events(),[{start:'2026-08-04',end:'2026-08-04',days:1,frozen:true}]);
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await m.field('End date').fill('2026-08-10');
  await m.button('Apply window').tap();
  assert.equal((await m.state()).applied.days,7);
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Loan Window: blackout validation, inclusive date counts, cancel, immutable keyboard apply and 390px reduced-motion touch verified.');
} finally {
  await browser?.close();
  host?.kill();
}
