import {z} from 'astro/zod'
import {existsSync,readFileSync} from 'node:fs'
import {dirname,isAbsolute,join,relative,resolve} from 'node:path'

// Los mensajes de Zod también en español: se muestran al compilar.
z.config(z.locales.es())

const texto=z.string().min(1)
const cardinales=['0','90','180','270']
const intermedios=['45','135','225','315']
const rumbo=z.union([z.literal(0),z.literal(90),z.literal(180),z.literal(270)])
const pin=z.tuple([z.number().min(0).max(100),z.number().min(0).max(100)])

function tabla(valores,grados,nombre){
  return z.record(z.string(),valores).superRefine((objeto,ctx)=>{
    for(const clave of Object.keys(objeto))
      if(!grados.includes(clave))
        ctx.addIssue({code:'custom',path:[clave],message:nombre+' desconocido: '+clave})
  })
}

const imagen=z.string().regex(/^[\w-]+(?:\/[\w-]+)*\.(?:jpe?g|png|webp)$/,'La imagen debe ser una ruta relativa a un archivo jpg, png o webp, sin espacios')

export const esquemaCentro=z.object({
  nombre:texto,
  url:z.string().url(),
  anio:z.number().int().positive(),
  autoria:z.object({nombre:texto,url:z.string().url()}),
  repositorio:z.string().url(),
  // Resumen de la portada para buscadores y redes.
  descripcion:texto,
  // Rutas desde la raíz del repositorio: la de la portada también es el fondo de los errores.
  imagenes:z.object({portada:imagen,materia:imagen}),
  // Textos opcionales: lo que un centro no declara no aparece en su web.
  ayuda:z.object({
    alcance:texto.optional(),
    referencia:texto.optional(),
    bloqueosFutbol:z.boolean().optional()
  }).optional(),
  privacidad:z.object({progreso:texto.optional()}).optional()
})

const salida=z.object({
  a:texto,
  etiqueta:texto.optional(),
  atras:z.union([z.literal(false),texto]).optional()
})

// Una sala agrupa los nodos interiores. Girar dentro de ella devuelve a su
// entrada (recorrido/recorrido.js); sus fondos son las vistas por defecto de esos nodos.
export const esquemaNavegacion=z.object({
  version:z.literal(1),
  titulo:texto,
  inicio:z.object({nodo:texto,rumbo}),
  alias:z.record(z.string(),texto),
  salas:z.array(z.object({
    id:texto,
    nombre:texto,
    entrada:texto,
    fondos:tabla(texto,cardinales,'Fondo')
  })),
  nodos:z.array(z.object({
    id:texto,
    nombre:texto,
    zona:texto.optional(),
    atras:texto.optional(),
    xy:z.tuple([z.number(),z.number()]),
    sala:texto.optional(),
    vistas:tabla(texto,cardinales,'Vista').optional(),
    intermedias:tabla(texto,intermedios,'Vista intermedia').optional(),
    bloqueos:tabla(texto,cardinales,'Bloqueo').optional(),
    estante:z.boolean().optional(),
    escala:z.number().positive().optional(),
    salidas:tabla(salida,cardinales,'Rumbo')
  }))
})

export const esquemaInteracciones=z.object({
  puestos:z.array(z.object({
    materia:texto,
    nodo:texto,
    rumbo,
    pin,
    accion:texto,
    orden:z.number().optional(),
    pared:texto.optional(),
    atajo:pin.optional()
  })),
  proximas:z.array(z.object({id:texto,nombre:texto,pin})),
  pines:z.array(z.object({
    nodo:texto,
    rumbo,
    pin,
    texto:texto,
    accion:z.enum(['girarIzq','girarDer','avanzar','retroceder'])
  }))
})

const compatibilidad=z.discriminatedUnion('tipo',[
  z.object({tipo:z.literal('indices'),claves:z.array(texto),orden:z.array(texto)}),
  z.object({tipo:z.literal('lista'),claves:z.array(texto)}),
  z.object({tipo:z.literal('niveles')}),
  z.object({tipo:z.literal('traslado'),claves:z.array(texto)})
])

export const esquemaCatalogo=z.object({
  cursos:z.array(z.object({id:texto,nombre:texto})),
  periodos:z.array(z.object({id:texto,nombre:texto,abreviatura:texto})),
  materias:z.array(z.object({
    curso:texto,
    id:texto,
    nombre:texto,
    marca:texto,
    descripcion:texto,
    ayuda:texto.optional(),
    // Título y posición en la Ayuda; sin ellos se usan el nombre y el orden del catálogo.
    ayudaTitulo:texto.optional(),
    ayudaOrden:z.number().optional(),
    hash:texto,
    logo:z.boolean().optional(),
    plan:texto.optional(),
    compatibilidad:compatibilidad.optional(),
    entregas:z.array(z.object({
      trimestre:texto,
      recursos:z.array(texto),
      datos:z.array(texto).optional(),
      descripcion:texto.optional()
    })).min(1)
  }))
})

export const esquemaMateria=z.object({
  actividades:z.array(z.object({
    id:texto,
    titulo:texto,
    tipo:texto,
    apaisado:z.boolean().optional()
  })).min(1),
  acento:z.string().regex(/^#[0-9a-fA-F]{6}$/,'El acento debe tener la forma #rrggbb').optional()
}).superRefine((materia,ctx)=>{
  const vistos=new Set()
  materia.actividades.forEach((actividad,i)=>{
    if(vistos.has(actividad.id))
      ctx.addIssue({code:'custom',path:['actividades',i,'id'],message:'id repetido: '+actividad.id})
    else vistos.add(actividad.id)
  })
})

export function validarMateria(datos,descripcion='materia.json'){
  const resultado=esquemaMateria.safeParse(datos)
  if(!resultado.success){
    const issues=resultado.error.issues.map(issue=>{
      const ruta=issue.path.length?issue.path.join('.'):'(raíz)'
      return ruta+': '+issue.message
    })
    throw new Error('Manifiesto de materia inválido ('+descripcion+'):\n'+issues.join('\n'))
  }
  return resultado.data
}

export function validarPlantillas(cuerpo,materia,descripcion='cuerpo.html'){
  const ids=new Set(materia.actividades.map(actividad=>actividad.id))
  let escenarios=0
  for(const [,atributos] of String(cuerpo).matchAll(/<template\b([^>]*)>/gi)){
    if(/\bdata-escenario(?=[\s/]|$)/i.test(atributos))escenarios++
    const coincide=atributos.match(/\bdata-actividad\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
    if(coincide){
      const id=coincide[1]??coincide[2]
      if(!ids.has(id))
        throw Error('Plantilla de actividad sin actividad en materia.json ('+descripcion+'): '+id)
    }
  }
  if(escenarios>1)
    throw Error('El cuerpo solo puede declarar un <template data-escenario> ('+descripcion+'): hay '+escenarios)
}

export function cargarMateria(dir){
  const ruta=join(resolve(dir),'materia.json')
  const datos=leerJson(ruta,'el manifiesto de materia')
  const materia=validarMateria(datos,ruta)
  const cuerpo=join(resolve(dir),'cuerpo.html')
  if(existsSync(cuerpo))
    validarPlantillas(readFileSync(cuerpo,'utf8').replaceAll('\r\n','\n'),materia,cuerpo)
  return materia
}

export const esquemaPlan=z.object({
  curso:texto,
  asignatura:texto,
  cursoAcademico:texto,
  curriculo:z.object({
    territorio:texto,
    normativa:texto.nullable(),
    fuenteOficial:texto.nullable(),
    verificado:z.boolean()
  }),
  periodos:z.array(z.object({
    id:texto,
    nombre:texto,
    entregas:z.array(z.object({
      fecha:texto,
      publicada:z.boolean(),
      temas:z.array(texto)
    }))
  })),
  recursos:z.record(z.string(),texto)
})

export const esquemaDatosCentro=z.object({
  centro:esquemaCentro,
  navegacion:esquemaNavegacion,
  interacciones:esquemaInteracciones,
  catalogo:esquemaCatalogo,
  planes:z.record(z.string(),esquemaPlan)
}).superRefine((datos,ctx)=>{
  const fallo=(ruta,mensaje)=>ctx.addIssue({code:'custom',path:ruta,message:mensaje})
  const {navegacion,interacciones,catalogo,planes}=datos

  const nodosPorId=new Map()
  navegacion.nodos.forEach((nodo,i)=>{
    if(nodosPorId.has(nodo.id))fallo(['navegacion','nodos',i,'id'],'nodo repetido: '+nodo.id)
    else nodosPorId.set(nodo.id,nodo)
  })
  const salasPorId=new Map()
  navegacion.salas.forEach((sala,i)=>{
    if(salasPorId.has(sala.id))fallo(['navegacion','salas',i,'id'],'sala repetida: '+sala.id)
    else salasPorId.set(sala.id,sala)
    for(const h of cardinales)
      if(!Object.hasOwn(sala.fondos,h))fallo(['navegacion','salas',i,'fondos',h],'falta el fondo del rumbo '+h)
  })

  if(!nodosPorId.has(navegacion.inicio.nodo))
    fallo(['navegacion','inicio','nodo'],'el nodo de inicio no existe: '+navegacion.inicio.nodo)
  for(const [clave,nodo] of Object.entries(navegacion.alias))
    if(!nodosPorId.has(nodo))
      fallo(['navegacion','alias',clave],'el nodo del alias «#'+clave+'» no existe: '+nodo)

  navegacion.salas.forEach((sala,i)=>{
    const entrada=nodosPorId.get(sala.entrada)
    if(!entrada)fallo(['navegacion','salas',i,'entrada'],'la entrada de la sala no existe: '+sala.entrada)
    else if(entrada.sala!==sala.id)
      fallo(['navegacion','salas',i,'entrada'],'el nodo de entrada «'+sala.entrada+'» no pertenece a la sala «'+sala.id+'»')
  })

  navegacion.nodos.forEach((nodo,i)=>{
    if(nodo.sala!==undefined&&!salasPorId.has(nodo.sala))
      fallo(['navegacion','nodos',i,'sala'],'sala desconocida: '+nodo.sala)
    if(!nodo.sala){
      if(!nodo.vistas)fallo(['navegacion','nodos',i,'vistas'],'un nodo fuera de sala necesita vistas para los cuatro rumbos')
      else for(const h of cardinales)
        if(!Object.hasOwn(nodo.vistas,h))fallo(['navegacion','nodos',i,'vistas',h],'falta la vista del rumbo '+h)
    }else if(nodo.vistas){
      for(const h of cardinales)
        if(!Object.hasOwn(nodo.vistas,h))fallo(['navegacion','nodos',i,'vistas',h],'falta la vista del rumbo '+h)
    }
    for(const [h,existe] of Object.entries(nodo.salidas)){
      const destino=nodosPorId.get(existe.a)
      if(!destino){
        fallo(['navegacion','nodos',i,'salidas',h,'a'],'salida a nodo desconocido: '+existe.a)
        continue
      }
      const dx=destino.xy[0]-nodo.xy[0],dy=destino.xy[1]-nodo.xy[1]
      const esperado=dx===0&&dy!==0?(dy>0?0:180):dy===0&&dx!==0?(dx>0?90:270):undefined
      if(esperado===undefined||String(esperado)!==h)
        fallo(['navegacion','nodos',i,'salidas',h],
          'dirección inválida: desde «'+nodo.id+'» hacia «'+destino.id+'» corresponde '+(esperado??'ningún rumbo cardinal')+' y no '+h)
    }
  })

  const cursos=new Set()
  catalogo.cursos.forEach((curso,i)=>{
    if(cursos.has(curso.id))fallo(['catalogo','cursos',i,'id'],'curso repetido: '+curso.id)
    cursos.add(curso.id)
  })
  const periodos=new Set()
  catalogo.periodos.forEach((periodo,i)=>{
    if(periodos.has(periodo.id))fallo(['catalogo','periodos',i,'id'],'periodo repetido: '+periodo.id)
    periodos.add(periodo.id)
  })

  const materiasPorClave=new Map()
  const hashes=new Map()
  catalogo.materias.forEach((materia,i)=>{
    const clave=materia.curso+'/'+materia.id
    if(materiasPorClave.has(clave))fallo(['catalogo','materias',i,'id'],'materia repetida: '+clave)
    else materiasPorClave.set(clave,materia)
    if(!cursos.has(materia.curso))fallo(['catalogo','materias',i,'curso'],'curso desconocido: '+materia.curso)
    materia.entregas.forEach((entrega,j)=>{
      if(!periodos.has(entrega.trimestre))
        fallo(['catalogo','materias',i,'entregas',j,'trimestre'],'periodo desconocido: '+entrega.trimestre)
      const hash=j?materia.hash+'-'+entrega.trimestre:materia.hash
      if(hashes.has(hash)){
        const antes=hashes.get(hash)
        fallo(['catalogo','materias',i,'entregas',j],'hash repetido: '+hash+' ya usado por '+antes)
      }else hashes.set(hash,clave)
    })
    if(materia.plan!==undefined){
      const plan=planes[clave]
      if(!plan)fallo(['catalogo','materias',i,'plan'],'falta el plan de «'+clave+'»: '+materia.plan)
      else{
        if(plan.curso!==materia.curso)
          fallo(['planes',clave,'curso'],'el plan declara el curso «'+plan.curso+'» y la materia es «'+materia.curso+'»')
        if(plan.asignatura!==materia.id)
          fallo(['planes',clave,'asignatura'],'el plan declara la asignatura «'+plan.asignatura+'» y la materia es «'+materia.id+'»')
        plan.periodos.forEach((periodo,k)=>{
          if(!periodos.has(periodo.id))
            fallo(['planes',clave,'periodos',k,'id'],'periodo del plan desconocido: '+periodo.id)
        })
      }
    }
  })

  const acciones=new Map()
  interacciones.puestos.forEach((puesto,i)=>{
    const materia=materiasPorClave.get(puesto.materia)
    if(!materia)fallo(['interacciones','puestos',i,'materia'],'materia desconocida en el catálogo: '+puesto.materia)
    if(!nodosPorId.has(puesto.nodo))fallo(['interacciones','puestos',i,'nodo'],'nodo desconocido: '+puesto.nodo)
    if(acciones.has(puesto.accion))
      fallo(['interacciones','puestos',i,'accion'],'acción repetida: '+puesto.accion+' ya usada en el puesto '+acciones.get(puesto.accion))
    else acciones.set(puesto.accion,i)
  })

  const usados=[]
  const reservar=(vista,coordenadas,nombre,ruta)=>{
    const [x,y]=coordenadas
    if(![x,y].every(n=>Number.isFinite(n)&&n>=0&&n<=100)){
      fallo(ruta,'pin fuera del aula: '+nombre)
      return
    }
    const otro=usados.find(p=>p.vista===vista&&Math.abs(p.x-x)<10&&Math.abs(p.y-y)<10)
    if(otro){
      fallo(ruta,'pines demasiado próximos en '+vista+': '+otro.nombre+' y '+nombre)
      return
    }
    usados.push({vista,x,y,nombre})
  }
  const entradaPrincipal=navegacion.salas[0]?.entrada
  // La pared frontal de una sala es el rumbo opuesto a la salida de su entrada
  // que la comunica con el pasillo; ahí se reservan los pines de la estantería.
  const frentes=new Map(navegacion.salas.map(sala=>{
    const entrada=nodosPorId.get(sala.entrada)
    const fuera=entrada&&Object.entries(entrada.salidas).find(([,salida])=>{
      const destino=nodosPorId.get(salida.a)
      return !destino||destino.sala!==sala.id
    })
    return [sala.id,fuera?(Number(fuera[0])+180)%360:0]
  }))
  const vistaFrente=entrada=>entrada+'-'+
    (frentes.get(navegacion.salas.find(s=>s.entrada===entrada)?.id)??0)
  const cubrePuesto=(puesto,proxima)=>{
    const materia=materiasPorClave.get(puesto.materia)
    const id=materia?.id??puesto.materia.split('/').pop()
    const nombre=materia?.nombre
    const salaPuesto=nodosPorId.get(puesto.nodo)?.sala
    const vistaEntrada=salaPuesto!==undefined&&
      salasPorId.get(salaPuesto)?.entrada===puesto.nodo
    return id===proxima.id||nombre===proxima.nombre||
      [puesto.atajo,vistaEntrada&&puesto.rumbo===frentes.get(salaPuesto)&&puesto.pin]
        .some(x=>x&&x.join()===proxima.pin.join())
  }
  interacciones.puestos.forEach((puesto,i)=>{
    const nodo=nodosPorId.get(puesto.nodo)
    if(!nodo)return
    const materia=materiasPorClave.get(puesto.materia)
    const nombre=materia?.nombre??puesto.materia
    const sala=nodo.sala?salasPorId.get(nodo.sala):undefined
    const entrada=sala?.entrada??entradaPrincipal
    if(sala){
      const nodoEntrada=nodosPorId.get(sala.entrada)
      if(nodo.id!==sala.entrada&&!Object.values(nodoEntrada?.salidas??{}).some(salida=>salida.a===nodo.id))
        fallo(['interacciones','puestos',i,'nodo'],'la materia «'+nombre+'» necesita un primer plano al que se llegue desde la entrada de la sala «'+sala.id+'» en un solo paso')
      if(puesto.pared&&!puesto.atajo)
        fallo(['interacciones','puestos',i,'atajo'],'la materia de pared «'+nombre+'» necesita atajo para su pin en la entrada del aula')
    }
    if(nodo.estante){
      if(entrada)reservar(vistaFrente(entrada),puesto.atajo??puesto.pin,nombre,['interacciones','puestos',i,'pin'])
      return
    }
    reservar(puesto.nodo+'-'+puesto.rumbo,puesto.pin,nombre,['interacciones','puestos',i,'pin'])
    if(puesto.atajo&&entrada)
      reservar(vistaFrente(entrada),puesto.atajo,nombre,['interacciones','puestos',i,'atajo'])
  })
  interacciones.proximas.forEach((proxima,indice)=>{
    const cubierta=interacciones.puestos.some(puesto=>cubrePuesto(puesto,proxima))
    if(cubierta)return
    for(const sala of navegacion.salas)
      reservar(sala.entrada+'-'+frentes.get(sala.id),proxima.pin,proxima.nombre,['interacciones','proximas',indice,'pin'])
  })
})

export function validarCentro(datos){
  const resultado=esquemaDatosCentro.safeParse(datos)
  if(!resultado.success){
    const issues=resultado.error.issues.map(issue=>{
      const ruta=issue.path.length?issue.path.join('.'):'(raíz)'
      return ruta+': '+issue.message
    })
    throw new Error('Datos del centro inválidos:\n'+issues.join('\n'))
  }
  return resultado.data
}

function buscarRaiz(desde){
  let actual=resolve(desde)
  for(;;){
    if(existsSync(join(actual,'package.json'))&&existsSync(join(actual,'centros')))return actual
    const padre=dirname(actual)
    if(padre===actual)break
    actual=padre
  }
  return resolve(desde,'../..')
}

function leerJson(ruta,descripcion){
  let texto
  try{texto=readFileSync(ruta,'utf8')}
  catch(error){
    if(error?.code==='ENOENT')throw new Error('No existe '+descripcion+': '+ruta)
    throw new Error('No se puede leer '+descripcion+' ('+ruta+'): '+error.message)
  }
  try{return JSON.parse(texto)}
  catch(error){throw new Error('JSON inválido en '+descripcion+' ('+ruta+'): '+error.message)}
}

export function cargarCentro(dir){
  const base=resolve(dir)
  const centro=leerJson(join(base,'centro.json'),'la identidad del centro')
  const navegacion=leerJson(join(base,'navegacion.json'),'la navegación')
  const interacciones=leerJson(join(base,'interacciones.json'),'las interacciones')
  const catalogo=leerJson(join(base,'catalogo.json'),'el catálogo')
  const raiz=buscarRaiz(base)
  const planes={}
  if(catalogo&&typeof catalogo==='object'&&Array.isArray(catalogo.materias)){
    for(const materia of catalogo.materias){
      if(!materia||typeof materia!=='object'||typeof materia.plan!=='string')continue
      const clave=materia.curso+'/'+materia.id
      const ruta=resolve(raiz,materia.plan)
      const relativa=relative(raiz,ruta)
      if(relativa.startsWith('..')||isAbsolute(relativa))
        throw new Error('El plan de «'+clave+'» debe estar dentro del repositorio: '+materia.plan)
      planes[clave]=leerJson(ruta,'el plan de '+clave)
    }
  }
  return validarCentro({centro,navegacion,interacciones,catalogo,planes})
}

export function planoCentro({navegacion,interacciones}){
  const motor=aMotor(navegacion)
  const nodos={}
  for(const nodo of navegacion.nodos){
    const salidas={}
    for(const [h,salida] of Object.entries(nodo.salidas)){
      const etiquetas={}
      if(salida.etiqueta!==undefined)etiquetas.etiqueta=salida.etiqueta
      if(salida.atras!==undefined)etiquetas.atras=salida.atras
      salidas[h]=etiquetas
    }
    const meta={salidas}
    if(nodo.zona!==undefined)meta.zona=nodo.zona
    if(nodo.sala!==undefined)meta.sala=nodo.sala
    if(nodo.estante!==undefined)meta.estante=nodo.estante
    if(nodo.escala!==undefined)meta.escala=nodo.escala
    if(nodo.atras!==undefined)meta.atras=nodo.atras
    nodos[nodo.id]=meta
  }
  return {
    motor,
    salas:navegacion.salas.map(sala=>({...sala,fondos:{...sala.fondos}})),
    alias:{...navegacion.alias},
    nodos,
    pines:interacciones.pines.map(p=>({...p,pin:[...p.pin]})),
    proximas:interacciones.proximas.map(p=>({...p,pin:[...p.pin]}))
  }
}

function jsonIncrustado(id,valor){
  return '<script type="application/json" id="'+id+'">'+
    JSON.stringify(valor).replaceAll('<','\\u003c')+'</script>'
}

export function bloquesCatalogo({catalogo,interacciones}){
  // La ayuda de cada materia solo se muestra en su página: no viaja en el catálogo.
  const materias=catalogo.materias.map(({ayuda,ayudaTitulo,ayudaOrden,...materia})=>materia)
  return jsonIncrustado('catalogo',{...catalogo,materias})+'\n'+jsonIncrustado('puestos',interacciones.puestos)
}

export function bloquePlano(plano){
  return jsonIncrustado('plano',plano)
}

export function aMotor(navegacion){
  const salas=new Map(navegacion.salas.map(sala=>[sala.id,sala]))
  const nodos={}
  for(const nodo of navegacion.nodos){
    const vistas=nodo.vistas??salas.get(nodo.sala)?.fondos??{}
    const salidas=Object.fromEntries(Object.entries(nodo.salidas).map(([h,salida])=>[h,salida.a]))
    const resultado={
      nombre:nodo.nombre,
      xy:[...nodo.xy],
      salidas,
      bloqueos:{...(nodo.bloqueos??{})},
      vistas:Object.fromEntries(Object.entries(vistas).map(([h,ruta])=>[h,ruta]))
    }
    if(nodo.intermedias)resultado.intermedias=Object.fromEntries(Object.entries(nodo.intermedias))
    nodos[nodo.id]=resultado
  }
  return {version:navegacion.version,titulo:navegacion.titulo,inicio:navegacion.inicio,nodos}
}
