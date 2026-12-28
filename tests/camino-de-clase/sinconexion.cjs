const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const http=require('node:http')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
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

const TIPOS={
  '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
  '.json':'application/json; charset=utf-8','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg',
  '.png':'image/png','.svg':'image/svg+xml','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8'
}

async function crearServidor(raiz){
  let modo='normal'
  const server=http.createServer((req,res)=>{
    if(modo==='fallo'){req.socket.destroy();return}
    if(modo==='colgar')return
    const url=new URL(req.url,'http://127.0.0.1')
    if(url.pathname==='/salud'){
      res.writeHead(200,{'Content-Type':'text/plain'})
      res.end('ok\n')
      return
    }
    let rel=decodeURIComponent(url.pathname)
    if(rel.endsWith('/'))rel+='index.html'
    rel=rel.replace(/^\/+/,'')
    const archivo=path.join(raiz,rel)
    if(rel.includes('..')||(!archivo.startsWith(raiz+path.sep)&&archivo!==raiz)){
      res.writeHead(403)
      res.end()
      return
    }
    fs.readFile(archivo,(error,datos)=>{
      if(error){
        res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'})
        res.end('No encontrado')
        return
      }
      res.writeHead(200,{
        'Content-Type':TIPOS[path.extname(archivo).toLowerCase()]||'application/octet-stream',
        'Cache-Control':'no-store'
      })
      res.end(datos)
    })
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  return {
    base:'http://127.0.0.1:'+server.address().port+'/',
    modo:valor=>{modo=valor},
    cerrar:()=>new Promise(resolve=>{
      server.closeAllConnections?.()
      server.close(()=>resolve())
    })
  }
}

async function comprobar(browser){
  const raiz=path.resolve(__dirname,'..','..','dist')
  assert.ok(fs.existsSync(path.join(raiz,'sw.js')),'Falta dist/sw.js: compila con npm run build')
  const srv=await crearServidor(raiz)
  const errores=[]
  try{
    const contexto=await browser.newContext({reducedMotion:'reduce'})
    contexto.setDefaultTimeout(12000)
    const page=await contexto.newPage()
    page.on('pageerror',e=>errores.push(e.message))

    // Inicio por HTTP: el service worker controla la página y precarga el pasillo.
    await page.goto(srv.base+'index.html',{waitUntil:'load'})
    await page.waitForSelector('body[data-vista]')
    await page.waitForFunction(()=>navigator.serviceWorker&&navigator.serviceWorker.controller!==null,null,{timeout:10000})
    const cache=await page.evaluate(async()=>{
      const nombres=await caches.keys()
      const nombre=nombres.find(n=>/^caminodeclase-(?!materias$)/.test(n))
      if(!nombre)return {nombres,urls:[]}
      const c=await caches.open(nombre)
      return {nombres,urls:(await c.keys()).map(r=>r.url)}
    })
    assert.ok(cache.nombres.some(n=>/^caminodeclase-(?!materias$)/.test(n)),'caché del núcleo')
    for(const sufijo of ['/index.html','/ayuda/index.html','/privacidad/index.html','/vistas/pasillo-anime.jpg','/aulas/aula-anime.jpg']){
      assert.ok(cache.urls.some(u=>u.endsWith(sufijo)),'precarga: '+sufijo)
    }
    assert.ok(cache.urls.some(u=>/\/vistas\/Vista-0-0\.webp$/.test(u)),'precarga: vistas')
    assert.ok(cache.urls.some(u=>/\/comun\/controles\.[0-9a-f]{12}\.css$/.test(u)),'precarga: controles')
    assert.ok(cache.urls.some(u=>/\/comun\/sinconexion\.[0-9a-f]{12}\.js$/.test(u)),'precarga: sinconexion')

    // Física: pulsar el botón guarda la materia completa.
    await page.goto(srv.base+'4-eso/fisica/primer-trimestre/index.html',{waitUntil:'load'})
    await page.waitForSelector('.nombre-materia')
    await abrirCuaderno(page)
    const boton=page.locator('.guardar-materia')
    await boton.waitFor({state:'visible'})
    await boton.click()
    await page.locator('.guardar-materia').filter({hasText:'Disponible sin conexión ✓'}).waitFor({timeout:15000})
    assert.ok((await page.locator('.estado-guardado').innerText()).length>0)
    await cerrarCuaderno(page)
    const guardado=await page.evaluate(async()=>{
      const c=await caches.open('caminodeclase-materias')
      return (await c.keys()).map(r=>r.url)
    })
    for(const sufijo of ['/4-eso/fisica/primer-trimestre/index.html','/4-eso/fisica/primer-trimestre/coche.webp','/4-eso/fisica/primer-trimestre/escena-0.webp']){
      assert.ok(guardado.some(u=>u.endsWith(sufijo)),'materia guardada: '+sufijo)
    }
    assert.ok(guardado.some(u=>/\/4-eso\/fisica\/primer-trimestre\/manga\.[0-9a-f]{12}\.css$/.test(u)),'materia guardada: manga')
    assert.ok(guardado.some(u=>/\/4-eso\/fisica\/primer-trimestre\/arte\.[0-9a-f]{12}\.js$/.test(u)),'materia guardada: arte')

    // Un recurso sin hash que cambia en el servidor se actualiza con conexión,
    // aunque la materia esté guardada (se sirve lo guardado y se refresca en segundo plano).
    const escena=path.join(raiz,'4-eso','fisica','primer-trimestre','escena-0.webp')
    const original=fs.readFileSync(escena)
    const medir=()=>page.evaluate(()=>fetch('escena-0.webp').then(r=>r.arrayBuffer()).then(b=>b.byteLength))
    async function esperarTamano(bytes){
      const limite=Date.now()+8000
      let visto
      while(Date.now()<limite){
        visto=await medir()
        if(visto===bytes)return
        await page.waitForTimeout(250)
      }
      assert.fail('escena-0.webp no se actualiza: '+visto+' bytes en lugar de '+bytes)
    }
    try{
      fs.writeFileSync(escena,Buffer.from('contenido nuevo de la escena'))
      await esperarTamano(Buffer.byteLength('contenido nuevo de la escena'))
    }finally{fs.writeFileSync(escena,original)}
    await esperarTamano(original.length)

    // Servidor colgado: la navegación espera 4 s y abre lo guardado.
    srv.modo('colgar')
    let inicio=Date.now()
    await page.reload({waitUntil:'load'})
    let tardanza=Date.now()-inicio
    assert.match(await page.innerText('.nombre-materia'),/Física/)
    assert.ok(tardanza>=3000&&tardanza<6500,'Física con red colgada: '+tardanza+' ms')
    inicio=Date.now()
    await page.goto(srv.base+'index.html',{waitUntil:'load'})
    tardanza=Date.now()-inicio
    await page.waitForSelector('body[data-vista]')
    assert.ok(tardanza<6500,'Inicio con red colgada: '+tardanza+' ms')

    // Sin conexión: lo visitado y la materia guardada funcionan.
    await contexto.setOffline(true)
    await page.goto(srv.base+'index.html',{waitUntil:'load'})
    await page.waitForSelector('body[data-vista]')
    await page.goto(srv.base+'4-eso/fisica/primer-trimestre/index.html',{waitUntil:'load'})
    assert.match(await page.innerText('.nombre-materia'),/Física/)
    await abrirCuaderno(page)
    await page.locator('.guardar-materia').filter({hasText:'Disponible sin conexión ✓'}).waitFor({timeout:8000})
    await cerrarCuaderno(page)

    // Una página nunca visitada ni guardada no debe mostrar otra página.
    const nueva=await contexto.newPage()
    nueva.on('pageerror',e=>errores.push(e.message))
    let respuesta=null,fallo=null
    try{
      respuesta=await nueva.goto(srv.base+'4-eso/biologia/primer-trimestre/index.html',{waitUntil:'domcontentloaded',timeout:8000})
    }catch(e){fallo=e}
    if(fallo){
      assert.doesNotMatch(String(fallo.message),/Timeout/i)
      const texto=await nueva.content().catch(()=>'')
      assert.doesNotMatch(texto,/Biología y Geología/)
    }else{
      assert.ok(respuesta&&respuesta.status()>=500,'estado sin conexión: '+(respuesta&&respuesta.status()))
      const texto=await nueva.content()
      assert.match(texto,/sin conexión/i)
      assert.ok(await nueva.locator('a[href*="ayuda/index.html#sin-acceso"]').count()>=1)
      assert.doesNotMatch(texto,/Biología y Geología/)
    }
    await nueva.close()
    await contexto.close()

    // file:// sigue funcionando y no registra service worker ni muestra el botón.
    const contextoArchivo=await browser.newContext({reducedMotion:'reduce'})
    const archivo=await contextoArchivo.newPage()
    archivo.on('pageerror',e=>errores.push(e.message))
    await archivo.goto(pathToFileURL(path.join(raiz,'index.html')).href,{waitUntil:'load'})
    await archivo.waitForSelector('body[data-vista]')
    const registros=await archivo.evaluate(async()=>{
      try{return 'serviceWorker' in navigator?(await navigator.serviceWorker.getRegistrations()).length:0}catch{return 0}
    })
    assert.equal(registros,0,'file:// no registra service worker')
    await archivo.goto(pathToFileURL(path.join(raiz,'4-eso/fisica/primer-trimestre/index.html')).href,{waitUntil:'load'})
    assert.match(await archivo.innerText('.nombre-materia'),/Física/)
    await abrirCuaderno(archivo)
    assert.ok(await archivo.locator('.guardar-materia').isHidden(),'botón oculto en file://')
    await contextoArchivo.close()
    assert.deepEqual(errores,[])
  }finally{
    await srv.cerrar()
  }
}

module.exports={comprobar}

if(require.main===module)(async()=>{
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    await comprobar(browser)
    console.log('OK · uso sin conexión: precarga, materia guardada, red colgada, offline y file://')
  }finally{
    await browser.close()
  }
})().catch(e=>{console.error(e);process.exitCode=1})
