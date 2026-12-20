// Exercise the Expo web export with the browser on the CI runner.
const {chromium} = require('playwright')
const http = require('node:http')
const path = require('node:path')
const fs = require('node:fs')
const assert = require('node:assert/strict')

const root=path.resolve('web-build')
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.ttf':'font/ttf','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'}
const server=http.createServer((request,response)=>{
  const url=new URL(request.url,'http://localhost')
  const file=path.resolve(root,'.'+decodeURIComponent(url.pathname))
  const target=path.extname(file) ? file : path.join(root,'index.html')
  if(!target.startsWith(root+path.sep) || !fs.existsSync(target) || !fs.statSync(target).isFile()){
    response.writeHead(404).end()
    return
  }
  response.setHeader('Content-Type',types[path.extname(target)]||'application/octet-stream')
  fs.createReadStream(target).pipe(response)
})
async function check(){
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  let browser
  try{
    fs.mkdirSync('dist/screens',{recursive:true})
    browser=await chromium.launch({channel:'chrome',headless:true})
    const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,timezoneId:'Asia/Tashkent'})
    page.setDefaultTimeout(12000)
    const errors=[]
    page.on('pageerror',err=>{errors.push(err.message);console.error(err.message)})
    const visible=text=>page.getByText(text,{exact:true}).filter({visible:true}).first()
    const tap=async text=>visible(text).click()
    const snap=async name=>{
      await page.evaluate(()=>document.fonts.ready)
      await page.screenshot({path:'dist/screens/'+name+'.jpg',quality:84,type:'jpeg'})
    }
    await page.goto('http://127.0.0.1:'+server.address().port,{waitUntil:'networkidle'})
    await visible('Silk Road Kitchen').waitFor()
    await snap('Expo_Home')
    await tap('Book a table')
    await tap('Check availability')
    await tap('Choose dishes')
    await tap('Plov')
    await tap('Add to pre-order')
    await tap('Salad')
    await page.getByLabel('Increase Salad',{exact:true}).filter({visible:true}).first().click()
    await tap('Add to pre-order')
    await tap('View pre-order · 3')
    await visible('75 000 UZS').waitFor()
    await page.getByPlaceholder('Name',{exact:true}).fill('Demo Guest')
    await page.getByPlaceholder('Phone',{exact:true}).fill('998000000000')
    await tap('Confirm booking')
    await visible('Booking confirmed').waitFor()
    await visible('SR-104').waitFor()
    await snap('Expo_Booking')
    await page.goto('http://127.0.0.1:'+server.address().port+'/bookings',{waitUntil:'networkidle'})
    await visible('SR-104').waitFor()
    await tap('Cancel booking')
    await tap('Yes, cancel booking')
    await page.getByText(/cancelled/i).first().waitFor()
    assert.deepEqual(errors,[])
    console.log('Expo web: reservation, pre-order, persistence and cancellation passed')
  }finally{
    if(browser)await browser.close()
    server.close()
  }
}
check().catch(error=>{console.error(error);process.exitCode=1})
