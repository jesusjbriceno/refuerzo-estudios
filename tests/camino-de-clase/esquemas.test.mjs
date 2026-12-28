import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,copyFileSync,mkdirSync,mkdtempSync,rmSync,symlinkSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'
import {runInNewContext} from 'node:vm'
import {spawnSync} from 'node:child_process'
import {dirCentro} from '../../scripts/centro.mjs'
import {cargarCentro,aMotor,validarCentro,esquemaDatosCentro,planoCentro} from '../../scripts/esquemas.mjs'

const require=createRequire(import.meta.url)
const raiz=dirname(dirname(dirname(fileURLToPath(import.meta.url))))
const registro=require('../../comun/materias.js')
const compat=require('../../comun/compatibilidad.js')
const {resolver,seleccionar,preparar}=runInNewContext(
  readFileSync(join(raiz,'recorrido/motor.js'),'utf8')+'\n;({resolver, seleccionar, preparar})',{URL})

const datos=cargarCentro(dirCentro)
const {navegacion,interacciones,catalogo,planes}=datos
const esperado=JSON.parse(readFileSync(join(raiz,'tests/camino-de-clase/recorrido.esperado.json'),'utf8'))

function errorDe(mutador){
  const copia=structuredClone(datos)
  mutador(copia)
  let error
  try{validarCentro(copia)}catch(e){error=e}
  assert.ok(error,'La validación debía fallar')
  return error.message
}

test('cargarCentro valida y carga el centro camino-de-clase',()=>{
  assert.equal(datos.centro.nombre,'Camino de Clase')
  assert.equal(catalogo.materias.length,9)
  assert.deepEqual(Object.keys(planes).sort(),['4-eso/fisica','4-eso/matematicas-b'])
  assert.equal(esquemaDatosCentro.safeParse(datos).success,true)
})

test('aMotor reproduce el plano y el inicio de la caracterización',()=>{
  const motor=aMotor(navegacion)
  assert.deepEqual(motor.inicio,esperado.inicio)
  assert.deepEqual(motor.nodos,esperado.nodos)
  const preparado=preparar(aMotor(navegacion),'https://example.org/')
  assert.ok(preparado)
  const destino=resolver(preparado,motor.inicio,'avanzar').destino
  assert.equal(destino.nodo,'uno')
  assert.equal(destino.rumbo,90)
})

test('alias y puestos reproducen los enlaces directos',()=>{
  const enlaces={'(sin enlace)':navegacion.inicio.nodo+'-'+navegacion.inicio.rumbo}
  // Un alias de aula aterriza en la pared frontal de la sala del nodo: el rumbo
  // opuesto a la salida de la entrada que la comunica con el pasillo.
  const rumboAlias=nodo=>{
    const destino=navegacion.nodos.find(n=>n.id===nodo)
    const sala=navegacion.salas.find(s=>s.id===destino?.sala)
    if(!sala)return 0
    const entrada=navegacion.nodos.find(n=>n.id===sala.entrada)
    const fuera=Object.entries(entrada.salidas).find(([,salida])=>{
      const otro=navegacion.nodos.find(n=>n.id===salida.a)
      return !otro||otro.sala!==sala.id
    })
    return fuera?(Number(fuera[0])+180)%360:0
  }
  for(const [fragmento,nodo] of Object.entries(navegacion.alias)) enlaces['#'+fragmento]=nodo+'-'+rumboAlias(nodo)
  for(const m of catalogo.materias){
    const puesto=interacciones.puestos.find(p=>p.materia===m.curso+'/'+m.id)
    assert.ok(puesto,'puesto de '+m.id)
    m.entregas.forEach((entrega,i)=>{
      const hash=i?m.hash+'-'+entrega.trimestre:m.hash
      enlaces['#'+hash]=puesto.nodo+'-'+puesto.rumbo
    })
  }
  assert.deepEqual(enlaces,esperado.enlaces)
})

test('cada pose reproduce etiquetas de paso, retroceso y zonas exteriores',()=>{
  const nodos=new Map(navegacion.nodos.map(n=>[n.id,n]))
  const cardinales=['Norte','Este','Sur','Oeste']
  for(const [clave,pose] of Object.entries(esperado.poses)){
    if(pose.fallo)continue
    const [id,rumboTexto]=clave.split('-')
    const h=Number(rumboTexto)
    const nodo=nodos.get(id)
    if(!nodo.sala){
      const zona=(nodo.zona??nodo.nombre)+' · '+cardinales[h/90]
      assert.equal(pose.zona,zona,clave+' zona')
    }
    const salida=nodo.salidas[String((h+180)%360)]
    const activo=!!salida&&salida.atras!==false
    assert.equal(pose.botones.back.activo,activo,clave+' retroceso activo')
    if(activo)assert.equal(pose.botones.back.texto,salida.atras??'Retroceder',clave+' texto retroceso')
    const siguiente=nodo.salidas[String(h)]
    const puestoAqui=interacciones.puestos.some(p=>p.nodo===id&&p.rumbo===h)
    if(pose.botones.go.activo&&!puestoAqui&&siguiente&&!nodos.get(siguiente.a).estante)
      assert.equal(pose.botones.go.texto,siguiente.etiqueta??'Avanzar por el pasillo',clave+' texto avance')
  }
})

test('catálogo y puestos reconstruyen el registro actual',()=>{
  assert.equal(registro.materias.length,catalogo.materias.length)
  const campos=['curso','id','nombre','marca','descripcion','hash','accion','nodo','rumbo','pin','pared','atajo','datos','recursos','logo']
  for(const actual of registro.materias){
    const materia=catalogo.materias.find(m=>m.curso===actual.curso&&m.id===actual.id)
    assert.ok(materia,'materia '+actual.id)
    const puesto=interacciones.puestos.find(p=>p.materia===materia.curso+'/'+materia.id)
    assert.ok(puesto,'puesto '+actual.id)
    const entrega=materia.entregas[0]
    const recombinada={
      curso:materia.curso,id:materia.id,nombre:materia.nombre,marca:materia.marca,
      descripcion:entrega.descripcion??materia.descripcion,hash:materia.hash,
      accion:puesto.accion,nodo:puesto.nodo,rumbo:puesto.rumbo,pin:puesto.pin,
      pared:puesto.pared,atajo:puesto.atajo,datos:entrega.datos,recursos:entrega.recursos,
      logo:materia.logo,orden:puesto.orden
    }
    for(const campo of campos)assert.deepEqual(recombinada[campo],actual[campo],actual.id+' '+campo)
    assert.deepEqual(recombinada.orden,actual.orden,actual.id+' orden')
    assert.equal(materia.entregas.length,actual.entregas.length,actual.id+' entregas')
    materia.entregas.forEach((e,i)=>{
      const hash=i?materia.hash+'-'+e.trimestre:materia.hash
      const href=[materia.curso,materia.id,e.trimestre,'index.html'].join('/')
      const a=actual.entregas[i]
      assert.equal(hash,a.hash,actual.id+' hash '+i)
      assert.equal(href,a.href,actual.id+' href '+i)
      assert.equal(['caminodeclase',materia.curso,materia.id,e.trimestre,'v2'].join(':'),
        ['caminodeclase',a.curso,a.id,a.trimestre,'v2'].join(':'),actual.id+' clave '+i)
      assert.deepEqual(e.recursos,a.recursos,actual.id+' recursos '+i)
      assert.deepEqual(e.datos,a.datos,actual.id+' datos '+i)
      assert.equal(e.descripcion??materia.descripcion,a.descripcion,actual.id+' descripcion '+i)
    })
  }
})

test('los periodos coinciden con los definidos en el catálogo',()=>{
  const copia=structuredClone(catalogo)
  const base=copia.materias[0]
  base.entregas.push(
    {trimestre:'segundo-trimestre',recursos:[]},
    {trimestre:'tercer-trimestre',recursos:[]}
  )
  const [conTrimestres]=registro.prepararMaterias(copia,interacciones.puestos)
  const esperados=conTrimestres.entregas.map(e=>({id:e.trimestre,nombre:e.periodo,abreviatura:e.abreviatura}))
  assert.deepEqual(catalogo.periodos,esperados)
})

test('la compatibilidad del catálogo usa los adaptadores genéricos',()=>{
  const porId=id=>catalogo.materias.find(m=>m.id===id).compatibilidad
  const fisica=porId('fisica')
  assert.equal(fisica.tipo,'indices')
  const indices=compat.indices(fisica)
  assert.deepEqual(indices.claves,fisica.claves)
  assert.equal(fisica.orden.length,7)
  for(let i=0;i<fisica.orden.length;i++){
    const r=indices.migrar({last:i,results:{[i]:true}})
    assert.equal(r.last,fisica.orden[i])
    assert.deepEqual(r.results,{[fisica.orden[i]]:true})
  }
  const filosofia=porId('filosofia')
  assert.equal(filosofia.tipo,'lista')
  const lista=compat.lista(filosofia)
  assert.deepEqual(lista.claves,filosofia.claves)
  assert.equal(porId('matematicas-b').tipo,'niveles')
  assert.equal(typeof compat.niveles().normalizar,'function')
  const matematicas2=catalogo.materias.find(m=>m.curso==='2-eso'&&m.id==='matematicas')
  assert.deepEqual(matematicas2.compatibilidad,{
    tipo:'traslado',claves:['caminodeclase:1-eso:matematicas:primer-trimestre:v2']
  })
  const traslado=compat.traslado(matematicas2.compatibilidad)
  assert.deepEqual(traslado.claves,matematicas2.compatibilidad.claves)
  const copia={last:'ascensor',results:{ascensor:true,fichas:false},practica:{}}
  assert.deepEqual(traslado.migrar(copia),copia)
})

test('El aula de 2.º ESO es una sala propia con la puerta en dos',()=>{
  assert.equal(navegacion.salas.length,3)
  assert.deepEqual(navegacion.salas[1],{id:'aula2',nombre:'2.º ESO',entrada:'aula2',
    fondos:{'0':'aulas/aula-2eso-oeste.webp','90':'aulas/aula-2eso.webp','180':'aulas/aula-2eso-este.webp','270':'aulas/aula-2eso.webp'}})
  const entrada=navegacion.nodos.find(n=>n.id==='aula2')
  assert.deepEqual(entrada.salidas['90'],{a:'estante2',etiqueta:'Ir a la estantería',atras:'Ir a la estantería'})
  assert.deepEqual(entrada.salidas['270'],{a:'dos',etiqueta:'Salir del aula',atras:'Salir del aula'})
  const estante=navegacion.nodos.find(n=>n.id==='estante2')
  assert.equal(estante.estante,true)
  assert.deepEqual(estante.salidas['270'],{a:'aula2',etiqueta:'Volver al aula',atras:'Volver al aula'})
  const uno=navegacion.nodos.find(n=>n.id==='uno')
  assert.deepEqual(uno.bloqueos,{'90':'1.º ESO · Aula cerrada'})
  assert.equal(uno.salidas['90'],undefined)
  const dos=navegacion.nodos.find(n=>n.id==='dos')
  assert.equal(dos.bloqueos,undefined)
  assert.deepEqual(dos.salidas['90'],{a:'aula2',etiqueta:'Entrar en 2.º ESO',atras:false})
  assert.deepEqual(interacciones.puestos.find(p=>p.materia==='2-eso/matematicas'),
    {materia:'2-eso/matematicas',nodo:'estante2',rumbo:90,pin:[50,51],accion:'mates2'})
  assert.equal(navegacion.alias.aula2,'aula2')
  assert.equal(navegacion.alias['matematicas-1eso'],'estante2')
  assert.equal(navegacion.alias.aula1,'aula2','el enlace antiguo del aula de 1.º lleva a la de 2.º')
  assert.equal(catalogo.cursos.find(c=>c.id==='1-eso'),undefined)
  assert.deepEqual(catalogo.cursos.find(c=>c.id==='2-eso'),{id:'2-eso',nombre:'2.º de ESO'})
  assert.equal(catalogo.materias.find(m=>m.curso==='2-eso'&&m.id==='matematicas').hash,'matematicas-2eso')
})

test('Primaria avanza una parada por curso y solo 5.º abre su aula',()=>{
  const nodo=id=>navegacion.nodos.find(n=>n.id===id)
  const paradas=['primaria','prim2','prim3','prim4','prim5']
  assert.equal(nodo('0').salidas['180'].a,'primaria')
  paradas.forEach((id,i)=>{
    const n=nodo(id)
    assert.deepEqual(n.xy,[0,-1-i],id+' posición')
    assert.equal(new Set(Object.values(n.vistas)).size,4,id+' tiene una vista por rumbo')
    assert.equal(n.salidas['0'].a,i?paradas[i-1]:'0',id+' vuelve')
    if(i<4){
      assert.equal(n.salidas['180'].a,paradas[i+1],id+' avanza')
      assert.deepEqual(n.bloqueos,{'90':(i+1)+'.º de Primaria · Aula cerrada'})
      assert.equal(n.salidas['90'],undefined)
    }
  })
  assert.deepEqual(nodo('prim5').bloqueos,{'180':'6.º de Primaria · Próximamente'})
  assert.deepEqual(nodo('prim5').salidas['90'],{a:'aula5p',etiqueta:'Entrar en 5.º de Primaria',atras:false})
  assert.deepEqual(navegacion.salas[2],{id:'aula5p',nombre:'5.º de Primaria',entrada:'aula5p',
    fondos:{'0':'aulas/aula-5primaria-oeste.webp','90':'aulas/aula-5primaria.webp','180':'aulas/aula-5primaria-este.webp','270':'aulas/aula-5primaria.webp'}})
  assert.equal(nodo('aula5p').salidas['270'].a,'prim5')
  assert.equal(nodo('estante5p').estante,true)
  assert.deepEqual(interacciones.puestos.find(p=>p.materia==='5-primaria/matematicas'),
    {materia:'5-primaria/matematicas',nodo:'estante5p',rumbo:90,pin:[50,51],accion:'mates5p'})
  assert.deepEqual(interacciones.puestos.find(p=>p.materia==='5-primaria/lengua'),
    {materia:'5-primaria/lengua',nodo:'estante5p',rumbo:90,pin:[24,51],accion:'lengua5p'})
  assert.deepEqual(interacciones.puestos.find(p=>p.materia==='5-primaria/sociales'),
    {materia:'5-primaria/sociales',nodo:'estante5p',rumbo:90,pin:[44,11],accion:'sociales5p'})
  assert.equal(nodo('estante5p').nombre,'Estantería · Lengua, Matemáticas y Sociales')
})

test('La estantería reserva su pin en la vista frontal de su sala',()=>{
  const msg=errorDe(d=>{
    d.interacciones.proximas.push({id:'ingles',nombre:'Inglés',pin:[52,51]})
  })
  assert.match(msg,/demasiado próximos en 2-0: Física y Inglés/)
  assert.match(msg,/demasiado próximos en aula2-90: Matemáticas y Inglés/)
})

test('próximas, pines y etiquetas de salida llegan al plano del recorrido',()=>{
  const plano=planoCentro(datos)
  assert.deepEqual(plano.motor,aMotor(navegacion))
  assert.deepEqual(plano.proximas,interacciones.proximas)
  assert.deepEqual(plano.pines,interacciones.pines)
  assert.deepEqual(plano.pines,[
    {nodo:'uno',rumbo:90,pin:[15,48],texto:'Hacia 4.º ESO',accion:'girarIzq'},
    {nodo:'uno',rumbo:0,pin:[12,48],texto:'Girar al patio',accion:'girarIzq'},
    {nodo:'uno',rumbo:180,pin:[82,48],texto:'Girar al patio',accion:'girarDer'}
  ])
  assert.equal(plano.nodos.salida.atras,'Entrar en Secundaria')
  assert.equal(plano.nodos['2'].salidas['90'].atras,false)
  assert.equal(plano.nodos['2'].salidas['180'].etiqueta,'Salir del aula')
  assert.deepEqual(plano.nodos['2'].salidas['270'],{etiqueta:'Acercarse a Filosofía',atras:false})
  assert.deepEqual(plano.nodos.filosofia.salidas['90'],{etiqueta:'Volver al aula',atras:'Volver al aula'})
  assert.deepEqual(plano.salas,navegacion.salas)
  assert.deepEqual(plano.alias,navegacion.alias)
  assert.deepEqual(interacciones.puestos.map(p=>p.atajo),[
    undefined,undefined,undefined,[92,50],[8,50],undefined,undefined,undefined,undefined
  ])
})

test('Las formas inválidas de cada archivo nombran la ruta en español',()=>{
  assert.match(errorDe(d=>{d.centro.nombre=123}),/centro\.nombre: .*(texto|número)/i)
  assert.match(errorDe(d=>{delete d.navegacion.nodos[0].nombre}),/navegacion\.nodos\.0\.nombre: /)
  assert.match(errorDe(d=>{d.navegacion.nodos[0].salidas['45']={a:'uno'}}),
    /navegacion\.nodos\.0\.salidas\.45: /)
  assert.match(errorDe(d=>{delete d.interacciones.puestos[0].accion}),/interacciones\.puestos\.0\.accion: /)
  assert.match(errorDe(d=>{d.catalogo.materias[0].logo='sí'}),/catalogo\.materias\.0\.logo: /)
  assert.match(errorDe(d=>{delete d.planes['4-eso/fisica'].periodos}),/planes\.4-eso\/fisica\.periodos: /)
})

test('Rechaza inicio y alias con nodos inexistentes',()=>{
  assert.match(errorDe(d=>{d.navegacion.inicio.nodo='fantasma'}),/navegacion\.inicio\.nodo: .*fantasma/)
  assert.match(errorDe(d=>{d.navegacion.alias.aula='fantasma'}),/navegacion\.alias\.aula: .*fantasma/)
})

test('Rechaza salidas a nodos inexistentes o con rumbo incoherente',()=>{
  assert.match(errorDe(d=>{d.navegacion.nodos.find(n=>n.id==='salida').salidas['90'].a='fantasma'}),
    /navegacion\.nodos\.\d+\.salidas\.90\.a: .*fantasma/)
  assert.match(errorDe(d=>{d.navegacion.nodos.find(n=>n.id==='salida').salidas['180']={a:'uno'}}),
    /navegacion\.nodos\.\d+\.salidas\.180: .*(dirección|rumbo)/i)
})

test('Rechaza salas, entradas y nodos de sala incoherentes',()=>{
  assert.match(errorDe(d=>{d.navegacion.salas[0].entrada='fantasma'}),
    /navegacion\.salas\.0\.entrada: .*fantasma/)
  assert.match(errorDe(d=>{d.navegacion.nodos.find(n=>n.id==='2').sala='otra'}),
    /navegacion\.salas\.0\.entrada: .*no pertenece/)
  assert.match(errorDe(d=>{d.navegacion.nodos.find(n=>n.id==='3').sala='fantasma'}),
    /navegacion\.nodos\.\d+\.sala: .*fantasma/)
})

test('Rechaza puestos sin primer plano desde la entrada o sin atajo en pared',()=>{
  assert.match(errorDe(d=>{
    d.navegacion.nodos.push({id:'fondo',nombre:'Fondo',xy:[1,5],sala:'aula',salidas:{}})
    d.interacciones.puestos.find(p=>p.materia.endsWith('/biologia')).nodo='fondo'
  }),/interacciones\.puestos\.\d+\.nodo: .*(primer plano|un solo paso)/)
  assert.match(errorDe(d=>{
    delete d.interacciones.puestos.find(p=>p.materia.endsWith('/biologia')).atajo
  }),/interacciones\.puestos\.\d+\.atajo: /)
})

test('Rechaza nodos fuera de sala sin las cuatro vistas',()=>{
  assert.match(errorDe(d=>{delete d.navegacion.nodos.find(n=>n.id==='0').vistas}),
    /navegacion\.nodos\.\d+\.vistas: /)
  assert.match(errorDe(d=>{delete d.navegacion.nodos.find(n=>n.id==='0').vistas['90']}),
    /navegacion\.nodos\.\d+\.vistas\.90: /)
})

test('Rechaza puestos con materia o nodo inexistentes y acciones repetidas',()=>{
  assert.match(errorDe(d=>{d.interacciones.puestos[0].materia='4-eso/inexistente'}),
    /interacciones\.puestos\.0\.materia: .*4-eso\/inexistente/)
  assert.match(errorDe(d=>{d.interacciones.puestos[0].nodo='fantasma'}),
    /interacciones\.puestos\.0\.nodo: .*fantasma/)
  assert.match(errorDe(d=>{d.interacciones.puestos[1].accion=d.interacciones.puestos[0].accion}),
    /interacciones\.puestos\.1\.accion: .*fisica/)
})

test('Rechaza hashes repetidos incluso derivados por trimestre',()=>{
  const msg=errorDe(d=>{
    const fisica=d.catalogo.materias.find(m=>m.id==='fisica')
    fisica.entregas.push({trimestre:'segundo-trimestre',recursos:[]})
    d.catalogo.materias.push({
      curso:'4-eso',id:'extra',nombre:'Extra',marca:'Ext.',descripcion:'Extra.',
      hash:'fisica-segundo-trimestre',entregas:[{trimestre:'primer-trimestre',recursos:[]}]
    })
  })
  assert.match(msg,/catalogo\.materias\.\d+\.(entregas\.\d+|hash): .*fisica-segundo-trimestre/)
})

test('Rechaza materias repetidas, cursos y trimestres inexistentes',()=>{
  assert.match(errorDe(d=>{d.catalogo.materias.push(structuredClone(d.catalogo.materias[0]))}),
    /catalogo\.materias\.\d+\.id: .*4-eso\/fisica/)
  assert.match(errorDe(d=>{d.catalogo.materias[0].entregas[0].trimestre='cuarto-trimestre'}),
    /catalogo\.materias\.0\.entregas\.0\.trimestre: .*cuarto-trimestre/)
  assert.match(errorDe(d=>{d.catalogo.materias[0].curso='3-eso'}),
    /catalogo\.materias\.0\.curso: .*3-eso/)
})

test('Rechaza pines demasiado próximos y reservas del aula',()=>{
  assert.match(errorDe(d=>{
    d.interacciones.puestos.find(p=>p.materia.endsWith('/matematicas-b')).pin=[52,52]
  }),/interacciones\.puestos\.\d+\.pin: .*demasiado próximos en 2-0/)
  assert.match(errorDe(d=>{
    d.interacciones.puestos.find(p=>p.materia.endsWith('/fisica')).atajo=[76,51]
  }),/interacciones\.puestos\.\d+\.pin: .*demasiado próximos en 2-0: Física y Matemáticas B/)
  assert.match(errorDe(d=>{
    const p=d.interacciones.puestos.find(p=>p.materia.endsWith('/filosofia'))
    p.nodo='ciencias';p.rumbo=90;p.pin=[52,56]
  }),/interacciones\.puestos\.\d+\.pin: .*demasiado próximos en ciencias-90: Biología y Geología y Filosofía/)
  assert.match(errorDe(d=>{
    d.interacciones.puestos.find(p=>p.materia.endsWith('/filosofia')).atajo=[50,51]
  }),/interacciones\.puestos\.\d+\.atajo: .*demasiado próximos en 2-0: Física y Filosofía/)
  // La materia registrada dejó de estar en próximas: la reserva se prueba con una próxima de prueba.
  assert.match(errorDe(d=>{
    d.interacciones.proximas.push({id:'quimica',nombre:'Química',pin:[52,51]})
    d.interacciones.proximas[0].pin=[52,51]
  }),/interacciones\.proximas\.0\.pin: .*demasiado próximos en 2-0: Física y Química/)
  const copia=structuredClone(datos)
  copia.interacciones.proximas.push({id:'fisica',nombre:'Física',pin:[52,51]})
  assert.doesNotThrow(()=>validarCentro(copia))
})

test('Rechaza planes incoherentes con su materia o con periodos desconocidos',()=>{
  assert.match(errorDe(d=>{d.planes['4-eso/fisica'].asignatura='matematicas-b'}),
    /planes\.4-eso\/fisica\.asignatura: .*(matematicas-b|fisica)/)
  assert.match(errorDe(d=>{d.planes['4-eso/fisica'].curso='3-eso'}),
    /planes\.4-eso\/fisica\.curso: /)
  assert.match(errorDe(d=>{d.planes['4-eso/fisica'].periodos[0].id='cuarto-trimestre'}),
    /planes\.4-eso\/fisica\.periodos\.0\.id: .*cuarto-trimestre/)
  assert.match(errorDe(d=>{delete d.planes['4-eso/fisica']}),
    /catalogo\.materias\.\d+\.plan: /)
})

test('Astro rechaza al sincronizar un centro inválido',()=>{
  const tmp=mkdtempSync(join(tmpdir(),'centro-invalido-'))
  try{
    const archivos=['package.json','astro.config.mjs',
      'scripts/centro.mjs','scripts/esquemas.mjs','src/content.config.ts',
      '4-eso/fisica/plan.json','4-eso/matematicas-b/plan.json']
    for(const rel of archivos){
      mkdirSync(dirname(join(tmp,rel)),{recursive:true})
      copyFileSync(join(raiz,rel),join(tmp,rel))
    }
    mkdirSync(join(tmp,'centros/camino-de-clase'),{recursive:true})
    for(const f of ['centro.json','navegacion.json','interacciones.json','catalogo.json'])
      copyFileSync(join(raiz,'centros/camino-de-clase',f),join(tmp,'centros/camino-de-clase',f))
    symlinkSync(join(raiz,'node_modules'),join(tmp,'node_modules'),'dir')
    mkdirSync(join(tmp,'centros/invalido'),{recursive:true})
    for(const f of ['centro.json','navegacion.json','interacciones.json','catalogo.json'])
      copyFileSync(join(tmp,'centros/camino-de-clase',f),join(tmp,'centros/invalido',f))
    const rutaNavegacion=join(tmp,'centros/invalido/navegacion.json')
    const n=JSON.parse(readFileSync(rutaNavegacion,'utf8'))
    n.inicio.nodo='fantasma'
    writeFileSync(rutaNavegacion,JSON.stringify(n,null,2)+'\n')
    const bin=join(raiz,'node_modules/astro/bin/astro.mjs')
    const r=spawnSync(process.execPath,[bin,'sync'],{
      cwd:tmp,encoding:'utf8',env:{...process.env,CENTRO:'invalido',ASTRO_TELEMETRY_DISABLED:'1'}
    })
    const salida=(r.stdout??'')+(r.stderr??'')
    assert.notEqual(r.status,0,'astro sync debe fallar con el centro inválido\n'+salida)
    assert.match(salida,/navegacion\.inicio\.nodo/)
    assert.match(salida,/fantasma/)
  }finally{
    rmSync(tmp,{recursive:true,force:true})
  }
})

test('La identidad del centro exige descripción e imágenes, y sus textos propios son opcionales',()=>{
  assert.match(errorDe(d=>{delete d.centro.descripcion}),/centro\.descripcion/)
  assert.match(errorDe(d=>{delete d.centro.imagenes}),/centro\.imagenes/)
  for(const ruta of ['../fuera.jpg','https://x.example/a.jpg','con espacio.jpg','logo.svg'])
    assert.match(errorDe(d=>{d.centro.imagenes.portada=ruta}),/centro\.imagenes\.portada/,ruta)
  const copia=structuredClone(datos)
  delete copia.centro.ayuda
  delete copia.centro.privacidad
  assert.ok(validarCentro(copia))
})
