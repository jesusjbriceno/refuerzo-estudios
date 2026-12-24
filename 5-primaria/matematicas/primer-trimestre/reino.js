(() => {
 const {letras,bloques,romano,digitos,valores,redondear,azar,grande,fmt}=globalThis.Mat5Numeros
 const HUECO='<span class="hueco" role="img" aria-label="hueco"></span>'
 const nombres=['Torres','Archivo','Taller','Puente','Faro','Ruinas']
 const titulos=['Las torres de los números','El archivo real','La máquina descomponedora','El puente de los gigantes','El faro de las aproximaciones','Las ruinas romanas']
 const teoria=[
 'Cada paso a la izquierda multiplica por diez el valor de una cifra. Elige dos torres para intercambiarlas o cambia sus cifras. Los ceros iniciales dejan torres vacías.',
 'Lee de izquierda a derecha en grupos de tres. Primero los millones, luego los miles y al final las unidades. Un grupo vacío se escribe 000 y se omite al hablar.',
 'Descomponer es sumar lo que vale cada cifra. Para reconstruir el número, deja un cero en cada posición sin pieza.',
 'Primero compara el número de cifras. Si coinciden, recorre ambos números desde la izquierda. La primera cifra diferente decide cuál es mayor.',
 'Busca los dos múltiplos vecinos. Elige el más cercano. Si están a la misma distancia, elige el mayor. Basta mirar la primera cifra a la derecha del orden elegido.',
 'I vale 1, V vale 5, X vale 10, L vale 50, C vale 100, D vale 500 y M vale 1 000. Suma de mayor a menor. Solo se resta en IV, IX, XL, XC, CD y CM. V, L y D no se repiten. I, X, C y M admiten hasta tres seguidas.'
 ]
 const notas=[
  'Cada paso a la izquierda vale diez veces más.',
  'Lee en grupos de tres: millones, miles y unidades.',
  'Deja un cero en cada posición que no tenga pieza.',
  'Compara primero el número de cifras y luego desde la izquierda.',
  'Si la cifra siguiente es 5 o más, sube al siguiente múltiplo.',
  'Solo se resta en IV, IX, XL, XC, CD y CM.'
 ]
 const posiciones=['centenas de millón','decenas de millón','unidades de millón','centenas de millar','decenas de millar','unidades de millar','centenas','decenas','unidades']
 const siglas=['CMi','DMi','UMi','CM','DM','UM','C','D','U']
 const boton=(s,a)=>'<button type="button" data-a="'+a+'">'+s+'</button>'
 function montar(host){
  const root=document.createElement('section')
  root.className='reino5'
  host.replaceChildren(root)
  let t=0,n=43705012,i=3,seleccion=-1,modo=0,lista=[],orden=[],pistas=[],sol='',exp='',paso=0
  const q=s=>root.querySelector(s)
  function reto(p,r,h,e,rom=false){
   sol=String(r);pistas=h;exp=e;paso=0
   return '<form><label>'+p+'<input autocomplete="off" maxlength="24" inputmode="'+(rom?'text':'numeric')+'" placeholder="'+(rom?'Ej. XIV':'En cifras')+'"></label><button>Comprobar</button> '+boton('Pista','pista')+'</form>'
  }
  function contenido(){
   const d=digitos(n),v=valores(n),sum=v.filter(Boolean).map(fmt).join(' + ')||'0'
   if(t===0){
    const torres=d.map((x,j)=>'<div class="torre '+(seleccion===j?'activa':'')+'">'+boton(siglas[j],'sel'+j)+'<select aria-label="'+posiciones[j]+'">'+Array.from({length:10},(_,k)=>'<option '+(x===k?'selected':'')+'>'+k+'</option>').join('')+'</select></div>').join('')
    return '<div class="torres">'+torres+'</div><small>'+(seleccion<0?'Pulsa una sigla para elegir una torre.':'Has elegido '+posiciones[seleccion]+'. Pulsa otra sigla.')+'</small><strong>'+fmt(n)+'</strong>'+letras(n)+'<p>'+sum+'</p>'+reto('¿Cuánto vale la cifra de las '+posiciones[i]+'?',v[i],['Busca '+siglas[i]+'.','Multiplica '+d[i]+' por '+fmt(10**(8-i))+'.'],fmt(v[i]))
   }
   if(t===1){
    if(modo){
     const otro=n+(n%10===9?-1:1)
     sol=letras(n);exp=sol
     return '<strong>'+fmt(n)+'</strong>Elige su lectura.<div class="opciones">'+(azar(2)?[n,otro]:[otro,n]).map(x=>boton(letras(x),'leer'+x)).join('')+'</div>'
    }
    return reto('Escribe en cifras este documento del rey. <strong>'+letras(n)+'</strong>',n,['Separa millones, miles y unidades.','El grupo central es '+String(n).slice(-6,-3)+'.'],fmt(n))
   }
   if(t===2){
    if(modo) return reto('Completa la pieza que falta.<strong>'+fmt(n)+' = '+v.map((x,j)=>j===i?HUECO:x?fmt(x):'').filter(Boolean).join(' + ')+'</strong>',v[i],['Busca las '+posiciones[i]+'.','La cifra es '+d[i]+'.'],sum)
    return reto('Reconstruye el número.<strong>'+sum+'</strong>',n,['Empieza por los millones.','Escribe cero en las posiciones ausentes.'],fmt(n))
   }
   if(t===3){
    const sorted=[...lista].sort((a,b)=>a-b)
    return 'Coloca las piedras de menor a mayor.<div class="opciones">'+lista.filter(x=>!orden.includes(x)).map(x=>boton(fmt(x),'ord'+x)).join('')+'</div><strong class="puente">'+lista.map((x,k)=>(k?'<i>&lt;</i>':'')+(k<orden.length?'<span>'+fmt(orden[k])+'</span>':HUECO)).join('')+'</strong>'+boton('Deshacer','des')+' '+boton('Pista','ayuda')+(orden.length===4?boton('Comprobar','orden'):'')
   }
   if(t===4){
    const u=10**(8-i),a=Math.floor(n/u)*u,b=a+u
    return '<strong>'+fmt(n)+'</strong><div class="linea"><b style="left:'+100*(n-a)/u+'%"></b></div><div class="extremos">'+fmt(a)+'<span>'+fmt(b)+'</span></div>'+reto('Redondea a las '+posiciones[i]+'.',redondear(n,u),['La marca central indica la mitad.','Mira la cifra '+d[i+1]+'. ¿Llega a 5?'],'Distancias a los extremos, '+fmt(n-a)+' y '+fmt(b-n)+'. Resultado, '+fmt(redondear(n,u))+'.')
   }
   const partes=bloques(n)
   return reto(modo?'Descifra la inscripción.<strong>'+romano(n)+'</strong>':'Graba el año en números romanos.<strong>'+n+'</strong>',modo?n:romano(n),['Separa millares, centenas, decenas y unidades.','El primer bloque es '+partes[0][1]+' = '+partes[0][0]+'.'],romano(n)+' = '+partes.map(p=>p[0]).join(' + ')+' = '+n,!modo)
  }
  function pintar(){
   root.innerHTML='<nav aria-label="Talleres del reino">'+nombres.map((x,j)=>boton(x,'tab'+j)).join('')+'</nav><article><div class="atlas" aria-hidden="true"></div><h2>'+titulos[t]+'</h2><p>'+teoria[t]+'</p><p class="nota" role="note"><b>Recuerda.</b> '+notas[t]+'</p><div class="juego">'+contenido()+'</div><output aria-live="polite"></output><div class="acciones">'+([1,2,5].includes(t)?boton(['','Cambiar lectura y escritura','Cambiar composición y descomposición','','','Cambiar idioma numérico'][t],'modo'):'')+boton('Nuevo reto','nuevo')+'</div></article>'
   root.querySelectorAll('nav button')[t].setAttribute('aria-current','true')
   root.querySelectorAll('select').forEach((el,j)=>el.onchange=()=>{
    const d=digitos(n);d[j]=Number(el.value);n=Number(d.join(''));seleccion=-1;pintar();root.querySelectorAll('select')[j].focus()
   })
  }
  function nuevo(){
   n=t===5?1+azar(3999):grande()
   i=1+azar(7);seleccion=-1;orden=[]
   if(t===0||t===2){const ids=valores(n).flatMap((x,j)=>x?[j]:[]);i=ids[azar(ids.length)]}
   if(t===3){
    const base=Math.floor(n/1000)*1000
    lista=[base+azar(240),base+250+azar(240),base+500+azar(240),base+750+azar(240)]
    for(let j=3;j>0;j--){const k=azar(j+1);[lista[j],lista[k]]=[lista[k],lista[j]]}
   }
   pintar()
  }
  function decir(s){q('output').textContent=s}
  function comprobar(ok){
   decir(ok?'¡Correcto! '+exp:['Revisa la posición y los ceros.','Revisa cada grupo de tres cifras.','Comprueba las posiciones vacías.','Busca el primer par que está al revés.','Comprueba de qué extremo está más cerca.','Comprueba los pares de resta y las repeticiones.'][t])
  }
  root.onsubmit=e=>{
   e.preventDefault()
   const s=q('input').value.trim().toUpperCase().replace(/\s/g,'')
   comprobar(s===sol)
  }
  root.onclick=e=>{
   const a=e.target.dataset.a
   if(!a)return
   const j=Number(a.slice(3))
   if(a.startsWith('tab')){t=j;modo=0;nuevo();root.querySelectorAll('nav button')[j].focus()}
   else if(a==='nuevo')nuevo()
   else if(a==='modo'){modo=1-modo;nuevo()}
   else if(a==='pista')decir(paso<pistas.length?pistas[paso++]:'Solución explicada. '+exp)
   else if(a.startsWith('leer'))comprobar(Number(a.slice(4))===n)
   else if(a.startsWith('sel')){
    if(seleccion<0)seleccion=j
    else{const d=digitos(n);[d[j],d[seleccion]]=[d[seleccion],d[j]];n=Number(d.join(''));seleccion=-1}
    pintar();root.querySelectorAll('.torre button')[j].focus()
   }
   else if(a==='orden'){
    exp=orden.map(fmt).join(' < ');comprobar(orden.every((x,k)=>!k||x>orden[k-1]))
   }
   else if(a.startsWith('ord')){orden.push(j);pintar();q('.opciones button, [data-a="orden"]')?.focus()}
   else if(a==='des'){orden.pop();pintar();q('[data-a="des"]').focus()}
   else if(a==='ayuda'){
    const k=orden.findIndex((x,l)=>l&&x<orden[l-1])
    decir(k>0?'Revisa '+fmt(orden[k-1])+' y '+fmt(orden[k])+'.':'Empieza por '+fmt(Math.min(...lista))+' y compara las tres últimas cifras.')
   }
  }
  pintar()
  return ()=>root.remove()
 }
 globalThis.Mat5Reino={montar}
})()
