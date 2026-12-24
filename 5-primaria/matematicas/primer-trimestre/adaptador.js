// Adaptador del núcleo para El archipiélago de los números: monta la experiencia
// dentro del escenario, relaciona las rutas del paquete con las actividades de
// materia.json en ambos sentidos y guarda la ruta, las misiones completadas y el
// avance de cada misión (variante y ayuda usada) con un estado mínimo validado.
Materia.iniciar = function (escenario, contexto) {
  const host = escenario && typeof escenario.querySelector === 'function'
    ? escenario.querySelector('.archipielago5')
    : null
  if (!host) throw Error('Falta el contenedor .archipielago5 en el escenario')
  if (!contexto || typeof contexto.leerEstado !== 'function' || typeof contexto.guardarEstado !== 'function')
    throw Error('Falta el contexto de estado de la materia')

  const ISLAS = ['cifras', 'mina', 'volcan', 'templo', 'ciudad', 'puerto']
  const VARIANTES = 3
  const ACTIVIDADES = new Set((contexto.actividades ?? []).map(a => a && a.id).filter(Boolean))

  // Las rutas directas comparten el id de la actividad; las misiones cuelgan de su isla.
  function rutaDeActividad(id) {
    return ACTIVIDADES.has(id) && id !== 'mapa' ? id : null
  }
  function actividadDeRuta(ruta) {
    if (typeof ruta !== 'string') return null
    if (ACTIVIDADES.has(ruta)) return ruta
    if (ruta.startsWith('mision/')) {
      const id = ruta.slice(7)
      if (ISLAS.includes(id) && ACTIVIDADES.has(id)) return id
    }
    return null
  }
  function rutaValida(ruta) {
    if (typeof ruta !== 'string') return false
    if (ruta === 'mapa') return true
    if (ruta.startsWith('mision/')) {
      const id = ruta.slice(7)
      return ISLAS.includes(id) && rutaDeActividad(id) === id
    }
    return rutaDeActividad(ruta) === ruta
  }

  function leerMisiones(bruto) {
    const misiones = {}
    if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) return misiones
    for (const id of ISLAS) {
      if (!ACTIVIDADES.has(id) || !Object.hasOwn(bruto, id)) continue
      const e = bruto[id]
      if (!e || typeof e !== 'object' || Array.isArray(e)) continue
      if (!Number.isInteger(e.v) || e.v < 0 || e.v >= VARIANTES) continue
      if (typeof e.a !== 'boolean') continue
      if (e.v > 0 || e.a) misiones[id] = {v: e.v, a: e.a}
    }
    return misiones
  }

  // Solo se aceptan una ruta conocida, misiones de las seis islas sin duplicados
  // y estados de misión con variante y ayuda válidas.
  function leerEstado() {
    let bruto = null
    try { bruto = contexto.leerEstado() } catch { bruto = null }
    if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto))
      return {ruta: 'mapa', completadas: [], misiones: {}}
    const ruta = rutaValida(bruto.ruta) ? bruto.ruta : 'mapa'
    const completadas = []
    if (Array.isArray(bruto.completadas)) {
      for (const id of bruto.completadas) {
        if (typeof id === 'string' && ISLAS.includes(id) && ACTIVIDADES.has(id) && !completadas.includes(id))
          completadas.push(id)
      }
    }
    return {ruta, completadas, misiones: leerMisiones(bruto.misiones)}
  }

  const inicial = leerEstado()
  const estado = {
    ruta: inicial.ruta,
    completadas: [...inicial.completadas],
    misiones: {...inicial.misiones}
  }
  const aprobadasSesion = new Set()
  let sesion = null
  let listo = false
  let cerrado = false

  function copiaMisiones() {
    const copia = {}
    for (const [id, m] of Object.entries(estado.misiones)) copia[id] = {v: m.v, a: m.a}
    return copia
  }
  function guardar() {
    const dato = {ruta: estado.ruta, completadas: [...estado.completadas]}
    if (Object.keys(estado.misiones).length) dato.misiones = copiaMisiones()
    contexto.guardarEstado(dato)
  }

  function aprobar(id) {
    if (typeof id !== 'string' || !ACTIVIDADES.has(id)) return
    if (aprobadasSesion.has(id)) return
    aprobadasSesion.add(id)
    if (typeof contexto.marcarAprobada === 'function') contexto.marcarAprobada(id)
  }

  function alNavegar(ruta) {
    if (!rutaValida(ruta)) return
    estado.ruta = ruta
    const actividad = actividadDeRuta(ruta)
    if (actividad && typeof contexto.activar === 'function') contexto.activar(actividad)
    if (listo && !cerrado) guardar()
  }

  function alCompletar(id, sinAyuda) {
    if (typeof id !== 'string' || !ISLAS.includes(id) || !ACTIVIDADES.has(id)) return
    let cambio = false
    if (!estado.completadas.includes(id)) {
      estado.completadas.push(id)
      cambio = true
    }
    if (sinAyuda === true) aprobar(id)
    if (cambio && listo && !cerrado) guardar()
  }

  function alCambiarMision(id, nuevo) {
    if (typeof id !== 'string' || !ISLAS.includes(id) || !ACTIVIDADES.has(id)) return
    if (!nuevo || typeof nuevo !== 'object' || Array.isArray(nuevo)) return
    if (!Number.isInteger(nuevo.v) || nuevo.v < 0 || nuevo.v >= VARIANTES) return
    if (typeof nuevo.a !== 'boolean') return
    const actual = estado.misiones[id]
    if (actual && actual.v === nuevo.v && actual.a === nuevo.a) return
    if (nuevo.v === 0 && !nuevo.a) delete estado.misiones[id]
    else estado.misiones[id] = {v: nuevo.v, a: nuevo.a}
    if (listo && !cerrado) guardar()
  }

  sesion = Mat5Archipielago.montar(host, {
    completadas: [...estado.completadas],
    misiones: copiaMisiones(),
    alNavegar,
    alCompletar,
    alCambiarMision,
    alAprobar: aprobar
  })
  if (inicial.ruta !== 'mapa') sesion.abrir(inicial.ruta)
  listo = true

  function desmontar() {
    if (cerrado) return
    cerrado = true
    listo = false
    if (sesion) {
      sesion.desmontar()
      sesion = null
    }
  }

  // Sin limpieza en pagehide: al volver con «atrás», el navegador puede recuperar
  // la página de memoria sin ejecutar de nuevo los scripts, y quedaría vacía.
  return desmontar
}
