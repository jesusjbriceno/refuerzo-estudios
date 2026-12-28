// Motor puro. El índice recorre todos los pares válidos de cada nivel.
;(() => {
  function retos(nivel) {
    const lista = []
    for (let a = -6; a <= 6; a++) {
      for (let b = -6; b <= 6; b++) {
        if (nivel === 1 && b <= 0) continue
        for (const op of nivel === 3 ? ['+', '-'] : ['+']) {
          const cambio = op === '+' ? b : -b
          const fin = a + cambio
          if (Math.abs(fin) <= 6) lista.push({a, b, op, cambio, fin})
        }
      }
    }
    return lista
  }

  function explicar({a, b, op, cambio, fin}, valor) {
    const accion = cambio === 0 ? 'Quédate donde estás' :
      (cambio > 0 ? 'Sube ' : 'Baja ') + Math.abs(cambio)
    if (valor === fin) return '¡Exacto! ' + accion + ' desde ' + a + '. Llegas a ' + fin + '.'
    if (op === '-' && b < 0) return 'Restar un negativo equivale a sumar su opuesto. ¿Hacia dónde vas?'
    if (op === '+' && a < 0 && b < 0 && valor === -fin)
      return 'Dos deudas se acumulan. La regla de signos del producto no se aplica a la suma.'
    if (valor === a - cambio) return 'Has ido en sentido contrario. ' + accion + ' desde ' + a + '.'
    return 'Empieza en ' + a + '. ' + accion + '. Cuenta saltos, sin contar la planta inicial.'
  }

  const api = {retos, explicar}
  if (typeof module !== 'undefined') module.exports = api
  else window.CdcEnteros = api
})()
