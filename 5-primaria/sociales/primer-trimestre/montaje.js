;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{}
const IDS=['toledo','fronteras','cordoba','reinos','villa','camino','mayrit','paradoja']
const EnlaceAtlas=[
{a:700,t:'El reino de Toledo',z:['Antes de la conquista','Al-Ándalus aún no existe. El islam se ha extendido por el norte de África.','El reino visigodo','Toledo es el centro político. Todavía no existen los reinos de León ni de Aragón.','Antes de Mayrit','Hay aldeas en la región, pero la fortaleza de Mayrit se fundará en el siglo IX.','Los objetos hablan','Una hebilla o una pieza de cerámica puede conservarse aunque se pierda el tejido o la comida que la acompañaba.']},
{a:1050,t:'Las primeras taifas',z:['Muchas cortes','Toledo, Badajoz y Zaragoza tienen gobernantes distintos. Córdoba ya no dirige todo al-Ándalus.','Reinos del norte','Fernando I gobierna León y Castilla. Ramiro I reina en Aragón.','Mayrit y Toledo','Mayrit forma parte de la taifa de Toledo y vigila los accesos desde el norte.','Poesía y ciencia','Distintas cortes de las taifas acogen a escritores y estudiosos. La división política no interrumpe los intercambios.']},
{a:1480,t:'Antes de la guerra de Granada',z:['El reino nazarí','Granada conserva un gobierno independiente. Todavía faltan doce años para la entrega de la ciudad.','Dos coronas','Isabel y Fernando gobiernan Castilla y Aragón. Cada corona mantiene leyes e instituciones propias.','Madrid en Castilla','La corte se desplaza entre distintas ciudades. Madrid todavía no es su sede permanente.','La imprenta','En algunos talleres peninsulares ya se imprimen libros con tipos móviles. También se siguen copiando manuscritos.']}]
function recurso(n){return 'soc5-'+n}
function montar(escenario, context){
  const raizTorre=escenario.querySelector('.soc5-torre')||escenario.querySelector('.soc5')||escenario
  const host=escenario.querySelector('.soc5-dialogos')||(()=>{
    const h=document.createElement('div');h.className='soc5-dialogos';escenario.append(h);return h
  })()
  let inicial=null
  try{inicial=context.leerEstado?context.leerEstado():null}catch{inicial=null}
  const estado=inicial&&typeof inicial==='object'&&!Array.isArray(inicial)?structuredClone(inicial):{}
  const resueltosPrevios=Array.isArray(estado.resueltos)?estado.resueltos.filter(id=>IDS.includes(id)):[]
  estado.resueltos=[...new Set(resueltosPrevios)]
  const guardar=()=>{if(typeof context.guardarEstado==='function')context.guardarEstado(structuredClone(estado))}
  const parte=k=>({estado:estado[k]===undefined?undefined:structuredClone(estado[k]),guardar:v=>{estado[k]=structuredClone(v);guardar()}})
  const imagen=n=>recurso(n+'.webp')
  const fecha=a=>{estado.fecha=a;guardar()}
  let torre=null
  function completado(id){
    if(id==='toledo'){const s=estado.toledo;return !!s&&s.orden===3&&s.motivo===true&&Array.isArray(s.piezas)&&s.piezas.length===3}
    if(id==='fronteras'){const s=estado.fronteras;return !!s&&s.orden===7&&s.prueba===4}
    if(id==='cordoba'){const s=estado.talleres;return !!s&&Array.isArray(s.hechos)&&s.hechos.includes(0)&&s.hechos.includes(6)}
    if(id==='reinos')return estado.reinos?.sello===true
    if(id==='villa')return estado.vida?.entregada===true
    if(id==='camino')return estado.camino?.concha===true
    if(id==='mayrit')return estado.mayrit?.fragmento===true
    if(id==='paradoja')return estado.paradoja?.fin===true
    return false
  }
  const derivados=IDS.filter(completado)
  for(const id of derivados)if(!estado.resueltos.includes(id))estado.resueltos.push(id)
  function resolver(id){
    if(!IDS.includes(id))throw Error('Actividad desconocida en Sociales: '+id)
    if(!estado.resueltos.includes(id)){
      estado.resueltos.push(id)
      if(torre)torre.sincronizar(estado.resueltos)
      guardar()
    }
    if(typeof context.marcarAprobada==='function')context.marcarAprobada(id)
  }
  const config=k=>({...parte(k),resolver,imagen})
  const cronologiaP05={bandas:S.EdadesP04.bandas,hitos:[...S.EdadesP04.hitos,...EnlaceAtlas].sort((a,b)=>a.a-b.a)}
  // Cada viaje copia su estado al crearse: si el cuaderno cambia, se vuelven a montar todos.
  let telar,atlas,viajes,final
  function construir(){
    telar=S.Telar(host,cronologiaP05,{fecha:estado.fecha??950,retos:S.retosP04,cambio:fecha,atlas:a=>atlas.abrir(a)})
    atlas=S.Atlas(host,S.AtlasDatos,{cambio:fecha,telar:a=>telar.abrir(a)})
    viajes={
      toledo:S.Toledo(host,config('toledo')),
      fronteras:S.Fronteras(host,config('fronteras')),
      cordoba:S.Cordoba(host,{...parte('cordoba'),imagen,talleres:config('talleres')}),
      reinos:S.Reinos(host,{...config('reinos'),atlas:a=>{fecha(a);atlas.abrir(a)}}),
      villa:S.Villa(host,{...parte('villa'),imagen,vida:config('vida')}),
      camino:S.Camino14(host,{...config('camino'),imagen}),
      mayrit:S.Centinelas16(host,{...config('mayrit'),imagen})
    }
    final=S.Paradoja17(host,{...config('paradoja'),imagen})
    torre=S.Observatorio(raizTorre,{
      resueltos:estado.resueltos,
      paradoja:()=>abrir('paradoja'),
      ...Object.fromEntries(Object.keys(viajes).map(id=>[id,()=>abrir(id)])),
      cronologia:()=>telar.abrir(estado.fecha??950),
      atlas:()=>atlas.abrir(estado.fecha??950)
    })
  }
  function retirar(){
    for(const v of [...Object.values(viajes),telar,atlas,final,torre])v?.desmontar?.()
    host.replaceChildren()
  }
  function abrir(id){
    if(typeof context.activar==='function')context.activar(id)
    if(id==='paradoja')final.abrir()
    else viajes[id].abrir()
  }
  construir()
  // Al arrancar, el cuaderno del núcleo refleja lo que ya estaba aprobado en la sesión.
  for(const id of estado.resueltos){
    if(!IDS.includes(id))continue
    if(typeof context.marcarAprobada==='function')context.marcarAprobada(id)
  }
  // El foco vuelve a un control útil de la torre si un diálogo no lo devuelve a su origen.
  function focoTorre(){
    const candidatos=[...raizTorre.querySelectorAll('.torre-lista button, .torre-mapa button')]
      .filter(b=>!b.hidden&&!b.disabled&&b.getClientRects().length)
    const destino=candidatos[0]
    if(destino&&typeof destino.focus==='function')destino.focus()
  }
  host.addEventListener('close',()=>{
    setTimeout(()=>{
      const activo=document.activeElement
      if(activo&&activo!==document.body&&activo.isConnected)return
      focoTorre()
    },0)
  },true)
  // Apuntes comunes: botón «Apuntes» y post-it en el flujo de cada diálogo de actividad.
  function idDeDialogo(d){
    if(d.classList.contains('fin17'))return 'paradoja'
    if(d.classList.contains('viaje6')){
      if(d.classList.contains('viaje7'))return 'fronteras'
      if(d.classList.contains('norte10'))return 'reinos'
      return 'toledo'
    }
    if(d.classList.contains('viaje8')||d.classList.contains('taller9'))return 'cordoba'
    if(d.classList.contains('villa11')||d.classList.contains('vida12'))return 'villa'
    if(d.classList.contains('ruta14')||d.classList.contains('can13'))return 'camino'
    if(d.classList.contains('cent16')||d.classList.contains('may15'))return 'mayrit'
    return null
  }
  function decorar(d){
    const id=idDeDialogo(d)
    if(!id)return
    if(typeof Apuntes==='undefined')return
    const paginas=typeof ApuntesSociales5!=='undefined'?ApuntesSociales5:null
    const pagina=paginas&&paginas[id]
    if(!pagina)return
    const header=d.querySelector(':scope > header')||d.querySelector('header')
    let boton=d.querySelector('button.soc5-apuntes-boton')
    if(!boton||!boton.isConnected||(header&&!header.contains(boton))){
      if(boton&&boton.isConnected)boton.remove()
      boton=document.createElement('button')
      boton.type='button'
      boton.className='soc5-apuntes-boton soc5-apuntes'
      boton.textContent='Apuntes'
      boton.setAttribute('aria-label','Apuntes de '+pagina.titulo.replace(/<[^>]*>/g,''))
      boton.addEventListener('click',()=>Apuntes.abrir(pagina,boton))
      if(header)header.append(boton)
      else d.prepend(boton)
    }
    let cont=d.querySelector(':scope > .soc5-postit')
    if(!cont||!cont.isConnected){
      cont=document.createElement('div')
      cont.className='soc5-postit'
      if(header&&header.parentNode===d)header.insertAdjacentElement('afterend',cont)
      else d.prepend(cont)
    }
    if(cont.dataset.pagina!==id||!cont.querySelector('.apuntes-nota')){
      Apuntes.colocarNota(cont,pagina)
      cont.dataset.pagina=id
    }
  }
  function decorarTodo(){
    for(const d of host.querySelectorAll('dialog'))decorar(d)
  }
  let programado=false
  const observador=new MutationObserver(()=>{
    if(programado)return
    programado=true
    queueMicrotask(()=>{programado=false;decorarTodo()})
  })
  observador.observe(host,{childList:true,subtree:true})
  decorarTodo()
  // Recuperar y Borrar cambian el progreso del núcleo, que es quien manda: la torre muestra
  // justo lo que cuenta el cuaderno y un viaje que deja de contar empieza de cero.
  const PARTES={cordoba:['cordoba','talleres'],villa:['villa','vida']}
  function reconciliar(){
    const aprobadas=context.aprobadas()
    if(aprobadas.length===estado.resueltos.length&&aprobadas.every(id=>estado.resueltos.includes(id)))return
    if(!aprobadas.length)for(const k of Object.keys(estado))delete estado[k]
    else for(const id of IDS)if(!aprobadas.includes(id)&&completado(id))
      for(const k of PARTES[id]??[id])delete estado[k]
    estado.resueltos=aprobadas
    guardar()
    retirar()
    construir()
  }
  if(typeof context.alCambiarProgreso==='function'&&typeof context.aprobadas==='function')
    context.alCambiarProgreso(reconciliar)
  return function desmontar(){
    observador.disconnect()
    retirar()
    host.remove()
  }
}
if(typeof Materia!=='undefined')Materia.iniciar=function(escenario,contexto){
  return montar(escenario,contexto)
}
S.montarSociales5=montar
})(typeof globalThis!=='undefined'?globalThis:this)
