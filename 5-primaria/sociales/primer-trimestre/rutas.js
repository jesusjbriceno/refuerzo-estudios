;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
const RutasCordoba=[
['puerta','Puerta de la ciudad','Córdoba, hacia 975. El califa al-Hakam II gobierna desde esta capital. ¿Cómo llegan hasta aquí los alimentos, el agua y los libros?',[1,7],[
[31,68,'La guardia','Las puertas permitían vigilar el paso de personas, animales y mercancías. La muralla protegía la medina, pero también había gente que vivía en barrios fuera de ella.'],
[88,75,'Las alforjas','Las bestias de carga transportaban productos del campo. Los higos podían secarse para conservarlos y venderlos en otra estación. Busca la fruta en el zoco.'],
[54,49,'El alminar','Es una torre de la mezquita desde la que se llamaba a la oración. Su altura también podía servir de referencia para orientarse. ¿Ves la torre desde el mercado?']]],
['medina','Calles de la medina','La medina es el núcleo urbano. Por estas calles se llega a las casas, a los lugares de oración y a los puestos del mercado.',[0,2,3,4,6],[
[16,57,'El callejón','Los pasos estrechos reciben sombra de los edificios. Algunas calles terminaban en un pequeño espacio compartido por varias casas.'],
[65,74,'El cántaro','Antes de que hubiera agua corriente en cada casa, había que llevarla desde pozos o fuentes y guardarla en recipientes. ¿Dónde la almacenarías en la vivienda?'],
[50,19,'La celosía','Las piezas de madera dejan huecos por los que entran aire y luz. Permiten mirar hacia fuera y protegen la intimidad de la casa.']]],
['zoco','El zoco','El zoco es el mercado. Se cruzan quienes producen, transportan, venden y compran. ¿Cuántas manos han intervenido antes de que llegue la fruta?',[1,3,7],[
[33,51,'La balanza','El comerciante compara el peso de un producto con pesas conocidas. Si el precio depende del peso, una balanza mal ajustada perjudica a una de las partes.'],
[13,80,'Los higos','La fruta llega desde las huertas próximas. Transportarla pronto evita que se estropee. Una parte se seca para que dure más tiempo.'],
[88,62,'La cerámica','Dar forma al barro, secarlo, decorarlo y cocerlo son tareas artesanales. Algunas vasijas se recubrían con una capa vidriada que ayudaba a impermeabilizarlas.']]],
['mezquita','La mezquita aljama','Esta es la gran mezquita de la ciudad. Los musulmanes se reúnen aquí para la oración del viernes. En el siglo X, al-Hakam II amplió el edificio.',[1,2,5],[
[47,23,'Los arcos superpuestos','Sobre las columnas se alzan dos niveles de arcos. Así se gana altura. Observa cómo alternan las piezas claras y rojizas, llamadas dovelas.'],
[49,66,'El mihrab','Es el espacio destacado en el muro de la alquibla. Señala la dirección de la oración dentro de la mezquita. En Córdoba destaca por sus mosaicos.'],
[21,79,'El círculo de lectura','En las mezquitas también se enseñaba. Los estudiantes podían escuchar, comentar y copiar textos. ¿Qué trabajo permitía disponer de varios ejemplares de un libro?']]],
['banos','Los baños','El hammam era un espacio de higiene y encuentro. En muchos baños había salas fría, templada y caliente. Esta recreación reúne elementos para observarlos.',[1,6],[
[51,15,'Los lucernarios','Estas pequeñas aberturas en la bóveda dejan pasar la luz. Las manchas luminosas del suelo ayudan a localizar de dónde procede.'],
[84,67,'Las pilas','El agua se recogía y se mezclaba para lavarse. En los baños calientes, un horno podía calentar el agua y el aire que circulaba bajo el suelo.'],
[15,76,'La jarra y el paño','Los recipientes permitían verter agua poco a poco. El baño también era ocasión para conversar. Las normas y los turnos de uso variaban.']]],
['biblioteca','La biblioteca','En la Córdoba de al-Hakam II se reunieron libros de muchos lugares. Esta sala imaginada muestra el trabajo necesario para conservarlos y compartirlos.',[3,6],[
[19,45,'Los manuscritos','Cada ejemplar se escribía a mano. Comparar dos copias podía revelar un error o una palabra que faltaba. La encuadernación protegía las hojas.'],
[72,73,'El cálamo','El copista moja en tinta una caña cortada en punta. Lubna, secretaria y copista vinculada a al-Hakam II, es una de las mujeres conocidas por su labor en la corte.'],
[42,51,'La esfera armilar','Los aros sirven para representar círculos del cielo. Es distinta del astrolabio plano que investigaremos en los talleres. Ambos ayudan a pensar en la posición de los astros.']]],
['casa','La casa del patio','En muchas viviendas las habitaciones se abrían a un patio. El tamaño y la decoración dependían de los recursos de la familia.',[1,4,5],[
[25,81,'El agua del patio','Una pequeña alberca puede almacenar agua. La sombra de las plantas y la evaporación contribuyen a refrescar el ambiente. Muchas casas eran más sencillas.'],
[40,60,'Las tinajas','Los recipientes grandes de barro servían para guardar agua o alimentos. En el zoco puedes descubrir cómo se fabricaban y vendían.'],
[88,50,'El telar','Tejer consiste en cruzar hilos. Muchas mujeres participaron en la producción textil, dentro y fuera del hogar. Su trabajo podía abastecer a la familia o destinarse al mercado.']]],
['huerta','La huerta del río','En las afueras, una rueda y una red de canales ayudan a regar. Sigue el recorrido del agua desde el río hasta los cultivos.',[0,2],[
[89,32,'La noria','La corriente hace girar la rueda. Sus recipientes suben agua hasta un canal situado por encima del río. Una vez arriba, el agua puede bajar por gravedad.'],
[64,76,'La compuerta','En la acequia, una barrera permite abrir o cerrar el paso del agua y repartirla entre parcelas. ¿Qué ocurriría si solo se regara la primera?'],
[21,72,'Los cultivos','Una huerta necesita agua y trabajo. Parte de la cosecha se consume en casa y parte se vende. Busca en el zoco una herramienta para pesar los productos.']]]
]
const CasosCordoba=[
['Agua para la huerta','¿Qué eleva el agua y qué permite repartirla?',['7-0','7-1'],['La compuerta eleva el agua y la noria cierra el canal.','La noria eleva el agua y la compuerta regula su paso.'],1,'La rueda tiene recipientes que suben. La barrera de madera se abre y se cierra.'],
['Del campo al mercado','¿Cómo se conserva y se pesa la fruta?',['0-1','2-1','2-0'],['Secamos parte de los higos y usamos una balanza para pesarlos.','Guardamos los higos frescos todo el año y la balanza nos dice su edad.'],0,'El secado ayuda a conservar la fruta. La balanza compara pesos.'],
['Una lectura para dos grupos','¿Cómo se conseguía otro ejemplar?',['3-2','5-0','5-1'],['El alminar duplicaba las páginas.','Un copista escribía otro ejemplar y lo cotejaba con el original.'],1,'La copia manual podía introducir errores. Comparar las versiones ayudaba a detectarlos.'],
['Una casa en verano','¿Cómo entran la luz y el aire en una vivienda?',['1-2','6-0','4-0'],['Las celosías dejan pasar aire y luz. El patio aporta sombra y los lucernarios iluminan los baños.','Las tinajas iluminan los baños y los lucernarios almacenan agua.'],0,'Fíjate en los huecos de la madera y en las aberturas de la bóveda.']
]
S.RutasCordoba=RutasCordoba;S.CasosCordoba=CasosCordoba;
})(typeof globalThis!=='undefined'?globalThis:this)
