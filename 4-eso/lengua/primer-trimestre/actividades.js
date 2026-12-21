Materia.iniciar = function (escenario, contexto) {
  'use strict'
  const banco = contexto.datos('banco')
  // Solo los textos de literatura se interpolan en marcado local.
  const escapar = texto => typeof texto === 'string'
    ? texto.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    : texto
  const salas = { plumas, carta, taller, hilos }
  const menu = escenario.querySelector('.lengua-salas')
  const espacios = escenario.querySelector('.lengua-espacios')
  const montadas = new Map()
  const activar = id => {
    for (const [clave, panel] of montadas) panel.hidden = clave !== id
    if (!montadas.has(id)) {
      const panel = document.createElement('div')
      panel.className = 'lengua-' + id
      panel.append(contexto.plantilla(id))
      espacios.append(panel)
      montadas.set(id, panel)
      salas[id](panel, () => {
        contexto.marcarAprobada(id)
        contexto.anunciar('Actividad superada: ' + contexto.actividades.find(a => a.id === id).titulo)
      })
    }
    for (const boton of menu.children) {
      if (boton.dataset.sala === id) boton.setAttribute('aria-current','true')
      else boton.removeAttribute('aria-current')
    }
  }
  for (const {id,titulo} of contexto.actividades) {
    const boton = document.createElement('button')
    boton.type = 'button'
    boton.dataset.sala = id
    boton.textContent = titulo
    boton.onclick = () => {
      activar(id)
      contexto.guardarEstado({salaActual:id})
      contexto.anunciar(titulo)
    }
    menu.append(boton)
  }
  const guardada = contexto.leerEstado()?.salaActual
  activar(contexto.actividades.some(a => a.id === guardada) ? guardada : contexto.actividades[0].id)

  function plumas(raiz, aprobar) {
    const autores = banco.plumas.autores.map(fila => fila.map(escapar))
    const nav = raiz.querySelector('nav')
    const panel = raiz.querySelector('article')
    const modo = raiz.querySelector('#modo')
    let ronda = [], puntos = 0, intento = false, resuelto = false
    autores.forEach(([nombre], i) => {
      const b = document.createElement('button')
      b.innerHTML = '<i aria-hidden="true">' + nombre[0] + '</i>' + nombre
      b.onclick = () => elegir(i)
      nav.append(b)
    })
    function marcar(i) {
      Array.from(nav.children).forEach((b,j) => b.setAttribute('aria-pressed',String(i===j)))
    }
    function elegir(i) {
      if (resuelto) return
      marcar(i)
      const [,nombre,epoca,obra,genero,detalle] = autores[i]
      if (ronda.length && i !== ronda[0]) {
        intento = true
        panel.querySelector('p').textContent = 'Prueba otra vez. La pista apunta a ' + autores[ronda[0]][2] + ' · ' + autores[ronda[0]][4] + '.'
        return
      }
      resuelto = ronda.length > 0
      if (resuelto && !intento) puntos++
      panel.innerHTML = '<small>' + (resuelto?'¡ACIERTO! · ':'') + epoca + '</small><h2>'+nombre+'</h2><blockquote>'+obra+'</blockquote><b>'+genero+'</b><p>'+detalle+'</p>'
      if (resuelto) {
        const seguir = document.createElement('button')
        seguir.textContent = ronda.length===1?'Ver resultado':'Siguiente pista →'
        seguir.onclick = () => { ronda.shift(); preguntar() }
        panel.append(seguir)
        seguir.focus()
      }
    }
    function preguntar() {
      intento = resuelto = false
      marcar(-1)
      if (!ronda.length) {
        aprobar()
        panel.innerHTML = '<h2>'+puntos+' de '+autores.length+' a la primera</h2>Has identificado todas las firmas. Vuelve a las fichas para repasar las obras.'
        modo.focus()
        return
      }
      panel.innerHTML = '<small>PISTA '+(autores.length+1-ronda.length)+' / '+autores.length+' · RECREACIÓN</small><h2>¿Quién firma?</h2><blockquote>'+autores[ronda[0]][6]+'</blockquote><p>Elige un autor de la galería.</p>'
      nav.firstChild.focus()
    }
    modo.onclick = () => {
      if (modo.dataset.juego) {
        delete modo.dataset.juego
        modo.textContent = 'Jugar a «¿Quién firma?»'
        ronda = []
        resuelto = false
        elegir(0)
        return
      }
      modo.dataset.juego = '1'
      modo.textContent = 'Volver a las fichas'
      puntos = 0
      ronda = autores.map((_,i)=>i)
      for(let i=ronda.length-1;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1))
        ;[ronda[i],ronda[j]] = [ronda[j],ronda[i]]
      }
      preguntar()
    }
    elegir(0)
  }

  function carta(raiz, aprobar) {
    const epocas = banco.carta.epocas.map(fila => fila.map(escapar))
    const casos = banco.carta.casos.map(fila => fila.map(escapar))
    const nav = raiz.querySelector('nav')
    const papel = raiz.querySelector('article')
    const nota = raiz.querySelector('aside')
    const reto = raiz.querySelector('#reto')
    let actual = 0, indice = -1, puntos = 0, respondido = false
    function texto(rotulo, fragmento) {
      papel.innerHTML = '<small>'+rotulo+'</small><blockquote>'+fragmento.replaceAll('\n','<br>')+'</blockquote>'
    }
    function accion(titulo, ejecutar) {
      const b = document.createElement('button')
      b.textContent = titulo
      b.onclick = ejecutar
      nota.append(b)
      return b
    }
    function seleccionar(i) {
      Array.from(nav.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
    }
    function leer(i) {
      actual = i
      seleccionar(i)
      const [,nombre,titulo,escena,clave,obra] = epocas[i]
      texto(nombre,escena.replaceAll('|',''))
      nota.innerHTML = '<small>EN QUÉ FIJARTE</small><h2>'+titulo+'</h2><p>'+clave+'</p>'
      accion('Subrayar la pista y ver la obra',()=>{
        texto(nombre,escena.replace(/\|(.+?)\|/,'<mark>$1</mark>'))
        nota.lastChild.remove()
        const p = document.createElement('p')
        p.textContent = banco.carta.epocas[i][5]
        nota.append(p)
      })
    }
    function pregunta() {
      respondido = false
      seleccionar(-1)
      if (indice === casos.length) {
        if (puntos >= 6) aprobar()
        else contexto.anunciar('Repite la ronda para alcanzar seis aciertos.')
        texto('RESULTADO',puntos+' de '+casos.length+' aciertos')
        nota.innerHTML = '<h2>¿Qué pistas has usado?</h2><p>En el Realismo, busca el retrato social. En el Naturalismo, fíjate en cómo el medio o la herencia explican la conducta.</p>'
        accion('Otra ronda', iniciar).focus()
        return
      }
      texto('FRAGMENTO '+(indice+1)+' / '+casos.length,casos[indice][1])
      nota.innerHTML = '<h2>¿A qué corriente se acerca más?</h2><p>Elige una de las cuatro corrientes de arriba.</p>'
      nav.firstChild.focus()
    }
    function elegir(i) {
      if (indice < 0) return leer(i)
      if (respondido || indice >= casos.length) return
      respondido = true
      const [correcta,,motivo] = casos[indice]
      seleccionar(correcta)
      if (i===correcta) puntos++
      nota.innerHTML = '<small>'+(i===correcta?'¡ACIERTO!':'HAS ELEGIDO '+epocas[i][1])+'</small><h2>'+epocas[correcta][1]+'</h2><p>'+motivo+'</p>'
      accion(indice===casos.length-1?'Ver resultado':'Siguiente →',()=>{indice++; pregunta()}).focus()
    }
    function iniciar() {
      indice = puntos = 0
      reto.textContent = 'Volver a la carta'
      pregunta()
    }
    reto.onclick = ()=>{
      if (indice<0) return iniciar()
      indice = -1
      reto.textContent = 'Jugar a identificar textos →'
      leer(actual)
    }
    epocas.forEach(([fecha,nombre],i)=>{
      const b = document.createElement('button')
      b.innerHTML = '<small>'+fecha+'</small>'+nombre
      b.onclick = ()=>elegir(i)
      nav.append(b)
    })
    leer(0)
  }

  function taller(raiz, aprobar) {
    const { tipos, retos } = banco.taller
    const $ = id => raiz.querySelector('#'+id)
    const nombres = {raiz:'Raíz',flex:'Flexión',pre:'Prefijo',suf:'Sufijo',base:'Base'}
    let numero = 0, puntos = 0, seleccion, piezas, fase, limpio
    function boton(texto, accion) {
      const b = document.createElement('button')
      b.textContent = texto
      b.onclick = accion
      return b
    }
    function pintar() {
      $('mesa').replaceChildren()
      $('banco').replaceChildren()
      const roles = retos[numero][2].split(' ')
      for (const i of [...seleccion,...piezas.map((_,j)=>j).filter(j=>!seleccion.includes(j))]) {
        const pos = seleccion.indexOf(i)
        const b = boton(piezas[i],()=>{
          if (fase==='clasificar') {
            const resto = seleccion.filter(j=>j!==i).map(j=>piezas[j]).join('')
            $('mensaje').textContent = 'Sin «'+piezas[i]+'» queda «'+resto+'». ¿Existe con un significado relacionado? Prueba también con el otro extremo.'
            return
          }
          if (fase!=='montar') return
          if (pos<0) seleccion.push(i)
          else seleccion.splice(pos,1)
          $('mensaje').textContent = seleccion.map(j=>piezas[j]).join('')
          pintar()
          raiz.querySelector('[data-id="'+i+'"]').focus()
        })
        b.dataset.id = i
        b.className = 'pieza'
        b.setAttribute('aria-label',(pos<0?'Añadir ':'Retirar ')+piezas[i])
        if (fase!=='montar') {
          if (pos<0) continue
          b.disabled = fase==='resuelto' || roles.length!==3 || roles[0]!=='pre' || pos===1
          b.classList.add(roles[pos])
          const etiqueta = document.createElement('span')
          etiqueta.textContent = nombres[roles[pos]]
          b.append(etiqueta)
          if (b.disabled) b.removeAttribute('aria-label')
          else b.setAttribute('aria-label','Probar sin '+piezas[i])
        }
        $(pos<0?'banco':'mesa').append(b)
      }
      $('verificar').disabled = fase!=='montar' || !seleccion.length
      $('ayuda').disabled = fase!=='montar'
    }
    function empezar() {
      const [pista,objetivo,,,,,extras] = retos[numero]
      fase = 'montar'
      limpio = true
      seleccion = []
      piezas = (objetivo+':'+extras).split(':')
      for(let i=piezas.length-1;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1))
        ;[piezas[i],piezas[j]] = [piezas[j],piezas[i]]
      }

      $('contador').textContent = 'RETO '+(numero+1)+' / '+retos.length
      $('pista-taller').textContent = pista
      $('mensaje').textContent = 'Forma la palabra y compruébala para desbloquear la clasificación.'
      $('siguiente').hidden = true
      $('tipos').replaceChildren(...tipos.map((tipo,i)=>{
        const b = boton(tipo,()=>clasificar(i))
        b.disabled = true
        return b
      }))
      pintar()
    }
    $('ayuda').onclick = ()=>{
      limpio = false
      $('mensaje').textContent = retos[numero][4]
    }
    $('verificar').onclick = ()=>{
      if (fase!=='montar') return
      const propuesta = seleccion.map(i=>piezas[i]).join(':')
      if (propuesta!==retos[numero][1]) {
        limpio = false
        $('mensaje').textContent = 'Revisa «'+propuesta.replaceAll(':','')+'». '+retos[numero][4]
        return
      }
      fase = 'clasificar'
      pintar()
      for (const b of $('tipos').children) b.disabled = false
      $('mensaje').textContent = retos[numero][2]==='pre raiz suf'?'Pulsa el prefijo o el sufijo para probar sin él. Después clasifica la palabra completa.':'¡Bien! Ahora elige el tipo de palabra.'
      $('tipos').firstChild.focus()
    }
    function clasificar(i) {
      if (fase!=='clasificar') return
      const [,,roles,tipo,,razon] = retos[numero]
      if (i!==tipo) {
        limpio = false
        $('tipos').children[i].disabled = true
        $('mensaje').textContent = roles==='pre raiz suf'?'Prueba a eliminar solo el prefijo y después solo el sufijo. ¿Hay un paso intermedio válido?':'Revisa las etiquetas. Cuenta las bases y distingue flexión de derivación.'
        return
      }
      fase = 'resuelto'
      pintar()
      if (limpio) puntos++
      for (const b of $('tipos').children) b.disabled = true
      $('mensaje').textContent = '¡Correcto! '+tipos[tipo]+'. '+razon
      const fin = numero===retos.length-1
      if (fin) {
        $('mensaje').textContent += '\n\n'+puntos+' de '+retos.length+' sin pistas ni errores.'
        aprobar()
      }
      $('siguiente').textContent = fin?'Repetir taller':'Siguiente reto →'
      $('siguiente').hidden = false
      $('siguiente').focus()
    }
    $('siguiente').onclick = ()=>{
      numero = (numero+1)%retos.length
      if (!numero) puntos = 0
      empezar()
      $('banco').firstChild.focus()
    }
    empezar()
  }

  function hilos(raiz, aprobar) {
    const { casos } = banco.hilos
    const porId = id => raiz.querySelector('#'+id)
    const izquierda = porId('ejemplos')
    const derecha = porId('conceptos')
    const estado = porId('respuesta')
    const avanzar = porId('avanzar')
    const pista = porId('pista-hilos')
    const svg = raiz.querySelector('svg')
    const colores = ['#942033','#143f84','#005547']
    let ronda = 0, puntos = 0, elegido, orden, unidos, ayudas
    function dibujar() {
      const marco = svg.getBoundingClientRect()
      svg.replaceChildren()
      for (const i of unidos) {
        const a = izquierda.children[i].getBoundingClientRect()
        const b = derecha.children[orden.indexOf(i)].getBoundingClientRect()
        const linea = document.createElementNS(svg.namespaceURI,'path')
        const x = a.right-marco.left-2, y = a.top+a.height/2-marco.top
        const u = b.left-marco.left+2, v = b.top+b.height/2-marco.top
        linea.setAttribute('d','M '+x+' '+y+' Q '+(x+u)/2+' '+((y+v)/2+12)+' '+u+' '+v)
        linea.setAttribute('fill','none')
        linea.setAttribute('stroke',colores[i])
        linea.setAttribute('stroke-width','4')
        svg.append(linea)
      }
    }
    function tarjeta(texto, accion) {
      const b = document.createElement('button')
      b.textContent = texto
      b.onclick = accion
      return b
    }
    function elegir(i) {
      elegido = i
      Array.from(izquierda.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
      pista.disabled = i===null
      if (i!==null) estado.textContent = '¿Con qué concepto unirías «'+casos[ronda][i+2][0]+'»?'
    }
    function conectar(i) {
      if (elegido===null) {
        estado.textContent = 'Selecciona primero un ejemplo de la izquierda.'
        return
      }
      if (i!==elegido) {
        ayudas.add(elegido)
        estado.textContent = 'Revisa la conexión. '+casos[ronda][elegido+2][2]
        return
      }
      if (!ayudas.has(i)) puntos++
      unidos.add(i)
      for(const b of [izquierda.children[i],derecha.children[orden.indexOf(i)]]) {
        b.disabled = true
        b.style.setProperty('--hilo',colores[i])
        b.textContent = '✓ '+(i+1)+' · '+b.textContent
      }
      const [ejemplo,concepto,,razon] = casos[ronda][i+2]
      estado.textContent = concepto+'. '+razon
      const apunte = document.createElement('li')
      apunte.textContent = ejemplo+' → '+concepto+'. '+razon
      porId('lista').append(apunte)
      elegir(null)
      dibujar()
      if (unidos.size===3) {
        avanzar.hidden = false
        pista.hidden = true
        if (ronda===casos.length-1) {
          aprobar()
          avanzar.textContent = 'Repetir tablero'
          porId('marcador').textContent = puntos+' de '+casos.length*3+' conexiones sin pistas ni errores'
          porId('libreta').open = true
        }
        avanzar.focus()
      } else izquierda.querySelector(':enabled').focus()
    }
    function cargar() {
      const [nombre,teoria,...pares] = casos[ronda]
      porId('titulo').textContent = nombre
      porId('teoria').textContent = teoria
      porId('marcador').textContent = 'CASO '+(ronda+1)+' / '+casos.length
      estado.textContent = 'Cada conexión sin pistas ni errores suma un punto.'
      avanzar.hidden = true
      avanzar.textContent = 'Otro caso →'
      pista.hidden = false
      unidos = new Set()
      ayudas = new Set()
      orden = [0,1,2]
      for(let i=2;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1))
        ;[orden[i],orden[j]] = [orden[j],orden[i]]
      }
      izquierda.replaceChildren(...pares.map(([texto],i)=>tarjeta(texto,()=>elegir(i))))
      derecha.replaceChildren(...orden.map(i=>tarjeta(pares[i][1],()=>conectar(i))))
      elegir(null)
      dibujar()
    }
    pista.onclick = ()=>{
      ayudas.add(elegido)
      estado.textContent = casos[ronda][elegido+2][2]
    }
    avanzar.onclick = ()=>{
      ronda = (ronda+1)%casos.length
      if (!ronda) {
        puntos = 0
        porId('lista').replaceChildren()
        porId('libreta').open = false
      }
      cargar()
      porId('titulo').focus()
    }
    cargar()
    new ResizeObserver(dibujar).observe(porId('tablero'))
  }

}
