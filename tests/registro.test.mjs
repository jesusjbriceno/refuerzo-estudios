import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import registro from '../comun/materias.js'
import compat from '../comun/compatibilidad.js'
import esperado from './registro-esperado.cjs'
import {dirCentro} from '../scripts/centro.mjs'
import {cargarCentro} from '../scripts/esquemas.mjs'

const raiz=dirname(dirname(fileURLToPath(import.meta.url)))

function renombrarOrden(valor){
  if(Array.isArray(valor))return valor.map(renombrarOrden)
  if(valor&&typeof valor==='object'){
    const salida={}
    for(const [clave,contenido] of Object.entries(valor))
      salida[clave==='centro'?'orden':clave]=renombrarOrden(contenido)
    return salida
  }
  return valor
}

function valorDe(fn,dato){
  try{return {ok:true,valor:fn(dato)}}
  catch(error){return {ok:false,error:error.constructor.name}}
}

test('El núcleo no contiene datos de un centro concreto',()=>{
  const archivos=['comun/materias.js','comun/compatibilidad.js','recorrido.js',
    ...readdirSync('scripts').filter(nombre=>nombre.endsWith('.mjs')).map(nombre=>'scripts/'+nombre)]
  const datos=['4-eso','fisica','filosofia','matematicas','biologia',
    'caminodeclase:4-eso','camino.filosofia','Física','Filosofía','Matemáticas','Biología']
  const apariciones=[]
  for(const archivo of archivos){
    const fuente=readFileSync(archivo,'utf8')
    for(const dato of datos)
      if(fuente.includes(dato))apariciones.push(archivo+': '+dato)
  }
  assert.deepEqual(apariciones,[],'El núcleo contiene datos del centro: '+apariciones.join(', '))
})

test('El registro derivado del catálogo equivale a la instantánea de 4840a8d',()=>{
  assert.deepEqual(Object.keys(registro).sort(),['entregas','materias','prepararMaterias'])
  const actual=JSON.parse(JSON.stringify({materias:registro.materias,entregas:registro.entregas}))
  assert.deepEqual(actual,renombrarOrden(esperado))
})

test('index incrusta el catálogo y los puestos; las fuentes de materia no llevan cromo',()=>{
  const {catalogo,interacciones}=cargarCentro(dirCentro)
  const leer=(html,id)=>{
    const bloque=html.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)</script>'))
    assert.ok(bloque,id+' incrustado')
    assert.ok(!bloque[1].includes('<'),id+' escapa <')
    return JSON.parse(bloque[1])
  }
  const html=readFileSync('index.html','utf8')
  assert.deepEqual(leer(html,'catalogo'),catalogo,'index.html catálogo')
  assert.deepEqual(leer(html,'puestos'),interacciones.puestos,'index.html puestos')
  for(const m of registro.entregas){
    const fuente=readFileSync(m.href,'utf8')
    assert.ok(!fuente.includes('id="catalogo"'),m.href)
    assert.ok(!fuente.includes('id="puestos"'),m.href)
  }
})

test('Los adaptadores genéricos conservan claves, migraciones, normalización y errores',()=>{
  const antiguos={
    indices:{
      claves:['caminodeclase:4-eso:fisica:fisica-t1:v1','cambiodeclase:4-eso:fisica:fisica-t1:v1','entreclases:4-eso:fisica:fisica-t1:v1'],
      migrar(dato){
        const orden=['orbitas','movimiento','caida','fuerzas','polea','muelle','giro']
        if(!dato?.results||typeof dato.results!=='object'||Array.isArray(dato.results))throw Error()
        const results=Object.fromEntries(Object.entries(dato.results).filter(([i])=>orden[i]).map(([i,v])=>[orden[i],v]))
        return {last:orden[dato.last],results}
      }
    },
    lista:{
      claves:['camino.filosofia.cafe.v1'],
      migrar(dato){
        if(!Array.isArray(dato)||dato.some(id=>typeof id!=='string'))throw Error()
        return {results:Object.fromEntries(dato.map(id=>[id,true]))}
      }
    },
    niveles:{
      normalizar(datos,ids){
        return Object.fromEntries(ids.map(id=>{
          const nivel=datos?.[id]?.nivel
          return [id,{nivel:[1,2,3].includes(nivel)?nivel:0,final:datos?.[id]?.final===true}]
        }))
      }
    }
  }
  const genericos={
    indices:compat.indices({
      claves:[...antiguos.indices.claves],
      orden:['orbitas','movimiento','caida','fuerzas','polea','muelle','giro']
    }),
    lista:compat.lista({claves:[...antiguos.lista.claves]}),
    niveles:compat.niveles()
  }
  for(const tipo of ['indices','lista','niveles'])
    assert.deepEqual(genericos[tipo].claves,antiguos[tipo].claves,tipo+' claves')

  const entradasIndices=[
    {last:0,results:{0:true,1:false,2:true,7:true}},
    {last:'5',results:{5:true}},
    {last:99,results:{}},
    {results:{3:true}},
    null,undefined,0,'x',{},{results:null},{results:[]},{results:'x'}
  ]
  for(const dato of entradasIndices)
    assert.deepEqual(valorDe(genericos.indices.migrar,dato),valorDe(antiguos.indices.migrar,dato),'indices '+JSON.stringify(dato))

  const entradasLista=[
    ['m','mileto'],['m','mileto','ajeno'],[],['x','x'],
    null,undefined,0,'x',{},[1],['a',null],{0:'a'}
  ]
  for(const dato of entradasLista)
    assert.deepEqual(valorDe(genericos.lista.migrar,dato),valorDe(antiguos.lista.migrar,dato),'lista '+JSON.stringify(dato))

  const ids=['a','b','c']
  const entradasNiveles=[
    undefined,null,{},{a:{nivel:2,final:true},b:{nivel:80,final:'sí'},c:{nivel:1,final:false}},
    {a:{nivel:3,final:true},b:{nivel:0,final:true}},{a:null,b:[]},[{nivel:1,final:true}]
  ]
  for(const datos of entradasNiveles){
    assert.deepEqual(genericos.niveles.normalizar(datos,ids),antiguos.niveles.normalizar(datos,ids),
      'niveles '+JSON.stringify(datos))
    assert.deepEqual(genericos.niveles.normalizar(datos,['0']),antiguos.niveles.normalizar(datos,['0']))
  }
})

test('prepararMaterias deriva curso, periodos, hash y estante de los datos del centro',()=>{
  const catalogo={
    cursos:[{id:'1-bach',nombre:'1.º de Bachillerato'}],
    periodos:[{id:'anual',nombre:'Curso completo',abreviatura:'An.'}],
    materias:[{
      curso:'1-bach',id:'lengua',nombre:'Lengua',marca:'Len.',descripcion:'Prueba.',
      hash:'lengua',logo:true,
      entregas:[{trimestre:'anual',recursos:['a.js'],datos:['banco']}]
    }]
  }
  const puestos=[{materia:'1-bach/lengua',nodo:'0',rumbo:0,pin:[10,20],accion:'lengua',orden:12.5}]
  const [materia]=registro.prepararMaterias(catalogo,puestos)
  assert.equal(materia.cursoNombre,'1.º de Bachillerato')
  assert.equal(materia.orden,12.5)
  assert.equal(materia.centro,undefined)
  assert.equal(materia.hash,'lengua')
  assert.equal(materia.href,'1-bach/lengua/anual/index.html')
  assert.equal(materia.periodo,'Curso completo')
  assert.equal(materia.abreviatura,'An.')
  assert.deepEqual(materia.recursos,['a.js'])
  assert.deepEqual(materia.datos,['banco'])
  assert.equal(materia.logo,true)
  assert.equal(materia.entregas.length,1)
  assert.throws(()=>registro.prepararMaterias(catalogo,[]),/puesto/i)
})

test('un JSON mal escrito en el centro nombra el archivo al cargar el registro en Node',async()=>{
  const {mkdirSync,copyFileSync,writeFileSync,rmSync}=await import('node:fs')
  const {spawnSync}=await import('node:child_process')
  const id='roto-'+process.pid
  const dir='centros/'+id
  mkdirSync(dir)
  try{
    copyFileSync('centros/camino-de-clase/centro.json',dir+'/centro.json')
    copyFileSync('centros/camino-de-clase/interacciones.json',dir+'/interacciones.json')
    writeFileSync(dir+'/catalogo.json','{"cursos":[],}')
    const r=spawnSync(process.execPath,['-e',"require('./comun/materias.js')"],{env:{...process.env,CENTRO:id},encoding:'utf8'})
    assert.notEqual(r.status,0)
    assert.match(r.stderr,new RegExp('JSON inválido en centros/'+id+'/catalogo\\.json'))
  }finally{rmSync(dir,{recursive:true,force:true})}
})
