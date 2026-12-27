// Apuntes de los siete viajes y del desafío final. Los datos van al componente común Apuntes.
const ApuntesSociales5 = {
  toledo:{
    id:'toledo',
    titulo:'¿Qué pasó después de Roma?',
    idea:'El Imperio romano de Occidente se fue debilitando y varios pueblos germanos se asentaron en sus tierras. Uno de ellos, los visigodos, formó un reino en Hispania con capital en Toledo. Mucho de lo romano siguió vivo, como el latín, las calzadas y las ciudades.',
    dibujo:'<table class="apuntes-tabla"><caption>Qué cambió y qué continuó en Hispania</caption>'+
      '<thead><tr><th scope="col">Tema</th><th scope="col">Con Roma</th><th scope="col">Con los visigodos</th></tr></thead>'+
      '<tbody><tr><th scope="row">Quién gobierna</th><td>Un emperador</td><td>Un rey</td></tr>'+
      '<tr><th scope="row">Dónde se decide</th><td>En la capital del Imperio</td><td>En Toledo</td></tr>'+
      '<tr><th scope="row">Lengua</th><td>Latín</td><td>Latín</td></tr></tbody></table>',
    regla:'Para ordenar hechos, el año menor va primero.',
    ejemplo:'¿En qué siglo está el año 654?',
    pasos:[
      'Separa las dos últimas cifras. En 654 queda delante un 6.',
      'Como el año no termina en 00, suma 1. Obtienes 6 + 1 = 7.',
      'El año 654 está en el siglo VII. En ese año el rey Recesvinto promulgó un código de leyes.'
    ],
    ojo:'En 476 no desapareció todo el Imperio romano. El Imperio de Oriente continuó durante casi mil años más.',
    ahora:'Coloca cada hecho junto a su año en Fechas. En Orfebrería, busca de dónde colgaría cada pieza.',
    nota:'Votiva quiere decir ofrecida. Una corona votiva era un regalo para una iglesia.'
  },
  fronteras:{
    id:'fronteras',
    titulo:'¿Quién mandaba en al-Ándalus?',
    idea:'Al-Ándalus es el nombre de los territorios de la Península gobernados por musulmanes en la Edad Media. Duró casi ocho siglos y tuvo gobiernos muy distintos. El título de quien manda es una buena pista para saber en qué etapa estás.',
    dibujo:'<table class="apuntes-tabla"><caption>Tres títulos de gobierno</caption>'+
      '<thead><tr><th scope="col">Título</th><th scope="col">Qué significa</th></tr></thead>'+
      '<tbody><tr><th scope="row">Emir</th><td>Dirige el gobierno de un territorio</td></tr>'+
      '<tr><th scope="row">Califa</th><td>Reclama también la máxima autoridad religiosa</td></tr>'+
      '<tr><th scope="row">Rey de taifa</th><td>Gobierna uno de los reinos en que se dividió al-Ándalus</td></tr></tbody></table>',
    regla:'Mismo lugar, distinto título: puede haber empezado otra etapa.',
    ejemplo:'¿A qué etapa pertenece un documento de Córdoba del año 780?',
    pasos:[
      'Busca dos fechas que rodeen a 780. El emirato independiente empezó en 756 y el califato, en 929.',
      'Comprueba que 780 está entre las dos. Es mayor que 756 y menor que 929.',
      'El documento es del emirato independiente. Quien gobernaba en Córdoba era un emir.'
    ],
    ojo:'El islam es una religión y al-Ándalus fue un territorio. Allí vivían también personas cristianas y judías.',
    ahora:'En la Mesa, ordena las etapas fijándote en cuándo empieza cada una. En la Ceca, gira la moneda y lee las dos caras.',
    nota:'Una ceca es el taller donde se fabrican monedas. El dírham era de plata y el dinar, de oro.'
  },
  cordoba:{
    id:'cordoba',
    titulo:'¿Cómo funcionaba una ciudad andalusí?',
    idea:'Las ciudades andalusíes tenían un centro amurallado, la medina, con calles estrechas y edificios para rezar, comerciar, lavarse y aprender. Alrededor había huertas que se regaban con canales. Córdoba fue una de las ciudades más grandes de Europa en el siglo X.',
    dibujo:'<div class="apuntes-diagrama" role="img" aria-label="Recorrido del agua: del río sube con la noria, viaja por la acequia, pasa por la compuerta y llega a la huerta.">'+
      '<p class="apuntes-fila"><span class="apuntes-caja">Río</span><span class="apuntes-flecha" aria-hidden="true">→</span><span class="apuntes-caja">Noria</span> sube el agua</p>'+
      '<p class="apuntes-fila"><span class="apuntes-caja">Acequia</span><span class="apuntes-flecha" aria-hidden="true">→</span> la lleva por un canal</p>'+
      '<p class="apuntes-fila"><span class="apuntes-caja">Compuerta</span><span class="apuntes-flecha" aria-hidden="true">→</span> la deja pasar o la detiene</p>'+
      '</div>',
    regla:'Para reconocer un edificio, pregúntate qué hacía allí la gente.',
    ejemplo:'¿Qué edificio tiene un alminar y una sala con muchas columnas para rezar?',
    pasos:[
      'Subraya la actividad. La gente va allí a rezar.',
      'Busca una pista más. El alminar es la torre desde la que se llama a la oración.',
      'Las dos pistas coinciden. El edificio es una mezquita.'
    ],
    ojo:'Una noria sube el agua, pero no la reparte. Si un canal no tiene salida hacia la huerta, la tierra seguirá seca.',
    ahora:'En Ingeniería, sigue con el dedo el camino del agua hasta cada parcela. En Tres encargos, fíjate en lo que necesita cada persona.',
    nota:'La medina era el centro amurallado de la ciudad. Muchas palabras que usamos hoy vienen del árabe, como «azulejo».'
  },
  reinos:{
    id:'reinos',
    titulo:'¿Por qué se movían las fronteras?',
    idea:'En las montañas del norte se formaron varios núcleos cristianos que con el tiempo crecieron y se convirtieron en reinos. Durante siglos hubo guerras, pero también pactos, matrimonios entre familias reales y pagos de tributos. Por eso cada mapa solo vale para su fecha.',
    dibujo:'<table class="apuntes-tabla"><caption>Tres formas de cambiar un mapa</caption>'+
      '<thead><tr><th scope="col">Qué ocurre</th><th scope="col">Qué cambia</th></tr></thead>'+
      '<tbody><tr><th scope="row">Conquista</th><td>Un territorio pasa a otro gobierno por la guerra</td></tr>'+
      '<tr><th scope="row">Pacto</th><td>Dos gobiernos acuerdan condiciones</td></tr>'+
      '<tr><th scope="row">Unión de coronas</th><td>Una misma persona o un matrimonio gobierna varios reinos</td></tr></tbody></table>',
    regla:'Antes de leer un mapa histórico, mira su fecha.',
    ejemplo:'¿Qué reinos había en la Península en 1350?',
    pasos:[
      'Busca un mapa de esa fecha. Uno de 950 o de 1492 no sirve.',
      'Lee todos los nombres. Aparecen Castilla, Aragón, Navarra, Portugal y el reino nazarí de Granada.',
      'Había cinco reinos a la vez. Cuatro eran cristianos y uno, musulmán.'
    ],
    ojo:'Los reinos cristianos no formaban un solo bando. A veces luchaban entre ellos o se aliaban con gobernantes andalusíes.',
    ahora:'En Mapas, comprueba qué poderes existían en el mismo año. En Granada, distingue lo que se acordó antes de lo que ocurrió después.',
    nota:'Capitulaciones son las condiciones escritas que se acuerdan para entregar una ciudad.'
  },
  villa:{
    id:'villa',
    titulo:'¿Qué era un estamento?',
    idea:'La sociedad cristiana medieval se dividía en grupos llamados estamentos. Cada uno tenía derechos y obligaciones diferentes. La nobleza y el clero tenían privilegios, que son ventajas que el resto no tenía, como no pagar algunos impuestos.',
    dibujo:'<table class="apuntes-tabla"><caption>Los tres estamentos</caption>'+
      '<thead><tr><th scope="col">Estamento</th><th scope="col">Quiénes eran</th><th scope="col">Privilegios</th></tr></thead>'+
      '<tbody><tr><th scope="row">Nobleza</th><td>Familias con títulos y tierras</td><td>Sí</td></tr>'+
      '<tr><th scope="row">Clero</th><td>Personas dedicadas a la Iglesia</td><td>Sí</td></tr>'+
      '<tr><th scope="row">Tercer estado</th><td>Todas las demás, la mayoría</td><td>No</td></tr></tbody></table>',
    regla:'El estamento depende de los privilegios, no del dinero.',
    ejemplo:'Rodrigo es carpintero, tiene taller propio y da trabajo a dos personas. ¿A qué estamento pertenece?',
    pasos:[
      '¿Nació en una familia noble? No, así que no es de la nobleza.',
      '¿Pertenece a la Iglesia? Tampoco, así que no es del clero.',
      'Pertenece al tercer estado. Dirigir un taller le da responsabilidad, pero no privilegios.'
    ],
    ojo:'Dentro de cada grupo había mucha diferencia. En el tercer estado convivían mercaderes ricos y campesinos muy pobres.',
    ahora:'Escucha a cada habitante antes de colocarlo en la pirámide. En el consejo, compara a dos personas de estamentos distintos.',
    nota:'Una renta es lo que se paga por usar la tierra de otra persona. Se pagaba con dinero, cosecha o trabajo.'
  },
  camino:{
    id:'camino',
    titulo:'¿Cómo se lee un edificio?',
    idea:'El románico y el gótico son dos estilos de la Edad Media. El románico se extendió sobre todo en los siglos XI y XII, y el gótico, desde el siglo XII. Para distinguirlos, observa la forma de los arcos, el grosor de los muros y la cantidad de luz.',
    dibujo:'<svg viewBox="0 0 320 170" role="img" aria-label="Dos arcos. El de medio punto es redondo. El apuntado termina en punta." style="width:100%;max-width:320px;height:auto">'+
      '<g fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round">'+
      '<path d="M35 135V80A45 45 0 0 1 125 80V135"/>'+
      '<path d="M195 135V80Q198 38 240 18Q282 38 285 80V135"/>'+
      '<path d="M15 135H145M175 135H305" stroke-width="3"/></g>'+
      '<g fill="currentColor" font-size="16" text-anchor="middle"><text x="80" y="160">Medio punto</text><text x="240" y="160">Apuntado</text></g></svg>',
    regla:'Una sola pista no basta: busca varias que coincidan.',
    ejemplo:'La torre de una iglesia tiene arcos redondos y muros gruesos. La nave es alta y tiene nervios cruzados en el techo. ¿De qué estilo es?',
    pasos:[
      'Mira la torre. Los arcos redondos y los muros gruesos apuntan al románico.',
      'Mira la nave. La altura y los nervios cruzados apuntan al gótico.',
      'Las pistas no coinciden. Es probable que cada parte se construyera en una época distinta.'
    ],
    ojo:'Gótico no quiere decir oscuro. Sus muros podían abrirse en grandes ventanas porque el peso se llevaba a otros apoyos.',
    ahora:'En Cantería, lee la descripción de cada pieza antes de elegirla. En la ruta, piensa qué necesitaba quien viajaba a pie.',
    nota:'La nave es el espacio alargado donde se reúne la gente. La bóveda es su techo curvo de piedra.'
  },
  mayrit:{
    id:'mayrit',
    titulo:'¿Cómo sabemos lo que había en Mayrit?',
    idea:'Madrid empezó como una fortaleza andalusí llamada Mayrit, fundada en el siglo IX para vigilar el territorio. Lo sabemos por las fuentes históricas, que son los restos y documentos que nos dan información sobre el pasado. Los dibujos de hoy ayudan a imaginarlo, pero no son una prueba.',
    dibujo:'<table class="apuntes-tabla"><caption>¿Prueba del pasado o ayuda para imaginar?</caption>'+
      '<thead><tr><th scope="col">Tipo</th><th scope="col">Ejemplo</th><th scope="col">Para qué sirve</th></tr></thead>'+
      '<tbody><tr><th scope="row">Resto material</th><td>Un trozo de vasija</td><td>Estudiar algo hecho entonces</td></tr>'+
      '<tr><th scope="row">Documento</th><td>Una carta antigua</td><td>Leer lo que se escribió entonces</td></tr>'+
      '<tr><th scope="row">Recreación</th><td>Un dibujo actual</td><td>Imaginar lo que falta</td></tr></tbody></table>',
    regla:'En una excavación sin remover, lo más profundo suele ser lo más antiguo.',
    ejemplo:'En la primera capa sale un azulejo y en la tercera, una tinaja. ¿Qué es más antiguo?',
    pasos:[
      'Ordena las capas. La primera está arriba y la tercera, más abajo.',
      'Comprueba que nadie ha removido la tierra. Si hay un hoyo moderno, la regla no sirve.',
      'La tinaja está más abajo, así que probablemente es más antigua que el azulejo.'
    ],
    ojo:'Encontrar un objeto no nos dice quién fue su dueño. Separa lo que ves de lo que supones.',
    ahora:'Excava por capas y anota solo lo que el objeto demuestra. En el mapa regional, piensa para qué servía cada edificio.',
    nota:'Un fuero era el conjunto de normas de una villa. Una atalaya es una torre para vigilar.'
  },
  paradoja:{
    id:'paradoja',
    titulo:'¿Pueden pasar dos historias a la vez?',
    idea:'La historia no es una sola fila de hechos. En una misma fecha ocurren cosas distintas en lugares distintos. Para saber si una noticia es posible, comprueba siempre cuándo y dónde sucede.',
    dibujo:'<div class="apuntes-diagrama" role="img" aria-label="Tres preguntas para comprobar una noticia: cuándo ocurre, dónde ocurre y si todo lo que aparece existía ya.">'+
      '<p class="apuntes-fila"><span class="apuntes-caja">¿Cuándo?</span><span class="apuntes-flecha" aria-hidden="true">→</span> busca el año o el siglo</p>'+
      '<p class="apuntes-fila"><span class="apuntes-caja">¿Dónde?</span><span class="apuntes-flecha" aria-hidden="true">→</span> busca el territorio</p>'+
      '<p class="apuntes-fila"><span class="apuntes-caja">¿Existía ya?</span><span class="apuntes-flecha" aria-hidden="true">→</span> revisa objetos y títulos</p>'+
      '</div>',
    regla:'Misma fecha y distinto lugar: las dos noticias pueden ser ciertas.',
    ejemplo:'Un cuento dice que en 1300 un califa de Córdoba firmó un pacto. ¿Es posible?',
    pasos:[
      '¿Cuándo? En el año 1300, dentro de la Edad Media.',
      '¿Seguía habiendo califas en Córdoba? No, el califato terminó en 1031.',
      'No es posible. Entre 1031 y 1300 hay 269 años de diferencia.'
    ],
    ojo:'Un anacronismo es algo colocado en una época que no le corresponde, como un reloj de pulsera en un castillo medieval.',
    ahora:'Resuelve las tres anomalías con calma. Después responde a las 14 preguntas. Si fallas alguna, podrás repasarla.',
    nota:'Antes de responder, busca la fecha y el lugar en la pregunta. Fallar no te cierra el final.'
  }
}
