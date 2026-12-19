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

// Este orden describe la versión 0.4.0. No debe seguir el orden visual actual.
const salasV1=['orbitas','movimiento','caida','fuerzas','polea','muelle','giro']
const anteriores={
  fisica:['caminodeclase','cambiodeclase','entreclases'].map(m=>m+':4-eso:fisica:fisica-t1:v1'),
  filosofia:['camino.filosofia.cafe.v1']
}
class Progreso {
  constructor(materia,retos,almacen){
    this.materia=materia
    this.retos=retos
    this.almacen=almacen
    this.clave='caminodeclase:4-eso:'+materia+':primer-trimestre:v2'
    this.claves=[this.clave,...(anteriores[materia]||[])]
    this.activo=false
    this.last=retos.ids[0]
    this.practica={}
  }
  get storage(){return this.almacen??globalThis.localStorage}
  leer(){
    for(const clave of this.claves){
      const raw=this.storage.getItem(clave)
      if(raw==null)continue
      const dato=JSON.parse(raw)
      if(clave!==this.clave && this.materia==='filosofia'){
        if(!Array.isArray(dato))throw Error('Cuaderno inválido')
        return {results:Object.fromEntries(dato.map(id=>[id,true]))}
      }
      if(!dato?.results || typeof dato.results!=='object' || Array.isArray(dato.results))throw Error('Progreso inválido')
      if(clave===this.clave)return dato
      return {last:salasV1[dato.last],results:Object.fromEntries(salasV1.map((id,i)=>[id,dato.results[i]]))}
    }
    return null
  }
  recuperar(dato){
    this.retos.cargar(dato.results)
    this.last=this.retos.ids.includes(dato.last)?dato.last:this.retos.ids[0]
    this.practica={}
    if(this.materia==='matematicas-b'){
      for(const id of this.retos.ids){
        const nivel=dato.practica?.[id]?.nivel
        this.practica[id]={nivel:[1,2,3].includes(nivel)?nivel:0,final:dato.practica?.[id]?.final===true}
      }
    }
    this.activo=true
  }
  guardar(){
    const results=Object.fromEntries(this.retos.resultados)
    this.storage.setItem(this.clave,JSON.stringify({results,last:this.last,practica:this.practica}))
    this.activo=true
  }
  visitar(id){
    this.last=id
    if(this.activo)this.guardar()
  }
  borrar(){
    this.activo=false
    for(const clave of this.claves)this.storage.removeItem(clave)
  }
}
if(typeof module!=='undefined')module.exports={Retos,Progreso}
