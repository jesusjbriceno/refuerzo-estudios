// Cada reto incluye una explicación que se muestra tras elegir.
const paradas = [
  {
    inicio:'mileto', fecha:'Siglo VI a. C.', titulo:'El puerto de Mileto', imagen:0,
    nota:'Del mito al logos · Un mito da sentido al mundo mediante un relato tradicional. El logos propone razones que otros pueden discutir y corregir. Ambos convivieron. El arjé es el principio de lo real. Para Tales era el agua, para Anaximandro el ápeiron (lo indefinido) y para Anaxímenes el aire.',
    retos:[
      ['Deméter está triste cuando Perséfone se marcha al inframundo. Así explica el mito el invierno. ¿Qué pregunta cambia la forma de investigar?', ['¿Qué ofrenda alegrará a Deméter?', '¿Cómo cambia la luz solar a lo largo del año?'],1,'Medir la luz permite contrastar una explicación. El mito conserva su valor cultural aunque no lo utilicemos para predecir las estaciones.'],
      ['Tales observa que una semilla seca germina al humedecerla. ¿Qué principio propondría para todas las cosas?', ['El agua','El aire','Lo indefinido'],0,'El agua es su arjé. Que una semilla necesite agua inspira la hipótesis, pero no demuestra que todo proceda de ella.'],
      ['Anaximandro objeta que ningún elemento concreto explica bien el origen de los contrarios. ¿Qué propone?', ['Un océano sin orillas','El fuego','El ápeiron'],2,'Ápeiron significa aquí lo indefinido o ilimitado. Incluso un océano infinito seguiría siendo un elemento concreto.'],
      ['Anaxímenes propone el aire. Si hoy descartamos su respuesta, ¿sigue siendo un ejemplo de logos?', ['Sí, ofrece una causa natural discutible','No, el logos siempre acierta'],0,'La clave está en la justificación. Una explicación racional puede resultar falsa.']
    ]
  },
  {
    inicio:'comte', fecha:'Siglo XIX', titulo:'La tormenta de Comte', imagen:1,
    nota:'Los tres estadios · Según Auguste Comte, pasamos de recurrir a seres sobrenaturales a invocar fuerzas abstractas y finalmente a buscar leyes observables. Es su modelo histórico. El progreso técnico no garantiza justicia. Organizar con normas, cálculo y eficacia tampoco garantiza fines razonables.',
    retos:[
      ['Cae un rayo. Comte escucha «Un dios ha querido castigarnos». ¿En qué estadio sitúa esta explicación?', ['Positivo','Teológico','Metafísico'],1,'Se atribuye el fenómeno a la voluntad de un ser sobrenatural.'],
      ['Otra voz afirma que «la esencia tormentosa del cielo exige descargarse». ¿Qué ha cambiado?', ['Ya conocemos una ley comprobable','Se invoca una fuerza abstracta'],1,'Es el estadio metafísico. La esencia sustituye al dios, pero la frase no permite anticipar cuándo caerá un rayo.'],
      ['¿Qué investigación representa el estadio positivo o científico?', ['Comparar mediciones del campo eléctrico antes de muchas descargas','Preguntar qué propósito último persigue el cielo'],0,'El estadio positivo busca regularidades mediante la observación. Las conclusiones pueden revisarse.'],
      ['Una ciudad instala excelentes pararrayos solo en los barrios ricos. ¿Qué demuestra el caso?', ['La innovación garantiza igualdad','Una mejora técnica puede mantener desigualdades'],1,'Medir la eficacia de los pararrayos no resuelve cómo repartir la protección. Esa decisión exige valorar la justicia.']
    ]
  },
  {inicio:'cafe',fecha:'Siglos XIX y XX',titulo:'El café de la sospecha'},
  {
    inicio:'redes',fecha:'Hoy · Redes',titulo:'Detective de bulos',imagen:2,
    nota:'Ciencia y pensamiento crítico · Una hipótesis se contrasta con pruebas públicas y repetibles. La ciencia revisa sus conclusiones. La pseudociencia aparenta rigor mientras evita pruebas que podrían refutarla. Verdad es la correspondencia entre una afirmación y la realidad. Distingue la tesis, sus razones, las pruebas y las objeciones.',
    retos:[
      ['Una pulsera promete mejorar tus notas. «Si falla, es que no creías lo suficiente». ¿Qué señal detectas?', ['Se protege la promesa frente a cualquier resultado','Es falsa porque la anuncia una tienda'],0,'La excusa impide refutar la promesa. Compara dos grupos similares con pulseras indistinguibles y publica los resultados para que otros repitan la prueba.'],
      ['«Dos millones de personas han compartido la noticia. Tiene que ser verdad».', ['Ad hominem','Ad populum','Falso dilema'],1,'La popularidad no comprueba el contenido. Busca la fuente original y contrasta sus datos.'],
      ['«Tu argumento sobre el uso de móviles no vale porque suspendiste mates».', ['Ad hominem','Generalización apresurada'],0,'Se ataca a la persona sin responder a sus razones. Pide que señale el error del argumento.'],
      ['«O prohibimos todos los móviles o nadie estudiará».', ['Apelación a la autoridad','Falso dilema'],1,'Se excluyen alternativas como permitirlos solo para determinadas actividades.'],
      ['«Dos alumnos copiaron con el móvil. Todo el curso hace trampas».', ['Generalización apresurada','Ad populum'],0,'Dos ejemplos no representan a todo el curso. Harían falta datos suficientes y representativos.'],
      ['«Mi cantante favorito asegura que esta pulsera funciona. Con eso me basta».', ['Falso dilema','Apelación indebida a la autoridad'],1,'La fama musical no acredita conocimientos sobre el aprendizaje. Incluso un experto debe poder mostrar evidencias.'],
      ['Tras darle “me gusta” a diez vídeos contra los deberes, tu muro solo muestra esa opinión. ¿Cómo averiguarías qué piensa la clase?', ['Contaría los vídeos que me recomienda la aplicación','Haría una encuesta anónima con preguntas neutrales a toda la clase'],1,'La cámara de eco reduce las opiniones distintas que recibes. El sesgo de confirmación te lleva a dar más crédito a lo que encaja con tus ideas.']
    ]
  },
  {
    inicio:'consejo',fecha:'Hoy · Instituto',titulo:'El consejo escolar',imagen:3,
    nota:'Razón teórica y práctica · La primera pregunta qué es cierto y cómo lo sabemos. La segunda orienta nuestras decisiones. La moral reúne normas y valores vividos. La ética examina su justificación. La filosofía política estudia el poder, las leyes, los derechos y la organización social.',
    retos:[
      ['Una empresa promete que sus cámaras con IA reducirán las peleas. ¿Qué dos preguntas de razón teórica le harías?', ['¿Cuántas falsas alarmas hay? ¿Qué datos muestran una reducción de peleas?', '¿Debemos aceptar la vigilancia? ¿Es justo grabar a todos?'],0,'Las primeras piden hechos comprobables. Las otras son preguntas prácticas igualmente necesarias para decidir.'],
      ['El sistema confunde un abrazo con una agresión. ¿Qué intervención explica dos valores en tensión?', ['«Seguridad e intimidad».','«Detectar peleas ayuda a protegernos, pero grabar a todos registra también momentos privados».'],1,'Explicar cómo afecta la medida a cada valor permite evaluar el coste de proteger uno a expensas del otro.'],
      ['El reglamento permite grabar. ¿Qué pregunta pertenece a la ética?', ['¿Qué artículo lo permite?','¿Está justificado grabar a quienes nunca participaron en peleas?'],1,'Conocer la norma es distinto de justificarla. Preguntar quién puede imponerla y qué límites tiene su poder introduce la filosofía política.'],
      ['Una alumna sostiene que existen derechos que el Estado debe respetar aunque no los reconozca. ¿Qué postura expresa?', ['Iusnaturalismo','Iuspositivismo'],0,'El iusnaturalismo reconoce derechos previos a la ley. El positivismo jurídico identifica la validez jurídica atendiendo al derecho establecido, que también puede criticarse moralmente.'],
      ['Otro centro acepta las cámaras por costumbre. ¿Cómo evitas tanto el etnocentrismo como aceptar cualquier práctica sin crítica?', ['Nuestra costumbre es superior por ser nuestra','Comprendo su contexto y examino si se vulneran derechos'],1,'El relativismo cultural invita a entender cada contexto. El racionalismo busca criterios compartidos con los que discutir, por ejemplo, si el trato es justo.']
    ],
    decision:{
      pregunta:'Te toca votar. ¿Qué propones al consejo?',
      opciones:[
        ['Rechazar las cámaras','Una familia pregunta cómo protegerás a quienes sufren agresiones. Propón una alternativa y explica cómo comprobarías su eficacia.'],
        ['Hacer una prueba limitada','Aumentan las falsas alarmas. ¿Qué límite obligaría a detener la prueba? Explica quién debería revisar cada aviso.'],
        ['Aprobar la instalación','Se acusa por error a dos compañeros. ¿Qué garantías permitirían corregir la decisión y proteger su intimidad?']
      ]
    }
  }
]
// Apuntes de las ocho actividades. Cada ejemplo es un argumento analizado paso a paso.
const paginasApuntes = {
  mileto:{
    id:'mileto',
    titulo:'Del mito al logos',
    idea:'Un mito explica el mundo con un relato tradicional que da sentido a lo que ocurre. El logos busca causas naturales y ofrece razones que otras personas pueden discutir y corregir. En Mileto, Tales, Anaximandro y Anaxímenes buscaron un arjé, es decir, el principio de lo real: agua, ápeiron (lo indefinido) y aire, respectivamente. Mito y logos convivieron: el mito conserva valor cultural aunque no sirva para predecir la naturaleza.',
    dibujo:'<div class="apuntes-diagrama" role="img" aria-label="Esquema: el mito explica con un relato tradicional; el logos propone causas naturales y razones que se pueden discutir y corregir. Los pensadores de Mileto buscaron un arjé: Tales el agua, Anaximandro el ápeiron y Anaxímenes el aire.">'+
      '<p class="apuntes-fila"><span><span class="apuntes-caja">Mito</span> <span class="apuntes-flecha" aria-hidden="true">→</span> relato que da sentido</span></p>'+
      '<p class="apuntes-fila"><span><span class="apuntes-caja">Logos</span> <span class="apuntes-flecha" aria-hidden="true">→</span> causa natural y razones</span></p>'+
      '<p class="apuntes-fila"><span><span class="apuntes-caja">Arjé</span> <span class="apuntes-flecha" aria-hidden="true">→</span> agua · ápeiron · aire</span></p>'+
      '<p class="apuntes-pie">El logos propone razones que se pueden discutir y corregir; el mito conserva valor cultural.</p>'+
      '</div>',
    regla:'Una explicación es logos cuando ofrece razones que otra persona puede discutir y corregir.',
    ejemplo:'Alguien argumenta: «El rocío aparece porque el cielo llora de noche; como nadie puede medir el llanto del cielo, el rocío no se puede estudiar.»',
    pasos:[
      'Separa la conclusión: «el rocío no se puede estudiar». Las razones son que el rocío sería el llanto del cielo y que ese llanto no se puede medir.',
      'Reconoce el relato: explicar el rocío con un cielo que llora es un mito. Da sentido, pero no propone una causa natural que se pueda comprobar.',
      'Busca una explicación de logos: el vapor de agua del aire puede condensarse al enfriarse la superficie durante la noche. Es una hipótesis que se puede medir y revisar.',
      'Valora el argumento: la conclusión no se sigue. Que una explicación mítica no se pueda medir no demuestra que el fenómeno no se pueda estudiar; hay que comparar causas naturales.'
    ],
    ojo:'No todas las explicaciones antiguas son mitos ni todo relato es ciencia. Pregunta si la explicación se apoya en una causa natural y en razones que se puedan comprobar.',
    ahora:'En los retos de Mileto, distingue si la explicación recurre a un relato tradicional o busca una causa natural. Elige una opción y lee la explicación para comprobar tu razonamiento.',
    nota:'Pregúntate dos cosas: ¿es un relato que se transmite o una razón que se puede discutir? ¿Habla de un dios o de la naturaleza?',
    rotuloEjemplo:'Argumento analizado'
  },
  comte:{
    id:'comte',
    titulo:'Los tres estadios de Comte',
    idea:'Auguste Comte propuso un modelo histórico con tres estadios: el teológico recurre a seres sobrenaturales; el metafísico, a fuerzas o esencias abstractas; y el positivo busca leyes observables que se puedan contrastar. Es un modelo para ordenar explicaciones, no una ley que toda ciencia deba seguir. Además, una mejora técnica eficaz puede repartirse de forma injusta: la eficacia no decide por sí sola qué es justo.',
    dibujo:'<table class="apuntes-tabla" aria-label="Una misma fiebre explicada en los tres estadios de Comte. Teológico: la envía un dios como castigo. Metafísico: falla una fuerza vital oculta. Positivo: hay una infección que se puede detectar.">'+
      '<thead><tr><th scope="col">Estadio</th><th scope="col">La fiebre se explica por…</th></tr></thead><tbody>'+
      '<tr><td>Teológico</td><td>el castigo de un dios</td></tr>'+
      '<tr><td>Metafísico</td><td>una fuerza vital oculta que falla</td></tr>'+
      '<tr><td>Positivo</td><td>una infección que se puede detectar</td></tr>'+
      '</tbody></table><p class="apuntes-pie">El mismo hecho, tres maneras de explicarlo.</p>',
    regla:'El modelo de Comte ordena las explicaciones según recurran a seres sobrenaturales, a fuerzas abstractas o a leyes que se comprueban observando.',
    ejemplo:'Alguien argumenta: «El ayuntamiento ha puesto autobuses eléctricos que reducen las emisiones; por tanto, ya ha resuelto el problema ambiental de la ciudad.»',
    pasos:[
      'Identifica la conclusión: «ya está resuelto el problema ambiental». La razón es que los autobuses eléctricos reducen las emisiones.',
      'Comprueba qué parte es positiva: que un autobús reduzca emisiones se puede medir comparando datos antes y después. La razón es contrastable.',
      'Detecta lo que falta: la conclusión generaliza a toda la ciudad. Faltan datos sobre cuántas personas lo usan, cuántos coches sustituye y cómo se reparte el beneficio entre barrios.',
      'Valora el argumento: la premisa puede ser cierta, pero no basta para la conclusión. Una mejora técnica eficaz no garantiza por sí sola un resultado justo para todos.'
    ],
    ojo:'Llamar «ley» a una idea no la convierte en ciencia: en el estadio positivo hay que contrastarla con datos. Y una solución eficaz puede dejar fuera a parte de la población.',
    ahora:'En los retos, pregunta qué causa invoca cada explicación: un ser sobrenatural, una esencia o una ley que se puede contrastar. Después decide si una mejora técnica reparte justicia por sí sola.',
    nota:'Busca qué causa se invoca en cada explicación. Y recuerda: que algo funcione no dice si es justo.',
    rotuloEjemplo:'Argumento analizado'
  },
  redes:{
    id:'redes',
    titulo:'Detective de bulos',
    idea:'Una hipótesis científica se contrasta con pruebas públicas y repetibles, y la comunidad revisa sus conclusiones. La pseudociencia aparenta rigor, pero evita las pruebas que podrían refutarla. Una afirmación es verdadera si lo que dice ocurre en la realidad. Para evaluar un argumento, distingue la tesis, sus razones, las pruebas y las objeciones. Busca errores como atacar a la persona, apelar a la mayoría o reducir las opciones a dos. La cámara de eco repite opiniones afines y el sesgo de confirmación nos hace preferir lo que ya creemos.',
    dibujo:'<table class="apuntes-tabla" aria-label="Cinco comprobaciones para evaluar una afirmación: claridad, relevancia, suficiencia, fiabilidad y honestidad.">'+
      '<thead><tr><th scope="col">Clave</th><th scope="col">Pregunta</th></tr></thead>'+
      '<tbody><tr><td>Claridad</td><td>¿Se entiende la tesis?</td></tr>'+
      '<tr><td>Relevancia</td><td>¿La razón apoya la tesis?</td></tr>'+
      '<tr><td>Suficiencia</td><td>¿Bastan las pruebas?</td></tr>'+
      '<tr><td>Fiabilidad</td><td>¿La fuente es sólida?</td></tr>'+
      '<tr><td>Honestidad</td><td>¿Se reconocen datos contrarios?</td></tr></tbody></table>'+
      '<p class="apuntes-pie">Popularidad y fama no sustituyen a las pruebas.</p>',
    regla:'Una afirmación está justificada cuando sus razones son claras y suficientes y se apoyan en pruebas que otras personas pueden comprobar.',
    ejemplo:'Alguien argumenta: «Si un producto es natural, es bueno para la salud. Este jarabe es natural; por tanto, este jarabe es bueno para la salud.»',
    pasos:[
      'Señala las premisas y la conclusión. Premisa 1: si algo es natural, es bueno para la salud. Premisa 2: el jarabe es natural. Conclusión: el jarabe es bueno para la salud.',
      'Revisa la forma del argumento. Si las dos premisas fueran verdaderas, la conclusión se seguiría; la forma es válida. Eso no demuestra que las premisas sean ciertas.',
      'Comprueba la premisa general. «Natural» significa que procede de la naturaleza, no que sea sano: algunas plantas son tóxicas. La primera premisa es una generalización sin pruebas.',
      'Decide: el argumento no es sólido porque parte de una premisa injustificada. Para saber si el jarabe funciona habría que buscar pruebas públicas y repetibles sobre su efecto y seguridad.'
    ],
    ojo:'Que una idea sea popular o la defienda alguien famoso no demuestra que sea cierta. Tampoco basta con repetir un caso: busca pruebas que otros puedan comprobar y pregúntate qué resultado la haría falsa.',
    ahora:'En cada mensaje o viñeta, localiza la tesis, la razón y la prueba que falta. Elige la opción que explique mejor el error o la comprobación más fiable y lee el comentario.',
    nota:'Antes de creer algo, separa lo que se afirma de las pruebas que se dan. ¿Qué dato demostraría que es falso?',
    rotuloEjemplo:'Argumento analizado'
  },
  consejo:{
    id:'consejo',
    titulo:'Razón, ética y poder',
    idea:'La razón teórica pregunta qué es cierto y cómo lo sabemos; la razón práctica orienta lo que conviene hacer. La moral reúne normas y valores vividos, mientras que la ética examina su justificación. La filosofía política estudia el poder, las leyes, los derechos y la organización social. El iusnaturalismo defiende derechos anteriores a la ley; el iuspositivismo atiende a la validez jurídica del derecho establecido. El relativismo cultural ayuda a comprender cada contexto, pero no impide criticar una práctica injusta.',
    dibujo:'<table class="apuntes-tabla" aria-label="Ámbitos de la razón y la filosofía: razón teórica, razón práctica, moral, ética y filosofía política, con la pregunta propia de cada uno.">'+
      '<thead><tr><th scope="col">Ámbito</th><th scope="col">Pregunta</th></tr></thead>'+
      '<tbody><tr><td>Razón teórica</td><td>¿Qué ocurre y cómo lo comprobamos?</td></tr>'+
      '<tr><td>Razón práctica</td><td>¿Qué conviene hacer?</td></tr>'+
      '<tr><td>Moral</td><td>¿Qué normas y valores vivimos?</td></tr>'+
      '<tr><td>Ética</td><td>¿Se justifican esas normas?</td></tr>'+
      '<tr><td>Filosofía política</td><td>¿Quién manda y con qué límites?</td></tr></tbody></table>'+
      '<p class="apuntes-pie">Derechos: el iusnaturalismo los considera anteriores a la ley; el iuspositivismo atiende al derecho establecido.</p>',
    regla:'La ética examina si las normas son justas; la filosofía política, quién puede imponerlas y con qué límites.',
    ejemplo:'Alguien argumenta: «El ayuntamiento ha aprobado una norma que solo permite terrazas en una calle. Como es una ley, es justa para todos.»',
    pasos:[
      'Separa los términos. La premisa dice que la norma ha sido aprobada por la autoridad competente. La conclusión afirma que es justa para todos.',
      'Distingue dos preguntas. Saber si la norma es legal es una cuestión jurídica; saber si es justa es una cuestión ética. Que exista una ley no responde por sí solo a la segunda.',
      'Busca razones y afectados. ¿Qué razones hay para reservar la calle? ¿Trata igual a las tiendas de otras calles? ¿Quién puede reclamar? ¿Cómo se puede corregir la norma?',
      'Valora el argumento: confunde la legalidad con la justicia. La norma puede ser válida y aun así necesitar justificación y límites.'
    ],
    ojo:'Conocer una norma no es probar que es justa. Y comprender una costumbre de otra cultura no obliga a aceptar cualquier práctica: hay que examinar si vulnera derechos.',
    ahora:'En los retos, separa los hechos que se pueden comprobar de las decisiones que hay que justificar. En la votación final, explica qué valores están en tensión y qué límite concreto propones.',
    nota:'¿La pregunta es qué ocurre o qué debemos hacer? Lo primero se comprueba; lo segundo se justifica.',
    rotuloEjemplo:'Argumento analizado'
  },
  m:{
    id:'m',
    titulo:'¿Quién manda en la fábrica?',
    idea:'Para Karl Marx, el trabajo no solo produce objetos: también puede realizarse de forma que la persona pierda control sobre su actividad y sobre lo que produce. Esa separación se llama alienación. La ideología presenta los intereses de quienes dominan como si fueran los de todos. La lucha de clases nace del conflicto de intereses entre grupos sociales.',
    dibujo:'<table class="apuntes-tabla" aria-label="Tres conceptos de Marx. Alienación: el trabajador se separa de su actividad y de su producto. Ideología: el interés de un grupo se presenta como el de todos. Lucha de clases: los intereses de los grupos sociales chocan.">'+
      '<thead><tr><th scope="col">Concepto</th><th scope="col">Qué señala</th></tr></thead><tbody>'+
      '<tr><td>Alienación</td><td>Quien trabaja no decide cómo lo hace ni qué pasa con lo que produce</td></tr>'+
      '<tr><td>Ideología</td><td>El interés de un grupo se presenta como el de todos</td></tr>'+
      '<tr><td>Lucha de clases</td><td>Los intereses de los grupos sociales chocan</td></tr>'+
      '</tbody></table><p class="apuntes-pie">La pregunta común: ¿quién decide y quién gana?</p>',
    regla:'La alienación aparece cuando el trabajador pierde el control sobre su actividad y sobre lo que produce.',
    ejemplo:'Alguien argumenta: «Si la empresa de reparto gana más con sus nuevas rutas, entonces el nuevo sistema beneficia a todos.»',
    pasos:[
      'Identifica la conclusión: «el nuevo sistema beneficia a todos». La premisa es que la empresa gana más con las nuevas rutas.',
      'Haz explícita la premisa oculta: lo que aumenta el beneficio de la empresa beneficia por igual a todas las personas implicadas. Esa premisa no está demostrada.',
      'Pregunta quién decide y quién asume los costes. Las rutas las marca una aplicación; los repartidores llevan más paquetes y tienen menos margen para decidir su trabajo. El beneficio puede concentrarse en la empresa.',
      'Valora el argumento: no se sigue que beneficie a todos. La ideología puede presentar el interés de la empresa como un bien común; para justificarlo habría que mostrar cómo se reparten ganancias y esfuerzos.'
    ],
    ojo:'Que una empresa gane más no significa que ganen todos los que trabajan en ella. Fíjate en quién decide, quién asume el esfuerzo y quién se queda con el beneficio.',
    ahora:'En el café, elige tus respuestas y fíjate en el concepto que aparece: pérdida de control, intereses que chocan o un interés particular presentado como común. Puedes abrir los apuntes sin perder la conversación.',
    nota:'Ante cada decisión, pregunta quién la toma, quién se esfuerza y quién se queda con el resultado.',
    rotuloEjemplo:'Argumento analizado'
  },
  n:{
    id:'n',
    titulo:'¿De quién es esa meta?',
    idea:'Nietzsche se pregunta por el origen y el valor de los valores morales. Muchos se presentan como universales, pero pueden venir de la costumbre o de la obediencia y reprimir la vida. Criticarlos no consiste en llevar siempre la contraria: crear valores propios exige examinar qué afirmas, dar razones y hacer tuyo un valor aunque coincida con los demás.',
    dibujo:'<table class="apuntes-tabla" aria-label="Tres actitudes ante un valor heredado. Repetirlo sin pensar: decide la costumbre. Hacer siempre lo contrario: también decide la costumbre, al revés. Examinarlo y dar razones: decides tú.">'+
      '<thead><tr><th scope="col">Ante un valor heredado</th><th scope="col">¿Quién decide?</th></tr></thead><tbody>'+
      '<tr><td>Lo repito sin pensar</td><td>La costumbre</td></tr>'+
      '<tr><td>Hago siempre lo contrario</td><td>También la costumbre, pero al revés</td></tr>'+
      '<tr><td>Lo examino y doy mis razones</td><td>Yo, aunque lo conserve</td></tr>'+
      '</tbody></table><p class="apuntes-pie">Un valor propio puede coincidir con el de los demás.</p>',
    regla:'Un valor es propio cuando puedes dar razones para afirmarlo, no cuando solo repites una costumbre o llevas la contraria por sistema.',
    ejemplo:'Alguien argumenta: «En el gimnasio todos siguen la rutina del entrenador; si yo hago exactamente lo contrario, demuestro que soy libre.»',
    pasos:[
      'Separa premisa y conclusión. Premisa: el entrenador propone una rutina y los demás la siguen. Conclusión: hacer lo contrario demuestra libertad.',
      'Pregunta de quién depende la decisión. Elegir siempre lo opuesto a lo que manda otro sigue siendo una reacción a esa orden: la norma ajena decide el resultado.',
      'Busca razones propias. ¿Qué quiero conseguir? ¿Mejora mi salud, me divierte, me ayuda a aprender? Si algunos ejercicios del entrenador sirven para eso, puedo hacerlos y dar mi razón.',
      'Valora el argumento: confunde oponerse con ser libre. La libertad exige examinar y dar razones, no negar por sistema lo que dicen los demás.'
    ],
    ojo:'Criticar los valores heredados no significa despreciar todo lo que recibes ni hacer daño a otros. Pregunta qué afirma tu decisión y si puedes defenderla con razones.',
    ahora:'En el café, fíjate en qué valor afirmas con cada opción. No elijas solo lo contrario de lo que dice otro: busca una razón que puedas defender.',
    nota:'Antes de elegir, pregúntate: ¿lo haría igual si nadie me viera? ¿Qué razón daría?',
    rotuloEjemplo:'Argumento analizado'
  },
  f:{
    id:'f',
    titulo:'¿Quién decide por ti?',
    idea:'Para Freud, en el modelo psicoanalítico, hay motivos que escapan a la conciencia. El ello busca satisfacer impulsos de inmediato; el superyó recoge normas interiorizadas; y el yo media entre los impulsos, las normas y la realidad. No es una certeza sobre cada decisión: es una hipótesis para entender conflictos que a veces no notamos.',
    dibujo:'<svg viewBox="0 0 280 204" role="img" aria-label="Esquema del modelo de Freud: el ello busca impulsos inmediatos y el superyó recoge normas aprendidas; ambos se relacionan con el yo, que media entre ellos y la realidad.">'+
      '<rect x="4" y="8" width="96" height="56" rx="4" fill="#fffdf1" stroke="currentColor" stroke-width="2"/>'+
      '<text x="52" y="26" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="14.5" font-weight="800">Ello</text>'+
      '<text x="52" y="42" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="13.5">impulsos</text>'+
      '<text x="52" y="56" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="13.5">inmediatos</text>'+
      '<rect x="180" y="8" width="96" height="56" rx="4" fill="#fffdf1" stroke="currentColor" stroke-width="2"/>'+
      '<text x="228" y="26" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="14.5" font-weight="800">Superyó</text>'+
      '<text x="228" y="42" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="13.5">normas</text>'+
      '<text x="228" y="56" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="13.5">aprendidas</text>'+
      '<rect x="60" y="100" width="160" height="58" rx="4" fill="#fffdf1" stroke="currentColor" stroke-width="2"/>'+
      '<text x="140" y="118" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="14.5" font-weight="800">Yo</text>'+
      '<text x="140" y="134" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="13.5">media entre ambos</text>'+
      '<text x="140" y="149" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="13.5">y la realidad</text>'+
      '<rect x="100" y="178" width="80" height="22" rx="4" fill="#fffdf1" stroke="currentColor" stroke-width="2"/>'+
      '<text x="140" y="194" text-anchor="middle" fill="currentColor" font-family="system-ui,sans-serif" font-size="13.5">realidad</text>'+
      '<line x1="52" y1="64" x2="106" y2="98" stroke="currentColor" stroke-width="2"/>'+
      '<polygon points="106,98 97,96 101,88" fill="currentColor"/>'+
      '<line x1="228" y1="64" x2="174" y2="98" stroke="currentColor" stroke-width="2"/>'+
      '<polygon points="174,98 179,88 183,96" fill="currentColor"/>'+
      '<line x1="140" y1="158" x2="140" y2="174" stroke="currentColor" stroke-width="2"/>'+
      '<polygon points="140,178 133,170 147,170" fill="currentColor"/>'+
      '</svg>'+
      '<p class="apuntes-pie">El yo busca una salida posible entre deseos, normas y realidad.</p>',
    regla:'Según el modelo de Freud, el yo media entre los impulsos del ello, las normas del superyó y la realidad.',
    ejemplo:'Alguien argumenta: «Voy a apuntarme al equipo porque me gusta jugar; como conozco ese motivo, ningún motivo inconsciente influye en mi decisión.»',
    pasos:[
      'Identifica la conclusión: «ningún motivo inconsciente influye». La razón es que la persona conoce un motivo consciente: le gusta jugar.',
      'Distingue motivo consciente y motivo inconsciente. Reconocer una razón no demuestra que sea la única; podría actuar además el deseo de pertenecer al grupo o el miedo a quedarse fuera.',
      'Trata el inconsciente como hipótesis. Según Freud, se puede explorar con preguntas y con lo que sentimos en otras situaciones, pero no se demuestra leyendo la mente. Comprobar un motivo no anula el otro.',
      'Valora el argumento: no se sigue la conclusión. Conocer una razón consciente no prueba que no haya otros motivos; hace falta examinar el caso con cuidado.'
    ],
    ojo:'Una conducta puede tener más de un motivo. Reconocer uno consciente no demuestra que sea el único, y el inconsciente es una hipótesis para comprender, no una excusa automática.',
    ahora:'En el café, distingue qué parte parece hablar en cada frase: el ello pide satisfacción inmediata, el superyó recuerda normas y el yo busca una salida posible. Puedes abrir los apuntes sin perder la conversación.',
    nota:'En cada frase, fíjate en qué pide: placer ahora mismo, cumplir una norma o buscar una salida posible.',
    rotuloEjemplo:'Argumento analizado'
  },
  d:{
    id:'d',
    titulo:'Los maestros de la sospecha',
    idea:'Marx, Nietzsche y Freud son los maestros de la sospecha: dudan de que conozcamos por completo las razones de nuestros actos. Marx investiga los intereses económicos y quién gana; Nietzsche pregunta por el origen y el valor de la moral; Freud busca motivos inconscientes. Son preguntas distintas y pueden llevar a conclusiones diferentes con buenas razones.',
    dibujo:'<table class="apuntes-tabla" aria-label="Los maestros de la sospecha: Marx investiga intereses económicos y pregunta quién gana; Nietzsche examina valores heredados y pregunta qué afirmas; Freud busca motivos inconscientes y pregunta qué deseo no adviertes.">'+
      '<thead><tr><th scope="col">Pensador</th><th scope="col">Qué sospecha y qué pregunta</th></tr></thead>'+
      '<tbody><tr><td>Marx</td><td>Intereses económicos: ¿quién gana?</td></tr>'+
      '<tr><td>Nietzsche</td><td>Valores heredados: ¿qué afirmas?</td></tr>'+
      '<tr><td>Freud</td><td>Motivos inconscientes: ¿qué deseo no adviertes?</td></tr></tbody></table>'+
      '<p class="apuntes-pie">Los tres dudan de que conozcamos todas las razones de nuestros actos.</p>',
    regla:'Antes de decidir, pregunta quién gana, qué valor afirmas y qué motivo podrías no ver.',
    ejemplo:'Alguien argumenta: «Me apunto a este club de lectura porque van mis amigos y la librería gana dinero organizándolo; por tanto, es la mejor actividad para mí.»',
    pasos:[
      'Separa la conclusión y las premisas. Conclusión: «es la mejor actividad para mí». Premisas: van mis amigos y la librería gana dinero con el club.',
      'Aplica la pregunta de Marx: ¿quién gana? La librería obtiene un beneficio económico. Eso explica su interés, pero no demuestra que el club sea bueno para ti.',
      'Aplica las preguntas de Nietzsche y Freud: ¿qué valor afirmas y qué motivo puede actuar sin que lo notes? Puede atraerte la amistad o el miedo a quedarte fuera, además de la lectura.',
      'Valora el argumento: las premisas no prueban la conclusión. Antes de decidir, compara tu interés por leer, el tiempo disponible y el coste; así sabrás si de verdad te conviene.'
    ],
    ojo:'Que una campaña repita un mensaje o que lo hagan tus amigos no prueba que te convenga. Pregunta quién gana, qué valor te ofrecen y qué deseo o miedo puede estar empujando la decisión.',
    ahora:'En el caso del móvil, cambia de pregunta: ¿quién gana con la compra?, ¿qué valor me están vendiendo?, ¿qué deseo o miedo actúa sin que lo note? Al final, relaciona cada pregunta con Marx, Nietzsche o Freud.',
    nota:'Una misma compra admite varias preguntas. No te quedes con la primera respuesta.',
    rotuloEjemplo:'Argumento analizado'
  }
}

// Hoja de apoyo para la reflexión y el entrenamiento del examen.
const paginaExamen = {
  id:'examen',
  titulo:'Preparar la reflexión y el examen',
  idea:'En una respuesta filosófica defiendes una tesis con razones y respondes a la objeción más fuerte. No basta con opinar: explica qué quieres decir, aporta pruebas o ejemplos y reconoce los límites de tu respuesta. Antes de entregar, revisa la claridad, la relevancia, la suficiencia, la fiabilidad y la honestidad de lo que has escrito.',
  dibujo:'<div class="apuntes-diagrama" role="img" aria-label="Esquema para construir una respuesta: tesis, razón, prueba, objeción y respuesta.">'+
    '<p class="apuntes-fila"><span><span class="apuntes-caja">Tesis</span> <span class="apuntes-flecha" aria-hidden="true">→</span> lo que defiendes</span></p>'+
    '<p class="apuntes-fila"><span><span class="apuntes-caja">Razón</span> <span class="apuntes-flecha" aria-hidden="true">→</span> por qué lo defiendes</span></p>'+
    '<p class="apuntes-fila"><span><span class="apuntes-caja">Prueba</span> <span class="apuntes-flecha" aria-hidden="true">→</span> dato o ejemplo comprobable</span></p>'+
    '<p class="apuntes-fila"><span><span class="apuntes-caja">Objeción</span> <span class="apuntes-flecha" aria-hidden="true">→</span> la dificultad más fuerte</span></p>'+
    '<p class="apuntes-fila"><span><span class="apuntes-caja">Respuesta</span> <span class="apuntes-flecha" aria-hidden="true">→</span> cómo la contestas</span></p>'+
    '</div>',
  regla:'Una respuesta filosófica defiende una tesis con razones, responde a una objeción y comprueba sus pruebas.',
  ejemplo:'Alguien argumenta: «La biblioteca debe abrir los sábados porque el curso pasado tres estudiantes lo pidieron; por tanto, abrir el sábado mejorará los resultados de todo el centro.»',
  pasos:[
    'Identifica la tesis: la biblioteca debe abrir los sábados. Las razones son que tres estudiantes lo pidieron y que se espera mejorar los resultados de todo el centro.',
    'Separa lo normativo de lo predictivo. «Debe abrir» es una propuesta sobre lo que conviene hacer; «mejorará los resultados» es una predicción sobre hechos que necesita datos.',
    'Pide pruebas y piensa en una objeción. Tres peticiones no muestran cuántos estudiantes la usarían ni si mejora las notas. La objeción puede ser el coste de abrir y el turno del personal; una respuesta sería probar un horario limitado y medir la asistencia.',
    'Valora el argumento: aún no está bien justificado. La tesis puede ser defendible, pero faltan razones y pruebas suficientes y una respuesta a la objeción.'
  ],
  ojo:'Una opinión o una petición no bastan como prueba. Revisa si tus razones responden a la pregunta, si son suficientes y si podrías rebatirlas con datos.',
  ahora:'En el entrenamiento puedes consultar esta hoja; en el simulacro no hay apuntes. Lee despacio, responde en cada parte y revisa la rúbrica antes de entregar.',
  nota:'Defiende una tesis con razones, responde a la objeción más fuerte y comprueba tus pruebas. Claridad, relevancia, suficiencia, fiabilidad y honestidad.',
  rotuloEjemplo:'Argumento analizado'
}

const paginasExtra = {examen:paginaExamen}
if(typeof window!=='undefined')window.CdcApuntesFilosofia={paginas:paginasApuntes,extra:paginasExtra}

function paginaApuntes(id){
  return paginasApuntes[id]||paginasExtra[id]
}

function bloqueApuntes(id,{abierto=false}={}){
  const pagina=paginaApuntes(id)
  if(!pagina||typeof Apuntes==='undefined')return null
  const bloque=document.createElement('section')
  bloque.className='ficha-teoria'
  bloque.dataset.apuntes=id
  const details=document.createElement('details')
  details.id='notebook'
  details.className='cuaderno-apuntes'
  details.open=abierto
  const summary=document.createElement('summary')
  summary.textContent=pagina.titulo+' · Apuntes y argumento analizado'
  const notes=document.createElement('div')
  notes.id='notes'
  details.append(summary,notes)
  const nota=document.createElement('div')
  nota.id='nota'
  bloque.append(details,nota)
  Apuntes.colocarHoja(notes,pagina)
  Apuntes.colocarNota(nota,pagina)
  return bloque
}
