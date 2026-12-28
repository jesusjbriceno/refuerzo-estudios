// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Rutas y misiones.
import test from 'node:test'
import assert from 'node:assert/strict'
import '../../5-primaria/matematicas/primer-trimestre/mapa.js'
import '../../5-primaria/matematicas/primer-trimestre/travesia.js'
import '../../5-primaria/matematicas/primer-trimestre/misiones.js'
// Dobles para comprobar el ciclo de vida sin motor gráfico ni dependencias.
class Nodo{
 constructor(){this.children=[];this.dataset={};this.style={};this.eventos=new Set()}
 append(...hijos){this.children.push(...hijos)}
 prepend(...hijos){this.children.unshift(...hijos)}
 replaceChildren(...hijos){this.children=hijos}
 setAttribute(){}
 focus(){}
 remove(){this.eliminado=true}
 scrollIntoView(){}
 addEventListener(tipo){this.eventos.add(tipo)}
 removeEventListener(tipo){this.eventos.delete(tipo)}
 querySelector(){return null}
 querySelectorAll(){return this.children[0]?.children||[]}
}
globalThis.document={createElement:()=>new Nodo()}
test('Navegación, retorno y desmontaje único entre las siete unidades',async()=>{
 const montadas=new Set(),rutas=[]
 for(const nombre of ['Reino','Mina','Volcan','Isla','Ciudad','Puerto','Barco']){
  globalThis['Mat5'+nombre]={montar(host){
   assert.equal(montadas.size,0)
   montadas.add(nombre);host.replaceChildren(new Nodo())
   return ()=>assert.ok(montadas.delete(nombre))
  }}
 }
 await import('../../5-primaria/matematicas/primer-trimestre/archipielago.js')
 const host=new Nodo()
 const app=Mat5Archipielago.montar(host,{alNavegar:r=>rutas.push(r)})
 const [barra,panel]=host.children[0].children
 const ir=k=>barra.children.find(n=>n.dataset.ruta===k).onclick()
 for(const d of Mat5Mapa.destinos){
  panel.children[0].children.find(n=>n.dataset.isla===d.id).onclick()
  assert.equal(rutas.at(-1),d.id)
  if(d.id!=='barco'){
   ir('barco');ir(d.id);ir('mision/'+d.id)
   assert.equal(montadas.size,0)
   ir(d.id)
  }
  ir('mapa')
 }
 assert.throws(()=>app.abrir('mision/barco'))
 app.abrir('barco');app.desmontar();app.desmontar()
 assert.equal(panel.eventos.size,0);assert.equal(montadas.size,0)
 assert.throws(()=>app.abrir('mapa'))
})
test('Las misiones completadas guardadas se muestran al montar',()=>{
 const host=new Nodo()
 const app=Mat5Archipielago.montar(host,{completadas:['cifras']})
 const [barra,panel]=host.children[0].children
 const mapa=panel.children[0]
 const boton=mapa.children.find(n=>n.dataset.isla==='cifras')
 assert.match(boton.textContent,/✓/)
 assert.equal(barra.hidden,true)
 app.desmontar()
})
test('24 etapas, pistas, errores, aciertos, repetición y notificación',()=>{
 for(const [id,[,,,final]] of Object.entries(Mat5Misiones.misiones)){
  const eventos=[],host=new Nodo()
  const salir=Mat5Misiones.montar(host,id,k=>eventos.push(k))
  const root=host.children[0],input=new Nodo(),atlas=new Nodo(),output=new Nodo()
  root.querySelector=s=>s==='input'?input:s==='.atlas'?atlas:s==='output'?output:{replaceWith(){},focus(){}}
  input.select=()=>{}
  const click=name=>root.onclick({target:{hasAttribute:s=>s===name}})
  const enviar=v=>{input.value=String(v);root.onsubmit({preventDefault(){}})}
  for(const [,valor,pista,exp] of Mat5Misiones.misiones[id][2]){
   enviar('999999999');assert.equal(atlas.dataset.gesto,'pensar')
   click('data-pista');assert.equal(output.textContent,pista)
   click('data-pista');assert.equal(output.textContent,exp)
   enviar(valor);assert.equal(atlas.dataset.gesto,'bien')
   assert.ok(output.innerHTML.includes(exp));click('data-seguir')
  }
  assert.ok(root.innerHTML.includes(final));assert.deepEqual(eventos,[id])
  click('data-repetir');assert.ok(root.innerHTML.includes('<form>'))
  salir();assert.ok(root.eliminado)
 }
})
