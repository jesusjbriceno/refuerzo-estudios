// Apuntes de teoría: hoja de cuaderno común y post-it que se consulta sin perder el ejercicio.
;(function(raiz){
  'use strict'
  const TEXTO=['titulo','idea','dibujo','regla','ejemplo','ojo','ahora','nota']
  const ROTULO='Ejemplo resuelto'

  function etiqueta(pagina,indice){
    if(pagina&&typeof pagina==='object'){
      if(typeof pagina.id==='string'&&pagina.id.trim())return '«'+pagina.id.trim()+'»'
      if(typeof pagina.titulo==='string'&&pagina.titulo.trim())return '«'+pagina.titulo.trim()+'»'
    }
    return indice==null?'desconocida':'#'+(indice+1)
  }

  function validar(pagina,indice){
    if(!pagina||typeof pagina!=='object'||Array.isArray(pagina))
      throw Error('Apuntes: la actividad '+etiqueta(pagina,indice)+' debe ser un objeto con sus apuntes')
    for(const campo of TEXTO)
      if(typeof pagina[campo]!=='string'||!pagina[campo].trim())
        throw Error('Apuntes: falta el campo «'+campo+'» en la actividad '+etiqueta(pagina,indice))
    if(!Array.isArray(pagina.pasos)||!pagina.pasos.length||
      pagina.pasos.some(paso=>typeof paso!=='string'||!paso.trim()))
      throw Error('Apuntes: falta el campo «pasos» en la actividad '+etiqueta(pagina,indice))
    if(pagina.rotuloEjemplo!==undefined&&
      (typeof pagina.rotuloEjemplo!=='string'||!pagina.rotuloEjemplo.trim()))
      throw Error('Apuntes: el campo «rotuloEjemplo» de la actividad '+etiqueta(pagina,indice)+' no es válido')
    return pagina
  }

  function hoja(pagina){
    const p=validar(pagina)
    const rotulo=p.rotuloEjemplo?p.rotuloEjemplo.trim():ROTULO
    return '<div class="apuntes-hoja">'+
      '<div class="apuntes-izquierda">'+
        '<h2 class="apuntes-titulo">'+p.titulo+'</h2>'+
        '<p class="apuntes-idea">'+p.idea+'</p>'+
        '<div class="apuntes-dibujo">'+p.dibujo+'</div>'+
        '<p class="apuntes-regla">'+p.regla+'</p>'+
      '</div>'+
      '<div class="apuntes-papel">'+
        '<small class="apuntes-rotulo">'+rotulo+'</small>'+
        '<h3 class="apuntes-ejemplo">'+p.ejemplo+'</h3>'+
        '<ol class="apuntes-pasos">'+p.pasos.map(paso=>'<li>'+paso+'</li>').join('')+'</ol>'+
        '<p class="apuntes-ojo"><b>¡Ojo!</b> '+p.ojo+'</p>'+
      '</div>'+
      '<p class="apuntes-ahora"><span><b>Ahora tú.</b> '+p.ahora+'</span></p>'+
    '</div>'
  }

  function nota(pagina){
    const p=validar(pagina)
    return '<aside class="apuntes-nota" aria-label="Post-it de apuntes">'+
      '<p class="apuntes-nota-texto">'+p.nota+'</p>'+
      '<button type="button" class="apuntes-ver" data-ver-apuntes>Ver apuntes</button>'+
    '</aside>'
  }

  function elemento(contenedor){
    if(typeof contenedor==='string'){
      if(typeof document==='undefined')return null
      return document.querySelector(contenedor)
    }
    return contenedor||null
  }

  function colocarHoja(contenedor,pagina){
    const el=elemento(contenedor)
    if(!el)throw Error('Apuntes: falta el contenedor de la hoja')
    el.innerHTML=hoja(pagina)
    return el
  }

  function colocarNota(contenedor,pagina){
    const el=elemento(contenedor)
    if(!el)throw Error('Apuntes: falta el contenedor del post-it')
    el.innerHTML=nota(pagina)
    const boton=el.querySelector('.apuntes-ver')
    if(boton)boton.addEventListener('click',()=>abrir(pagina,boton))
    return el
  }

  function conectar(contenedor,obtener){
    const el=elemento(contenedor)
    if(!el)throw Error('Apuntes: falta el contenedor para conectar los apuntes')
    el.addEventListener('click',evento=>{
      const boton=evento.target&&typeof evento.target.closest==='function'
        ?evento.target.closest('[data-ver-apuntes]'):null
      if(!boton||!el.contains(boton))return
      const pagina=typeof obtener==='function'?obtener(boton):obtener
      abrir(pagina,boton)
    })
    return el
  }

  function dialogoActual(){
    if(typeof document==='undefined')return null
    let dialogo=document.querySelector('dialog.apuntes-dialogo')
    if(dialogo)return dialogo
    dialogo=document.createElement('dialog')
    dialogo.className='apuntes-dialogo'
    dialogo.innerHTML='<header class="apuntes-dialogo-cabecera">'+
      '<p class="apuntes-sello">Apuntes de teoría</p>'+
      '<button type="button" class="apuntes-cerrar" aria-label="Cerrar los apuntes">×</button>'+
    '</header>'+
    '<div class="apuntes-dialogo-cuerpo" tabindex="0"></div>'
    dialogo.querySelector('.apuntes-cerrar').addEventListener('click',cerrar)
    dialogo.addEventListener('cancel',evento=>{evento.preventDefault();cerrar()})
    dialogo.addEventListener('close',devolverFoco)
    dialogo.addEventListener('click',evento=>{if(evento.target===dialogo)cerrar()})
    document.body.append(dialogo)
    return dialogo
  }

  function devolverFoco(){
    const dialogo=dialogoActual()
    const boton=dialogo&&dialogo.__apuntesBoton
    if(boton&&boton.isConnected&&typeof boton.focus==='function')boton.focus()
  }

  function abrir(pagina,boton){
    if(typeof document==='undefined')throw Error('Apuntes: no hay documento para abrir la hoja')
    validar(pagina)
    const dialogo=dialogoActual()
    dialogo.setAttribute('aria-label','Apuntes: '+pagina.titulo.replace(/<[^>]*>/g,''))
    const cuerpo=dialogo.querySelector('.apuntes-dialogo-cuerpo')
    cuerpo.innerHTML=hoja(pagina)
    dialogo.__apuntesBoton=boton||document.activeElement
    if(!dialogo.open){
      if(typeof dialogo.showModal==='function')dialogo.showModal()
      else dialogo.setAttribute('open','')
    }
    // Con el diálogo cerrado el navegador ignora el cambio y conservaría el desplazamiento anterior.
    cuerpo.scrollTop=0
    const cerrarBoton=dialogo.querySelector('.apuntes-cerrar')
    if(cerrarBoton)cerrarBoton.focus()
    return dialogo
  }

  function cerrar(){
    const dialogo=dialogoActual()
    if(!dialogo||!dialogo.open)return
    if(typeof dialogo.close==='function')dialogo.close()
    else dialogo.removeAttribute('open')
    devolverFoco()
  }

  const Apuntes={hoja,nota,abrir,cerrar,colocarHoja,colocarNota,conectar}
  if(typeof module!=='undefined'&&module.exports)module.exports=Apuntes
  if(typeof window!=='undefined')window.Apuntes=Apuntes
  raiz.Apuntes=Apuntes
})(typeof globalThis!=='undefined'?globalThis:this)
