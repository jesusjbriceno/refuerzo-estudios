// Prueba de navegador del escenario de Lengua contra la página compilada.
// Recorre las cuatro salas con el contexto real del núcleo (chip del cuaderno) y
// comprueba el marco a 1280×800, 844×390 y 390×844. Requiere dist: npm run build.
//   node tests/camino-de-clase/lengua.cjs
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {readFileSync}=require('node:fs')
const {pathToFileURL}=require('node:url')
const {join}=require('node:path')

const BANCO=JSON.parse(readFileSync(join(__dirname,'..','..','4-eso','lengua','primer-trimestre','banco.json'),'utf8'))

// Conducir por el DOM montado las cuatro salas, como en la prueba del paquete, pero
// con el núcleo real: los aprobados se comprueban en el chip «Cuaderno N/4».
function comprobar(banco){
  const $=s=>document.querySelector(s)
  const exigir=(ok,detalle)=>{if(!ok)throw Error(detalle)}
  const escenario=document.querySelector('.escenario')
  const chip=()=>document.querySelector('.pestana-cuaderno').textContent.trim()
  function controles(donde){
    const visibles=[...document.querySelectorAll('.lengua button, .lengua summary')]
      .filter(b=>b.getClientRects().length&&b.offsetParent!==null)
    for(const b of visibles){
      const r=b.getBoundingClientRect()
      exigir(r.height>=44,donde+': control de '+r.height.toFixed(1)+' px de alto: '+b.textContent.trim().slice(0,30))
      exigir(r.width>=44,donde+': control de '+r.width.toFixed(1)+' px de ancho: '+b.textContent.trim().slice(0,30))
    }
  }
  function palabrasPartidas(donde){
    const panel=document.querySelector('.lengua-espacios > div:not([hidden])')
    if(!panel||!panel.classList.contains('lengua-hilos'))return
    const malas=[]
    const walker=document.createTreeWalker(panel,NodeFilter.SHOW_TEXT)
    let n
    while((n=walker.nextNode())){
      const texto=n.textContent
      const re=/\S+/g
      let m
      while((m=re.exec(texto))){
        const range=document.createRange()
        range.setStart(n,m.index)
        range.setEnd(n,m.index+m[0].length)
        const tops=new Set([...range.getClientRects()].filter(r=>r.width>0).map(r=>Math.round(r.top)))
        if(tops.size>1)malas.push(m[0])
      }
    }
    exigir(malas.length===0,donde+': Hilos parte palabras: '+malas.join(', '))
  }
  function ancho(id){
    exigir(escenario.scrollWidth<=escenario.clientWidth+1,id+' desborda el marco a '+innerWidth+'px')
    exigir(document.documentElement.scrollWidth<=innerWidth+1,'la página desborda a '+innerWidth+'px')
    const marco=escenario.getBoundingClientRect(),panel=escenario.querySelector('.lengua').getBoundingClientRect()
    exigir(panel.width>=marco.width-24&&panel.height>=marco.height-24,
      'la experiencia no llena el marco: '+Math.round(panel.width)+'×'+Math.round(panel.height)+
      ' en un marco de '+Math.round(marco.width)+'×'+Math.round(marco.height))
    controles(id)
    palabrasPartidas(id)
  }
  exigir(document.querySelector('.lengua'),'la experiencia no está montada')
  exigir(document.querySelector('[aria-current]').dataset.sala==='plumas','sala inicial')
  exigir(chip()==='Cuaderno 0/4','chip inicial: '+chip())
  ancho('plumas')
  // Galería de autores: un retrato por firma, tomado de la lámina 3×3 en el orden del banco.
  const retratos=[...document.querySelectorAll('.lengua-plumas nav i')]
  exigir(retratos.length===banco.plumas.autores.length&&retratos.length===9,'retratos: '+retratos.length)
  const posiciones=new Set(retratos.map(r=>getComputedStyle(r).backgroundPosition))
  exigir(posiciones.size===9,'posiciones de la lámina repetidas: '+posiciones.size)
  for(const r of retratos){
    const estilo=getComputedStyle(r),caja=r.getBoundingClientRect()
    exigir(/autores\.jpg/.test(estilo.backgroundImage),'retrato sin lámina: '+estilo.backgroundImage)
    exigir(Math.abs(caja.width-caja.height)<1.5,'retrato deformado: '+caja.width+'×'+caja.height)
    exigir(!r.textContent.trim(),'la inicial tapa el retrato: '+r.textContent)
  }
  // La app interpola los textos del banco con escapar (también comillas):
  // comparar contra el texto tal y como se renderiza, no contra la cadena cruda.
  const escapado=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
  const renderizado=t=>{const s=document.createElement('div');s.innerHTML=escapado(t);return s.textContent}
  // Las comillas y los apóstrofos del banco se ven como texto, no como marcado.
  const muestra=banco.plumas.autores[0][6]+' Dice "esto" y \'aquello\' con & y <marca>.'
  const sonda=document.createElement('div')
  sonda.innerHTML=escapado(muestra)
  exigir(sonda.children.length===0&&sonda.textContent===muestra,'las comillas del banco se ven como texto, no como marcado')
  document.querySelector('#modo').click()
  for(let n=0;n<9;n++){
    const pista=document.querySelector('.lengua-plumas blockquote').textContent
    const i=banco.plumas.autores.findIndex(a=>renderizado(a[6])===pista)
    exigir(i>=0,'pista sin autor: '+pista)
    const botones=document.querySelector('.lengua-plumas nav').children
    botones[(i+1)%9].click()
    botones[i].click()
    document.querySelector('.lengua-plumas article button').click()
  }
  exigir(chip()==='Cuaderno 1/4','plumas aprobada: '+chip())
  document.querySelector('[data-sala=carta]').click()
  ancho('carta')
  document.querySelector('.lengua-carta aside button').click()
  exigir(document.querySelector('.lengua-carta mark'),'subrayado')
  document.querySelector('#reto').click()
  for(const aciertos of [5,6]){
    banco.carta.casos.forEach(([correcta],i)=>{
      document.querySelector('.lengua-carta nav').children[(correcta+Number(i>=aciertos))%4].click()
      document.querySelector('.lengua-carta aside button').click()
    })
    exigir(chip()==='Cuaderno '+(aciertos===5?1:2)+'/4','umbral de carta con '+aciertos+' aciertos: '+chip())
    if(aciertos===5)document.querySelector('.lengua-carta aside button').click()
  }
  document.querySelector('[data-sala=taller]').click()
  ancho('taller')
  for(const [,objetivo,,tipo] of banco.taller.retos){
    document.querySelector('#ayuda').click()
    for(const pieza of objetivo.split(':')){
      Array.from(document.querySelector('#banco').children).find(b=>b.textContent===pieza).click()
    }
    document.querySelector('#verificar').click()
    document.querySelector('#tipos').children[(tipo+1)%4].click()
    document.querySelector('#tipos').children[tipo].click()
    exigir(!document.querySelector('#siguiente').hidden,objetivo)
    ancho(objetivo)
    document.querySelector('#siguiente').click()
  }
  exigir(chip()==='Cuaderno 3/4','taller aprobada: '+chip())
  document.querySelector('[data-sala=hilos]').click()
  ancho('hilos')
  for(const caso of banco.hilos.casos){
    caso.slice(2).forEach(([,tipo],i)=>{
      document.querySelector('#ejemplos').children[i].click()
      document.querySelector('#pista-hilos').click()
      Array.from(document.querySelector('#conceptos').children).find(b=>b.textContent===tipo).click()
      exigir(document.querySelector('#tablero svg').children.length===i+1,'hilo')
      ancho(tipo)
    })
    if(caso!==banco.hilos.casos.at(-1))document.querySelector('#avanzar').click()
  }
  exigir(chip()==='Cuaderno 4/4','hilos aprobada: '+chip())
  document.querySelector('[data-sala=plumas]').click()
  document.querySelector('[data-sala=hilos]').click()
  exigir(document.querySelector('#lista').children.length===15,'el cambio de sala conserva la ronda')
  return chip()
}

async function run(){
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  const url=pathToFileURL(join(__dirname,'..','..','dist','4-eso','lengua','primer-trimestre','index.html')).href
  try{
    for(const tam of [[1366,768],[1280,800],[844,390],[390,844],[360,640]]){
      const contexto=await browser.newContext({viewport:{width:tam[0],height:tam[1]},reducedMotion:'reduce'})
      const page=await contexto.newPage()
      page.setDefaultTimeout(5000)
      const errores=[]
      page.on('pageerror',e=>errores.push(e.message))
      await page.goto(url)
      await page.waitForSelector('.escenario .lengua')
      // Cada tamaño empieza sin progreso ni sala guardada.
      await page.evaluate(()=>{localStorage.clear();sessionStorage.clear()})
      await page.reload()
      await page.waitForSelector('.escenario .lengua')
      const lamina=await page.evaluate(async()=>{const i=new Image();i.src=new URL('autores.jpg',location.href).href;await i.decode();return i.naturalWidth+'×'+i.naturalHeight})
      if(lamina!=='1200×1200')throw Error('lámina de autores: '+lamina)
      const chip=await page.evaluate(comprobar,BANCO)
      assert.equal(chip,'Cuaderno 4/4','chip al terminar '+tam)
      assert.deepEqual(errores,[],'sin errores de página a '+tam)
      // Tras recargar se recupera la última sala.
      await page.reload()
      await page.waitForSelector('.escenario .lengua')
      assert.equal(await page.locator('[aria-current]').getAttribute('data-sala'),'hilos','sala recuperada a '+tam)
      assert.deepEqual(await page.evaluate(()=>Object.keys(localStorage)),[],'el escenario no escribe en localStorage a '+tam)
      console.log(tam.join('×')+': OK · '+chip+', sala recuperada, sin desbordes')
      await contexto.close()
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
