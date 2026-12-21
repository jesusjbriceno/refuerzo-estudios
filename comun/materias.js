// Núcleo del catálogo: deriva entregas, hashes, hrefs y periodos.
// Los datos académicos y espaciales vienen del centro seleccionado.
const adaptadores=typeof module==='undefined'?compatibilidad:require('./compatibilidad.js')

function prepararMaterias(catalogo,puestos){
  const cursos=new Map((catalogo.cursos??[]).map(curso=>[curso.id,curso.nombre]))
  const periodos=new Map((catalogo.periodos??[]).map(periodo=>[periodo.id,[periodo.nombre,periodo.abreviatura]]))
  const puestosPorMateria=new Map((puestos??[]).map(puesto=>[puesto.materia,puesto]))
  return (catalogo.materias??[]).map(materia=>{
    const cursoNombre=cursos.get(materia.curso)
    if(cursoNombre===undefined)throw Error('Curso desconocido: '+materia.curso)
    const puesto=puestosPorMateria.get(materia.curso+'/'+materia.id)
    if(!puesto)throw Error('Falta el puesto de '+materia.curso+'/'+materia.id)
    const primera=materia.entregas?.[0]
    if(!primera)throw Error('La materia no tiene entregas: '+materia.curso+'/'+materia.id)
    const adaptador=adaptadores.crear(materia.compatibilidad)
    const base={
      curso:materia.curso,
      id:materia.id,
      ...(materia.logo!==undefined?{logo:materia.logo}:{}),
      nombre:materia.nombre,
      marca:materia.marca,
      hash:materia.hash,
      accion:puesto.accion,
      nodo:puesto.nodo,
      rumbo:puesto.rumbo,
      pin:[...puesto.pin],
      ...(puesto.orden!==undefined?{orden:puesto.orden}:{}),
      ...(puesto.pared!==undefined?{pared:puesto.pared}:{}),
      ...(puesto.atajo!==undefined?{atajo:[...puesto.atajo]}:{})
    }
    const entregas=materia.entregas.map((entrega,i)=>{
      const periodo=periodos.get(entrega.trimestre)
      if(!periodo)throw Error('Periodo desconocido: '+entrega.trimestre)
      const [nombre,marca]=periodo
      const hash=i?materia.hash+'-'+entrega.trimestre:materia.hash
      return {
        ...base,
        ...(i===0&&adaptador!==undefined?{adaptador}:{}),
        ...(entrega.datos!==undefined?{datos:[...entrega.datos]}:{}),
        trimestre:entrega.trimestre,
        recursos:[...entrega.recursos],
        descripcion:entrega.descripcion??materia.descripcion,
        cursoNombre,
        hash,
        periodo:nombre,
        abreviatura:marca,
        href:[materia.curso,materia.id,entrega.trimestre,'index.html'].join('/')
      }
    })
    return {...entregas[0],entregas}
  })
}

function leerIncrustado(){
  const leer=id=>{
    const nodo=document.getElementById(id)
    if(!nodo)throw Error('Falta el bloque <script type="application/json" id="'+id+'">')
    return JSON.parse(nodo.textContent)
  }
  return {catalogo:leer('catalogo'),puestos:leer('puestos')}
}

function leerCentro(){
  const {readFileSync}=require('node:fs')
  const {join}=require('node:path')
  const {dirCentro}=require('../scripts/centro.mjs')
  return {
    catalogo:JSON.parse(readFileSync(join(dirCentro,'catalogo.json'),'utf8')),
    puestos:JSON.parse(readFileSync(join(dirCentro,'interacciones.json'),'utf8')).puestos
  }
}

const datos=typeof module==='undefined'?leerIncrustado():leerCentro()
const materias=prepararMaterias(datos.catalogo,datos.puestos)
const entregas=materias.flatMap(m=>m.entregas)
const entregaActual=typeof document==='undefined'?null:entregas.find(m=>m.href===document.currentScript.dataset.entrega)
if(typeof module!=='undefined')module.exports={materias,entregas,prepararMaterias}
