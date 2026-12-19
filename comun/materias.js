// Registro compartido por el navegador (también file://), Node y la CI.
const materias=[
  {id:'fisica',nombre:'Física',marca:'Fís.',hash:'fisica',accion:'fisica',nodo:'3',rumbo:0,pin:[44,44],
   descripcion:'Experimenta con siete simulaciones de Física y repasa los errores a tu ritmo.',
   recursos:['manga.css','arte.js','lecciones.js','coche.webp','tierra.webp','satelite.webp',...Array.from({length:7},(_,i)=>'escena-'+i+'.webp')]},
  {id:'matematicas-b',nombre:'Matemáticas B',marca:'Mat.',hash:'mates',accion:'mates',nodo:'3',rumbo:0,pin:[72,44],atajo:[76,51],
   descripcion:'Explora seis talleres de matemáticas con teoría, práctica por niveles y un desafío final.',
   recursos:['teoria.js','retos.js','practica.js','taller.css']},
  {id:'biologia',nombre:'Biología y Geología',marca:'Bio.',hash:'bio',accion:'bio',nodo:'ciencias',rumbo:90,pin:[50,56],pared:'Biología',
   descripcion:'Investiga la célula, el ADN y la herencia en ocho experimentos interactivos.',
   recursos:['laboratorio.js','bio.css']},
  {id:'filosofia',nombre:'Filosofía',marca:'Fil.',hash:'filosofia',accion:'filo',nodo:'2',rumbo:270,pin:[50,56],pared:'Filosofía',
   descripcion:'Viaja por las épocas, participa en el café filosófico y practica con un simulacro de examen.',
   datos:['cafe','banco'],
   recursos:['cafe.js','cafe.css','cafe.json','epocas.jpg','epocas.js','examen.js','banco.json','ruta.js','Kalam-Regular.ttf','OFL.txt','dibujos.jpg','0.jpg','1.jpg']}
].map(m=>({...m,href:'4-eso/'+m.id+'/primer-trimestre/index.html'}))
if(typeof module!=='undefined')module.exports=materias
