const main = document.querySelector('main')
const book = document.querySelector('dialog')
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
  const progreso=new Progreso('filosofia',done)
  const save=element(book,'button','',toggle)
  const aviso=element(book,'small','')
  aviso.setAttribute('role','status')
  function update(){
    save.textContent=progreso.activo?'Borrar progreso guardado':'Guardar progreso en este dispositivo'
  }
  function toggle(){
    try{
      if(progreso.activo)progreso.borrar()
      else progreso.guardar()
      aviso.textContent=''
    }catch{aviso.textContent='Almacenamiento no disponible'}
    update()
  }
  try{
    const dato=progreso.leer()
    if(dato)progreso.recuperar(dato)
  }catch{aviso.textContent='No se pudo recuperar el cuaderno.'}
  update()
  document.querySelector('#notes').onclick = () => {
    const page = book.querySelector('section')
    page.replaceChildren()
    const topics=paradas.flatMap(stop=>stop.inicio==='cafe'
      ? mesas.map((m,i)=>({...m,titulo:personajes[i]||'Debate',row:i}))
      : [stop])
    topics.push(...apuntes.map(([titulo,nota])=>({titulo,nota})))
    topics.forEach(m=>{
      const i=m.row
      const entry = element(page,'div','')
      if(personajes[i]){
        const sketch = element(entry,'span','')
        sketch.className = 'sketch'
        sketch.style.backgroundPositionX = i*50+'%'
      }
      const title = element(entry,'h3',m.titulo)
      if(done.has(m.inicio)) element(title,'span',' ✓').setAttribute('aria-label','Completado')
      const note = element(entry,'p','')
      const split = m.nota.indexOf(' · ')
      if(split < 0) note.textContent = m.nota
      else {
        element(note,'mark',m.nota.slice(0,split))
        note.append(m.nota.slice(split))
      }
    })
    book.showModal()
    book.scrollTop = 0
    const id=location.hash.slice(1)
    const index=topics.findIndex(m=>m.inicio===(id==='cafe'?'m':id))
    if(index>0)book.scrollTop=page.children[index].offsetTop-65
  }
  function home() {
    main.replaceChildren()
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
    const card = element(main,'article','')
    portrait(card,node.personaje,node.expresion)
    const panel = element(card,'div','')
    element(panel,'h2',personajes[node.personaje])
    element(panel,'p',node.texto)
    for (const opt of node.opciones)
      element(panel,'button',opt.texto,()=>visit(m,opt.destino))
    if (!node.opciones.length) {
      complete(m.inicio)
      element(panel,'button','✓ Repasar en mi cuaderno',()=>document.querySelector('#notes').click()).className='gold'
    }
    element(main,'button','← Volver a las mesas',home)
    main.focus()
    window.scrollTo(0,0)
  }
  function complete(id){
    done.responder(id,true)
    try{progreso.visitar(id)}catch{aviso.textContent='No se pudo guardar el progreso.'}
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
