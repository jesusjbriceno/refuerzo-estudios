(() => {
 const M=globalThis.Mat5Divisibilidad
 const nombres=['Saltos','Campamento','Mosaico','Criba','Puertas','Templo']
 const titulos=['El sendero de los saltos','El campamento','El mosaico perdido','La criba del explorador','Las puertas secretas','El templo de las cifras']
 const teoria=[
  'Los múltiplos de un número se obtienen al multiplicarlo por 0, 1, 2… El 0 también es múltiplo de cualquier número positivo. Desde 0, avanza siempre la misma distancia.',
  'Un número positivo es divisor de otro si al dividir el resto es cero. Prueba distintas cantidades de tiendas y busca repartos exactos.',
  'Usa todas las baldosas. Cada rectángulo completo descubre una pareja de factores. Girarlo no crea otra pareja. Compara 24 con 23.',
  'Un primo tiene exactamente dos divisores positivos. Un compuesto tiene más de dos. El 1 solo tiene uno y el 0 tiene infinitos. Ninguno de los dos es primo ni compuesto.',
  'El 2 abre si la última cifra es par. El 5 necesita un 0 o un 5. El 10 necesita un 0. Una misma llave puede abrir varias puertas.',
  'Suma las cifras. Si el resultado es múltiplo de 3, el número también lo es. Aplica la misma regla con el 9. Todo múltiplo de 9 es múltiplo de 3.'
 ]
 const notas=[
  'El 0 también es múltiplo: avanza siempre la misma distancia.',
  'Reparto exacto = resto 0; lo que sobra queda fuera.',
  'Cada pareja de factores es un rectángulo; girarlo no crea otro.',
  'Un primo solo tiene dos divisores: 1 y él mismo.',
  '2: última cifra par. 5: acaba en 0 o 5. 10: acaba en 0.',
  'Suma las cifras para descubrir el 3 y el 9.'
 ]
 const btn=(id,s)=>'<button type="button" data-id="'+id+'">'+s+'</button>'
 const rango=(id,s,min,max,v)=>'<label>'+s+' <b data-num="'+id+'">'+v+'</b><input type="range" min="'+min+'" max="'+max+'" value="'+v+'" data-var="'+id+'"></label>'
 const serie=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 function montar(host,generar=M.reto){
  const root=document.createElement('section')
  root.className='isla5';host.replaceChildren(root)
  const q=s=>root.querySelector(s)
  let t,n,d,p,pares,actual,pista,seleccion,probado
  function iniciar(j){
   t=j;n=[0,24,24,0,120,135][j];d=[3,5,4][j];p=0;pares=new Set();seleccion=new Set();probado=false
   const controles=[
    rango('d','Longitud del salto',1,12,d)+btn('menos','Retroceder')+btn('mas','Saltar')+btn('reset','Inicio'),
    rango('n','Exploradores',1,48,n)+rango('d','Tiendas',1,12,d),
    rango('n','Baldosas',1,36,n)+rango('d','Columnas',1,n,d)+btn('guardar','Registrar rectángulo')+btn('cambiar','Alternar 23 y 24'),
    btn('menos','Paso anterior')+btn('mas','Avanzar')+btn('reset','Reiniciar'),
    ...[4,5].map(()=>'<label>Llave de 0 a 999 999<input class="llave" inputmode="numeric" maxlength="6" value="'+n+'"></label>'+btn('probar','Probar selección')+btn('azar','Otra llave'))
   ]
   root.innerHTML='<nav aria-label="Talleres de la isla">'+nombres.map((x,i)=>btn(i,x)).join('')+'</nav><article><div class="intro"><div class="atlas"></div><div><h2>'+titulos[t]+'</h2>'+teoria[t]+'</div></div><p class="nota" role="note"><b>Recuerda.</b> '+notas[t]+'</p><div class="mesa"><div class="vista"><div class="modelo"></div><div class="dato" aria-live="polite"></div></div><div class="panel"><div class="ajustes">'+controles[t]+'</div><form><small>RETO DE ATLAS</small><label><span></span><input inputmode="numeric" maxlength="6" autocomplete="off" placeholder="Tu respuesta"></label><button>Comprobar</button>'+btn('pista','Pista')+btn('nuevo','Otro reto')+'<output aria-live="polite"></output></form></div></div></article>'
   q('nav').children[t].setAttribute('aria-current','page')
   dibujar();nuevo()
  }
  function dibujar(){
   let figura='',dato=''
   if(t===0){
    figura='<div class="piedras">'+serie(13,i=>'<b class="'+(i===p?'aqui':i<p?'pasado':'')+'">'+i*d+'</b>')+'</div>'
    dato=p+' × '+d+' = '+p*d+(p===12?'. El camino continúa sumando '+d+'.':'')
   }else if(t===1){
    const {grupos,resto}=M.reparto(n,d)
    figura='<div class="tiendas">'+serie(d,i=>'<div>⛺ '+(i+1)+'<div>'+'●'.repeat(grupos)+'</div></div>')+'</div><div class="fuera">Fuera · '+resto+' '+'●'.repeat(resto)+'</div>'
    dato=n+' = '+d+' × '+grupos+' + '+resto+'. '+grupos+' por tienda. '+d+(resto?' no es':' es')+' divisor de '+n+'.'
   }else if(t===2){
    const filas=Math.floor(n/d),resto=n%d,total=M.parejas(n).length
    figura='<div class="suelo" style="--cols:'+d+';--filas:'+Math.ceil(n/d)+'">'+serie(n,i=>'<i class="'+(i>=filas*d?'suelta':'')+'"></i>')+'</div>'
    dato=filas+' × '+d+' + '+resto+' = '+n+'. '+(resto?'Faltan '+(d-resto)+' para completar la fila. ':'Rectángulo completo. ')+pares.size+' de '+total+' registrados. '+[...pares].join(' · ')
    if(pares.size===total)dato+=' ¡Los tienes todos! '+n+' es '+M.tipo(n)+'.'
   }else if(t===3){
    const c=M.criba(p),siguiente=[2,3,5,7][p]
    figura='<div class="criba">'+c.map(x=>'<span class="'+(x.n===1?'uno':x.tachadoPor?'tachado':p===4?'primo':x.n===siguiente?'aqui':'')+'" title="'+(x.n===1?'Solo un divisor':x.tachadoPor?'Múltiplo de '+x.tachadoPor:'Sin tachar')+'">'+x.n+'</span>').join('')+'</div>'
    dato=p===4?'Quedan 25 primos. Cada compuesto hasta 100 tiene un factor primo de 10 o menos. El siguiente primo, 11, ya da 11 × 11 = 121.':'Deja el '+siguiente+' y tacha sus múltiplos mayores que él. El 1 queda aparte.'
    q('[data-id="mas"]').textContent=p===4?'Completada':'Cribar con '+siguiente
   }else{
    const opts=t===4?[2,5,10]:[3,9],valido=Number.isInteger(n),a=valido?M.reglas(n):null
    figura='<p>Selecciona todas las puertas que se abren. Puedes dejar todas sin marcar.</p><div class="puertas">'+opts.map(x=>'<button type="button" data-id="puerta'+x+'" aria-pressed="'+seleccion.has(x)+'">'+x+(seleccion.has(x)?' ✓':'')+'</button>').join('')+'</div>'
    dato=valido?'Llave · '+n:'Escribe un número de hasta seis cifras.'
    if(valido&&probado){
     const ok=opts.every(x=>a.abre[x]===seleccion.has(x))
     dato=(ok?'¡Correcto! ':'Revisa la selección. ')+(t===4?'Última cifra · '+a.u:[...String(n)].join(' + ')+' = '+a.suma)+'. '+opts.map(x=>x+(a.abre[x]?' abre':' no abre')).join(' · ')
    }
   }
   q('.modelo').innerHTML=figura;q('.dato').textContent=dato
   if(t===0||t===3){
    q('[data-id="menos"]').disabled=!p;q('[data-id="mas"]').disabled=p===(t===0?12:4)
   }
  }
  function nuevo(){
   actual=generar(t);pista=0;q('form span').textContent=actual[0]
   q('form input').value='';q('output').textContent=''
  }
  function baldosas(v){
   if(n!==v)pares.clear()
   n=v;d=Math.min(d,n)
   const r=q('[data-var="d"]');r.max=n;r.value=d
   q('[data-var="n"]').value=n;q('[data-num="n"]').textContent=n;q('[data-num="d"]').textContent=d
  }
  root.oninput=e=>{
   const el=e.target,id=el.dataset.var
   if(el.className==='llave'){
    n=/^\d{1,6}$/.test(el.value)?Number(el.value):NaN;seleccion.clear();probado=false
   }else if(id){
    const v=el.valueAsNumber;q('[data-num="'+id+'"]').textContent=v
    if(id==='d')d=v
    else if(t===2)baldosas(v)
    else n=v
   }else return
   dibujar()
  }
  root.onclick=e=>{
   const id=e.target.dataset.id
   if(id===undefined)return
   if(/^\d$/.test(id)){iniciar(+id);q('nav').children[t].focus();return}
   if(id==='pista'){q('output').textContent=pista++?actual[3]:actual[2];return}
   if(id==='nuevo'){nuevo();q('form input').focus();return}
   if(id==='mas')p++
   if(id==='menos')p--
   if(id==='reset')p=0
   if(id==='cambiar')baldosas(n===24?23:24)
   if(id==='guardar'){
    if(n%d){q('.dato').textContent='Quedan '+n%d+' baldosas en una fila incompleta. Cambia las columnas.';return}
    const clave=[d,n/d].sort((a,b)=>a-b).join(' × ')
    if(pares.has(clave)){q('.dato').textContent='Ya registraste '+clave+'. Al girarlo sigue siendo el mismo rectángulo.';return}
    pares.add(clave)
   }
   if(id==='azar'){n=Math.floor(Math.random()*10000);q('.llave').value=n;seleccion.clear();probado=false}
   if(id==='probar')probado=true
   if(id.startsWith('puerta')){
    const x=Number(id.slice(6));probado=false
    if(seleccion.has(x))seleccion.delete(x);else seleccion.add(x)
   }
   dibujar()
   if(id.startsWith('puerta'))q('[data-id="'+id+'"]').focus()
  }
  root.onsubmit=e=>{
   e.preventDefault()
   const s=q('form input').value.trim()
   q('output').textContent=/^\d+$/.test(s)&&Number(s)===actual[1]?'¡Correcto! '+actual[3]:'Prueba de nuevo. '+actual[2]
  }
  iniciar(0)
  return ()=>root.remove()
 }
 globalThis.Mat5Isla={montar}
})()
