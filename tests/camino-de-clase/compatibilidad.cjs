// Chrome aislado. Se cambia la versión servida, manteniendo origen y perfil.
const {chromium}=require('playwright')
const {execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
const origen='http://127.0.0.1:8181/'
const ruta=id=>origen+'4-eso/'+id+'/primer-trimestre/index.html'
const fisica=ruta('fisica'),filosofia=ruta('filosofia')
const cache=new Map()
async function abrirCuaderno(p){
  if(!await p.locator('.pestana-cuaderno').count())return false
  const abierta=await p.locator('#hoja-cuaderno').evaluate(d=>d.open)
  if(!abierta)await p.click('.pestana-cuaderno')
  await p.waitForFunction(()=>document.getElementById('hoja-cuaderno')?.open)
  return true
}
async function cerrarCuaderno(p){
  if(!await p.locator('#hoja-cuaderno').count())return
  const abierta=await p.locator('#hoja-cuaderno').evaluate(d=>d.open)
  if(abierta){
    await p.keyboard.press('Escape')
    await p.waitForFunction(()=>!document.getElementById('hoja-cuaderno')?.open)
  }
}
async function entorno(browser,version){
  const contexto=await browser.newContext({reducedMotion:'reduce'})
  contexto.setDefaultTimeout(10000)
  await contexto.route('**/*',async r=>{
    const url=new URL(r.request().url())
    const file=url.pathname.slice(1)
    if(!url.href.startsWith(origen)||!/^[-\w./]+$/.test(file)||file.includes('..'))return r.abort()
    if(!version)return r.fulfill({path:'dist/'+file})
    const ref=version+':'+file
    if(!cache.has(ref))cache.set(ref,execFileSync('git',['show',ref],{cwd:process.env.REPO_PRUEBA||process.cwd()}))
    const tipo={html:'text/html',js:'application/javascript',css:'text/css',json:'application/json'}[file.split('.').pop()]
    return r.fulfill({body:cache.get(ref),contentType:tipo?tipo+';charset=utf-8':'application/octet-stream'})
  })
  const p=await contexto.newPage()
  return {p,contexto,actualizar:async()=>{version=null;await p.reload()}}
}
async function recuperar(p){
  await abrirCuaderno(p)
  await p.click('#resume')
  await p.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
}
async function migrar(browser){
  for(const version of ['v0.1.0','v0.4.0']){
    const {p,contexto,actualizar}=await entorno(browser,version)
    await p.goto(fisica)
    await p.getByText('Se divide entre cuatro',{exact:true}).click()
    await p.locator('nav button').filter({hasText:'Movimiento'}).click()
    await p.locator('#choices button').first().click()
    if(version==='v0.4.0'){
      if(await abrirCuaderno(p)){
        await p.click('#save')
        await p.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
        await cerrarCuaderno(p)
      }else await p.click('#save')
    }
    assert.equal(await p.evaluate(()=>localStorage.length),1)
    await actualizar()
    await recuperar(p)
    assert.match(await p.innerText('[data-reto="orbitas"]'),/✓/)
    assert.equal(await p.getAttribute('[data-reto="movimiento"]','aria-pressed'),'true')
    assert.match(await p.innerText('#review'),/1/)
    await cerrarCuaderno(p)
    await contexto.close()
    console.log('Física',version,'→ actual OK')
  }
  const {p,contexto,actualizar}=await entorno(browser,'v0.4.0')
  await p.goto(filosofia+'#mileto')
  await p.waitForSelector('article button')
  for(let n=0;n<12&&!await p.getByText('REPASO COMPLETADO').count();n++){
    await p.locator('article button:enabled').first().click()
  }
  await p.getByText('REPASO COMPLETADO').waitFor()
  await p.goto(filosofia+'#cafe')
  await p.locator('.grid button').first().click()
  for(let n=0;n<12&&!await p.locator('article .gold').count();n++)await p.locator('article button').first().click()
  await p.locator('article .gold').click()
  if(await p.locator('#hoja-cuaderno').count()){
    await p.keyboard.press('Escape')
    await abrirCuaderno(p)
    await p.getByRole('button',{name:'Guardar mi progreso'}).click()
    await p.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
    await cerrarCuaderno(p)
  }else await p.getByRole('button',{name:'Guardar progreso en este dispositivo'}).click()
  await actualizar()
  await p.waitForSelector('.grid button')
  assert.match(await p.locator('.grid button').first().innerText(),/✓/)
  await p.click('.volver-experiencia')
  assert.match(await p.innerText('a[href="#mileto"]'),/✓/)
  await contexto.close()
  console.log('Filosofía v0.4.0 → actual OK')
}
async function conflictos(browser){
  const {p,contexto}=await entorno(browser)
  await p.goto(fisica)
  await p.evaluate(()=>localStorage.setItem(progreso.clave,'{'))
  p.once('dialog',d=>d.dismiss())
  await abrirCuaderno(p)
  await p.click('#save')
  await p.evaluate(()=>navigator.locks.request(progreso.clave,()=>{}))
  assert.equal(await p.evaluate(()=>localStorage.getItem(progreso.clave)),'{')
  p.once('dialog',d=>d.accept())
  await p.click('#save')
  await p.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
  await cerrarCuaderno(p)
  const b=await contexto.newPage()
  await b.goto(fisica)
  await recuperar(b)
  await cerrarCuaderno(b)
  await b.click('[data-reto="giro"]')
  await p.click('[data-reto="orbitas"]')
  await Promise.all([p.getByText('Se divide entre cuatro',{exact:true}).click(),b.locator('#choices button').first().click()])
  await b.waitForFunction(()=>progreso.leer().results.giro&&progreso.leer().results.orbitas)
  p.once('dialog',d=>d.accept())
  await abrirCuaderno(p)
  await p.click('#erase')
  await abrirCuaderno(b)
  await b.locator('#storage').filter({hasText:'Otra pestaña'}).waitFor()
  await cerrarCuaderno(b)
  await b.click('[data-reto="movimiento"]')
  assert.equal(await b.evaluate(()=>localStorage.length),0)
  await p.goto(ruta('matematicas-b'))
  await p.evaluate(()=>localStorage.setItem(progreso.clave,JSON.stringify({
    results:{},practica:{interes:{final:true,nivel:1}}
  })))
  await p.reload()
  await recuperar(p)
  await cerrarCuaderno(p)
  await p.click('#final')
  assert.match(await p.innerText('#progress'),/^1 de 6/)
  assert.match(await p.innerText('#level'),/RETO 2\/6/i)
  assert.match(await p.innerText('#trail .passed'),/interés/i)
  await contexto.close()
  console.log('Copia ilegible, dos pestañas y borrado OK')
}
async function run(){
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{await migrar(browser);await conflictos(browser)}finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
