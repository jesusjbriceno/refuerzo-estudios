// Registro compartido por el navegador (también file://), Node y la CI.
const adaptadores=typeof module==='undefined'?compatibilidad:require('./compatibilidad.js')
const periodos={
  'primer-trimestre':['Primer trimestre','1.er T'],
  'segundo-trimestre':['Segundo trimestre','2.º T'],
  'tercer-trimestre':['Tercer trimestre','3.er T']
}
const registro=[
  {curso:'4-eso',trimestre:'primer-trimestre',id:'fisica',aviso:'Comunidad de Madrid · Curso 2026–2027 · Contenidos según la guía de clase · Modelos ideales y tiempos de animación adaptados.',adaptador:adaptadores.salas,logo:true,nombre:'Física',marca:'Fís.',hash:'fisica',accion:'fisica',nodo:'3',rumbo:0,pin:[50,51],centro:50,
   descripcion:'Experimenta con siete simulaciones de Física y repasa los errores a tu ritmo.',
   recursos:['manga.css','arte.js','lecciones.js','coche.webp','tierra.webp','satelite.webp',...Array.from({length:7},(_,i)=>'escena-'+i+'.webp')]},
  {curso:'4-eso',trimestre:'primer-trimestre',id:'matematicas-b',adaptador:adaptadores.talleres,nombre:'Matemáticas B',marca:'Mat.',hash:'mates',accion:'mates',nodo:'3',rumbo:0,pin:[76,51],centro:76.6,
   descripcion:'Explora seis talleres de matemáticas con teoría, práctica por niveles y un desafío final.',
   recursos:['teoria.js','retos.js','practica.js','taller.css']},
  {curso:'4-eso',trimestre:'primer-trimestre',id:'biologia',nombre:'Biología y Geología',marca:'Bio.',hash:'bio',accion:'bio',nodo:'ciencias',rumbo:90,pin:[50,56],pared:'Biología',
   descripcion:'Investiga la célula, el ADN y la herencia en ocho experimentos interactivos.',
   recursos:['laboratorio.js','bio.css']},
  {curso:'4-eso',trimestre:'primer-trimestre',id:'filosofia',aviso:'Filosofía · 4.º ESO · 1.er trimestre · Diálogos ficticios con fines educativos.',adaptador:adaptadores.cafe,nombre:'Filosofía',marca:'Fil.',hash:'filosofia',accion:'filo',nodo:'2',rumbo:270,pin:[50,56],pared:'Filosofía',
   descripcion:'Viaja por las épocas, participa en el café filosófico y practica con un simulacro de examen.',
   datos:['cafe','banco'],
   recursos:['cafe.js','cafe.css','cafe.json','epocas.jpg','epocas.js','examen.js','banco.json','ruta.js','Kalam-Regular.ttf','OFL.txt','dibujos.jpg','0.jpg','1.jpg']}
]
function prepararMaterias(lista){
  return lista.map(m=>{
    const cursoNombre=m.cursoNombre??m.curso.replace(/^(\d+)-eso$/,'$1.º de ESO')
    const entregas=[m,...(m.otrosTrimestres??[])].map((t,i)=>{
      const [nombre,marca]=periodos[t.trimestre]
      const hash=i?m.hash+'-'+t.trimestre:m.hash
      return {...m,adaptador:t.adaptador,datos:t.datos,trimestre:t.trimestre,recursos:t.recursos,
        descripcion:t.descripcion??m.descripcion,cursoNombre,hash,periodo:nombre,abreviatura:marca,
        href:[m.curso,m.id,t.trimestre,'index.html'].join('/')}
    })
    return {...entregas[0],entregas}
  })
}
const materias=prepararMaterias(registro)
const entregas=materias.flatMap(m=>m.entregas)
const entregaActual=typeof document==='undefined'?null:entregas.find(m=>m.href===document.currentScript.dataset.entrega)
if(typeof module!=='undefined')module.exports={materias,entregas,prepararMaterias}
