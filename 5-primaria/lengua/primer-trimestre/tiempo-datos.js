const Len5Semillas=[
 ['flor','sustantivo','','flor','ecer','Dar flores.','Los almendros empiezan a ___ en invierno.'],
 ['martillo','sustantivo','','martill','ar','Golpear con un martillo.','La artesana va a ___ el metal.'],
 ['moderno','adjetivo','','modern','izar','Hacer más moderno algo.','Van a ___ la vieja estación.'],
 ['claro','adjetivo','a','clar','ar','Hacer más comprensible algo.','Tilo quiere ___ una duda.'],
 ['triste','adjetivo','en','trist','ecer','Causar tristeza.','La despedida puede ___ a Vera.'],
 ['rojo','adjetivo','en','roj','ecer','Ponerse rojo.','Al oír los aplausos, Leo empezó a ___.'],
 ['dulce','adjetivo','en','dulz','ar','Dar sabor dulce.','Una pera madura puede ___ el batido.'],
 ['grande','adjetivo','a','grand','ar','Hacer más grande algo.','Vamos a ___ la imagen del mapa.'],
 ['papel','sustantivo','em','papel','ar','Cubrir con papel.','Quieren ___ la pared del desván.'],
 ['color','sustantivo','','color','ear','Dar color.','Voy a ___ las hojas del dibujo.'],
 ['suave','adjetivo','','suav','izar','Hacer más suave.','Un poco de blanco puede ___ el tono del cielo.'],
 ['botella','sustantivo','em','botell','ar','Meter en botellas.','En el pueblo van a ___ el zumo.']
]
const Len5Viajes=[
 ['La canción del río','viajar',' hasta el río','subir',' a una roca','cantar',' para los peces'],
 ['El mensaje secreto','subir',' al desván','aprender',' la clave','escribir',' un mensaje secreto'],
 ['Fiesta en la plaza','viajar',' al pueblo','comer',' en la plaza','bailar',' junto a la fuente']
]
Len5Bosque.push({
 id:'formas-verbales',titulo:'El árbol del tiempo',fondo:'tiempo',destino:'El claro del bosque',experimento:Len5Tiempo,
 teoria:'Una forma personal indica persona y número. El infinitivo (cantar), el gerundio (cantando) y el participio (cantado) son formas no personales. Una forma personal simple tiene una sola palabra. En los tiempos compuestos, el verbo haber se conjuga y el participio permanece igual.',
 ejemplo:'Vera abrió una puerta ayer. Hoy ha abierto otra. «Abrió» es simple. «Ha abierto» es compuesta. Si se une Leo, decimos «han abierto». Cambia el auxiliar, pero el participio sigue siendo abierto.',
 mision:'Cuenta tres acciones del viaje en pasado. Después, imagina que el viaje será mañana y vuelve a contarlas en futuro. Puedes añadir una propuesta del simulador.',
 revision:['¿He cambiado las pistas de tiempo?','¿Concuerdan los verbos con el protagonista o los protagonistas?','¿Se mantiene el orden de las tres acciones?'],
 modelo:'Ayer Vera viajó al río, subió a una roca y cantó. Mañana Vera viajará al río, subirá a una roca y cantará.',
 retos:[
 ['Persona','¿Qué forma indica por sí misma primera persona del plural?',['cantando','cantamos','cantar'],1,'Prueba a colocar «nosotros» delante.','Cantamos expresa primera persona del plural tanto en presente como en pasado.'],
 ['Infinitivo','¿Qué forma usarías para buscar «subieron» en el diccionario?',['subir','subido','subiendo'],0,'Busca el nombre del verbo.','Subir es el infinitivo de la tercera conjugación.'],
 ['Gerundio','Completa «Leo está ___ una carta».',['escribir','escrito','escribiendo'],2,'Se presenta la acción mientras se realiza.','Escribiendo es el gerundio de escribir.'],
 ['Participio','Completa «Ya hemos ___ el mensaje».',['escribido','escrito','escribiendo'],1,'Escribir tiene un participio irregular.','El participio es escrito. No sigue el modelo de vivido.'],
 ['Forma simple','¿Cuál es un tiempo simple?',['viajaron','han viajado','habían viajado'],0,'Busca una sola palabra conjugada.','Viajaron es pretérito perfecto simple. Las otras formas llevan haber.'],
 ['Auxiliar','¿Qué parte cambia al pasar de «he comido» a «hemos comido»?',['El participio','El infinitivo','El auxiliar haber'],2,'Compara las dos primeras palabras.','He y hemos señalan la persona y el número. Comido no cambia.'],
 ['Concordancia','Elige la forma correcta para «Ellas ___ al refugio».',['han subidas','han subido','ha subido'],1,'Conjuga haber en plural y mantén el participio.','Han concuerda con ellas. Después de haber, subido no cambia.'],
 ['Orden temporal','Cuando llegó Tilo, la puerta ya se ___. ¿Qué forma sitúa el cierre antes de la llegada?',['había cerrado','cerrará','cierra'],0,'Las dos acciones ocurrieron en el pasado. Una fue anterior a la otra.','El pluscuamperfecto había cerrado sitúa el cierre antes de la llegada.'],
 ['Reto final','Traslada «Hoy Vera viaja y canta» al futuro.',['Mañana Vera viajó y cantó.','Ayer Vera viajará y cantará.','Mañana Vera viajará y cantará.'],2,'Cambia el marcador temporal y los dos verbos.','Mañana, viajará y cantará sitúan las dos acciones en el futuro.']]
},{
 id:'formacion-verbos',titulo:'El vivero de los verbos',fondo:'vivero',destino:'El claro del bosque',experimento:Len5Vivero,
 teoria:'Podemos formar verbos a partir de sustantivos y adjetivos. A veces añadimos una terminación. Otras veces añadimos también un prefijo. La base puede perder una vocal o cambiar alguna letra. Usa la frase para comprobar el significado.',
 ejemplo:'Perfume da perfumar, que significa dar perfume. Duro da endurecer, ponerse duro. En el primero solo cambia la terminación. En el segundo aparecen en- delante y -ecer detrás, y desaparece la o final de duro.',
 mision:'Elige dos semillas, una de sustantivo y otra de adjetivo. Escribe una escena con sus dos verbos y explica qué transformación expresa cada uno.',
 revision:['¿He identificado las dos palabras de partida?','¿Encaja cada verbo en su frase?','¿He revisado las letras que cambian?'],
 modelo:'Vera coloreó el mapa y agrandó la torre. Colorear viene de color y significa dar color. Agrandar viene de grande y significa aumentar el tamaño.',
 retos:[
 ['La semilla','¿Qué sustantivo sirve de base a florecer?',['flor','bosque','primavera'],0,'Busca la raíz compartida.','Flor se mantiene completa en florecer.'],
 ['De objeto a acción','¿Qué verbo significa golpear con un martillo?',['martillazo','martillar','martillo'],1,'Busca un infinitivo.','Martillar nombra la acción. Martillazo nombra el golpe.'],
 ['De cualidad a acción','¿Qué adjetivo hay detrás de modernizar?',['moda','modernidad','moderno'],2,'Busca una palabra que pueda describir un edificio.','Moderno pierde la o y se añade -izar.'],
 ['Dos piezas','Completa «___ + roj + ___» para expresar ponerse rojo.',['en y ecer','a y ar','em y izar'],0,'Piensa en el verbo enrojecer.','En- y -ecer rodean la parte roj-.'],
 ['Cambio de letra','¿Qué verbo procede de dulce?',['endulcar','endulzar','endulcir'],1,'Busca la grafía con z ante a.','Dulce cambia c por z en endulzar.'],
 ['El contexto','«No entiendo la pista. ¿Puedes ___ mi duda?».',['agrandar','martillar','aclarar'],2,'La pista debe resultar más clara.','Aclarar significa aquí hacer comprensible algo.'],
 ['Significado','¿Qué significa entristecer a alguien?',['Causarle tristeza.','Hacerlo más alto.','Alegrarlo.'],0,'Recupera el adjetivo de partida.','Entristecer se forma a partir de triste.'],
 ['Familias','¿Qué pareja contiene un adjetivo y un verbo formado a partir de él?',['color y colorear','suave y suavizar','papel y empapelar'],1,'Busca una cualidad y la acción de hacer algo más parecido a ella.','Suave es un adjetivo. Color y papel son sustantivos en estas parejas.'],
 ['Reto final','¿Qué verbo usarías para meter el zumo en botellas?',['destapar','beber','embotellar'],2,'Busca la base botell-.','Embotellar se forma sobre botella. Se escribe m antes de b.']]
})
