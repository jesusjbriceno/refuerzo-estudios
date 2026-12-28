(() => {
 const motor=globalThis.Mat5Operaciones
 const tabs=['Multiplicar','Dividir','Comprobar','Repartir','Distributiva','Jerarquía']
 const notas=[
  'Empieza por la derecha y no olvides la llevada.',
  'Si el divisor no cabe, escribe 0 en el cociente.',
  'Producto = divisor × cociente + resto.',
  'Si sobran cristales, necesitas una caja más para enviarlos todos.',
  'Multiplica cada parte por el mismo factor.',
  'Paréntesis → × y ÷ → + y −.'
 ]
 function montar(host){
  const root=document.createElement('section')
  root.className='mina5'
  host.replaceChildren(root)
  let t=0,modo=0,f,k,ayuda
  const q=s=>root.querySelector(s)
  const btn=(a,s)=>'<button type="button" data-id="'+a+'">'+s+'</button>'
  function iniciar(actividad){
   f=actividad;k=0
   root.innerHTML='<nav aria-label="Talleres de la mina">'+tabs.map((x,j)=>btn(j,x)).join('')+'</nav><article><div class="guia"><div class="atlas"></div><div><h2>'+f.titulo+'</h2>'+f.regla+'</div></div><p class="nota" role="note"><b>Recuerda.</b> '+notas[t]+'</p><div class="mesa"><pre></pre><div class="reto"></div></div><div class="mandos">'+btn('nuevo','Nuevo reto')+([1,4].includes(t)?btn('modo',t===1?(modo?'Usar 2 cifras':'Usar 3 cifras'):(modo?'Usar suma':'Usar resta')):'')+(t<2?'<details><summary>Elegir números</summary><form class="libre"><input aria-label="'+(t?'Dividendo':'Multiplicando')+'" required type="number" min="0" max="999999"> '+(t?'÷':'×')+' <input aria-label="'+(t?'Divisor':'Multiplicador')+'" type="number" min="'+(t?10:1)+'" max="999" required><button>Empezar</button></form></details>':'')+'</div><details class="hist"><summary>Revisar mis pasos</summary><ol></ol></details></article>'
   q('nav').children[t].setAttribute('aria-current','page')
   pintar()
  }
  function pintar(){
   ayuda=0
   const p=f.pasos[k]
   q('pre').textContent=p?p.tabla:f.fin
   q('pre').scrollTop=q('pre').scrollHeight
   q('ol').replaceChildren(...f.pasos.slice(0,k).map(x=>{const li=document.createElement('li');li.textContent=x.razon;return li}))
   q('.reto').innerHTML=(k?'<div class="log">'+f.pasos[k-1].razon+'</div>':'')+(p?'<small>PASO '+(k+1)+' DE '+f.pasos.length+'</small><form class="respuesta"><label>'+p.pregunta+'<input autocomplete="off" inputmode="numeric" maxlength="15"></label><button>Comprobar</button> '+btn('pista','Pista')+'</form><output aria-live="polite"></output>':'<h3 tabindex="-1">¡Trabajo terminado!</h3>Revisa los pasos o prueba otro reto.')+(k?btn('atras','Repetir paso anterior'):'')
  }
  root.onsubmit=e=>{
   e.preventDefault()
   if(e.target.className==='libre'){
    const [a,b]=Array.from(e.target.querySelectorAll('input'),x=>x.valueAsNumber)
    iniciar(t?motor.dividir(a,b):motor.multiplicar(a,b))
   }else{
    const input=q('.respuesta input'),s=input.value.replace(/\s/g,'')
    if(!/^\d+$/.test(s)||Number(s)!==f.pasos[k].valor){
     q('output').textContent='Prueba otra vez. '+f.pasos[k].pista
     input.select();return
    }
    k++;pintar()
   }
   q('.respuesta input,h3').focus()
  }
  root.onclick=e=>{
   const a=e.target.dataset.id
   if(a===undefined)return
   if(a==='atras'){k--;pintar();q('.respuesta input').focus();return}
   if(a==='pista'){
    const p=f.pasos[k]
    q('output').textContent=ayuda++?p.razon:p.pista
    return
   }
   if(a==='modo')modo=1-modo
   else if(a!=='nuevo'){t=Number(a);modo=0}
   iniciar(motor.taller(t,modo))
   q('nav').children[t].focus()
  }
  iniciar(motor.multiplicar(368,24))
  return ()=>root.remove()
 }
 globalThis.Mat5Mina={montar}
})()
