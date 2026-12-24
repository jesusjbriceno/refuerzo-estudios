(() => {
 const unidades={cifras:Mat5Reino,mina:Mat5Mina,volcan:Mat5Volcan,templo:Mat5Isla,ciudad:Mat5Ciudad,puerto:Mat5Puerto,barco:Mat5Barco}
 function montar(host,{alCompletar=()=>{},alNavegar=()=>{},completadas:iniciales=[]}={}){
  const root=document.createElement('section')
  root.className='arch08'
  host.replaceChildren(root)
  const barra=document.createElement('nav'),panel=document.createElement('div')
  barra.className='ruta08';barra.setAttribute('aria-label','Rutas del archipiélago')
  panel.className='escena08';root.append(barra,panel)
  let limpiar,origen,anterior='mapa',cerrado=false
  const completadas=new Set(Array.isArray(iniciales)?iniciales:[])
  function boton(texto,id){
   const b=document.createElement('button')
   b.textContent=texto;b.type='button';b.dataset.ruta=id;b.onclick=()=>abrir(id)
   barra.append(b)
  }
  function abrir(ruta='mapa',enfocar=true){
   if(cerrado)throw Error('Mapa desmontado')
   const mision=ruta.startsWith('mision/'),id=mision?ruta.slice(7):ruta
   if(mision?!Object.hasOwn(Mat5Misiones.misiones,id):id!=='mapa'&&!Object.hasOwn(unidades,id))throw RangeError('Destino desconocido')
   limpiar?.();barra.replaceChildren()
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
    const label=document.createElement('strong');label.textContent=dest.nombre;barra.prepend(label)
    limpiar=mision?Mat5Misiones.montar(panel,id,key=>{
     completadas.add(key);alCompletar(key)
    }):unidades[id].montar(panel)
   }
   if(enfocar){
    const previo=anterior.split('/').pop()
    const destino=panel.querySelector('[data-isla="'+previo+'"]')||panel.querySelector('input:not([type=hidden])')
    const foco=id==='mapa'?destino||panel.querySelector('button'):mision?destino:panel.querySelector('nav button')
    foco?.focus({preventScroll:true});root.scrollIntoView({block:'start'})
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
  panel.addEventListener('click',reaccion);panel.addEventListener('submit',reaccion)
  abrir('mapa',false)
  return {abrir,desmontar(){
   if(cerrado)return
   cerrado=true;limpiar?.();panel.removeEventListener('click',reaccion);panel.removeEventListener('submit',reaccion);root.remove()
  }}
 }
 globalThis.Mat5Archipielago={montar}
})()
