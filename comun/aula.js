// La geometría del aula es independiente del contenido de sus estantes.
const aula={
  entrada:'2',
  paredes:{0:'aula-anime.jpg',90:'aula-ciencias.webp',180:'aula-anime.jpg',270:'aula-filosofia.jpg'},
  posiciones:{
    2:{xy:[0,4],salidas:{0:'3',90:'ciencias',180:'1'},escala:1},
    ciencias:{xy:[1,4],salidas:{270:'2'},escala:1.65},
    3:{estante:true,xy:[0,5],salidas:{180:'2'},escala:3.75}
  },
  proximas:[{id:'lengua',nombre:'Lengua',pin:[24,51]}]
}
function validarPines(lista){
  const usados=[]
  function reservar(vista,[x,y],nombre){
    if(![x,y].every(n=>Number.isFinite(n)&&n>=0&&n<=100))throw Error('Pin fuera del aula: '+nombre)
    const otro=usados.find(p=>p.vista===vista&&Math.abs(p.x-x)<10&&Math.abs(p.y-y)<10)
    if(otro)throw Error('Pines demasiado próximos en '+vista+': '+otro.nombre+' y '+nombre)
    usados.push({vista,x,y,nombre})
  }
  for(const m of lista){
    if(!aula.posiciones[m.nodo]||!aula.paredes[m.rumbo])throw Error('Vista desconocida en '+m.nombre)
    if(aula.posiciones[m.nodo].estante){
      reservar(aula.entrada+'-0',m.atajo??m.pin,m.nombre)
      continue
    }
    reservar(m.nodo+'-'+m.rumbo,m.pin,m.nombre)
    if(m.atajo)reservar(aula.entrada+'-0',m.atajo,m.nombre)
  }
  const pendientes=aula.proximas.filter(p=>!lista.some(m=>m.id===p.id||m.nombre===p.nombre||
    [m.atajo,m.nodo===aula.entrada&&m.rumbo===0&&m.pin].some(x=>x&&x.join()===p.pin.join())))
  for(const p of pendientes)reservar(aula.entrada+'-0',p.pin,p.nombre)
  return pendientes
}
if(typeof module!=='undefined')module.exports={aula,validarPines}
