// Apuntes de La biblioteca de los mundos perdidos: una hoja de cuaderno por actividad.
// Los talleres de Len5Maquina ya traen `teoria` y `ejemplo`; aquí se completan con la tabla,
// la regla, el error frecuente y la indicación. Las demás actividades traen la hoja entera.
// Los ejemplos no repiten los retos ni sus respuestas.
const Len5Apuntes={
 manana:{
  idea:'Leer también es descubrir lo que el texto no dice del todo. Una inferencia es una conclusión que sacas al unir una pista del texto con lo que ya sabes.',
  tabla:[['Pregunta','Dónde está la respuesta'],['¿Qué dice?','En una frase del texto'],['¿Qué se entiende?','En una pista y en lo que ya sabes'],['¿Qué pasará?','En una pista que apunta hacia delante']],
  regla:'Toda conclusión necesita una pista del texto.',
  ejemplo:['Lee «Marta entró sacudiendo el paraguas».','Pista. El paraguas está mojado.','Lo que ya sabes. Un paraguas se moja cuando llueve.','Conclusión. Fuera está lloviendo, aunque la frase no lo diga.'],
  ojo:'Adivinar no es inferir. Si no puedes señalar la pista, vuelve al texto.',
  ahora:'Escribe tu predicción antes de leer y comprueba después qué pista la apoyaba.'},
 recuerdos:{
  idea:'Un diario personal cuenta lo que ha vivido quien escribe. Lleva fecha y usa la primera persona. Además de hechos, recoge emociones, que a veces se expresan con gestos.',
  tabla:[['Rasgo del diario','Cómo se reconoce'],['Fecha','3 de marzo'],['Primera persona','fui, me, nuestro'],['Emoción','me alegré, se me hizo un nudo en la garganta']],
  regla:'Para saber qué siente un personaje, observa lo que hace, además de lo que dice.',
  ejemplo:['Lee «Hugo leyó la carta, sonrió y la guardó junto al pecho».','Lo que hace. Sonríe y acerca la carta al pecho.','Lo que sugiere. La carta le ha gustado y es importante para él.','El texto no dice «estaba contento», pero los gestos permiten entenderlo.'],
  ojo:'Una expresión como «se me hizo un nudo en la garganta» no se entiende palabra por palabra. Habla de una emoción.',
  ahora:'Busca los gestos de la abuela y piensa qué cuenta cada uno.'},
 bosque:{
  idea:'La idea principal resume lo más importante de todo el texto. Los detalles la completan. En una narración también conviene separar lo que podría ocurrir de lo que es fantástico.',
  tabla:[['Idea principal','Detalle'],['Resume el texto entero','Aparece en una sola parte'],['Sin ella no se entiende la historia','Sin él la historia se sigue entendiendo']],
  regla:'La idea principal une el comienzo y el final.',
  ejemplo:['Historia. Un pueblo pierde su campana, la busca durante días y la encuentra en el río.','¿«La campana era de bronce» resume todo? No. Es un detalle.','¿«Un pueblo recupera su campana perdida» une el comienzo y el final? Sí. Es la idea principal.'],
  ojo:'Un detalle puede ser cierto y bonito, y aun así no resumir el texto.',
  ahora:'Al terminar, cuenta la historia en una sola frase y compárala con las opciones.'},
 predicciones:{
  tabla:[['Hecho','Predicción'],['Hay nieve en el tejado.','Probablemente la nieve se derretirá al sol.'],['Se puede comprobar ahora','Todavía no ha ocurrido'],['Presente o pasado','Futuro y palabras de duda']],
  regla:'Una buena predicción dice qué crees que ocurrirá y en qué pista te basas.',
  ojo:'«Seguro que…» promete demasiado. Si puede ocurrir otra cosa, usa «probablemente» o «quizá».',
  ahora:'Cambia un solo dato en Experimenta y mira cómo cambia la predicción.'},
 'palabras-gemelas':{
  tabla:[['Palabra','Sinónimo','Antónimo'],['contento','alegre','triste'],['caro','costoso','barato'],['subir','ascender','bajar']],
  regla:'Un sinónimo conserva la idea y un antónimo la invierte.',
  ojo:'Una palabra puede tener varios significados. Un pan duro no es un pan difícil, pero un examen duro sí es un examen difícil.',
  ahora:'Lee siempre la oración completa con la palabra nueva antes de elegir.'},
 enunciados:{
  tabla:[['Modalidad','Para qué sirve','Ejemplo'],['Enunciativa','Informa','El museo abre hoy.'],['Interro&shy;gativa','Pregunta','¿Abre hoy el museo?'],['Exclamativa','Expresa una emoción','¡Qué museo tan grande!'],['Exhortativa','Pide u ordena','Entrad en silencio.'],['Desi&shy;derativa','Expresa un deseo','Que os guste la visita.'],['Dubitativa','Expresa una duda','Tal vez cierre pronto.']],
  regla:'La modalidad depende de la intención de quien habla.',
  ojo:'Los signos de exclamación no bastan para decidir. Una orden también puede llevarlos.',
  ahora:'Pregúntate qué quiere conseguir quien habla. ¿Informar, preguntar, pedir, desear o dudar?'},
 interjecciones:{
  tabla:[['Clase','Cómo se reconoce','Ejemplos'],['Propias','Solo se usan como interjección','¡ah!, ¡puaj!'],['Impropias','Proceden de otra palabra','¡socorro!, ¡vaya!']],
  regla:'Una interjección funciona sola como un enunciado y suele ir entre signos de exclamación.',
  ojo:'El signo de cierre ya incluye el punto. No escribas otro punto detrás.',
  ahora:'Di cada interjección en voz alta con dos tonos y escucha cómo cambia la emoción.'},
 'silaba-tonica':{
  tabla:[['Palabra','Sílabas','Tónica'],['camisa','ca-mi-sa','mi'],['lámpara','lám-pa-ra','lám'],['reloj','re-loj','loj']],
  regla:'Las palabras de esta sala tienen una sola sílaba tónica, lleve tilde o no.',
  ojo:'Tónica no significa «con tilde». En «camisa» la tónica es «mi» y no lleva tilde.',
  ahora:'Llama a la palabra como si estuviera lejos. La sílaba que alargas es la tónica.'},
 comic:{
  idea:'Un cómic cuenta una historia con dibujos y palabras. Cada viñeta muestra un momento y la secuencia de viñetas forma la narración.',
  tabla:[['Elemento','Para qué sirve'],['Bocadillo con rabillo','Lo que dice un personaje'],['Bocadillo con burbujas','Lo que piensa'],['Cartela','La voz del narrador'],['Onomatopeya','Un sonido, como ¡RING!']],
  regla:'Las viñetas se ordenan para que se entiendan las causas y sus consecuencias.',
  ejemplo:['Tres viñetas desordenadas. El gato bebe la leche, alguien llena el plato, el plato queda vacío.','¿Qué hace posible lo demás? Llenar el plato. Va primero.','¿Qué ocurre después? El gato bebe.','¿Cuál es el resultado? El plato vacío. Va al final.'],
  ojo:'El rabillo señala a quien habla. Si apunta a otro personaje, cambia la historia.',
  ahora:'Busca en cada viñeta qué ha tenido que pasar antes.'},
 radio:{
  idea:'Quien escucha la radio no ve tu cara ni tu texto. La voz tiene que hacerlo todo. Vocaliza, haz pausas, da énfasis a lo importante y cambia el tono según lo que cuentas.',
  tabla:[['En el guion','Con la voz'],['|','Pausa corta'],['||','Pausa larga'],['MAYÚSCULAS','Más énfasis, sin gritar'],['¿ ?','El tono sube o cambia al final']],
  regla:'Las pausas separan ideas y el énfasis señala la palabra más importante.',
  ejemplo:['Frase. «Mañana actúa la banda del colegio».','Lo importante es cuándo. Escribo «MAÑANA | actúa la banda del colegio».','Si lo importante es quién, escribo «Mañana actúa | la BANDA del colegio».','La frase es la misma y el mensaje destaca algo distinto.'],
  ojo:'Leer deprisa no es leer bien. Si te comes el final de las palabras, baja la velocidad.',
  ahora:'Ensaya una vez para entender el texto y otra para interpretarlo.'},
 comunicacion:{
  idea:'Nos comunicamos con palabras y también sin ellas. La comunicación verbal usa palabras, habladas o escritas. La no verbal usa gestos, miradas, posturas, sonidos o imágenes.',
  tabla:[['Tipo','Ejemplos'],['Verbal oral','Una llamada, una conversación'],['Verbal escrita','Una carta, un mensaje'],['No verbal','Un guiño, un semáforo, una flecha']],
  regla:'Si hay palabras, es verbal, aunque estén escritas. Si no las hay, es no verbal.',
  ejemplo:['Una profesora dice «Muy bien» y aplaude.','Lo que se oye con palabras. «Muy bien» es comunicación verbal oral.','Lo que se hace sin palabras. El aplauso es comunicación no verbal.','Los dos recursos juntos refuerzan la felicitación.'],
  ojo:'Un gesto puede tener varios significados. Observa la situación y, si dudas, pregunta con respeto.',
  ahora:'En cada escena separa lo que se lee o se oye de lo que se ve.'},
 diario:{
  idea:'Escribir un diario es contar lo que te ha pasado y lo que piensas sobre ello. Se escribe en primera persona, con la fecha y siguiendo el orden de los hechos.',
  tabla:[['Parte','Qué escribes'],['Fecha','El día del que hablas'],['Hechos','Primero, después, al final'],['Emociones','Cómo te sentiste y por qué'],['Reflexión','Qué piensas ahora']],
  regla:'Un diario une lo que pasó con lo que sentiste.',
  ejemplo:['Apunte pobre. «Fui a la piscina».','Añado el orden. «Primero nadé con mi primo y después merendamos».','Añado la emoción y su causa. «Me sentí orgulloso porque crucé la piscina sin parar».','Añado una reflexión. «Creo que practicar me está ayudando».'],
  ojo:'No cambies de persona a mitad de la página. Si empiezas con «fui», no sigas con «fue».',
  ahora:'Usa personajes y datos inventados, y relee tu página antes de marcar la revisión.'},
 verbos:{
  tabla:[['Conjugación','Infinitivo','Raíz'],['Primera, -ar','nadar','nad-'],['Segunda, -er','correr','corr-'],['Tercera, -ir','partir','part-']],
  regla:'Raíz más desinencia forman el verbo conjugado.',
  ojo:'Los verbos irregulares cambian. De «hacer» sale «hice» y no «hací».',
  ahora:'Busca primero el infinitivo. Después separa la raíz y mira qué queda.'},
 'formacion-palabras':{
  tabla:[['Pieza','Dónde va','Ejemplo'],['Prefijo','Delante','des- + hacer = deshacer'],['Sufijo','Detrás','ruido + -oso = ruidoso'],['Las dos','Delante y detrás','in- + útil + -idad = inutilidad']],
  regla:'Los prefijos van delante de la base y los sufijos van detrás.',
  ojo:'Empezar igual no convierte a dos palabras en familia. «Mar» y «martes» no tienen relación.',
  ahora:'Para comprobar una familia, busca la raíz común y un significado relacionado.'},
 acentuacion:{
  tabla:[['Tipo','Tónica','Lleva tilde'],['Aguda','La última','Si acaba en vocal, n o s'],['Llana','La penúltima','Si no acaba en vocal, n ni s'],['Esdrújula','La ante&shy;penúltima','Siempre'],['Sobres&shy;drújula','Antes de la ante&shy;penúltima','Siempre']],
  regla:'Primero busca la tónica, después cuenta desde el final y por último mira la terminación.',
  ojo:'Los adverbios en -mente conservan la tilde del adjetivo. De «fácil» sale «fácilmente», y de «suave», «suavemente».',
  ahora:'Di la palabra en voz alta antes de contar las sílabas.'},
 'cuento-novela':{
  tabla:[['','Cuento','Novela'],['Conflictos','Suele tener uno','Suele tener varios'],['Personajes','Pocos','Más y con cambios'],['Lectura','Suele leerse de una vez','Suele dividirse en capítulos']],
  regla:'Cuento y novela comparten narrador, personajes, espacio, tiempo y acción.',
  ojo:'El narrador es la voz que cuenta la historia. No es lo mismo que el autor.',
  ahora:'Pregúntate quién lo cuenta, quién participa, dónde, cuándo y qué problema hay.'},
 instrucciones:{
  tabla:[['Parte','Pregunta que responde'],['Objetivo','¿Qué voy a conseguir?'],['Materiales','¿Qué necesito y cuánto?'],['Pasos','¿Qué hago y en qué orden?']],
  regla:'Un paso, una acción. Elige imperativo o infinitivo y mantenlo hasta el final.',
  ojo:'Si un paso usa algo que no está en la lista de materiales, falta información.',
  ahora:'Imagina que la persona que lee no puede preguntarte nada. ¿Sabría hacerlo?'},
 'formas-verbales':{
  tabla:[['Forma','Ejemplos'],['Personal simple','salgo, salimos, saldrán'],['Personal compuesta','he salido, habían salido'],['Infinitivo','salir'],['Gerundio','saliendo'],['Participio','salido']],
  regla:'Una forma compuesta es haber conjugado más un participio.',
  ojo:'Detrás de haber, el participio no cambia. Decimos «ellas han salido» y no «ellas han salidas».',
  ahora:'Prueba a poner «yo» o «ellos» delante. Si no encaja, es una forma no personal.'},
 'formacion-verbos':{
  tabla:[['Base','Clase','Verbo'],['cepillo','sustantivo','cepillar'],['noche','sustantivo','anochecer'],['gordo','adjetivo','engordar']],
  regla:'La base pierde a veces su vocal final cuando se añade la terminación.',
  ojo:'Al formar el verbo puede cambiar una letra para mantener el sonido. De «blanco» sale «blanquear».',
  ahora:'Busca la base y di qué transformación o acción expresa el verbo.'},
 'encuentros-vocalicos':{
  tabla:[['Encuentro','Sílabas','Ejemplo'],['Diptongo','Dos vocales juntas','pei-ne'],['Hiato','Dos vocales separadas','le-ón'],['Triptongo','Tres vocales juntas','a-ve-ri-guáis']],
  regla:'Si una i o una u tónica va junto a una a, e u o, hay hiato y siempre lleva tilde.',
  ojo:'La tilde no siempre separa. En «camión» la tilde está en la o y el diptongo se mantiene.',
  ahora:'Separa primero la palabra en sílabas y mira después cuántas vocales comparten sílaba.'},
 leyendas:{
  tabla:[['Parte posible','Parte fantástica'],['Un lugar que existe','Un origen mágico'],['Una costumbre del pueblo','Un ser imposible'],['Una persona del pasado','Un hecho extraordinario']],
  regla:'Una leyenda une un lugar, una persona o una costumbre con un suceso extraordinario.',
  ojo:'Que el lugar exista no significa que ocurriera todo lo que cuenta la leyenda.',
  ahora:'Al leer cada leyenda, señala qué intenta explicar y qué detalle es imposible.'}
}

function Len5Hoja(id,t={}){
 const a=Len5Apuntes[id],[cabecera,...filas]=a.tabla
 const ejemplo=a.ejemplo?'<ol>'+a.ejemplo.map(x=>'<li>'+x+'</li>').join('')+'</ol>':'<p>'+t.ejemplo+'</p>'
 return '<div class="lhojateoria" data-apuntes="'+id+'"><p>'+(a.idea??t.teoria)+'</p>'+
  '<table><thead><tr>'+cabecera.map(x=>x?'<th scope="col">'+x+'</th>':'<td></td>').join('')+'</tr></thead><tbody>'+
  filas.map(f=>'<tr>'+f.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+
  '<p class="lregla"><b>Regla.</b> '+a.regla+'</p><h4>Ejemplo resuelto</h4>'+ejemplo+
  '<p class="lojo"><b>¡Ojo!</b> '+a.ojo+'</p><p class="lahora"><b>Ahora tú.</b> '+a.ahora+'</p></div>'
}
// Actividades sin pestaña «Aprende»: la hoja se abre y se cierra sin tocar el ejercicio.
const Len5HojaPlegada=id=>'<details class="lapuntes"><summary>Apuntes</summary>'+Len5Hoja(id)+'</details>'
const Len5Postit=id=>'<p class="lpostit"><b>Recuerda.</b> '+Len5Apuntes[id].regla+'</p>'
