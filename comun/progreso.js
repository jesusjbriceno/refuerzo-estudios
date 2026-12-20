// Sin DOM ni lecturas de almacenamiento al crear una sesión.
class Retos {
  constructor(ids){
    this.ids=[...ids]
    if(!ids.length || ids.some(id=>!id) || new Set(ids).size!==ids.length)
      throw Error('Cada reto necesita un identificador único')
    this.resultados=new Map()
  }
  estado(id){return this.resultados.get(id)}
  has(id){return this.estado(id)===true}
  get aciertos(){return [...this.resultados.values()].filter(Boolean).length}
  get fallos(){return this.resultados.size-this.aciertos}
  responder(id,ok){
    if(!this.ids.includes(id) || typeof ok!=='boolean')throw Error('Resultado inválido')
    this.resultados.set(id,ok)
  }
  corregir(id,elegida,correcta,conservarAcierto=false){
    const ok=elegida===correcta
    if(!conservarAcierto||!this.has(id))this.responder(id,ok)
    return ok
  }
  siguiente(actual,repaso=false){
    const i=this.ids.indexOf(actual)
    return [...this.ids.slice(i+1),...this.ids.slice(0,i+1)]
      .find(id=>repaso?this.estado(id)===false:!this.has(id))
  }
  cargar(datos){
    this.resultados.clear()
    for(const id of this.ids)if(typeof datos[id]==='boolean')this.responder(id,datos[id])
  }
}

class CopiaIlegible extends Error {}
class CambioExterno extends Error {}

// Aplicar solo cambios propios desde la última lectura. Si ambas pestañas
// avanzaron en el mismo reto, prevalece el acierto o el nivel más alto.
function combinar(base,local,remoto){
  if(local===base)return remoto
  if(remoto===base||local===remoto)return local
  if(typeof local==='number')return Math.max(local,remoto??0)
  return local||remoto
}
class Progreso {
  constructor({curso,id,trimestre,adaptador={}},retos,almacen){
    if(!curso||!id||!trimestre)throw Error('Entrega sin identificar')
    this.adaptador=adaptador
    this.retos=retos
    this.almacen=almacen
    this.clave=['caminodeclase',curso,id,trimestre,'v2'].join(':')
    this.claves=[this.clave,...(adaptador.claves??[])]
    this.activo=false
    this.last=retos.ids[0]
    this.practica={}
  }
  get storage(){return this.almacen??globalThis.localStorage}
  leer(){
    for(const clave of this.claves){
      const raw=this.storage.getItem(clave)
      if(raw==null)continue
      try{
        const dato=JSON.parse(raw)
        const copia=clave===this.clave?dato:this.adaptador.migrar(dato)
        if(!copia?.results||typeof copia.results!=='object'||Array.isArray(copia.results)||
          Object.values(copia.results).some(v=>typeof v!=='boolean'))throw Error()
        return {...copia,practica:this.adaptador.normalizar?.(copia.practica,this.retos.ids)??{}}
      }catch{throw new CopiaIlegible()}
    }
    return null
  }
  recuperar(dato){
    this.retos.cargar(dato.results)
    this.last=this.retos.ids.includes(dato.last)?dato.last:this.retos.ids[0]
    this.practica=structuredClone(dato.practica)
    this.base=dato
    this.activo=true
  }
  datos(){
    return {results:Object.fromEntries(this.retos.resultados),last:this.last,
      practica:this.adaptador.normalizar?.(this.practica,this.retos.ids)??{}}
  }
  guardar(){
    const datos=this.datos()
    if(this.activo){
      const remoto=this.leer()
      if(!remoto){
        this.activo=false
        throw new CambioExterno()
      }
      for(const id of this.retos.ids){
        const valor=combinar(this.base.results[id],datos.results[id],remoto.results[id])
        if(valor===undefined)delete datos.results[id]
        else datos.results[id]=valor
        for(const campo of Object.keys(datos.practica[id]??{})){
          datos.practica[id][campo]=combinar(this.base.practica[id]?.[campo],
            datos.practica[id][campo],remoto.practica[id]?.[campo])
        }
      }
    }
    this.storage.setItem(this.clave,JSON.stringify(datos))
    this.recuperar(datos)
  }
  visitar(id){
    this.last=id
    if(this.activo)this.guardar()
  }
  borrar(){
    this.activo=false
    // Elimina primero las claves antiguas para que no reaparezcan tras un error.
    for(const clave of [...this.claves].reverse())this.storage.removeItem(clave)
  }
}
if(typeof module!=='undefined')module.exports={Retos,Progreso,CopiaIlegible,CambioExterno}
