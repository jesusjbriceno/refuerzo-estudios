// Prueba de navegador de Matemáticas de 2.º ESO contra la página compilada.
// Recorre las nueve máquinas con el contexto real del núcleo (chip «Cuaderno N/M»
// bajo la regla de dominio) y comprueba el marco a 1280×800, 844×390 y 390×844.
// Requiere dist: npm run build.   node tests/camino-de-clase/matematicas-2eso.cjs
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {join}=require('node:path')

const WEBS=['cabina','fabrica','mesa','signos','clasificacion','produccion']

// Conducir por el DOM montado las nueve máquinas, como en la prueba del paquete,
// pero con el núcleo real: la regla de dominio se comprueba en el chip del cuaderno.
function comprobar(){
  const $=s=>document.querySelector(s)
  const exigir=(ok,detalle)=>{if(!ok)throw Error(detalle)}
  const escenario=document.querySelector('.escenario')
  const raiz=document.querySelector('.fabrica-numeros')
  const maquina=document.querySelector('cdc-sala-enteros')
  const chip=()=>document.querySelector('.pestana-cuaderno').textContent.trim()
  const click=s=>{const e=maquina.querySelector(s);exigir(e,'falta '+s);e.click()}
  const elegir=(caja,texto)=>{
    const b=[...maquina.querySelectorAll(caja+' button')].find(b=>b.textContent===texto)
    exigir(b,'falta la opción «'+texto+'» en '+caja)
    b.click()
  }
  const panel=()=>maquina.querySelector('cdc-ascensor:not([hidden]), article:not([hidden])')
  const pulsar=s=>{const e=panel().querySelector(s);exigir(e,'falta '+s+' en la máquina visible');e.click()}
  function entrar(n){
    click('nav button:nth-child('+Math.ceil(n/3)+')')
    click('.puestos button:nth-child('+((n-1)%3+1)+')')
    // La primera visita abre los apuntes; al practicar queda el post-it con la regla.
    const apuntes=document.querySelector('.teoria')
    exigir(apuntes.getClientRects().length>0&&!panel(),'máquina '+n+': no abre su teoría')
    ancho('teoría '+n)
    exigir(apuntes.scrollWidth<=apuntes.clientWidth+1,'teoría '+n+' desborda')
    apuntes.querySelector('.practicar').click()
    exigir(!apuntes.getClientRects().length,'máquina '+n+': la teoría no se cierra')
    const nota=document.querySelector('.nota').getBoundingClientRect()
    exigir(nota.width>0,'máquina '+n+': sin post-it')
    const caja=panel()?.getBoundingClientRect()
    if(caja)exigir(nota.right<=caja.left||nota.left>=caja.right||nota.bottom<=caja.top,'máquina '+n+': el post-it tapa el panel')
  }
  const salir=()=>click('.plano')
  const total=Number(chip().split('/')[1])
  let superadas=0
  function ancho(id){
    exigir(escenario.scrollWidth<=escenario.clientWidth+1,id+' desborda el marco a '+innerWidth+'px')
    exigir(document.documentElement.scrollWidth<=innerWidth+1,'la página desborda a '+innerWidth+'px')
    const caja=raiz.getBoundingClientRect()
    // El escenario mide con su borde y su acolchado de 9px; la caja entra dentro.
    exigir(caja.width>=escenario.clientWidth-20&&caja.height>=escenario.clientHeight-20,
      'la experiencia no ocupa el marco ('+id+'): '+Math.round(caja.width)+'×'+Math.round(caja.height)+
      ' en un interior de '+escenario.clientWidth+'×'+escenario.clientHeight)
    exigir(getComputedStyle(raiz).overflowY==='auto',id+': el marco no se desplaza en vertical')
  }
  function objetivos(id){
    for(const control of maquina.querySelectorAll('button, input, select')){
      const caja=control.getBoundingClientRect()
      if(!caja.width&&!caja.height)continue
      exigir(caja.width>=24&&caja.height>=24,
        id+': objetivo menor de 24px ('+Math.round(caja.width)+'×'+Math.round(caja.height)+'): '+
        (control.textContent||control.tagName).trim().slice(0,30))
    }
  }
  function alcance(id){
    const marco=escenario.getBoundingClientRect()
    for(const control of maquina.querySelectorAll('button:not([disabled]), input, select')){
      const caja=control.getBoundingClientRect()
      if(!caja.width&&!caja.height)continue
      control.scrollIntoView({block:'center'})
      const tras=control.getBoundingClientRect()
      exigir(tras.top>=marco.top-2&&tras.bottom<=marco.bottom+2&&
             tras.left>=marco.left-2&&tras.right<=marco.right+2,
        id+': control fuera del marco tras el desplazamiento: '+
        (control.textContent||control.tagName).trim().slice(0,30))
    }
  }
  function completada(nombre){
    superadas++
    const actual=chip()
    exigir(actual==='Cuaderno '+superadas+'/'+total,nombre+' no suma en el chip: '+actual)
    ancho(nombre);objetivos(nombre);alcance(nombre)
  }

  exigir(document.querySelectorAll('h1').length===1,'la página debe tener un único h1')
  exigir(document.querySelector('.fabrica-marcador'),'falta el marcador')
  // Las tres salas: la nave aprovecha el marco, el rótulo conserva su placa y nada tapa los puestos.
  for(const sala of document.querySelectorAll('cdc-sala-enteros nav button')){
    sala.click()
    const nave=document.querySelector('.nave'),caja=nave.getBoundingClientRect()
    const minimo=Math.min(560,escenario.clientWidth-40)
    exigir(caja.width>=minimo,sala.textContent+': la nave se encoge a '+Math.round(caja.width)+'px')
    const rotulo=getComputedStyle(nave.querySelector('h2'))
    exigir(rotulo.position==='absolute'&&rotulo.color==='rgb(255, 255, 255)',sala.textContent+': rótulo sin su placa')
    for(const puesto of nave.querySelectorAll('.puestos button')){
      puesto.scrollIntoView({block:'center'})
      const r=puesto.getBoundingClientRect()
      const medio=r.top+r.height/2,centro=r.left+r.width/2
      for(const [x,y] of [[centro,r.top+4],[centro,medio],[centro,r.bottom-4],[r.left+6,medio],[r.right-6,medio]]){
        const encima=document.elementFromPoint(x,y)
        exigir(encima===puesto,puesto.textContent+': tapado por '+(encima?.tagName||'nada'))
      }
    }
  }
  document.querySelector('cdc-sala-enteros nav button').click()
  exigir(chip()==='Cuaderno 0/'+total,'chip inicial: '+chip())

  // 01 · Ascensor: un viaje por nivel, tres retos (nivel:índice) distintos.
  entrar(1);ancho('ascensor')
  for(let n=0;n<3;n++){
    const nivel=panel().querySelector('select')
    nivel.selectedIndex=n
    nivel.dispatchEvent(new Event('change'))
    const texto=panel().querySelector('h3').textContent
    const m=texto.match(/^(-?\d+) ([-+]) (\(?-?\d+\)?) = \?$/)
    exigir(m,'operación del ascensor: '+texto)
    const fin=Number(m[1])+(m[2]==='+'?Number(m[3].replaceAll('(','').replaceAll(')','')):-Number(m[3].replaceAll('(','').replaceAll(')','')))
    elegir('.pisos',String(fin))
  }
  completada('ascensor');salir()

  // 02 · Fichas: el único reto de la máquina.
  entrar(2);ancho('fichas')
  // Practicar y reto se distinguen, y el reto guía paso a paso sin botones que no sirven.
  const paso=()=>panel().querySelector('.pasos [aria-current=step]')?.textContent??''
  const visible=s=>panel().querySelector(s).getClientRects().length>0
  exigir(!visible('.pasos')&&visible('.cancelar')&&visible('button.menos'),'fichas: modo de práctica')
  pulsar('.reto')
  exigir(panel().querySelector('.reto').getAttribute('aria-pressed')==='true','fichas: reto sin marcar')
  exigir(!visible('.cancelar')&&!visible('button.menos')&&!visible('button.mas'),'fichas: sobran botones en el reto')
  exigir(/^Añade 3 parejas.*0 de 3/.test(paso()),'fichas, paso 1: '+paso())
  for(let n=0;n<3;n++)pulsar('.par')
  exigir(/^Quita tres.*0 de 3/.test(paso()),'fichas, paso 2: '+paso())
  for(let n=0;n<3;n++)pulsar('.bandeja .menos')
  exigir(paso()===''&&/= 5\./.test(panel().querySelector('.pasos').textContent),'fichas: pasos sin completar')
  completada('fichas');salir()

  // 03 · Máquina de signos: la fase magnitud completa tres cálculos.
  entrar(3);ancho('signos')
  const signos=()=>maquina.querySelector('article.signos')
  for(let n=0;n<3;n++){
    const texto=signos().querySelector('h3').textContent
    const m=texto.match(/^(-?\d+) ([×÷]) (\(?-?\d+\)?) = \?$/)
    exigir(m,'cuenta de la máquina de signos: '+texto)
    const a=Number(m[1]),b=Number(m[3].replaceAll('(','').replaceAll(')','')),valor=m[2]==='×'?a*b:a/b
    signos().querySelector('[data-signo="'+Math.sign(valor)+'"]').click()
    const entrada=signos().querySelector('input')
    entrada.value=Math.abs(valor)
    signos().querySelector('form').requestSubmit()
    if(n<2)pulsar('.siguiente')
  }
  completada('signos');salir()

  // 04 · Desactiva la bomba: las tres secuencias completas.
  entrar(4);ancho('orden')
  for(const pasos of [['6 ÷ 3','2 × 2','8'],['9 − 4','3'],['2 − 5','3 × (−3)','−8']]){
    for(const paso of pasos)elegir('.opciones',paso)
    pulsar('.nuevo')
  }
  completada('orden');salir()

  // 05 · Detector: tres números completos.
  entrar(5);ancho('detector')
  for(const x of [135,123,90]){
    for(const d of [2,3,5,9,10])if(x%d===0)elegir('.opciones',String(d))
    pulsar('.ver')
    pulsar('.nuevo')
  }
  completada('detector');salir()

  // 06 · Criba: el único reto de la máquina.
  entrar(6);ancho('criba')
  for(const n of ['2','3','5','7'])elegir('.tabla',n)
  exigir(panel().querySelectorAll('.primo').length===25,'la criba deja 25 primos')
  completada('criba');salir()

  // 07 · Árbol de factores: tres descomposiciones completas.
  entrar(7);ancho('arbol')
  for(let n=0;n<3;n++){
    for(;;){
      const aviso=panel().querySelector('.feedback').textContent
      const r=aviso.match(/Descompón el (\d+)\./)
      if(!r)break
      const x=Number(r[1])
      const opcion=[...panel().querySelectorAll('.opciones button')]
        .find(b=>{const [d,t]=b.textContent.split(' × ').map(Number);return d*t===x})
      exigir(opcion,'rama válida para '+x)
      opcion.click()
    }
    if(n<2)pulsar('.nuevo')
  }
  completada('arbol');salir()

  // 08 · Paquetes y 09 · Engranajes: tres retos exactos por máquina.
  const mcd=(a,b)=>b?mcd(b,a%b):a
  const mcm=(a,b)=>a*b/mcd(a,b)
  entrar(8);ancho('paquetes')
  for(const caso of [[18,24],[12,18],[15,25,35]]){
    const entrada=panel().querySelector('input')
    entrada.value=caso.reduce((a,b)=>mcd(a,b))
    entrada.dispatchEvent(new Event('input'))
    pulsar('.ver')
    pulsar('.nuevo')
  }
  completada('paquetes');salir()
  entrar(9);ancho('ciclos')
  for(const caso of [[6,8],[4,12],[12,18]]){
    const entrada=panel().querySelector('input')
    entrada.value=caso.reduce((a,b)=>mcm(a,b))
    entrada.dispatchEvent(new Event('input'))
    pulsar('.ver')
    pulsar('.nuevo')
  }
  completada('ciclos');salir()
  exigir(chip()==='Cuaderno 9/'+total,'chip final: '+chip())
  exigir(!Object.keys(localStorage).length,'sin consentimiento no se escribe en localStorage')
  return {chip:chip(),sala:maquina.querySelector('.nave').dataset.sala,total}
}

async function run(){
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  const url=pathToFileURL(join(__dirname,'..','..','dist','2-eso','matematicas','primer-trimestre','index.html')).href
  try{
    for(const tam of [[1280,800],[844,390],[390,844]]){
      const contexto=await browser.newContext({viewport:{width:tam[0],height:tam[1]},reducedMotion:'reduce'})
      const page=await contexto.newPage()
      page.setDefaultTimeout(8000)
      const errores=[],externas=[]
      page.on('pageerror',e=>errores.push(e.message))
      page.on('request',peticion=>{if(!peticion.url().startsWith('file:'))externas.push(peticion.url())})
      page.on('dialog',dialogo=>{dialogo.accept().catch(()=>{})})
      await page.goto(url)
      await page.waitForSelector('.escenario .fabrica-numeros')
      // Cada tamaño empieza sin progreso ni sala guardada.
      await page.evaluate(()=>{localStorage.clear();sessionStorage.clear()})
      await page.reload()
      await page.waitForSelector('.escenario .fabrica-numeros')
      // Las seis ilustraciones WebP se cargan desde la carpeta de la entrega.
      for(const nombre of WEBS){
        const webp=await page.evaluate(async n=>{
          const i=new Image();i.src=new URL(n+'.webp',location.href).href;await i.decode()
          return i.naturalWidth+'×'+i.naturalHeight
        },nombre)
        assert.match(webp,/^\d+×\d+$/,'ilustración '+nombre+': '+webp)
      }
      const resultado=await page.evaluate(comprobar)
      const {total}=resultado
      assert.equal(resultado.chip,'Cuaderno 9/'+total,'chip al terminar '+tam)
      assert.deepEqual(errores,[],'sin errores de página a '+tam)
      assert.deepEqual(externas,[],'sin peticiones externas a '+tam)
      // Guardar activa el guardado; sin él nada se escribió en localStorage.
      // La hoja del cuaderno ofrece Guardar, Recuperar y Borrar en una sola apertura.
      const abrirHoja=async()=>{
        await page.evaluate(()=>{
          if(!document.getElementById('hoja-cuaderno').open)document.querySelector('.pestana-cuaderno').click()
        })
        await page.waitForFunction(()=>document.getElementById('hoja-cuaderno')?.open)
      }
      // Los botones de la hoja abren confirm(); se pulsan desde evaluate para que
      // el diálogo lo recoja el oyente y el clic no se quede esperando.
      const pulsarHoja=id=>page.evaluate(boton=>document.getElementById(boton).click(),id)
      await abrirHoja()
      await pulsarHoja('save')
      await page.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
      assert.deepEqual(await page.evaluate(()=>Object.keys(localStorage)),
        ['caminodeclase:2-eso:matematicas:primer-trimestre:v2'],'clave guardada a '+tam)
      // Recuperar restaura la copia guardada (el cuaderno pregunta y se acepta).
      await pulsarHoja('resume')
      await page.waitForFunction(()=>document.querySelector('.pestana-cuaderno').textContent.trim().startsWith('Cuaderno 9/'))
      // Tras recargar el guardado sigue en el navegador; se recupera con Recuperar.
      // Se cierra la hoja antes de recargar: el diálogo abierto frena la navegación.
      await page.keyboard.press('Escape')
      await page.waitForFunction(()=>!document.getElementById('hoja-cuaderno')?.open)
      await page.reload()
      await page.waitForSelector('.escenario .fabrica-numeros')
      assert.equal(await page.evaluate(()=>document.querySelector('.pestana-cuaderno').textContent.trim()),
        'Cuaderno 0/'+total,'sin autorecuperar el chip vuelve a cero a '+tam)
      assert.equal(await page.evaluate(()=>document.querySelector('.nave').dataset.sala),
        resultado.sala,'sala recuperada a '+tam)
      await abrirHoja()
      await pulsarHoja('resume')
      await page.waitForFunction(()=>document.querySelector('.pestana-cuaderno').textContent.trim().startsWith('Cuaderno 9/'))
      // Borrar vuelve a cero y vacía el guardado de la materia.
      await pulsarHoja('erase')
      await page.waitForFunction(()=>document.querySelector('.pestana-cuaderno').textContent.trim().startsWith('Cuaderno 0/'))
      assert.deepEqual(await page.evaluate(()=>Object.keys(localStorage)),[],'borrar vacía el guardado a '+tam)
      console.log(tam.join('×')+': OK · '+resultado.chip+', sala '+resultado.sala+
        ' recuperada, sin desbordes ni peticiones externas')
      await contexto.close()
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
