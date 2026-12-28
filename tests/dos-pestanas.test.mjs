// Dos pestañas con el bloqueo compartido y una copia propia de localStorage que recibe
// tarde lo que escribe la otra, como en los navegadores con un proceso por pestaña.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const fuente=['progreso.js','cuaderno.js'].map(n=>readFileSync(new URL('../comun/'+n,import.meta.url),'utf8')).join('\n')

// Reloj simulado: las entregas entre pestañas ocurren siempre en su orden. Con tiempos
// reales, un equipo cargado podía terminar una espera de 40 ms antes que una entrega de 20.
let reloj=0,pendientes=[]
const programar=(tarea,ms=0)=>{pendientes.push({cuando:reloj+ms,tarea})}
const reposo=()=>new Promise(f=>setImmediate(f))
async function esperar(ms){
  const hasta=reloj+ms
  await reposo()
  for(;;){
    const siguiente=pendientes.filter(p=>p.cuando<=hasta).sort((a,b)=>a.cuando-b.cuando)[0]
    if(!siguiente)break
    pendientes=pendientes.filter(p=>p!==siguiente)
    reloj=siguiente.cuando
    siguiente.tarea()
    await reposo()
  }
  reloj=hasta
}

function navegador(retraso,conBloqueo=true){
  const pestanas=[]
  let cola=Promise.resolve(),orden=0
  const locks={request(_,tarea){
    const turno=cola.then(()=>tarea())
    cola=turno.catch(()=>{})
    return turno
  }}
  return {
    abrir(){
      const copia=new Map(),version=new Map(),oyentes=[]
      const pestana={copia,version,oyentes}
      // Gana la última escritura; una más antigua que llega tarde solo avisa.
      const escribir=(clave,valor)=>{
        const turno=++orden,anterior=copia.get(clave)??null
        if(valor===anterior)return
        const aplicar=t=>{
          if((t.version.get(clave)??0)>turno)return
          t.version.set(clave,turno)
          valor===null?t.copia.delete(clave):t.copia.set(clave,valor)
        }
        aplicar(pestana)
        for(const otra of pestanas)if(otra!==pestana)programar(()=>{
          aplicar(otra)
          if(!otra.cerrada)for(const f of otra.oyentes)f({key:clave,newValue:valor})
        },retraso)
      }
      const contexto=vm.createContext({
        console,setTimeout:programar,structuredClone,confirm:()=>true,
        navigator:conBloqueo?{locks}:{},
        window:{addEventListener:(_,f)=>oyentes.push(f)},
        cerrar(){pestana.cerrada=true},
        localStorage:{
          getItem:c=>copia.get(c)??null,
          setItem:(c,v)=>escribir(c,v),
          removeItem:c=>escribir(c,null)
        }
      })
      vm.runInContext(fuente+`
        ;globalThis.avisos=[]
        globalThis.progreso=new Progreso({curso:'c',id:'m',trimestre:'t',
          adaptador:{normalizar:p=>Object.fromEntries(['uno','dos'].map(id=>
            [id,{nivel:p?.[id]?.nivel??0,pasos:p?.[id]?.pasos??{lista:[]}}]))}},
          new Retos(['uno','dos']))
        globalThis.local=almacenamiento(progreso,(texto,alerta)=>avisos.push([texto,!!alerta]))`,contexto)
      pestanas.push(pestana)
      return contexto
    }
  }
}
const aciertos=t=>({...t.progreso.leer()?.results})

async function dosPestanas(retraso=20,conBloqueo=true){
  const n=navegador(retraso,conBloqueo),a=n.abrir(),b=n.abrir()
  a.progreso.guardar()
  await esperar(retraso+10)
  b.progreso.recuperar(b.progreso.leer())
  return {a,b}
}
const responder=(t,id)=>{t.progreso.retos.responder(id,true);t.local.visitar(id)}

for(const [retraso,conBloqueo] of [[20,true],[300,true],[20,false]])
  test(`Responder en dos pestañas a la vez conserva todo (${retraso} ms, bloqueo ${conBloqueo})`,async()=>{
    const {a,b}=await dosPestanas(retraso,conBloqueo)
    a.progreso.practica={uno:{nivel:2}}
    b.progreso.practica={dos:{nivel:3}}
    responder(a,'uno')
    responder(b,'dos')
    await esperar(retraso*3+40)
    for(const t of [a,b]){
      assert.deepEqual(aciertos(t),{uno:true,dos:true})
      assert.equal(t.progreso.leer().practica.uno.nivel,2)
      assert.equal(t.progreso.leer().practica.dos.nivel,3)
      assert.deepEqual([...t.avisos],[])
    }
  })

test('Varias respuestas seguidas se escriben al momento, sin esperar turno',async()=>{
  const {a}=await dosPestanas()
  responder(a,'uno')
  responder(a,'dos')
  await esperar(0)
  assert.deepEqual(aciertos(a),{uno:true,dos:true})
})

test('Cerrar una pestaña recién respondida no pierde ninguno de los dos aciertos',async()=>{
  const {a,b}=await dosPestanas()
  responder(a,'uno')
  responder(b,'dos')
  await esperar(0)
  b.cerrar()
  await esperar(80)
  assert.deepEqual(aciertos(a),{uno:true,dos:true})
})

test('Si otra pestaña borra el progreso, no vuelve a aparecer',async()=>{
  const {a,b}=await dosPestanas()
  a.local.ejecutar(()=>a.progreso.borrar())
  responder(b,'dos')
  await esperar(120)
  for(const t of [a,b]){
    assert.equal(t.progreso.leer(),null)
    assert.equal(t.progreso.activo,false)
  }
  assert.ok(b.avisos.some(([texto,alerta])=>alerta&&texto.includes('Otra pestaña')))
})

test('Sustituir la copia en otra pestaña se respeta',async()=>{
  const {a,b}=await dosPestanas()
  responder(a,'uno')
  await esperar(40)
  b.progreso.activo=false
  b.progreso.retos.cargar({dos:true})
  b.progreso.guardar()
  await esperar(80)
  assert.deepEqual(aciertos(a),{dos:true})
})

test('Guardar de nuevo en otra pestaña justo después de borrar se respeta',async()=>{
  const {a,b}=await dosPestanas()
  a.local.ejecutar(()=>a.progreso.borrar())
  await esperar(40)
  b.progreso.retos.responder('dos',true)
  b.local.guardar()
  await esperar(80)
  for(const t of [a,b])assert.deepEqual(aciertos(t),{dos:true})
})

test('Corregir a fallo se respeta y las pestañas no se reescriben sin parar',async()=>{
  const {a,b}=await dosPestanas()
  responder(a,'uno');await esperar(40)
  responder(b,'dos');await esperar(40)
  let avisos=0
  for(const t of [a,b])t.window.addEventListener('storage',()=>avisos++)
  a.progreso.retos.responder('uno',false)
  a.local.visitar('uno')
  await esperar(200)
  assert.equal(avisos,1)
  for(const t of [a,b])assert.deepEqual(aciertos(t),{uno:false,dos:true})
})

test('Borrar sin haber recuperado tampoco deja que el progreso reaparezca',async()=>{
  const n=navegador(20),a=n.abrir(),b=n.abrir()
  b.progreso.guardar()
  await esperar(30)
  a.local.ejecutar(()=>a.progreso.borrar())
  responder(b,'dos')
  await esperar(120)
  for(const t of [a,b])assert.equal(t.progreso.leer(),null)
})

test('Restaurar una copia ya conocida se respeta',async()=>{
  const {a,b}=await dosPestanas()
  const copia=b.localStorage.getItem(b.progreso.clave)
  responder(a,'uno');await esperar(40)
  b.localStorage.setItem(b.progreso.clave,copia)
  await esperar(80)
  for(const t of [a,b])assert.deepEqual(aciertos(t),{})
})

test('Ráfagas cruzadas en tres pestañas conservan aciertos y datos anidados',async()=>{
  for(let ronda=0;ronda<12;ronda++){
    const n=navegador(3,ronda%2===0),t=[n.abrir(),n.abrir(),n.abrir()]
    t[0].progreso.guardar()
    await esperar(8)
    for(const x of t.slice(1))x.progreso.recuperar(x.progreso.leer())
    for(const [i,id] of ['uno','dos','uno','dos'].entries()){
      const x=t[(ronda+i*(1+ronda%3))%3]
      x.progreso.practica[id]={nivel:i+1,pasos:{lista:[id]}}
      responder(x,id)
      if(ronda%4)await esperar(ronda%4)
    }
    await esperar(50)
    for(const x of t){
      assert.deepEqual(aciertos(x),{uno:true,dos:true},'ronda '+ronda)
      assert.deepEqual(JSON.parse(JSON.stringify(x.progreso.leer().practica)),
        {uno:{nivel:3,pasos:{lista:['uno']}},dos:{nivel:4,pasos:{lista:['dos']}}},'ronda '+ronda)
    }
  }
})

test('Recuperar una sustitución no vuelve a mezclar las respuestas anteriores',async()=>{
  const {a,b}=await dosPestanas()
  responder(a,'uno');await esperar(40)
  b.progreso.activo=false
  b.progreso.retos.cargar({})
  b.progreso.guardar()
  await esperar(40)
  a.progreso.recuperar(a.progreso.leer())
  responder(a,'dos')
  await esperar(80)
  for(const t of [a,b])assert.deepEqual(aciertos(t),{dos:true})
})

test('Una corrección hecha tras un guardado fallido no se revierte',async()=>{
  const {a}=await dosPestanas()
  const escribir=a.localStorage.setItem
  a.localStorage.setItem=()=>{throw Object.assign(Error(),{name:'QuotaExceededError'})}
  responder(a,'uno');await esperar(20)
  a.localStorage.setItem=escribir
  a.progreso.retos.responder('uno',false)
  a.local.visitar('uno');await esperar(40)
  assert.deepEqual(aciertos(a),{uno:false})
})

test('Con doce pestañas y una corrección las escrituras terminan y se respeta',async()=>{
  const n=navegador(3),t=Array.from({length:12},()=>n.abrir())
  t[0].progreso.guardar();await esperar(10)
  const responderEn=async(x,id,ok)=>{
    x.progreso.recuperar(x.progreso.leer())
    x.progreso.retos.responder(id,ok);x.local.visitar(id)
    await esperar(10)
  }
  await responderEn(t[0],'uno',true)
  await responderEn(t[1],'uno',false)
  for(const [i,x] of t.slice(2).entries())await responderEn(x,'dos',i%2===0)
  await esperar(50)
  let avisos=0
  for(const x of t)x.window.addEventListener('storage',()=>avisos++)
  await esperar(100)
  for(const x of t)x.cerrar()
  assert.equal(avisos,0)
  assert.deepEqual(aciertos(t[0]),{uno:false,dos:false})
})

test('Las marcas de pestañas cerradas hace rato no se acumulan',async()=>{
  const {a}=await dosPestanas()
  const copia=a.progreso.leer()
  copia.visto.antigua=Date.now()-3600000
  a.localStorage.setItem(a.progreso.clave,JSON.stringify(copia))
  responder(a,'uno');await esperar(20)
  assert.deepEqual(Object.keys(a.progreso.leer().visto),[a.progreso.pestana])
})

test('Un guardado fallido tras una sustitución no la mezcla con lo anterior',async()=>{
  const {a,b}=await dosPestanas()
  responder(a,'uno');await esperar(40)
  b.progreso.activo=false
  b.progreso.retos.cargar({})
  b.progreso.guardar()
  await esperar(40)
  const escribir=a.localStorage.setItem
  a.localStorage.setItem=()=>{throw Object.assign(Error(),{name:'QuotaExceededError'})}
  responder(a,'dos');await esperar(20)
  a.localStorage.setItem=escribir
  a.local.visitar('dos');await esperar(80)
  for(const t of [a,b])assert.deepEqual(aciertos(t),{dos:true})
})

test('Atrasar el reloj no revierte una corrección',async()=>{
  const {a,b}=await dosPestanas()
  responder(a,'dos');await esperar(40)
  for(const t of [a,b])vm.runInContext('{const ahora=Date.now;Date.now=()=>ahora()-3600000}',t)
  b.progreso.recuperar(b.progreso.leer())
  responder(b,'uno');await esperar(40)
  a.progreso.recuperar(a.progreso.leer())
  a.progreso.retos.responder('uno',false)
  a.local.visitar('uno');await esperar(100)
  for(const t of [a,b])assert.deepEqual(aciertos(t),{uno:false,dos:true})
})

test('Restaurar y recuperar una copia anterior no repone lo que esta quitó',async()=>{
  const {a,b}=await dosPestanas()
  const copia=a.localStorage.getItem(a.progreso.clave)
  responder(a,'uno');await esperar(40)
  a.localStorage.setItem(a.progreso.clave,copia)
  await esperar(40)
  for(const t of [a,b])t.progreso.recuperar(t.progreso.leer())
  responder(b,'dos');await esperar(100)
  for(const t of [a,b])assert.deepEqual(aciertos(t),{dos:true})
})

test('Una copia restaurada no recibe de vuelta lo quitado desde otra pestaña sin Recuperar',async()=>{
  const {a,b}=await dosPestanas()
  const copia=a.localStorage.getItem(a.progreso.clave)
  responder(a,'uno');await esperar(40)
  b.localStorage.setItem(b.progreso.clave,copia)
  await esperar(40)
  b.progreso.recuperar(b.progreso.leer())
  responder(b,'dos');await esperar(100)
  for(const t of [a,b])assert.deepEqual(aciertos(t),{dos:true})
})

test('La pestaña que borró no vuelve a borrar una copia restaurada a mano',async()=>{
  const {a,b}=await dosPestanas()
  const copia=a.localStorage.getItem(a.progreso.clave)
  a.local.ejecutar(()=>a.progreso.borrar())
  await esperar(40)
  b.localStorage.setItem(b.progreso.clave,copia)
  await esperar(40)
  b.progreso.recuperar(b.progreso.leer())
  responder(b,'dos');await esperar(100)
  for(const t of [a,b])assert.deepEqual(aciertos(t),{dos:true})
})
