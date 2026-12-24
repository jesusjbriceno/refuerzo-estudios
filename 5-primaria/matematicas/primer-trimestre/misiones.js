(() => {
 const titulos={
  cifras:'La cámara del rey',
  mina:'La mina vuelve a latir',
  volcan:'El núcleo de cristal',
  templo:'Las cerraduras del templo',
  ciudad:'La plaza del faro',
  puerto:'Provisiones para zarpar'
 }
 // Cada misión conserva la variante que ya existía como la primera y añade dos más.
 // Los datos permiten recalcular cada respuesta y comprobar que la explicación encaja.
 const variantes={
  cifras:[
   {meta:'Tres pistas y una combinación abren la puerta del tesoro.',final:'La cámara se abre. El mapa del rey queda a salvo.',
    datos:{numero:43705012,digito:7,redondeo:44000000,romano:'XLIX',codigo:4449},
    pasos:[
     ['El archivo dice «cuarenta y tres millones setecientos cinco mil doce». Escríbelo en cifras.',43705012,'Separa millones, miles y unidades en grupos de tres.','43 | 705 | 012 forma 43 705 012.'],
     ['En 43 705 012, ¿cuánto vale el 7?',700000,'Está en la posición de las centenas de millar.','7 × 100 000 = 700 000.'],
     ['Redondea 43 705 012 al millón más cercano.',44000000,'Compara los 705 012 restantes con medio millón.','705 012 supera 500 000. Subimos a 44 000 000.'],
     ['El código empieza con los 44 millones redondeados, escritos como 44. Añade a la derecha el valor de XLIX, también en dos cifras. ¿Cuál es el código?',4449,'XL vale 40 e IX vale 9. Une los dos pares de cifras.','44 seguido de 49 forma 4449.']
    ]},
   {meta:'Tres pistas y una combinación abren la puerta del tesoro.',final:'La cámara se abre. El mapa del rey queda a salvo.',
    datos:{numero:62108450,digito:1,redondeo:62000000,romano:'XLII',codigo:6242},
    pasos:[
     ['El archivo dice «sesenta y dos millones ciento ocho mil cuatrocientos cincuenta». Escríbelo en cifras.',62108450,'Separa millones, miles y unidades en grupos de tres.','62 | 108 | 450 forma 62 108 450.'],
     ['En 62 108 450, ¿cuánto vale el 1?',100000,'Está en la posición de las centenas de millar.','1 × 100 000 = 100 000.'],
     ['Redondea 62 108 450 al millón más cercano.',62000000,'Compara los 108 450 restantes con medio millón.','108 450 no llega a 500 000. Nos quedamos en 62 000 000.'],
     ['El código empieza con los 62 millones redondeados, escritos como 62. Añade a la derecha el valor de XLII, también en dos cifras. ¿Cuál es el código?',6242,'XL vale 40 e II vale 2. Une los dos pares de cifras.','62 seguido de 42 forma 6242.']
    ]},
   {meta:'Tres pistas y una combinación abren la puerta del tesoro.',final:'La cámara se abre. El mapa del rey queda a salvo.',
    datos:{numero:75920318,digito:9,redondeo:76000000,romano:'XLVIII',codigo:7648},
    pasos:[
     ['El archivo dice «setenta y cinco millones novecientos veinte mil trescientos dieciocho». Escríbelo en cifras.',75920318,'Separa millones, miles y unidades en grupos de tres.','75 | 920 | 318 forma 75 920 318.'],
     ['En 75 920 318, ¿cuánto vale el 9?',900000,'Está en la posición de las centenas de millar.','9 × 100 000 = 900 000.'],
     ['Redondea 75 920 318 al millón más cercano.',76000000,'Compara los 920 318 restantes con medio millón.','920 318 supera 500 000. Subimos a 76 000 000.'],
     ['El código empieza con los 76 millones redondeados, escritos como 76. Añade a la derecha el valor de XLVIII, también en dos cifras. ¿Cuál es el código?',7648,'XL vale 40 y VIII vale 8. Une los dos pares de cifras.','76 seguido de 48 forma 7648.']
    ]}
  ],
  mina:[
   {meta:'Prepara el combustible y distribúyelo entre las máquinas.',final:'Las dos galerías tienen energía y las bombas vuelven a funcionar.',
    datos:{vagones:24,kgPorVagon:368,reserva:192,kgMotor:120,grupos:3,porGrupo:4,galerias:2},
    pasos:[
     ['Cada uno de los 24 vagones lleva 368 kg. ¿Cuántos kg llegan a la mina?',8832,'Descompón 24 en 20 y 4.','368 × 20 + 368 × 4 = 7 360 + 1 472 = 8 832 kg.'],
     ['Se reservan 192 kg. ¿Cuántos kg quedan para las máquinas?',8640,'Resta 200 y devuelve 8.','8 832 − 192 = 8 640 kg.'],
     ['Cada motor necesita 120 kg. ¿Cuántos motores puedes poner en marcha?',72,'Divide entre 120 y comprueba multiplicando.','8 640 ÷ 120 = 72. La prueba es 72 × 120 = 8 640.'],
     ['De los 72 motores, 3 grupos de 4 accionan las bombas. Calcula (72 − 3 × 4) ÷ 2 para repartir el resto entre dos galerías. ¿Cuántos recibe cada una?',30,'Dentro del paréntesis, multiplica antes de restar.','(72 − 12) ÷ 2 = 60 ÷ 2 = 30.']
    ]},
   {meta:'Prepara el combustible y distribúyelo entre las máquinas.',final:'Las dos galerías tienen energía y las bombas vuelven a funcionar.',
    datos:{vagones:16,kgPorVagon:235,reserva:160,kgMotor:80,grupos:3,porGrupo:5,galerias:2},
    pasos:[
     ['Cada uno de los 16 vagones lleva 235 kg. ¿Cuántos kg llegan a la mina?',3760,'Descompón 16 en 10 y 6.','235 × 10 + 235 × 6 = 2 350 + 1 410 = 3 760 kg.'],
     ['Se reservan 160 kg. ¿Cuántos kg quedan para las máquinas?',3600,'Resta 200 y devuelve 40.','3 760 − 160 = 3 600 kg.'],
     ['Cada motor necesita 80 kg. ¿Cuántos motores puedes poner en marcha?',45,'Divide entre 80 y comprueba multiplicando.','3 600 ÷ 80 = 45. La prueba es 45 × 80 = 3 600.'],
     ['De los 45 motores, 3 grupos de 5 accionan las bombas. Calcula (45 − 3 × 5) ÷ 2 para repartir el resto entre dos galerías. ¿Cuántos recibe cada una?',15,'Dentro del paréntesis, multiplica antes de restar.','(45 − 15) ÷ 2 = 30 ÷ 2 = 15.']
    ]},
   {meta:'Prepara el combustible y distribúyelo entre las máquinas.',final:'Las dos galerías tienen energía y las bombas vuelven a funcionar.',
    datos:{vagones:21,kgPorVagon:154,reserva:84,kgMotor:105,grupos:2,porGrupo:6,galerias:2},
    pasos:[
     ['Cada uno de los 21 vagones lleva 154 kg. ¿Cuántos kg llegan a la mina?',3234,'Descompón 21 en 20 y 1.','154 × 20 + 154 × 1 = 3 080 + 154 = 3 234 kg.'],
     ['Se reservan 84 kg. ¿Cuántos kg quedan para las máquinas?',3150,'Resta 100 y devuelve 16.','3 234 − 84 = 3 150 kg.'],
     ['Cada motor necesita 105 kg. ¿Cuántos motores puedes poner en marcha?',30,'Divide entre 105 y comprueba multiplicando.','3 150 ÷ 105 = 30. La prueba es 30 × 105 = 3 150.'],
     ['De los 30 motores, 2 grupos de 6 accionan las bombas. Calcula (30 − 2 × 6) ÷ 2 para repartir el resto entre dos galerías. ¿Cuántos recibe cada una?',9,'Dentro del paréntesis, multiplica antes de restar.','(30 − 12) ÷ 2 = 18 ÷ 2 = 9.']
    ]}
  ],
  volcan:[
   {meta:'Ajusta los cristales de la torre para estabilizar el volcán.',final:'El núcleo se estabiliza con una reserva de 360 unidades.',
    datos:{lado:4,exp:3},
    pasos:[
     ['Cada capa cuadrada mide 4 cristales de lado. ¿Cuántos cristales tiene?',16,'Cuenta cuatro filas de cuatro.','4² = 4 × 4 = 16.'],
     ['Apila cuatro capas iguales para formar un cubo. ¿Cuántos cristales contiene?',64,'Usa el número de cristales de una capa.','4³ = 16 × 4 = 64.'],
     ['El generador produce 10³ unidades de energía. ¿Cuántas son?',1000,'Escribe 1 seguido de tres ceros.','10 × 10 × 10 = 1 000.'],
     ['Cada uno de los 64 cristales consume 10 unidades. ¿Cuánta energía queda de las 1 000 unidades?',360,'Resta el consumo de todos los cristales.','1 000 − 64 × 10 = 360 unidades.']
    ]},
   {meta:'Ajusta los cristales de la torre para estabilizar el volcán.',final:'El núcleo se estabiliza con una reserva de 8 750 unidades.',
    datos:{lado:5,exp:4},
    pasos:[
     ['Cada capa cuadrada mide 5 cristales de lado. ¿Cuántos cristales tiene?',25,'Cuenta cinco filas de cinco.','5² = 5 × 5 = 25.'],
     ['Apila cinco capas iguales para formar un cubo. ¿Cuántos cristales contiene?',125,'Usa el número de cristales de una capa.','5³ = 25 × 5 = 125.'],
     ['El generador produce 10⁴ unidades de energía. ¿Cuántas son?',10000,'Escribe 1 seguido de cuatro ceros.','10 × 10 × 10 × 10 = 10 000.'],
     ['Cada uno de los 125 cristales consume 10 unidades. ¿Cuánta energía queda de las 10 000 unidades?',8750,'Resta el consumo de todos los cristales.','10 000 − 125 × 10 = 8 750 unidades.']
    ]},
   {meta:'Ajusta los cristales de la torre para estabilizar el volcán.',final:'El núcleo se estabiliza con una reserva de 7 840 unidades.',
    datos:{lado:6,exp:4},
    pasos:[
     ['Cada capa cuadrada mide 6 cristales de lado. ¿Cuántos cristales tiene?',36,'Cuenta seis filas de seis.','6² = 6 × 6 = 36.'],
     ['Apila seis capas iguales para formar un cubo. ¿Cuántos cristales contiene?',216,'Usa el número de cristales de una capa.','6³ = 36 × 6 = 216.'],
     ['El generador produce 10⁴ unidades de energía. ¿Cuántas son?',10000,'Escribe 1 seguido de cuatro ceros.','10 × 10 × 10 × 10 = 10 000.'],
     ['Cada uno de los 216 cristales consume 10 unidades. ¿Cuánta energía queda de las 10 000 unidades?',7840,'Resta el consumo de todos los cristales.','10 000 − 216 × 10 = 10 000 − 2 160 = 7 840 unidades.']
    ]}
  ],
  templo:[
   {meta:'Encuentra una llave que supere cuatro pruebas.',final:'Las cuatro cerraduras ceden y aparece el camino de salida.',
    datos:{primos:[21,23,25],primo:23,baldosas:24,llaves:[120,135,180],llave:180},
    pasos:[
     ['Elige el único primo entre 21, 23 y 25.',23,'21 es múltiplo de 3 y 25 es un cuadrado.','23 solo tiene dos divisores positivos, 1 y 23.'],
     ['Añade una baldosa a las 23. ¿Cuántos rectángulos distintos haces con todas las baldosas sin contar giros?',4,'Busca parejas de factores de 24.','Forman 4 rectángulos: 1 × 24, 2 × 12, 3 × 8 y 4 × 6.'],
     ['Las llaves son 120, 135 y 180. ¿Cuál es divisible por 2, 3, 5, 9 y 10 a la vez?',180,'Debe terminar en 0 y sus cifras deben sumar un múltiplo de 9.','180 termina en 0 y 1 + 8 + 0 = 9.'],
     ['La cámara se abre en el primer múltiplo de 9 posterior a 180. ¿Cuál es?',189,'Suma un salto de 9.','180 + 9 = 189.']
    ]},
   {meta:'Encuentra una llave que supere cuatro pruebas.',final:'Las cuatro cerraduras ceden y aparece el camino de salida.',
    datos:{primos:[57,59,63],primo:59,baldosas:60,llaves:[126,135,270],llave:270},
    pasos:[
     ['Elige el único primo entre 57, 59 y 63.',59,'57 y 63 son múltiplos de 3.','59 solo tiene dos divisores positivos, 1 y 59.'],
     ['Añade una baldosa a las 59. ¿Cuántos rectángulos distintos haces con todas las baldosas sin contar giros?',6,'Busca parejas de factores de 60.','Forman 6 rectángulos: 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12 y 6 × 10.'],
     ['Las llaves son 126, 135 y 270. ¿Cuál es divisible por 2, 3, 5, 9 y 10 a la vez?',270,'Debe terminar en 0 y sus cifras deben sumar un múltiplo de 9.','270 termina en 0 y 2 + 7 + 0 = 9.'],
     ['La cámara se abre en el primer múltiplo de 9 posterior a 270. ¿Cuál es?',279,'Suma un salto de 9.','270 + 9 = 279.']
    ]},
   {meta:'Encuentra una llave que supere cuatro pruebas.',final:'Las cuatro cerraduras ceden y aparece el camino de salida.',
    datos:{primos:[91,93,97],primo:97,baldosas:98,llaves:[315,450,585],llave:450},
    pasos:[
     ['Elige el único primo entre 91, 93 y 97.',97,'91 = 7 × 13 y 93 = 3 × 31.','97 solo tiene dos divisores positivos, 1 y 97.'],
     ['Añade una baldosa a las 97. ¿Cuántos rectángulos distintos haces con todas las baldosas sin contar giros?',3,'Busca parejas de factores de 98.','Forman 3 rectángulos: 1 × 98, 2 × 49 y 7 × 14.'],
     ['Las llaves son 315, 450 y 585. ¿Cuál es divisible por 2, 3, 5, 9 y 10 a la vez?',450,'Debe terminar en 0 y sus cifras deben sumar un múltiplo de 9.','450 termina en 0 y 4 + 5 + 0 = 9.'],
     ['La cámara se abre en el primer múltiplo de 9 posterior a 450. ¿Cuál es?',459,'Suma un salto de 9.','450 + 9 = 459.']
    ]}
  ],
  ciudad:[
   {meta:'Construye una plaza de 8 × 3 m. Tienes 100 € para baldosas y valla.',
    final:'La plaza tiene suelo, valla y dos jardineras. Has respetado el presupuesto.',
    datos:{largo:8,ancho:3,puerta:2,costeBaldosa:2,costeValla:2,presupuesto:100,precioJardinera:5},
    pasos:[
     ['Cada baldosa cubre 1 m². ¿Cuántas necesitas para la plaza de 8 × 3 m?',24,'Cuenta las filas y columnas.','8 × 3 = 24 m². Hacen falta 24 baldosas.'],
     ['El perímetro tiene una entrada de 2 m. ¿Cuántos metros de valla debes instalar?',20,'Suma los cuatro lados y quita la entrada.','2 × (8 + 3) − 2 = 20 m.'],
     ['Cada baldosa cuesta 2 € y cada metro de valla, 2 €. Calcula el coste total en euros.',88,'Necesitas 24 baldosas y 20 m de valla.','24 × 2 + 20 × 2 = 88 €.'],
     ['Con los 100 € iniciales, ¿cuántas jardineras de 5 € puedes añadir como máximo tras pagar los 88 €?',2,'Divide el dinero disponible y cuenta solo jardineras completas.','Quedan 12 €. Puedes comprar 2 jardineras y sobran 2 €.']
    ]},
   {meta:'Construye una plaza de 5 × 4 m. Tienes 100 € para baldosas y valla.',
    final:'La plaza tiene suelo, valla y cinco jardineras. Has respetado el presupuesto.',
    datos:{largo:5,ancho:4,puerta:2,costeBaldosa:2,costeValla:2,presupuesto:100,precioJardinera:5},
    pasos:[
     ['Cada baldosa cubre 1 m². ¿Cuántas necesitas para la plaza de 5 × 4 m?',20,'Cuenta las filas y columnas.','5 × 4 = 20 m². Hacen falta 20 baldosas.'],
     ['El perímetro tiene una entrada de 2 m. ¿Cuántos metros de valla debes instalar?',16,'Suma los cuatro lados y quita la entrada.','2 × (5 + 4) − 2 = 16 m.'],
     ['Cada baldosa cuesta 2 € y cada metro de valla, 2 €. Calcula el coste total en euros.',72,'Necesitas 20 baldosas y 16 m de valla.','20 × 2 + 16 × 2 = 72 €.'],
     ['Con los 100 € iniciales, ¿cuántas jardineras de 5 € puedes añadir como máximo tras pagar los 72 €?',5,'Divide el dinero disponible y cuenta solo jardineras completas.','Quedan 28 €. Puedes comprar 5 jardineras y sobran 3 €.']
    ]},
   {meta:'Construye una plaza de 10 × 5 m. Tienes 190 € para baldosas y valla.',
    final:'La plaza tiene suelo, valla y siete jardineras. Has respetado el presupuesto.',
    datos:{largo:10,ancho:5,puerta:3,costeBaldosa:2,costeValla:2,presupuesto:190,precioJardinera:5},
    pasos:[
     ['Cada baldosa cubre 1 m². ¿Cuántas necesitas para la plaza de 10 × 5 m?',50,'Cuenta las filas y columnas.','10 × 5 = 50 m². Hacen falta 50 baldosas.'],
     ['El perímetro tiene una entrada de 3 m. ¿Cuántos metros de valla debes instalar?',27,'Suma los cuatro lados y quita la entrada.','2 × (10 + 5) − 3 = 27 m.'],
     ['Cada baldosa cuesta 2 € y cada metro de valla, 2 €. Calcula el coste total en euros.',154,'Necesitas 50 baldosas y 27 m de valla.','50 × 2 + 27 × 2 = 154 €.'],
     ['Con los 190 € iniciales, ¿cuántas jardineras de 5 € puedes añadir como máximo tras pagar los 154 €?',7,'Divide el dinero disponible y cuenta solo jardineras completas.','Quedan 36 €. Puedes comprar 7 jardineras y sobra 1 €.']
    ]}
  ],
  puerto:[
   {meta:'Prepara la cesta del barco. Dispones de 10 €.',
    final:'La cesta está completa y quedan 90 céntimos. ¡Listos para zarpar!',
    datos:{panes:2,panC:125,quesoC:360,uvasC:235,peraC:65,manzanaC:85,pagoC:1000},
    pasos:[
     ['La expedición pide dos panes a 1,25 € cada uno. ¿Cuánto cuestan juntos en euros?','2,50','Suma los dos precios alineando las comas.','1,25 + 1,25 = 2,50 €.'],
     ['Añade queso por 3,60 € y uvas por 2,35 €. ¿Cuánto cuesta ahora la compra en euros?','8,45','Empieza por los 2,50 € del pan.','2,50 + 3,60 + 2,35 = 8,45 €.'],
     ['Entre una pera de 0,65 € y una manzana de 0,85 €, compra la más barata. ¿Cuál es el nuevo total en euros?','9,10','Compara las décimas de los dos precios.','La pera es más barata. 8,45 + 0,65 = 9,10 €.'],
     ['Pagas con 10 €. ¿Cuántos euros te devuelven?','0,90','Calcula 10,00 menos 9,10.','10,00 − 9,10 = 0,90 €, es decir, 90 céntimos.']
    ]},
   {meta:'Prepara la cesta del barco. Dispones de 10 €.',
    final:'La cesta está completa y quedan 1,65 €. ¡Listos para zarpar!',
    datos:{panes:3,panC:120,quesoC:245,uvasC:175,peraC:55,manzanaC:75,pagoC:1000},
    pasos:[
     ['La expedición pide tres panes a 1,20 € cada uno. ¿Cuánto cuestan juntos en euros?','3,60','Suma los tres precios alineando las comas.','1,20 + 1,20 + 1,20 = 3,60 €.'],
     ['Añade queso por 2,45 € y uvas por 1,75 €. ¿Cuánto cuesta ahora la compra en euros?','7,80','Empieza por los 3,60 € del pan.','3,60 + 2,45 + 1,75 = 7,80 €.'],
     ['Entre una pera de 0,55 € y una manzana de 0,75 €, compra la más barata. ¿Cuál es el nuevo total en euros?','8,35','Compara las décimas de los dos precios.','La pera es más barata. 7,80 + 0,55 = 8,35 €.'],
     ['Pagas con 10 €. ¿Cuántos euros te devuelven?','1,65','Calcula 10,00 menos 8,35.','10,00 − 8,35 = 1,65 €, es decir, 165 céntimos.']
    ]},
   {meta:'Prepara la cesta del barco. Dispones de 10 €.',
    final:'La cesta está completa y quedan 0,15 €. ¡Listos para zarpar!',
    datos:{panes:4,panC:95,quesoC:415,uvasC:145,peraC:45,manzanaC:65,pagoC:1000},
    pasos:[
     ['La expedición pide cuatro panes a 0,95 € cada uno. ¿Cuánto cuestan juntos en euros?','3,80','Suma los cuatro precios alineando las comas.','0,95 + 0,95 + 0,95 + 0,95 = 3,80 €.'],
     ['Añade queso por 4,15 € y uvas por 1,45 €. ¿Cuánto cuesta ahora la compra en euros?','9,40','Empieza por los 3,80 € del pan.','3,80 + 4,15 + 1,45 = 9,40 €.'],
     ['Entre una pera de 0,45 € y una manzana de 0,65 €, compra la más barata. ¿Cuál es el nuevo total en euros?','9,85','Compara las décimas de los dos precios.','La pera es más barata. 9,40 + 0,45 = 9,85 €.'],
     ['Pagas con 10 €. ¿Cuántos euros te devuelven?','0,15','Calcula 10,00 menos 9,85.','10,00 − 9,85 = 0,15 €, es decir, 15 céntimos.']
    ]}
  ]
 }
 const misiones={}
 for(const id of Object.keys(variantes)){
  const primera=variantes[id][0]
  misiones[id]=[titulos[id],primera.meta,primera.pasos,primera.final]
 }
 function montar(host,id,alCompletar=()=>{},opciones={}){
  const lista=variantes[id]
  let v=Number.isInteger(opciones.variante)&&opciones.variante>=0&&opciones.variante<lista.length?opciones.variante:0
  let ayuda=!!opciones.ayuda
  const alCambiarEstado=typeof opciones.alCambiarEstado==='function'?opciones.alCambiarEstado:()=>{}
  const root=document.createElement('section')
  root.className='mision08 fondo-'+id
  host.replaceChildren(root)
  let k=0,pistaPaso=0,ultimoSinAyuda=true
  const q=s=>root.querySelector(s)
  const actual=()=>lista[v]
  function pintar(){
   const p=actual()
   const paso=p.pasos[k]
   pistaPaso=0
   const final=p.final
   const aviso=ultimoSinAyuda
    ? '<p>¡Misión completada sin ayuda! La isla queda aprobada.</p>'
    : '<p>Has completado la misión con ayuda. La isla queda completada, pero no aprobada. Repítela sin pista para aprobarla.</p>'
   root.innerHTML='<article><div class="atlas" data-gesto="'+(paso?'mapa':'bien')+'"></div><small>MISIÓN FINAL</small><h2>'+titulos[id]+'</h2><p>'+p.meta+'</p><div class="sellos">'+p.pasos.map((_,j)=>'<b class="'+(j<k?'hecho':'')+'">'+(j<k?'✓':j+1)+'</b>').join('')+'</div>'+
    (paso?'<form><label>'+paso[0]+'<input autocomplete="off" required maxlength="20" inputmode="decimal" placeholder="Escribe solo el número"></label><button>Comprobar</button><button type="button" data-pista>Pista</button></form><output aria-live="polite"></output>':'<h3 tabindex="-1">'+final+'</h3>'+aviso+p.pasos.map(x=>'<p>'+x[3]+'</p>').join('')+'<button type="button" data-repetir>'+(ultimoSinAyuda?'Repetir con otras cifras':'Repetir sin pista')+'</button>')+'</article>'
  }
  root.onsubmit=e=>{
   e.preventDefault()
   const s=q('input').value.trim().replace(/[  ]/g,'')
   if(!Mat5Travesia.acierto(s,actual().pasos[k][1])){
    q('.atlas').dataset.gesto='pensar'
    q('output').textContent='Prueba otra vez. Revisa el enunciado con calma.';q('input').select();return
   }
   q('.atlas').dataset.gesto='bien'
   q('form').replaceWith(Object.assign(document.createElement('p'),{textContent:actual().pasos[k][0]}))
   q('output').innerHTML='¡Correcto! '+actual().pasos[k][3]+'<br><button type="button" data-seguir>'+(k===3?'Completar misión':'Continuar')+'</button>'
   q('[data-seguir]').focus()
  }
  root.onclick=e=>{
   const target=e.target
   if(target.hasAttribute('data-pista')){
    const paso=actual().pasos[k]
    q('.atlas').dataset.gesto='pista'
    q('output').textContent=pistaPaso++?paso[3]:paso[2]
    if(!ayuda){ayuda=true;alCambiarEstado({v,a:true})}
   }else if(target.hasAttribute('data-seguir')){
    k++
    if(k===4){
     const sinAyuda=!ayuda
     ultimoSinAyuda=sinAyuda
     pintar()
     const siguiente=(v+1)%lista.length
     v=siguiente;ayuda=false
     alCambiarEstado({v,a:false})
     alCompletar(id,sinAyuda)
    }else{
     pintar();q('input,h3').focus()
    }
   }else if(target.hasAttribute('data-repetir')){
    k=(k+1)%5;pintar();q('input,h3').focus()
   }
  }
  pintar();return ()=>root.remove()
 }
 globalThis.Mat5Misiones={misiones,variantes,montar}
})()
