// Pruebas de Node de los apuntes de Matemáticas de 5.º de Primaria: siete hojas,
// ejemplos recalculados desde sus datos y convenciones de escritura.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import '../../5-primaria/matematicas/primer-trimestre/mapa.js'
import '../../5-primaria/matematicas/primer-trimestre/travesia.js'
import '../../5-primaria/matematicas/primer-trimestre/misiones.js'
import '../../5-primaria/matematicas/primer-trimestre/teoria.js'

const T = globalThis.Mat5Teoria
const norm = s => String(s).replace(/[\s\u00a0\u202f]/g, '')
const fmtInt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const fmtDec = c => Math.floor(c / 100) + ',' + String(c % 100).padStart(2, '0')
const IDS = ['cifras', 'mina', 'volcan', 'templo', 'ciudad', 'puerto', 'barco']

function resultadoEsperado(p) {
  const d = p.calculo
  if (d.tipo === 'descomponer') {
    const s = String(d.numero)
    return s.split('').map((cifra, i) => Number(cifra) * 10 ** (s.length - 1 - i)).filter(Boolean).map(fmtInt).join(' + ')
  }
  if (d.tipo === 'jerarquia') return String(d.a + d.b * (d.c - d.d))
  if (d.tipo === 'potencias') {
    return [d.base1 ** d.exp1, d.base2 ** d.exp2, 10 ** d.exp10].map(fmtInt).join(', ')
  }
  if (d.tipo === 'divisibilidad') {
    const s = String(d.numero), suma = [...s].reduce((a, c) => a + Number(c), 0), u = Number(s.at(-1))
    const abre = { 2: u % 2 === 0, 3: suma % 3 === 0, 5: u === 0 || u === 5, 9: suma % 9 === 0, 10: u === 0 }
    return 'divisible por ' + Object.keys(abre).filter(k => abre[k]).join(', ')
  }
  if (d.tipo === 'rectangulo') {
    return fmtInt(2 * (d.base + d.altura)) + ' m de perímetro y ' + fmtInt(d.base * d.altura) + ' m² de área'
  }
  if (d.tipo === 'decimales') return fmtDec(d.a + d.b)
  if (d.tipo === 'problema') return fmtInt(d.a * d.b - d.c) + ' libros'
  throw Error('tipo desconocido: ' + d.tipo)
}

test('Siete hojas de cuaderno, una por isla y otra para el barco', () => {
  assert.deepEqual(Object.keys(T.paginas), IDS)
  for (const id of IDS) {
    const p = T.paginas[id]
    for (const campo of ['titulo', 'idea', 'dibujo', 'regla', 'ejemplo', 'pasos', 'resultado', 'ojo', 'ahora', 'calculo'])
      assert.ok(p[campo], id + ': falta ' + campo)
    assert.ok(Array.isArray(p.pasos) && p.pasos.length >= 2, id + ': pasos')
  }
})

test('El resultado de cada ejemplo se recalcula desde sus datos', () => {
  for (const id of IDS) {
    const p = T.paginas[id]
    const esperado = resultadoEsperado(p)
    assert.ok(norm(p.resultado).includes(norm(esperado)), id + ': ' + p.resultado + ' ≠ ' + esperado)
    assert.ok(norm(p.pasos.join(' ')).includes(norm(esperado)), id + ': los pasos no llegan a ' + esperado)
    assert.ok(p.ejemplo && p.ojo && p.ahora && p.regla && p.idea)
  }
})

test('Los ejemplos resueltos no copian misiones ni ejercicios de los talleres', () => {
  const misiones = Object.values(Mat5Misiones.variantes).flat()
    .map(v => norm(v.pasos.map(p => p[0]).join(' ')))
  const talleres = globalThis.Mat5Mapa.destinos.map(d => norm(d.pregunta + ' ' + d.respuesta))
  for (const id of IDS) {
    const ejemplo = norm(T.paginas[id].ejemplo)
    assert.ok(!misiones.some(m => m.includes(ejemplo)), id + ': el ejemplo sale de una misión')
    assert.ok(!talleres.some(t => t.includes(ejemplo)), id + ': el ejemplo sale de un taller')
  }
})

test('Convenciones de español y sin recursos externos ni manejadores en línea', () => {
  const fuente = readFileSync(new URL('../../5-primaria/matematicas/primer-trimestre/teoria.js', import.meta.url), 'utf8')
  assert.ok(!/https?:|onclick=|onkeydown=/i.test(fuente))
  for (const id of IDS) {
    const p = T.paginas[id]
    const textos = [p.titulo, p.idea, p.dibujo, p.regla, p.ejemplo, ...p.pasos, p.resultado, p.ojo, p.ahora].join(' ')
    assert.ok(!/\d+\.\d/.test(textos), id + ': usa punto decimal')
    assert.ok(!/\bonclick=/i.test(textos), id + ': manejador en línea')
    assert.ok(!/https?:/i.test(textos), id + ': recurso externo')
  }
})

test('pintar dibuja idea, dibujo, regla, ejemplo, ¡Ojo! y Ahora tú', () => {
  const raiz = {innerHTML: ''}
  T.pintar(raiz, 'templo')
  for (const trozo of ['<h2>', 'class="dibujo"', 'class="regla"', 'Ejemplo resuelto', 'class="ojo"', '¡Ojo!', 'class="ahora"', 'Ahora tú', 'class="practicar"'])
    assert.ok(raiz.innerHTML.includes(trozo), 'falta ' + trozo)
  assert.ok(!/onclick=/i.test(raiz.innerHTML))
})
