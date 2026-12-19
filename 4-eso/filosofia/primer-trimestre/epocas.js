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
const apuntes = [
  ['Falacias','Ad populum confunde popularidad con verdad. Ad hominem ataca a la persona. Un falso dilema oculta alternativas. Generalizar con pocos ejemplos es precipitado. La fama no sustituye a la competencia en el tema.'],
  ['Cámara de eco','Recibir siempre la misma opinión puede hacernos creer que es universal. El sesgo de confirmación favorece lo que ya creemos. Busca una objeción seria y contrasta fuentes.'],
  ['Derechos y cultura','El iusnaturalismo defiende derechos anteriores a la ley. El positivismo jurídico atiende a su reconocimiento legal. El relativismo cultural ayuda a evitar el etnocentrismo. ¿Cómo criticar una práctica injusta sin dar por superior nuestra cultura?']
]

apuntes.push(
  ['Cómo investigar','Observar → proponer una hipótesis → contrastar → revisar. Si crees que la luz mejora el crecimiento, compara plantas similares con igual agua y distinta iluminación. Publica el método para que otros puedan repetirlo.'],
  ['Una pregunta filosófica','¿Cuántas personas usan la aplicación? pide datos. ¿Qué significa usarla con libertad? exige aclarar conceptos y justificar criterios. La filosofía y la ciencia comparten la crítica racional.'],
  ['Construir un argumento','Tesis · Conviene ampliar el recreo. Razón → el descanso puede ayudar a concentrarse. Prueba → compara la atención antes y después del cambio. Objeción → se pierde clase. Respuesta → ensaya un ajuste del horario y mide sus efectos.'],
  ['Cinco comprobaciones','Claridad → ¿se entiende? Relevancia → ¿apoya la tesis? Suficiencia → ¿basta? Fiabilidad → ¿es sólida la fuente? Honestidad → ¿he reconocido datos contrarios?'],
  ['Normas y poder','Moral → en mi clase compartimos los apuntes. Ética → ¿es justo exigirlo? Filosofía política → ¿quién puede imponer esa obligación y con qué límites?'],
  ['Razón y cultura','El racionalismo confía en criterios de verdad y justicia compartidos. El relativismo recuerda el peso del contexto. Antes de juzgar una costumbre, comprende su sentido y escucha a quienes soportan sus consecuencias.'],
  ['Racionalización moderna','Dividir tareas, medir tiempos y fijar reglas puede hacer más eficaz un comedor. Si se tira comida para cumplir el horario, un medio eficiente ha desplazado el fin. Pregunta siempre para qué se optimiza.'],
  ['Preparar la reflexión','Define tu postura y explica dos razones distintas. Presenta la mejor objeción que se te ocurra y respóndela. Si te preguntan si algo ocurre necesariamente, busca un contraejemplo.']
)
