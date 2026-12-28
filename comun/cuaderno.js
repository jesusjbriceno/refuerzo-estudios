// Serializa la lectura y la escritura entre pestañas cuando hay Web Locks.
// En otros navegadores se sigue comparando la copia actual antes de escribir.
function almacenamiento(p,aviso,refrescar=()=>{}){
  function error(e){
    if(e instanceof CambioExterno)aviso('Otra pestaña borró el progreso. Guardado desactivado.',true)
    else if(e instanceof CopiaIlegible)aviso('Copia ilegible. Pulsa Guardar para sustituirla o Borrar para descartarla.',true)
    else if(e.name==='QuotaExceededError')aviso('No queda espacio para guardar. Puedes seguir practicando.',true)
    else aviso('Almacenamiento no disponible. Puedes seguir practicando.',true)
    refrescar()
  }
  window.addEventListener('storage',e=>{
    if(e.key===p.clave&&e.newValue)return ejecutar(()=>p.reponer())
    if(!p.activo||e.newValue!==null||(e.key!==null&&!p.claves.includes(e.key)))return
    p.activo=false
    error(new CambioExterno())
  })
  function ejecutar(tarea){
    if(navigator.locks)return navigator.locks.request(p.clave,tarea).catch(error)
    try{tarea()}catch(e){error(e)}
  }
  function guardar(){
    if(!p.activo){
      try{
        if(p.leer()&&!confirm('Ya hay progreso guardado. ¿Sustituirlo por esta sesión?'))return false
      }catch(e){
        if(!(e instanceof CopiaIlegible))throw e
        if(!confirm('La copia guardada es ilegible. ¿Sustituirla por el progreso actual?'))return false
      }
    }
    p.guardar()
    return true
  }
  function visitar(id){
    p.last=id
    if(p.activo)ejecutar(()=>{
      if(!p.activo)return
      try{p.guardar()}catch(e){
        if(e instanceof CopiaIlegible)p.activo=false
        throw e
      }
      refrescar()
    })
  }
  return {ejecutar,guardar,visitar}
}

let manifiestoCache
function manifiestoMateria(){
  if(manifiestoCache!==undefined)return manifiestoCache
  const bloque=document.getElementById('materia')
  try{manifiestoCache=bloque?JSON.parse(bloque.textContent):null}
  catch{manifiestoCache=null}
  return manifiestoCache
}
function pluralTipo(texto){
  const t=String(texto).trim().toLocaleLowerCase('es')
  if(/[aeiouáéíóú]$/.test(t))return t+'s'
  if(/z$/.test(t))return t.slice(0,-1)+'ces'
  return t+'es'
}
function unidadMateria(){
  const actividades=manifiestoMateria()?.actividades
  if(!Array.isArray(actividades)||!actividades.length)return 'actividades'
  const tipos=actividades.map(a=>a.tipo)
  return tipos.every(t=>t===tipos[0])?pluralTipo(tipos[0]):'actividades'
}
function pintarPestana(pestana,aciertos,total){
  // R4-003: el aviso de autoguardado detenido se ve también con la hoja cerrada.
  const estado=pestana.classList.contains('sin-guardar')?' · sin guardar':''
  pestana.textContent='Cuaderno '+aciertos+'/'+total+estado
  pestana.setAttribute('aria-label','Cuaderno '+aciertos+'/'+total+estado+': abrir la hoja con el progreso y las acciones de guardado')
}
function actualizarMarco(progreso,id){
  if(typeof document==='undefined')return
  const total=progreso.retos.ids.length
  const aciertos=progreso.retos.aciertos
  const contador=document.getElementById('cuaderno-contador')
  if(contador)contador.textContent=aciertos+' de '+total+' '+unidadMateria()
  const barra=document.getElementById('cuaderno-progreso')
  if(barra){
    barra.setAttribute('aria-valuemax',String(total))
    barra.setAttribute('aria-valuenow',String(aciertos))
    const relleno=barra.firstElementChild
    if(relleno)relleno.style.width=(total?Math.round(aciertos/total*100):0)+'%'
  }
  const pestana=document.querySelector('.pestana-cuaderno')
  if(pestana)pintarPestana(pestana,aciertos,total)
  if(document.querySelector('.giro')){
    const actividad=manifiestoMateria()?.actividades?.find(a=>a.id===id)
    document.body.classList.toggle('apaisado-activo',!!actividad?.apaisado)
  }
}
function prepararMarco(){
  if(typeof document==='undefined')return
  const pestana=document.querySelector('.pestana-cuaderno')
  const hoja=document.getElementById('hoja-cuaderno')
  if(!pestana||!hoja||pestana.dataset.listo)return
  pestana.dataset.listo='1'
  function abrir(){
    if(typeof hoja.showModal==='function'){
      if(!hoja.open)hoja.showModal()
    }else hoja.setAttribute('open','')
    hoja.querySelector('.cerrar-hoja')?.focus()
  }
  function cerrar(){
    if(typeof hoja.close==='function'){if(hoja.open)hoja.close()}
    else hoja.removeAttribute('open')
    pestana.focus()
  }
  pestana.addEventListener('click',()=>hoja.open?cerrar():abrir())
  // El evento close llega después del clic: si la materia ya llevó el foco a su actividad
  // (p. ej. «Repasar fallos» en Física), no se lo quita; solo lo recoloca si se perdió.
  hoja.addEventListener('close',()=>{
    const activo=document.activeElement
    if(!activo||activo===document.body||hoja.contains(activo))pestana.focus()
  })
  hoja.querySelector('.cerrar-hoja')?.addEventListener('click',cerrar)
  hoja.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();cerrar();return}
    if(e.key!=='Tab')return
    const focos=[...hoja.querySelectorAll('button:not([hidden]):not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]
      .filter(el=>el.getClientRects().length>0||el===document.activeElement)
    if(!focos.length)return
    const primero=focos[0],ultimo=focos[focos.length-1]
    if(e.shiftKey&&document.activeElement===primero){e.preventDefault();ultimo.focus()}
    else if(!e.shiftKey&&document.activeElement===ultimo){e.preventDefault();primero.focus()}
  })
}
if(typeof document!=='undefined'){
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepararMarco)
  else prepararMarco()
}

// La hoja del núcleo reúne los mismos controles para todas las materias.
function cuaderno(progreso,abrir,refrescar=()=>{},opciones={}){
  const panel=document.querySelector('[data-cuaderno]')
  const repaso=document.getElementById('review')
  const guardado=()=>mensaje('Guardado automático activo en esta página. Al volver, pulsa Recuperar.')
  // Las alertas de guardado (mensaje con alerta) se marcan en la pestaña y se
  // anuncian en la región del envoltorio: la hoja puede estar cerrada (R4-003).
  const mensaje=(texto,alerta=false)=>{
    const nodo=document.getElementById('storage')
    if(nodo)nodo.textContent=texto
    const pestana=document.querySelector('.pestana-cuaderno')
    if(pestana){
      pestana.classList.toggle('sin-guardar',alerta)
      const conteo=pestana.textContent.match(/^Cuaderno (\d+)\/(\d+)/)
      if(conteo)pintarPestana(pestana,+conteo[1],+conteo[2])
    }
    if(alerta){
      const anuncio=document.getElementById('anuncios-materia')
      if(anuncio)anuncio.textContent=texto
    }
  }
  const local=almacenamiento(progreso,mensaje,refrescar)
  if(panel){
    if(repaso){
      // R3-001 de L15: «Repasar fallos» cierra la hoja y devuelve el foco a la
      // pestaña, también en materias históricas que sustituyen el onclick.
      repaso.addEventListener('click',()=>{
        const hoja=document.getElementById('hoja-cuaderno')
        if(!hoja?.open)return
        if(typeof hoja.close==='function')hoja.close()
        else{hoja.removeAttribute('open');document.querySelector('.pestana-cuaderno')?.focus()}
      })
      repaso.onclick=()=>{
        const retos=progreso.retos
        abrir(retos.ids.indexOf(retos.siguiente(null,true)))
        document.getElementById('question')?.scrollIntoView({block:'center'})
      }
    }
    const save=document.getElementById('save')
    if(save)save.onclick=()=>local.ejecutar(()=>{
      if(local.guardar())guardado()
    })
    const resume=document.getElementById('resume')
    if(resume)resume.onclick=()=>local.ejecutar(()=>{
      const dato=progreso.leer()
      if(!dato)return mensaje('No hay progreso guardado en este navegador.')
      if((progreso.retos.resultados.size||Object.keys(progreso.practica).length)&&
        !confirm('¿Sustituir los resultados actuales por los guardados?'))return
      progreso.recuperar(dato)
      guardado()
      abrir(progreso.retos.ids.indexOf(progreso.last))
      actualizarMarco(progreso,progreso.last)
    })
    const erase=document.getElementById('erase')
    if(erase)erase.onclick=()=>local.ejecutar(()=>{
      if(!confirm('¿Borrar el progreso de esta materia en este navegador?'))return
      try{progreso.borrar()}catch{return mensaje('No se pudo borrar el almacenamiento del navegador.')}
      if(!opciones.conservarAlBorrar){
        progreso.retos.cargar({})
        progreso.practica={}
        abrir(0)
        actualizarMarco(progreso,progreso.retos.ids[0])
      }
      mensaje('Progreso borrado. Guardado desactivado.')
    })
  }
  actualizarMarco(progreso,progreso.last)
  const persistir=i=>{
    if(panel&&repaso){
      repaso.hidden=!progreso.retos.fallos
      repaso.textContent='Repasar fallos ('+progreso.retos.fallos+')'
    }
    const id=progreso.retos.ids[i]
    local.visitar(id)
    actualizarMarco(progreso,id??progreso.retos.ids[0])
  }
  // AvisoGiro: la materia de la API indica la actividad activa con contexto.activar(id);
  // las históricas lo hacen al llamar a persistir(i) al cambiar de sala.
  persistir.activar=id=>actualizarMarco(progreso,id)
  return persistir
}
