(() => {
 const unidades={cifras:Mat5Reino,mina:Mat5Mina,volcan:Mat5Volcan,templo:Mat5Isla,ciudad:Mat5Ciudad,puerto:Mat5Puerto,barco:Mat5Barco}
 function montar(host,{alCompletar=()=>{},alNavegar=()=>{},alCambiarMision=()=>{},alAprobar=()=>{},completadas:iniciales=[],misiones:inicialesMisiones={}}={}){
  const root=document.createElement('section')
  root.className='arch08'
  host.replaceChildren(root)
  const barra=document.createElement('nav'),panel=document.createElement('div')
  barra.className='ruta08';barra.setAttribute('aria-label','Rutas del archipiélago')
  panel.className='escena08';root.append(barra,panel)
  let limpiar,origen,anterior='mapa',cerrado=false,teoriaCtrl=null
  const completadas=new Set(Array.isArray(iniciales)?iniciales:[])
  const misiones=inicialesMisiones&&typeof inicialesMisiones==='object'&&!Array.isArray(inicialesMisiones)
   ?{...inicialesMisiones}:{}
  const visitadas=new Set()
  function boton(texto,id){
   const b=document.createElement('button')
   b.textContent=texto;b.type='button';b.dataset.ruta=id;b.onclick=()=>abrir(id)
   barra.append(b)
   return b
  }
  function estadoMision(id){
   const e=misiones[id]
   return e&&typeof e==='object'?{v:Number.isInteger(e.v)?e.v:0,a:!!e.a}:{v:0,a:false}
  }
  function cambiarMision(id,nuevo){
   misiones[id]={v:nuevo.v,a:!!nuevo.a}
   alCambiarMision(id,{v:nuevo.v,a:!!nuevo.a})
  }
  function montarConTeoria(id,dest,montarUnidad){
   const panelTeoria=document.createElement('section')
   panelTeoria.className='teoria';panelTeoria.id='teoria-'+id
   panelTeoria.setAttribute('aria-label','Cuaderno de apuntes')
   panelTeoria.hidden=true
   const practica=document.createElement('div')
   practica.className='practica08'
   panel.replaceChildren(panelTeoria,practica)
   if(globalThis.Mat5Teoria&&typeof Mat5Teoria.pintar==='function')Mat5Teoria.pintar(panelTeoria,id)
   else panelTeoria.innerHTML='<h2>'+dest.nombre+'</h2><p>Apuntes de la isla.</p><button type="button" class="practicar">Volver a practicar</button>'
   const cerrarUnidad=montarUnidad(practica)
   let abierta=false,focoPrevio=null
   const botonTeoria=document.createElement('button')
   botonTeoria.type='button';botonTeoria.dataset.teoria=id
   botonTeoria.textContent='Cuaderno'
   botonTeoria.setAttribute('aria-controls','teoria-'+id)
   botonTeoria.setAttribute('aria-expanded','false')
   function actualizarBoton(){
    botonTeoria.textContent=abierta?'Volver a practicar':'Cuaderno'
    botonTeoria.setAttribute('aria-expanded',String(abierta))
   }
   function focoTeoria(){
    panelTeoria.querySelector('.practicar')?.focus({preventScroll:true})
   }
   function abrirTeoria(){
    if(abierta)return
    abierta=true
    const activo=typeof document!=='undefined'?document.activeElement:null
    focoPrevio=activo&&typeof root.contains==='function'&&root.contains(activo)&&!activo.closest?.('.teoria')
     ?activo:botonTeoria
    panelTeoria.hidden=false;practica.hidden=true
    actualizarBoton();focoTeoria()
   }
   function cerrarTeoria(){
    if(!abierta)return
    abierta=false
    panelTeoria.hidden=true;practica.hidden=false
    actualizarBoton()
    const destino=focoPrevio&&focoPrevio.isConnected!==false?focoPrevio:botonTeoria
    destino?.focus({preventScroll:true})
   }
   botonTeoria.onclick=()=>abierta?cerrarTeoria():abrirTeoria()
   barra.append(botonTeoria)
   const cerrarBtn=panelTeoria.querySelector('.practicar')
   if(cerrarBtn)cerrarBtn.onclick=()=>cerrarTeoria()
   teoriaCtrl={abierta:()=>abierta,abrir:abrirTeoria,cerrar:cerrarTeoria,foco:focoTeoria}
   if(!visitadas.has(id)){visitadas.add(id);abrirTeoria()}
   return {limpiar:()=>{cerrarUnidad?.();panelTeoria.remove?.();practica.remove?.()}}
  }
  function abrir(ruta='mapa',enfocar=true){
   if(cerrado)throw Error('Mapa desmontado')
   const mision=ruta.startsWith('mision/'),id=mision?ruta.slice(7):ruta
   if(mision?!Object.hasOwn(Mat5Misiones.misiones,id):id!=='mapa'&&!Object.hasOwn(unidades,id))throw RangeError('Destino desconocido')
   limpiar?.();limpiar=null;teoriaCtrl=null
   barra.replaceChildren()
   const dest=Mat5Mapa.destinos.find(d=>d.id===id)
   if(id==='mapa'){
    origen=null;barra.hidden=true
    limpiar=Mat5Mapa.montar(panel,d=>abrir(d.id))
    panel.querySelectorAll('button').forEach((b,i)=>{
     const k=Mat5Mapa.destinos[i].id
     b.dataset.isla=k
     if(completadas.has(k)){b.textContent+=' ✓';b.setAttribute('aria-label',b.textContent.slice(0,-2)+', misión completada')}
    })
   }else{
    barra.hidden=false
    boton('Mapa','mapa')
    if(id==='barco'){
     if(anterior!=='barco'&&anterior!=='mapa')origen=anterior
     if(origen)boton('Regresar a la isla',origen.split('/').pop())
    }else{
     boton('Barco','barco')
     if(mision)boton('Talleres',id)
     else boton('Misión final'+(completadas.has(id)?' ✓':''),'mision/'+id)
    }
    const label=document.createElement('strong');label.textContent=dest.nombre
    if(mision){
     const estado=estadoMision(id)
     limpiar=Mat5Misiones.montar(panel,id,(clave,sinAyuda)=>{
      completadas.add(clave);alCompletar(clave,sinAyuda)
     },{
      variante:estado.v,
      ayuda:estado.a,
      alCambiarEstado:nuevo=>cambiarMision(id,nuevo)
     })
     barra.prepend(label)
    }else{
     const resultado=montarConTeoria(id,dest,practica=>id==='barco'
      ?unidades[id].montar(practica,Math.random,{alAprobar:()=>alAprobar('barco')})
      :unidades[id].montar(practica))
     limpiar=resultado.limpiar
     barra.prepend(label)
    }
    if(enfocar){
     if(teoriaCtrl&&teoriaCtrl.abierta())teoriaCtrl.foco()
     else if(mision)(panel.querySelector('input:not([type=hidden])')||panel.querySelector('button'))?.focus({preventScroll:true})
     else panel.querySelector('nav button,input:not([type=hidden])')?.focus({preventScroll:true})
     root.scrollIntoView?.({block:'start'})
    }
    anterior=ruta;alNavegar(ruta)
    return
   }
   if(enfocar){
    const previo=anterior.split('/').pop()
    const destino=panel.querySelector('[data-isla="'+previo+'"]')||panel.querySelector('input:not([type=hidden])')
    const foco=destino||panel.querySelector('button')
    foco?.focus({preventScroll:true});root.scrollIntoView?.({block:'start'})
   }
   anterior=ruta;alNavegar(ruta)
  }
  // Delegación local. Cada taller mantiene su propia lógica de corrección.
  function reaccion(e){
   if(anterior.startsWith('mision/'))return
   const el=e.target.closest('button'),clave=el?.dataset.id||el?.dataset.a
   const atlas=panel.querySelector('.atlas')
   if(!atlas)return
   if(e.type==='submit'){
    const mensaje=Array.from(panel.querySelectorAll('output,.reto h3,.panel h3')).map(n=>n.textContent).join(' ')
    atlas.dataset.gesto=/¡correcto|bien hecho|resuelto|terminado/i.test(mensaje)?'bien':'pensar'
   }else if(el){
    const gesto=clave==='pista'||clave==='ayuda'?'pista':anterior==='barco'&&clave==='2'?'fallo':clave==='nuevo'||clave==='otro'?'sorpresa':clave==='sol'||clave==='mostrar'?'mapa':null
    if(gesto)atlas.dataset.gesto=gesto
    else if(el.closest('nav'))delete atlas.dataset.gesto
   }
  }
  function teclado(e){
   if(e.key==='Escape'&&teoriaCtrl&&teoriaCtrl.abierta()){e.preventDefault();teoriaCtrl.cerrar()}
  }
  panel.addEventListener('click',reaccion);panel.addEventListener('submit',reaccion)
  root.addEventListener('keydown',teclado)
  abrir('mapa',false)
  return {abrir,desmontar(){
   if(cerrado)return
   cerrado=true;limpiar?.();panel.removeEventListener('click',reaccion);panel.removeEventListener('submit',reaccion);root.removeEventListener('keydown',teclado);root.remove()
  }}
 }
 globalThis.Mat5Archipielago={montar}
})()
