const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs')
const capturar=process.argv.includes('--capturas')
async function run(){
  const browser=await chromium.launch(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {})
  try{
    const p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'})
    const errors=[]
    p.setDefaultTimeout(5000)
    p.on('pageerror',e=>errors.push(e.message))
    p.on('requestfailed',r=>{if(!r.failure().errorText.includes('ABORTED'))errors.push(r.url())})
    async function shot(name,selector){
      if(!capturar)return
      fs.mkdirSync('docs/img',{recursive:true})
      await (selector?p.locator(selector):p).screenshot({path:'docs/img/'+name+'.jpg',quality:87})
    }
    await p.goto(pathToFileURL(process.argv.includes('--dist')?'dist/index.html':'index.html').href)
    await p.locator('#photo').evaluate(img=>img.decode())
    await p.locator('header img').evaluate(img=>img.decode())
    await shot('pasillo')
    for(let i=0;i<4;i++){
      await p.click('#go')
      if(i<3)await p.waitForFunction(n=>pose.nodo===String(n)&&!busy,i+1)
      if(i===1)await shot('aula')
    }
    await p.waitForURL('**/primer-trimestre/index.html')
    await p.locator('header img').evaluate(img=>img.decode())
    const tabs=p.locator('nav button')
    assert.equal(await tabs.count(),7)
    for(let i=0;i<7;i++){
      await tabs.nth(i).click()
      await p.click('#step')
      assert.equal(await p.locator('#pause').innerText(),'Reproducir')
      await p.click('#slow')
      assert.equal(await p.locator('#slow').getAttribute('aria-pressed'),'true')
      await p.click('#slow')
      const metrics=await p.evaluate(()=>[1,4,7].map(j=>rooms[index][4](...rooms[index][3].map(r=>r[4]))[0][j]))
      const expected=[[7.673,92.4,521.654],[5,50,0],[3.03,29.7,45],[49,14.7,3.06],[2.45,36.75,19.6],[.08,12,150],[2,1.414,4.441]][i]
      expected.forEach((v,j)=>assert.ok(Math.abs(metrics[j]-v)<.05,JSON.stringify({i,v,metrics})))
      if(i===0)await shot('orbita','#lab')
      for(const end of ['min','max']){
        await p.locator('#controls input').evaluateAll((els,end)=>els.forEach(el=>{
          el.value=el[end]
          el.dispatchEvent(new Event('input',{bubbles:true}))
        }),end)
        await p.click('#step')
        const svg=await p.locator('#motion').innerHTML()
        assert.ok(svg.length>30)
        assert.doesNotMatch(svg+await p.locator('#stats').innerText(),/NaN|undefined|Infinity/)
      }
      await p.click('#reset')
    }
    await tabs.nth(1).click()
    await p.locator('#choices button').first().click()
    await p.reload()
    await p.click('#review')
    assert.equal(await tabs.nth(1).getAttribute('aria-pressed'),'true')
    await p.locator('#choices button').nth(1).click()
    assert.equal(await p.locator('#meter').evaluate(e=>e.value),1)
    p.once('dialog',d=>d.accept())
    await p.click('#erase')
    assert.equal(await p.locator('#meter').evaluate(e=>e.value),0)
    await p.setViewportSize({width:390,height:844})
    await tabs.nth(1).click()
    await p.click('#step')
    await p.evaluate(()=>{time=2;paint()})
    assert.match(await p.locator('#reading').innerText(),/2 s · 12 m\/s · 32 m/)
    await shot('frenada-movil','#lab')
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    assert.deepEqual(errors,[])
    console.log('OK · recorrido, 7 salas, 21 magnitudes, extremos, repaso, borrado y móvil')
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
