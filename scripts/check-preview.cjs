const {chromium} = require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
;(async()=>{
 let browser
 try{
 browser=await chromium.launch({channel:'chrome',headless:true})
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,offline:true,timezoneId:'Asia/Tashkent'})
 const p=await ctx.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(3500)
 const click=async act=>p.locator('[data-act="'+act+'"]').first().click()
 const shot=async name=>p.screenshot({path:'dist/'+name+'.jpg',type:'jpeg',quality:90})
 const see=async s=>assert.ok((await p.locator('main').innerText()).includes(s),s+' not found')
 const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'horizontal overflow')
 await p.goto(pathToFileURL(path.resolve('dist/Silk_Road_Kitchen.html')).href)
 console.log('home',await p.title(),errors)
 await see('Silk Road Kitchen');await fit();await shot('home')
 await click('menu');await fit();await shot('menu')
 for(const id of ['plov','salad','tea','shashlik','samsa']){
  await click('dish:'+id);await see('Dish details');await fit()
  await p.getByRole('button',{name:'Back',exact:true}).click()
 }
 await click('home');await click('book')
 await click('time:20:00');await click('check');await see('No table available')
 await p.locator('[data-act^="try:"]').click()
 await click('check');await see('Table 6 available at 19:00')
 await click('menu');await click('dish:plov');await click('add')
 await click('dish:salad');await click('inc:qty');await click('add')
 await click('review');await see('75 000 UZS');await see('18:00');await fit()
 await click('confirm');await see('Enter a name')
 await p.locator('[name=name]').fill('Test Guest')
 await p.locator('[name=phone]').fill('+998 00 000 00 00')
 await click('confirm');await see('Booking confirmed');await see('SR-104');await see('2 × Salad')
 await fit();await shot('confirmed')
 await click('bookings');await p.reload();await click('bookings');await see('SR-104')
 await click('ask:SR-104');await click('keep');await click('ask:SR-104');await click('cancel')
 await p.reload();await click('bookings');await see('CANCELLED')
 await click('again');await click('check');await see('Table 6 available')
 await click('review');await see('Review booking')
 await p.locator('[name=name]').fill('Guest Two')
 await p.locator('[name=phone]').fill('998000000000')
 await click('confirm');await see('SR-105')
 for(const width of [320,360,430,1280]){
   await p.setViewportSize({width,height:750})
   for(const n of ['home','menu','bookings','again']) {await click(n);await fit()}
 }
 assert.deepEqual(errors,[])
 console.log('PASS: offline, five menu items, full slot, retry, party of four, 75k order, storage, cancellation, table only, 4 responsive sizes.')
 } finally { if(browser) await browser.close() }
})().catch(e=>{console.error(e); process.exitCode=1})
