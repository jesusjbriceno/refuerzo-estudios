// Prueba de navegador de Matemáticas de 5.º de Primaria contra una copia de prueba
// del centro. Recorre todas las rutas, las misiones y el estado a 1366×768 y
// 390×844.   node tests/camino-de-clase/matematicas-5primaria.cjs
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')

const RAIZ=path.resolve(__dirname,'..','..')
const ENTREGA='5-primaria/matematicas/primer-trimestre'
const CLAVE_ESTADO='caminodeclase:5-primaria:matematicas:primer-trimestre:estado'
const DESTINOS=[
  {id:'cifras',clase:'.reino5',nombre:'Reino de las cifras'},
  {id:'mina',clase:'.mina5',nombre:'Mina de las operaciones'},
  {id:'volcan',clase:'.vol5',nombre:'Volcán de los cristales'},
  {id:'templo',clase:'.isla5',nombre:'Isla de los divisores'},
  {id:'ciudad',clase:'.geo5',nombre:'Ciudad de los arquitectos'},
  {id:'puerto',clase:'.puerto5',nombre:'Puerto de los comerciantes'},
  {id:'barco',clase:'.navio5',nombre:'Barco del explorador'}
]
const MISIONES=['cifras','mina','volcan','templo','ciudad','puerto']
const IMAGENES=['atlas','mapa','reino','mina','volcan','templo','ciudad','puerto','barco','gestos']

async function run(){
  const {copiarProyecto,construir}=await import('../compilacion.mjs')
  const tmp=copiarProyecto()
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    construir(tmp)
    const url=pathToFileURL(path.join(tmp,'dist',ENTREGA,'index.html')).href
    for(const [width,height] of [[1366,768],[390,844]]){
      const medida=width+'×'+height
      const contexto=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'})
      const page=await contexto.newPage()
      page.setDefaultTimeout(8000)
      const errores=[],externas=[]
      page.on('pageerror',e=>errores.push(e.message))
      page.on('console',m=>{if(m.type()==='error')errores.push('consola: '+m.text())})
      page.on('request',p=>{if(!/^(file|data):/.test(p.url()))externas.push(p.url())})
      page.on('dialog',d=>d.accept().catch(()=>{}))
      await page.goto(url)
      await page.waitForSelector('.escenario .arch08 .mat5-mapa')

      const estado=()=>page.evaluate(clave=>JSON.parse(sessionStorage.getItem(clave)||'null'),CLAVE_ESTADO)
      const revisar=async lugar=>{
        const fallos=await page.evaluate(()=>{
          const fallos=[]
          if(document.documentElement.scrollWidth>innerWidth+1)
            fallos.push('documento '+document.documentElement.scrollWidth+'>'+innerWidth)
          const esc=document.querySelector('.escenario')
          if(esc.scrollWidth>esc.clientWidth+1)
            fallos.push('escenario '+esc.scrollWidth+'>'+esc.clientWidth)
          const raiz=document.querySelector('.escenario .arch08')
          if(!raiz)fallos.push('falta .arch08')
          else if(raiz.scrollWidth>raiz.clientWidth+1)
            fallos.push('arch08 '+raiz.scrollWidth+'>'+raiz.clientWidth)
          return fallos
        })
        assert.deepEqual(fallos,[],lugar+' a '+medida+' desborda: '+fallos.join('; '))
      }
      const esperarRuta=async ruta=>{
        const destino=DESTINOS.find(d=>d.id===ruta)
        if(ruta==='mapa')await page.waitForSelector('.escenario .mat5-mapa')
        else if(ruta.startsWith('mision/'))await page.waitForSelector('.escenario .mision08')
        else await page.waitForSelector('.escenario '+destino.clase,{state:'attached'})
        assert.equal((await estado())?.ruta,ruta,'la ruta guardada no coincide con '+ruta+' a '+medida)
      }
      const cerrarTeoria=async()=>{
        const hoja=page.locator('.escenario .teoria')
        if(await hoja.count()&&await hoja.isVisible())await hoja.locator('.practicar').click()
      }
      const chip=()=>page.locator('.pestana-cuaderno').innerText()

      // Las diez ilustraciones WebP se decodifican desde la carpeta de la entrega.
      for(const nombre of IMAGENES){
        const tamaño=await page.evaluate(async n=>{
          const i=new Image();i.src=new URL(n+'.webp',location.href).href;await i.decode()
          return i.naturalWidth+'×'+i.naturalHeight
        },nombre)
        assert.match(tamaño,/^\d+×\d+$/,'ilustración '+nombre+': '+tamaño)
      }

      // El mapa móvil deja libre la ilustración y todos los destinos son alcanzables.
      if(width===390){
        const mapa=await page.evaluate(()=>{
          const nav=document.querySelector('.escenario .mat5-mapa')
          const antes=getComputedStyle(nav,'::before')
          const caja=nav.getBoundingClientRect()
          const botones=[...nav.querySelectorAll('button')].map(b=>{
            b.scrollIntoView({block:'center'})
            const r=b.getBoundingClientRect()
            return {id:b.dataset.isla,top:r.top-document.querySelector('.escenario .mat5-mapa').getBoundingClientRect().top,
              left:r.left,right:r.right,width:r.width,height:r.height}
          })
          return {ancho:nav.clientWidth,altoImagen:parseFloat(antes.height)||nav.clientWidth*9/16,
            fondo:antes.backgroundImage,botones,scroll:nav.scrollWidth<=nav.clientWidth+1}
        })
        assert.match(mapa.fondo,/mapa\.webp/,'el mapa móvil conserva su ilustración')
        assert.ok(mapa.scroll,'el mapa móvil no desborda en horizontal')
        assert.equal(mapa.botones.length,7)
        for(const b of mapa.botones){
          assert.ok(b.top>=mapa.altoImagen-1,b.id+': el botón tapa la ilustración')
          assert.ok(b.left>=0&&b.right<=width+1,b.id+': fuera de pantalla a '+medida)
          assert.ok(b.width>=24&&b.height>=24,b.id+': objetivo menor de 24 px')
        }
      }

      // Los huecos del puente se dibujan y se rellenan uno a uno, sin símbolos sueltos.
      await page.locator('.escenario .mat5-mapa button[data-isla="cifras"]').click()
      await esperarRuta('cifras')
      await cerrarTeoria()
      await page.locator('.reino5 nav button',{hasText:'Puente'}).click()
      const puente=()=>page.locator('.reino5 .puente > span').evaluateAll(l=>l.map(x=>x.classList.contains('hueco')?'hueco':x.textContent))
      assert.deepEqual(await puente(),Array(4).fill('hueco'),'el puente empieza con cuatro huecos a '+medida)
      const piedra=page.locator('.reino5 .opciones button').first(),valor=await piedra.innerText()
      await piedra.click()
      assert.deepEqual(await puente(),[valor,'hueco','hueco','hueco'],'la piedra ocupa el primer hueco a '+medida)
      for(let k=0;k<3;k++)await page.locator('.reino5 .opciones button').first().click()
      assert.equal((await puente()).filter(x=>x==='hueco').length,0,'el puente queda completo a '+medida)
      await revisar('puente completo')
      await page.locator('.reino5 [data-a="des"]').click()
      assert.equal((await puente())[3],'hueco','deshacer devuelve el hueco a '+medida)
      await page.evaluate(()=>sessionStorage.clear())
      await page.reload()
      await page.waitForSelector('.escenario .mat5-mapa')

      // Apuntes: la primera visita abre la hoja, Escape la cierra y devuelve el foco;
      // el botón visible la reabre sin perder el ejercicio en curso.
      await page.locator('.escenario .mat5-mapa button[data-isla="ciudad"]').click()
      await esperarRuta('ciudad')
      const hoja=page.locator('.escenario .teoria')
      await page.waitForSelector('.escenario .teoria',{state:'visible'})
      assert.ok(await hoja.isVisible(),'la hoja abre en la primera visita a '+medida)
      assert.ok(await page.locator('.escenario .practica08').isHidden(),'la práctica sigue oculta bajo la hoja a '+medida)
      for(const sel of ['.regla','.dibujo','.ojo','.ahora','.resultado'])
        assert.ok(await hoja.locator(sel).count(),'falta '+sel+' en los apuntes a '+medida)
      assert.match(await hoja.innerText(),/Ejemplo resuelto/i,'falta el ejemplo resuelto a '+medida)
      const accesible=await page.evaluate(()=>{
        const t=document.querySelector('.escenario .teoria')
        const b=t.querySelector('.practicar'),r=b.getBoundingClientRect()
        return {label:t.getAttribute('aria-label'),w:r.width,h:r.height,html:t.innerHTML}
      })
      assert.equal(accesible.label,'Cuaderno de apuntes','la hoja necesita nombre accesible a '+medida)
      assert.ok(accesible.w>=24&&accesible.h>=24,'botón de la hoja menor de 24 px a '+medida)
      assert.ok(!/onclick=/i.test(accesible.html),'manejador en línea en la hoja a '+medida)
      await revisar('hoja de apuntes de ciudad')
      const botonesTeoria=await page.evaluate(()=>[...document.querySelectorAll('.escenario .teoria button')].map(b=>{const r=b.getBoundingClientRect();return {w:r.width,h:r.height}}))
      for(const b of botonesTeoria)assert.ok(b.w>=24&&b.h>=24,'botón de apuntes menor de 24 px a '+medida)
      await page.keyboard.press('Escape')
      await page.waitForSelector('.escenario .geo5',{state:'visible'})
      assert.ok(await hoja.isHidden(),'Escape no cierra la hoja a '+medida)
      assert.equal(await page.evaluate(()=>document.activeElement?.dataset?.teoria||''),'ciudad','el foco no vuelve al botón visible a '+medida)
      const rango=page.locator('.escenario .geo5 input[type=range]').first()
      await rango.fill('9')
      const ejercicio=await rango.inputValue()
      await page.locator('.escenario .ruta08 button[data-teoria="ciudad"]').click()
      assert.ok(await hoja.isVisible(),'el botón visible no reabre los apuntes a '+medida)
      assert.ok(await page.locator('.escenario .practica08').isHidden(),'la práctica no se oculta al repasar a '+medida)
      await page.keyboard.press('Escape')
      assert.equal(await rango.inputValue(),ejercicio,'el repaso pierde el ejercicio en curso a '+medida)
      assert.equal(await page.evaluate(()=>document.activeElement?.dataset?.teoria||''),'ciudad','el foco no vuelve tras cerrar a '+medida)
      const nota=page.locator('.escenario .geo5 .nota')
      assert.ok(await nota.isVisible(),'falta el post-it del taller a '+medida)
      assert.match(await nota.innerText(),/Recuerda/,'post-it sin texto a '+medida)
      await revisar('apuntes de ciudad')
      await page.locator('.escenario .ruta08 button[data-ruta="mapa"]').click()
      await esperarRuta('mapa')
      await page.waitForSelector('.escenario .mat5-mapa')

      // Cada destino se abre desde el mapa y anuncia su ruta; las islas abren su misión.
      for(const destino of DESTINOS){
        await page.locator('.escenario .mat5-mapa button[data-isla="'+destino.id+'"]').click()
        await esperarRuta(destino.id)
        if(await page.locator('.escenario .teoria').isVisible())await revisar('teoría de '+destino.id)
        await cerrarTeoria()
        await page.waitForSelector('.escenario '+destino.clase)
        const titulo=await page.locator('.escenario .ruta08 strong').textContent()
        assert.equal(titulo,destino.nombre,'rótulo de '+destino.id+' a '+medida)
        await revisar(destino.id)
        if(destino.id!=='barco'){
          await page.locator('.escenario .ruta08 button[data-ruta="mision/'+destino.id+'"]').click()
          await esperarRuta('mision/'+destino.id)
          await page.waitForSelector('.escenario .mision08 h2')
          await revisar('mision/'+destino.id)
          await page.locator('.escenario .ruta08 button[data-ruta="'+destino.id+'"]').click()
          await esperarRuta(destino.id)
          await page.waitForSelector('.escenario '+destino.clase)
        }
        await page.locator('.escenario .ruta08 button[data-ruta="mapa"]').click()
        await esperarRuta('mapa')
        await page.waitForSelector('.escenario .mat5-mapa')
      }

      // Barco y regreso a la isla de origen conservan la ruta interna.
      await page.locator('.escenario .mat5-mapa button[data-isla="templo"]').click()
      await esperarRuta('templo')
      await page.locator('.escenario .ruta08 button[data-ruta="barco"]').click()
      await esperarRuta('barco')
      await page.locator('.escenario .ruta08 button[data-ruta="templo"]').click()
      await esperarRuta('templo')
      await page.locator('.escenario .ruta08 button[data-ruta="mapa"]').click()
      await esperarRuta('mapa')
      await page.waitForSelector('.escenario .mat5-mapa')

      // La ruta directa y las misiones completadas sobreviven a la recarga.
      await page.locator('.escenario .mat5-mapa button[data-isla="puerto"]').click()
      await esperarRuta('puerto')
      await page.reload()
      await page.waitForSelector('.escenario .teoria',{state:'visible'})
      await cerrarTeoria()
      await page.waitForSelector('.escenario .puerto5')
      await esperarRuta('puerto')

      await page.locator('.escenario .ruta08 button[data-ruta="mapa"]').click()
      await esperarRuta('mapa')
      await page.locator('.escenario .mat5-mapa button[data-isla="templo"]').click()
      await esperarRuta('templo')
      await cerrarTeoria()
      await page.locator('.escenario .ruta08 button[data-ruta="mision/templo"]').click()
      await esperarRuta('mision/templo')
      const pasos=await page.evaluate(()=>Mat5Misiones.variantes.templo[0].pasos.map(p=>p[1]))
      for(const valor of pasos){
        await page.locator('.escenario .mision08 input').fill(String(valor))
        await page.locator('.escenario .mision08 form').evaluate(f=>f.requestSubmit())
        await page.locator('.escenario .mision08 [data-seguir]').click()
      }
      assert.equal((await estado())?.ruta,'mision/templo')
      assert.ok(((await estado())?.completadas??[]).includes('templo'),'la misión completada se guarda a '+medida)
      assert.match(await chip(),/^Cuaderno 1\/7/,'la misión sin ayuda aprueba el templo a '+medida)
      await page.reload()
      await page.waitForSelector('.escenario .mision08')
      assert.deepEqual(await estado(),{ruta:'mision/templo',completadas:['templo'],misiones:{templo:{v:1,a:false}}},'estado tras recargar a '+medida)
      await page.locator('.escenario .ruta08 button[data-ruta="mapa"]').click()
      await esperarRuta('mapa')
      assert.match(await page.locator('.escenario .mat5-mapa button[data-isla="templo"]').textContent(),/✓/,'misión recuperada en el mapa a '+medida)
      await revisar('mapa final')

      // Con ayuda queda completada, no aprobada; la pista usada se recuerda tras salir y recargar.
      await page.locator('.escenario .mat5-mapa button[data-isla="mina"]').click()
      await esperarRuta('mina')
      await page.locator('.escenario .ruta08 button[data-ruta="mision/mina"]').click()
      await esperarRuta('mision/mina')
      await page.locator('.escenario .mision08 [data-pista]').click()
      assert.match(await page.locator('.escenario .mision08 output').innerText(),/Descompón 24/,'la Pista muestra la pista a '+medida)
      await page.locator('.escenario .ruta08 button[data-ruta="mapa"]').click()
      await esperarRuta('mapa')
      await page.reload()
      await page.waitForSelector('.escenario .mat5-mapa')
      await page.locator('.escenario .mat5-mapa button[data-isla="mina"]').click()
      await esperarRuta('mina')
      await page.locator('.escenario .ruta08 button[data-ruta="mision/mina"]').click()
      await esperarRuta('mision/mina')
      const varianteMina0=await page.evaluate(()=>Mat5Misiones.variantes.mina[0].pasos)
      const preguntaMina0=varianteMina0[0][0]
      const pasosMina=varianteMina0.map(p=>p[1])
      for(const valor of pasosMina){
        await page.locator('.escenario .mision08 input').fill(String(valor))
        await page.locator('.escenario .mision08 form').evaluate(f=>f.requestSubmit())
        await page.locator('.escenario .mision08 [data-seguir]').click()
      }
      assert.match(await page.locator('.escenario .mision08').innerText(),/completada/i,'el final dice que queda completada a '+medida)
      assert.match(await page.locator('.escenario .mision08').innerText(),/sin pista/i,'el final invita a repetir sin pista a '+medida)
      assert.match(await chip(),/^Cuaderno 0\/7/,'la misión con ayuda no aprueba y leer el estado antiguo tampoco aprueba a '+medida)
      assert.ok(((await estado())?.completadas??[]).includes('mina'),'la misión con ayuda queda completada a '+medida)

      // Repetir usa números distintos y entonces sí aprueba sin ayuda.
      await page.locator('.escenario .mision08 [data-repetir]').click()
      const varianteMina=await page.evaluate(()=>Mat5Misiones.variantes.mina[1].pasos)
      assert.ok(!(await page.locator('.escenario .mision08').innerText()).includes(preguntaMina0),'la repetición debe cambiar los números a '+medida)
      for(const [,valor] of varianteMina){
        await page.locator('.escenario .mision08 input').fill(String(valor))
        await page.locator('.escenario .mision08 form').evaluate(f=>f.requestSubmit())
        await page.locator('.escenario .mision08 [data-seguir]').click()
      }
      assert.match(await chip(),/^Cuaderno 1\/7/,'repetir sin ayuda aprueba la mina a '+medida)
      assert.deepEqual((await estado()).misiones.mina,{v:2,a:false},'la variante avanza tras completar a '+medida)
      await page.locator('.escenario .ruta08 button[data-ruta="mapa"]').click()
      await esperarRuta('mapa')

      // El barco se aprueba con el simulacro a partir del 80 % (10 de 12) y sin ayuda.
      await page.evaluate(()=>{Math.random=()=>0})
      await page.locator('.escenario .mat5-mapa button[data-isla="barco"]').click()
      await esperarRuta('barco')
      await cerrarTeoria()
      await page.waitForSelector('.escenario .navio5')
      const respuestas=await page.evaluate(()=>Mat5Travesia.examen(()=>0).map(x=>x.v))
      const simulacro=async aciertos=>{
        await page.locator('.escenario .navio5 nav button[data-id="3"]').click()
        await page.locator('.escenario .navio5 [data-id="simulacro"]').click()
        for(let i=0;i<12;i++){
          await page.locator('.escenario .navio5 .panel input').fill(String(i<aciertos?respuestas[i]:'999999'))
          await page.locator('.escenario .navio5 .panel form').evaluate(f=>f.requestSubmit())
        }
      }
      await simulacro(9)
      assert.match(await page.locator('.escenario .navio5').innerText(),/9 de 12 aciertos/,'el simulacro muestra los aciertos a '+medida)
      assert.match(await page.locator('.escenario .navio5').innerText(),/80 %/,'el simulacro explica el 80 % a '+medida)
      assert.match(await page.locator('.escenario .navio5').innerText(),/Aún no apruebas el barco/,'9 de 12 no aprueba a '+medida)
      assert.match(await chip(),/^Cuaderno 1\/7/,'el simulacro insuficiente no aprueba a '+medida)
      await page.locator('.escenario .navio5 [data-id="menu"]').click()
      await simulacro(10)
      assert.match(await page.locator('.escenario .navio5').innerText(),/10 de 12 aciertos/,'el simulacro muestra diez aciertos a '+medida)
      assert.match(await page.locator('.escenario .navio5').innerText(),/¡Barco aprobado!/,'10 de 12 aprueba el barco a '+medida)
      assert.match(await chip(),/^Cuaderno 2\/7/,'el simulacro con 80 % aprueba el barco a '+medida)
      await revisar('barco final')

      assert.deepEqual(errores,[],'sin errores de página a '+medida)
      assert.deepEqual(externas,[],'sin peticiones externas a '+medida)
      assert.equal(await page.evaluate(()=>localStorage.length),0,'sin guardar no se escribe en localStorage')
      console.log(medida+': OK · 7 destinos, 6 misiones, mapa móvil y estado tras recargar')
      await contexto.close()
    }
  }finally{
    await browser.close()
    fs.rmSync(tmp,{recursive:true,force:true,maxRetries:4})
  }
}

run().catch(e=>{console.error(e);process.exitCode=1})
