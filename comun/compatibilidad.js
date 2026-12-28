// Adaptadores genéricos para los datos heredados que declara el catálogo.
function indices({claves,orden}){
  return {
    claves:[...claves],
    migrar(dato){
      if(!dato?.results||typeof dato.results!=='object'||Array.isArray(dato.results))throw Error()
      const results=Object.fromEntries(Object.entries(dato.results).filter(([i])=>orden[i]).map(([i,v])=>[orden[i],v]))
      return {last:orden[dato.last],results}
    }
  }
}
function lista({claves}){
  return {
    claves:[...claves],
    migrar(dato){
      if(!Array.isArray(dato)||dato.some(id=>typeof id!=='string'))throw Error()
      return {results:Object.fromEntries(dato.map(id=>[id,true]))}
    }
  }
}
function niveles(){
  return {
    normalizar(datos,ids){
      return Object.fromEntries(ids.map(id=>{
        const nivel=datos?.[id]?.nivel
        return [id,{nivel:[1,2,3].includes(nivel)?nivel:0,final:datos?.[id]?.final===true}]
      }))
    }
  }
}
function traslado({claves}){
  return {
    claves:[...claves],
    migrar(dato){return dato},
    normalizar(datos){
      return datos&&typeof datos==='object'&&!Array.isArray(datos)?structuredClone(datos):{}
    }
  }
}
const tipos={indices,lista,niveles,traslado}
function crear(config){
  if(!config)return undefined
  const fabrica=tipos[config.tipo]
  if(!fabrica)throw Error('Compatibilidad desconocida: '+config.tipo)
  return fabrica(config)
}
const compatibilidad={indices,lista,niveles,traslado,crear}
if(typeof module!=='undefined')module.exports=compatibilidad
