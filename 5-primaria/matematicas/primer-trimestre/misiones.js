(() => {
 // En cada etapa se indica la unidad fuera del campo de respuesta.
 const misiones={
 cifras:['La cámara del rey','Tres pistas y una combinación abren la puerta del tesoro.',[
 ['El archivo dice «cuarenta y tres millones setecientos cinco mil doce». Escríbelo en cifras.',43705012,'Separa millones, miles y unidades en grupos de tres.','43 | 705 | 012'],
 ['En 43 705 012, ¿cuánto vale el 7?',700000,'Está en la posición de las centenas de millar.','7 × 100 000 = 700 000'],
 ['Redondea 43 705 012 al millón más cercano.',44000000,'Compara los 705 012 restantes con medio millón.','705 012 supera 500 000. Subimos a 44 millones.'],
 ['El código empieza con los 44 millones redondeados, escritos como 44. Añade a la derecha el valor de XLIX, también en dos cifras. ¿Cuál es el código?',4449,'XL vale 40 e IX vale 9. Une los dos pares de cifras.','44 seguido de 49 forma 4449.']
 ],'La cámara se abre. El mapa del rey queda a salvo.'],
 mina:['La mina vuelve a latir','Prepara el combustible y distribúyelo entre las máquinas.',[
 ['Cada uno de los 24 vagones lleva 368 kg. ¿Cuántos kg llegan a la mina?',8832,'Descompón 24 en 20 y 4.','368 × 20 + 368 × 4 = 7 360 + 1 472 = 8 832 kg.'],
 ['Se reservan 192 kg. ¿Cuántos kg quedan para las máquinas?',8640,'Resta 200 y devuelve 8.','8 832 − 192 = 8 640 kg.'],
 ['Cada motor necesita 120 kg. ¿Cuántos motores puedes poner en marcha?',72,'Divide entre 120 y comprueba multiplicando.','8 640 ÷ 120 = 72. La prueba es 72 × 120 = 8 640.'],
 ['De los 72 motores, 3 grupos de 4 accionan las bombas. Calcula (72 − 3 × 4) ÷ 2 para repartir el resto entre dos galerías. ¿Cuántos recibe cada una?',30,'Dentro del paréntesis, multiplica antes de restar.','(72 − 12) ÷ 2 = 60 ÷ 2 = 30.']
 ],'Las dos galerías tienen energía y las bombas vuelven a funcionar.'],
 volcan:['El núcleo de cristal','Ajusta los cristales de la torre para estabilizar el volcán.',[
 ['Cada capa cuadrada mide 4 cristales de lado. ¿Cuántos cristales tiene?',16,'Cuenta cuatro filas de cuatro.','4² = 4 × 4 = 16.'],
 ['Apila cuatro capas iguales para formar un cubo. ¿Cuántos cristales contiene?',64,'Usa el número de cristales de una capa.','4³ = 16 × 4 = 64.'],
 ['El generador produce 10³ unidades de energía. ¿Cuántas son?',1000,'Escribe 1 seguido de tres ceros.','10 × 10 × 10 = 1 000.'],
 ['Cada uno de los 64 cristales consume 10 unidades. ¿Cuánta energía queda de las 1 000 unidades?',360,'Resta el consumo de todos los cristales.','1 000 − 64 × 10 = 360 unidades.']
 ],'El núcleo se estabiliza con una reserva de 360 unidades.'],
 templo:['Las cerraduras del templo','Encuentra una llave que supere cuatro pruebas.',[
 ['Elige el único primo entre 21, 23 y 25.',23,'21 es múltiplo de 3 y 25 es un cuadrado.','23 solo tiene dos divisores positivos, 1 y 23.'],
 ['Añade una baldosa a las 23. ¿Cuántos rectángulos distintos haces con todas las baldosas sin contar giros?',4,'Busca parejas de factores de 24.','1 × 24, 2 × 12, 3 × 8 y 4 × 6.'],
 ['Las llaves son 120, 135 y 180. ¿Cuál es divisible por 2, 3, 5, 9 y 10 a la vez?',180,'Debe terminar en 0 y sus cifras deben sumar un múltiplo de 9.','180 termina en 0 y 1 + 8 + 0 = 9.'],
 ['La cámara se abre en el primer múltiplo de 9 posterior a 180. ¿Cuál es?',189,'Suma un salto de 9.','180 + 9 = 189.']
 ],'Las cuatro cerraduras ceden y aparece el camino de salida.'],
 ciudad:['La plaza del faro','Construye una plaza de 8 × 3 m. Tienes 100 € para baldosas y valla.',[
 ['Cada baldosa cubre 1 m². ¿Cuántas necesitas para la plaza de 8 × 3 m?',24,'Cuenta las filas y columnas.','8 × 3 = 24 m². Hacen falta 24 baldosas.'],
 ['El perímetro tiene una entrada de 2 m. ¿Cuántos metros de valla debes instalar?',20,'Suma los cuatro lados y quita la entrada.','2 × (8 + 3) − 2 = 20 m.'],
 ['Cada baldosa cuesta 2 € y cada metro de valla, 2 €. Calcula el coste total en euros.',88,'Necesitas 24 baldosas y 20 m de valla.','24 × 2 + 20 × 2 = 88 €.'],
 ['Con los 100 € iniciales, ¿cuántas jardineras de 5 € puedes añadir como máximo tras pagar los 88 €?',2,'Divide el dinero disponible y cuenta solo jardineras completas.','Quedan 12 €. Puedes comprar 2 jardineras y sobran 2 €.']
 ],'La plaza tiene suelo, valla y dos jardineras. Has respetado el presupuesto.'],
 puerto:['Provisiones para zarpar','Prepara la cesta del barco. Dispones de 10 €.',[
 ['La expedición pide dos panes a 1,25 € cada uno. ¿Cuánto cuestan juntos en euros?','2,50','Suma los dos precios alineando las comas.','1,25 + 1,25 = 2,50 €.'],
 ['Añade queso por 3,60 € y uvas por 2,35 €. ¿Cuánto cuesta ahora la compra en euros?','8,45','Empieza por los 2,50 € del pan.','2,50 + 3,60 + 2,35 = 8,45 €.'],
 ['Entre una pera de 0,65 € y una manzana de 0,85 €, compra la más barata. ¿Cuál es el nuevo total en euros?','9,10','Compara las décimas de los dos precios.','La pera es más barata. 8,45 + 0,65 = 9,10 €.'],
 ['Pagas con 10 €. ¿Cuántos euros te devuelven?','0,90','Calcula 10,00 menos 9,10.','10,00 − 9,10 = 0,90 €, es decir, 90 céntimos.']
 ],'La cesta está completa y quedan 90 céntimos. ¡Listos para zarpar!']
 }
 function montar(host,id,alCompletar=()=>{}){
  const [titulo,meta,pasos,final]=misiones[id]
  const root=document.createElement('section')
  root.className='mision08 fondo-'+id
  host.replaceChildren(root)
  let k=0,ayuda=0
  const q=s=>root.querySelector(s)
  function pintar(){
   const p=pasos[k]
   ayuda=0
   root.innerHTML='<article><div class="atlas" data-gesto="'+(p?'mapa':'bien')+'"></div><small>MISIÓN FINAL</small><h2>'+titulo+'</h2><p>'+meta+'</p><div class="sellos">'+pasos.map((_,j)=>'<b class="'+(j<k?'hecho':'')+'">'+(j<k?'✓':j+1)+'</b>').join('')+'</div>'+
    (p?'<form><label>'+p[0]+'<input autocomplete="off" required maxlength="20" inputmode="decimal" placeholder="Escribe solo el número"></label><button>Comprobar</button><button type="button" data-pista>Pista</button></form><output aria-live="polite"></output>':'<h3 tabindex="-1">'+final+'</h3>'+pasos.map(x=>'<p>'+x[3]+'</p>').join('')+'<button type="button" data-repetir>Repetir misión</button>')+'</article>'
  }
  root.onsubmit=e=>{
   e.preventDefault()
   const s=q('input').value.trim().replace(/[   ]/g,'')
   if(!Mat5Travesia.acierto(s,pasos[k][1])){
    q('.atlas').dataset.gesto='pensar'
    q('output').textContent='Prueba otra vez. '+pasos[k][2];q('input').select();return
   }
   q('.atlas').dataset.gesto='bien'
   q('form').replaceWith(Object.assign(document.createElement('p'),{textContent:pasos[k][0]}))
   q('output').innerHTML='¡Correcto! '+pasos[k][3]+'<br><button type="button" data-seguir>'+(k===3?'Completar misión':'Continuar')+'</button>'
   q('[data-seguir]').focus()
  }
  root.onclick=e=>{
   if(e.target.hasAttribute('data-pista')){
    q('.atlas').dataset.gesto='pista'
    q('output').textContent=pasos[k][ayuda++?3:2]
   }else if(e.target.hasAttribute('data-seguir')||e.target.hasAttribute('data-repetir')){
    k=(k+1)%5;pintar();if(k===4)alCompletar(id)
    q('input,h3').focus()
   }
  }
  pintar();return ()=>root.remove()
 }
 globalThis.Mat5Misiones={misiones,montar}
})()
