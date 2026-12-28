const Len5Recetas=[
 {nombre:'El farol de las luciérnagas',meta:'Ilumina el sendero de Tilo.',pasos:[[1,3],[0,2],[2,1],[5,1]],hueco:1,final:7,efecto:'El farol despliega las alas y guía a Tilo hasta el puente.'},
 {nombre:'La pluma de los ecos',meta:'Recupera las palabras perdidas del bosque.',pasos:[[3,2],[1,1],[0,3],[5,2]],hueco:2,final:6,efecto:'La pluma escribe la última frase de la leyenda.'},
 {nombre:'La estrella del norte',meta:'Encuentra el camino de vuelta a la biblioteca.',pasos:[[0,1],[2,3],[3,2],[1,2],[5,3]],hueco:3,final:2,efecto:'Una estrella se eleva sobre los árboles y señala el norte.'}
]
const Len5Piezas=[['pétalo de luna','pétalos de luna'],['gota de rocío mágico','gotas de rocío mágico'],['cristal de estrella','cristales de estrella'],['hoja luminosa','hojas luminosas'],['cuenco','cuencos'],['giro de varita','giros de varita']]
const Len5Bosque=[{
 id:'instrucciones',titulo:'El taller del alquimista',fondo:'alquimia',destino:'El claro del bosque',experimento:Len5Alquimia,
 teoria:'Un texto instructivo explica cómo conseguir un resultado. Empieza por el objetivo, enumera los materiales y ordena las acciones. Indica cantidades y evita palabras imprecisas como «eso». Usa conectores como «primero», «después» y «por último».',
 ejemplo:'Objetivo: encender un farol mágico. Materiales: un cuenco, un cristal de estrella y una varita. Primero, coloca el cristal en el cuenco. A continuación, toca el cristal con la varita. «Coloca» y «toca» son imperativos. También puedes redactar los pasos en infinitivo: «Colocar» y «tocar».',
 mision:'Inventa un objeto mágico para ayudar a Tilo. Escribe su nombre, para qué sirve, la lista de materiales imaginarios y tres pasos numerados. Mantén el mismo estilo verbal.',
 revision:['¿Aparecen todos los objetos que uso y sus cantidades?','¿Se puede seguir el orden sin tener que adivinar un paso?','¿He usado verbos precisos y el mismo estilo en los tres pasos?'],
 modelo:'El mapa invisible permite encontrar la estación. Materiales: un cuenco, dos hojas luminosas y una varita. 1. Primero, pon una hoja en el cuenco. 2. Después, coloca la otra encima. 3. Por último, da dos giros con la varita para revelar el camino.',
 retos:[
 ['Propósito','¿Qué texto indica cómo hacer algo?',['Una descripción del farol.','Una guía para montar el farol.','Un cuento sobre su dueño.'],1,'Busca el texto que te permite repetir una tarea.','La guía explica un procedimiento.'],
 ['Materiales','¿Qué línea pertenece a una lista de materiales?',['El farol ilumina el camino.','Coloca el cuenco en la mesa.','Un cuenco y tres pétalos de luna.'],2,'Busca los objetos y sus cantidades.','La lista permite preparar lo necesario antes de empezar.'],
 ['Precisión','¿Qué paso permite repetir la acción sin dudas?',['Añade dos hojas luminosas al cuenco.','Echa unas cuantas.','Pon eso allí.'],0,'Comprueba qué se añade, cuánto y dónde.','Se nombran el objeto, la cantidad y el destino.'],
 ['Conectores','«Primero, abre el libro. ___, busca el mapa. Por último, cierra el libro».',['Antes de empezar','Después','Ayer'],1,'Falta un conector para el paso intermedio.','Después indica qué acción sigue a la primera.'],
 ['Infinitivo','¿Qué pareja mantiene ambos verbos en infinitivo?',['Abrir y coloca','Abre y coloca','Abrir y colocar'],2,'Busca las terminaciones -ar, -er o -ir.','Abrir y colocar nombran las acciones en infinitivo.'],
 ['Imperativo','Convierte «Girar la varita» en una instrucción para alguien a quien tuteas.',['Gira la varita.','Giré la varita.','Girarás la varita.'],0,'Usa una orden directa.','Gira es imperativo. Giré expresa pasado y girarás, futuro.'],
 ['Paso perdido','«Abre el estuche. […] Escribe con la pluma que acabas de sacar». ¿Qué falta?',['Guarda la pluma.','Saca la pluma del estuche.','Borra el dibujo.'],1,'Busca qué acción da por hecha la última frase.','Para escribir con esa pluma, antes tienes que sacarla.'],
 ['Revisión','Tienes dos cristales. El primer paso usa uno y el segundo pide otros dos. ¿Qué sucede?',['Sobra un cristal.','Hay suficientes.','Falta un cristal.'],2,'Compara las cantidades de los dos pasos con el inventario.','Se necesitan tres en total y solo hay dos.'],
 ['Reto final','¿Qué secuencia permite guardar una estrella en una caja cerrada?',['Abre la caja, mete la estrella y cierra la caja.','Cierra la caja, mete la estrella y abre la caja.','Mete la estrella, cierra la caja y ábrela.'],0,'Piensa qué debe ocurrir antes de colocar la estrella.','Cada paso deja la caja lista para la acción siguiente.']]
}]

