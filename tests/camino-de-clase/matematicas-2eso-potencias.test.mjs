// Banco de retos del tema 3 (Potencias y raíces): pruebas portadas del paquete.
//   node --test tests/camino-de-clase/matematicas-2eso-potencias.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import energia from '../../2-eso/matematicas/primer-trimestre/energia.js'
const valores=[[9,32,7,1,10000,64],[8,32,12,64,5,48],[16,-16,-27,25,-1,1],
  [7,4,6,10,4,0],[9,25,64,100,144,49],[7,4,9,1,12,0],[17,1,18,9,25,10]]
energia.estaciones.forEach((s,j)=>s.retos.forEach((r,i)=>{
  test(s.id+' '+r.pregunta,()=>{
    assert.equal(r.valor,valores[j][i])
    assert.equal(energia.leer(String(r.valor)),r.valor)
    assert.ok(r.pista && r.pasos)
  })
}))
test('Entrada y signo Unicode',()=>{
  assert.equal(energia.leer(' −12 '),-12)
  for(const s of ['','2.1','2e3','--3','2+2'])assert.equal(energia.leer(s),null)
})
