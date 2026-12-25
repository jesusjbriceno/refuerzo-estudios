// El sitio funciona con el móvil en vertical: nada obliga a girar la pantalla.
// Se ejecuta sobre dist (node tests/vertical.cjs).
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const dist=path.resolve('dist')
const url=ruta=>pathToFileURL(path.join(dist,ruta)).href
const paginas=carpeta=>fs.readdirSync(path.join(dist,carpeta),{withFileTypes:true}).flatMap(e=>{
  const ruta=path.posix.join(carpeta,e.name)
  return e.isDirectory()?paginas(ruta):e.name==='index.html'?[ruta]:[]
})
const caja=(page,sel)=>page.locator(sel).evaluate(e=>{const {x,y,width,height,right,bottom}=e.getBoundingClientRect();return {x,y,width,height,right,bottom}})
const desborde=page=>page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
async function run(){
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    for(const viewport of [{width:390,height:844},{width:360,height:640},{width:768,height:1024}]){
      const medida=viewport.width+'×'+viewport.height
      const contexto=await browser.newContext({viewport,isMobile:true,hasTouch:true,reducedMotion:'reduce'})
      const page=await contexto.newPage()
      page.setDefaultTimeout(4000)

      // Pasillo: escena entera arriba y, debajo, dónde estás y los controles.
      await page.goto(url('index.html')+'#pasillo')
      for(const vista of ['0-0','0-90','0-180','0-270']){
        await page.waitForSelector('body[data-vista="'+vista+'"]')
        const donde=medida+' '+vista
        assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight)<=viewport.height,donde+': la página cabe sin desplazarse')
        assert.ok(await desborde(page)<=0,donde+' sin desborde')
        const escena=await caja(page,'#view'),logo=await caja(page,'.marca'),info=await caja(page,'#info')
        assert.equal(Math.round(escena.width),viewport.width,donde+' escena a todo el ancho')
        assert.ok(Math.abs(escena.width/escena.height-16/9)<.02,donde+' escena completa')
        assert.ok(logo.bottom<=escena.y+1,donde+' el logo no tapa la escena')
        assert.ok(info.y>=escena.bottom-1,donde+' el nombre del lugar no tapa la escena')
        const botones={}
        for(const id of ['go','left','right','back']){
          const b=botones[id]=await caja(page,'#'+id)
          assert.ok(b.y>=info.bottom-1&&b.bottom<=viewport.height,donde+' #'+id+' a la vista')
          assert.ok(b.height>=44&&b.width>=44,donde+' #'+id+' se pulsa bien')
        }
        for(const id of ['go','back']){
          const texto=page.locator('#'+id+' span')
          if(!await texto.isVisible())continue
          const t=await caja(page,'#'+id+' span'),b=botones[id]
          assert.ok(t.x>=b.x&&t.right<=b.right&&t.y>=b.y&&t.bottom<=b.bottom,donde+' texto dentro de #'+id)
        }
        await page.tap('#right')
      }
      await page.waitForSelector('body[data-vista="0-0"]')
      await page.tap('#go')
      await page.waitForSelector('body[data-vista="uno-0"]')
      await page.tap('#back')
      await page.waitForSelector('body[data-vista="0-0"]')

      // Los rótulos de los accesos del aula no se pisan ni se salen.
      await page.goto('about:blank')
      await page.goto(url('index.html')+'#aula')
      await page.waitForSelector('body[data-vista="2-0"]')
      const rotulos=await page.locator('.pin span').evaluateAll(todos=>todos.map(e=>({texto:e.textContent,...e.getBoundingClientRect().toJSON()})).filter(r=>r.width))
      assert.ok(rotulos.length>=4,medida+' rótulos del aula')
      rotulos.forEach((a,i)=>{
        assert.ok(a.left>=0&&a.right<=viewport.width,medida+' «'+a.texto+'» cabe')
        for(const b of rotulos.slice(i+1))
          assert.ok(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top,medida+' «'+a.texto+'» y «'+b.texto+'» no se pisan')
      })

      // Ninguna materia tapa su contenido ni se sale por los lados.
      for(const ruta of ['4-eso','2-eso','5-primaria'].flatMap(paginas)){
        await page.goto(url(ruta))
        assert.ok(await page.locator('.marco-materia').isVisible(),medida+' '+ruta+' visible')
        assert.equal(await page.locator('.giro').count(),0,medida+' '+ruta+' no pide girar')
        assert.ok(await desborde(page)<=0,medida+' '+ruta+' sin desborde')
      }

      // Física: la escena sigue a la vista mientras se mueven los controles.
      await page.goto(url('4-eso/fisica/primer-trimestre/index.html'))
      for(const sala of ['orbitas','movimiento','caida','fuerzas','polea','muelle','giro']){
        await page.click('[data-reto="'+sala+'"]')
        const donde=medida+' Física '+sala
        assert.ok(await desborde(page)<=0,donde+' sin desborde')
        if(viewport.width>650||viewport.height<700)continue
        const texto=await page.locator('#scene').evaluate(e=>parseFloat(getComputedStyle(e.querySelector('text')).fontSize)*e.getBoundingClientRect().width/640)
        assert.ok(texto>=12,donde+' texto legible: '+texto.toFixed(1)+' px')
        for(const control of await page.locator('#controls input').all()){
          await control.evaluate(e=>e.scrollIntoView({block:'center'}))
          const c=await control.boundingBox(),escena=await caja(page,'#scene')
          assert.ok(escena.y>=0&&escena.bottom<=c.y,donde+' escena visible sobre el control')
        }
      }
      await contexto.close()
    }
    // En horizontal el recorrido conserva los controles sobre la escena.
    const page=await browser.newPage({viewport:{width:844,height:390}})
    await page.goto(url('index.html')+'#pasillo')
    await page.waitForSelector('body[data-vista="0-0"]')
    const escena=await caja(page,'#view'),info=await caja(page,'#info')
    assert.ok(info.y>=escena.y&&info.bottom<=escena.bottom,'horizontal: nombre sobre la escena')
    console.log('OK · móvil en vertical: pasillo, materias y Física sin aviso de girar')
  }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
