// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Ciudad.
import test from 'node:test'
import assert from 'node:assert/strict'
import '../../5-primaria/matematicas/primer-trimestre/geometria.js'
import '../../5-primaria/matematicas/primer-trimestre/cuerpos.js'
const {regular,medir,parcela,reto}=globalThis.Mat5Geo
const {desarrollo,solido}=globalThis.Mat5Cuerpos
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-6,x+' ≠ '+y)
test('Polígonos, diagonales y ángulos',()=>{
 for(let n=3;n<=10;n++){
  const m=medir(regular(n))
  assert.ok(m.esRegular);assert.equal(m.diagonales,n*(n-3)/2)
  cerca(m.angulos.reduce((a,b)=>a+b),(n-2)*180)
 }
 assert.equal(medir([[0,0],[1,1],[0,1],[1,0]]),null)
 assert.equal(medir([[0,0],[1,1],[2,2]]),null)
 assert.equal(medir([[0,0],[1,0],[.5,.1],[0,1]]),null)
})
test('Clasificación y medidas',()=>{
 const m=medir([[0,0],[3,0],[0,4]])
 assert.equal(m.tipo,'Escaleno · rectángulo');cerca(m.area,6);cerca(m.perimetro,12)
 assert.equal(medir(regular(3)).tipo,'Equilátero · acutángulo')
 assert.equal(medir(regular(4)).tipo,'Cuadrado')
 assert.equal(medir(parcela(6,4,0)).perimetro,20)
 assert.equal(medir(parcela(8,3,0)).perimetro,22)
 for(let b=1;b<=10;b++)for(let h=1;h<=8;h++)for(let t=0;t<3;t++)
  cerca(medir(parcela(b,h,t)).area,b*h/(t===1?2:1))
})
test('Caras rígidas y cierre de las tres redes',()=>{
 const distancia=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
 for(let id=0;id<3;id++){
  const plano=desarrollo(id,0)
  assert.ok(plano.flat().every(p=>Math.abs(p[1])<1e-7))
  for(let paso=0;paso<=100;paso++){
   const caras=desarrollo(id,paso/100)
   caras.forEach((f,i)=>f.forEach((p,j)=>f.forEach((q,k)=>cerca(distancia(p,q),distancia(plano[i][j],plano[i][k])))))
  }
  const key=p=>p.map(x=>Math.round(x*1e5)).join(',')
  const caras=solido(id),aristas=new Map()
  assert.equal(new Set(caras.flat().map(key)).size,id===2?5:8)
  for(const f of caras)f.forEach((p,i)=>{
   const k=[key(p),key(f[(i+1)%f.length])].sort().join('/')
   aristas.set(k,(aristas.get(k)||0)+1)
  })
  assert.equal(aristas.size,id===2?8:12)
  for(const cantidad of aristas.values())assert.equal(cantidad,2)
 }
})
test('Siete modelos y 800 retos',()=>{
 for(let i=0;i<7;i++)assert.ok(solido(i).flat(2).every(Number.isFinite))
 for(let i=0;i<8;i++)for(let j=0;j<100;j++){
  const [q,a,h,s]=reto(i,()=>j/100)
  assert.ok(q&&h&&s&&Number.isInteger(a)&&a>=0)
 }
})
