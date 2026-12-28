// Prueba de navegador de los temas 2 en adelante de Matemáticas de 2.º ESO.
// Resuelve cuatro retos por estación, el primero con pista, con el contexto real del núcleo y revisa apuntes,
// marco, controles, cambio de tema y recuperación de la vista en tres tamaños.
// Requiere dist: npm run build.   node tests/camino-de-clase/matematicas-2eso-temas.cjs
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {join}=require('node:path')

const entrega=join(__dirname,'..','..','2-eso','matematicas','primer-trimestre')
const {pedidos,mezclas}=require(join(entrega,'fracciones.js'))
const {retos,calcular}=require(join(entrega,'geometria.js'))
const {caja,ticket,lupa,conversiones}=require(join(entrega,'mercado.js'))
const {estaciones}=require(join(entrega,'energia.js'))
const euros=c=>(c/100).toFixed(2).replace('.',',')

// Una función por estación: responde bien al reto i en la estación visible.
const varias=async(v,n)=>{for(let k=0;k<n;k++)await v.locator('.porciones button').last().click()}
const mover=async(v,n,valor)=>v.locator('.respuesta input').nth(n).fill(String(valor))
const FRACCIONES=[
  ['Obrador','pizzeria',(v,i)=>varias(v,pedidos[i][0])],
  ['Obrador','muro',(v,i)=>varias(v,pedidos[i][0]*pedidos[i][2]/pedidos[i][1])],
  ['Obrador','mezclas',async(v,i)=>{
    const [a,b]=mezclas[i]
    await varias(v,a)
    await v.locator('.enteros').selectOption(String(Math.floor(a/b)))
    await v.locator('.resto').selectOption(String(a%b))
  }],
  ['Geometría','balanza',(v,i)=>v.locator('select').selectOption(String(calcular(retos.balanza[i]).balanza))],
  ['Geometría','puzle',async(v,i)=>{const r=calcular(retos.puzle[i]);await mover(v,0,r.unidad);await mover(v,1,r.puzle)}],
  ['Geometría','mosaico',async(v,i)=>{const [a,,c]=retos.mosaico[i];await mover(v,0,a);await mover(v,1,c);await mover(v,2,a*c)}],
  ['Geometría','encaje',async(v,i)=>{const {izq,der}=calcular(retos.encaje[i]);await mover(v,0,Math.floor(izq/der));await mover(v,1,izq%der)}],
  ['Mercado','caja',async(v,i)=>{
    const campos=v.locator('.campos input'),r=ticket(caja[i])
    for(let k=0;k<await campos.count();k++)await campos.nth(k).fill(euros(r[k]))
  }],
  ['Mercado','microscopio',async(v,i)=>{
    const cifras=String(lupa[i]).padStart(3,'0')
    for(let k=0;k<3;k++){await v.locator('input[type=range]').fill(cifras[k]);if(k<2)await v.locator('.mas').click()}
  }],
  ['Mercado','conversor',async(v,i)=>{
    const campos=v.locator('.campos input'),[a,b]=conversiones[i]
    if(i%2){await campos.nth(0).fill(String(a));await campos.nth(1).fill(String(b))}
    else await campos.nth(0).fill(String(a/b).replace('.',','))
  }]
]
const POTENCIAS=estaciones.map(({id,retos})=>[null,id,(v,i)=>v.locator('form input').fill(String(retos[i].valor))])
const TEMAS=[
  {n:1,nombre:'fracciones',etiqueta:'cdc-fracciones',rotulos:':is(.estaciones,.puestos,.tiendas) button',estaciones:FRACCIONES,imagenes:['obrador','geometria','mercado']},
  {n:2,nombre:'potencias',etiqueta:'cdc-potencias',rotulos:'.puestos button',estaciones:POTENCIAS,imagenes:['central']}
]

// Revisión del marco: sin desbordes y controles alcanzables, con tamaño, nombre y sin nada encima.
function revisar(){
  const fallos=[]
  const marco=document.querySelector('.escenario'),raiz=document.querySelector('.fabrica-numeros')
  if(document.documentElement.scrollWidth>innerWidth+1)fallos.push('la página desborda')
  if(raiz.scrollWidth>raiz.clientWidth+1)fallos.push('el contenido desborda '+raiz.scrollWidth+'>'+raiz.clientWidth)
  const caja=marco.getBoundingClientRect()
  for(const c of raiz.querySelectorAll('button:not([disabled]),input,select')){
    if(!c.getClientRects().length)continue
    c.scrollIntoView({block:'center'})
    const r=c.getBoundingClientRect(),nombre=(c.textContent||c.closest('label')?.textContent||c.getAttribute('aria-label')||'').trim().slice(0,30)
    if(!nombre)fallos.push('control sin nombre: '+c.outerHTML.slice(0,60))
    if(r.width<24||r.height<24)fallos.push('objetivo pequeño: '+nombre+' '+Math.round(r.width)+'×'+Math.round(r.height))
    if(r.left<caja.left-1||r.right>caja.right+1)fallos.push('fuera del marco: '+nombre)
    const encima=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)
    if(encima!==c&&!c.contains(encima))fallos.push('tapado: '+nombre+' por '+(encima?.className||encima?.tagName))
  }
  for(const e of raiz.querySelectorAll('*'))
    if(e.getClientRects().length&&[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&parseFloat(getComputedStyle(e).fontSize)<11.9)
      fallos.push('texto menor de 12px: '+e.textContent.trim().slice(0,30))
  raiz.scrollTop=0
  return fallos
}

async function run(){
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  const url=pathToFileURL(join(__dirname,'..','..','dist','2-eso','matematicas','primer-trimestre','index.html')).href
  try{
    for(const [width,height] of [[1280,800],[844,390],[390,844]]){
      const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
      page.setDefaultTimeout(8000)
      const errores=[],externas=[],medida=width+'×'+height
      page.on('pageerror',e=>errores.push(e.message))
      page.on('request',p=>{if(!/^(file|data):/.test(p.url()))externas.push(p.url())})
      await page.goto(url)
      const chip=()=>page.locator('.pestana-cuaderno').innerText()
      const limpio=async lugar=>assert.deepEqual(await page.evaluate(revisar),[],lugar+' a '+medida)
      let superadas=0
      for(const tema of TEMAS){
        for(const nombre of tema.imagenes)
          assert.equal(await page.evaluate(async n=>{const i=new Image();i.src=n+'.webp';await i.decode();return i.naturalWidth},nombre),1600,nombre)
        await page.locator('.temas button').nth(tema.n).click()
        const zona=page.locator('.tema[data-tema='+tema.nombre+']'),componente=zona.locator(tema.etiqueta)
        const hoja=zona.locator(':scope > .teoria'),nota=zona.locator('.nota')
        for(const [indice,[sala,id,resolver]] of tema.estaciones.entries()){
          const lugar=id
          if(sala)await componente.locator('.salas button',{hasText:sala}).click()
          const rotulo=componente.locator(tema.rotulos).filter({hasText:new RegExp('^\\s*'+String(indice+1).padStart(2,'0'))})
          assert.ok(await nota.isHidden(),lugar+': el post-it sigue en la sala')
          await limpio('sala de '+lugar)
          await rotulo.click()
          // Primera visita: la hoja de teoría. Al practicar queda el post-it.
          assert.ok(await hoja.isVisible(),lugar+': no abre su teoría')
          assert.ok(await componente.isHidden(),lugar+': la práctica se ve a la vez')
          await limpio('teoría de '+lugar)
          await hoja.locator('.practicar').click()
          assert.ok(await hoja.isHidden()&&await nota.isVisible(),lugar+': falta el post-it')
          const vista=componente.locator('section:visible')
          await limpio('práctica de '+lugar)
          // Repasar la teoría a mitad de un reto no lo pierde ni cuenta como pista.
          // El primer acierto usa pista y no cuenta: hacen falta otros tres.
          for(let i=0;i<4;i++){
            if(i===0)await vista.getByRole('button',{name:'Pista'}).click()
            await resolver(vista,i)
            if(i===0){
              const antes=await vista.innerText()
              await zona.locator('.alternar').click()
              assert.ok(await hoja.isVisible(),lugar+': no se puede repasar')
              await zona.locator('.alternar').click()
              assert.equal(await vista.innerText(),antes,lugar+': el repaso cambia el reto')
            }
            await vista.getByRole('button',{name:'Comprobar'}).click()
            assert.match(await vista.locator('[role=status]').innerText(),/^¡/,lugar+' reto '+(i+1))
            if(i<3)assert.ok((await chip()).startsWith('Cuaderno '+superadas+'/'),lugar+' puntúa antes de tiempo')
            await vista.locator('.otro').click()
          }
          superadas++
          assert.ok((await chip()).startsWith('Cuaderno '+superadas+'/'),lugar+' no puntúa: '+await chip())
          await zona.locator('.plano').click()
          // La segunda visita entra directamente a practicar.
          await rotulo.click()
          assert.ok(await hoja.isHidden()&&await vista.isVisible(),lugar+': la segunda visita repite la teoría')
          await zona.locator('.plano').click()
          assert.ok(await zona.locator(':scope > .mandos').isHidden(),lugar+': no vuelve a la sala')
        }
      }
      // Cambiar de tema conserva lo abierto y la recarga recupera el tema elegido.
      await page.locator('.temas button').first().click()
      assert.ok(await page.locator('cdc-sala-enteros').isVisible())
      const ultimo=TEMAS.at(-1)
      await page.locator('.temas button').nth(ultimo.n).click()
      await page.reload()
      assert.ok(await page.locator(ultimo.etiqueta).isVisible(),'tema recuperado a '+medida)
      assert.ok(await page.locator('cdc-sala-enteros').isHidden())
      assert.equal(await page.evaluate(()=>localStorage.length),0,'sin consentimiento no se guarda')
      assert.deepEqual(errores,[]);assert.deepEqual(externas,[])
      console.log(medida+': OK · '+superadas+' estaciones')
      await page.close()
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
