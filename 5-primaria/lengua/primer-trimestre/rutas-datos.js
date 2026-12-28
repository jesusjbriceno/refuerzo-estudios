const Len5Rutas=[
 ['Campamento · Sílabas',15,79],['Refugio de las agudas',36,54],['Refugio de las llanas',61,29],
 ['Cumbre · Esdrújulas y sobresdrújulas',90,10],['Cueva · Preguntas y exclamaciones',85,42],['Puente · Compuestas',63,55]]
const Len5Banco=[...Len5Silabas,['ca-fé',1],['com-pás',1],['ár-bol',0],['lá-piz',0],['me-sa',0],['mú-si-ca',0],['dí-me-lo',0],['cuén-ta-me-lo',0],['ex-plí-ca-se-lo',1],['de-vuél-ve-me-lo',1],['sá-ca-te-lo',0],['re-loj',1]]
const Len5Extras=[
 [
 ['¿___ sale el tren?',['Cuando','Cuándo'],1,'Se pregunta directamente por la hora.'],
 ['No sé ___ vive Vera.',['dónde','donde'],0,'Es una pregunta indirecta sobre el lugar.'],
 ['¡___ alto está el refugio!',['Que','Qué'],1,'Qué expresa intensidad en una exclamación.'],
 ['Avísame ___ llegues.',['cuando','cuándo'],0,'Cuando une dos acciones en el tiempo.'],
 ['¡Mira ___ llega el tren!',['qué','que'],1,'Los signos por sí solos no deciden la tilde. Aquí que une las dos partes del aviso.']
 ],[
 ['Une balón y cesto.',['balóncesto','baloncesto'],1,'La nueva palabra es llana y termina en vocal. La primera parte pierde la tilde.'],
 ['Une diez y seis en una sola palabra.',['dieciséis','dieciseis'],0,'Dieciséis es aguda terminada en s. La tilde recae en la vocal abierta del diptongo.'],
 ['Combina teórico y práctico con guion.',['teorico-práctico','teórico-práctico'],1,'Con guion, cada elemento conserva su acentuación.'],
 ['Añade -mente a fácil.',['fácilmente','facilmente'],0,'Los adverbios en -mente conservan la tilde del adjetivo de partida.'],
 ['Añade -mente a alegre.',['alegrémente','alegremente'],1,'Alegre no lleva tilde y alegremente tampoco.']
 ]]
const Len5Cuartos=[
 ['Biblioteca',33,46,'Cuento y novela','El cuento suele centrarse en un conflicto y pocos personajes. Una novela suele desarrollar más episodios y puede entrelazar varias tramas. Son tendencias, no reglas sobre el número de páginas.'],
 ['Teatro',64,47,'Personajes','Vera protagoniza la búsqueda. Leo es secundario porque la ayuda a descubrir una pista. Un personaje secundario puede cambiar el rumbo del relato.'],
 ['Desván',52,19,'Tiempo y espacio','La acción ocurre al anochecer, en la estación del pueblo. El tiempo indica cuándo sucede y el espacio señala dónde.'],
 ['Escritorio',27,77,'Narrador y estructura','Una voz externa cuenta lo que hace Vera. El planteamiento presenta la situación, el nudo desarrolla la dificultad y el desenlace muestra cómo se resuelve. Prueba a contarla empezando por «Yo».'],
 ['Salón',65,78,'Tema y argumento','El tema es la cooperación. El argumento cuenta los hechos concretos. Vera intenta recuperar un billete y Leo la ayuda a encontrarlo con una linterna.']]
Len5Pueblo.push({
 id:'acentuacion',titulo:'La montaña de las tildes',fondo:'montana',experimento:Len5Montana,
 teoria:'Cuenta desde el final. Si la tónica es la última, la palabra es aguda. Si es la penúltima, es llana. Si es la antepenúltima, es esdrújula. Si cae antes, es sobresdrújula. Las dos últimas siempre llevan tilde.',
 ejemplo:'En las palabras de esta ruta, las agudas llevan tilde si terminan en vocal, n o s. Las llanas siguen la regla inversa. Compara ra-TÓN y ver-DAD con CÉS-ped y SI-lla. En la cueva y el puente hay reglas especiales.',
 mision:'Cuenta una excursión en dos frases. Incluye una aguda con tilde, una llana sin tilde y una esdrújula. Explica las tres decisiones.',
 revision:['¿He localizado las tres tónicas?','¿He comprobado las terminaciones?','¿He justificado también la ausencia de tilde?'],
 modelo:'Subí al refugio con un mapa. Allí encontré una brújula. Subí es aguda acabada en vocal, mapa es llana acabada en vocal y brújula es esdrújula.',
 retos:[
 ['Campamento','¿Cuál es la tónica de «montaña»?',['mon','ta','ña'],1,'Di mon-ta-ña en voz alta.','La voz destaca la penúltima sílaba, ta.'],
 ['Primer refugio','¿Qué aguda está bien escrita?',['jardin','relój','café'],2,'Compara las letras finales.','Café acaba en vocal. Jardín necesita tilde y reloj no.'],
 ['Segundo refugio','¿Qué llana necesita tilde?',['lápiz','mesa','nube'],0,'Busca la terminación distinta de vocal, n o s.','Lápiz termina en z.'],
 ['Cumbre','¿Qué palabra es esdrújula?',['pared','música','nieve'],1,'Cuenta tres sílabas desde el final.','MÚ-si-ca tiene la tónica en la antepenúltima.'],
 ['Más allá de la cumbre','Clasifica «explícaselo».',['Aguda','Esdrújula','Sobresdrújula'],2,'Quedan tres sílabas después de plí.','Ex-PLÍ-ca-se-lo lleva la tónica antes de la antepenúltima.'],
 ['Cueva','Elige la pregunta indirecta bien escrita.',['No sé quién llamó.','No sé quien llamó.','No se quién llamó.'],0,'Se pregunta por la identidad de alguien.','Quién lleva tilde interrogativa. Sé es una forma del verbo saber.'],
 ['Cueva','¿Qué exclamación está bien escrita?',['¡Que bonito!','¡Qué bonito!','¡Qué boníto!'],1,'La primera palabra intensifica la cualidad.','Qué tiene valor exclamativo. Bonito es llana terminada en vocal.'],
 ['Puente','Une punta y pie.',['puntapie','púntapie','puntapié'],2,'La fuerza recae al final.','Puntapié es aguda y termina en vocal.'],
 ['Reto final','¿Qué pareja está bien escrita?',['rápidamente y lentamente','rapidamente y lentamente','rápidamente y léntamente'],0,'Recupera los adjetivos rápida y lenta.','Cada adverbio en -mente conserva la acentuación de su adjetivo.']]
},{
 id:'cuento-novela',titulo:'La casa de las mil historias',fondo:'casa',experimento:Len5Casa,
 teoria:'El cuento y la novela son narraciones. El cuento suele concentrar la acción en un conflicto breve. La novela puede desarrollar varios conflictos, seguir a más personajes y mostrar cómo cambian. La extensión da una pista, pero no basta por sí sola.',
 ejemplo:'En un cuento, Vera encuentra una llave y abre el desván esa tarde. En una novela, seguiríamos también a los antiguos dueños de la llave y descubriríamos los secretos de varias generaciones.',
 mision:'Escribe un cuento breve con un problema y una solución. Puedes inspirarte en la casa. Añade después una idea para convertirlo en novela.',
 revision:['¿Se entiende quién cuenta la historia y quién la protagoniza?','¿He situado la acción en un lugar y un momento?','¿El final resuelve el conflicto?'],
 modelo:'Al amanecer, Leo oyó llorar a un gato en la estación. La puerta estaba cerrada. Llamó a la encargada y juntos lo rescataron. En una novela, Leo podría recorrer varios pueblos buscando a la familia del gato.',
 retos:[
 ['Biblioteca','Una única aventura breve con un conflicto central encaja mejor con…',['Un cuento','Un diccionario','Un diario de viaje de varios años'],0,'Busca una narración breve.','El cuento suele concentrarse en una acción principal.'],
 ['Biblioteca','¿Qué pista sugiere una novela?',['Tiene dibujos.','Entrelaza varias tramas a lo largo de generaciones.','Tiene un título.'],1,'Piensa en el desarrollo de los conflictos.','Una novela permite explorar varias tramas con amplitud.'],
 ['Escritorio','¿Dónde habla un narrador protagonista?',['Vera corrió.','Leo la vio salir.','Corrí para recuperar mi billete.'],2,'Busca la primera persona de quien vive la acción.','Corrí y mi indican que quien cuenta participa en la historia.'],
 ['Teatro','Vera busca un billete y Leo le presta una linterna. ¿Qué papel cumple Leo en esta búsqueda de Vera?',['Personaje secundario','Narrador siempre','Lugar de la acción'],0,'Ayuda a la protagonista.','Leo participa en la resolución sin protagonizar la búsqueda.'],
 ['Desván','En «Al anochecer llegaron al andén», ¿qué indica el espacio?',['Al anochecer','El andén','Llegaron'],1,'Pregunta dónde.','El andén indica el lugar. Al anochecer indica el tiempo.'],
 ['Salón','¿Cuál es un tema y no un resumen de hechos?',['Vera pierde el billete.','Leo busca una luz.','La cooperación.'],2,'El tema expresa una idea general.','La cooperación puede aparecer en muchas historias diferentes.'],
 ['Estructura','¿Dónde se desarrolla el conflicto?',['Nudo','Título','Desenlace'],0,'Es la parte en que se complica la acción.','En el nudo se desarrollan las dificultades del protagonista.'],
 ['Desenlace','Se ha perdido la llave del desván. ¿Qué final resuelve el problema?',['Anochecía.','La encontraron bajo la alfombra y abrieron la puerta.','Faltaba la llave.'],1,'Busca un cambio que permita entrar.','El hallazgo permite abrir la puerta y cierra el conflicto.'],
 ['Reto final','¿Cómo ampliarías un cuento para construir una novela?',['Aumentaría el tamaño de letra.','Repetiría el final.','Desarrollaría una segunda trama que afecte al protagonista.'],2,'Piensa en nuevos acontecimientos relacionados.','Una trama conectada puede enriquecer el conflicto y la evolución de los personajes.']]
})
