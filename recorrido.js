const el=id=>document.getElementById(id)
const rumbos=[0,90,180,270]
function punto(nombre,x,y,salidas,bloqueos={}){
  return {nombre,xy:[x,y],salidas,bloqueos}
}
const pendientes=validarPines(materias)
const lista=new Intl.ListFormat('es')
const cursoAula=materias[0].cursoNombre
const cursoCorto=cursoAula.replace(' de ',' ')
const nombreEstante=nodo=>lista.format(materias.filter(m=>m.nodo===nodo).map(m=>m.nombre))
const nodos={
  0:punto('Secundaria',0,0,{0:'uno'},{90:'Bachillerato · En obras',180:'Primaria · Suelo mojado'}),
  uno:punto('1.º ESO · Patio',0,1,{0:'dos',180:'0',270:'salida'},{90:'1.º ESO · Aula cerrada'}),
  dos:punto('2.º ESO',0,2,{0:'1',180:'uno'},{90:'2.º ESO · Aula cerrada'}),
  1:punto('3.º y 4.º ESO',0,3,{0:aula.entrada,180:'dos'},{90:'3.º ESO · Aula cerrada'}),
  salida:punto('Entrada al patio',-1,1,{90:'uno',270:'patio'}),
  patio:punto('Patio',-2,1,{90:'salida'}),
  ...Object.fromEntries(Object.entries(aula.posiciones).map(([id,v])=>{
    const nombre=id===aula.entrada?'Dentro de '+cursoCorto:
      (v.estante?'Estantería · ':'')+nombreEstante(id)
    return [id,punto(nombre,...v.xy,v.salidas)]
  }))
}
const interior=id=>Object.hasOwn(aula.posiciones,id)
for(const [id,n] of Object.entries(nodos)){
  n.vistas=Object.fromEntries(rumbos.map(h=>[h,interior(id)?aula.paredes[h]:'vistas/Vista-'+id+'-'+h+'.webp?v=2']))
}
const e=preparar({version:1,titulo:'Camino de Clase',inicio:{nodo:'salida',rumbo:90},nodos},location.href)
function start(){
  const m=entregas.find(m=>'#'+m.hash===location.hash)
  if(m)return {nodo:m.nodo,rumbo:m.rumbo}
  const nodo=({'#pasillo':'0','#aula':aula.entrada})[location.hash]
  return nodo?{nodo,rumbo:0}:{...e.inicio}
}
function disponibles(p){
  return materias.filter(m=>m.nodo===p.nodo&&m.rumbo===p.rumbo)
}
function estantes(p){
  if(!aula.posiciones[p.nodo]?.estante)return []
  return disponibles(p).sort((a,b)=>(a.centro??a.pin[0])-(b.centro??b.pin[0]))
}
function vecino(p,paso){
  const fila=estantes(p)
  const actual=principal(p)
  return fila[fila.findIndex(m=>m.id===actual?.id)+paso]
}
function enfocar(m){
  history.replaceState(null,'','#'+m.hash)
  show(start())
}
function principal(p){
  const lista=disponibles(p)
  return lista.flatMap(m=>m.entregas).find(m=>'#'+m.hash===location.hash)??lista[0]
}
let pose=start(),busy=false,timer
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21V3M4 11l8-8 8 8"/></svg>'
function notice(label){
  clearTimeout(timer)
  el('msg').textContent=label
  timer=setTimeout(()=>el('msg').textContent='',2400)
}
function etiqueta(id,destino){
  if(id===aula.entrada&&destino==='1')return 'Salir del aula'
  if(destino===aula.entrada)return interior(id)?'Volver al aula':'Entrar en '+cursoAula
  if(interior(destino))return aula.posiciones[destino].estante?'Ir a la estantería':'Acercarse a '+nodos[destino].nombre
  if(destino==='salida')return id==='patio'?'Volver al instituto':'Salir al patio'
  if(destino==='patio')return 'Avanzar por el patio'
  if(id==='salida')return 'Entrar en Secundaria'
  return 'Avanzar por el pasillo'
}
function pin(x,y,label,action){
  const button=document.createElement('button')
  button.className='pin'+(action?'':' muted')
  button.style.left=x+'%'
  if(action)button.dataset.action=action
  button.style.setProperty('--top',y+'%')
  button.setAttribute('aria-label',label)
  button.innerHTML=(action?arrow:'×')+'<span>'+label+'</span>'
  button.onclick=()=>action?move(action):notice(label)
  el('pins').append(button)
}
function show(p){
  const {nodo:id,rumbo:h}=p,n=nodos[id]
  el('photo').src=seleccionar(e,pose,p).destino
  pose=p
  const materia=principal(p)
  const cerca=!!aula.posiciones[id]?.estante
  document.body.toggleAttribute('data-estante',cerca)
  const x=cerca?materia.centro??materia.pin[0]:50
  const escala=aula.posiciones[id]?.escala??1
  el('photo').style.translate=cerca?((50-x)*escala)+'% '+(15.6*escala)+'%':'none'
  el('photo').style.scale=escala
  if(id!=='salida'||h!==90)el('teclas').hidden=true
  const lateral=interior(id)&&h===90
  const izquierda=interior(id)&&h===270
  const pared=interior(id)&&materias.find(m=>m.pared&&m.rumbo===h)
  const zona=cerca?'Estantería · '+materia.nombre:pared?cursoCorto+' · '+pared.nombre:(id==='salida'?'Puerta del patio':n.nombre)+(interior(id)?'':' · '+['Norte','Este','Sur','Oeste'][h/90])
  el('info').textContent=zona
  document.body.dataset.vista=id+'-'+h
  const next=n.salidas[h],prev=n.salidas[(h+180)%360]
  const label=aula.posiciones[next]?.estante?'Acercarse a '+principal({nodo:next,rumbo:h}).nombre:materia?'Repaso de '+(materia.pared||materia.nombre):next?etiqueta(id,next):n.bloqueos[h]||'Sin paso'
  el('photo').alt=zona+'. '+label
  el('go').innerHTML=arrow+'<span>'+label+'</span>'
  el('go').disabled=!materia&&!next
  el('back').disabled=id===aula.entrada&&(lateral||izquierda)||!prev||prev===aula.entrada&&id==='1'
  const back=id==='salida'&&h===90?'Volver al patio':interior(id)||prev==='salida'||prev==='patio'||id==='salida'?etiqueta(id,prev):'Retroceder'
  el('back').innerHTML=arrow+'<span>'+back+'</span>'
  for(const [boton,paso,giro] of [['left',-1,'izquierda'],['right',1,'derecha']]){
    const b=el(boton),otra=cerca&&vecino(p,paso)
    b.disabled=cerca?!otra:paso<0?izquierda:lateral
    b.textContent=cerca?(paso<0?'←':'→'):(paso<0?'↶':'↷')
    b.title=cerca?(otra?'Ir a '+otra.nombre:'Fin de la estantería'):'Girar a la '+giro
    b.setAttribute('aria-label',b.title)
  }
  el('msg').textContent=''
  el('pins').replaceChildren()
  if(cerca){
    pin(50,66,materia.nombre,materia.accion)
    for(const paso of [-1,1]){
      const otra=vecino(p,paso)
      if(otra)pin(paso<0?7:93,42,'Ir a '+otra.nombre,paso<0?'girarIzq':'girarDer')
    }
    return
  }
  if(interior(id)){
    if(lateral)pin(8,50,'Volver','girarIzq')
    else if(izquierda)pin(92,50,'Volver','girarDer')
    else {
      for(const m of materias.filter(m=>m.pared))
        pin(m.rumbo===270?8:92,50,m.pared,m.rumbo===270?'girarIzq':'girarDer')
    }
  }
  for(const m of disponibles(p))pin(...m.pin,m.nombre,m.accion)
  if(!materia&&!el('go').disabled&&!aula.posiciones[next]?.estante)pin(50,id===aula.entrada?56:68,label,'avanzar')
  if(id==='uno'&&h===90)pin(15,48,'Hacia '+cursoCorto,'girarIzq')
  if(id==='uno'&&h%180===0)pin(h===0?12:82,48,'Girar al patio',h===0?'girarIzq':'girarDer')
  if(id===aula.entrada&&h===0){

    for(const m of pendientes)pin(...m.pin,m.nombre+' · Próximamente')
    for(const m of estantes({nodo:next,rumbo:h}))pin(...(m.atajo??m.pin),m.nombre,m.accion)
  }
  for(const a of ['girarIzq','girarDer','avanzar']){
    const r=resolver(e,p,a)
    if(r.destino)new Image().src=seleccionar(e,p,r.destino).destino
  }
}
async function move(action){
  if(busy)return
  if(action==='retroceder'&&el('back').disabled)return
  const elegida=principal(pose)
  const cerca=aula.posiciones[pose.nodo]?.estante
  if(cerca&&action.startsWith('girar')){
    const otra=vecino(pose,action==='girarIzq'?-1:1)
    if(otra)enfocar(otra)
    return
  }
  if(!cerca){
    const objetivo=materias.find(m=>m.accion===action&&aula.posiciones[m.nodo]?.estante)
    if(objetivo)return enfocar(objetivo)
  }
  const destino=action==='avanzar'||action===elegida?.accion?elegida:materias.find(m=>m.accion===action)
  if(destino){location.href=destino.href;return}
  const turn=action.startsWith('girar')
  const classroomTurn=turn&&interior(pose.nodo)
  if(classroomTurn&&pose.rumbo===(action==='girarDer'?90:270))return
  const r=resolver(e,pose,action)
  // Al cambiar de pared desde un primer plano, recuperar la vista general.
  if(classroomTurn)r.destino.nodo=aula.entrada
  if(!r.destino)return
  busy=true
  try{
    const img=new Image()
    img.src=seleccionar(e,pose,r.destino).destino
    await img.decode()

    const dx=action==='girarIzq'?'8%':'-8%'
    const ms=matchMedia('(prefers-reduced-motion: reduce)').matches?0:classroomTurn?190:115
    const frame={opacity:.38,transform:turn?'translateX('+dx+') scale(1.17)':action==='retroceder'?'scale(.97)':'scale(1.12)'}
    if(ms)await el('photo').animate([{},frame],ms).finished
    if(cerca&&action==='retroceder')history.replaceState(null,'','#aula')
    show(r.destino)
    if(ms)await el('photo').animate([classroomTurn?{opacity:.55,transform:'translateX('+(action==='girarIzq'?'-8%':'8%')+') scale(1.17)'}:{opacity:.55}, {opacity:1}],ms).finished
  }catch{notice('No se ha podido abrir la escena.')}
  finally{busy=false}
}
for(const [id,action] of Object.entries({left:'girarIzq',right:'girarDer',go:'avanzar',back:'retroceder'})){
  el(id).onclick=()=>move(action)
}

const menu=el('menu')
const cursos=Object.values(Object.groupBy(materias,m=>m.curso)).map(grupo=>({
  nombre:grupo[0].cursoNombre,marca:grupo[0].cursoNombre.split(' ')[0],escena:'#aula',
  hijos:grupo.map(m=>({nombre:m.nombre,marca:m.marca,escena:'#'+m.hash,
    hijos:m.entregas.map(t=>({nombre:t.periodo,marca:t.abreviatura,href:t.href}))}))
}))
const ruta=[]
function pagina(efecto=0){
  const actual=ruta.at(-1)
  el('anterior').hidden=!actual
  el('pagina').textContent=ruta.map(item=>item.nombre).join(' / ')||'Cursos'
  const visitar=el('visitar')
  visitar.hidden=!actual?.escena
  if(visitar.hidden)visitar.removeAttribute('href')
  else{
    visitar.href=actual.escena
    visitar.textContent=ruta.length===1?'Aula ↗':'Estantería ↗'
  }
  const marcas=el('marcas')
  marcas.replaceChildren()
  for(const item of actual?.hijos??cursos){
    const fila=document.createElement(item.hijos?'button':'a')
    if(item.hijos)fila.onclick=()=>{ruta.push(item);pagina(1)}
    else fila.href=item.href
    const texto=document.createElement('span'),marca=document.createElement('b')
    texto.textContent=item.nombre
    marca.textContent=item.marca
    marca.setAttribute('aria-hidden','true')
    fila.append(texto,marca)
    marcas.append(fila)
  }
  marcas.scrollTop=0
  if(efecto){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      el('hoja').animate([{transform:'perspective(650px) rotateY('+(-efecto*32)+'deg)',opacity:.35},{transform:'none',opacity:1}],175)
    marcas.firstElementChild?.focus({preventScroll:true})
  }
}
el('anterior').onclick=()=>{ruta.pop();pagina(-1)}
menu.addEventListener('toggle',()=>{
  menu.querySelector('summary').setAttribute('aria-label',menu.open?'Cerrar cuaderno':'Accesos')
  if(menu.open){ruta.length=0;pagina()}
})
document.addEventListener('click',ev=>{
  if(!ev.composedPath().includes(menu))menu.open=false
})
menu.onclick=ev=>{
  const link=ev.target.closest('a')
  if(link?.hash){
    ev.preventDefault()
    if(busy)return
    history.replaceState(null,'',link.hash)
    show(start())
    menu.open=false
    el('go').focus()
  }
}
onkeydown=ev=>{
  if(ev.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}
  if(menu.open||!el('go').getClientRects().length)return
  const id={ArrowUp:'go',ArrowDown:'back',ArrowLeft:'left',ArrowRight:'right'}[ev.key]
  if(id){ev.preventDefault();if(!ev.repeat)el(id).click()}
}
show(pose)
window.addEventListener('hashchange',()=>show(start()))
