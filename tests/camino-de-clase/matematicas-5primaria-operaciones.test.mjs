// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Operaciones.
import test from 'node:test'
import assert from 'node:assert/strict'
import '../../5-primaria/matematicas/primer-trimestre/operaciones.js'
const {multiplicar,dividir,taller}=globalThis.Mat5Operaciones
test('Llevadas, ceros y productos parciales',()=>{
 const f=multiplicar(368,24)
 assert.deepEqual(f.pasos.slice(0,5).map(x=>x.valor),[2,3,7,2,4])
 for(const a of [0,1,368,999999])for(const b of [1,24,105,999]){
  const pasos=multiplicar(a,b).pasos
  assert.equal(pasos.at(-1).valor,a*b)
  assert.equal(pasos.filter(x=>x.pregunta.includes('aporta')).reduce((n,p)=>n+p.valor,0),a*b)
 }
})
test('Divisiones exactas, inexactas, cociente cero e intermedio',()=>{
 for(const a of [0,1,12,12012,123123,100005,999999])for(const b of [10,12,37,123,999]){
  const p=dividir(a,b).pasos
  assert.equal(p.at(-2).valor,Math.floor(a/b))
  assert.equal(p.at(-3).valor,a%b)
  assert.equal(p.at(-1).valor,a)
  assert.equal(p.filter(x=>x.pregunta.includes('veces')).map(x=>x.valor).join(''),String(Math.floor(a/b)))
 }
})
test('Límites',()=>{
 for(const b of [0,-1,1.5,1000])assert.throws(()=>dividir(122,b))
})
test('Generadores y variantes',()=>{
 for(let j=0;j<100;j++)for(let t=0;t<6;t++){
  const f=taller(t,j%2)
  assert.ok(f.pasos.every(p=>Number.isSafeInteger(p.valor)&&p.valor>=0&&p.pista&&p.razon))
  if(t===3)assert.equal(f.pasos[2].valor,f.pasos[0].valor+1)
  if(t===4)assert.equal(f.pasos[2].valor,f.pasos[0].valor+(j%2?-1:1)*f.pasos[1].valor)
  if(t===5)assert.equal(f.pasos[4].valor,f.pasos[3].valor-f.pasos[1].valor)
 }
})
