const el=id=>document.getElementById(id)
const plano=JSON.parse(el('plano').textContent)
const e=preparar(plano.motor,location.href)
const salas=new Map(plano.salas.map(sala=>[sala.id,sala]))
const meta=id=>plano.nodos[id]??{}
const salaDe=id=>salas.get(meta(id).sala)
const interior=id=>!!salaDe(id)
const enEstante=id=>!!meta(id).estante
const nombresRumbo=['Norte','Este','Sur','Oeste']
const aliasDe=nodo=>Object.entries(plano.alias).find(([,destino])=>destino===nodo)?.[0]
// Cada sala se mira desde su pared frontal, opuesta a la salida de su entrada
// que la comunica con el pasillo. El núcleo no asume el rumbo de ningún aula.
const puertaSala=sala=>{
  const salidas=e.nodos[sala.entrada]?.salidas??{}
  const fuera=Object.entries(salidas).find(([,nodo])=>!interior(nodo))
  return fuera?Number(fuera[0]):undefined
}
const puertas=new Map(plano.salas.map(sala=>[sala.id,puertaSala(sala)]))
const frenteDe=sala=>{const p=puertas.get(sala?.id);return p===undefined?undefined:(p+180)%360}
const pendientes=plano.proximas.filter(p=>!materias.some(m=>m.id===p.id||m.nombre===p.nombre||
  [m.atajo,m.nodo===salaDe(m.nodo)?.entrada&&m.rumbo===frenteDe(salaDe(m.nodo))&&m.pin]
    .some(x=>x&&x.join()===p.pin.join())))
function start(){
  const m=entregas.find(m=>'#'+m.hash===location.hash)
  if(m)return {nodo:m.nodo,rumbo:m.rumbo}
  const alias=Object.entries(plano.alias).find(([clave])=>'#'+clave===location.hash)
  return alias?{nodo:alias[1],rumbo:frenteDe(salaDe(alias[1]))??0}:{...e.inicio}
}
function disponibles(p){
  return materias.filter(m=>m.nodo===p.nodo&&m.rumbo===p.rumbo)
}
function estantes(p){
  if(!enEstante(p.nodo))return []
  return disponibles(p).sort((a,b)=>(a.orden??a.pin[0])-(b.orden??b.pin[0]))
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
  const {nodo:id,rumbo:h}=p,n=e.nodos[id],m0=meta(id),sala=salaDe(id)
  el('photo').src=seleccionar(e,pose,p).destino
  pose=p
  const materia=principal(p)
  const cerca=enEstante(id)&&!!materia
  document.body.toggleAttribute('data-estante',cerca)
  const x=cerca?materia.orden??materia.pin[0]:50
  const escala=enEstante(id)&&!cerca?1:m0.escala??1
  el('photo').style.translate=cerca?((50-x)*escala)+'% '+(15.6*escala)+'%':'none'
  el('photo').style.scale=escala
  el('teclas').hidden=id!==e.inicio.nodo||h!==e.inicio.rumbo
  const lateral=interior(id)&&(h+90)%360===puertas.get(sala?.id)
  const izquierda=interior(id)&&(h+270)%360===puertas.get(sala?.id)
  const pared=interior(id)&&materias.find(m=>m.pared&&m.rumbo===h&&salaDe(m.nodo)===sala)
  const zona=cerca?'Estantería · '+materia.nombre:pared?sala.nombre+' · '+pared.nombre:(m0.zona??n.nombre)+(interior(id)?'':' · '+nombresRumbo[h/90])
  el('info').textContent=zona
  document.body.dataset.vista=id+'-'+h
  const next=n.salidas[h],revDir=(h+180)%360,prev=n.salidas[revDir]
  const salida=m0.salidas[h],reves=m0.salidas[revDir]
  const estanteDestino=next&&enEstante(next)
  const label=estanteDestino?'Acercarse a '+principal({nodo:next,rumbo:h}).nombre:materia?'Repaso de '+(materia.pared||materia.nombre):next?salida?.etiqueta??'Avanzar por el pasillo':n.bloqueos[h]||'Sin paso'
  el('photo').alt=zona+'. '+label
  el('go').innerHTML=arrow+'<span>'+label+'</span>'
  el('go').disabled=!materia&&!next
  el('back').disabled=!prev||reves?.atras===false
  const back=reves?(typeof reves.atras==='string'?reves.atras:sala?(reves.etiqueta??'Avanzar por el pasillo'):'Retroceder'):(m0.atras??(sala?'Avanzar por el pasillo':'Retroceder'))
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
      const enEntrada=id===sala?.entrada&&h===frenteDe(sala)
      for(const m of materias.filter(m=>m.pared&&salaDe(m.nodo)===sala))
        if(enEntrada)pin(...(m.atajo??[m.rumbo===270?8:92,50]),m.pared,m.accion)
        else pin(m.rumbo===270?8:92,50,m.pared,m.rumbo===270?'girarIzq':'girarDer')
    }
  }
  for(const m of disponibles(p))pin(...m.pin,m.nombre,m.accion)
  if(!materia&&!el('go').disabled&&!estanteDestino)pin(50,id===sala?.entrada?56:68,label,'avanzar')
  for(const nav of plano.pines.filter(nav=>nav.nodo===id&&nav.rumbo===h))
    pin(...nav.pin,nav.texto,nav.accion)
  if(id===sala?.entrada&&h===frenteDe(sala)){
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
  const cerca=enEstante(pose.nodo)&&!!elegida
  if(cerca&&action.startsWith('girar')){
    const otra=vecino(pose,action==='girarIzq'?-1:1)
    if(otra)enfocar(otra)
    return
  }
  if(!cerca){
    const objetivo=materias.find(m=>m.accion===action&&(m.nodo!==pose.nodo||m.rumbo!==pose.rumbo))
    if(objetivo)return enfocar(objetivo)
  }
  const destino=action==='avanzar'||action===elegida?.accion?elegida:materias.find(m=>m.accion===action)
  if(destino){location.href=destino.href;return}
  const turn=action.startsWith('girar')
  const sala=salaDe(pose.nodo)
  const classroomTurn=turn&&!!sala
  if(classroomTurn&&((action==='girarDer'?pose.rumbo+90:pose.rumbo+270)%360)===puertas.get(sala?.id))return
  const r=resolver(e,pose,action)
  // Al cambiar de pared desde un primer plano, recuperar la vista general.
  if(classroomTurn&&r.destino)r.destino.nodo=sala.entrada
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
    if(cerca&&action==='retroceder'){
      const alias=aliasDe(sala?.entrada)
      history.replaceState(null,'',alias?'#'+alias:location.pathname+location.search)
    }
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
  nombre:grupo[0].cursoNombre,marca:grupo[0].cursoNombre.split(' ')[0],
  escena:(alias=>alias?'#'+alias:undefined)(aliasDe(salaDe(grupo[0].nodo)?.entrada)),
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
