// Física conserva su panel. Los talleres y el laboratorio usan los mismos controles.
function cuaderno(progreso,abrir){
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
  const fallo=()=>mensaje('No se pudo guardar en este navegador. Puedes seguir practicando.')
  document.getElementById('save').onclick=()=>{
    try{
      if(!progreso.activo&&progreso.leer()&&!confirm('Ya hay progreso guardado. ¿Sustituirlo por esta sesión? Para conservarlo, cancela y pulsa Recuperar progreso.'))return
      progreso.guardar()
      guardado()
    }catch{fallo()}
  }
  document.getElementById('resume').onclick=()=>{
    let dato
    try{dato=progreso.leer()}catch{return mensaje('No se ha podido recuperar el progreso.')}
    if(!dato)return mensaje('No hay progreso guardado en este navegador.')
    if((progreso.retos.resultados.size||Object.keys(progreso.practica).length)&&
      !confirm('¿Sustituir los resultados actuales por los guardados?'))return
    progreso.recuperar(dato)
    guardado()
    abrir(progreso.retos.ids.indexOf(progreso.last))
  }
  document.getElementById('erase').onclick=()=>{
    if(!confirm('¿Borrar el progreso de esta materia en este navegador?'))return
    try{progreso.borrar()}catch{return mensaje('No se pudo borrar el almacenamiento del navegador.')}
    progreso.retos.cargar({})
    progreso.practica={}
    abrir(0)
    mensaje('Progreso borrado. Guardado desactivado.')
  }
  return i=>{
    if(panel){
      repaso.hidden=!progreso.retos.fallos
      repaso.textContent='Repasar fallos ('+progreso.retos.fallos+')'
    }
    try{progreso.visitar(progreso.retos.ids[i])}catch{fallo()}
  }
}
