// Adaptador del núcleo para Matemáticas de 1.º ESO: conecta los eventos cdc-intento
// de las máquinas y estaciones de cada tema con el progreso de la plataforma a través de Materia.iniciar.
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
    ciclos: 3,
    pizzeria: 3,
    muro: 3,
    mezclas: 3,
    balanza: 3,
    puzle: 3,
    mosaico: 3,
    encaje: 3,
    caja: 3,
    microscopio: 3,
    conversor: 3,
    reactor: 3,
    duplicacion: 3,
    'potencias-signos': 3,
    combinador: 3,
    cuadrados: 3,
    raices: 3,
    reparacion: 3
  }
  const componente = escenario.querySelector('cdc-sala-enteros')
  const raiz = escenario.querySelector('.fabrica-numeros')
  const marcador = escenario.querySelector('.fabrica-marcador')
  if (!raiz) throw Error('Falta la raíz .fabrica-numeros en el escenario')
  if (!componente) throw Error('Falta el componente cdc-sala-enteros en el escenario')
  if (!marcador) throw Error('Falta el marcador .fabrica-marcador en el escenario')
  const titulo = id => contexto.actividades.find(a => a.id === id)?.titulo ?? id

  // Recuentos parciales: en memoria; se ponen a cero al cambiar el progreso.
  const retos = new Map()      // id → claves «nivel:indice» acertadas sin ayuda
  const aprobadas = new Set()
  let ultima = null            // Última máquina con intento
  let ultimoAyudado = false

  const temas = window.CdcTemas.montar(raiz)

  function actualizar() {
    const partes = [temas.actual() === 0
      ? 'Las máquinas se superan con tres retos distintos acertados sin pista; Fichas y Criba, con su único reto.'
      : 'Las estaciones se superan con tres retos distintos acertados sin pista.']
    if (ultima) {
      const hechos = retos.get(ultima)?.size ?? 0
      partes.push(titulo(ultima) + ': ' + hechos + ' de ' + MAQUINAS[ultima] +
        (MAQUINAS[ultima] === 1 ? ' reto' : ' retos') + ' distintos sin pista.')
    }
    if (ultimoAyudado) partes.push('El último acierto usó pista y no cuenta para la regla.')
    if (ultima && aprobadas.has(ultima)) partes.push('«' + titulo(ultima) + '» ya está superada.')
    marcador.textContent = partes.join(' ')
  }

  function alIntento({detail, target}) {
    const {actividad, nivel = 1, indice = 0, acierto, ayuda} = detail ?? {}
    // La fase de magnitud completa el ejercicio de la máquina de signos.
    // «signos» existe en los temas 1 y 3: el del tema 3 lleva su propio id.
    const id = target.closest('cdc-potencias') && actividad === 'signos' ? 'potencias-signos'
      : actividad === 'magnitud' ? 'signos' : actividad
    if (!Object.hasOwn(MAQUINAS, id)) return
    ultima = id
    ultimoAyudado = false
    if (!acierto) { actualizar(); return }              // Los fallos no se marcan.
    if (ayuda) { ultimoAyudado = true; actualizar(); return } // Un acierto con pista no cuenta.
    if (id === 'signos' && actividad !== 'magnitud') { actualizar(); return } // El evento signos por sí solo no puntúa.
    const clave = nivel + ':' + indice
    let hechos = retos.get(id)
    if (!hechos) retos.set(id, hechos = new Set())
    hechos.add(clave)                                   // Repetir el mismo índice no suma.
    if (!aprobadas.has(id) && hechos.size >= MAQUINAS[id]) {
      aprobadas.add(id)
      contexto.marcarAprobada(id)
      contexto.anunciar('«' + titulo(id) + '» superada.')
    }
    actualizar()
  }

  // Vista: el tema elegido y la sala de cada tema que tiene salas. Es lo único que se guarda.
  const navegaciones = {
    tema: raiz.querySelector('.temas'),
    sala: componente.querySelector('nav'),
    taller: raiz.querySelector('cdc-fracciones')?.querySelector('.salas')
  }
  const botones = nav => nav ? [...nav.querySelectorAll('button')] : []
  const elegido = nav => Math.max(0, botones(nav).findIndex(b => b.getAttribute('aria-pressed') === 'true'))
  const vista = () => Object.fromEntries(Object.entries(navegaciones).map(([clave, nav]) => [clave, elegido(nav)]))

  // Estado guardado: solo se aceptan posiciones dentro del rango; lo demás se ignora.
  const guardado = contexto.leerEstado()
  for (const [clave, nav] of Object.entries(navegaciones)) {
    const i = guardado && typeof guardado === 'object' ? guardado[clave] : 0
    if (Number.isInteger(i) && i > 0) botones(nav)[i]?.click()
  }
  let guardada = JSON.stringify(vista())
  raiz.addEventListener('click', () => {
    const actual = JSON.stringify(vista())
    if (actual === guardada) return
    guardada = actual
    contexto.guardarEstado(vista())
    actualizar()
  })
  raiz.addEventListener('cdc-intento', alIntento)

  // Recuperar o borrar el progreso vuelve a poner los recuentos a cero.
  contexto.alCambiarProgreso(() => {
    retos.clear()
    aprobadas.clear()
    ultimoAyudado = false
    actualizar()
  })
  actualizar()
}
