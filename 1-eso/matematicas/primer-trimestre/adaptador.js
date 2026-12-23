// Adaptador del núcleo para La fábrica de números: conecta los eventos cdc-intento
// de las nueve máquinas con el progreso de la plataforma a través de Materia.iniciar.
// Regla de dominio: una máquina se supera con tres retos (nivel:índice) distintos
// acertados sin ayuda; Fichas y Criba, que tienen un solo ejercicio, con ese.
// El evento signos de la máquina de signos no puntúa por sí solo: la máquina se
// puntúa al acertar la fase magnitud. Los fallos no se marcan y un acierto
// conseguido nunca se pierde. Los recuentos parciales viven solo en memoria.
Materia.iniciar = function (escenario, contexto) {
  // Máquina → id de materia.json → retos distintos sin ayuda que necesita.
  const MAQUINAS = {
    ascensor: 3,
    fichas: 1,
    signos: 3,
    orden: 3,
    detector: 3,
    criba: 1,
    arbol: 3,
    paquetes: 3,
    ciclos: 3
  }
  const componente = escenario.querySelector('cdc-sala-enteros')
  const marcador = escenario.querySelector('.fabrica-marcador')
  if (!componente) throw Error('Falta el componente cdc-sala-enteros en el escenario')
  if (!marcador) throw Error('Falta el marcador .fabrica-marcador en el escenario')
  const titulo = id => contexto.actividades.find(a => a.id === id)?.titulo ?? id

  // Recuentos parciales: en memoria; se ponen a cero al cambiar el progreso.
  const retos = new Map()      // id → claves «nivel:indice» acertadas sin ayuda
  const aprobadas = new Set()
  let ultima = null            // Última máquina con intento
  let ultimoAyudado = false

  function actualizar() {
    const partes = ['Las máquinas se superan con tres retos distintos acertados sin pista; Fichas y Criba, con su único reto.']
    if (ultima) {
      const hechos = retos.get(ultima)?.size ?? 0
      partes.push(titulo(ultima) + ': ' + hechos + ' de ' + MAQUINAS[ultima] +
        (MAQUINAS[ultima] === 1 ? ' reto' : ' retos') + ' distintos sin pista.')
    }
    if (ultimoAyudado) partes.push('El último acierto usó pista y no cuenta para la regla.')
    if (ultima && aprobadas.has(ultima)) partes.push('«' + titulo(ultima) + '» está superada.')
    marcador.textContent = partes.join(' ')
  }

  function alIntento({detail}) {
    const {actividad, nivel = 1, indice = 0, acierto, ayuda} = detail ?? {}
    // La fase de magnitud completa el ejercicio de la máquina de signos.
    const id = actividad === 'magnitud' ? 'signos' : actividad
    if (!Object.hasOwn(MAQUINAS, id)) return
    ultima = id
    ultimoAyudado = false
    if (!acierto) { actualizar(); return }              // Los fallos no se marcan.
    if (ayuda) { ultimoAyudado = true; actualizar(); return } // Un acierto con pista no cuenta.
    if (actividad === 'signos') { actualizar(); return } // El evento signos por sí solo no puntúa.
    const clave = nivel + ':' + indice
    let hechos = retos.get(id)
    if (!hechos) retos.set(id, hechos = new Set())
    hechos.add(clave)                                   // Repetir el mismo índice no suma.
    if (!aprobadas.has(id) && hechos.size >= MAQUINAS[id]) {
      aprobadas.add(id)
      contexto.marcarAprobada(id)
      contexto.anunciar('Máquina «' + titulo(id) + '» superada.')
    }
    actualizar()
  }

  // Sala: el componente empieza en Enteros; el estado propio solo recuerda la sala.
  function botonesSala() {
    const nav = componente.querySelector('nav')
    return nav ? [...nav.querySelectorAll('button')] : []
  }
  function salaActual() {
    const activo = botonesSala().findIndex(b => b.getAttribute('aria-pressed') === 'true')
    return activo < 0 ? 0 : activo
  }
  let salaGuardada = null
  componente.addEventListener('click', () => {
    const sala = salaActual()
    if (sala !== salaGuardada) {
      salaGuardada = sala
      contexto.guardarEstado({sala})
    }
  })
  componente.addEventListener('cdc-intento', alIntento)

  // Estado guardado: solo se acepta {sala} dentro del rango; lo demás se ignora.
  const guardado = contexto.leerEstado()
  const salas = botonesSala().length
  const sala = guardado && typeof guardado === 'object' && !Array.isArray(guardado) &&
    Number.isInteger(guardado.sala) && guardado.sala >= 0 && guardado.sala < salas
    ? guardado.sala : 0
  if (sala > 0) botonesSala()[sala]?.click()
  salaGuardada = salaActual()

  // Recuperar o borrar el progreso vuelve a poner los recuentos a cero.
  contexto.alCambiarProgreso(() => {
    retos.clear()
    aprobadas.clear()
    ultimoAyudado = false
    actualizar()
  })
  actualizar()
}
