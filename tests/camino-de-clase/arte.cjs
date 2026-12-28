// Galería de arte en el navegador: visor, móvil y guardado sin conexión.
// Uso: npm run build && node tests/camino-de-clase/arte.cjs
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const http=require('node:http')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')

const raiz=path.resolve(__dirname,'..','..','dist')
const TIPOS={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.ttf':'font/ttf'}

async function servir(){
  const server=http.createServer((req,res)=>{
    let rel=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).slice(1)
    if(!rel||rel.endsWith('/'))rel+='index.html'
    const archivo=path.join(raiz,rel)
    if(!archivo.startsWith(raiz+path.sep)||!fs.existsSync(archivo)){res.writeHead(404);res.end();return}
    res.writeHead(200,{'Content-Type':TIPOS[path.extname(archivo)]||'application/octet-stream','Cache-Control':'no-store'})
    fs.createReadStream(archivo).pipe(res)
  })
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  return {base:'http://127.0.0.1:'+server.address().port+'/',cerrar:()=>new Promise(r=>{server.closeAllConnections();server.close(r)})}
}

async function visor(browser){
  const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'})
  const errores=[]
  page.on('pageerror',e=>errores.push(e.message))
  // Desde el pie de la portada y con file://, como en el ZIP.
  await page.goto(pathToFileURL(path.join(raiz,'index.html')).href)
  const destino=await page.locator('footer.pie-sitio a',{hasText:'Arte de Camino de Clase'}).evaluate(a=>a.href)
  await page.goto(destino)
  assert.equal(await page.innerText('h1'),'Arte de Camino de Clase')
  assert.equal(await page.locator('.guardar-materia').isVisible(),false,'en file:// no se ofrece guardar')
  const cuadros=page.locator('[data-obra]')
  const total=await cuadros.count()
  await cuadros.first().focus()
  await page.keyboard.press('Enter')
  await page.locator('.visor[open]').waitFor()
  assert.equal(await page.innerText('.visor-cuenta'),'1 de '+total)
  assert.equal(await page.getAttribute('.visor img','alt'),await cuadros.first().locator('img').getAttribute('alt'))
  await page.keyboard.press('ArrowLeft')
  assert.equal(await page.innerText('.visor-cuenta'),total+' de '+total)
  await page.keyboard.press('ArrowRight')
  await page.click('[data-visor="1"]')
  assert.equal(await page.innerText('.visor h2'),await cuadros.nth(1).locator('.obra-titulo').innerText())
  await page.waitForFunction(()=>document.querySelector('.visor img').naturalWidth>0)
  await page.keyboard.press('Escape')
  await page.waitForFunction(()=>!document.querySelector('.visor').open)
  // El foco vuelve al último cuadro visto; el evento close llega después de cerrarse.
  await page.waitForFunction(()=>document.querySelectorAll('[data-obra]')[1]===document.activeElement,null,{timeout:5000})
  // Todas las imágenes cargan y ninguna desborda en un móvil de 360 px.
  await page.setViewportSize({width:360,height:740})
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'sin desbordamiento a 360 px')
  const rotas=await page.locator('[data-obra] img').evaluateAll(imgs=>Promise.all(imgs.map(img=>{img.loading='eager';return img.decode().then(()=>'',()=>img.src)})).then(r=>r.filter(Boolean)))
  assert.deepEqual(rotas,[])
  await cuadros.first().click()
  await page.locator('.visor[open]').waitFor()
  assert.ok(await page.locator('.visor').evaluate(v=>v.scrollWidth<=v.clientWidth&&v.getBoundingClientRect().right<=innerWidth),'el visor cabe a 360 px')
  assert.deepEqual(errores,[])
  await page.close()
}

// Una ilustración que no carga se explica y se puede reintentar sin cerrar el visor.
async function falloDeCarga(browser){
  const srv=await servir()
  const contexto=await browser.newContext({viewport:{width:360,height:740},reducedMotion:'reduce',serviceWorkers:'block'})
  try{
    const page=await contexto.newPage()
    await page.goto(srv.base+'arte/index.html')
    const cuadros=page.locator('[data-obra]')
    const aviso=page.locator('.visor-fallo')
    await cuadros.first().click()
    await page.waitForFunction(()=>document.querySelector('.visor img').naturalWidth>0)
    assert.equal(await aviso.isVisible(),false)
    await contexto.setOffline(true)
    await page.keyboard.press('ArrowLeft')
    await aviso.waitFor()
    assert.equal(await aviso.locator('p').innerText(),'No se ha podido cargar esta ilustración. Si no tienes conexión, inténtalo de nuevo cuando la recuperes.')
    assert.equal(await page.locator('.visor img').isVisible(),false,'no se ve la imagen rota')
    if(process.env.CAPTURA)await page.screenshot({path:process.env.CAPTURA})
    await contexto.setOffline(false)
    const titulo=await page.innerText('.visor h2')
    await aviso.locator('button').click()
    await page.locator('.visor img').waitFor()
    assert.equal(await aviso.isVisible(),false)
    assert.equal(await page.innerText('.visor h2'),titulo,'reintenta la misma ilustración')
    await page.keyboard.press('ArrowRight')
    assert.match(await page.innerText('.visor-cuenta'),/^1 de /,'el teclado sigue funcionando tras reintentar')
  }finally{await contexto.close();await srv.cerrar()}
}

async function sinConexion(browser){
  const srv=await servir()
  const contexto=await browser.newContext({reducedMotion:'reduce'})
  try{
    const page=await contexto.newPage()
    await page.goto(srv.base+'arte/index.html')
    const boton=page.locator('.guardar-materia')
    await boton.waitFor({state:'visible',timeout:30000})
    assert.equal(await boton.innerText(),'Guardar la galería para verla sin conexión')
    await boton.click()
    await boton.filter({hasText:'Disponible sin conexión ✓'}).waitFor({timeout:60000})
    assert.equal(await page.innerText('.estado-guardado'),'La galería está guardada para verla sin conexión.')
    await srv.cerrar()
    await page.reload()
    const rotas=await page.locator('[data-obra] img').evaluateAll(imgs=>Promise.all(imgs.map(img=>{img.loading='eager';return img.decode().then(()=>'',()=>img.src)})).then(r=>r.filter(Boolean)))
    assert.deepEqual(rotas,[],'todas las ilustraciones se ven sin conexión')
    await boton.filter({hasText:'Disponible sin conexión ✓'}).waitFor()
  }finally{await contexto.close();await srv.cerrar().catch(()=>{})}
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
  try{await visor(browser);await falloDeCarga(browser);await sinConexion(browser);console.log('Galería de arte comprobada')}
  finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
