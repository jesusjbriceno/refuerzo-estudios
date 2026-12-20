// Contratos antiguos: solo se aplican a las entregas que los declaran.
const compatibilidad={
  salas:{
    claves:['caminodeclase','cambiodeclase','entreclases'].map(m=>m+':4-eso:fisica:fisica-t1:v1'),
    migrar(dato){
      const orden=['orbitas','movimiento','caida','fuerzas','polea','muelle','giro']
      if(!dato?.results||typeof dato.results!=='object'||Array.isArray(dato.results))throw Error()
      const results=Object.fromEntries(Object.entries(dato.results).filter(([i])=>orden[i]).map(([i,v])=>[orden[i],v]))
      return {last:orden[dato.last],results}
    }
  },
  cafe:{
    claves:['camino.filosofia.cafe.v1'],
    migrar(dato){
      if(!Array.isArray(dato)||dato.some(id=>typeof id!=='string'))throw Error()
      return {results:Object.fromEntries(dato.map(id=>[id,true]))}
    }
  },
  talleres:{
    normalizar(datos,ids){
      return Object.fromEntries(ids.map(id=>{
        const nivel=datos?.[id]?.nivel
        return [id,{nivel:[1,2,3].includes(nivel)?nivel:0,final:datos?.[id]?.final===true}]
      }))
    }
  }
}
if(typeof module!=='undefined')module.exports=compatibilidad
