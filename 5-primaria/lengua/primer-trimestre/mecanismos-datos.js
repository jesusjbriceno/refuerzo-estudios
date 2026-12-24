const Len5Verbos=['cantar','bailar','viajar','comer','beber','aprender','vivir','subir','escribir']
const Len5Tiempos=['Presente','Pretérito imperfecto','Pretérito perfecto simple','Futuro simple']
const Len5Modelos={
 ar:['o as a amos áis an','aba abas aba ábamos abais aban','é aste ó amos asteis aron'],
 er:['o es e emos éis en','ía ías ía íamos íais ían','í iste ió imos isteis ieron'],
 ir:['o es e imos ís en','ía ías ía íamos íais ían','í iste ió imos isteis ieron']
}
const Len5Afijos=[
 ['des-','hacer','deshacer','Desmontar algo que se había hecho.'],
 ['re-','leer','releer','Leer de nuevo.'],
 ['in-','visible','invisible','Que no se puede ver.'],
 ['pre-','historia','prehistoria','Periodo anterior a los primeros documentos escritos.'],
 ['des-','atar','desatar','Soltar lo que estaba atado.'],
 ['re-','utilizar','reutilizar','Volver a utilizar algo.'],
 ['in-','justo','injusto','Que no es justo.'],
 ['pre-','calentar','precalentar','Calentar antes de usar.'],
 ['-ero','jardín','jardinero','Persona que cuida jardines. La base pierde la tilde al cambiar el acento.'],
 ['-ista','piano','pianista','Persona que toca el piano. Se quita la o final de piano.'],
 ['-ería','libro','librería','Tienda de libros. Se quita la o de libro.'],
 ['-ito','gato','gatito','Gato pequeño. Se quita la o final de gato.'],
 ['-ero','reloj','relojero','Persona que repara o fabrica relojes.'],
 ['-ista','violín','violinista','Persona que toca el violín. La base pierde la tilde.'],
 ['-ería','zapato','zapatería','Tienda de zapatos. Se quita la o final.'],
 ['-ito','perro','perrito','Perro pequeño. Se quita la o final.']
]
const Len5Familias=[
 ['pan',['panadero','panadería','panecillo','empanar'],['pantera','harina'],'Harina se relaciona con el pan, pero no comparte su raíz. Pantera solo empieza igual.'],
 ['flor',['florero','florista','florecer','floral'],['jardín','flota'],'Jardín está relacionado por el tema. Flota se parece en el sonido. Ninguna procede de flor.'],
 ['libro',['librero','librería','librito','libraco'],['libre','página'],'Libre se parece, pero tiene otro origen. Página nombra una parte del libro.'],
 ['mar',['marino','marítimo','marinero','submarino'],['martes','ola'],'Martes comienza por mar, pero no pertenece a esta familia. Ola se relaciona por su significado.']
]
Len5Pueblo.push({
 id:'verbos',titulo:'El relojero del tiempo',fondo:'relojero',experimento:Len5Reloj,
 teoria:'El verbo expresa acciones, estados o procesos. El infinitivo da nombre al verbo. En los regulares, quita -ar, -er o -ir para obtener la raíz. La desinencia aporta información sobre quién participa, cuántos son, el tiempo y el modo.',
 ejemplo:'Nosotros saltábamos. El infinitivo es saltar, de la primera conjugación. La raíz es salt- y la desinencia -ábamos. Es primera persona del plural, pretérito imperfecto de indicativo. Imagina una costumbre de antes.',
 mision:'Describe la estación con tres frases. Cuenta qué hacíais antes, qué hacéis ahora y qué haréis mañana. Mantén la primera persona del plural.',
 revision:['¿He mantenido el sujeto nosotros o nosotras?','¿He distinguido antes, ahora y mañana?','¿He comprobado las tildes al conjugar?'],
 modelo:'Antes viajábamos en tren. Ahora viajamos en autobús. Mañana viajaremos en bicicleta.',
 retos:[
 ['Infinitivo','¿Qué infinitivo corresponde a «aprendieron»?',['aprender','aprendiz','aprendido'],0,'Busca el nombre del verbo terminado en -er.','Aprendieron es una forma de aprender.'],
 ['Conjugación','¿Cuál pertenece a la tercera conjugación?',['beber','subir','bailar'],1,'Fíjate en las dos últimas letras.','Los verbos en -ir pertenecen a la tercera conjugación.'],
 ['Raíz','¿Qué parte comparten cantar, cantabas y cantaremos?',['canta-','can-','cant-'],2,'Quita -ar del infinitivo.','La raíz cant- aporta el significado común a esas formas.'],
 ['Desinencia','En «comíamos», ¿qué queda al quitar la raíz com-?',['-íamos','-amos','-mos'],0,'Conserva la vocal que lleva tilde.','-íamos indica primera persona del plural del imperfecto de indicativo.'],
 ['Persona y número','«Vosotras escribís». ¿Quién realiza la acción?',['Primera persona plural','Segunda persona plural','Tercera persona singular'],1,'El hablante se dirige a varias personas.','Vosotras es la segunda persona del plural.'],
 ['Dos pasados','¿Qué forma expresa una costumbre de antes?',['Mañana subiré al tren.','Ayer subí una vez.','De pequeño subía cada día.'],2,'Localiza la acción repetida en el pasado.','Subía está en imperfecto. Subí expresa aquí un hecho terminado.'],
 ['Una pista temporal','En «Ayer cantamos en la plaza», ¿qué aclara el tiempo de cantamos?',['Ayer','Plaza','En'],0,'La forma también aparece en «Hoy cantamos».','Cantamos coincide en presente y perfecto simple. Ayer sitúa la acción en el pasado.'],
 ['Concordancia','Completa «Mañana tú y yo ___ al pueblo».',['viajarás','viajaremos','viajaron'],1,'Tú y yo equivale a nosotros o nosotras.','Viajaremos concuerda con el sujeto y expresa futuro.'],
 ['Reto final','Transforma «Ella bebe agua» en segunda persona del plural del imperfecto.',['Vosotros bebéis agua.','Ellas bebían agua.','Vosotras bebíais agua.'],2,'Busca un pasado que encaje con vosotros o vosotras.','Bebíais combina la raíz beb- y la desinencia -íais.']]
},{
 id:'formacion-palabras',titulo:'La fábrica de palabras',fondo:'fabrica',experimento:Len5Fabrica,
 teoria:'Una palabra primitiva sirve de punto de partida. Para formar una derivada podemos añadir un prefijo delante de la base o un sufijo detrás. A veces la base cambia. Las palabras de una familia léxica comparten una raíz y una relación de significado.',
 ejemplo:'Releer significa leer otra vez. En librería, el sufijo -ería se añade a libr- y nombra una tienda. Libro, librero y librería pertenecen a la misma familia. Página tiene relación con el tema, pero otra raíz.',
 mision:'Cuenta en dos frases qué pasó en una tienda del pueblo. Usa dos palabras de una misma familia y un verbo con el prefijo re-. Explica qué acción se repite.',
 revision:['¿Las dos palabras comparten raíz y significado relacionado?','¿He escrito el prefijo unido a la base?','¿Se entiende qué hice otra vez?'],
 modelo:'En la librería encontré un libro de aventuras. Lo releí en el tren porque me encantó. Releer significa volver a leer.',
 retos:[
 ['Palabra primitiva','¿De cuál se ha formado relojero?',['hora','reloj','relojería'],1,'Busca la base que queda antes de -ero.','Reloj es la palabra de partida. Relojero es una derivada.'],
 ['Prefijos','¿Qué significa reutilizar?',['Usar por primera vez','Dejar de usar','Volver a usar'],2,'Piensa en el significado de releer.','En este caso re- expresa repetición.'],
 ['Significado','¿Qué palabra expresa lo contrario de visible?',['invisible','visibilidad','visión'],0,'Busca el prefijo que indica negación.','In- niega la cualidad de visible.'],
 ['Antes de empezar','¿Qué significa pre- en precalentar?',['Muy poco','Antes','Otra vez'],1,'Piensa en lo que hacemos antes de meter el pan en el horno.','Pre- expresa anterioridad.'],
 ['Sufijos','¿Qué pieza transforma reloj en el nombre de quien lo repara?',['-ito','re-','-ero'],2,'Necesitas añadir algo al final.','Reloj más -ero forma relojero.'],
 ['Cambio en la base','Elige la forma correcta para una tienda de zapatos.',['zapatería','zapatoería','zapatotería'],0,'La o final desaparece al añadir -ería.','Zapat- y -ería forman zapatería.'],
 ['Intrusa','¿Cuál no pertenece a la familia de pan?',['panadero','pantera','panecillo'],1,'Parecerse al principio no basta.','Pantera no procede de pan ni comparte su significado.'],
 ['Familias y temas','¿Qué pareja comparte raíz y relación de significado?',['mar y ola','tren y andén','flor y florista'],2,'Busca una palabra formada a partir de la otra.','Florista deriva de flor. Las otras parejas solo están relacionadas por el tema.'],
 ['Reto final','En «Desaté el lazo del paquetito», ¿qué dos piezas cambian el significado de las bases?',['des- + -ito','re- + -ero','in- + -ista'],0,'Una pieza invierte la acción y la otra indica tamaño pequeño.','Des- invierte la acción de atar. -ito forma el diminutivo de paquete.']]
})



