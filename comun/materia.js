// Arranque único de la experiencia de las materias que usan la API pública.
// Se carga antes que los scripts de la materia y no actúa si no definen Materia.iniciar.
(function(raiz){
  'use strict'
  const LIMITE_ESTADO=4096

  function claveEstado(entrega){
    if(!entrega||!entrega.curso||!entrega.id||!entrega.trimestre)
      throw Error('Entrega sin identificar')
    return ['caminodeclase',entrega.curso,entrega.id,entrega.trimestre,'estado'].join(':')
  }

  function crearEstado(almacen,clave,limite=LIMITE_ESTADO,avisar=texto=>console.warn(texto)){
    let disponible=true
    function leer(){
      if(!almacen||!disponible)return null
      let crudo
      try{crudo=almacen.getItem(clave)}
      catch{disponible=false;return null}
      if(crudo==null)return null
      try{return JSON.parse(crudo)}
      catch{return null}
    }
    function guardar(dato){
      if(!almacen){avisar('No se puede guardar el estado de la materia: almacenamiento no disponible.');return false}
      let texto
      try{texto=JSON.stringify(dato)}
      catch{
        avisar('No se puede guardar el estado de la materia: dato inválido.')
        return false
      }
      if(texto===undefined){avisar('No se puede guardar el estado de la materia: dato vacío.');return false}
      const tamano=typeof TextEncoder!=='undefined'?new TextEncoder().encode(texto).length:texto.length
      if(tamano>limite){
        avisar('El estado de la materia supera '+Math.round(limite/1024)+' KB y no se guarda.')
        return false
      }
      if(!disponible){avisar('No se puede guardar el estado de la materia: almacenamiento no disponible.');return false}
      try{almacen.setItem(clave,texto);return true}
      catch{
        avisar('No se puede guardar el estado de la materia: almacenamiento no disponible.')
        return false
      }
    }
    return {leer,guardar}
  }

  function leerManifiesto(documento){
    const bloque=documento.getElementById('materia')
    if(!bloque)throw Error('Falta el bloque de materia.json en la página')
    let dato
    try{dato=JSON.parse(bloque.textContent)}
    catch{throw Error('El bloque de materia.json no es un JSON válido')}
    if(!dato||!Array.isArray(dato.actividades)||!dato.actividades.length)
      throw Error('materia.json necesita al menos una actividad')
    return dato
  }

  function leerDatos(documento,nombre,entrega){
    const declarados=entrega?(Array.isArray(entrega.datos)?entrega.datos:[]):null
    const bloque=documento.getElementById('datos-'+nombre)
    if(declarados?!declarados.includes(nombre):!bloque)
      throw Error('Datos no declarados en el catálogo: '+nombre)
    if(!bloque)throw Error('Faltan los datos incrustados de «'+nombre+'»')
    try{return JSON.parse(bloque.textContent)}
    catch{throw Error('Los datos «'+nombre+'» no son un JSON válido')}
  }

  function plantillaActividad(documento,id){
    const plantilla=[...documento.querySelectorAll('template[data-actividad]')]
      .find(nodo=>nodo.getAttribute('data-actividad')===id)
    if(!plantilla)throw Error('Falta la plantilla de la actividad «'+id+'» en cuerpo.html')
    return plantilla.content.cloneNode(true)
  }

  function anunciar(documento,texto){
    const region=documento.getElementById('anuncios-materia')
    if(region)region.textContent=texto==null?'':String(texto)
  }

  function iniciarExperiencia({documento,Materia,entrega,Retos,Progreso,cuaderno,almacen,avisar}){
    const manifiesto=leerManifiesto(documento)
    const actividades=manifiesto.actividades.map(actividad=>({...actividad}))
    const escenario=documento.querySelector('.escenario')
    if(!escenario)throw Error('Falta el contenedor .escenario de la materia')
    const plantillaEscenario=documento.querySelector('template[data-escenario]')
    if(plantillaEscenario)escenario.replaceChildren(plantillaEscenario.content.cloneNode(true))
    const retos=new Retos(actividades.map(actividad=>actividad.id))
    const progreso=new Progreso(entrega,retos)
    const estado=crearEstado(almacen,claveEstado(entrega),LIMITE_ESTADO,avisar)
    // Avisos de cambio de progreso: Recuperar, Borrar y «Repasar fallos» en la hoja del núcleo.
    // Cada oyente va aislado: si uno falla, los demás siguen y el flujo del núcleo no se corta.
    const oyentes=new Set()
    const avisarCambio=()=>{
      for(const oyente of oyentes)try{oyente()}
      catch(error){console.error('Error en un oyente de alCambiarProgreso:',error)}
    }
    const persistir=cuaderno(progreso,avisarCambio,()=>{})
    const contexto={
      actividades,
      datos(nombre){return leerDatos(documento,nombre,entrega)},
      plantilla(id){return plantillaActividad(documento,id)},
      anunciar(texto){anunciar(documento,texto)},
      leerEstado(){return estado.leer()},
      guardarEstado(dato){return estado.guardar(dato)},
      alCambiarProgreso(fn){
        if(typeof fn!=='function')throw Error('Necesita una función para alCambiarProgreso')
        oyentes.add(fn)
      },
      marcarAprobada(id,aprobada=true){
        if(!retos.ids.includes(id))throw Error('Actividad desconocida en materia.json: '+id)
        if(typeof aprobada!=='boolean')throw Error('Estado inválido para la actividad: '+id)
        retos.responder(id,aprobada)
        persistir(retos.ids.indexOf(id))
      },
      // Ids superados según el cuaderno, en el orden de materia.json. Es una copia.
      aprobadas(){return retos.ids.filter(id=>retos.has(id))},
      activar(id){
        if(!retos.ids.includes(id))throw Error('Actividad desconocida en materia.json: '+id)
        persistir.activar(id)
      }
    }
    Materia.iniciar(escenario,contexto)
  }

  const Materia={iniciar:null}
  if(typeof module!=='undefined'&&module.exports)
    module.exports={Materia,claveEstado,crearEstado,iniciarExperiencia}

  if(typeof window!=='undefined'&&typeof document!=='undefined'){
    window.Materia=window.Materia||Materia
    if(!('iniciar' in window.Materia))window.Materia.iniciar=null
    let iniciada=false
    function arrancar(){
      if(iniciada)return
      const api=window.Materia
      if(!api||typeof api.iniciar!=='function')return
      iniciada=true
      const entrega=typeof entregaActual!=='undefined'?entregaActual:null
      const RetosComun=typeof Retos!=='undefined'?Retos:null
      const ProgresoComun=typeof Progreso!=='undefined'?Progreso:null
      if(!RetosComun||!ProgresoComun||typeof cuaderno!=='function')
        throw Error('Faltan los scripts comunes de progreso o cuaderno')
      let almacen=null
      try{almacen=window.sessionStorage}catch{almacen=null}
      iniciarExperiencia({
        documento:document,
        Materia:api,
        entrega,
        Retos:RetosComun,
        Progreso:ProgresoComun,
        cuaderno,
        almacen,
        avisar:texto=>console.warn(texto)
      })
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arrancar)
    else arrancar()
  }
})(typeof globalThis!=='undefined'?globalThis:this)
