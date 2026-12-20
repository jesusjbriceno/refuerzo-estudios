import {pieSitio,centro} from './plantilla.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'

const mensajes = {
  400: ['Dirección confusa', 'No hemos podido interpretar la solicitud. Comprueba el enlace o vuelve al pasillo.'],
  403: ['Puerta cerrada', 'No tienes permiso para entrar aquí. Puedes seguir explorando el instituto.'],
  404: ['¿Te has perdido?', 'Este aula no aparece en el plano. Puede que la página haya cambiado de sitio o que el enlace esté incompleto.'],
  405: ['Por aquí no se puede', 'Esta página no admite la acción que has intentado. Vuelve al pasillo para continuar.'],
  410: ['Esta clase ha terminado', 'Hemos retirado esta página. Desde el pasillo llegarás al material disponible.'],
  429: ['¡Un respiro!', 'Han llegado demasiadas solicitudes seguidas. Espera un poco antes de volver a intentarlo.'],
  500: ['¡Se ha ido la luz!', 'El servidor ha tenido un problema al abrir esta página. Vuelve a intentarlo en unos instantes.'],
  502: ['Se cortó la conexión', 'El servidor ha recibido una respuesta incorrecta. Prueba de nuevo en unos instantes.'],
  503: ['Pausa entre clases', 'El instituto está temporalmente fuera de servicio. Vuelve a intentarlo en unos minutos.'],
  504: ['¡Ha sonado el timbre!', 'El servidor ha tardado demasiado en responder. Prueba de nuevo en unos instantes.']
}

export function generarErrores(destino,css='controles.css') {
  const plantilla = readFileSync(new URL('./error.template.html',import.meta.url),'utf8')
  for (const [codigo,[titulo,texto]] of Object.entries(mensajes)) {
    const accion = Number(codigo)>=429
      ? '<a href="">Reintentar</a>'
      : '<a href="/ayuda/index.html">Ayuda</a>'
    // Genéricas: sirven a cualquier curso y a cualquier centro.
    const datos = {codigo,titulo,texto,accion,css,sitio:centro.nombre,pie:pieSitio('/')}
    writeFileSync(join(destino,codigo+'.html'),plantilla.replace(/{{(\w+)}}/g,(_,k)=>datos[k]))
  }
  return Object.keys(mensajes).length
}
