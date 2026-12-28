// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Barco.
import test from 'node:test'
import assert from 'node:assert/strict'
import '../../5-primaria/matematicas/primer-trimestre/travesia.js'
const M=globalThis.Mat5Travesia
test('Coma decimal, punto y entradas no válidas',()=>{
 for(const s of ['0.7','0,700','00,70'])assert.ok(M.acierto(s,'0,7'))
 for(const s of ['',' ','1e2','-1','1,2.3','<p>','1,0000'])assert.ok(!M.acierto(s,s))
})
test('Estrategias de los tres niveles',()=>{
 const esperados=[[22,11,89,4,2],[110,11,200,2,899],[204,55,200,110,11000]]
 esperados.forEach((xs,n)=>xs.forEach((v,i)=>assert.equal(M.mental(n,i,()=>0)[1],v)))
})
test('Seis mapas y seis errores',()=>{
 const respuestas=[Math.ceil(127/12),8*24-17,2*(8+5)-2,'3,85',4**3-6,96-28*3]
 assert.deepEqual(M.mapas.map(x=>x[4]),respuestas)
 assert.deepEqual(M.casos.map(x=>x[3]),[700000,20,81,1,20,'0,7'])
 for(const [f,ids,,ops] of M.mapas){
  assert.equal(f.length-ids.length,1);assert.ok(ids.every(k=>f[k]));assert.ok(ops.length>=2)
 }
})
test('El paso de la puerta aclara que no lleva valla',()=>{
 const pasos=M.mapas[2][3]
 assert.ok(pasos.some(p=>/puerta/.test(p)&&/valla/.test(p)),'el paso de la puerta debe aclarar que no lleva valla')
})
test('100 simulacros, 2 preguntas por bloque y soluciones de control',()=>{
 for(let i=0;i<100;i++){
  const preguntas=M.examen(()=>i/100)
  assert.equal(preguntas.length,12)
  for(const isla of M.islas)assert.equal(preguntas.filter(x=>x.isla===isla).length,2)
  for(const {q,v,h} of preguntas)assert.ok(q&&h&&M.acierto(v,v))
 }
 assert.deepEqual(M.examen(()=>0).map(x=>x.v),[200000,26,16,12,8,100,8,2,30,4,'1,21','3,90'])
})
