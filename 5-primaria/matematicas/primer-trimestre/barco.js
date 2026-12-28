(() => {
 const M=globalThis.Mat5Travesia
 const tabs=['Cubierta','Sala de mapas','Detective','Tesoro']
 const titulos=['La cubierta del relámpago','La sala de mapas','El camarote del detective','La cámara del tesoro']
 const guia=['Cada ronda tiene cinco cálculos. El reloj es opcional y no afecta a los resultados.','Elige los datos necesarios, ordena las operaciones y comprueba la respuesta con sus unidades.','Atlas ha cometido un error. Localiza la frase equivocada, corrige el resultado y explica por qué.','Dos preguntas por isla. Escribe solo cifras, sin espacios. Para los decimales puedes usar coma o punto.']
 const notas=[
  'Multiplica por 10 moviendo las cifras una posición a la izquierda.',
  'Marca solo los datos que cambian la respuesta.',
  'Primero localiza la frase errónea; después corrige el número.',
  'Lee despacio y escribe solo cifras, sin unidades.'
 ]
 const btn=(id,s,activo)=>'<button type="button" data-id="'+id+'"'+(activo===undefined?'':' aria-pressed="'+activo+'"')+'>'+s+'</button>'
 const entrada=(s='Respuesta')=>'<label>'+s+'<input autocomplete="off" inputmode="decimal" maxlength="14" required></label>'
 const enviar=s=>'<button>'+s+'</button>'
 const lista=(a,f)=>a.map(f).join('')
 function montar(host,azar=Math.random,config={}){
  const alAprobar=typeof config.alAprobar==='function'?config.alAprobar:()=>{}
  const minimo=Math.ceil(12*0.8)
  const root=document.createElement('section')
  root.className='navio5';host.replaceChildren(root)
  const q=s=>root.querySelector(s)
  let t,i,nivel,actual,log,fallo,etapa,datos,orden,opciones,error,motivo,fin,modo,serie,reloj,inicio,tiempo=0
  function parar(){
   if(reloj!==undefined){clearInterval(reloj);tiempo+=Date.now()-inicio;reloj=undefined}
  }
  function relojTexto(){return Math.floor((tiempo+(reloj===undefined?0:Date.now()-inicio))/1000)+' s'}
  function mezclar(n){
   const a=Array.from({length:n},(_,k)=>k)
   for(let j=n-1;j>0;j--){const k=Math.floor(azar()*(j+1));[a[j],a[k]]=[a[k],a[j]]}
   return a
  }
  function panel(a,b){
   q('.vista').innerHTML=a;q('.panel').innerHTML=b;aviso('')
  }
  function aviso(s){q('output').textContent=s}
  function foco(){q('input, .panel button, .vista button')?.focus({preventScroll:true})}
  function iniciar(j){
   parar();tiempo=0;t=j;i=0;nivel=0;log=[];modo='';fin=false
   root.innerHTML='<nav aria-label="Espacios del barco">'+lista(tabs,(x,k)=>btn(k,x))+'</nav><article><div class="intro"><div class="atlas"></div><div><h2>'+titulos[t]+'</h2>'+guia[t]+'</div></div><p class="nota" role="note"><b>Recuerda.</b> '+notas[t]+'</p><div class="mesa"><div class="vista"></div><div class="panel"></div></div><output aria-live="polite"></output></article>'
   q('nav').children[t].setAttribute('aria-current','page')
   if(!t)ronda()
   if(t===1||t===2)caso()
   if(t===3)menu()
  }
  function ronda(){
   parar();tiempo=0;i=0;log=[];cuenta()
  }
  function cuenta(){
   fallo=false;actual=M.mental(nivel,i,azar)
   panel('<small>CÁLCULO '+(i+1)+' DE 5</small><h3>'+actual[0]+'</h3>'+btn('reloj',reloj===undefined?'Activar reloj':'Pausar reloj')+' <span class="reloj">'+(reloj!==undefined||tiempo?relojTexto():'')+'</span>',
    '<label>Nivel · cambiar reinicia la ronda<select>'+lista(['Grumete','Timonel','Capitán'],(s,k)=>'<option '+(nivel===k?'selected':'')+'>'+s+'</option>')+'</select></label><form>'+entrada()+enviar('Comprobar')+btn('pista','Pista')+btn('sol','Solución')+'</form>')
  }
  function registrar(ok){
   log.push(ok&&!fallo)
   q('.panel').innerHTML='<h3>'+(ok?'¡Bien hecho!':'Solución guiada')+'</h3>'+actual[0]+' = '+actual[1]+'<p>'+actual[2]+'</p>'+btn('continuar',i===4?'Ver ronda':'Siguiente')
   if(i===4){parar();q('[data-id="reloj"]').hidden=true}
   aviso('');foco()
  }
  function caso(){
   fin=false;etapa=0;datos=[];orden=[];error=-1;motivo=-1
   actual=(t===1?M.mapas:M.casos)[i]
   opciones=mezclar(t===1?actual[3].length:actual[4].length)
   if(t===1)mapa();else detective()
  }
  const saltar=()=>btn('otro',t===1?'Otro problema':'Otro caso')
  function mapa(){
   const [fragmentos,ids,pregunta,pasos,v,u,prueba]=actual
   const relato='<small>RUTA '+(i+1)+' DE '+M.mapas.length+'</small><h3>'+pregunta+'</h3>'+lista(fragmentos,(s,k)=>etapa?(ids.includes(k)?'<p>'+s+'</p>':''):btn('dato'+k,s,datos.includes(k)))
   let b='<h3>1 · Marca los datos útiles</h3>'+btn('datos','Comprobar datos')
   if(etapa===1)b='<h3>2 · Construye el plan</h3>'+lista(opciones.filter(k=>!orden.includes(k)),k=>btn('paso'+k,pasos[k]))+'<ol>'+lista(orden,k=>'<li>'+pasos[k]+'</li>')+'</ol>'+btn('des','Deshacer')+btn('plan','Comprobar orden')
   if(etapa===2)b='<h3>3 · Resuelve</h3><ol>'+lista(pasos,s=>'<li>'+s+'</li>')+'</ol><form>'+entrada('Resultado en '+u)+enviar('Comprobar')+btn('mostrar','Ver solución')+'</form>'
   if(etapa===3)b='<h3>'+(fin?'¡Correcto!':'Solución guiada')+'</h3><strong>'+v+' '+u+'</strong><p>'+prueba+'</p>'
   panel(relato,b+saltar())
  }
  function detective(){
   const [pregunta,frases,indice,v,razones,exp]=actual
   const a='<small>'+M.islas[i]+' · '+(i+1)+' DE 6</small><h3>'+pregunta+'</h3><p>Atlas dice…</p>'+lista(frases,(s,k)=>btn('frase'+k,s,k===(etapa?indice:error)))
   const b=etapa?'<h3>'+(fin?'¡Error resuelto!':'Solución guiada')+'</h3><p>'+razones[0]+'</p><strong>'+exp+'</strong>':'<form>'+entrada('Resultado correcto')+'<p>Elige tu justificación</p>'+lista(opciones,k=>btn('razon'+k,razones[k],motivo===k))+enviar('Comprobar')+btn('mostrar','Ver solución')+'</form>'
   panel(a,b+saltar())
  }
  function menu(){
   modo=''
   panel('<h3>Seis islas · 12 preguntas</h3>'+M.islas.join(' · '),'<h3>Elige tu travesía</h3>'+btn('practica','Práctica con corrección inmediata')+btn('simulacro','Simulacro con revisión final')+'<p>El simulacro se aprueba con al menos '+minimo+' de 12 aciertos (80 %) y sin pistas ni soluciones. Sin límite de tiempo. Cambiar de espacio reinicia la sesión.</p>')
  }
  function examen(){
   const a=serie[i]
   panel('<small>'+a.isla+' · '+(i+1)+' DE 12</small><h3>'+a.q+'</h3>','<h3>'+(modo==='practica'?'Práctica':'Simulacro')+'</h3><form>'+entrada()+enviar(modo==='practica'?'Corregir':i===11?'Terminar':'Responder')+'</form>')
  }
  function avanzar(){
   if(++i<serie.length){examen();foco();return}
   const puntos=log.filter(a=>a.ok).length
   const aprobado=modo==='simulacro'&&puntos>=minimo
   if(aprobado)alAprobar('barco')
   const criterio=modo==='simulacro'
    ?(aprobado
      ?'<p>¡Barco aprobado! Has llegado al 80 % o más sin pistas ni soluciones.</p>'
      :'<p>Aún no apruebas el barco. Necesitas al menos '+minimo+' de 12 aciertos (80 %) sin pistas ni soluciones. Repite el simulacro.</p>')
    :'<p>Para aprobar el barco, haz el simulacro y consigue al menos '+minimo+' de 12 aciertos (80 %) sin pistas ni soluciones.</p>'
   panel('<h3>'+puntos+' de 12 aciertos</h3>'+criterio+lista(M.islas,s=>'<p>'+s+' · '+log.filter(a=>a.ok&&a.isla===s).length+' de 2</p>')+btn('menu','Otra travesía'),
    '<h3>Revisa tus respuestas</h3>'+lista(log,a=>'<details><summary>'+(a.ok?'✓':'Revisar')+' · '+a.q+'</summary><p>Tu respuesta fue '+a.respuesta+'. '+a.h+'. Resultado: '+a.v+'.</p></details>'))
   foco()
  }
  root.onchange=e=>{if(e.target.tagName==='SELECT'){nivel=e.target.selectedIndex;ronda();foco()}}
  root.onsubmit=e=>{
   e.preventDefault()
   const s=q('input').value.trim()
   if(!M.acierto(s,s)){aviso('Escribe una cantidad sin unidades ni espacios, con hasta tres decimales.');return}
   if(t===0){
    if(M.acierto(s,actual[1]))registrar(true)
    else{fallo=true;aviso('Inténtalo de nuevo. '+actual[2]);q('input').select()}
   }else if(t===1){
    if(M.acierto(s,actual[4])){etapa=3;fin=true;mapa();foco()}else aviso('Revisa el orden de las operaciones y las unidades.')
   }else if(t===2){
    if(error!==actual[2])aviso('Selecciona la frase incorrecta de Atlas.')
    else if(!M.acierto(s,actual[3]))aviso('Has localizado el error. Revisa el resultado.')
    else if(motivo!==0)aviso('El cálculo es correcto. Revisa la justificación.')
    else{fin=true;etapa=1;detective();foco()}
   }else{
    const a=serie[i],ok=M.acierto(s,a.v)
    log.push({...a,ok,respuesta:s})
    if(modo==='simulacro')avanzar()
    else{q('.panel').innerHTML='<h3>'+(ok?'¡Correcto!':'Vamos a revisarlo')+'</h3>'+a.h+'. Resultado: '+a.v+'.<p>'+btn('avanzar',i===11?'Ver resumen':'Siguiente')+'</p>';aviso('');foco()}
   }
  }
  root.onclick=e=>{
   const id=e.target.dataset.id
   if(id===undefined)return
   if(/^\d$/.test(id)){iniciar(+id);q('nav').children[t].focus();return}
   aviso('')
   if(id==='reloj'){
    if(reloj!==undefined)parar()
    else{inicio=Date.now();reloj=setInterval(()=>q('.reloj').textContent=relojTexto(),500)}
    e.target.textContent=reloj===undefined?'Reanudar reloj':'Pausar reloj';q('.reloj').textContent=relojTexto();return
   }
   if(id==='pista'){fallo=true;aviso(actual[2]);return}
   if(id==='sol'){registrar(false);return}
   if(id==='continuar'){
    if(++i<5)cuenta()
    else{
     parar()
     panel('<h3>'+log.filter(Boolean).length+' de 5 sin ayuda al primer intento</h3>'+(tiempo?'Tiempo medido: '+relojTexto():''),
      '<p>Repite para probar otra estrategia.</p>'+btn('repetir','Repetir nivel')+(nivel<2?btn('subir','Subir de nivel'):''))
    }
   }
   if(id==='repetir'||id==='subir'){if(id==='subir')nivel++;ronda()}
   if(id==='otro'){i=(i+1)%(t===1?M.mapas:M.casos).length;caso()}
   if(/^dato\d+$/.test(id)){
    const k=+id.slice(4)
    if(datos.includes(k))datos=datos.filter(x=>x!==k);else datos.push(k)
    e.target.setAttribute('aria-pressed',datos.includes(k));return
   }
   if(id==='datos'){
    if(datos.length!==actual[1].length||!actual[1].every(k=>datos.includes(k))){aviso('¿Cambiaría la respuesta si quitaras ese dato? Revisa tu selección.');return}
    etapa=1;mapa()
   }
   if(id.startsWith('paso')){orden.push(+id.slice(4));mapa()}
   if(id==='des'){orden.pop();mapa()}
   if(id==='plan'){
    if(orden.length!==opciones.length||orden.some((k,j)=>k!==j)){aviso('Revisa qué cantidad necesitas conocer antes del siguiente paso. Usa Deshacer.');return}
    etapa=2;mapa()
   }
   if(id.startsWith('frase')||id.startsWith('razon')){
    if(etapa)return
    const pref=id.slice(0,5)
    if(pref==='frase')error=+id.slice(5);else motivo=+id.slice(5)
    root.querySelectorAll('[data-id^="'+pref+'"]').forEach(el=>el.setAttribute('aria-pressed',el===e.target));return
   }
   if(id==='mostrar'){if(t===1){etapa=3;mapa()}else{etapa=1;detective()}}
   if(id==='practica'||id==='simulacro'){modo=id;log=[];i=0;serie=M.examen(azar);examen()}
   if(id==='avanzar'){avanzar();return}
   if(id==='menu')menu()
   foco()
  }
  iniciar(0)
  return ()=>{parar();root.remove()}
 }
 globalThis.Mat5Barco={montar}
})()
