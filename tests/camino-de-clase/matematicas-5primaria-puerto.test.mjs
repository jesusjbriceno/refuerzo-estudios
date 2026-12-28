// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Puerto.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import '../../5-primaria/matematicas/primer-trimestre/decimales.js'
const M=globalThis.Mat5Decimales
const leer=nombre=>readFileSync(new URL('../../5-primaria/matematicas/primer-trimestre/'+nombre,import.meta.url),'utf8')
test('Lectura y precisión',()=>{
 for(let x=0;x<=10000;x++)assert.equal(M.leer(M.numero(x)),x)
 assert.equal(M.leer('0.5'),M.leer('0,500'))
 assert.equal(M.leer('0,10',2)+M.leer('0,20',2),30)
 for(const x of ['','-1','1,2.3','1,0001','1e2'])assert.equal(M.leer(x),null)
 assert.equal(M.letras(3045,3),'tres unidades y cuarenta y cinco milésimas')
 assert.equal(M.letras(1010,2),'una unidad y una centésima')
 assert.equal(M.letras(521,3),'cero unidades y quinientas veintiuna milésimas')
})
test('Las mil milésimas y los extremos de la lupa',()=>{
 for(let i=0;i<100;i++){
  const xs=M.marcas(String(i).padStart(2,'0'))
  assert.deepEqual(xs,Array.from({length:11},(_,j)=>i*10+j))
 }
 assert.throws(()=>M.marcas('000'))
})
test('Redondeo incluidos puntos medios y cambio de unidad',()=>{
 for(let n=0;n<100000;n++)for(let d=0;d<3;d++){
  const paso=10**(3-d)
  assert.equal(M.redondear(n,d),Math.round(n/paso)*paso)
 }
})
test('Presupuesto y cambio exacto',()=>{
 const cesta=[1,1,0,0,0,0]
 assert.equal(M.caja(cesta,500).cambio,290)
 assert.equal(M.caja(cesta,210).cambio,0)
 assert.equal(M.caja(cesta,209).estado,'falta')
 assert.equal(M.caja(cesta,1001).estado,'límite')
 assert.equal(M.caja([0,0,0,0,0,3],1000).estado,'exceso')
 assert.equal(M.caja([0,0,0,0,0,0],1000).estado,'vacía')
 for(let n=0;n<=1000;n++)assert.equal(M.desglosar(n).reduce((a,v,i)=>a+v*M.monedas[i],0),n)
})
test('Retos',()=>{
 for(let t=0;t<6;t++)for(let j=0;j<100;j++){
  const [q,a,h,s]=M.reto(t,()=>j/100)
  assert.ok(q&&h&&s&&Number.isInteger(a)&&a>=0)
 }
})
test('El estado límite de la caja tiene texto visible',()=>{
 assert.equal(M.caja([1,1,0,0,0,0],1001).estado,'límite')
 assert.match(leer('puerto.js'),/límite:'[^']+'/,'falta el mensaje del estado límite')
})
