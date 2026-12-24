(() => {
 const M=globalThis.Mat5Decimales
 const {numero,euro,productos,monedas}=M
 const tabs=['Almacén','Lupa','Catálogo','Balanza','Estimaciones','Caja']
 const titulos=['El almacén decimal','La lupa decimal','El catálogo del mercader','La balanza del puerto','El puesto de estimaciones','La caja registradora']
 const textos=[
  'La caja entera vale una unidad. Divídela en 10, 100 o 1 000 partes iguales. Cada décima contiene diez centésimas y cada centésima, diez milésimas.',
  'Cada tramo se divide en diez partes iguales. Pulsa una franja para ampliarla. Busca primero el tramo de 0,3 a 0,4 y después el de 0,35 a 0,36.',
  'La coma separa unidades y parte decimal. Las tres posiciones siguientes son décimas, centésimas y milésimas. Los ceros finales no cambian el valor.',
  'Compara primero las unidades y luego cada posición decimal. Puedes añadir ceros al final de la parte decimal. El platillo más pesado baja.',
  'Elige el orden al que quieres aproximar. Si la primera cifra que descartas es 5 o mayor, suma uno a la última que conservas. Si es menor, déjala igual.',
  'Dispones de 10 €. Añade productos y elige billetes o monedas para pagar. Calcula el cambio restando el total a la cantidad entregada. Alinea siempre las comas.'
 ]
 const notas=[
  'La caja entera se divide en 10, 100 o 1 000 partes iguales.',
  'Cada tramo se parte en diez tramos más pequeños.',
  'La coma separa las unidades de las décimas.',
  'Añade ceros al final y compara desde la izquierda.',
  'Si la cifra que quitas es 5 o más, sube la anterior.',
  'Alinea las comas para sumar y restar.'
 ]
 const btn=(id,s)=>'<button type="button" data-id="'+id+'">'+s+'</button>'
 const campo=(id,s,v)=>'<label>'+s+'<input data-campo="'+id+'" inputmode="decimal" autocomplete="off" maxlength="8" value="'+v+'"></label>'
 const ordenes=['Unidades','Décimas','Centésimas','Milésimas']
 const select=(a,i)=>'<label>Orden<select>'+a.map((s,k)=>'<option '+(i===k?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'
 function montar(host,generar=M.reto){
  const root=document.createElement('section')
  root.className='puerto5';host.replaceChildren(root)
  const q=s=>root.querySelector(s)
  let t,camino,marca,actual,pista,cesta,pagos
  function iniciar(j){
   t=j;camino='';marca=0;cesta=productos.map(()=>0);pagos=[]
   const controles=[
    select(ordenes.slice(1),0)+'<label>Partes llenas <b></b><input type="range" min="0" max="10" value="4"></label>',
    btn('subir','Alejar')+btn('reset','Volver a 0–1'),
    campo('x','Cantidad de 0 a 9,999','3,045'),
    campo('a','Paquete A · kg','0,7')+campo('b','Paquete B · kg','0,65')+btn('igual','Comparar 0,5 y 0,50'),
    campo('x','Cantidad de 0 a 99,999','3,756')+select(ordenes.slice(0,3),1),
    '<strong>Entrega dinero</strong><div class="dinero">'+monedas.map((m,i)=>btn('p'+i,m>=100?m/100+' €':m+' c')).join('')+'</div>'+btn('quitar','Retirar último pago')+btn('vaciar','Vaciar todo')+'<div class="recibo"></div><div class="vuelta">'+campo('cambio','Cambio en euros','')+btn('ver','Comprobar cambio')+btn('ayuda','Ver cálculo')+'<output aria-live="polite"></output></div>'
   ]
   root.innerHTML='<nav aria-label="Talleres del puerto">'+tabs.map((x,i)=>btn(i,x)).join('')+'</nav><article><div class="intro"><div class="atlas"></div><div><h2>'+titulos[t]+'</h2>'+textos[t]+'</div></div><p class="nota" role="note"><b>Recuerda.</b> '+notas[t]+'</p><div class="mesa"><div class="vista"><div class="modelo"></div><div class="dato" aria-live="polite"></div></div><div class="panel"><div class="ajustes">'+controles[t]+'</div><form><small>RETO DE ATLAS</small><label><span></span><input inputmode="decimal" autocomplete="off" maxlength="8" placeholder="Tu respuesta"></label><button>Comprobar</button>'+btn('pista','Pista')+btn('nuevo','Otro reto')+'<output aria-live="polite"></output></form></div></div></article>'
   if(t===5)q('.modelo').innerHTML=productos.map(([icono,nombre,precio],i)=>'<div class="producto"><span>'+icono+' '+nombre+' · '+euro(precio)+'</span>'+btn('r'+i,'−')+'<b>0</b>'+btn('a'+i,'+')+'</div>').join('')
   root.querySelectorAll('.producto').forEach((el,i)=>{
    el.querySelector('[data-id^="r"]').setAttribute('aria-label','Quitar '+productos[i][1])
    el.querySelector('[data-id^="a"]').setAttribute('aria-label','Añadir '+productos[i][1])
   })
   q('nav').children[t].setAttribute('aria-current','page')
   dibujar();nuevo()
  }
  const valor=id=>q('[data-campo="'+id+'"]').value
  const cantidad=id=>M.leer(valor(id))
  const pago=()=>pagos.reduce((a,b)=>a+b,0)
  function compra(){
   const {total,estado}=M.caja(cesta,pago())
   root.querySelectorAll('.producto b').forEach((el,i)=>el.textContent=cesta[i])
   q('.modelo pre')?.remove()
   if(total){
    const recibo=document.createElement('pre')
    const filas=cesta.map((k,i)=>k*productos[i][2]).filter(Boolean)
    recibo.textContent=filas.map((x,i)=>(i?' + ':'   ')+euro(x).padStart(9)).join('\n')+'\n────────────\n   '+euro(total).padStart(9)
    q('.modelo').append(recibo)
   }
   q('.dato').textContent='Total · '+euro(total)+' · '+(total<=1000?'Presupuesto libre · '+euro(1000-total):'Exceso · '+euro(total-1000))
   q('.recibo').textContent='Entregado · '+euro(pago())+'. '+({vacía:'Añade algún producto.',exceso:'Retira productos para ajustar el presupuesto.',límite:'Has entregado más de 10 €. Retira alguna moneda o billete.',falta:'Faltan '+euro(Math.max(0,total-pago()))+'.',lista:'Ya puedes calcular el cambio.'})[estado]
   q('.vuelta').hidden=estado!=='lista'
   q('.vuelta input').value='';q('.vuelta output').textContent=''
  }
  function dibujar(){
   const m=q('.modelo'),dato=q('.dato')
   if(t===5){compra();return}
   m.innerHTML='';dato.textContent=''
   if(t===0){
    const d=q('select').selectedIndex+1,total=10**d,r=q('[type=range]')
    r.max=total
    const n=r.valueAsNumber
    q('.ajustes b').textContent=n+' / '+total
    m.innerHTML='<div class="caja" style="--columnas:'+(d===3?40:10)+';--filas:'+(d===1?1:d===2?10:25)+'">'+'<i class="lleno"></i>'.repeat(n)+'<i></i>'.repeat(total-n)+'</div>'
    const miles=n*10**(3-d)
    dato.textContent=n+' / '+total+' = '+numero(n,d)+' = '+miles+(miles===1?' milésima':' milésimas')
   }else if(t===1){
    const xs=M.marcas(camino),d=camino.length+1,fmt=x=>numero(x/10**(3-d),d)
    m.innerHTML='<h3>'+ordenes[d]+'</h3><div class="recta">'+xs.slice(0,-1).map((x,i)=>btn('z'+i,'<span>'+i+'</span>')).join('')+'</div><div class="extremos">'+fmt(xs[0])+'<span>'+fmt(xs[10])+'</span></div><div class="tramos">'+xs.slice(0,-1).map((x,i)=>btn('z'+i,fmt(x)+' – '+fmt(xs[i+1]))).join('')+'</div>'
    m.querySelectorAll('.recta button').forEach((el,i)=>el.setAttribute('aria-label','Tramo '+fmt(xs[i])+' a '+fmt(xs[i+1])))
    m.querySelectorAll('[data-id="z'+marca+'"]').forEach(el=>el.setAttribute('aria-pressed','true'))
    q('[data-id="subir"]').disabled=!camino.length
    dato.textContent='Cada tramo mide '+fmt(xs[1]-xs[0])+'. '+(d===3?'Seleccionado · '+fmt(xs[marca])+' a '+fmt(xs[marca+1]):'Pulsa para ampliar.')
   }else if(t===2){
    const x=cantidad('x')
    if(x===null||x>9999){dato.textContent='Escribe de 0 a 9,999 con hasta tres decimales.';return}
    const d=Math.max(1,(valor('x').trim().split(/[.,]/)[1]||'').length)
    const cifras=String(x).padStart(4,'0').split('')
    m.innerHTML='<div class="posiciones">'+cifras.map((v,i)=>'<div><small>'+ordenes[i]+'</small><b>'+v+'</b></div>').join('')+'</div><h3>'+M.letras(x,d)+'</h3>'
    dato.textContent=numero(x)+' = '+cifras.map((v,i)=>numero(+v,i)).join(' + ')
   }else if(t===3){
    const a=cantidad('a'),b=cantidad('b')
    if(a===null||b===null){dato.textContent='Escribe dos masas positivas o cero, con hasta tres decimales.';return}
    const k=Math.sign(a-b)
    m.innerHTML='<div class="balanza" style="--giro:'+(-k*11)+'deg"><div class="brazo"><b>A</b><b>B</b></div></div>'
    dato.textContent=numero(a)+' kg '+(k===0?'=':k>0?'>':'<')+' '+numero(b)+' kg'
   }else{
    const x=cantidad('x'),pos=q('select').selectedIndex
    if(x===null||x>99999){dato.textContent='Escribe de 0 a 99,999 con hasta tres decimales.';return}
    const u=10**(3-pos),a=Math.floor(x/u),z=M.redondear(x,pos),s=numero(x),i=s.indexOf(',')+1+pos
    m.innerHTML='<h3>'+s.slice(0,i)+'<mark>'+s[i]+'</mark>'+s.slice(i+1)+'</h3><div class="escala"><b style="left:'+100*(x%u)/u+'%"></b></div><div class="extremos">'+numero(a,pos)+'<span>'+numero(a+1,pos)+'</span></div>'
    dato.textContent='La cifra marcada es '+s[i]+'. '+s+' ≈ '+numero(z/u,pos)
   }
  }
  function nuevo(){
   actual=generar(t);pista=0;q('form span').textContent=actual[0];q('form input').value='';q('form output').textContent=''
  }
  root.oninput=e=>{
   if(e.target.matches('form input'))return
   if(e.target.dataset.campo==='cambio'){q('.vuelta output').textContent='';return}
   if(t===0&&e.target.tagName==='SELECT'){
    const r=q('[type=range]'),nuevo=10**(e.target.selectedIndex+1),n=Math.round(r.valueAsNumber*nuevo/Number(r.max))
    r.max=nuevo;r.value=n
   }
   dibujar()
  }
  function devolver(ayuda){
   const {total,cambio}=M.caja(cesta,pago())
   if(cambio===null)return
   const monedasCambio=M.desglosar(cambio).map((v,i)=>v?v+' × '+euro(monedas[i]):'').filter(Boolean).join(' + ')
   const ok=M.leer(valor('cambio'),2)===cambio
   q('.vuelta output').textContent=ok||ayuda?(ok?'¡Correcto! ':'')+euro(pago())+' − '+euro(total)+' = '+euro(cambio)+'. '+(monedasCambio||'Pago exacto.'):'Resta el total a lo entregado. Escribe euros con hasta dos decimales.'
   if(ok||ayuda){
    const cuenta=document.createElement('pre')
    cuenta.textContent='  '+euro(pago()).padStart(8)+'\n− '+euro(total).padStart(8)+'\n──────────\n  '+euro(cambio).padStart(8)
    q('.vuelta output').append(cuenta)
   }
  }
  root.onkeydown=e=>{if(e.key==='Enter'&&e.target.dataset.campo==='cambio')devolver(false)}
  root.onclick=e=>{
   const id=e.target.closest('button')?.dataset.id
   if(id===undefined)return
   if(/^\d$/.test(id)){iniciar(+id);q('nav').children[t].focus();return}
   if(id==='pista'){q('form output').textContent=pista++?actual[3]:actual[2];return}
   if(id==='nuevo'){nuevo();q('form input').focus();return}
   if(id==='igual'){q('[data-campo="a"]').value='0,5';q('[data-campo="b"]').value='0,50'}
   if(id==='reset'){camino='';marca=0}
   if(id==='subir'){marca=Number(camino.slice(-1));camino=camino.slice(0,-1)}
   if(id.startsWith('z')){
    if(camino.length<2){camino+=id[1];marca=0}else marca=Number(id[1])
   }
   if(id==='ver'||id==='ayuda'){devolver(id==='ayuda');return}
   if(id==='quitar')pagos.pop()
   if(id==='vaciar'){cesta.fill(0);pagos=[]}
   if(/^[arp]\d$/.test(id)){
    const i=+id[1]
    if(id[0]==='p'){
     if(pago()+monedas[i]>1000){q('.recibo').textContent='No puedes entregar más de 10 €. Ya has entregado '+euro(pago())+'.';return}
     pagos.push(monedas[i])
    }else cesta[i]=Math.max(0,Math.min(99,cesta[i]+(id[0]==='a'?1:-1)))
   }
   dibujar()
   if(id.startsWith('z'))q('.tramos [aria-pressed]').focus()
  }
  root.onsubmit=e=>{
   e.preventDefault()
   const s=q('form input').value
   q('form output').textContent=M.leer(s)===actual[1]?'¡Correcto! '+actual[3]:'Prueba de nuevo. '+actual[2]
  }
  iniciar(0)
  return ()=>root.remove()
 }
 globalThis.Mat5Puerto={montar}
})()
