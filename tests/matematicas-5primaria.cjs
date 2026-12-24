// Prueba de navegador de Matemáticas de 5.º de Primaria contra una copia de prueba
// del centro con la materia registrada en un puesto temporal, porque el catálogo
// real todavía no la incluye. Recorre todas las rutas, las misiones y el estado a
// 1366×768 y 390×844.   node tests/matematicas-5primaria.cjs
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')

const RAIZ=path.resolve(__dirname,'..')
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

function registrarMateria(tmp){
  const carpeta=path.join(tmp,ENTREGA)
  const recursos=fs.readdirSync(carpeta)
    .filter(n=>!['materia.json','cuerpo.html','cabecera.html'].includes(n)).sort()
  const rutaCatalogo=path.join(tmp,'centros','camino-de-clase','catalogo.json')
  const catalogo=JSON.parse(fs.readFileSync(rutaCatalogo,'utf8'))
  if(!catalogo.cursos.some(c=>c.id==='5-primaria'))
    catalogo.cursos.push({id:'5-primaria',nombre:'5.º de Primaria'})
  catalogo.materias.push({
    curso:'5-primaria',id:'matematicas',nombre:'Matemáticas',marca:'Mat.',
    descripcion:'Explora el archipiélago de los números con talleres por islas y misiones finales.',
    hash:'matematicas-5primaria',
    entregas:[{trimestre:'primer-trimestre',recursos}]
  })
  fs.writeFileSync(rutaCatalogo,JSON.stringify(catalogo,null,2)+'\n')
  const rutaInteracciones=path.join(tmp,'centros','camino-de-clase','interacciones.json')
  const interacciones=JSON.parse(fs.readFileSync(rutaInteracciones,'utf8'))
  interacciones.puestos.push({
    materia:'5-primaria/matematicas',nodo:'3',rumbo:0,pin:[10,90],accion:'mates5p',orden:90
  })
  fs.writeFileSync(rutaInteracciones,JSON.stringify(interacciones,null,2)+'\n')
}

async function run(){
  const {copiarProyecto,construir}=await import('./compilacion.mjs')
  const tmp=copiarProyecto()
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    registrarMateria(tmp)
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
        else await page.waitForSelector('.escenario '+destino.clase)
        assert.equal((await estado())?.ruta,ruta,'la ruta guardada no coincide con '+ruta+' a '+medida)
      }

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

      // Cada destino se abre desde el mapa y anuncia su ruta; las islas abren su misión.
      for(const destino of DESTINOS){
        await page.locator('.escenario .mat5-mapa button[data-isla="'+destino.id+'"]').click()
        await esperarRuta(destino.id)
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
      await page.waitForSelector('.escenario .puerto5')
      await esperarRuta('puerto')

      await page.locator('.escenario .ruta08 button[data-ruta="mapa"]').click()
      await esperarRuta('mapa')
      await page.locator('.escenario .mat5-mapa button[data-isla="templo"]').click()
      await esperarRuta('templo')
      await page.locator('.escenario .ruta08 button[data-ruta="mision/templo"]').click()
      await esperarRuta('mision/templo')
      const pasos=await page.evaluate(()=>Mat5Misiones.misiones.templo[2].map(p=>p[1]))
      for(const valor of pasos){
        await page.locator('.escenario .mision08 input').fill(String(valor))
        await page.locator('.escenario .mision08 form').evaluate(f=>f.requestSubmit())
        await page.locator('.escenario .mision08 [data-seguir]').click()
      }
      assert.equal((await estado())?.ruta,'mision/templo')
      assert.ok(((await estado())?.completadas??[]).includes('templo'),'la misión completada se guarda a '+medida)
      await page.reload()
      await page.waitForSelector('.escenario .mision08')
      assert.deepEqual(await estado(),{ruta:'mision/templo',completadas:['templo']},'estado tras recargar a '+medida)
      await page.locator('.escenario .ruta08 button[data-ruta="mapa"]').click()
      await esperarRuta('mapa')
      assert.match(await page.locator('.escenario .mat5-mapa button[data-isla="templo"]').textContent(),/✓/,'misión recuperada en el mapa a '+medida)
      await revisar('mapa final')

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
