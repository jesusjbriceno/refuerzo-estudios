const Len5Pueblo=[
 {id:'comunicacion',titulo:'El teatro sin palabras',fondo:'mimo'},
 {id:'diario',titulo:'El diario del desván',fondo:'desvan'}
]
const Len5Gestos=[
 ['Vera levanta la mano y sonríe','Leo acaba de bajar del tren. Vera lo ve al otro lado de la plaza.','¿Qué podría decir Vera?',['¡Hola, Leo!','No conozco el camino.','¡Qué frío!'],0,'Piensa en el momento del encuentro.','Al llegar un amigo, levantar la mano puede ser un saludo. Al marcharse, el mismo gesto podría ser una despedida.'],
 ['Vera se lleva un dedo a los labios','Las marionetas van a revelar un secreto.','¿Qué pide Vera sin hablar?',['Que cantemos.','Que guardemos silencio.','Que salgamos corriendo.'],1,'Fíjate en el dedo junto a los labios.','Vera usa un gesto para pedir silencio. Es comunicación no verbal.'],
 ['Vera señala hacia un lado','Un viajero pregunta dónde está la taquilla. Vera dice «Por allí» y señala.','¿Qué recursos combina?',['Solo palabras escritas.','Solo un gesto.','Palabras habladas y un gesto.'],2,'Separa lo que oyes de lo que ves.','Las palabras son lenguaje verbal oral. El dedo indica la dirección sin palabras.'],
 ['Vera cruza los brazos y frunce el ceño','Vera dice «Estoy bien», pero parece preocupada.','¿Cómo responderías?',['¿Te apetece hablar o prefieres esperar?','Seguro que estás mintiendo.','Voy a contar a todos que estás enfadada.'],0,'Un gesto no demuestra cómo se siente alguien.','Preguntar con respeto permite aclarar el mensaje sin atribuirle una emoción.'],
 ['Leo sonríe y levanta el pulgar','Leo enseña una tarjeta que dice «Entrada válida» y levanta el pulgar.','¿Qué parte es lenguaje verbal escrito?',['El pulgar levantado.','Las palabras «Entrada válida».','La sonrisa.'],1,'Localiza lo que puedes leer en la tarjeta.','La tarjeta contiene palabras escritas. La sonrisa y el pulgar son gestos.'],
 ['Leo muestra la palma de la mano','En la puerta hay un dibujo de una cámara tachada, sin palabras. Leo levanta la palma.','¿Qué comunica el dibujo?',['Que regalan cámaras.','Que empieza una película.','Que no se permiten fotos.'],2,'¿Qué suele indicar una raya sobre un dibujo?','El símbolo de prohibición transmite un aviso sin palabras. El gesto de Leo lo refuerza.'],
 ['Leo encoge los hombros y abre las manos','Una compañera habla con un acento distinto. Otros se ríen y no la dejan terminar. Leo duda.','¿Qué puede hacer Leo para que todos participen?',['Imitar su acento.','Pedir que la escuchen y darle la palabra.','Hablar por ella sin preguntarle.'],1,'Busca una opción que permita a la compañera expresarse.','El acento no justifica la burla. Respetar su turno permite escuchar lo que quiere contar.'],
 ['Leo acerca una mano al oído','Por los altavoces se oye «El tren sale a las cinco». Leo acerca la mano al oído.','¿Qué tipo de mensaje emiten los altavoces?',['Verbal oral.','Verbal escrito.','Solo gestual.'],0,'Piensa en el anuncio, no en la reacción de Leo.','El aviso usa palabras habladas. La reacción de Leo es un gesto.']
]
function Len5UnidadDos(box,indice,volver,aprobar){
 const t=Len5Pueblo[indice],q=s=>box.querySelector(s)
 box.innerHTML=`<div class="lpage lm lcrea lu2"><article><button class="lsala">Plaza de la estación</button>
 <h2 tabindex="-1">${t.titulo}</h2><div class="lpaisaje ${t.fondo}"></div>${Len5HojaPlegada(t.id)}<div class="lguia"></div></article><section></section></div>`
 q('.lsala').onclick=volver;q('h2').focus()
 if(indice===1)return Len5Diario(box,aprobar)
 q('.lguia').innerHTML='<p>Las palabras habladas o escritas son lenguaje verbal. Un gesto, una mirada o un dibujo también pueden comunicar sin palabras. Observa el contexto antes de interpretar una señal.</p><details><summary>Prueba de mimo</summary>Saluda a alguien que llega y después despídete sin hablar. ¿Qué gesto has repetido? ¿Qué ha cambiado?</details>'
 const panel=q('section')
 let n=0
 function escena(){
   const [alt,situacion,pregunta,ops,clave,pista,razon]=Len5Gestos[n]
   panel.innerHTML=`<h3 tabindex="-1">Escena ${n+1} de 8</h3><div class="lactor" role="img" aria-label="${alt}" style="background-position:${n%4*100/3}% ${n>3?100:0}%"></div><p>${situacion}</p><strong>${pregunta}</strong>${ops.map(x=>'<button class="lop">'+x+'</button>').join('')}<p role="status"></p><button hidden class="lsig">${n===7?'Inventar una escena':'Otra escena'}</button>`
   const botones=panel.querySelectorAll('.lop'),sig=q('.lsig')
   botones.forEach((b,j)=>b.onclick=()=>{
     q('[role=status]').textContent=j===clave?razon:'Pista de Tilo. '+pista
     if(j!==clave)return
     botones.forEach(x=>x.disabled=true);b.classList.add('lacierto');sig.hidden=false;sig.focus()
     if(n===7)aprobar(t.id)
   })
   sig.onclick=()=>{
     if(++n<8)return escena()
     panel.innerHTML='<h3 tabindex="-1">Un mensaje, tres maneras</h3><p>Imagina que cambia el andén del tren. Anúncialo en voz alta, escribe un cartel y representa el cambio con un gesto.</p><details><summary>Comparar con un ejemplo</summary>«El tren saldrá del andén dos». En el cartel escribe «Salida por el andén 2». Para representarlo, señala el nuevo andén y levanta dos dedos. ¿Qué información se pierde sin palabras?</details><button>Regresar a la plaza</button>'
     q('section h3').focus();q('section button').onclick=volver
   }
   if(n)q('section h3').focus()
 }
 escena()
}

const Len5Paginas=[
 ['Guiada','Imagina que encuentras un billete diminuto en el desván. Completa las frases con tu propia aventura.',[['Hoy encontré','un billete dentro de…'],['Después','¿qué hiciste con él?'],['Me sentí','¿cómo y por qué?'],['Creo que','¿qué piensas del hallazgo?']]],
 ['Semiguiada','Mira la ilustración del desván. Un objeto esconde un recuerdo del viaje. Cuenta la historia desde tu punto de vista.',[['','¿Qué viste primero?'],['','¿Qué ocurrió después y cómo terminó?'],['','¿Qué sentiste y qué opinas ahora?']]],
 ['Libre','Inventa un día en el pueblo. Cuenta lo que viviste en primera persona y termina con una reflexión.',[['','Querido diario…']]]
]
function Len5Diario(box,aprobar){
 const q=s=>box.querySelector(s),panel=q('section'),guia=q('.lguia')
 const paginas=Len5Paginas.map(p=>({fecha:'12 de octubre',texto:p[2].map(()=>''),tema:0,sello:0,checks:[false,false,false,false]}))
 let k=0,hecho=false
 const colores=[['#fff1d2','#863916'],['#e3f4e8','#175849'],['#ebefff','#423276']]
 const criterios=['He indicado la fecha y escribo en primera persona.','He contado los hechos en orden.','Explico cómo me sentí y qué pienso.','He revisado las tildes y los signos de puntuación.']
 guia.innerHTML='<p>En un diario cuentas lo que te ha ocurrido y lo que piensas o sientes. Escribe como protagonista. «Primero», «después» y «al final» ayudan a seguir el orden.</p><details><summary>Leer una página de ejemplo</summary><p>14 de octubre</p>Hoy he subido al desván. Primero he oído un ruido y después he encontrado un gatito dentro de una maleta. Me he sentido aliviada porque creía que era un ratón. Creo que el gato buscaba un sitio caliente.</details><h3>Tu página</h3><canvas class="lhoja" role="img" aria-label="Vista de la página del diario"></canvas><button class="lexport">Descargar página PNG</button><p class="lexmsg" role="status"></p>'
 const canvas=q('.lhoja'),x=canvas.getContext('2d')
 function texto(){
   return paginas[k].texto.map((v,j)=>{
     if(!v.trim())return ''
     const prefix=Len5Paginas[k][2][j][0]
     const linea=(prefix?prefix+' ':'')+v.trim()
     return prefix&&!/[.!?…]$/.test(linea)?linea+'.':linea
   }).filter(Boolean).join('\n')
 }
 function dibujar(){
   const p=paginas[k],[papel,tinta]=colores[p.tema],lineas=[]
   x.font='36px Georgia'
   for(const parrafo of texto().split('\n')){
     let linea=''
     for(const palabra of parrafo.split(/\s+/)){
       let s=(linea+' '+palabra).trim()
       if(x.measureText(s).width>815&&linea){lineas.push(linea);s=palabra}
       linea=''
       for(const letra of s){
         if(x.measureText(linea+letra).width>815){lineas.push(linea);linea=''}
         linea+=letra
       }
     }
     lineas.push(linea)
   }
   canvas.width=1000;canvas.height=Math.max(850,330+lineas.length*56)
   x.fillStyle=papel;x.fillRect(0,0,1000,canvas.height);x.strokeStyle=tinta;x.lineWidth=4;x.strokeRect(22,22,956,canvas.height-44)
   x.fillStyle=tinta;x.font='bold 44px Georgia';x.fillText('Diario del desván',85,106)
   x.font='italic 34px Georgia';x.fillText(p.fecha.trim(),85,174,730)
   x.font='74px Georgia';x.fillText(['✦','☾','❀','♡'][p.sello],840,120)
   x.strokeStyle='#b8aa96';x.lineWidth=1;x.font='36px Georgia';x.fillStyle='#25243b'
   for(let j=0;j*56+270<canvas.height-55;j++){
     const y=j*56+260;x.fillText(lineas[j]||'',85,y)
     x.beginPath();x.moveTo(80,y+10);x.lineTo(920,y+10);x.stroke()
   }
   canvas.setAttribute('aria-label',p.fecha+' '+texto())
   q('.lexport').disabled=!texto();q('.lexmsg').textContent=''
 }
 q('.lexport').onclick=()=>{
   const a=document.createElement('a');a.download='diario-'+(k+1)+'.png';a.href=canvas.toDataURL('image/png');a.click()
 }
 function editar(){
   const p=paginas[k],[nombre,consigna,partes]=Len5Paginas[k]
   panel.innerHTML=`<nav aria-label="Tipo de escritura">${Len5Paginas.map(([n],j)=>'<button aria-pressed="'+(k===j)+'">'+n+'</button>').join('')}</nav><h3 tabindex="-1">Escritura ${nombre.toLowerCase()}</h3><p>${consigna}</p><small>Usa datos inventados. Conserva tus páginas descargándolas antes de salir del diario.</small>
   <label>Fecha de la historia<input class="lfecha" maxlength="38"></label>
   ${partes.map(([prefix,ayuda])=>'<label>'+(prefix||ayuda)+'<textarea rows="'+(k===2?8:2)+'" maxlength="'+[150,250,900][k]+'" placeholder="'+ayuda+'"></textarea></label>').join('')}
   <label>Papel<select><option>Ámbar</option><option>Menta</option><option>Lavanda</option></select></label>
   <label>Sello<select><option>Estrella</option><option>Luna</option><option>Flor</option><option>Corazón</option></select></label>
   <h4>Revisa tu página</h4>${criterios.map(t=>'<label><input type="checkbox"> '+t+'</label>').join('')}<button class="lrevisar">Terminar revisión</button><p class="lnota" role="status"></p>`
   const checks=panel.querySelectorAll('input[type=checkbox]')
   function cambio(){p.checks.fill(false);checks.forEach(b=>b.checked=false);q('.lnota').textContent='';dibujar()}
   panel.querySelectorAll('nav button').forEach((b,j)=>b.onclick=()=>{k=j;editar();q('section h3').focus()})
   q('.lfecha').value=p.fecha;q('.lfecha').oninput=e=>{p.fecha=e.target.value;cambio()}
   panel.querySelectorAll('textarea').forEach((a,j)=>{a.value=p.texto[j];a.oninput=()=>{p.texto[j]=a.value;cambio()}})
   panel.querySelectorAll('select').forEach((s,j)=>{const a=j?'sello':'tema';s.selectedIndex=p[a];s.onchange=()=>{p[a]=s.selectedIndex;dibujar()}})
   checks.forEach((b,j)=>{b.checked=p.checks[j];b.onchange=()=>{p.checks[j]=b.checked;q('.lnota').textContent=''}})
   q('.lrevisar').onclick=()=>{
     const msg=q('.lnota')
     if(!p.fecha.trim()||p.texto.some(s=>!s.trim())){msg.textContent='Completa la fecha y todos los espacios de esta página.';return}
     if(!p.checks.every(Boolean)){msg.textContent='Relee tu página y comprueba los cuatro puntos.';return}
     if(!hecho)aprobar('diario')
     hecho=true;msg.textContent='Autoevaluación completada. Puedes descargar tu página o probar otra modalidad.'
   }
   dibujar()
 }
 editar()
}
