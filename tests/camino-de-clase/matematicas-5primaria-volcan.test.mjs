// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Volcán.
import test from 'node:test'
import assert from 'node:assert/strict'
import '../../5-primaria/matematicas/primer-trimestre/potencias.js'
import '../../5-primaria/matematicas/primer-trimestre/cubos.js'
const {potencia,reto}=globalThis.Mat5Potencias
const {modelo}=globalThis.Cubos3D
test('Producto repetido y límites',()=>{
 for(let b=1;b<=12;b++)for(let e=1;e<=9;e++){
  const p=potencia(b,e)
  assert.equal(p.factores.split(' × ').length,e)
  assert.equal(p.valor,p.factores.split(' × ').reduce((a,b)=>a*b,1))
 }
 assert.throws(()=>potencia(2,0))
 assert.throws(()=>potencia(1.5,2))
})
test('Geometría de todas las capas',()=>{
 for(let n=1;n<=10;n++)for(let k=1;k<=n;k++){
  const piezas=modelo(n,k,.5)
  assert.equal(new Set(piezas.map(p=>[p.x,p.y,p.z].join())).size,n*n*k)
  assert.equal(piezas.filter(p=>p.j===0).length,n*n)
  assert.equal(piezas.at(-1).y-piezas[0].y,1.5*(k-1))
 }
 assert.throws(()=>modelo(4,5))
})
test('Retos reproducibles y potencias de diez',()=>{
 for(let t=0;t<5;t++)for(let i=0;i<100;i++){
  const r=reto(t,()=>i/100)
  assert.equal(r.valor,r.b**r.e)
  if(t===4)assert.equal(String(r.valor),'1'+'0'.repeat(r.e))
  if(t===2||t===3)assert.equal(r.e,t)
 }
})
