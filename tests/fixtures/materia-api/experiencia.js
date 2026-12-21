window.__inicios = 0
Materia.iniciar = function (escenario, contexto) {
  window.__inicios++
  window.__escenario = escenario
  window.__contexto = contexto
  window.__recibido = contexto.datos('banco')
  const vista = escenario.querySelector('[data-zona="vista"]')
  vista.append(contexto.plantilla('uno'))
  const nav = escenario.querySelector('nav')
  for (const actividad of contexto.actividades) {
    const boton = document.createElement('button')
    boton.type = 'button'
    boton.dataset.actividad = actividad.id
    boton.textContent = actividad.titulo
    boton.onclick = () => {
      contexto.marcarAprobada(actividad.id)
      contexto.anunciar('Actividad superada: ' + actividad.titulo)
    }
    nav.append(boton)
  }
  const estado = contexto.leerEstado()
  if (estado && estado.vista) vista.dataset.vista = estado.vista
}
