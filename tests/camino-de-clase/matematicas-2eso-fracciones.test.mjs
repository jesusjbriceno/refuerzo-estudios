// Bancos de retos del tema 2 (Fracciones y decimales): pruebas portadas del paquete.
//   node --test tests/camino-de-clase/matematicas-2eso-fracciones.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import motor from '../../2-eso/matematicas/primer-trimestre/fracciones.js'
import geo from '../../2-eso/matematicas/primer-trimestre/geometria.js'
import mercado from '../../2-eso/matematicas/primer-trimestre/mercado.js'
const {caja,ticket,leer,conversiones}=mercado

// 01–03 · Obrador
for(const [a,b,d] of motor.pedidos) test(a+'/'+b+' en '+d+' partes',()=>{
  for(const n of [b,d]){
    const respuestas=Array.from({length:n+1},(_,i)=>i).filter(k=>motor.equivalente(a,b,k,n))
    assert.deepEqual(respuestas,[a*n/b])
  }
})
test('Rechazar denominadores nulos',()=>assert.equal(motor.equivalente(1,0,1,0),false))
for(const [a,b] of motor.mezclas) test('Vasos para '+a+'/'+b,()=>{
  assert.ok(a>b && a<=3*b)
  for(let k=0;k<=3*b;k++){
    const {vasos,enteros,resto}=motor.repartir(k,b)
    assert.equal(vasos.reduce((x,y)=>x+y),k)
    assert.equal(vasos.filter(x=>x===b).length,enteros)
    assert.equal(enteros*b+resto,k)
    assert.ok(resto>=0 && resto<b)
  }
})

// 04–07 · Geometría
for(const [id,filas] of Object.entries(geo.retos)){
  for(const fila of filas)test(id+' '+fila.join(' '),()=>{
    const [a,b,c,d,op]=fila
    const r=geo.calcular(fila)
    assert.equal(r.balanza,Math.sign(a*d-c*b))
    assert.equal(r.unidad%b+r.unidad%d,0)
    for(let n=1;n<r.unidad;n++)assert.ok(n%b||n%d)
    if(op){
      assert.equal(r.puzle*b*d,(a*d+(op==='+'?1:-1)*c*b)*r.unidad)
      assert.ok(r.puzle>=0&&r.puzle<=r.unidad)
    }
    assert.equal(r.encaje[0]*b*c,r.encaje[1]*a*d)
    assert.equal(r.mosaico,a*c)
  })
}

// 08–10 · Mercado
const totales=[300,158,360,338,438,720]
caja.forEach((fila,i)=>test(fila[0],()=>{
  const [total,cambio,cuota]=ticket(fila)
  assert.equal(total,totales[i])
  assert.equal(total+cambio,fila[3])
  assert.ok(Number.isInteger(cuota)&&cuota*fila[4]===total)
}))
test('Importes exactos',()=>{
  assert.equal(leer('1,5',2),150)
  assert.equal(leer('0.039',3),39)
  for(const s of ['','0,001','2e3','1.2.3','-1'])assert.equal(leer(s,2),null)
})
test('Conversión exacta a milésimas',()=>{
  assert.deepEqual(conversiones.map(([a,b])=>1000*a/b),[750,400,125,700,450,375])
})
