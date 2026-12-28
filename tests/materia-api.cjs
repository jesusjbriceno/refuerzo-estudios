// Prueba de navegador de la API Materia.iniciar con una entrega mínima de prueba.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const os=require('node:os')
const path=require('node:path')
const {pathToFileURL}=require('node:url')

const RAIZ=path.resolve(__dirname,'..')
const FIJA='4-eso'
const ID='materia-api'
const TRIMESTRE='primer-trimestre'
const CLAVE_PROGRESO='caminodeclase:'+FIJA+':'+ID+':'+TRIMESTRE+':v2'
const CLAVE_ESTADO='caminodeclase:'+FIJA+':'+ID+':'+TRIMESTRE+':estado'

async function abrirCuaderno(p){
  const abierta=await p.locator('#hoja-cuaderno').evaluate(d=>d.open)
  if(!abierta)await p.click('.pestana-cuaderno')
  await p.waitForFunction(()=>document.getElementById('hoja-cuaderno')?.open)
}
async function cerrarCuaderno(p){
  const abierta=await p.locator('#hoja-cuaderno').evaluate(d=>d.open)
  if(abierta){
    await p.keyboard.press('Escape')
    await p.waitForFunction(()=>!document.getElementById('hoja-cuaderno')?.open)
  }
}

function registrarMateria(tmp){
  const destino=path.join(tmp,FIJA,ID,TRIMESTRE)
  fs.cpSync(path.join(__dirname,'fixtures','materia-api'),destino,{recursive:true})
  const rutaCatalogo=path.join(tmp,'centros','camino-de-clase','catalogo.json')
  const catalogo=JSON.parse(fs.readFileSync(rutaCatalogo,'utf8'))
  catalogo.materias.push({
    curso:FIJA,id:ID,nombre:'Materia API',marca:'API',
    descripcion:'Entrega mínima de prueba de la API de materia.',hash:ID,
    entregas:[{trimestre:TRIMESTRE,recursos:['api.css','experiencia.js','banco.json'],datos:['banco']}]
  })
  fs.writeFileSync(rutaCatalogo,JSON.stringify(catalogo,null,2)+'\n')
  const rutaInteracciones=path.join(tmp,'centros','camino-de-clase','interacciones.json')
  const interacciones=JSON.parse(fs.readFileSync(rutaInteracciones,'utf8'))
  interacciones.puestos.push({
    materia:FIJA+'/'+ID,nodo:'3',rumbo:0,pin:[10,90],accion:ID,orden:90
  })
  fs.writeFileSync(rutaInteracciones,JSON.stringify(interacciones,null,2)+'\n')
}

async function run(){
  const {copiarProyecto,construir,ENV_PRIVACIDAD}=await import('./compilacion.mjs')
  const tmp=copiarProyecto()
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    registrarMateria(tmp)
    // La entrega se monta en el centro de referencia, sea cual sea el elegido.
    construir(tmp,{...ENV_PRIVACIDAD,CENTRO:'camino-de-clase'})
    const url=pathToFileURL(path.join(tmp,'dist',FIJA,ID,TRIMESTRE,'index.html')).href
    const contexto=await browser.newContext({reducedMotion:'reduce'})
    const page=await contexto.newPage()
    page.setDefaultTimeout(5000)
    const errores=[],avisos=[]
    page.on('pageerror',e=>errores.push(e.message))
    page.on('console',m=>{if(m.type()==='warning')avisos.push(m.text())})
    await page.goto(url)
    await page.waitForSelector('.escenario .api-fixture')

    assert.equal(await page.evaluate(()=>window.__inicios),1,'Materia.iniciar se llama una vez')
    assert.equal(await page.evaluate(()=>window.__escenario===document.querySelector('.escenario')),true)
    assert.equal(await page.locator('.escenario .api-fixture').count(),1,'El escenario trae la copia de data-escenario')
    assert.equal(await page.locator('.escenario [data-zona="vista"] .api-uno').count(),1,'plantilla clonada por la materia')

    const actividades=await page.evaluate(()=>window.__contexto.actividades)
    assert.deepEqual(actividades,[
      {id:'uno',titulo:'Uno',tipo:'Taller'},
      {id:'dos',titulo:'Dos',tipo:'Sala',apaisado:true}
    ])
    assert.deepEqual(await page.evaluate(()=>window.__contexto.datos('banco')),{saludo:'hola desde el banco'})
    assert.deepEqual(await page.evaluate(()=>window.__recibido),{saludo:'hola desde el banco'})

    const errorDatos=await page.evaluate(()=>{
      const bloque=document.createElement('script')
      bloque.type='application/json'
      bloque.id='datos-otro'
      bloque.textContent='{"no":"declarado"}'
      document.body.append(bloque)
      try{window.__contexto.datos('otro');return null}catch(e){return e.message}
    })
    assert.match(errorDatos||'',/Datos no declarados en el catálogo: otro/)

    const plantilla=await page.evaluate(()=>{
      const fragmento=window.__contexto.plantilla('uno')
      return {
        esFragmento:fragmento instanceof DocumentFragment,
        texto:fragmento.querySelector('.api-uno')?.textContent.trim()
      }
    })
    assert.deepEqual(plantilla,{esFragmento:true,texto:'Marcado de la actividad uno.'})
    const errorPlantilla=await page.evaluate(()=>{
      try{window.__contexto.plantilla('fantasma');return null}catch(e){return e.message}
    })
    assert.match(errorPlantilla||'',/plantilla.*fantasma/i)

    await page.evaluate(()=>window.__contexto.anunciar('Hola'))
    const anuncio=await page.locator('#anuncios-materia')
    assert.equal(await anuncio.getAttribute('role'),'status')
    assert.equal(await anuncio.getAttribute('aria-live'),'polite')
    assert.equal(await anuncio.textContent(),'Hola')

    await page.click('button[data-actividad="uno"]')
    assert.equal(await page.locator('.pestana-cuaderno').textContent(),'Cuaderno 1/2')
    assert.equal(await anuncio.textContent(),'Actividad superada: Uno')
    assert.equal(await page.evaluate(()=>localStorage.length),0,'Sin guardar no se escribe en localStorage')

    const errorId=await page.evaluate(()=>{
      try{window.__contexto.marcarAprobada('fantasma');return null}catch(e){return e.message}
    })
    assert.match(errorId||'',/Actividad desconocida/)
    assert.equal(await page.locator('.pestana-cuaderno').textContent(),'Cuaderno 1/2')

    await abrirCuaderno(page)
    await page.click('#save')
    await page.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
    const guardado=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))
    assert.deepEqual(Object.keys(guardado),[CLAVE_PROGRESO])
    // `sello` y `visto` son las marcas de edición simultánea.
    const {sello,visto,...copia}=JSON.parse(guardado[CLAVE_PROGRESO])
    assert.match(sello,/^[a-z0-9]+$/)
    assert.equal(Object.values(visto).filter(Number.isSafeInteger).length,1)
    assert.deepEqual(copia,{results:{uno:true},last:'uno',practica:{}})
    await cerrarCuaderno(page)

    await page.reload()
    await page.waitForSelector('.escenario .api-fixture')
    assert.equal(await page.locator('.pestana-cuaderno').textContent(),'Cuaderno 0/2')
    // T9 y T10: la materia puede enterarse de que el estudiante ha recuperado o
    // borrado el progreso; un oyente que falla no detiene a los demás (R3-001).
    await page.evaluate(()=>{
      window.__cambios=0
      window.__contexto.alCambiarProgreso(()=>{throw new Error('oyente roto')})
      window.__contexto.alCambiarProgreso(()=>window.__cambios++)
    })
    await abrirCuaderno(page)
    await page.click('#resume')
    await page.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
    assert.equal(await page.locator('.pestana-cuaderno').textContent(),'Cuaderno 1/2')
    assert.equal(await page.evaluate(()=>window.__cambios),1,'Recuperar avisa a la materia')

    // R4-003: con la hoja cerrada, el aviso de autoguardado detenido se ve en la
    // pestaña «Cuaderno N/M» y lo anuncia la región del envoltorio.
    await cerrarCuaderno(page)
    await page.evaluate(clave=>window.dispatchEvent(new StorageEvent('storage',{key:clave,newValue:null})),CLAVE_PROGRESO)
    assert.match(await page.locator('#storage').textContent(),/Otra pestaña borró el progreso/)
    assert.equal(await page.locator('.pestana-cuaderno.sin-guardar').count(),1,'la pestaña marca «sin guardar»')
    assert.match(await page.locator('.pestana-cuaderno').getAttribute('aria-label'),/· sin guardar:/)
    assert.ok(await page.evaluate(()=>getComputedStyle(document.querySelector('.pestana-cuaderno'),'::before').content!=='none'),'punto visible en la pestaña')
    assert.equal(await page.locator('#anuncios-materia').textContent(),'Otra pestaña borró el progreso. Guardado desactivado.')

    page.once('dialog',d=>d.accept())
    await abrirCuaderno(page)
    await page.click('#erase')
    await page.locator('#storage').filter({hasText:'Progreso borrado'}).waitFor()
    assert.equal(await page.locator('.pestana-cuaderno').textContent(),'Cuaderno 0/2')
    assert.equal(await page.evaluate(()=>localStorage.length),0)
    assert.equal(await page.evaluate(()=>window.__cambios),2,'Borrar avisa a la materia')
    assert.equal(await page.locator('.pestana-cuaderno.sin-guardar').count(),0,'la pestaña deja de marcar «sin guardar» al borrar')
    await cerrarCuaderno(page)

    // R3-002: «Repasar fallos» también avisa a la materia y cierra la hoja (R3-001 de L15).
    await page.evaluate(()=>window.__contexto.marcarAprobada('dos',false))
    assert.match(await page.locator('#review').textContent(),/Repasar fallos/)
    await abrirCuaderno(page)
    await page.click('#review')
    await page.waitForFunction(()=>!document.getElementById('hoja-cuaderno')?.open)
    assert.equal(await page.evaluate(()=>window.__cambios),3,'Repasar fallos avisa a la materia')
    assert.equal(await page.evaluate(()=>document.activeElement?.classList.contains('pestana-cuaderno')),true,'el foco vuelve a la pestaña')

    // R3-003: alCambiarProgreso exige una función.
    const errorOyente=await page.evaluate(()=>{
      try{window.__contexto.alCambiarProgreso(null);return null}catch(e){return e.message}
    })
    assert.match(errorOyente||'',/Necesita una función para alCambiarProgreso/)

    // T10: la materia de la API indica la actividad activa para el aviso de girar.
    assert.ok(await page.evaluate(()=>document.body.classList.contains('apaisado-activo')),'marcar la actividad apaisada activa el aviso')
    await page.evaluate(()=>window.__contexto.activar('uno'))
    assert.ok(await page.evaluate(()=>!document.body.classList.contains('apaisado-activo')),'activar «uno» apaga el aviso de girar')
    await page.evaluate(()=>window.__contexto.activar('dos'))
    assert.ok(await page.evaluate(()=>document.body.classList.contains('apaisado-activo')),'activar «dos» enciende el aviso de girar')
    const errorActivar=await page.evaluate(()=>{
      try{window.__contexto.activar('fantasma');return null}catch(e){return e.message}
    })
    assert.match(errorActivar||'',/Actividad desconocida/)

    assert.equal(await page.evaluate(()=>window.__contexto.guardarEstado({vista:'dos',intentos:2})),true)
    const sesion=await page.evaluate(()=>Object.fromEntries(Object.entries(sessionStorage)))
    assert.deepEqual(Object.keys(sesion),[CLAVE_ESTADO])
    assert.deepEqual(JSON.parse(sesion[CLAVE_ESTADO]),{vista:'dos',intentos:2})
    assert.equal(await page.evaluate(()=>localStorage.length),0,'El estado de sesión no usa localStorage')
    await page.reload()
    await page.waitForSelector('.escenario .api-fixture')
    assert.equal(await page.evaluate(()=>window.__inicios),1)
    assert.deepEqual(await page.evaluate(()=>window.__contexto.leerEstado()),{vista:'dos',intentos:2})
    assert.equal(await page.locator('[data-zona="vista"]').getAttribute('data-vista'),'dos')
    assert.equal(await page.evaluate(()=>localStorage.length),0)

    await page.evaluate(clave=>sessionStorage.setItem(clave,'{'),CLAVE_ESTADO)
    await page.reload()
    await page.waitForSelector('.escenario .api-fixture')
    assert.equal(await page.evaluate(()=>window.__contexto.leerEstado()),null)
    assert.equal(await page.locator('[data-zona="vista"]').getAttribute('data-vista'),null)
    assert.deepEqual(errores,[],'sin errores de página')
    console.log('OK · Materia.iniciar, contexto, progreso v2, sesión y error de datos')
  }finally{
    await browser.close()
    fs.rmSync(tmp,{recursive:true,force:true,maxRetries:4})
  }
}

run().catch(e=>{console.error(e);process.exitCode=1})
