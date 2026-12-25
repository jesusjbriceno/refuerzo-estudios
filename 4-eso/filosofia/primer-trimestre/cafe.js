const main = document.querySelector('.escena-materia main')
function element(parent, tag, text, click) {
  const el = document.createElement(tag)
  el.textContent = text
  if (click) el.onclick = click
  parent.append(el)
  return el
}
function portrait(parent, row, col = 0) {
  element(parent,'i','').style.backgroundPosition = col*50+'% '+row*50+'%'
}
function start({personajes, mesas, nodos}) {
  const done=new Retos([...paradas.filter(p=>p.inicio!=='cafe'),...mesas].map(p=>p.inicio))
  const progreso=new Progreso(entregaActual,done)
  let avisoInicial=''
  try{
    const dato=progreso.leer()
    if(dato)progreso.recuperar(dato)
  }catch{avisoInicial='No se pudo recuperar el cuaderno.'}
  // Redibujar la vista vuelve a montar el examen: durante un intento se conservan las respuestas.
  const redibujar=()=>{if(location.hash!=='#examen')window.dispatchEvent(new HashChangeEvent('hashchange'))}
  const persistir=cuaderno(progreso,redibujar,()=>{},{conservarAlBorrar:true})
  if(avisoInicial){const estado=document.getElementById('storage');if(estado)estado.textContent=avisoInicial}
  function home() {
    main.replaceChildren()
    volverLinea()
    element(main,'small','FILOSOFÍA  /  4.º ESO')
    element(main,'h1','El café de la sospecha')
    const grid = element(main,'div','')
    grid.className = 'grid'
    mesas.forEach((m,i)=>{
      const debate = i === personajes.length
      const btn = element(debate?main:grid,'button','',()=>visit(m,m.inicio))
      if (debate) btn.className = 'gold'
      else portrait(btn,i,done.has(m.inicio)?2:0)
      const label = element(btn,'span','')
      element(label,'b',(done.has(m.inicio)?'✓ ':'')+(personajes[i] || 'Debate a tres'))
      label.append(m.titulo+' →')
    })
    main.focus()
  }
  function visit(m,id) {
    const node = nodos[id]
    main.replaceChildren()
    volverLinea()
    const apuntes=bloqueApuntes(m.inicio)
    if(apuntes)main.append(apuntes)
    const card = element(main,'article','')
    portrait(card,node.personaje,node.expresion)
    const panel = element(card,'div','')
    element(panel,'h2',personajes[node.personaje])
    element(panel,'p',node.texto)
    for (const opt of node.opciones)
      element(panel,'button',opt.texto,()=>visit(m,opt.destino))
    if (!node.opciones.length) {
      complete(m.inicio)
      const repasar=element(panel,'button','✓ Repasar en mi cuaderno',()=>{})
      repasar.className='gold'
      repasar.onclick=()=>Apuntes.abrir(paginasApuntes[m.inicio],repasar)
    }
    element(main,'button','← Volver a las mesas',home)
    main.focus()
    window.scrollTo(0,0)
  }
  function complete(id){
    done.responder(id,true)
    persistir(done.ids.indexOf(id))
  }
  ruta({done,complete,home,mesas})
}
async function datosFilosofia(id){
  const bloque=document.getElementById('datos-'+id)
  if(bloque)return JSON.parse(bloque.textContent)
  const respuesta=await fetch(id+'.json')
  if(!respuesta.ok)throw Error('Datos no disponibles')
  return respuesta.json()
}
datosFilosofia('cafe').then(start).catch(()=>{
  main.textContent='No se pudieron cargar los diálogos. Abre el café desde el servidor de Camino de Clase y recarga la página.'
})
