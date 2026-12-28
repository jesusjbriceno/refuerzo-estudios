const Len5Silabas=[['pla-ne-ta',1],['ro-bot',1],['má-qui-na',0],['an-te-na',1],['te-lé-fo-no',1],['cris-tal',1],['bos-que',0],['jar-dín',1],['co-mu-ni-ca-ción',4],['pá-ja-ro',0],['a-mi-go',1],['he-li-cóp-te-ro',2]]
const Len5Mensajes=[
 ['Enunciativa','Informar','La nave llega hoy.','El tren sale ahora.'],
 ['Interrogativa','Preguntar','¿La nave llega hoy?','¿El tren sale ahora?'],
 ['Exclamativa','Expresar emoción','¡Qué bonita es la nave!','¡Qué rápido va el tren!'],
 ['Exhortativa','Pedir u ordenar','Abre la puerta de la nave.','Sube al tren.'],
 ['Desiderativa','Expresar un deseo','Ojalá llegue la nave.','Ojalá salga el tren.'],
 ['Dubitativa','Expresar duda','Quizá llegue la nave.','Tal vez salga el tren.']]
const Len5Escenas=[
 ['Aplausos','La actriz de la izquierda aplaude al terminar la obra.','¡Bravo!','Felicita al reparto.'],
 ['Sorpresa','El actor del centro abre los ojos al ver volar un libro.','¡Oh!','Muestra asombro.'],
 ['Alivio','El actor de la derecha se seca la frente. Ha logrado escapar.','¡Uf!','Expresa alivio.'],
 ['Cansancio','Tras subir cien escalones, el actor se sienta sin aliento.','¡Uf!','Expresa agotamiento.'],
 ['Dolor','La actriz se da un golpe en el codo.','¡Ay!','Reacciona al dolor.'],
 ['Llamada','Un actor quiere avisar a su compañero antes de que salga.','¡Eh!','Llama su atención.']]
Len5Talleres.push({
 id:'enunciados',titulo:'La central de comunicaciones',fondo:'central',
 teoria:'Un enunciado comunica una idea completa en una situación. Puede ser oracional, como «La nave despega», o no oracional, como «¡Atención!». Para descubrir la intención, fíjate en las palabras, los signos y el tono.',
 ejemplo:'«Cierras la puerta» informa. «¿Cierras la puerta?» puede preguntar o pedir algo con cortesía. «Cierra la puerta» da una orden. El contexto ayuda a decidir.',
 mision:'Desde la central, informa de la llegada de un tren. Después pregunta por su hora de salida y expresa un deseo sobre el viaje.',
 revision:['¿He escrito tres mensajes?','¿He usado los dos signos de interrogación?','¿Se distingue el deseo de la información?'],
 modelo:'El tren acaba de llegar. ¿A qué hora sale? Ojalá encontremos sitio junto a la ventana.',
 retos:[
 ['Señal breve','¿Cuál comunica algo sin formar una oración?',['El tren frena.','¡Silencio!','¿Vienes?'],1,'Busca el aviso sin verbo.','«¡Silencio!» pide que dejemos de hablar sin usar un verbo.'],
 ['Detecta el verbo','En «La antena recibe señales», ¿qué palabra cambia al contar lo que pasó ayer?',['antena','señales','recibe'],2,'Prueba a empezar con «Ayer la antena…».','Recibe pasa a recibió. Es el verbo.'],
 ...Len5Mensajes.map(([tipo,fin,frase],j)=>{
 const ops=[tipo,Len5Mensajes[(j+1)%6][0],Len5Mensajes[(j+3)%6][0]]
 const pos=[2,0,1,0,2,1][j]
 ops.splice(pos,0,ops.shift())
 return ['Intención del mensaje','¿Qué modalidad predomina en «'+frase+'»?',ops,pos,'Piensa en el propósito de quien habla. ¿Qué palabras te dan una pista?',fin+' es la función principal de este mensaje. Su modalidad es '+tipo.toLowerCase()+'.']
 }),
 ['Reto final','¿Qué mensaje da una orden aunque lleve signos de exclamación?',['¡Qué frío hace!','¡Cierra la escotilla!','¡Qué sorpresa!'],1,'Busca una acción que deba realizar el receptor.','«Cierra» pide actuar. Los signos dan énfasis a la exhortación.']]
},{
 id:'interjecciones',titulo:'El teatro de las emociones',fondo:'teatro',
 teoria:'Una interjección puede expresar una reacción o llamar a alguien. Las propias, como «¡ay!» y «¡eh!», funcionan como interjecciones. Las impropias proceden de otras clases de palabras, como «¡bravo!» o «¡cuidado!».',
 ejemplo:'En «Me pica un ojo», ojo es un sustantivo. En «¡Ojo!», funciona como una interjección que avisa de un peligro. Un gesto o el tono pueden cambiar la interpretación.',
 mision:'Escribe un diálogo de dos líneas. Alguien ve que una caja va a caer y avisa. La otra persona consigue sujetarla y expresa alivio.',
 revision:['¿Hay una interjección en cada intervención?','¿He abierto y cerrado las exclamaciones?','¿Se entiende cómo se siente cada personaje?'],
 modelo:'—¡Cuidado! La caja se mueve.\n—¡Uf! La he sujetado a tiempo.',
 retos:[
 ['En escena','Te golpeas un dedo. ¿Qué reacción expresa dolor?',['¡Ay!','¡Bravo!','¡Hola!'],0,'Piensa en una reacción espontánea al golpe.','«¡Ay!» expresa dolor en esta situación.'],
 ['Aplausos','¿Qué dirías para felicitar a la actriz?',['¡Bah!','¡Eh!','¡Bravo!'],2,'Imagina que aplaudes.','«¡Bravo!» expresa aprobación.'],
 ['Una llamada','Un amigo se aleja. ¿Cómo llamarías su atención?',['¡Uf!','¡Eh!','¡Ay!'],1,'Necesitas que se vuelva hacia ti.','«¡Eh!» sirve para llamar a alguien.'],
 ['El gesto','«¡Uf! Por fin he encontrado las llaves». ¿Qué expresa?',['Alivio','Desprecio','Dolor'],0,'La búsqueda ha terminado bien.','«Por fin» señala que la preocupación ha pasado.'],
 ['Signos','¿Qué intervención está bien escrita?',['Ay!','¡Ay!.','¡Ay!'],2,'Usa el signo de apertura y el de cierre sin añadir punto.','El signo de cierre ya termina el enunciado.'],
 ['Interjección propia','Elige la interjección propia.',['¡Cuidado!','¡Oh!','¡Bravo!'],1,'Las otras pueden funcionar como sustantivo o adjetivo.','«¡Oh!» es propia. Compara «el cuidado» y «un perro bravo».'],
 ['Reto final','¿Dónde funciona «cuidado» como interjección?',['¡Cuidado! Viene una bici.','Necesita cuidado.','Camina con cuidado.'],0,'Busca una advertencia independiente.','El aviso tiene sentido por sí solo. En las otras frases es un sustantivo.']]
},{
 id:'silaba-tonica',titulo:'El generador de sílabas',fondo:'generador',
 teoria:'Una sílaba es un grupo de sonidos que pronunciamos en un golpe de voz. En palabras como «ventana», una sílaba destaca. Es la tónica. Las demás son átonas. Esa fuerza es el acento prosódico. La tilde es el signo escrito que solo aparece cuando lo exigen las reglas.',
 ejemplo:'Di ven-TA-na y PÁ-gi-na. En «ventana» destaca «ta» sin tilde. En «página» destaca «pá» y sí lleva tilde.',
 mision:'Inventa una frase con «robot» y «máquina». Separa las dos palabras en sílabas y escribe en mayúsculas solo la tónica de cada una.',
 revision:['¿He separado los golpes de voz?','¿Destaca una sola sílaba por palabra?','¿He mantenido la tilde en la mayúscula?'],
 modelo:'El robot reparó la máquina. ro-BOT y MÁ-qui-na.',
 retos:[
 ['Separación','¿Cómo se divide «antena»?',['ant-e-na','an-te-na','a-nten-a'],1,'Pronuncia tres golpes de voz. La primera sílaba termina en n.','La división es an-te-na.'],
 ['Intensidad','¿Cuál es la tónica de «planeta»?',['pla','ne','ta'],1,'Prueba a decir «el planeta azul» con naturalidad.','En pla-NE-ta destaca la penúltima sílaba.'],
 ['Sin fuerza','¿Qué sílaba es átona en «bosque»?',['bos','Las dos','que'],2,'La primera sílaba suena con más fuerza.','En BOS-que la segunda sílaba es átona.'],
 ['Sin tilde','¿Qué palabra tiene sílaba tónica sin llevar tilde?',['robot','árbol','jardín'],0,'Busca la palabra sin signo sobre una vocal.','En ro-BOT destaca la última sílaba aunque no se escriba tilde.'],
 ['Cuenta los golpes','¿Cuántas sílabas tiene «teléfono»?',['Tres','Cuatro','Cinco'],1,'La sílaba con tilde es la segunda.','Se divide en te-lé-fo-no.'],
 ['Cambia el sentido','En «Ayer Vera cantó», ¿qué sílaba destaca en «cantó»?',['can','Las dos','tó'],2,'Compara «yo canto» con «ella cantó».','En can-TÓ la tilde señala la sílaba final.'],
 ['Reto final','¿Qué pareja tiene la tónica en la primera sílaba de ambas palabras?',['máquina y bosque','planeta y cristal','jardín y pájaro'],0,'Pronuncia cada pareja sin cambiar la fuerza natural.','MÁ-qui-na y BOS-que empiezan con una tónica. Solo la primera lleva tilde.']]
})

function Len5Experimentar(c,id){
 const q=s=>c.querySelector(s)
 function selector(label,items){
   const el=document.createElement('label')
   el.textContent=label
   const sel=document.createElement('select')
   items.forEach(item=>sel.add(new Option(item)))
   el.append(sel);c.append(el);return sel
 }
 const salida=document.createElement('div')
 salida.className='lresultado';salida.setAttribute('role','status')
 if(id==='enunciados'){
   const tema=selector('Transmisión',['Nave','Tren'])
   const intencion=selector('Quiero…',Len5Mensajes.map(m=>m[1]))
   const actualizar=()=>{
     const [tipo,fin,...frases]=Len5Mensajes[intencion.selectedIndex]
     salida.innerHTML='<strong>'+frases[tema.selectedIndex]+'</strong><p>'+tipo+' · '+fin+'</p>Prueba a leer el mensaje con la entonación adecuada.'
   }
   c.append(salida);tema.onchange=intencion.onchange=actualizar;actualizar()
 }else if(id==='interjecciones'){
   const escena=selector('Elige una escena',Len5Escenas.map(e=>e[0]))
   const gesto=document.createElement('p'),opciones=document.createElement('div')
   c.append(gesto,opciones,salida)
   escena.onchange=()=>{
     const [,texto,clave,razon]=Len5Escenas[escena.selectedIndex]
     gesto.textContent=texto;salida.textContent='¿Qué dirías en su lugar?';opciones.replaceChildren()
     for(const palabra of new Set(Len5Escenas.map(e=>e[2]))){
       const b=document.createElement('button');b.textContent=palabra
       b.onclick=()=>salida.textContent=palabra===clave?clave+' '+razon+' Represéntalo con un gesto.':palabra+' Prueba otra vez. Busca una expresión de '+Len5Escenas[escena.selectedIndex][0].toLowerCase()+'.'
       opciones.append(b)
     }
   };escena.onchange()
 }else{
   const palabra=selector('Palabra',Len5Silabas.map(([s])=>s.replaceAll('-','')))
   const piezas=document.createElement('div'),cadena=document.createElement('div')
   piezas.className='lpiezas';cadena.className='lcadena'
   c.append(salida,piezas,cadena)
   palabra.onchange=()=>{
     const [s,tonica]=Len5Silabas[palabra.selectedIndex],partes=s.split('-')
     salida.textContent='Reconstruye la palabra. Pulsa las piezas en orden.'
     piezas.replaceChildren();cadena.replaceChildren()
     let pos=0
     const indices=partes.map((_,j)=>j)
     for(let k=indices.length-1;k>0;k--){
       const r=Math.floor(Math.random()*(k+1))
       ;[indices[k],indices[r]]=[indices[r],indices[k]]
     }
     if(indices.every((v,k)=>v===k))indices.push(indices.shift())
     for(const j of indices){
       const b=document.createElement('button');b.textContent=partes[j];piezas.append(b)
       b.onclick=()=>{
         if(partes[j]!==partes[pos]){salida.textContent='Esa pieza va después. Observa qué letras faltan al principio.';return}
         b.disabled=true
         const pieza=document.createElement('button')
         pieza.textContent=partes[pos];pieza.disabled=true;cadena.append(pieza)
         const indice=pos++
         pieza.onclick=()=>{
           const ok=indice===tonica
           salida.textContent=ok?'¡Esa es la tónica! «'+partes[tonica]+'» destaca '+(/[áéíóú]/.test(s)?'y lleva tilde.':'sin llevar tilde.'):'Esa sílaba es átona. Pronuncia la palabra completa y vuelve a probar.'
           if(ok)pieza.classList.add('lenergia')
         }
         if(pos===partes.length){
           piezas.replaceChildren()
           salida.textContent='¡Palabra completa! Ahora pulsa la sílaba tónica.'
           for(const boton of cadena.children)boton.disabled=false
           cadena.firstChild.focus()
         }else{
           salida.textContent='Continúa con la siguiente sílaba.'
           q('.lpiezas button:enabled').focus()
         }
       }
     }
   };palabra.onchange()
 }
 c.insertAdjacentHTML('beforeend','<button class="lsig">Probar los retos</button>')
}

