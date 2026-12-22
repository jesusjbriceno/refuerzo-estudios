Materia.iniciar = function (escenario, contexto) {
  'use strict'
  const banco = contexto.datos('banco')
  // Solo los textos de literatura se interpolan en marcado local.
  // R3-004 de L28: escapar también las comillas, para que un texto del banco
  // con «"» o «'» se vea como texto y no abra ni cierre marcado.
  const escapar = texto => typeof texto === 'string'
    ? texto.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
      .replaceAll('"','&quot;').replaceAll("'",'&#39;')
    : texto
  // R2-002 de L28: cada tipo de fila del banco se lee con un lector propio que
  // nombra sus campos; nada se consume por índices posicionales sueltos.
  const conCampos = campos => fila => Object.fromEntries(campos.map((campo,i)=>[campo,fila[i]]))
  const leerAutor = conCampos(['firma','nombre','epoca','obra','genero','detalle','reto'])
  const leerEpoca = conCampos(['fecha','nombre','titulo','escena','clave','obra'])
  const leerFragmento = conCampos(['correcta','fragmento','motivo'])
  const leerPar = conCampos(['ejemplo','concepto','pista','razon'])
  const leerCaso = fila => ({ nombre:fila[0], teoria:fila[1], pares:fila.slice(2).map(leerPar) })
  // R2-003 de L26: qué piezas pueden retirarse durante la clasificación se
  // deduce del rol con nombre de cada pieza y no de la cadena mágica
  // «pre raiz suf»: solo en una palabra con prefijo y sufijo alrededor de la
  // raíz (tres piezas que empiezan por el prefijo) puede probarse a retirar
  // un afijo «pre» o «suf»; la raíz nunca se retira.
  function leerReto (fila) {
    const [pista, objetivo, cadenaRoles, tipo, ayuda, razon, extras] = fila
    const roles = cadenaRoles.split(' ')
    return {
      pista, objetivo, tipo, ayuda, razon, extras,
      roles,
      retirables: roles.length===3 && roles[0]==='pre' ? ['pre','suf'] : [],
    }
  }
  // R2-004 de L28: el umbral de superación de la carta, en una constante con
  // nombre (la plantilla habla de «al menos seis» de los fragmentos del banco).
  const UMBRAL_CARTA = 6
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
    const autores = banco.plumas.autores.map(fila => leerAutor(fila.map(escapar)))
    const nav = raiz.querySelector('nav')
    const panel = raiz.querySelector('article')
    const modo = raiz.querySelector('#modo')
    let ronda = [], puntos = 0, intento = false, resuelto = false
    autores.forEach(({firma}, i) => {
      const b = document.createElement('button')
      // Retrato i de autores.jpg: lámina 3×3 en el mismo orden que banco.plumas.autores.
      b.innerHTML = '<i aria-hidden="true"></i>' + firma
      b.firstChild.style.backgroundPosition = (i % 3) * 50 + '% ' + Math.floor(i / 3) * 50 + '%'
      b.onclick = () => elegir(i)
      nav.append(b)
    })
    function marcar(i) {
      Array.from(nav.children).forEach((b,j) => b.setAttribute('aria-pressed',String(i===j)))
    }
    function elegir(i) {
      if (resuelto) return
      marcar(i)
      const {nombre,epoca,obra,genero,detalle} = autores[i]
      if (ronda.length && i !== ronda[0]) {
        intento = true
        const pista = autores[ronda[0]]
        panel.querySelector('p').textContent = 'Prueba otra vez. La pista apunta a ' + pista.epoca + ' · ' + pista.genero + '.'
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
      panel.innerHTML = '<small>PISTA '+(autores.length+1-ronda.length)+' / '+autores.length+' · RECREACIÓN</small><h2>¿Quién firma?</h2><blockquote>'+autores[ronda[0]].reto+'</blockquote><p>Elige un autor de la galería.</p>'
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
    const epocas = banco.carta.epocas.map(fila => leerEpoca(fila.map(escapar)))
    const casos = banco.carta.casos.map(fila => leerFragmento(fila.map(escapar)))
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
      const {nombre,titulo,escena,clave} = epocas[i]
      texto(nombre,escena.replaceAll('|',''))
      nota.innerHTML = '<small>EN QUÉ FIJARTE</small><h2>'+titulo+'</h2><p>'+clave+'</p>'
      accion('Subrayar la pista y ver la obra',()=>{
        texto(nombre,escena.replace(/\|(.+?)\|/,'<mark>$1</mark>'))
        nota.lastChild.remove()
        const p = document.createElement('p')
        // La obra se lee cruda del banco: va en textContent, no se interpola.
        p.textContent = leerEpoca(banco.carta.epocas[i]).obra
        nota.append(p)
      })
    }
    function pregunta() {
      respondido = false
      seleccionar(-1)
      if (indice === casos.length) {
        if (puntos >= UMBRAL_CARTA) aprobar()
        else contexto.anunciar('Repite la ronda para alcanzar seis aciertos.')
        texto('RESULTADO',puntos+' de '+casos.length+' aciertos')
        nota.innerHTML = '<h2>¿Qué pistas has usado?</h2><p>En el Realismo, busca el retrato social. En el Naturalismo, fíjate en cómo el medio o la herencia explican la conducta.</p>'
        accion('Otra ronda', iniciar).focus()
        return
      }
      texto('FRAGMENTO '+(indice+1)+' / '+casos.length,casos[indice].fragmento)
      nota.innerHTML = '<h2>¿A qué corriente se acerca más?</h2><p>Elige una de las cuatro corrientes de arriba.</p>'
      nav.firstChild.focus()
    }
    function elegir(i) {
      if (indice < 0) return leer(i)
      if (respondido || indice >= casos.length) return
      respondido = true
      const {correcta,motivo} = casos[indice]
      seleccionar(correcta)
      if (i===correcta) puntos++
      nota.innerHTML = '<small>'+(i===correcta?'¡ACIERTO!':'HAS ELEGIDO '+epocas[i].nombre)+'</small><h2>'+epocas[correcta].nombre+'</h2><p>'+motivo+'</p>'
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
    epocas.forEach(({fecha,nombre},i)=>{
      const b = document.createElement('button')
      b.innerHTML = '<small>'+fecha+'</small>'+nombre
      b.onclick = ()=>elegir(i)
      nav.append(b)
    })
    leer(0)
  }

  function taller(raiz, aprobar) {
    const tipos = banco.taller.tipos
    const retos = banco.taller.retos.map(leerReto)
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
      const reto = retos[numero]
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
          // R2-003 de L26: se retira por nombre de rol (afijo «pre» o «suf»),
          // no por posición.
          b.disabled = fase==='resuelto' || !reto.retirables.includes(reto.roles[pos])
          b.classList.add(reto.roles[pos])
          const etiqueta = document.createElement('span')
          etiqueta.textContent = nombres[reto.roles[pos]]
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
      const {pista,objetivo,extras} = retos[numero]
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
      $('mensaje').textContent = retos[numero].ayuda
    }
    $('verificar').onclick = ()=>{
      if (fase!=='montar') return
      const reto = retos[numero]
      const propuesta = seleccion.map(i=>piezas[i]).join(':')
      if (propuesta!==reto.objetivo) {
        limpio = false
        $('mensaje').textContent = 'Revisa «'+propuesta.replaceAll(':','')+'». '+reto.ayuda
        return
      }
      fase = 'clasificar'
      pintar()
      for (const b of $('tipos').children) b.disabled = false
      $('mensaje').textContent = reto.retirables.length?'Pulsa el prefijo o el sufijo para probar sin él. Después clasifica la palabra completa.':'¡Bien! Ahora elige el tipo de palabra.'
      $('tipos').firstChild.focus()
    }
    function clasificar(i) {
      if (fase!=='clasificar') return
      const {roles,tipo,razon,retirables} = retos[numero]
      if (i!==tipo) {
        limpio = false
        $('tipos').children[i].disabled = true
        $('mensaje').textContent = retirables.length?'Prueba a eliminar solo el prefijo y después solo el sufijo. ¿Hay un paso intermedio válido?':'Revisa las etiquetas. Cuenta las bases y distingue flexión de derivación.'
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
    const casos = banco.hilos.casos.map(leerCaso)
    const porId = id => raiz.querySelector('#'+id)
    const izquierda = porId('ejemplos')
    const derecha = porId('conceptos')
    const estado = porId('respuesta')
    const avanzar = porId('avanzar')
    const pista = porId('pista-hilos')
    const svg = raiz.querySelector('svg')
    const colores = ['#942033','#143f84','#005547']
    // Apoyos por ejemplo: pista pedida o emparejamiento fallido. Las conexiones
    // sin apoyo suman punto (R2-003 de L28).
    let ronda = 0, puntos = 0, elegido, orden, unidos, conApoyo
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
      if (i!==null) estado.textContent = '¿Con qué concepto unirías «'+casos[ronda].pares[i].ejemplo+'»?'
    }
    function conectar(i) {
      if (elegido===null) {
        estado.textContent = 'Selecciona primero un ejemplo de la izquierda.'
        return
      }
      if (i!==elegido) {
        conApoyo.add(elegido)
        estado.textContent = 'Revisa la conexión. '+casos[ronda].pares[elegido].pista
        return
      }
      if (!conApoyo.has(i)) puntos++
      unidos.add(i)
      for(const b of [izquierda.children[i],derecha.children[orden.indexOf(i)]]) {
        b.disabled = true
        b.style.setProperty('--hilo',colores[i])
        b.textContent = '✓ '+(i+1)+' · '+b.textContent
      }
      const {ejemplo,concepto,razon} = casos[ronda].pares[i]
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
      const caso = casos[ronda]
      porId('titulo').textContent = caso.nombre
      porId('teoria').textContent = caso.teoria
      porId('marcador').textContent = 'CASO '+(ronda+1)+' / '+casos.length
      estado.textContent = 'Cada conexión sin pistas ni errores suma un punto.'
      avanzar.hidden = true
      avanzar.textContent = 'Otro caso →'
      pista.hidden = false
      unidos = new Set()
      conApoyo = new Set()
      orden = [0,1,2]
      for(let i=2;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1))
        ;[orden[i],orden[j]] = [orden[j],orden[i]]
      }
      izquierda.replaceChildren(...caso.pares.map(({ejemplo},i)=>tarjeta(ejemplo,()=>elegir(i))))
      derecha.replaceChildren(...orden.map(i=>tarjeta(caso.pares[i].concepto,()=>conectar(i))))
      elegir(null)
      dibujar()
    }
    pista.onclick = ()=>{
      conApoyo.add(elegido)
      estado.textContent = casos[ronda].pares[elegido].pista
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
