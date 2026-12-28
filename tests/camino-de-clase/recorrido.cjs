// Caracterización del recorrido: fija el plano, el inicio, los enlaces directos y lo que
// muestra cada pose (zona, botones y pines). Protege la separación en centros y la
// migración a Astro: el recorrido debe seguir igual hasta que se cambie a propósito.
//   node tests/camino-de-clase/recorrido.cjs [--dist]               compara con tests/camino-de-clase/recorrido.esperado.json
//   node tests/camino-de-clase/recorrido.cjs [--dist] --actualizar  reescribe la referencia (revisa el diff)
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const ESPERADO=path.join(__dirname,'recorrido.esperado.json')

async function caracterizar(p,raiz){
  const base=pathToFileURL(path.resolve(raiz)+'/').href
  const portada=base+'index.html'
  const {entregas}=require('../../comun/materias.js')
  const enlaces={}
  for(const hash of ['','#pasillo','#aula','#aula1','#aula2','#aula5p','#matematicas-1eso',...entregas.map(m=>'#'+m.hash)]){
    await p.goto('about:blank')
    await p.goto(portada+hash)
    await p.waitForSelector('body[data-vista]')
    enlaces[hash||'(sin enlace)']=await p.evaluate(()=>document.body.dataset.vista)
  }
  await p.goto(portada)
  await p.waitForSelector('body[data-vista]')
  // nodos, e, show y resolver son declaraciones globales de recorrido.js y motor.js.
  return p.evaluate(base=>{
    const relativa=u=>u.startsWith(base)?u.slice(base.length):u
    const control=id=>{
      const b=document.getElementById(id)
      return {texto:(b.querySelector('span')??b).textContent,titulo:b.title||null,activo:!b.disabled}
    }
    const destino=r=>r.destino?r.destino.nodo+'-'+r.destino.rumbo:'bloqueado'
    const plano=JSON.parse(document.getElementById('plano').textContent)
    const datos={inicio:e.inicio,nodos:{},poses:{}}
    history.replaceState(null,'',location.pathname)
    for(const [id,n] of Object.entries(plano.motor.nodos)){
      datos.nodos[id]={nombre:n.nombre,xy:n.xy,salidas:n.salidas,bloqueos:n.bloqueos,
        vistas:Object.fromEntries(Object.entries(n.vistas).map(([h,u])=>[h,relativa(new URL(u,base).href)]))}
      for(const rumbo of [0,90,180,270]){
        const pose={nodo:id,rumbo}
        try{show(pose)}catch(error){datos.poses[id+'-'+rumbo]={fallo:error.message};continue}
        datos.poses[id+'-'+rumbo]={
          zona:document.getElementById('info').textContent,
          avanzar:destino(resolver(e,pose,'avanzar')),
          retroceder:destino(resolver(e,pose,'retroceder')),
          botones:Object.fromEntries(['go','back','left','right'].map(b=>[b,control(b)])),
          pines:[...document.getElementById('pins').children].map(b=>({
            texto:b.getAttribute('aria-label'),accion:b.dataset.action??null,
            x:b.style.left,y:b.style.getPropertyValue('--top')}))
        }
      }
    }
    return datos
  },base).then(datos=>({inicio:datos.inicio,enlaces,nodos:datos.nodos,poses:datos.poses}))
}

// Una línea por enlace, nodo y pose para que los cambios se lean bien en el diff.
function serializar(d){
  const bloque=o=>'{\n'+Object.entries(o).map(([k,v])=>'  '+JSON.stringify(k)+': '+JSON.stringify(v)).join(',\n')+'\n }'
  return '{\n "inicio": '+JSON.stringify(d.inicio)+',\n "enlaces": '+bloque(d.enlaces)+
    ',\n "nodos": '+bloque(d.nodos)+',\n "poses": '+bloque(d.poses)+'\n}\n'
}

async function comprobar(p,raiz){
  const actual=await caracterizar(p,raiz)
  const esperado=JSON.parse(fs.readFileSync(ESPERADO,'utf8'))
  const ayuda='. Si el cambio es intencionado, ejecuta node tests/camino-de-clase/recorrido.cjs --actualizar y revisa el diff'
  assert.deepEqual(actual.inicio,esperado.inicio,'Inicio del recorrido'+ayuda)
  for(const seccion of ['enlaces','nodos','poses']){
    assert.deepEqual(Object.keys(actual[seccion]),Object.keys(esperado[seccion]),'Claves de '+seccion+ayuda)
    for(const k of Object.keys(esperado[seccion]))
      assert.deepEqual(actual[seccion][k],esperado[seccion][k],seccion+' → '+k+ayuda)
  }
  return Object.keys(actual.poses).length
}

module.exports={caracterizar,comprobar,serializar}

if(require.main===module)(async()=>{
  const {chromium}=require('playwright')
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    const p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'})
    const errores=[]
    p.on('pageerror',e=>errores.push(e.message))
    const raiz=process.argv.includes('--dist')?'dist':'.'
    if(process.argv.includes('--actualizar')){
      fs.writeFileSync(ESPERADO,serializar(await caracterizar(p,raiz)))
      console.log('Referencia actualizada:',path.relative(process.cwd(),ESPERADO))
    }else console.log('OK · recorrido caracterizado,',await comprobar(p,raiz),'poses')
    assert.deepEqual(errores,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
