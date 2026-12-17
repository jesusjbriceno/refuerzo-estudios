export function catalogo(plan, disponibles) {
  const temas = new Set()
  const periodos = new Map()
  for (const p of plan.periodos) {
    if (periodos.has(p.id)) throw Error('Periodo repetido ' + p.id)
    const lista = new Set()
    for (const entrega of p.entregas) {
      if (entrega.publicada !== true) continue
      for (const id of entrega.temas) {
        if (!disponibles.has(id)) throw Error('Falta el tema ' + id)
        lista.add(id)
        temas.add(id)
      }
    }
    if (lista.size) periodos.set(p.id, [...lista])
  }
  return {periodos, temas: [...temas]}
}
