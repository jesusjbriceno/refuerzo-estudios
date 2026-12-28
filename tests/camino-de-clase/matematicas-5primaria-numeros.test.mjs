// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Números.
import test from 'node:test'
import assert from 'node:assert/strict'
import '../../5-primaria/matematicas/primer-trimestre/numeros.js'
const {letras,romano,redondear,valores,grande}=globalThis.Mat5Numeros
test('Lectura y apócopes',()=>{
 for(const [n,s] of [[0,'cero'],[21001001,'veintiún millones mil uno'],[31000021,'treinta y un millones veintiuno'],[101000000,'ciento un millones'],[100100100,'cien millones cien mil cien'],[1000001,'un millón uno']])assert.equal(letras(n),s)
})
test('Valor posicional',()=>{
 assert.deepEqual(valores(43705012),[0,40000000,3000000,700000,0,5000,0,10,2])
 for(let i=0;i<1000;i++){const n=grande();assert.equal(valores(n).reduce((a,b)=>a+b),n)}
})
test('Redondeo',()=>{
 assert.equal(redondear(999999999,1000000),1000000000)
 assert.equal(redondear(12499,1000),12000)
 assert.equal(redondear(12500,1000),13000)
})
test('Romanos del 1 al 3999',()=>{
 const s=new Set()
 for(let n=1;n<4000;n++){
  const r=romano(n)
  assert.match(r,/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/)
  s.add(r)
 }
 assert.equal(s.size,3999)
 assert.equal(romano(1994),'MCMXCIV')
 assert.throws(()=>romano(0))
})
