// Prueba de navegador del componente común de apuntes contra dist.
// Uso: node tests/camino-de-clase/apuntes.cjs       (requiere npm run build)
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')

const dist=path.resolve('dist')
const url=ruta=>pathToFileURL(path.join(dist,ruta)).href
const MEDIDAS=[{width:360,height:640},{width:390,height:844},{width:1366,height:768}]

// Cada materia aporta un archivo en tests/camino-de-clase/apuntes-materias con su ruta, sus ids y cómo
// entrar en cada actividad, practicarla, preparar el ejercicio y leer su estado.
const carpeta=path.join(__dirname,'apuntes-materias')
const MATERIAS=fs.readdirSync(carpeta).filter(f=>f.endsWith('.cjs')).sort().map(f=>require(path.join(carpeta,f)))

function solapan(a,b){
  if(!a||!b)return false
  return a.x<b.x+b.width-1&&a.x+a.width>b.x+1&&a.y<b.y+b.height-1&&a.y+a.height>b.y+1
}

async function comprobarMateria(page,materia,viewport,errores){
  const medida=viewport.width+'×'+viewport.height
  await page.goto(url(materia.ruta))
  await page.waitForSelector('.escenario')
  if(materia.extra)await materia.extra(page)
  for(const id of materia.actividades){
    const donde=medida+' · '+materia.nombre+' · '+id
    await materia.ir(page,id)
    await materia.practicar(page,id)
    await page.locator('.apuntes-nota').waitFor({state:'visible'})
    await materia.preparar(page,id)

    const postit=page.locator('.apuntes-nota')
    assert.ok(await postit.isVisible(),donde+': post-it visible en práctica')
    const cajaNota=await postit.boundingBox()
    const cajaEjercicio=await materia.ejercicio(page).boundingBox()
    assert.ok(cajaNota&&cajaNota.width>0&&cajaNota.height>0,donde+': post-it con caja')
    assert.ok(!solapan(cajaNota,cajaEjercicio),donde+': el post-it no tapa el ejercicio')

    const estilosNota=await postit.evaluate(el=>{
      const c=getComputedStyle(el)
      const boton=el.querySelector('.apuntes-ver')
      const cb=getComputedStyle(boton)
      const r=boton.getBoundingClientRect()
      return {fuente:c.fontFamily,transform:c.transform,fondo:c.backgroundColor,
        boton:{fuente:cb.fontFamily,alto:r.height,ancho:r.width,texto:boton.textContent.trim()}}
    })
    assert.match(estilosNota.fuente,/Kalam/,donde+': post-it con letra manuscrita')
    assert.equal(estilosNota.fondo,'rgb(255, 232, 138)',donde+': fondo del post-it')
    assert.notEqual(estilosNota.transform,'none',donde+': post-it inclinado')
    assert.equal(estilosNota.boton.texto,'Ver apuntes',donde+': etiqueta del botón')
    assert.ok(estilosNota.boton.alto>=44&&estilosNota.boton.ancho>=44,donde+': botón de apuntes de 44 px')

    const estadoAntes=await materia.estado(page)
    const almacenAntes=await page.evaluate(()=>JSON.stringify(Object.assign({},localStorage)))
    const tituloHoja=await page.locator('#notes .apuntes-titulo').innerText()
    await page.evaluate(()=>{window.__apuntesBoton=document.querySelector('.apuntes-ver')})

    // Abrir con el botón, comprobar el diálogo nativo y la accesibilidad.
    await page.locator('.apuntes-ver').click()
    const dialogo=page.locator('dialog.apuntes-dialogo')
    await dialogo.waitFor({state:'visible'})
    await page.waitForFunction(()=>document.querySelector('dialog.apuntes-dialogo')?.open)
    assert.ok(await dialogo.evaluate(d=>d.matches(':modal')),donde+': diálogo nativo abierto con showModal')
    const nombre=await dialogo.evaluate(d=>{
      const id=d.getAttribute('aria-labelledby')
      return id?document.getElementById(id)?.textContent.trim():d.getAttribute('aria-label')
    })
    assert.ok(nombre&&nombre.includes(tituloHoja),donde+': nombre accesible del diálogo: '+nombre)

    const cajaDialogo=await dialogo.evaluate(d=>{
      const r=d.getBoundingClientRect()
      return {top:r.top,left:r.left,bottom:r.bottom,right:r.right,width:r.width,height:r.height}
    })
    assert.ok(cajaDialogo.top>=-0.5&&cajaDialogo.left>=-0.5,donde+': el diálogo entra por arriba y por la izquierda')
    assert.ok(cajaDialogo.bottom<=viewport.height+0.5&&cajaDialogo.right<=viewport.width+0.5,
      donde+': el diálogo cabe en la pantalla ('+JSON.stringify(cajaDialogo)+')')

    const scroll=await page.locator('.apuntes-dialogo-cuerpo').evaluate(el=>({
      overflowY:getComputedStyle(el).overflowY,scrollHeight:el.scrollHeight,clientHeight:el.clientHeight
    }))
    assert.ok(['auto','scroll'].includes(scroll.overflowY),donde+': el cuerpo del diálogo tiene su propio desplazamiento')
    if(viewport.width<=480)assert.ok(scroll.scrollHeight>scroll.clientHeight,donde+': el diálogo se desplaza en vertical')
    if(scroll.scrollHeight>scroll.clientHeight){
      const movido=await page.locator('.apuntes-dialogo-cuerpo').evaluate(el=>{
        el.scrollTop=Math.min(120,el.scrollHeight-el.clientHeight)
        return el.scrollTop
      })
      assert.ok(movido>0,donde+': la hoja se puede desplazar dentro del diálogo')
      await page.locator('.apuntes-dialogo-cuerpo').evaluate(el=>{el.scrollTop=0})
    }

    const estilos=await dialogo.evaluate(d=>{
      const hoja=d.querySelector('.apuntes-hoja')
      const cs=s=>getComputedStyle(hoja.querySelector(s))
      const h=getComputedStyle(hoja)
      const cerrar=d.querySelector('.apuntes-cerrar')
      const rc=cerrar.getBoundingClientRect()
      const cc=getComputedStyle(cerrar)
      const cd=getComputedStyle(d)
      return {
        fuente:h.fontFamily,display:h.display,columnas:h.gridTemplateColumns,
        titulo:cs('.apuntes-titulo').fontFamily,ojoFuente:cs('.apuntes-ojo').fontFamily,
        reglaFondo:cs('.apuntes-regla').backgroundColor,reglaColor:cs('.apuntes-regla').color,
        ojoTransform:cs('.apuntes-ojo').transform,ahoraFondo:cs('.apuntes-ahora').backgroundColor,
        cerrar:{ancho:rc.width,alto:rc.height,fuente:cc.fontFamily},
        dialogo:{fondo:cd.backgroundColor,borde:cd.borderTopWidth}
      }
    })
    assert.doesNotMatch(estilos.fuente,/Kalam/,donde+': la hoja usa letra normal')
    assert.doesNotMatch(estilos.titulo,/Kalam/,donde+': el título de la hoja usa letra normal')
    assert.doesNotMatch(estilos.ojoFuente,/Kalam/,donde+': «¡Ojo!» usa letra normal, la manuscrita es del post-it')
    assert.equal(estilos.reglaFondo,'rgb(9, 20, 53)',donde+': caja oscura de la regla')
    assert.equal(estilos.reglaColor,'rgb(255, 218, 0)',donde+': texto de la regla legible')
    assert.notEqual(estilos.ojoTransform,'none',donde+': «¡Ojo!» inclinado')
    assert.equal(estilos.ahoraFondo,'rgb(216, 245, 232)',donde+': «Ahora tú» en verde')
    assert.ok(estilos.cerrar.ancho>=44&&estilos.cerrar.alto>=44,donde+': cerrar de 44 px')
    assert.equal(estilos.dialogo.fondo,'rgb(255, 253, 241)',donde+': fondo del diálogo no lo pisa la materia')
    assert.ok(parseFloat(estilos.dialogo.borde)>=3,donde+': borde del diálogo no lo pisa la materia')
    if(viewport.width>760){
      assert.equal(estilos.display,'grid',donde+': dos columnas en escritorio')
      assert.ok(estilos.columnas.split(' ').length>=2,donde+': dos columnas de cuaderno')
    }else assert.equal(estilos.display,'block',donde+': una columna en móvil')

    // Escape cierra, devuelve el foco y no toca el ejercicio ni el almacenamiento.
    await page.locator('.apuntes-dialogo-cuerpo').evaluate(c=>{c.scrollTop=c.scrollHeight})
    await page.keyboard.press('Escape')
    await page.waitForFunction(()=>!document.querySelector('dialog.apuntes-dialogo')?.open)
    assert.ok(await page.evaluate(()=>document.activeElement===window.__apuntesBoton),donde+': Escape devuelve el foco al botón')
    assert.deepEqual(await materia.estado(page),estadoAntes,donde+': Escape conserva el ejercicio')
    assert.equal(await page.evaluate(()=>JSON.stringify(Object.assign({},localStorage))),almacenAntes,donde+': Escape no escribe progreso')

    // El botón de cerrar también cierra y devuelve el foco.
    await page.locator('.apuntes-ver').click()
    await dialogo.waitFor({state:'visible'})
    assert.equal(await page.locator('.apuntes-dialogo-cuerpo').evaluate(c=>c.scrollTop),0,donde+': al reabrir se empieza por arriba')
    await page.locator('.apuntes-cerrar').click()
    await page.waitForFunction(()=>!document.querySelector('dialog.apuntes-dialogo')?.open)
    assert.ok(await page.evaluate(()=>document.activeElement===window.__apuntesBoton),donde+': el botón cerrar devuelve el foco')
    assert.deepEqual(await materia.estado(page),estadoAntes,donde+': cerrar conserva el ejercicio')
    assert.equal(await page.evaluate(()=>JSON.stringify(Object.assign({},localStorage))),almacenAntes,donde+': cerrar no escribe progreso')
  }
  assert.deepEqual(errores,[],medida+' · '+materia.nombre+': sin errores de página')
}

async function comprobarApi(browser){
  const contexto=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
  const page=await contexto.newPage()
  page.setDefaultTimeout(5000)
  const errores=[]
  page.on('pageerror',e=>errores.push(e.message))
  await page.goto(url('4-eso/lengua/primer-trimestre/index.html'))
  await page.waitForSelector('.lengua')
  assert.equal(await page.locator('.escena-materia').count(),0,'Lengua es una materia de la API')
  const pintado=await page.evaluate(()=>{
    const datos={id:'api',titulo:'Prueba en una materia de la API',idea:'Una idea.',
      dibujo:'<p role="img" aria-label="Esquema">Esquema</p>',regla:'Regla.',ejemplo:'Ejemplo.',
      pasos:['Paso.'],ojo:'Ojo.',ahora:'Ahora.',nota:'Nota del post-it.'}
    const caja=document.createElement('div')
    caja.id='apuntes-api-prueba'
    document.querySelector('.lengua-espacios').append(caja)
    const hoja=document.createElement('div')
    caja.append(hoja)
    Apuntes.colocarHoja(hoja,datos)
    const nota=document.createElement('div')
    caja.append(nota)
    Apuntes.colocarNota(nota,datos)
    return {hoja:!!caja.querySelector('.apuntes-hoja'),nota:!!caja.querySelector('.apuntes-nota'),boton:!!caja.querySelector('.apuntes-ver')}
  })
  assert.deepEqual(pintado,{hoja:true,nota:true,boton:true})
  const fuente=await page.locator('#apuntes-api-prueba .apuntes-nota').evaluate(el=>({
    nota:getComputedStyle(el).fontFamily,
    hoja:getComputedStyle(document.querySelector('#apuntes-api-prueba .apuntes-hoja')).fontFamily
  }))
  assert.match(fuente.nota,/Kalam/)
  assert.doesNotMatch(fuente.hoja,/Kalam/)
  await page.locator('#apuntes-api-prueba .apuntes-ver').click()
  await page.locator('dialog.apuntes-dialogo').waitFor({state:'visible'})
  assert.ok(await page.locator('dialog.apuntes-dialogo').evaluate(d=>d.open))
  await page.keyboard.press('Escape')
  await page.waitForFunction(()=>!document.querySelector('dialog.apuntes-dialogo')?.open)
  assert.ok(await page.evaluate(()=>document.activeElement===document.querySelector('#apuntes-api-prueba .apuntes-ver')))
  assert.deepEqual(errores,[])
  await contexto.close()
}

async function run(){
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    for(const viewport of MEDIDAS){
      const contexto=await browser.newContext({viewport,isMobile:viewport.width<=480,hasTouch:viewport.width<=480,reducedMotion:'reduce'})
      for(const materia of MATERIAS){
        const page=await contexto.newPage()
        page.setDefaultTimeout(5000)
        const errores=[]
        page.on('pageerror',e=>errores.push(e.message))
        await comprobarMateria(page,materia,viewport,errores)
        await page.close()
      }
      await contexto.close()
    }
    await comprobarApi(browser)
    console.log('OK · apuntes comunes en 360×640, 390×844 y 1366×768, y en una materia de la API')
  }finally{
    await browser.close()
  }
}

run().catch(error=>{console.error(error);process.exitCode=1})
