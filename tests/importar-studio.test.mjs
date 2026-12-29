import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {chmodSync, closeSync, existsSync, ftruncateSync, mkdirSync, openSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {convertirEscenario, LIMITE_AVISO, medidasImagen} from '../scripts/importar-studio.mjs'
import {copiarProyecto, construir, ENV_PRIVACIDAD, entorno} from './compilacion.mjs'

// Imágenes mínimas válidas, horizontales, incrustadas en base64.
const PNG='iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAIAAAB7QOjdAAAAD0lEQVR4nGP4z8DA8J8BAAf/Af8Bf4mnAAAAAElFTkSuQmCC'
const WEBP='UklGRjoCAABXRUJQVlA4WAoAAAAgAAAAAwAAAQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggTAAAAPABAJ0BKgQAAgABQCYlqAJ0ugACuttLoAD+92+ZHerzovj/5bzsw/qcI7/1p7+34//Bv/7Wh/5p7+34//Bv/WS/o7JOhL1y395YYAA='
const JPEG='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAACAAQDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAbEAACAwEBAQAAAAAAAAAAAAABBAACEQMhEv/EABUBAQEAAAAAAAAAAAAAAAAAAAUH/8QAGxEAAgEFAAAAAAAAAAAAAAAAAAECBDIzcbH/2gAMAwEAAhEDEQA/ALCkositRZFfisvTfnlxoKVrp04B4PSTERJnU5p7fR6FqP/Z'
const IMAGENES={
  png:'data:image/png;base64,'+PNG,
  webp:'data:image/webp;base64,'+WEBP,
  jpeg:JPEG
}
const EXTENSION={png:'png',webp:'webp',jpeg:'jpg'}
const RUMBOS=['0','90','180','270']
const ID='mi-centro'

const vistas=clave=>Object.fromEntries(RUMBOS.map(rumbo=>[rumbo,IMAGENES[clave]]))
const escenario=()=>({
  version:1,
  titulo:'Recorrido de prueba',
  inicio:{nodo:'p1',rumbo:0},
  nodos:{
    p1:{nombre:'Entrada',xy:[0,0],vistas:vistas('png'),salidas:{0:'p2'}},
    p2:{nombre:'Pasillo',xy:[0,1],vistas:vistas('png'),salidas:{180:'p1',90:'p3'}},
    p3:{nombre:'Aula',xy:[1,1],vistas:vistas('png'),salidas:{270:'p2'}}
  }
})

function huella(tmp){
  const resultado={}
  const recorrer=dir=>{
    for(const entrada of readdirSync(join(tmp,dir),{withFileTypes:true})){
      const relativa=dir+'/'+entrada.name
      if(entrada.isDirectory())recorrer(relativa)
      else resultado[relativa]=createHash('sha256').update(readFileSync(join(tmp,relativa))).digest('hex')
    }
  }
  for(const dir of ['centros','vistas'])if(existsSync(join(tmp,dir)))recorrer(dir)
  return resultado
}

function assertSinCambios(tmp,antes){
  assert.deepEqual(huella(tmp),antes)
}

function assertExistentesIguales(tmp,antes){
  const despues=huella(tmp)
  for(const [ruta,suma] of Object.entries(antes))assert.equal(despues[ruta],suma,ruta)
}

function escribirEscenario(tmp,datos,nombre='escenario.json'){
  writeFileSync(join(tmp,nombre),typeof datos==='string'?datos:JSON.stringify(datos))
  return nombre
}

function ejecutar(tmp,args,extra={}){
  const env=entorno(extra)
  delete env.NODE_TEST_CONTEXT
  return spawnSync(process.execPath,['scripts/importar-studio.mjs',...args],{cwd:tmp,env,encoding:'utf8'})
}

function rechazar(tmp,args,patron){
  const antes=huella(tmp)
  const resultado=ejecutar(tmp,args)
  assert.equal(resultado.status,1,'código de salida: '+resultado.stdout+resultado.stderr)
  assert.match(resultado.stderr,patron)
  assertSinCambios(tmp,antes)
  return resultado
}

function preparar(t){
  const tmp=copiarProyecto()
  t.after(()=>rmSync(tmp,{recursive:true,force:true}))
  return tmp
}

test('Convierte un escenario v1 en navegacion.json y una imagen por vista, sin tocar lo existente',t=>{
  const tmp=preparar(t)
  const datos=escenario()
  datos.nodos.p1.vistas[90]=IMAGENES.jpeg
  datos.nodos.p2.vistas[0]=IMAGENES.webp
  const nombre=escribirEscenario(tmp,datos)
  const antes=huella(tmp)

  const resultado=ejecutar(tmp,[nombre,'--centro',ID])
  assert.equal(resultado.status,0,resultado.stderr)
  const navegacion=JSON.parse(readFileSync(join(tmp,'centros',ID,'navegacion.json'),'utf8'))
  assert.equal(navegacion.version,1)
  assert.equal(navegacion.titulo,'Recorrido de prueba')
  assert.deepEqual(navegacion.inicio,{nodo:'p1',rumbo:0})
  assert.deepEqual(navegacion.alias,{})
  assert.deepEqual(navegacion.salas,[])
  assert.deepEqual(navegacion.nodos.map(nodo=>nodo.id),['p1','p2','p3'])
  assert.deepEqual(navegacion.nodos[0].salidas,{0:{a:'p2'}})
  assert.deepEqual(navegacion.nodos[1].salidas,{90:{a:'p3'},180:{a:'p1'}})

  const esperadas=[]
  for(const nodo of navegacion.nodos){
    for(const rumbo of RUMBOS){
      const original=
        nodo.id==='p1'&&rumbo==='90'?IMAGENES.jpeg:
        nodo.id==='p2'&&rumbo==='0'?IMAGENES.webp:
        IMAGENES.png
      const tipo=original.slice('data:image/'.length,original.indexOf(';base64,'))
      const extension=EXTENSION[tipo==='jpeg'?'jpeg':tipo]
      const ruta='vistas/'+ID+'-'+nodo.id+'-'+rumbo+'.'+extension
      assert.equal(nodo.vistas[rumbo],ruta)
      esperadas.push(ruta)
      const bytes=readFileSync(join(tmp,ruta))
      assert.deepEqual(bytes,Buffer.from(original.slice(original.indexOf(',')+1),'base64'),ruta)
    }
  }
  assert.deepEqual(readdirSync(join(tmp,'vistas')).filter(n=>n.startsWith(ID+'-')).sort(),esperadas.map(ruta=>ruta.slice('vistas/'.length)).sort())

  assert.deepEqual(Object.keys(huella(tmp)).filter(ruta=>!antes[ruta]).sort(),['centros/'+ID+'/navegacion.json',...esperadas].sort())
  assertExistentesIguales(tmp,antes)

  for(const texto of ['centros/'+ID+'/navegacion.json','12 imágenes en vistas/','centro.json','interacciones.json','catalogo.json','salas','etiquetas','puestos','aulas/'])
    assert.ok(resultado.stdout.includes(texto),'falta en la salida: '+texto)
})

test('El centro convertido compila una vez con centro.json, interacciones.json y catalogo.json',t=>{
  const tmp=preparar(t)
  const nombre=escribirEscenario(tmp,escenario())
  const resultado=ejecutar(tmp,[nombre,'--centro',ID])
  assert.equal(resultado.status,0,resultado.stderr)
  const navegacion=JSON.parse(readFileSync(join(tmp,'centros',ID,'navegacion.json'),'utf8'))
  const portada='vistas/'+ID+'-p1-0.png'
  const materiaImagen='vistas/'+ID+'-p2-0.png'
  assert.equal(navegacion.nodos[0].vistas['0'],portada)
  const escribir=(archivo,datos)=>writeFileSync(join(tmp,'centros',ID,archivo),JSON.stringify(datos,null,2)+'\n')
  escribir('centro.json',{
    nombre:'Centro Importado',
    url:'https://importado.example.org/',
    anio:2027,
    autoria:{nombre:'Equipo',url:'https://importado.example.org/'},
    repositorio:'https://github.com/ejemplo/importado',
    descripcion:'Centro convertido desde Studio.',
    imagenes:{portada,materia:materiaImagen}
  })
  escribir('interacciones.json',{puestos:[],proximas:[],pines:[]})
  escribir('catalogo.json',{cursos:[],periodos:[],materias:[]})

  construir(tmp,{...ENV_PRIVACIDAD,CENTRO:ID})
  assert.ok(existsSync(join(tmp,'dist','index.html')))
  assert.ok(existsSync(join(tmp,'dist',portada)))
  const portadaHtml=readFileSync(join(tmp,'dist','index.html'),'utf8')
  assert.ok(portadaHtml.includes('https://importado.example.org/'+portada))
})

test('Avisa cuántas cartelas e imágenes intermedias se omiten y no las importa',t=>{
  const tmp=preparar(t)
  const datos=escenario()
  datos.cartelas=[{titulo:'Uno'},{titulo:'Dos'}]
  datos.nodos.p1.intermedias={45:IMAGENES.png,135:IMAGENES.webp}
  const nombre=escribirEscenario(tmp,datos)
  const resultado=ejecutar(tmp,[nombre,'--centro',ID])
  assert.equal(resultado.status,0,resultado.stderr)
  assert.match(resultado.stdout,/Omitidas: 2 cartelas y 2 imágenes intermedias/)
  const texto=readFileSync(join(tmp,'centros',ID,'navegacion.json'),'utf8')
  assert.doesNotMatch(texto,/"intermedias"|"cartelas"/)
  const imagenes=readdirSync(join(tmp,'vistas')).filter(n=>n.startsWith(ID+'-'))
  assert.equal(imagenes.length,12)
})

// Solo la cabecera, que es lo que se lee para conocer las medidas.
const cabecera={
  png:(ancho,alto)=>{const b=Buffer.alloc(33);Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]).copy(b);b.writeUInt32BE(13,8);b.write('IHDR',12);b.writeUInt32BE(ancho,16);b.writeUInt32BE(alto,20);return b},
  // Con un segmento APP0 delante, como las fotos reales.
  jpeg:(ancho,alto)=>{const b=Buffer.from([0xff,0xd8,0xff,0xe0,0,4,0,0,0xff,0xc0,0,11,8,0,0,0,0,1,1,0x11,0]);b.writeUInt16BE(alto,13);b.writeUInt16BE(ancho,15);return b},
  vp8:(ancho,alto)=>{const b=Buffer.alloc(30);b.write('RIFF',0);b.write('WEBPVP8 ',8);b.writeUInt16LE(ancho,26);b.writeUInt16LE(alto,28);return b},
  vp8l:(ancho,alto)=>{const b=Buffer.alloc(30);b.write('RIFF',0);b.write('WEBPVP8L',8);b[20]=0x2f;b.writeUInt32LE((ancho-1)|((alto-1)<<14),21);return b},
  vp8x:(ancho,alto)=>{const b=Buffer.alloc(30);b.write('RIFF',0);b.write('WEBPVP8X',8);b.writeUIntLE(ancho-1,24,3);b.writeUIntLE(alto-1,27,3);return b}
}

test('Lee las medidas de JPEG, PNG y las tres variantes de WebP, y no falla con cabeceras cortadas',()=>{
  for(const [tipo,crear] of Object.entries(cabecera)){
    const bytes=crear(828,466)
    assert.deepEqual(medidasImagen(bytes),{ancho:828,alto:466},tipo)
    for(let n=0;n<bytes.length;n++)assert.doesNotThrow(()=>medidasImagen(bytes.subarray(0,n)),tipo+' '+n)
  }
  for(const clave of ['png','webp','jpeg']){
    const {ancho,alto}=medidasImagen(Buffer.from(IMAGENES[clave].split(',')[1],'base64'))
    assert.ok(ancho>alto,clave)
  }
})

test('Avisa de las imágenes pesadas o no horizontales y las importa igualmente',t=>{
  const tmp=preparar(t)
  const datos=escenario()
  const incrustar=bytes=>'data:image/png;base64,'+bytes.toString('base64')
  const pesada=Buffer.concat([cabecera.png(1600,900),Buffer.alloc(LIMITE_AVISO+1-33)])
  const justa=Buffer.concat([cabecera.png(1600,900),Buffer.alloc(LIMITE_AVISO-33)])
  datos.nodos.p1.vistas['0']=incrustar(pesada)
  datos.nodos.p1.vistas['90']=incrustar(justa)
  datos.nodos.p2.vistas['180']=incrustar(cabecera.png(362,362))
  datos.nodos.p3.vistas['0']=incrustar(cabecera.png(450,800))
  const r=ejecutar(tmp,[escribirEscenario(tmp,datos),'--centro',ID])
  assert.equal(r.status,0,r.stderr)
  assert.equal(r.stderr,'')
  const avisos=r.stdout.split('\n').filter(l=>l.startsWith('Aviso:'))
  assert.deepEqual(avisos,[
    'Aviso: 1 imagen pesa más de 500 KB: p1/0 (501 KB). Se recomiendan unos 120–270 KB.',
    'Aviso: 2 imágenes no son horizontales: p2/180 (362 × 362), p3/0 (450 × 800). Se recomienda 16:9.'
  ])
  assert.deepEqual(readFileSync(join(tmp,'vistas/'+ID+'-p1-0.png')),pesada)
})

test('Sin imágenes que revisar no hay avisos, y una lista larga se resume',()=>{
  assert.deepEqual(convertirEscenario(escenario(),ID).avisos,[])
  const datos=escenario()
  for(const nodo of Object.values(datos.nodos))for(const rumbo of RUMBOS)
    nodo.vistas[rumbo]='data:image/png;base64,'+cabecera.png(10,10).toString('base64')
  const [aviso,...resto]=convertirEscenario(datos,ID).avisos
  assert.deepEqual(resto,[])
  assert.match(aviso,/^Aviso: 12 imágenes no son horizontales: p1\/0 \(10 × 10\), .* y 2 más\. Se recomienda 16:9\.$/)
})

test('Rechaza JSON inválido, borradores de Studio y versiones distintas de 1',t=>{
  const tmp=preparar(t)
  escribirEscenario(tmp,'{"version":1,"titulo":')
  rechazar(tmp,['escenario.json','--centro',ID],/JSON inválido/)

  escribirEscenario(tmp,{format:'invisible-studio/0.1',title:'Borrador',nodes:[]})
  rechazar(tmp,['escenario.json','--centro',ID],/borrador de Studio.*Exportar escenario/)

  for(const version of [0,2,3]){
    escribirEscenario(tmp,{...escenario(),version})
    rechazar(tmp,['escenario.json','--centro',ID],/Versión del escenario no admitida/)
  }
})

test('Rechaza vistas incompletas aunque se permitan vistas parciales y enumera las que faltan',t=>{
  const tmp=preparar(t)
  const datos=escenario()
  datos.vistasParciales=true
  delete datos.nodos.p2.vistas[90]
  delete datos.nodos.p3.vistas[180]
  escribirEscenario(tmp,datos)
  const resultado=rechazar(tmp,['escenario.json','--centro',ID],/Faltan vistas/)
  assert.ok(resultado.stderr.includes('p2/90'),resultado.stderr)
  assert.ok(resultado.stderr.includes('p3/180'),resultado.stderr)
})

test('Rechaza ids de parada no válidos o reservados y un id de centro no válido',t=>{
  const tmp=preparar(t)
  for(const id of ['../mal','Mayus','con espacio','-empieza']){
    const datos=escenario()
    datos.nodos[id]=datos.nodos.p1
    escribirEscenario(tmp,datos)
    rechazar(tmp,['escenario.json','--centro',ID],/Id de parada no válido/)
  }
  for(const id of ['constructor','prototype','__proto__']){
    const datos=escenario()
    Object.defineProperty(datos.nodos,id,{value:datos.nodos.p1,enumerable:true,configurable:true,writable:true})
    escribirEscenario(tmp,datos)
    const resultado=rechazar(tmp,['escenario.json','--centro',ID],/Id de parada reservado/)
    assert.ok(resultado.stderr.includes(id),resultado.stderr)
  }
  escribirEscenario(tmp,escenario())
  for(const id of ['Mayus','../mal','con espacio','-mal','a'.repeat(61)])
    rechazar(tmp,['escenario.json','--centro',id],/Id de centro no válido/)
})

test('Rechaza imágenes no incrustadas o no admitidas y contenidos que no coinciden con su tipo',t=>{
  const tmp=preparar(t)
  const casos=[
    {valor:'data:image/svg+xml;base64,'+Buffer.from('<svg></svg>').toString('base64'),patron:/Formato de imagen no admitido/},
    {valor:'data:image/avif;base64,AAAA',patron:/Formato de imagen no admitido/},
    {valor:'vistas/algo.webp',patron:/Imagen no permitida/},
    {valor:'/tmp/algo.png',patron:/Imagen no permitida/},
    {valor:'https://example.org/algo.jpg',patron:/Imagen no permitida/},
    {valor:IMAGENES.png.replace('image/png','image/jpeg'),patron:/no coincide con el tipo declarado/},
    {valor:'data:image/png;base64,@@@',patron:/base64/}
  ]
  for(const {valor,patron} of casos){
    const datos=escenario()
    datos.nodos.p1.vistas[0]=valor
    escribirEscenario(tmp,datos)
    rechazar(tmp,['escenario.json','--centro',ID],patron)
  }
})

test('Rechaza tamaños excesivos de archivo, imagen y número de paradas',t=>{
  const tmp=preparar(t)

  const ruta=join(tmp,'archivo-grande.json')
  const descriptor=openSync(ruta,'w')
  ftruncateSync(descriptor,300*1024*1024)
  closeSync(descriptor)
  rechazar(tmp,['archivo-grande.json','--centro',ID],/archivo.*demasiado grande/i)

  const imagenGrande=escenario()
  imagenGrande.nodos.p1.vistas[0]='data:image/png;base64,'+PNG+'A'.repeat(16_200_000)
  escribirEscenario(tmp,imagenGrande,'imagen-grande.json')
  rechazar(tmp,['imagen-grande.json','--centro',ID],/Imagen demasiado grande/)

  const muchas={version:1,titulo:'Muchas paradas',inicio:{nodo:'p1',rumbo:0},nodos:{}}
  for(let i=1;i<=2001;i++)muchas.nodos['p'+i]={nombre:'Parada '+i,xy:[0,0],vistas:vistas('png'),salidas:{}}
  escribirEscenario(tmp,muchas,'muchas-paradas.json')
  rechazar(tmp,['muchas-paradas.json','--centro',ID],/Demasiadas paradas: máximo 2000/)
})

test('Rechaza argumentos desconocidos o incompletos',t=>{
  const tmp=preparar(t)
  escribirEscenario(tmp,escenario())
  rechazar(tmp,['escenario.json','--centro',ID,'--raro'],/Argumento desconocido: --raro/)
  rechazar(tmp,['escenario.json','otro.json','--centro',ID],/Argumento desconocido: otro\.json/)
  rechazar(tmp,['--centro',ID],/Uso: npm run importar-studio -- <escenario\.json> --centro <id>/)
  rechazar(tmp,['escenario.json'],/Falta el id de centro/)
  rechazar(tmp,['escenario.json','--centro'],/Falta el id de centro después de --centro/)
})

test('Rechaza paradas mal formadas, salidas inválidas e inicio incorrecto',t=>{
  const tmp=preparar(t)
  const casos=[
    {cambio:d=>{d.titulo='   '},patron:/Campo titulo inválido/},
    {cambio:d=>{d.nodos=[]},patron:/Campo nodos inválido/},
    {cambio:d=>{d.nodos.p1='mal'},patron:/Parada inválida: p1/},
    {cambio:d=>{d.nodos.p1.nombre=''},patron:/Nombre inválido en la parada p1/},
    {cambio:d=>{d.nodos.p1.xy=[0]},patron:/Coordenadas inválidas en la parada p1/},
    {cambio:d=>{d.nodos.p1.salidas=[]},patron:/Salidas inválidas en la parada p1/},
    {cambio:d=>{d.nodos.p1.salidas[0]='p9'},patron:/Salida a parada desconocida en p1\/0: p9/},
    {cambio:d=>{d.nodos.p1.salidas={90:'p2'}},patron:/Dirección inválida/},
    {cambio:d=>{d.nodos.p1.vistas[45]=IMAGENES.png},patron:/Rumbo de vista no válido en p1\/45/},
    {cambio:d=>{d.nodos.p1.vistas[0]=3},patron:/Vista inválida en p1\/0/},
    {cambio:d=>{d.inicio={nodo:'p9',rumbo:0}},patron:/Campo inicio inválido/},
    {cambio:d=>{d.vistasParciales='sí'},patron:/Campo vistasParciales inválido/},
    {cambio:d=>{d.nodos.p1.intermedias=[]},patron:/Campo intermedias inválido en la parada p1/},
    {cambio:d=>{d.cartelas={}},patron:/Campo cartelas inválido/}
  ]
  for(const {cambio,patron} of casos){
    const datos=escenario()
    cambio(datos)
    escribirEscenario(tmp,datos)
    rechazar(tmp,['escenario.json','--centro',ID],patron)
  }
})

test('No escribe nada si algún destino existe y enumera todos los existentes',t=>{
  const tmp=preparar(t)
  escribirEscenario(tmp,escenario())
  mkdirSync(join(tmp,'vistas'),{recursive:true})
  const imagen='vistas/'+ID+'-p1-0.png'
  writeFileSync(join(tmp,imagen),'imagen previa')
  const antesImagen=huella(tmp)
  const primera=ejecutar(tmp,['escenario.json','--centro',ID])
  assert.equal(primera.status,1)
  assert.match(primera.stderr,/No se escribe nada/)
  assert.ok(primera.stderr.includes(imagen),primera.stderr)
  assertSinCambios(tmp,antesImagen)
  assert.equal(existsSync(join(tmp,'centros',ID,'navegacion.json')),false)

  mkdirSync(join(tmp,'centros',ID),{recursive:true})
  const navegacion='centros/'+ID+'/navegacion.json'
  writeFileSync(join(tmp,navegacion),'{"previa":true}\n')
  const antesAmbos=huella(tmp)
  const segunda=ejecutar(tmp,['escenario.json','--centro',ID])
  assert.equal(segunda.status,1)
  assert.match(segunda.stderr,/No se escribe nada/)
  assert.ok(segunda.stderr.includes(imagen),segunda.stderr)
  assert.ok(segunda.stderr.includes(navegacion),segunda.stderr)
  assertSinCambios(tmp,antesAmbos)
})

test('La ruta del escenario es relativa a la carpeta desde la que se ejecuta',t=>{
  const tmp=preparar(t)
  mkdirSync(join(tmp,'descargas'))
  escribirEscenario(tmp,escenario(),'descargas/mio.json')
  const env=entorno()
  delete env.NODE_TEST_CONTEXT
  const r=spawnSync(process.execPath,['../scripts/importar-studio.mjs','mio.json','--centro',ID],{cwd:join(tmp,'descargas'),env,encoding:'utf8'})
  assert.equal(r.status,0,r.stderr)
  assert.ok(existsSync(join(tmp,'centros',ID,'navegacion.json')))
})

// Con permisos de administrador la carpeta de solo lectura no detiene la escritura.
test('Si falla a medias, borra solo lo creado en esa ejecución',{skip:process.getuid?.()===0},t=>{
  const tmp=preparar(t)
  escribirEscenario(tmp,escenario())
  const dir=join(tmp,'centros',ID)
  mkdirSync(dir,{recursive:true})
  const antes=huella(tmp)
  chmodSync(dir,0o555)
  try{
    const resultado=ejecutar(tmp,['escenario.json','--centro',ID])
    assert.equal(resultado.status,1)
    assert.match(resultado.stderr,/No se puede escribir/)
    assert.match(resultado.stderr,/navegacion\.json/)
  }finally{
    chmodSync(dir,0o755)
  }
  assertSinCambios(tmp,antes)
  assert.deepEqual(readdirSync(dir),[])
  assert.deepEqual(readdirSync(join(tmp,'vistas')).filter(n=>n.startsWith(ID+'-')),[])
})
