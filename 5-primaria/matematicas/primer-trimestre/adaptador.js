// Adaptador del núcleo para El archipiélago de los números: monta la experiencia
// dentro del escenario, relaciona las rutas del paquete con las actividades de
// materia.json en ambos sentidos y guarda la ruta y las misiones completadas.
Materia.iniciar = function (escenario, contexto) {
  const host = escenario && typeof escenario.querySelector === 'function'
    ? escenario.querySelector('.archipielago5')
    : null
  if (!host) throw Error('Falta el contenedor .archipielago5 en el escenario')
  if (!contexto || typeof contexto.leerEstado !== 'function' || typeof contexto.guardarEstado !== 'function')
    throw Error('Falta el contexto de estado de la materia')

  const ISLAS = ['cifras', 'mina', 'volcan', 'templo', 'ciudad', 'puerto']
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

  // Solo se aceptan una ruta conocida y misiones de las seis islas, sin duplicados.
  function leerEstado() {
    let bruto = null
    try { bruto = contexto.leerEstado() } catch { bruto = null }
    if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto))
      return {ruta: 'mapa', completadas: []}
    const ruta = rutaValida(bruto.ruta) ? bruto.ruta : 'mapa'
    const completadas = []
    if (Array.isArray(bruto.completadas)) {
      for (const id of bruto.completadas) {
        if (typeof id === 'string' && ISLAS.includes(id) && ACTIVIDADES.has(id) && !completadas.includes(id))
          completadas.push(id)
      }
    }
    return {ruta, completadas}
  }

  const inicial = leerEstado()
  const estado = {ruta: inicial.ruta, completadas: [...inicial.completadas]}
  let sesion = null
  let listo = false
  let cerrado = false

  function guardar() {
    contexto.guardarEstado({ruta: estado.ruta, completadas: [...estado.completadas]})
  }

  function alNavegar(ruta) {
    if (!rutaValida(ruta)) return
    estado.ruta = ruta
    const actividad = actividadDeRuta(ruta)
    if (actividad && typeof contexto.activar === 'function') contexto.activar(actividad)
    if (listo && !cerrado) guardar()
  }

  function alCompletar(id) {
    if (typeof id !== 'string' || !ISLAS.includes(id) || !ACTIVIDADES.has(id)) return
    if (estado.completadas.includes(id)) return
    estado.completadas.push(id)
    if (listo && !cerrado) guardar()
  }

  sesion = Mat5Archipielago.montar(host, {
    completadas: [...estado.completadas],
    alNavegar,
    alCompletar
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
