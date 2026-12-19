const main = document.querySelector('main')
const book = document.querySelector('dialog')
const key = 'camino.filosofia.cafe.v1'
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
  let done = new Set()
  try { done = new Set(JSON.parse(localStorage.getItem(key))) } catch {}
  const save = element(book,'button','',toggle)
  let enabled = false
  try { enabled = localStorage.getItem(key) !== null } catch {}
  function update(){ save.textContent = enabled ? 'Borrar progreso guardado' : 'Guardar progreso en este dispositivo' }
  function toggle(){
    try {
      if(enabled) localStorage.removeItem(key)
      else localStorage.setItem(key,JSON.stringify([...done]))
      enabled = !enabled
      update()
    } catch { save.textContent = 'Almacenamiento no disponible' }
  }
  update()
  document.querySelector('#notes').onclick = () => {
    const page = book.querySelector('section')
    page.replaceChildren()
    mesas.forEach((m,i)=>{
      element(page,'b',(done.has(m.inicio)?'✓ ':'')+(personajes[i] || 'Debate'))
      element(page,'p',m.nota)
    })
    book.showModal()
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
      done.add(m.inicio)
      if(enabled) try { localStorage.setItem(key,JSON.stringify([...done])) } catch {}
      element(panel,'button','✓ Repasar en mi cuaderno',()=>document.querySelector('#notes').click()).className='gold'
    }
    element(main,'button','← Volver a las mesas',home)
    main.focus()
    window.scrollTo(0,0)
  }
  home()
}
fetch('cafe.json').then(r=>r.json()).then(start).catch(()=>{
  main.textContent='No se pudieron cargar los diálogos. Abre el café desde el servidor de Camino de Clase y recarga la página.'
})
