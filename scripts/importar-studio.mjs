import {lstatSync, mkdirSync, readFileSync, rmdirSync, statSync, unlinkSync, writeFileSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {validarCentro} from './esquemas.mjs'

export const LIMITE_ARCHIVO=256*1024*1024
export const LIMITE_IMAGEN=16_000_000
// Por encima, la imagen se importa con un aviso: las del recorrido pesan unos 120–270 KB.
export const LIMITE_AVISO=500*1024
export const LIMITE_PARADAS=2000
export const LIMITE_ID=60

const RUMBOS=['0','90','180','270']
const INTERMEDIOS=['45','135','225','315']
const RESERVADOS=new Set(['__proto__','constructor','prototype'])
const PATRON_CENTRO=/^[a-z0-9][a-z0-9-]*$/
const PATRON_PARADA=/^[a-z0-9][a-z0-9_-]*$/

const FORMATOS={
  jpeg:{extension:'jpg',coincide:bytes=>bytes.length>=3&&bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff},
  png:{extension:'png',coincide:bytes=>bytes.length>=8&&bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47&&bytes[4]===0x0d&&bytes[5]===0x0a&&bytes[6]===0x1a&&bytes[7]===0x0a},
  webp:{extension:'webp',coincide:bytes=>bytes.length>=12&&bytes.subarray(0,4).toString('ascii')==='RIFF'&&bytes.subarray(8,12).toString('ascii')==='WEBP'}
}

// Datos mínimos para validar la navegación con el esquema del centro;
// los otros tres archivos los escribe la persona después.
const CENTRO_VALIDACION={
  nombre:'Importación',
  url:'https://example.org/',
  anio:2027,
  autoria:{nombre:'Importación',url:'https://example.org/'},
  repositorio:'https://example.org/',
  descripcion:'Validación de la navegación importada.',
  imagenes:{portada:'vistas/importacion.webp',materia:'vistas/importacion.webp'}
}
const INTERACCIONES_VALIDACION={puestos:[],proximas:[],pines:[]}
const CATALOGO_VALIDACION={cursos:[],periodos:[],materias:[]}

function esObjeto(valor){
  return typeof valor==='object'&&valor!==null&&!Array.isArray(valor)
}

function existe(ruta){
  try{lstatSync(ruta);return true}
  catch(error){
    if(error?.code==='ENOENT')return false
    throw error
  }
}

function plural(cantidad,singular,varias){
  return cantidad+' '+(cantidad===1?singular:varias)
}

export function validarIdCentro(id){
  if(typeof id!=='string'||id.length>LIMITE_ID||!PATRON_CENTRO.test(id))
    throw Error('Id de centro no válido: «'+id+'». Usa minúsculas, números y guiones y como máximo '+LIMITE_ID+' caracteres.')
  return id
}

export function leerArgumentos(argv){
  let escenario=null,centro=null
  for(let i=0;i<argv.length;i++){
    const argumento=argv[i]
    if(argumento==='--centro'){
      if(centro!==null)throw Error('Argumento repetido: --centro')
      const valor=argv[++i]
      if(!valor||valor.startsWith('--'))throw Error('Falta el id de centro después de --centro')
      centro=valor
    }else if(argumento.startsWith('--centro=')){
      if(centro!==null)throw Error('Argumento repetido: --centro')
      const valor=argumento.slice('--centro='.length)
      if(!valor)throw Error('Falta el id de centro después de --centro')
      centro=valor
    }else if(argumento.startsWith('--')){
      throw Error('Argumento desconocido: '+argumento)
    }else if(escenario===null){
      escenario=argumento
    }else{
      throw Error('Argumento desconocido: '+argumento)
    }
  }
  if(!escenario)throw Error('Uso: npm run importar-studio -- <escenario.json> --centro <id>')
  if(!centro)throw Error('Falta el id de centro: usa --centro <id>')
  validarIdCentro(centro)
  return {escenario,centro}
}

function analizarImagen(valor,descripcion){
  const coincide=valor.match(/^data:image\/([a-z0-9.+-]+);base64,([A-Za-z0-9+/]*={0,2})$/i)
  if(!coincide){
    if(/^data:image\//i.test(valor))
      throw Error('Imagen no válida en '+descripcion+': la codificación base64 no es válida')
    throw Error('Imagen no permitida en '+descripcion+': debe ser una imagen JPEG, PNG o WebP incrustada en base64, sin rutas ni URL')
  }
  const tipo=coincide[1].toLowerCase()
  const datos=coincide[2]
  const formato=FORMATOS[tipo]
  if(!formato)
    throw Error('Formato de imagen no admitido en '+descripcion+': solo JPEG, PNG o WebP incrustados en base64')
  if(valor.length>LIMITE_IMAGEN)
    throw Error('Imagen demasiado grande en '+descripcion+': máximo 12 MB')
  if(!datos||datos.length%4!==0)
    throw Error('Imagen no válida en '+descripcion+': la codificación base64 no es válida')
  const contenido=Buffer.from(datos,'base64')
  if(!contenido.length||!formato.coincide(contenido))
    throw Error('El contenido de la imagen no coincide con el tipo declarado en '+descripcion+' ('+tipo+')')
  return {extension:formato.extension,contenido}
}

// Lee ancho y alto de la cabecera, sin descodificar; undefined si no los encuentra.
export function medidasImagen(b){
  const medidas=(ancho,alto)=>ancho&&alto?{ancho,alto}:undefined
  if(FORMATOS.png.coincide(b))
    return b.length>=24?medidas(b.readUInt32BE(16),b.readUInt32BE(20)):undefined
  if(FORMATOS.webp.coincide(b)){
    const variante=b.subarray(12,16).toString('latin1')
    if(variante==='VP8X'&&b.length>=30)return medidas(b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1)
    if(variante==='VP8 '&&b.length>=30)return medidas(b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff)
    if(variante==='VP8L'&&b.length>=25){
      const bits=b.readUInt32LE(21)
      return medidas((bits&0x3fff)+1,((bits>>>14)&0x3fff)+1)
    }
    return undefined
  }
  if(!FORMATOS.jpeg.coincide(b))return undefined
  for(let i=2;i+9<=b.length&&b[i]===0xff;){
    const marca=b[i+1]
    if(marca===0xff){i++;continue} // Relleno entre segmentos.
    // SOF0 a SOF15, salvo DHT, JPG y DAC, que comparten rango.
    if(marca>=0xc0&&marca<=0xcf&&![0xc4,0xc8,0xcc].includes(marca))
      return medidas(b.readUInt16BE(i+7),b.readUInt16BE(i+5))
    i+=2+b.readUInt16BE(i+2)
  }
  return undefined
}

const enumerar=lista=>lista.slice(0,10).join(', ')+(lista.length>10?' y '+(lista.length-10)+' más':'')

function peso(bytes){
  const kb=Math.ceil(bytes/1024)
  return kb<1024?kb+' KB':(bytes/1024/1024).toFixed(1).replace('.',',')+' MB'
}

function redactarAvisos(pesadas,noHorizontales){
  const avisos=[]
  if(pesadas.length)
    avisos.push('Aviso: '+plural(pesadas.length,'imagen pesa','imágenes pesan')+' más de 500 KB: '+enumerar(pesadas)+'. Se recomiendan unos 120–270 KB.')
  if(noHorizontales.length)
    avisos.push('Aviso: '+plural(noHorizontales.length,'imagen no es horizontal','imágenes no son horizontales')+': '+enumerar(noHorizontales)+'. Se recomienda 16:9.')
  return avisos
}

export function convertirEscenario(escenario,idCentro){
  validarIdCentro(idCentro)
  if(!esObjeto(escenario))throw Error('El escenario debe ser un objeto JSON')
  if(typeof escenario.format==='string'&&escenario.format.startsWith('invisible-studio/'))
    throw Error('Es un borrador de Studio: ábrelo en Studio y pulsa «Exportar escenario»')
  if(escenario.version!==1)
    throw Error('Versión del escenario no admitida: solo se admite 1 (recibida: '+String(escenario.version)+')')
  if(typeof escenario.titulo!=='string'||!escenario.titulo.trim())
    throw Error('Campo titulo inválido')
  if(escenario.vistasParciales!==undefined&&typeof escenario.vistasParciales!=='boolean')
    throw Error('Campo vistasParciales inválido')
  if(!esObjeto(escenario.nodos))throw Error('Campo nodos inválido')
  if(escenario.cartelas!==undefined&&!Array.isArray(escenario.cartelas))
    throw Error('Campo cartelas inválido')

  const entradas=Object.entries(escenario.nodos)
  if(entradas.length>LIMITE_PARADAS)throw Error('Demasiadas paradas: máximo '+LIMITE_PARADAS)
  if(entradas.length===0)throw Error('El escenario no tiene paradas')

  const nodos=new Map()
  let totalIntermedias=0
  for(const [id,crudo] of entradas){
    if(RESERVADOS.has(id))throw Error('Id de parada reservado: '+id)
    if(!PATRON_PARADA.test(id)||id.length>LIMITE_ID)
      throw Error('Id de parada no válido: '+id)
    if(!esObjeto(crudo))throw Error('Parada inválida: '+id)
    if(typeof crudo.nombre!=='string'||!crudo.nombre.trim())
      throw Error('Nombre inválido en la parada '+id)
    if(!Array.isArray(crudo.xy)||crudo.xy.length!==2||
      crudo.xy.some(n=>typeof n!=='number'||!Number.isFinite(n)))
      throw Error('Coordenadas inválidas en la parada '+id)
    if(!esObjeto(crudo.salidas))throw Error('Salidas inválidas en la parada '+id)
    if(!esObjeto(crudo.vistas))throw Error('Vistas inválidas en la parada '+id)
    if(crudo.intermedias!==undefined&&!esObjeto(crudo.intermedias))
      throw Error('Campo intermedias inválido en la parada '+id)

    const vistas={}
    for(const [rumbo,valor] of Object.entries(crudo.vistas)){
      if(!RUMBOS.includes(rumbo))
        throw Error('Rumbo de vista no válido en '+id+'/'+rumbo)
      if(typeof valor!=='string'||!valor.trim())
        throw Error('Vista inválida en '+id+'/'+rumbo)
      vistas[rumbo]=valor
    }
    if(crudo.intermedias!==undefined){
      for(const [rumbo,valor] of Object.entries(crudo.intermedias)){
        if(!INTERMEDIOS.includes(rumbo))
          throw Error('Rumbo de vista intermedia no válido en '+id+'/'+rumbo)
        if(typeof valor!=='string'||!valor.trim())
          throw Error('Vista intermedia inválida en '+id+'/'+rumbo)
        totalIntermedias++
      }
    }
    nodos.set(id,{id,nombre:crudo.nombre.trim(),xy:[crudo.xy[0],crudo.xy[1]],vistas,salidas:crudo.salidas})
  }

  const inicio=escenario.inicio
  if(!esObjeto(inicio)||typeof inicio.nodo!=='string'||!nodos.has(inicio.nodo)||
    typeof inicio.rumbo!=='number'||!RUMBOS.includes(String(inicio.rumbo)))
    throw Error('Campo inicio inválido')

  const faltan=[]
  for(const nodo of nodos.values())
    for(const rumbo of RUMBOS)
      if(!Object.hasOwn(nodo.vistas,rumbo))faltan.push(nodo.id+'/'+rumbo)
  if(faltan.length)throw Error('Faltan vistas en las paradas: '+faltan.join(', '))

  for(const nodo of nodos.values()){
    for(const rumbo of Object.keys(nodo.salidas))
      if(!RUMBOS.includes(rumbo))
        throw Error('Rumbo de salida no válido en '+nodo.id+'/'+rumbo)
    const salidas={}
    for(const rumbo of RUMBOS){
      if(!Object.hasOwn(nodo.salidas,rumbo))continue
      const destino=nodo.salidas[rumbo]
      if(typeof destino!=='string'||!destino)
        throw Error('Salida inválida en '+nodo.id+'/'+rumbo)
      const objetivo=nodos.get(destino)
      if(!objetivo)
        throw Error('Salida a parada desconocida en '+nodo.id+'/'+rumbo+': '+destino)
      const dx=objetivo.xy[0]-nodo.xy[0],dy=objetivo.xy[1]-nodo.xy[1]
      const esperado=dx===0&&dy!==0?(dy>0?0:180):dy===0&&dx!==0?(dx>0?90:270):undefined
      if(esperado===undefined||String(esperado)!==rumbo)
        throw Error('Dirección inválida: desde «'+nodo.id+'» hacia «'+destino+'» corresponde '+(esperado??'ningún rumbo cardinal')+' y no '+rumbo)
      salidas[rumbo]={a:destino}
    }
    nodo.salidas=salidas
  }

  const archivos=[]
  const pesadas=[],noHorizontales=[]
  const nodosSalida=[]
  for(const nodo of nodos.values()){
    const vistas={}
    for(const rumbo of RUMBOS){
      const {extension,contenido}=analizarImagen(nodo.vistas[rumbo],nodo.id+'/'+rumbo)
      const ruta='vistas/'+idCentro+'-'+nodo.id+'-'+rumbo+'.'+extension
      vistas[rumbo]=ruta
      archivos.push({ruta,contenido})
      if(contenido.length>LIMITE_AVISO)pesadas.push(nodo.id+'/'+rumbo+' ('+peso(contenido.length)+')')
      const medidas=medidasImagen(contenido)
      if(medidas&&medidas.ancho<=medidas.alto)
        noHorizontales.push(nodo.id+'/'+rumbo+' ('+medidas.ancho+' × '+medidas.alto+')')
    }
    nodosSalida.push({id:nodo.id,nombre:nodo.nombre,xy:nodo.xy,vistas,salidas:nodo.salidas})
  }

  const navegacion={
    version:1,
    titulo:escenario.titulo.trim(),
    inicio:{nodo:inicio.nodo,rumbo:inicio.rumbo},
    alias:{},
    salas:[],
    nodos:nodosSalida
  }
  const validada=validarCentro({
    centro:CENTRO_VALIDACION,
    navegacion,
    interacciones:INTERACCIONES_VALIDACION,
    catalogo:CATALOGO_VALIDACION,
    planes:{}
  }).navegacion
  return {
    navegacion:validada,
    archivos,
    cartelas:escenario.cartelas?.length??0,
    intermedias:totalIntermedias,
    avisos:redactarAvisos(pesadas,noHorizontales)
  }
}

function crearCarpeta(ruta,carpetasCreadas){
  const pendientes=[]
  let actual=resolve(ruta)
  while(!existe(actual)){
    pendientes.push(actual)
    const padre=dirname(actual)
    if(padre===actual)break
    actual=padre
  }
  if(!pendientes.length)return
  mkdirSync(ruta,{recursive:true})
  carpetasCreadas.push(...pendientes)
}

function escribirSalidas(archivos){
  const creados=[]
  const carpetasCreadas=[]
  try{
    for(const archivo of archivos)crearCarpeta(dirname(archivo.ruta),carpetasCreadas)
    for(const archivo of archivos){
      try{writeFileSync(archivo.ruta,archivo.contenido,{flag:'wx'})}
      catch(error){
        // Una escritura cortada, por ejemplo sin espacio, puede dejar un archivo parcial.
        if(error?.code!=='EEXIST'&&existe(archivo.ruta))creados.push(archivo.ruta)
        throw Error('No se puede escribir '+archivo.ruta+': '+error.message)
      }
      creados.push(archivo.ruta)
    }
  }catch(error){
    for(const ruta of creados.reverse()){
      try{unlinkSync(ruta)}catch{}
    }
    for(const carpeta of carpetasCreadas){
      try{rmdirSync(carpeta)}catch{}
    }
    throw error
  }
}

function main(){
  try{
    const {escenario,centro}=leerArgumentos(process.argv.slice(2))
    const ruta=resolve(escenario) // Antes de ir a la raíz: es relativa a donde se ejecuta la orden.
    process.chdir(fileURLToPath(new URL('../',import.meta.url)))
    let informacion
    try{informacion=statSync(ruta)}
    catch(error){
      if(error?.code==='ENOENT')throw Error('No existe el escenario: '+escenario)
      throw Error('No se puede leer el escenario ('+escenario+'): '+error.message)
    }
    if(!informacion.isFile())throw Error('El escenario no es un archivo: '+escenario)
    if(informacion.size>LIMITE_ARCHIVO)
      throw Error('El archivo del escenario es demasiado grande (máximo 256 MB)')
    let texto
    try{texto=readFileSync(ruta,'utf8')}
    catch(error){throw Error('No se puede leer el escenario ('+escenario+'): '+error.message)}
    let datos
    try{datos=JSON.parse(texto)}
    catch(error){throw Error('JSON inválido en el escenario ('+escenario+'): '+error.message)}

    const conversion=convertirEscenario(datos,centro)
    const rutaNavegacion='centros/'+centro+'/navegacion.json'
    const contenidoNavegacion=Buffer.from(JSON.stringify(conversion.navegacion,null,2)+'\n','utf8')
    const destinos=[...conversion.archivos.map(archivo=>archivo.ruta),rutaNavegacion]
    const existentes=destinos.filter(existe)
    if(existentes.length)
      throw Error('No se escribe nada: ya existen estos destinos:\n'+existentes.map(ruta=>'- '+ruta).join('\n'))

    escribirSalidas([...conversion.archivos,{ruta:rutaNavegacion,contenido:contenidoNavegacion}])

    const total=conversion.archivos.length
    const paradas=conversion.navegacion.nodos.length
    const lineas=[
      'Importado «'+conversion.navegacion.titulo+'» en centros/'+centro+'/:',
      '- '+rutaNavegacion+' ('+plural(paradas,'parada','paradas')+')',
      '- '+total+' imágenes en vistas/'
    ]
    if(conversion.cartelas||conversion.intermedias)
      lineas.push('Omitidas: '+plural(conversion.cartelas,'cartela','cartelas')+' y '+plural(conversion.intermedias,'imagen intermedia','imágenes intermedias')+' (el recorrido no las muestra).')
    lineas.push(...conversion.avisos)
    lineas.push('Falta por escribir a mano en centros/'+centro+'/: centro.json, interacciones.json y catalogo.json; las salas (aulas), las etiquetas de las salidas, los puestos y las imágenes de aula en aulas/.')
    console.log(lineas.join('\n'))
  }catch(error){
    console.error(error?.message??String(error))
    process.exitCode=1
  }
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main()
