function Len5Camara(box,mem,figura,salir){
 const objetos=[
   [4,'Flauta','La música despierta al tren.'],
   [3,'Billete','El tren lleva la lluvia al bosque.'],
   [2,'Regadera','El agua hace brotar la estrella.']
 ]
 const salas=[['La azotea','manana'],['El andén','recuerdos'],['La fuente','bosque'],['La cámara','camara']]
 // Cada prueba guarda las opciones en el orden de la solución. Se mezclan al mostrarlas.
 const pruebas=[
   ['El aviso de Tilo','El viento agita las ramas. Las nubes tapan el sol. Elige la predicción que se apoya en esas pistas.',['Probablemente lloverá pronto.','Las ramas se mueven.','Mañana nevará con seguridad.'],1,'Busca algo que todavía no ha sucedido y que sea probable.','El viento y las nubes permiten prever lluvia, aunque no la garantizan.'],
   ['La nota invertida','El espejo cambia las palabras por sus antónimos. Transforma «Abre la caja grande» en la orden contraria.',['Cierra la caja pequeña.','Abre la caja enorme.','Cierra la caja grande.'],1,'Cambia tanto la acción como el tamaño.','Cerrar se opone a abrir y pequeña se opone a grande. Dentro de la caja hay tres viñetas.'],
   ['La tira rota','Ordena las viñetas para descubrir qué hay en la caja.',['Vera levanta la tapa.','Dentro descubre un tubo con agujeros.','Sopla por el tubo y suena una melodía.'],3,'Busca qué tiene que hacer Vera antes de poder soplar.','La melodía sale de una flauta. ¡A lo lejos responde el silbato de un tren!'],
   ['El diario del viajero','«Viernes, 8 de mayo. Ayer perdí mi billete. Hoy lo busco. Mañana…». Completa la entrada en primera persona.',['preguntaré en la estación.','pregunté en la estación.','preguntarán en la estación.'],1,'El viajero habla de sí mismo y de algo que hará después de hoy.','Preguntaré está en primera persona del singular del futuro. El jefe de estación señala una máquina.'],
   ['La máquina de palabras','La máquina pide el verbo que significa «volver a leer». Monta la palabra de izquierda a derecha.',['re','leer','des','lector'],2,'El prefijo que indica repetición va delante del infinitivo.','Re + leer forma releer. Al releer el diario encuentras una nota sobre el equipaje.'],
   ['El código del equipaje','«Busca mi billete bajo la palabra esdrújula». ¿Qué etiqueta levantas?',['Brújula','Maleta','Andén'],1,'Cuenta desde el final. El golpe de voz está en la antepenúltima sílaba.','BRÚ-ju-la es esdrújula. Bajo la etiqueta aparece el billete con destino al bosque.'],
   ['El grifo de piedra','Ordena las instrucciones para recoger agua sin derramarla.',['Coloca la regadera vacía bajo el grifo cerrado.','Abre el grifo y espera a que se llene.','Cierra el grifo antes de retirar la regadera.'],3,'El recipiente debe estar en su sitio antes de que salga el agua.','Ya tienes agua. Al retirar la regadera ves tres palabras grabadas en la piedra.'],
   ['Los tres canales','Pulsa, en este orden, la palabra con diptongo, la que tiene hiato y la que tiene triptongo.',['Cielo','Río','Limpiáis'],3,'Separa las sílabas. En una palabra hay tres vocales juntas en la última sílaba.','Cie-lo contiene ie, rí-o separa las vocales y lim-piáis reúne iái. El agua empieza a cantar.'],
   ['La voz de la fuente','«Cuentan los mayores que una estrella cayó en este bosque». Elige un final de leyenda que explique por qué canta la fuente.',['Desde entonces, cada gota guarda una nota de la canción de la estrella.','La fuente se inauguró el martes a las nueve.','Para oír la fuente, gira la llave dos veces.'],1,'Busca una causa fantástica para un fenómeno del lugar.','La canción de la estrella se quedó en el agua. La regadera brilla y se abre el camino de vuelta.']
 ]
 const estado=mem.camara??={paso:0,seleccion:[],orden:[],resuelto:false}
 const q=s=>box.querySelector(s)
 function pintar(){
   const n=estado.paso,fin=n===10,grupo=Math.min(3,Math.floor(n/3))
   const [nombre,fondo]=salas[grupo]
   const cantidad=Math.min(3,Math.floor((n+Number(estado.resuelto))/3))
   box.innerHTML='<div class="lpage lcatorce"><article><button class="lsala">Biblioteca</button><h2>La cámara secreta</h2><div class="lpaisaje '+fondo+'"></div><p>Tilo ha perdido la estrella que ilumina los tres libros. Reúne los objetos y descubre cómo encenderla.</p><div class="lbolsa"></div><small>Puedes salir a consultar los libros. La partida dura hasta que cierres la materia.</small></article><section><small>'+nombre+' · '+(fin?'Misterio resuelto':'Prueba '+(n+1)+' de 10')+'</small><h3 tabindex="-1"></h3><p class="lenigma"></p><div class="lpiezas"></div><div class="lmandos"></div><p role="status"></p></section></div>'
   q('.lsala').onclick=salir
   q('.lbolsa').innerHTML=objetos.map(([icono,t,p],i)=>i<cantidad?'<details><summary>'+figura(icono)+t+'</summary>'+p+'</details>':'<span>¿Objeto '+(i+1)+'?</span>').join('')
   function boton(zona,t,fn){
     const b=document.createElement('button')
     b.textContent=t;b.onclick=fn;q(zona).append(b);return b
   }
   const titulo=q('h3'),aviso=q('[role=status]')
   if(fin){
     titulo.textContent='¡Has abierto la cámara!'
     q('.lenigma').textContent='La flauta despierta al tren. El billete te lleva al bosque. Riegas la última página y de la tinta brota una estrella. ¡Los tres libros vuelven a brillar!'
     q('.lpiezas').innerHTML=figura(6)+'<strong>Guardián de los tres libros</strong><p>Reto oral de Tilo. Cuenta la aventura en tres frases. Empieza con «Primero», «Después» y «Por último».</p>'
     boton('.lmandos','Jugar otra vez',()=>{delete mem.camara;Len5Camara(box,mem,figura,salir)})
     titulo.focus();return
   }
   const [t,p,ops,num,pista,exp]=pruebas[n]||['El mecanismo de la estrella','Consulta las pistas de los tres objetos. Colócalos en el orden en que deben actuar.',objetos.map(o=>o[1]),3,'Primero debe sonar la música. El último objeto se usa para regar.','¡El mecanismo gira! Una luz dorada atraviesa la puerta.']
   titulo.textContent=t;titulo.focus();q('.lenigma').textContent=p
   const sel=estado.seleccion
   if(!estado.orden.length){
     estado.orden=ops.map((_,i)=>i)
     for(let i=ops.length-1;i>0;i--){
       const j=Math.floor(Math.random()*(i+1)),a=estado.orden
       ;[a[i],a[j]]=[a[j],a[i]]
     }
   }
   function acierto(){
     aviso.textContent=exp
     if(n<9&&n%3===2)aviso.textContent+=' Has conseguido el objeto «'+objetos[grupo][1]+'».'
     boton('.lmandos',n===9?'Abrir la cámara':'Continuar',()=>{
       Object.assign(estado,{paso:n+1,seleccion:[],orden:[],resuelto:false});pintar()
     })
   }
   if(estado.resuelto){acierto();return}
   const opciones=estado.orden.map(i=>boton('.lpiezas',ops[i],()=>{
     if(num===1){sel[0]=i;comprobar();return}
     if(sel.includes(i))sel.splice(sel.indexOf(i),1)
     else if(sel.length<num)sel.push(i)
     else {aviso.textContent='Quita una pieza antes de añadir otra.';return}
     actualizar()
   }))
   function comprobar(){
     if(sel.length!==num||sel.some((v,i)=>v!==i)){
       aviso.textContent='Prueba de nuevo. '+pista;return
     }
     estado.resuelto=true;pintar()
   }
   function actualizar(){
     opciones.forEach((b,j)=>{
       const i=estado.orden[j],pos=sel.indexOf(i)
       b.textContent=(pos<0?'':(pos+1)+' · ')+ops[i]
       b.setAttribute('aria-pressed',String(pos>=0))
     })
     aviso.textContent=sel.length?sel.map(i=>ops[i]).join(' → '):'Elige '+num+' piezas en orden. Pulsa de nuevo para quitar una.'
     comprobarBtn.disabled=sel.length!==num
   }
   let comprobarBtn
   if(num>1){
     comprobarBtn=boton('.lmandos','Comprobar',comprobar)
     boton('.lmandos','Vaciar',()=>{sel.length=0;actualizar()})
     actualizar()
   }
   boton('.lmandos','Pista',()=>aviso.textContent=pista)
 }
 pintar()
}
