import {defineCollection} from 'astro:content'
import {dirCentro,idCentro} from '../scripts/centro.mjs'
import {cargarCentro,esquemaDatosCentro} from '../scripts/esquemas.mjs'

const centro=defineCollection({
  loader:{
    name:'centro-local',
    load:async ({store,parseData})=>{
      const datos=cargarCentro(dirCentro)
      const data=await parseData({id:idCentro,data:datos})
      store.clear()
      store.set({id:idCentro,data})
    }
  },
  schema:esquemaDatosCentro
})

export const collections={centro}
