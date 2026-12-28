// Prueba de navegador de Ciencias Sociales de 5.º de Primaria contra una copia
// de la distribución: los siete viajes, la ceca (D8), los apuntes comunes, el
// desafío final, el estado y el borrado a 1366×768, 390×844 y 360×740.
//   node tests/camino-de-clase/sociales-5primaria.cjs
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')

const ENTREGA='5-primaria/sociales/primer-trimestre'
const CLAVE_ESTADO='caminodeclase:5-primaria:sociales:primer-trimestre:estado'
const CLAVE_PROGRESO='caminodeclase:5-primaria:sociales:primer-trimestre:v2'
const CAPTURAS=process.env.CAPTURAS

async function probar(browser,url,home,recursos,width,height){
  const medida=width+'×'+height
  const contexto=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'})
  const page=await contexto.newPage()
  page.setDefaultTimeout(10000)
  const errores=[],externas=[]
  page.on('pageerror',e=>errores.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errores.push('consola: '+m.text())})
  page.on('request',p=>{if(!/^(file|data|blob):/.test(p.url()))externas.push(p.url())})
  page.on('dialog',d=>d.accept().catch(()=>{}))
  const captura=async n=>{
    if(!CAPTURAS)return
    fs.mkdirSync(CAPTURAS,{recursive:true})
    await page.screenshot({path:path.join(CAPTURAS,width+'-'+n+'.png'),fullPage:true})
  }
  await page.goto(url)
  await page.waitForSelector('.escenario .torre')
  await captura('torre')

  const chip=()=>page.locator('.pestana-cuaderno').innerText()
  const chipEs=async n=>page.waitForFunction(n=>
    new RegExp('\\b'+n+'/8').test(document.querySelector('.pestana-cuaderno')?.textContent||''),n)
  const revisar=async lugar=>{
    const fallos=await page.evaluate(()=>{
      const f=[]
      if(document.documentElement.scrollWidth>innerWidth+1)f.push('documento '+document.documentElement.scrollWidth+'>'+innerWidth)
      const esc=document.querySelector('.escenario')
      if(esc.scrollWidth>esc.clientWidth+1)f.push('escenario '+esc.scrollWidth+'>'+esc.clientWidth)
      for(const e of document.querySelectorAll('.escenario button,.escenario input,.escenario select,.escenario textarea,.escenario summary,[role="button"]')){
        const r=e.getBoundingClientRect()
        if(!r.width||!r.height)continue
        if(r.width<23.9||r.height<23.9)f.push('objetivo '+Math.round(r.width)+'×'+Math.round(r.height)+' '+(e.className||e.tagName))
        if(e.matches('button')&&!e.textContent.trim()&&!e.getAttribute('aria-label')&&!e.querySelector('img[alt]:not([alt=""])'))
          f.push('sin nombre '+(e.className||e.outerHTML.slice(0,50)))
      }
      return [...new Set(f)]
    })
    assert.deepEqual(fallos,[],lugar+' a '+medida+': '+fallos.join('; '))
  }
  await revisar('torre')

  // Torre: ilustración y, en vertical, lista de viajes y zonas con controles cómodos.
  const torre=await page.evaluate(()=>{
    const raiz=document.querySelector('.escenario .torre')
    const mapa=raiz.querySelector('.torre-mapa'),lista=raiz.querySelector('.torre-lista')
    const rm=mapa.getBoundingClientRect()
    const estilo=getComputedStyle(mapa)
    const botonesLista=[...lista.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width).map(b=>{
      const r=b.getBoundingClientRect();return {texto:b.textContent.trim(),w:r.width,h:r.height,top:r.top}
    })
    const visiblesOverlay=[...mapa.querySelectorAll('.hueco,.zona,button')].filter(b=>b.getBoundingClientRect().width).length
    return {anchoMapa:rm.width,altoMapa:rm.height,fondo:estilo.backgroundImage,
      listaVisible:getComputedStyle(lista).display!=='none',
      listaTop:lista.getBoundingClientRect().top,mapaBottom:rm.bottom,
      botonesLista,viajes:mapa.querySelectorAll('.hueco').length,zonas:mapa.querySelectorAll('.zona').length,
      visiblesOverlay,scroll:raiz.scrollWidth<=raiz.clientWidth+1}
  })
  assert.ok(torre.scroll,'la torre no desborda en horizontal a '+medida)
  assert.match(torre.fondo,/soc5-torre\.webp/,'la torre conserva su ilustración a '+medida)
  assert.ok(Math.abs(torre.anchoMapa/torre.altoMapa-16/9)<.03,'ilustración 16:9 a '+medida)
  assert.equal(torre.viajes,7,'siete huecos a '+medida)
  assert.equal(torre.zonas,7,'siete zonas a '+medida)
  if(width<600||height>width){
    assert.ok(torre.listaVisible,'lista vertical visible a '+medida)
    assert.ok(torre.listaTop>=torre.mapaBottom-1,'la lista queda bajo la ilustración a '+medida)
    const viajes=torre.botonesLista.filter(b=>/^\d /.test(b.texto))
    assert.ok(viajes.length>=7,'siete viajes en la lista a '+medida+': '+JSON.stringify(torre.botonesLista))
    for(const b of torre.botonesLista){
      assert.ok(b.w>=44&&b.h>=44,'control de la lista de '+b.w.toFixed(0)+'×'+b.h.toFixed(0)+' a '+medida+' «'+b.texto+'»')
    }
  }else{
    assert.equal(torre.listaVisible,false,'sin duplicar la lista en horizontal amplio a '+medida)
  }

  const imagen=async n=>{
    const w=await page.evaluate(async n=>{const i=new Image();i.src=n;await i.decode();return i.naturalWidth},n)
    assert.ok(w>0,'imagen decodificada: '+n)
  }
  for(const n of recursos.filter(r=>r.endsWith('.webp')))await imagen(n)

  const abrirViaje=async i=>{
    await page.locator('[data-viaje="'+i+'"]:visible').first().click()
  }
  const abrirZona=async nombre=>{
    await page.locator('[data-zona="'+nombre+'"]:visible').first().click()
  }
  const pulsar=async(selector,texto)=>{
    const ok=await page.evaluate(([sel,txt])=>{
      const d=document.querySelector(sel)
      if(!d||!d.open)return false
      const b=[...d.querySelectorAll('button')].find(x=>x.textContent.trim().startsWith(txt))
      if(!b||b.disabled)return false
      b.click()
      return true
    },[selector,texto])
    assert.ok(ok,'botón «'+texto+'» en '+selector+' a '+medida)
  }
  const seq=async(selector,lista)=>{
    for(const texto of lista.split('|'))await pulsar(selector,texto)
  }
  const go=async texto=>{
    const ok=await page.evaluate(txt=>{
      const dialogs=[...document.querySelectorAll('dialog[open]')].filter(d=>!d.classList.contains('apuntes-dialogo'))
      for(const d of dialogs.reverse()){
        const b=[...d.querySelectorAll('button')].find(e=>e.textContent.trim()===txt)
        if(b&&!b.disabled){b.click();return true}
      }
      return false
    },texto)
    assert.ok(ok,'botón exacto «'+texto+'» a '+medida)
  }
  const lleno=async i=>page.locator('.torre .hueco').nth(i).evaluate(b=>b.classList.contains('lleno'))
  const llenos=()=>page.locator('.torre .hueco.lleno').count()
  const apuntes=async(id,selector,ejercicio)=>{
    const d=page.locator(selector).last()
    await d.waitFor({state:'visible'})
    const boton=d.locator('button.soc5-apuntes').first()
    await boton.waitFor({state:'visible'})
    const nota=d.locator('.apuntes-nota').first()
    await nota.waitFor({state:'visible'})
    const caja=await page.evaluate(([sel,ej])=>{
      const d=document.querySelector(sel)
      const n=d.querySelector('.apuntes-nota').getBoundingClientRect()
      const e=d.querySelector(ej)?.getBoundingClientRect()
      const b=d.querySelector('button.soc5-apuntes').getBoundingClientRect()
      return {nota:{top:n.top,bottom:n.bottom,left:n.left,right:n.right},
        ej:e?{top:e.top,bottom:e.bottom,left:e.left,right:e.right}:null,
        boton:{w:b.width,h:b.height},
        texto:d.querySelector('.apuntes-nota-texto')?.textContent||''}
    },[selector,ejercicio])
    assert.ok(caja.boton.w>=44&&caja.boton.h>=44,'botón Apuntes de 44 px a '+medida+' en '+id)
    assert.ok(caja.texto.trim(),'post-it con texto en '+id)
    if(caja.ej){
      const solapa=caja.nota.left<caja.ej.right-1&&caja.nota.right>caja.ej.left+1&&
        caja.nota.top<caja.ej.bottom-1&&caja.nota.bottom>caja.ej.top+1
      assert.ok(!solapa,'el post-it tapa el ejercicio en '+id+' a '+medida)
    }
    const titulo=await page.evaluate(id=>ApuntesSociales5[id].titulo,id)
    const antes=await d.innerText()
    await boton.click()
    const dialogo=page.locator('dialog.apuntes-dialogo')
    await dialogo.waitFor({state:'visible'})
    assert.ok(await dialogo.evaluate(d=>d.open&&d.matches(':modal')),'apuntes modales en '+id+' a '+medida)
    assert.equal((await dialogo.locator('.apuntes-titulo').innerText()).trim(),titulo)
    assert.ok(await d.evaluate(e=>e.open),'la actividad sigue abierta bajo los apuntes en '+id)
    await page.keyboard.press('Escape')
    await dialogo.waitFor({state:'hidden'})
    assert.ok(await d.evaluate(e=>e.open),'la actividad sigue abierta tras cerrar apuntes en '+id)
    assert.ok(await page.evaluate(()=>document.activeElement?.classList.contains('soc5-apuntes')),'el foco vuelve al botón Apuntes en '+id)
    assert.equal(await d.innerText(),antes,'abrir los apuntes no pierde el ejercicio en '+id)
  }

  // Los números de las escenas de Córdoba se leen sobre su botón.
  await abrirViaje(2)
  const puntos=await page.locator('.viaje8 .punto8').evaluateAll(lista=>lista.map(b=>{
    const luz=c=>{const [r,g,z]=c.match(/[\d.]+/g).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*z}
    const e=getComputedStyle(b),x=luz(e.color),y=luz(e.backgroundColor)
    return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
  }))
  assert.ok(puntos.length&&puntos.every(c=>c>=4.5),'contraste de los puntos de Córdoba a '+medida+': '+puntos)
  await pulsar('.viaje8','Observatorio')

  // Repaso libre de la torre sin modo demo y sin sumar reliquias.
  await abrirZona('Repaso')
  await page.waitForSelector('.torre dialog[open]')
  assert.match(await page.locator('.torre dialog[open]').innerText(),/Repaso · 1 \/ 7/i)
  await pulsar('.torre dialog[open]','Sus cadenas')
  assert.match(await page.locator('.torre dialog[open]').innerText(),/Corona votiva/)
  await pulsar('.torre dialog[open]','Cerrar')
  assert.equal(await llenos(),0,'el repaso libre no recupera reliquias')
  await chipEs(0)
  await page.waitForFunction(()=>document.activeElement?.closest('.torre')&&document.activeElement.tagName==='BUTTON')
  await revisar('repaso')

  // 1. Toledo.
  await abrirViaje(0)
  await page.waitForSelector('.viaje6:not(.viaje7):not(.norte10)[open]')
  await captura('viaje-toledo')
  await apuntes('toledo','.viaje6:not(.viaje7):not(.norte10)[open]','.v6main')
  await seq('.viaje6:not(.viaje7):not(.norte10)','Fechas|Fin del|III Concilio|Inicio de|Orfebrería|Cadenas|Aro|Colgantes|Las cadenas|Ver el reloj')
  await chipEs(1)
  assert.equal(await llenos(),1)
  assert.ok(await page.evaluate(()=>!!document.activeElement?.closest('.torre')&&document.activeElement.tagName==='BUTTON'),'el foco vuelve a la torre tras cerrar Toledo')
  await revisar('toledo')

  // 2. Fronteras, con la ceca que exige mirar las dos caras (D8).
  await abrirViaje(1)
  await page.waitForSelector('.viaje7[open]')
  await captura('viaje-fronteras')
  await apuntes('fronteras','.viaje7[open]','.v6main')
  await seq('.viaje7','Mesa|Emirato dependiente|Emirato independiente|Califato|Primeras|Almorávides|Almohades|Reino nazarí|Ceca')
  await pulsar('.viaje7','Girar la moneda')
  assert.match(await page.locator('.viaje7').innerText(),/Examina también la otra cara/i,'la ceca pide la segunda cara a '+medida)
  const opcionesTrasUnaVuelta=await page.evaluate(()=>[...document.querySelectorAll('.viaje7 button')].some(b=>b.textContent.trim().startsWith('Dírham de')))
  assert.equal(opcionesTrasUnaVuelta,false,'una sola vuelta no basta para identificar la moneda a '+medida)
  await chipEs(1)
  await pulsar('.viaje7','Girar la moneda')
  await seq('.viaje7','Dírham de|Califato de Córdoba|Abderramán III se|También|Ver el reloj')
  await chipEs(2)
  assert.equal(await llenos(),2)
  await revisar('fronteras')

  // 3. Córdoba y sus talleres.
  await abrirViaje(2)
  await page.waitForSelector('.viaje8[open]')
  await captura('viaje-cordoba')
  await apuntes('cordoba','.viaje8[open]','.cuerpo8')
  await pulsar('.viaje8','Talleres')
  await page.waitForSelector('.taller9[open]')
  await seq('.taller9','✦ Ingeniería|Unión|Compuerta A|Compuerta B|Comprobar|Talleres|✦ Tres encargos|Zoco|Hammam|Biblioteca, porque|Ver el reloj')
  await chipEs(3)
  assert.equal(await llenos(),3)
  await revisar('cordoba')

  // 4. Reinos del norte.
  await abrirViaje(3)
  await page.waitForSelector('.norte10[open]')
  await captura('viaje-reinos')
  await apuntes('reinos','.norte10[open]','.v6main')
  await seq('.norte10','Mapas|Reino de León|Califato de Córdoba|La toma|Granada|Las condiciones|Ver el reloj')
  await chipEs(4)
  assert.equal(await llenos(),4)
  await revisar('reinos')

  // 5. Villa y vida cotidiana.
  await abrirViaje(4)
  await page.waitForSelector('.villa11[open]')
  await captura('viaje-villa')
  await apuntes('villa','.villa11[open]','.main11')
  await pulsar('.villa11','Vida cotidiana')
  await page.waitForSelector('.vida12[open]')
  await captura('viaje-vida')
  await seq('.vida12','La mesa|Pan|Lentejas|Cebollas|Servir|Pan|Asado|Especias|Servir|Actividades|Dos viviendas|En la casa|Cámara noble|El arcón|Actividades|El guardarropa|Lana|Lino|Seda|Actividades|El aprendiz|Aprender|Oficial|Una pieza|Actividades|El administrador')
  await page.evaluate(()=>{
    const d=document.querySelector('.vida12')
    ;[4,5,8,3].forEach((n,j)=>{
      for(let k=0;k<n;k++)d.querySelectorAll('.fila12')[j].querySelectorAll('button')[1].click()
    })
  })
  await seq('.vida12','Comprobar|Actividades|Mujeres|Una copia|Una convocatoria|Un manuscrito|Actividades|La peste|9|Algunas|No.|Actividades')
  const menuOk=await page.evaluate(()=>[...document.querySelectorAll('.vida12 .menu12 button')].filter(e=>e.textContent.startsWith('✓')).length)
  assert.equal(menuOk,7,'las actividades de vida cotidiana quedan resueltas a '+medida)
  await pulsar('.vida12','✦ El consejo')
  await page.evaluate(()=>{const d=document.querySelector('.vida12');let sl=d.querySelectorAll('select')[1];sl.value=2;sl.onchange()})
  assert.match(await page.locator('.vida12').innerText(),/tercer estado/)
  await page.evaluate(()=>{const d=document.querySelector('.vida12');let sl=d.querySelectorAll('select')[1];sl.value=1;sl.onchange()})
  await seq('.vida12','Las tierras|La simiente|Las reservas|Sus responsabilidades')
  await chipEs(4)
  await pulsar('.vida12','Completar la pirámide')
  await page.waitForSelector('.villa11[open]')
  await page.evaluate(()=>{
    const v=document.querySelector('.villa11')
    ;[2,0,1,2,2,2,0].forEach(x=>v.querySelectorAll('.main11 section .fila11 button')[x].click())
  })
  assert.match(await page.locator('.vida12').innerText(),/quinta reliquia/i)
  await pulsar('.vida12','Ver el reloj')
  await chipEs(5)
  assert.equal(await llenos(),5)
  await revisar('villa')

  // 6. Camino de Santiago y cantería.
  await abrirViaje(5)
  await page.waitForSelector('.ruta14[open]')
  await captura('viaje-camino')
  await apuntes('camino','.ruta14[open]','.ruta14 main')
  const ruta='Emprender viaje|Bordón|Calabaza de agua|Capa de lana|Emprender viaje|Santiago|Roncesvalles|Un castillo|Un hospital de peregrinos|Volver al mapa|✓ Roncesvalles|Seguir viaje|Puente la Reina|Un puente de piedra|Volver al mapa|Burgos|Mercancías y conocimientos|Volver al mapa|León|En un monasterio|Volver al mapa|Santiago|La iglesia catedral|Terminar ruta'
  const taller='Cantería|Medio punto|Cañón|Contrafuerte adosado|Vano estrecho|Comprobar plano|Gótico|Apuntado|Crucería|Arbotante|Vidriera|Comprobar plano|Emitir dictamen|Buscaré más pistas|Arbotante|Románico|Peregrinación'
  for(const texto of ruta.split('|'))await go(texto)
  assert.equal(await lleno(5),false,'la concha no llega antes de cantería a '+medida)
  for(const texto of taller.split('|'))await go(texto)
  assert.ok(await lleno(5),'la sexta reliquia se enciende con cantería a '+medida)
  await go('Ver el reloj')
  await chipEs(6)
  assert.equal(await llenos(),6)
  await revisar('camino')

  // 7. Mayrit y sus centinelas.
  await abrirViaje(6)
  await page.waitForSelector('.cent16[open]')
  await captura('viaje-mayrit')
  await apuntes('mayrit','.cent16[open]','.cent16 section')
  await seq('.cent16','Solo servía de puesto de vigilancia|También era residencia de nobles|Buitrago|En el lado sin río|La Coracera|La gran torre del homenaje|Alcalá|Comprobar qué se ve desde el cerro|El Vellón|Ver las torres vecinas|El Paular|Iglesia, claustro y celdas')
  assert.equal(await lleno(6),false,'Mayrit sigue pendiente antes de la investigación a '+medida)
  await go('Mayrit')
  await page.waitForSelector('.may15[open]')
  await captura('viaje-mayrit-ciudad')
  const dig='⚒ 3|⚒ 1|⚒ 2|'
  for(const texto of (dig+'Sí, está enterrada|No, es moderna|'+dig+'Es parte de un recipiente|'+dig+'La base de una defensa|Consultar el archivo|Las normas de la villa|La fortaleza de Mayrit|El cambio de gobierno|Las normas de la villa|Comparar las vistas').split('|'))await go(texto)
  const clip=await page.evaluate(()=>{
    const d=document.querySelector('.may15')
    const range=d.querySelector('input');range.value=80;range.oninput()
    return d.querySelector('img:last-child').style.clipPath
  })
  assert.match(clip,/20%/,'el deslizador compara las dos vistas a '+medida)
  for(const texto of 'El dibujo de las casas|La muralla conservada|Leer informe|Mapa regional'.split('|'))await go(texto)
  await go('Fragmento recuperado · Ver reloj')
  await chipEs(7)
  assert.equal(await llenos(),7)
  await revisar('mayrit')

  // 8. La paradoja del tiempo: 14 preguntas, un fallo y recuperación (13/14).
  await abrirZona('Reloj')
  await page.waitForSelector('.fin17[open]')
  await captura('viaje-paradoja')
  await apuntes('paradoja','.fin17[open]','.fin17 section')
  const pick=async i=>{
    const ok=await page.evaluate(i=>{
      const b=document.querySelectorAll('.fin17[open] article button')[i]
      if(!b||b.disabled)return false
      b.click();return true
    },i)
    assert.ok(ok,'opción '+i+' del desafío final a '+medida)
  }
  for(const i of [0,0,1,0,1,2,0,0,0,0,1,0])await pick(i)
  const respuestas=[0,1,2,0,2,1,2,1,0,1,2,0,1,0]
  for(const [i,v] of respuestas.entries()){
    await pick(i===0?1:v)
    await pick(0)
  }
  await pick(1);await pick(0);await pick(0);await pick(0)
  assert.match(await page.locator('.fin17[open]').innerText(),/13 \/ 14/,'puntuación inicial 13/14 a '+medida)
  await chipEs(8)
  await captura('viaje-paradoja-final')
  await go('Regresar a la torre')
  await page.waitForFunction(()=>!document.querySelector('.fin17[open]'))
  await revisar('paradoja')

  // Estado guardado y restaurado al recargar.
  const guardado=await page.evaluate(clave=>JSON.parse(sessionStorage.getItem(clave)||'null'),CLAVE_ESTADO)
  assert.equal(guardado?.resueltos?.length,8,'ocho aprobaciones guardadas a '+medida)
  await page.reload()
  await page.waitForSelector('.escenario .torre')
  await chipEs(8)
  assert.equal(await llenos(),7,'las siete reliquias vuelven tras recargar a '+medida)
  await revisar('recarga')

  // Cerrar un diálogo devuelve el foco a un control útil de la torre.
  await abrirZona('Biblioteca')
  await page.waitForSelector('.torre dialog[open]')
  await pulsar('.torre dialog[open]','Cerrar')
  await page.waitForFunction(()=>!document.querySelector('.torre dialog[open]'))
  assert.ok(await page.evaluate(()=>!!document.activeElement?.closest('.torre')&&document.activeElement.tagName==='BUTTON'),'foco en la torre tras cerrar Biblioteca a '+medida)

  // Borrar progreso en el cuaderno vacía la torre y el estado de la materia.
  await page.locator('.pestana-cuaderno').click()
  await page.waitForFunction(()=>document.getElementById('hoja-cuaderno')?.open)
  await page.locator('#erase').click()
  await chipEs(0)
  await page.waitForFunction(()=>document.querySelectorAll('.torre .hueco.lleno').length===0)
  assert.equal(await page.locator('.torre .brillo').evaluate(e=>e.hidden),true,'la luz se apaga al borrar a '+medida)
  const trasBorrar=await page.evaluate(clave=>JSON.parse(sessionStorage.getItem(clave)||'null'),CLAVE_ESTADO)
  assert.deepEqual(trasBorrar?.resueltos??[],[],'estado de la materia borrado a '+medida)

  // Tras borrar, los viajes empiezan de cero y se pueden volver a ganar sin recargar.
  const hojaCerrada=async()=>{
    if(await page.locator('#hoja-cuaderno').evaluate(h=>h.open))await page.locator('.cerrar-hoja').click()
    await page.waitForFunction(()=>!document.getElementById('hoja-cuaderno').open)
  }
  const accion=async id=>{
    await page.locator('.pestana-cuaderno').click()
    await page.waitForFunction(()=>document.getElementById('hoja-cuaderno')?.open)
    await page.locator(id).click()
    await page.waitForTimeout(150)
    await hojaCerrada()
  }
  const TOLEDO='.viaje6:not(.viaje7):not(.norte10)'
  const resolverToledo=async()=>{
    await abrirViaje(0)
    assert.match(await page.locator(TOLEDO+'[open]').innerText(),/Pruebas · 0 \/ 2/,'Toledo empieza de cero a '+medida)
    await seq(TOLEDO,'Fechas|Fin del|III Concilio|Inicio de|Orfebrería|Cadenas|Aro|Colgantes|Las cadenas|Ver el reloj')
  }
  const resolverReinos=async()=>{
    await abrirViaje(3)
    await seq('.norte10','Mapas|Reino de León|Califato|La toma|Granada|Las condiciones|Ver el reloj')
  }
  await hojaCerrada()
  assert.equal(await page.locator('.escenario dialog[open]').count(),0)
  await resolverToledo()
  await chipEs(1)
  assert.ok(await lleno(0),'la reliquia de Toledo se vuelve a ganar a '+medida)

  // Recuperar una copia deja en la torre justo los viajes que cuenta el cuaderno.
  // El contador cambia al instante, pero el núcleo escribe después, dentro de un bloqueo:
  // hay que esperar a la copia guardada antes de leerla o sustituirla.
  const guardados=async ids=>page.waitForFunction(([clave,ids])=>{
    const {results={}}=JSON.parse(localStorage.getItem(clave)||'{}')
    return ids===Object.keys(results).filter(id=>results[id]).sort().join()
  },[CLAVE_PROGRESO,ids])
  await accion('#save')
  await guardados('toledo')
  await page.evaluate(()=>{window.__copia=Object.fromEntries(Object.entries(localStorage))})
  await resolverReinos()
  await chipEs(2)
  await guardados('reinos,toledo')
  await page.evaluate(()=>{for(const [k,v] of Object.entries(window.__copia))localStorage.setItem(k,v)})
  await accion('#resume')
  await chipEs(1)
  assert.deepEqual([await lleno(0),await lleno(3)],[true,false],'recuperar conserva Toledo y retira Reinos a '+medida)
  await resolverReinos()
  await chipEs(2)
  await guardados('reinos,toledo')
  assert.ok(await lleno(3),'Reinos se vuelve a ganar tras recuperar a '+medida)

  // Recuperar en una sesión nueva muestra las reliquias guardadas.
  await page.evaluate(()=>{sessionStorage.clear();for(const [k,v] of Object.entries(window.__copia))localStorage.setItem(k,v)})
  await page.reload()
  await page.waitForSelector('.escenario .torre')
  await chipEs(0)
  await accion('#resume')
  await chipEs(1)
  assert.deepEqual([await lleno(0),await lleno(1)],[true,false],'la copia de otra sesión se ve en la torre a '+medida)
  await accion('#erase')
  await chipEs(0)
  assert.equal(await llenos(),0)

  // La estantería de 5.º muestra el pin de Sociales, su etiqueta y el enlace directo.
  await page.goto(home+'#aula5p')
  await page.waitForSelector('body[data-vista="aula5p-90"]')
  const pin=page.locator('#pins [data-action="sociales5p"]')
  assert.equal(await pin.count(),1,'pin de Sociales en el aula de 5.º a '+medida)
  await pin.focus()
  const cajaPin=await pin.evaluate(e=>{
    const r=e.getBoundingClientRect(),span=e.querySelector('span').getBoundingClientRect()
    return {r:{left:r.left,top:r.top,right:r.right,bottom:r.bottom},
      s:{left:span.left,top:span.top,right:span.right,bottom:span.bottom,width:span.width,height:span.height}}
  })
  assert.ok(cajaPin.s.width>0&&cajaPin.s.height>0,'etiqueta visible del pin de Sociales a '+medida)
  for(const c of [cajaPin.r,cajaPin.s]){
    assert.ok(c.left>=-1&&c.right<=width+1&&c.top>=-1&&c.bottom<=height+1,'pin o etiqueta fuera de pantalla a '+medida+': '+JSON.stringify(c))
  }
  await captura('estante5p')
  await page.goto(home+'#sociales-5primaria')
  await page.waitForSelector('body[data-vista="estante5p-90"]')
  assert.match(await page.locator('#go').innerText(),/Repaso de Ciencias Sociales/)
  await page.locator('#go').click()
  await page.waitForURL('**/'+ENTREGA+'/index.html')

  assert.deepEqual(errores,[],'errores a '+medida)
  assert.deepEqual(externas,[],'peticiones externas a '+medida)
  assert.equal(await page.evaluate(()=>localStorage.length),0,'sin guardar no se escribe en localStorage a '+medida)
  await contexto.close()
  console.log('OK · Sociales 5.º a',medida,'· 8 actividades y estado')
}

async function run(){
  const {copiarProyecto,construir}=await import('../compilacion.mjs')
  const tmp=copiarProyecto()
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    construir(tmp)
    const url=pathToFileURL(path.join(tmp,'dist',ENTREGA,'index.html')).href
    const home=pathToFileURL(path.join(tmp,'dist','index.html')).href
    const {recursos}=require('../../comun/materias.js').entregas.find(m=>m.href===ENTREGA+'/index.html')
    for(const [width,height] of [[1366,768],[390,844],[360,740]])await probar(browser,url,home,recursos,width,height)
  }finally{
    await browser.close()
    fs.rmSync(tmp,{recursive:true,force:true,maxRetries:4})
  }
}
run().catch(e=>{console.error(e);process.exitCode=1})
