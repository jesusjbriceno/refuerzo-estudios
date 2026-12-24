Len5Talleres.push({id:'comic',titulo:'El taller del dibujante',fondo:'dibujo'},{id:'radio',titulo:'La emisora del mañana',fondo:'emisora'})
async function Len5Comic(box,salir,aprobar){
 box.innerHTML=`<div class="lpage lm lcrea"><article><button class="lsala">Ciudad del mañana</button>
 <h2 tabindex="-1">El taller del dibujante</h2>
 ${Len5HojaPlegada('comic')}
 <p>Reto · Ordena la aventura de la llave. Después inventa otra y exporta tu tira antes de salir.</p>
 <div class="ltira"></div><button class="lcheck">Comprobar el orden</button><button class="lreset">Recuperar el reto</button><p role="status">Cargando ilustraciones…</p>
 </article><section><h3>Editar viñeta</h3><div class="lpreview"></div><div class="ltools"></div></section></div>`
 const q=s=>box.querySelector(s)
 q('.lsala').onclick=salir;q('h2').focus()
 const raiz=q('.lcrea'),art={}
 try{await Promise.all(Object.entries(Len5Arte).map(async([n,src])=>{const im=new Image();await new Promise((ok,fail)=>{im.onload=ok;im.onerror=fail;im.src=src});art[n]=im}))}
 catch{if(raiz.isConnected)q('[role=status]').textContent='No se han podido abrir las ilustraciones.';return}
 if(!raiz.isConnected)return
 const fondos=['manana','central','bosque','recuerdos']
 const inicial=()=>[
 [2,0,3,0,2,'¡La puerta se ha abierto!',2,1,1],
 [0,0,1,1,0,'¿Qué será eso que brilla?',0,0,0],
 [1,1,0,2,1,'¡Es una llave! Voy a probarla.',1,2,2]]
 let datos=inicial(),pos=0,libre=false,resuelto=false
 const tools=q('.ltools'),estado=q('[role=status]')
 const campos=[['Fondo','Azotea','Central','Bosque','Estación'],['Personaje','Vera','Leo','Ambos','Ninguno'],['Gesto','Saludo','Sorpresa','Preocupación','Alegría'],['Mensaje','Diálogo','Pensamiento','Cartela','Grito'],['Posición','Izquierda','Centro','Derecha'],['Texto'],['Objeto','Ninguno','Diario','Llave','Regadera','Billete','Flauta','Lupa','Estrella','Tinta'],['Sonido','Ninguno','¡CLIC!','¡ZAS!','¡PUM!'],['Lugar del objeto','Izquierda','Centro','Derecha']]
 const entradas=campos.map(([titulo,...ops],j)=>{
  const lab=document.createElement('label'),el=document.createElement(ops.length?'select':'textarea')
  lab.textContent=titulo;lab.append(el);tools.append(lab)
  if(ops.length)ops.forEach(x=>el.add(new Option(x)))
  else {el.maxLength=72;el.rows=2;lab.className='lancho'}
  el.oninput=()=>{datos[pos][j]=ops.length?el.selectedIndex:el.value;libre=true;dibujar()}
  return el
 })
 function pintar(canvas,d){
  const [f,p,g,m,l,txt,o,son,z]=d,x=canvas.getContext('2d')
  canvas.width=720;canvas.height=460
  x.drawImage(art[fondos[f]],0,0,720,460)
  function sprite(im,id,left,top,w){
   const a=im.width/4,b=im.height/2
   x.drawImage(im,(id%4)*a,Math.floor(id/4)*b,a,b,left,top,w,w)
  }
  if(p===2){sprite(art.actores,g,10,165,295);sprite(art.actores,4+g,415,165,295)}
  else if(p<2)sprite(art.actores,4*p+g,[6,207,408][l],154,306)
  if(o)sprite(art.objetos,o-1,[15,295,575][z],310,130)
  x.lineWidth=5;x.strokeStyle='#17182b';x.fillStyle=m===2?'#ffe9a8':'white'
  const ancla=p===2?l===2?560:160:[155,360,560][l]
  if(txt.trim()){
   x.beginPath()
   if(m===3){for(let j=0;j<48;j++){const a=j*Math.PI/24,k=j%2?1:.91;x.lineTo(360+350*k*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.35,84+79*k*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.35)}x.closePath()}
   else x.roundRect(24,12,672,124,m===2?3:44)
   x.fill();x.stroke()
   if(m===0){x.beginPath();x.moveTo(ancla-30,133);x.lineTo(ancla,174);x.lineTo(ancla+10,133);x.fill();x.stroke()}
   if(m===1)for(const r of [12,7]){x.beginPath();x.arc(ancla,187-r*3,r,0,Math.PI*2);x.fill();x.stroke()}
   x.fillStyle='#16162b';x.font='bold 30px Arial';x.textAlign='center'
   const lineas=['']
   for(const w of txt.trim().split(/\s+/)){
    const j=lineas.length-1, s=(lineas[j]+' '+w).trim()
    if(lineas[j]&&x.measureText(s).width>540&&j<2)lineas.push(w)
    else lineas[j]=s
   }
   lineas.forEach((s,j)=>x.fillText(s,360,(m===3?94:84)+(j-(lineas.length-1)/2)*33,m===3?476:594))
  }
  if(son){x.font='italic 900 48px Arial';x.textAlign='center';x.fillStyle='#ffdb42';x.lineWidth=8
   const t=campos[7][son+1],a=l===0?550:134;x.strokeText(t,a,245);x.fillText(t,a,245)}
  x.strokeStyle='#16162b';x.lineWidth=12;x.strokeRect(0,0,720,460)
 }
 const acciones=document.createElement('div')
 acciones.innerHTML='<button>← Mover</button><button>Mover →</button><button>Añadir viñeta</button><button>Quitar viñeta</button><button>Descargar PNG</button>'
 tools.after(acciones)
 const [iz,de,add,del,png]=acciones.children
 function dibujar(){
  const tira=q('.ltira');tira.replaceChildren()
  datos.forEach((d,j)=>{
   const b=document.createElement('button'),c=document.createElement('canvas')
   pintar(c,d);b.append(c);b.setAttribute('aria-label','Viñeta '+(j+1)+' · '+d[5]);b.setAttribute('aria-pressed',j===pos)
   b.onclick=()=>{pos=j;actualizar();tira.children[pos].focus()};tira.append(b)
  })
  const vista=document.createElement('canvas');vista.setAttribute('role','img');vista.setAttribute('aria-label','Vista de la viñeta '+(pos+1)+' · '+datos[pos][5]);pintar(vista,datos[pos]);q('.lpreview').replaceChildren(vista)
  q('h3').textContent='Viñeta '+(pos+1)+' de '+datos.length
  iz.disabled=pos===0;de.disabled=pos===datos.length-1;add.disabled=datos.length===6;del.disabled=datos.length===3
  q('.lcheck').disabled=libre
  estado.textContent=libre?'Creación libre. Exporta antes de salir.':resuelto?'Reto superado. Ahora crea tu tira.':'Elige una viñeta y usa los botones Mover.'
 }
 function actualizar(){entradas.forEach((e,j)=>{if(j===5)e.value=datos[pos][j];else e.selectedIndex=datos[pos][j]});dibujar()}
 function mover(n){const [d]=datos.splice(pos,1);pos+=n;datos.splice(pos,0,d);actualizar()}
 iz.onclick=()=>mover(-1);de.onclick=()=>mover(1)
 add.onclick=()=>{libre=true;pos=datos.push([0,0,0,0,1,'',0,0,2])-1;actualizar()}
 del.onclick=()=>{libre=true;datos.splice(pos,1);pos=Math.min(pos,datos.length-1);actualizar()}
 q('.lreset').onclick=()=>{if(libre&&!confirm('¿Descartar los cambios y recuperar el reto?'))return;datos=inicial();libre=false;pos=0;actualizar()}
 q('.lcheck').onclick=()=>{
  if(datos.map(d=>d[0]).join('')!=='012'){estado.textContent='Primero ven un brillo, después descubren qué es y al final lo usan.';return}
  if(!resuelto)aprobar('comic')
  resuelto=true;estado.textContent='¡Bien! El hallazgo explica cómo se abre la puerta. Ahora inventa tu historia.'
 }
 png.onclick=()=>{
  const lienzo=document.createElement('canvas'),columnas=datos.length===4?2:3
  lienzo.width=columnas*732+12;lienzo.height=Math.ceil(datos.length/columnas)*472+12
  const x=lienzo.getContext('2d');x.fillStyle='#fff5da';x.fillRect(0,0,lienzo.width,lienzo.height)
  box.querySelectorAll('.ltira canvas').forEach((c,j)=>x.drawImage(c,12+j%columnas*732,12+Math.floor(j/columnas)*472))
  const a=document.createElement('a');a.href=lienzo.toDataURL('image/png');a.download='mi-historieta.png';a.click()
 }
 actualizar()
}

function Len5Radio(box,salir,aprobar,escenas){
 const guiones=escenas||[
 ['Noticias de la ciudad','Buenos días, ciudad del mañana. | Hoy se abre el NUEVO jardín de las antenas. || La entrada es libre. | ¿Nos vemos allí?'],
 ['Lectura dramatizada','Vera susurró: | ¿Has oído eso? || Leo miró la puerta. | ¡Es la LLAVE! || La cerradura giró | y apareció un camino de luz.'],
 ['El tiempo','Esta tarde | se acercarán nubes oscuras. || Probablemente lloverá. | Recordad llevar PARAGUAS.'],
 ['Mi exposición','']]
 box.innerHTML=`<div class="lpage lm lcrea"><article><button class="lsala">Ciudad del mañana</button>
 <h2 tabindex="-1">La emisora del mañana</h2><div class="lpaisaje emisora"></div>
 <p>Articula las últimas sílabas. Haz una pausa corta en | y otra larga en ||. Destaca las MAYÚSCULAS con la voz, sin gritar. Cambia de tono al interpretar a Vera y Leo.</p>
 ${Len5HojaPlegada('radio')}
 <label>Programa<select>${guiones.map(([t])=>'<option>'+t+'</option>').join('')}</select></label>
 <label>Guion editable · Usa personajes inventados<textarea rows="5" maxlength="1200"></textarea></label>
 <details><summary>Grabación local opcional</summary><p>Solo si quieres escucharte. Al grabar otra toma o salir se pierde la anterior. No incluyas datos personales.</p><button class="lrec">Grabar</button><button class="lstop" disabled>Detener</button><audio controls hidden></audio><p class="laviso" role="status"></p></details>
 </article><section><h3>Teleprompter</h3><div class="lpantalla" tabindex="0"></div>
 <label>Velocidad de lectura<input type="range" min="50" max="150" step="5" value="90"></label><output></output>
 <button class="lplay">Ensayar</button><button class="lreinicio">Reiniciar</button>
 <p class="lritmo" role="status"></p>
 <h3>Escúchate y revisa</h3>
 ${['He vocalizado y se entiende el final de las palabras.','He respetado las pausas y he destacado las ideas importantes.','Se me oye bien sin forzar la voz.'].map(x=>'<label><input type="checkbox"> '+x+'</label>').join('')}
 <button class="lfin">Terminar mi ensayo</button><p class="lnota" role="status"></p></section></div>`
 const q=s=>box.querySelector(s),raiz=q('.lcrea'),area=q('textarea'),vel=q('input[type=range]'),play=q('.lplay'),pantalla=q('.lpantalla'),nota=q('.lnota')
 const audio=q('audio'),rec=q('.lrec'),stop=q('.lstop'),aviso=q('.laviso')
 let indice=0,timer=null,palabras=[],terminado=false,aprobado=false,grabador,flujo,url,activo=true
 function pausa(){clearTimeout(timer);timer=null;play.textContent='Continuar'}
 function preparar(){
   pausa();indice=0;terminado=false;nota.textContent='';play.textContent='Ensayar'
   box.querySelectorAll('input[type=checkbox]').forEach(x=>x.checked=false)
   palabras=area.value.trim().split(/\s+/).filter(Boolean)
   pantalla.replaceChildren()
   for(const w of palabras){const span=document.createElement('span');span.textContent=w
    if(w===w.toUpperCase()&&/[A-ZÁÉÍÓÚÑ]/.test(w))span.className='lenfasis'
    pantalla.append(span,' ')}
   pantalla.scrollTop=0;play.disabled=!palabras.some(w=>/\p{L}/u.test(w))
   q('.lritmo').textContent=play.disabled?'Escribe tu guion para comenzar.':'Lee siguiendo la palabra iluminada.'
 }
 function avanzar(){
   if(!activo||!raiz.isConnected)return
   pantalla.querySelector('mark')?.remove()
   const anterior=pantalla.querySelector('.lactual')
   if(anterior)anterior.classList.remove('lactual')
   if(indice===palabras.length){
     pausa();terminado=true;play.textContent='Repetir';q('.lritmo').textContent='Fin del guion. Revisa cómo has leído.';return
   }
   const el=pantalla.children[indice],w=palabras[indice++]
   el.classList.add('lactual')
   pantalla.scrollTop=el.offsetTop-pantalla.clientHeight/3
   timer=setTimeout(avanzar,60000/Number(vel.value)*(w==='||'?2:w==='|'?1.1:1))
 }
 play.onclick=()=>{if(timer!==null){pausa();return}if(terminado)preparar();play.textContent='Pausa';avanzar()}
 q('.lreinicio').onclick=preparar
 vel.oninput=()=>q('output').textContent=vel.value+' palabras/min';vel.oninput()
 q('select').onchange=()=>{area.value=guiones[q('select').selectedIndex][1];preparar()}
 area.oninput=()=>{guiones[q('select').selectedIndex][1]=area.value;preparar()}
 q('select').onchange()
 q('.lfin').onclick=()=>{
   if(!terminado||box.querySelector('input[type=checkbox]:not(:checked)')){nota.textContent='Completa el ensayo y revisa los tres aspectos. Puedes repetirlo.';return}
   if(!aprobado)aprobar('radio')
   aprobado=true;nota.textContent='Ensayo completado por autoevaluación. Prueba otro tono o programa.'
 }
 function apagar(){flujo?.getTracks().forEach(x=>x.stop());flujo=null}
 function borrar(){audio.pause();audio.removeAttribute('src');audio.load();audio.hidden=true;if(url)URL.revokeObjectURL(url);url=null}
 function detener(){if(grabador?.state==='recording')grabador.stop();apagar();stop.disabled=true}
 function cerrar(){
  if(!activo)return
  activo=false;pausa();detener();borrar();observador.disconnect();window.removeEventListener('pagehide',cerrar)
 }
 const observador=new MutationObserver(()=>{if(!raiz.isConnected)cerrar()})
 observador.observe(document.body,{subtree:true,childList:true})
 window.addEventListener('pagehide',cerrar)
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){rec.disabled=true;aviso.textContent='Este navegador no permite grabar aquí. Puedes ensayar sin micrófono.'}
 rec.onclick=async()=>{
   rec.disabled=true;aviso.textContent='Esperando permiso del micrófono…'
   try{
     flujo=await navigator.mediaDevices.getUserMedia({audio:true})
     if(!activo){apagar();return}
     const partes=[],m=new MediaRecorder(flujo)
     grabador=m
     m.ondataavailable=e=>{if(activo&&e.data.size)partes.push(e.data)}
     m.onstop=()=>{
       apagar()
       if(!activo)return
       stop.disabled=true;rec.disabled=false
       if(!partes.length){aviso.textContent='No hay audio. Vuelve a intentarlo.';return}
       url=URL.createObjectURL(new Blob(partes,{type:m.mimeType}));audio.src=url;audio.hidden=false;aviso.textContent='Toma lista para escuchar.'
     }
     m.start();borrar();stop.disabled=false;aviso.textContent='Grabando. Pulsa Detener al terminar.'
   }catch{apagar();rec.disabled=false;aviso.textContent='No se pudo acceder al micrófono. Puedes ensayar sin grabar.'}
 }
 stop.onclick=detener
 q('.lsala').onclick=()=>{cerrar();salir()}
 q('h2').focus()
}
