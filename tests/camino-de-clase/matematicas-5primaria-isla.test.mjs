// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Isla de los divisores.
import test from 'node:test'
import assert from 'node:assert/strict'
import '../../5-primaria/matematicas/primer-trimestre/divisibilidad.js'
const {reparto,parejas,tipo,criba,reglas,reto}=globalThis.Mat5Divisibilidad
test('Repartos y cero',()=>{
 for(let n=0;n<=48;n++)for(let d=1;d<=12;d++){
  const {grupos,resto}=reparto(n,d)
  assert.equal(grupos*d+resto,n);assert.ok(resto>=0&&resto<d)
 }
 assert.throws(()=>reparto(5,0));assert.throws(()=>parejas(0))
})
test('Parejas sin rotaciones',()=>{
 assert.deepEqual(parejas(24),[[1,24],[2,12],[3,8],[4,6]])
 assert.deepEqual(parejas(23),[[1,23]])
 assert.equal(parejas(36).length,5)
 assert.equal(tipo(0),'ni primo ni compuesto');assert.equal(tipo(1),tipo(0))
 assert.equal(tipo(23),'primo');assert.equal(tipo(24),'compuesto')
})
test('Criba hasta 100',()=>{
 const activos=p=>criba(p).filter(x=>x.n>1&&!x.tachadoPor).map(x=>x.n)
 assert.deepEqual([0,1,2,3,4].map(p=>activos(p).length),[99,50,34,28,25])
 assert.deepEqual(activos(4),[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97])
})
test('Criterios y divisiones para todas las llaves',()=>{
 for(let n=0;n<=999999;n++){
  const {abre}=reglas(n)
  for(const d of [2,3,5,9,10])assert.equal(abre[d],n%d===0)
 }
 assert.throws(()=>reglas(1000000))
})
test('Retos reproducibles',()=>{
 for(let t=0;t<6;t++)for(let j=0;j<100;j++){
  const [q,a,h,s]=reto(t,()=>j/100)
  assert.ok(q&&h&&s&&Number.isInteger(a)&&a>=0)
 }
})
