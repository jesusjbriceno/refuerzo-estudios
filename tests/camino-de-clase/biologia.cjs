const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
async function abrirCuaderno(page){
 const abierta=await page.locator('#hoja-cuaderno').evaluate(d=>d.open)
 if(!abierta)await page.click('.pestana-cuaderno')
 await page.waitForFunction(()=>document.getElementById('hoja-cuaderno')?.open)
}
async function cerrarCuaderno(page){
 const abierta=await page.locator('#hoja-cuaderno').evaluate(d=>d.open)
 if(abierta){
  await page.keyboard.press('Escape')
  await page.waitForFunction(()=>!document.getElementById('hoja-cuaderno')?.open)
 }
}
async function run(){
 const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
 try{
  for(const width of [390,1366]){
   const page=await browser.newPage({viewport:width===390?{width:844,height:390}:{width,height:800},reducedMotion:'reduce'})
   page.setDefaultTimeout(2500)
   page.on('pageerror',e=>{throw e})
   const home=process.env.BIO_URL||pathToFileURL('dist/index.html').href
   for(const hash of ['#aula','#bio']){
    await page.goto(home+hash)
    if(hash==='#aula'){
     assert.equal(await page.locator('[data-action="bio"]').count(),1)
     assert.equal(await page.locator('[data-action="bio"]').getAttribute('aria-label'),'Biología')
     await page.click('#right')
     await page.waitForSelector('body[data-vista="2-90"]')
     await page.keyboard.press('ArrowLeft')
     await page.waitForSelector('body[data-vista="2-0"]')
     await page.keyboard.press('ArrowRight')
     await page.waitForSelector('body[data-vista="2-90"]')
     await page.click('#go')
     await page.waitForSelector('body[data-vista="ciencias-90"]')
     await page.click('#back')
     await page.waitForSelector('body[data-vista="2-90"]')
     await page.click('[data-action="avanzar"]')
    }
    await page.locator('[data-action="bio"] span').waitFor({state:'visible'})
    assert.equal(await page.locator('[data-action="bio"] span').innerText(),'Biología y Geología')
   await page.locator('[data-action="bio"]').first().click()
   await page.waitForURL('**/biologia/primer-trimestre/index.html')
    await page.goBack()
   }
   await page.locator('#menu summary').click()
   await page.locator('#marcas button').first().click()
   await page.locator('#marcas button').filter({hasText:'Biología'}).click()
   await page.locator('#marcas a').first().click()
   await page.waitForURL('**/biologia/primer-trimestre/index.html')
   await page.setViewportSize({width,height:800})
   assert.equal(await page.locator('footer a').first().innerText(),'Jesús J. Briceño')
   await page.locator('#answers button').nth(1).click()
   await page.locator('nav button').nth(2).click()
   await abrirCuaderno(page)
   await page.click('#review')
   assert.equal(await page.locator('nav button').first().getAttribute('aria-pressed'),'true')
   await cerrarCuaderno(page)
   for(const [i,answer] of [0,1,2,1,2,0,1,2].entries()){
    await page.locator('nav button').nth(i).click()
    for(const b of await page.locator('#controls button').all()){
     await b.click()
     assert.ok(await page.locator('#caption').textContent())
    }
    if(i===4)assert.match(await page.locator('#caption').innerText(),/5200/)
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await page.locator('#answers button').nth(answer).click()
   }
   assert.equal(await page.locator('.pestana-cuaderno').innerText(),'Cuaderno 8/8')
   await abrirCuaderno(page)
   await page.click('#save')
   await page.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
   await page.reload()
   assert.equal(await page.locator('.pestana-cuaderno').innerText(),'Cuaderno 0/8')
   await abrirCuaderno(page)
   await page.click('#resume')
   await page.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
   assert.equal(await page.locator('.pestana-cuaderno').innerText(),'Cuaderno 8/8')
   assert.equal(await page.locator('nav button').last().getAttribute('aria-pressed'),'true')
   await cerrarCuaderno(page)
   page.once('dialog',d=>d.accept())
   await abrirCuaderno(page)
   await page.click('#erase')
   await page.locator('#storage').filter({hasText:'Progreso borrado'}).waitFor()
   assert.equal(await page.locator('.pestana-cuaderno').innerText(),'Cuaderno 0/8')
   await cerrarCuaderno(page)
   console.log(width,'OK')
  }
 }finally{await browser.close()}
}
run()
