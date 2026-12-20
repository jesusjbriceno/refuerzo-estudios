// Serializa la lectura y la escritura entre pestañas cuando hay Web Locks.
// En otros navegadores se sigue comparando la copia actual antes de escribir.
function almacenamiento(p,aviso,refrescar=()=>{}){
  function error(e){
    if(e instanceof CambioExterno)aviso('Otra pestaña borró el progreso. Guardado desactivado.')
    else if(e instanceof CopiaIlegible)aviso('Copia ilegible. Pulsa Guardar para sustituirla o Borrar para descartarla.')
    else if(e.name==='QuotaExceededError')aviso('No queda espacio para guardar. Puedes seguir practicando.')
    else aviso('Almacenamiento no disponible. Puedes seguir practicando.')
    refrescar()
  }
  window.addEventListener('storage',e=>{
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

// Física conserva su panel. Los talleres y el laboratorio usan los mismos controles.
function cuaderno(progreso,abrir,refrescar){
  const panel=document.querySelector('[data-cuaderno]')
  if(panel){
    panel.innerHTML='<button id="review" hidden></button> <button id="save">Guardar en este navegador</button> <button id="resume">Recuperar progreso</button> <button id="erase">Borrar progreso</button><p id="storage" role="status">Sin guardar. El progreso es local y lo comparte quien use este perfil.</p>'
  }
  const repaso=document.getElementById('review')
  if(panel)repaso.onclick=()=>{
    const retos=progreso.retos
    abrir(retos.ids.indexOf(retos.siguiente(null,true)))
    document.getElementById('question').scrollIntoView({block:'center'})
  }
  const mensaje=texto=>document.getElementById('storage').textContent=texto
  const guardado=()=>mensaje('Guardado automático activo en esta página. Al volver, pulsa Recuperar progreso.')
  const local=almacenamiento(progreso,mensaje,refrescar)
  document.getElementById('save').onclick=()=>local.ejecutar(()=>{
    if(local.guardar())guardado()
  })
  document.getElementById('resume').onclick=()=>local.ejecutar(()=>{
    const dato=progreso.leer()
    if(!dato)return mensaje('No hay progreso guardado en este navegador.')
    if((progreso.retos.resultados.size||Object.keys(progreso.practica).length)&&
      !confirm('¿Sustituir los resultados actuales por los guardados?'))return
    progreso.recuperar(dato)
    guardado()
    abrir(progreso.retos.ids.indexOf(progreso.last))
  })
  document.getElementById('erase').onclick=()=>local.ejecutar(()=>{
    if(!confirm('¿Borrar el progreso de esta materia en este navegador?'))return
    try{progreso.borrar()}catch{return mensaje('No se pudo borrar el almacenamiento del navegador.')}
    progreso.retos.cargar({})
    progreso.practica={}
    abrir(0)
    mensaje('Progreso borrado. Guardado desactivado.')
  })
  return i=>{
    if(panel){
      repaso.hidden=!progreso.retos.fallos
      repaso.textContent='Repasar fallos ('+progreso.retos.fallos+')'
    }
    local.visitar(progreso.retos.ids[i])
  }
}
