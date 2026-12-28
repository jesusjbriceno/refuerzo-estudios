// Pruebas de Node de las misiones de Matemáticas de 5.º de Primaria: variantes,
// respuestas recalculadas desde sus datos, avisos sin pista y ayuda recordada.
import test from 'node:test'
import assert from 'node:assert/strict'
import '../../5-primaria/matematicas/primer-trimestre/travesia.js'
import '../../5-primaria/matematicas/primer-trimestre/misiones.js'

const M = globalThis.Mat5Misiones
const norm = s => String(s).replace(/[\s\u00a0\u202f]/g, '')
const fmtInt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const fmtDec = c => Math.floor(c / 100) + ',' + String(c % 100).padStart(2, '0')
const romanos = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }
function romanoAEntero(s) {
  let total = 0
  for (let i = 0; i < s.length; i++) {
    const a = romanos[s[i]], b = romanos[s[i + 1]] || 0
    total += a < b ? -a : a
  }
  return total
}
function esPrimo(n) {
  if (n < 2) return false
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false
  return true
}
function parejas(n) {
  let total = 0
  for (let d = 1; d * d <= n; d++) if (n % d === 0) total++
  return total
}

function esperadas(id, d) {
  if (id === 'cifras') {
    const s = String(d.numero)
    const pos = s.length - 1 - s.indexOf(String(d.digito))
    const valor = d.digito * 10 ** pos
    const redondeo = Math.round(d.numero / 1e6) * 1e6
    const codigo = Number(String(redondeo / 1e6) + String(romanoAEntero(d.romano)).padStart(2, '0'))
    return [
      [d.numero, fmtInt(d.numero)],
      [valor, fmtInt(valor)],
      [redondeo, fmtInt(redondeo)],
      [codigo, String(codigo)]
    ]
  }
  if (id === 'mina') {
    const total = d.vagones * d.kgPorVagon
    const quedan = total - d.reserva
    const motores = Math.floor(quedan / d.kgMotor)
    const resultado = (motores - d.grupos * d.porGrupo) / d.galerias
    return [
      [total, fmtInt(total)],
      [quedan, fmtInt(quedan)],
      [motores, String(motores)],
      [resultado, String(resultado)]
    ]
  }
  if (id === 'volcan') {
    const area = d.lado ** 2, cubo = d.lado ** 3, energia = 10 ** d.exp
    const restante = energia - cubo * 10
    return [
      [area, String(area)],
      [cubo, String(cubo)],
      [energia, fmtInt(energia)],
      [restante, fmtInt(restante)]
    ]
  }
  if (id === 'templo') {
    const primos = d.primos.filter(esPrimo)
    const llave = d.llaves.find(n => [2, 3, 5, 9, 10].every(x => n % x === 0))
    const siguiente = Math.ceil((llave + 1) / 9) * 9
    return [
      [d.primo, String(d.primo)],
      [parejas(d.baldosas), String(parejas(d.baldosas))],
      [llave, String(llave)],
      [siguiente, String(siguiente)]
    ]
  }
  if (id === 'ciudad') {
    const area = d.largo * d.ancho
    const perimetro = 2 * (d.largo + d.ancho) - d.puerta
    const total = area * d.costeBaldosa + perimetro * d.costeValla
    const jardineras = Math.floor((d.presupuesto - total) / d.precioJardinera)
    return [
      [area, String(area)],
      [perimetro, String(perimetro)],
      [total, String(total)],
      [jardineras, String(jardineras)]
    ]
  }
  if (id === 'puerto') {
    const panC = d.panes * d.panC
    const totalC = panC + d.quesoC + d.uvasC
    const frutaC = Math.min(d.peraC, d.manzanaC)
    const conFrutaC = totalC + frutaC
    const cambioC = d.pagoC - conFrutaC
    return [
      [fmtDec(panC), fmtDec(panC)],
      [fmtDec(totalC), fmtDec(totalC)],
      [fmtDec(conFrutaC), fmtDec(conFrutaC)],
      [fmtDec(cambioC), fmtDec(cambioC)]
    ]
  }
  throw Error('misión desconocida: ' + id)
}

test('Las seis misiones tienen al menos tres variantes con datos propios', () => {
  assert.deepEqual(Object.keys(M.variantes), ['cifras', 'mina', 'volcan', 'templo', 'ciudad', 'puerto'])
  for (const id of Object.keys(M.variantes)) {
    const lista = M.variantes[id]
    assert.ok(lista.length >= 3, id + ' necesita tres variantes')
    for (const v of lista) {
      assert.ok(v.datos && typeof v.datos === 'object', id + ': falta datos')
      assert.equal(v.pasos.length, 4, id + ': cuatro etapas')
      for (const p of v.pasos) assert.ok(p[0] && p[2] && p[3], id + ': pregunta, pista y explicación')
    }
    assert.deepEqual(lista[0].pasos, M.misiones[id][2], id + ': la primera variante es la actual')
  }
})

test('Cada respuesta y explicación se recalcula desde los datos de la variante', () => {
  for (const id of Object.keys(M.variantes)) {
    M.variantes[id].forEach((v, n) => {
      const esperado = esperadas(id, v.datos)
      v.pasos.forEach(([, valor, , explicacion], i) => {
        const [valorEsperado, textoEsperado] = esperado[i]
        assert.ok(Mat5Travesia.acierto(String(valor), valorEsperado),
          id + ' v' + n + ' etapa ' + (i + 1) + ': ' + valor + ' ≠ ' + valorEsperado)
        assert.ok(norm(explicacion).includes(norm(textoEsperado)),
          id + ' v' + n + ' etapa ' + (i + 1) + ': la explicación no contiene ' + textoEsperado + ' → ' + explicacion)
      })
    })
  }
})

class Nodo {
  constructor() { this.children = []; this.dataset = {}; this.eventos = new Set() }
  append(...h) { this.children.push(...h) }
  prepend(...h) { this.children.unshift(...h) }
  replaceChildren(...h) { this.children = h }
  setAttribute() {}
  focus() {}
  remove() { this.eliminado = true }
  addEventListener(tipo) { this.eventos.add(tipo) }
  removeEventListener(tipo) { this.eventos.delete(tipo) }
  querySelector() { return null }
  querySelectorAll() { return [] }
}
globalThis.document = { createElement: () => new Nodo() }

function montarMision(id, opciones = {}) {
  const eventos = [], cambios = [], host = new Nodo()
  const salir = M.montar(host, id, (...a) => eventos.push(a), {
    ...opciones,
    alCambiarEstado: e => cambios.push(e)
  })
  const root = host.children[0]
  const input = new Nodo(), atlas = new Nodo(), output = new Nodo(), form = new Nodo()
  input.select = () => {}
  form.replaceWith = () => {}
  const generico = new Nodo()
  root.querySelector = s =>
    s === 'input' || s === 'input,h3' ? input :
    s === '.atlas' ? atlas :
    s === 'output' ? output :
    s === 'form' ? form :
    s === 'h3' ? generico :
    generico
  const click = name => root.onclick({ target: { hasAttribute: a => a === name } })
  const enviar = valor => { input.value = String(valor); root.onsubmit({ preventDefault() {} }) }
  return { salir, root, input, atlas, output, eventos, cambios, click, enviar }
}

test('Fallar no revela la pista ni cuenta como ayuda; la Pista da pista y después solución', () => {
  const m = montarMision('mina')
  const p = M.variantes.mina[0].pasos[0]
  m.enviar('999999999')
  assert.match(m.output.textContent, /Prueba otra vez/)
  assert.ok(!m.output.textContent.includes(p[2]), 'el fallo no muestra la pista')
  assert.ok(!m.output.textContent.includes(p[3]), 'el fallo no muestra la solución')
  assert.deepEqual(m.cambios, [], 'fallar no marca ayuda')
  m.click('data-pista')
  assert.equal(m.output.textContent, p[2])
  assert.deepEqual(m.cambios.at(-1), { v: 0, a: true })
  m.click('data-pista')
  assert.equal(m.output.textContent, p[3])
})

function resolver(m, id, variante, { fallarPrimero = false } = {}) {
  const pasos = M.variantes[id][variante].pasos
  pasos.forEach(([, valor], i) => {
    if (i === 0 && fallarPrimero) m.enviar('999999999')
    m.enviar(valor)
    m.click('data-seguir')
  })
  return pasos
}

test('La misión completada sin ayuda avisa sin ayuda; con ayuda pide repetir sin pista', () => {
  const sinAyuda = montarMision('volcan')
  resolver(sinAyuda, 'volcan', 0, { fallarPrimero: true })
  assert.deepEqual(sinAyuda.eventos, [['volcan', true]])
  assert.deepEqual(sinAyuda.cambios.at(-1), { v: 1, a: false })
  assert.match(sinAyuda.root.innerHTML, /sin ayuda/i)

  const conAyuda = montarMision('volcan')
  conAyuda.click('data-pista')
  resolver(conAyuda, 'volcan', 0)
  assert.deepEqual(conAyuda.eventos, [['volcan', false]])
  assert.deepEqual(conAyuda.cambios.at(-1), { v: 1, a: false })
  assert.match(conAyuda.root.innerHTML, /sin pista/i)
  assert.match(conAyuda.root.innerHTML, /completada/i)

  // Al volver a la misma variante con la ayuda ya guardada, no se aprueba.
  const recordada = montarMision('volcan', { variante: 0, ayuda: true })
  resolver(recordada, 'volcan', 0)
  assert.deepEqual(recordada.eventos, [['volcan', false]])
})

test('Repetir una misión usa la variante siguiente con números distintos', () => {
  const m = montarMision('ciudad')
  resolver(m, 'ciudad', 0)
  assert.deepEqual(m.cambios.at(-1), { v: 1, a: false })
  m.click('data-repetir')
  const v1 = M.variantes.ciudad[1].pasos[0]
  assert.ok(m.root.innerHTML.includes(v1[0]), 'al repetir se pinta la variante 1')
  assert.notEqual(M.variantes.ciudad[0].pasos[0][1], v1[1])

  const siguiente = montarMision('ciudad', { variante: 1, ayuda: false })
  resolver(siguiente, 'ciudad', 1)
  assert.deepEqual(siguiente.cambios.at(-1), { v: 2, a: false })
})
