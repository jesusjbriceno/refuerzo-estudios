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
const igual=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
function combinar(base,local,remoto){
  if(igual(local,base))return remoto
  if(igual(remoto,base))return local
  if(typeof local==='number')return Math.max(local,remoto??0)
  return local||remoto
}
// Los cruces entre pestañas duran milisegundos: tras un minuto un cambio propio ya no se repone.
// Las marcas de las copias se conservan más tiempo, para no confundir una olvidada con una que falta.
const VIGENCIA=60000
const azar=()=>Math.random().toString(36).slice(2,10)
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
    this.pestana=azar()
    this.turno=0
    this.cambios=[]
    this.visto={}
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
    this.cambios=[] // La copia elegida se acepta tal cual.
    this.base=dato
    this.borrado=false
    this.activo=true
  }
  datos(){
    return {results:Object.fromEntries(this.retos.resultados),last:this.last,
      practica:this.adaptador.normalizar?.(this.practica,this.retos.ids)??{}}
  }
  // `localStorage` llega tarde a las demás pestañas, incluso con el turno de Web Locks: una puede
  // guardar sin ver lo último de otra. `visto` anota hasta qué turno de cada pestaña incluye la
  // copia, y cada pestaña repone solo sus cambios que falten. `sello` cambia en cada sustitución
  // deliberada, que se respeta.
  guardar(){
    const datos=this.datos(),{activo,cambios}=this
    let copia={...datos,sello:azar()},turno=this.siguiente()
    this.cambios=activo?[...cambios]:[]
    if(activo){
      copia=this.leer()
      if(!copia){
        this.activo=false
        throw new CambioExterno()
      }
      turno=this.siguiente(copia)
      if(copia.sello!==this.base.sello)this.cambios=[]
      for(const id of this.retos.ids){
        this.anotar(turno,this.base.results[id],datos.results[id],id)
        for(const campo of Object.keys(datos.practica[id]??{}))
          this.anotar(turno,this.base.practica[id]?.[campo],datos.practica[id][campo],id,campo)
      }
      this.aplicar(copia,this.novedad(copia)?copia.visto[this.pestana]??0:this.turno)
      copia.last=datos.last
    }
    try{this.escribir(copia,turno)}catch(e){
      // Lo que no se guardó se vuelve a comparar en el próximo intento.
      this.cambios=cambios
      throw e
    }
    const propios=this.cambios
    this.recuperar(copia)
    this.cambios=propios
  }
  // Siempre por encima de lo visto, aunque el reloj del equipo se atrase.
  siguiente(copia){
    return Math.max(Date.now(),1+Math.max(0,...Object.values({...this.visto,...copia?.visto})))
  }
  anotar(turno,antes,ahora,id,campo){
    if(!igual(antes,ahora))this.cambios.push({turno,antes,ahora,id,campo})
  }
  aplicar(copia,desde){
    let falta=false
    const limite=this.siguiente(copia)-VIGENCIA
    this.cambios=this.cambios.filter(c=>c.turno>limite)
    for(const {turno,antes,ahora,id,campo} of this.cambios)if(turno>desde){
      const destino=campo===undefined?copia.results:copia.practica[id]??={}
      const valor=combinar(antes,ahora,destino[campo??id])
      if(igual(valor,destino[campo??id]))continue
      if(valor===undefined)delete destino[campo??id]
      else destino[campo??id]=valor
      falta=true
    }
    return falta
  }
  novedad(copia){
    return Object.entries(copia.visto??{}).some(([quien,turno])=>turno>(this.visto[quien]??0))
  }
  escribir(copia,turno){
    copia.visto=Object.fromEntries(Object.entries({...copia.visto,[this.pestana]:turno})
      .filter(([,visto])=>visto>turno-5*VIGENCIA))
    this.storage.setItem(this.clave,JSON.stringify(copia))
    this.turno=turno
    Object.assign(this.visto,copia.visto)
  }
  // Tras un aviso de otra pestaña. Solo toca el almacenamiento, no la sesión abierta.
  reponer(){
    const copia=this.activo||this.borrado?this.leer():null
    if(!copia||copia.sello!==this.base?.sello)return
    if(!this.novedad(copia)){
      // Sin nada nuevo y sin lo último de aquí: alguien restauró una copia anterior.
      if(this.borrado||(copia.visto?.[this.pestana]??0)<this.turno){
        this.cambios=[]
        this.borrado=false
      }
      return
    }
    if(this.borrado)return this.borrar()
    if(this.aplicar(copia,copia.visto[this.pestana]??0))this.escribir(copia,this.siguiente(copia))
    else Object.assign(this.visto,copia.visto)
  }
  visitar(id){
    this.last=id
    if(this.activo)this.guardar()
  }
  borrar(){
    this.activo=false
    this.borrado=true
    try{
      const copia=this.leer()
      if(copia)Object.assign(this.visto,(this.base=copia).visto)
    }catch{} // Una copia ilegible también se borra.
    // Elimina primero las claves antiguas para que no reaparezcan tras un error.
    for(const clave of [...this.claves].reverse())this.storage.removeItem(clave)
  }
}
if(typeof module!=='undefined')module.exports={Retos,Progreso,CopiaIlegible,CambioExterno}
