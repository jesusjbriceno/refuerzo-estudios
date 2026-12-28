function Len5Lector(box,l,g,figura,salir,aprobar){
  const q=s=>box.querySelector(s)
  const correcta=g.idea[g.principal]
  const retos=[...l.retos,
    ['¿Qué idea resume el relato completo?',g.idea,g.principal,'Piensa qué une el comienzo y el final.',correcta],
    ['¿Qué detalle aparece en el texto, pero no resume la historia?',g.idea,g.idea.indexOf(g.detalle),'Busca un hecho pequeño que puedas localizar en una escena.',g.detalle+' Es un hecho concreto dentro de una historia más amplia.'],
    g.prueba]
  const palabras=s=>s.replace(/[\p{L}]+/gu,w=>Object.hasOwn(g.glosario,w.toLowerCase())?'<button class="lpal">'+w+'</button>':w)
  let paso=-2
  function abrir(){
    const r=retos[paso], orden=paso===retos.length, final=paso>retos.length
    const titulo=paso===-2?'Observa y predice':paso===-1?'Haz una pausa':orden?'Reconstruye la historia':final?'Dale voz al relato':paso===retos.length-1?'Encuentra la prueba':'Lee entre líneas'
    box.innerHTML=`<div class="lpage"><article><button class="lsala">Los tres libros</button>
    <small>${l.titulo}</small><h2>${l.cuento}</h2><div class="lpaisaje ${l.id}"></div>
    ${Len5HojaPlegada(l.id)}
    ${paso===-2?'<p>'+g.imagen+'</p>':'<small>Pulsa las palabras subrayadas para descubrir su significado.</small><p>'+palabras(l.inicio)+'</p><p>'+palabras(l.pausa)+'</p>'}
    ${paso>=0?'<p>'+palabras(l.fin)+'</p><p>'+palabras(g.cierre)+'</p>':''}</article>
    <section><div class="lgesto">${figura(final?7:paso<0?paso+2:paso%2?6:2,'ltilo')}</div>
    <h3 tabindex="-1">${titulo}</h3>
    ${paso===-2?'<p>'+l.antes+'</p><label>¿Qué crees que ocurrirá?<textarea rows="2" placeholder="Creo que… porque veo…"></textarea></label><small>Tu hipótesis se conserva solo durante esta lectura.</small>':paso===-1?'<p>Busca una pista en lo que has leído. ¿Qué te hace pensar que tu predicción es posible?</p>':r?'<p>'+r[0]+'</p>':orden?'<p>Elige los hechos del primero al último.</p><ol></ol>':
    '<p>'+l.oral+'</p><blockquote>'+g.voz+'</blockquote><small>Una barra indica una pausa breve. Dos, una pausa más larga.</small><p>'+g.tono+'</p><h4>Tu opinión</h4><p>'+g.debate+'</p><details><summary>Comparar con una posible respuesta</summary><p>'+g.modelo+'</p><p>¿Has explicado tu idea con una pista del texto? Puedes llegar a otra conclusión.</p></details>'}
    <div class="lopciones"></div><p role="status"></p><button class="lsig" ${r||orden?'hidden':''}>${final?'Elegir otro libro':paso===-2?'Empezar a leer':paso===-1?'Descubrir el final':orden?'Leer en voz alta':'Continuar'}</button></section></div>`
    q('.lsala').onclick=salir
    if(paso>=0 && hipotesis){
      const nota=document.createElement('p')
      nota.textContent='Tu predicción fue «'+hipotesis+'». ¿Qué acertaste? ¿Qué te sorprendió?'
      q('article').append(nota)
    }
    box.querySelectorAll('.lpal').forEach(b=>{
      b.setAttribute('aria-expanded','false')
      b.onclick=()=>{
        if(b.nextElementSibling?.classList.contains('ldef') && b.getAttribute('aria-expanded')==='true'){
          b.nextElementSibling.remove();b.setAttribute('aria-expanded','false');return
        }
        const d=document.createElement('span')
        d.className='ldef';d.setAttribute('role','status')
        b.after(d);d.textContent=' ('+g.glosario[b.textContent.toLowerCase()]+') '
        b.setAttribute('aria-expanded','true')
      }
    })
    const next=q('.lsig')
    next.onclick=()=>{
      if(final)return salir()
      if(paso===-2)hipotesis=q('textarea').value.trim()
      paso++;abrir()
    }
    function resultado(ok,msg){
      q('.lgesto').innerHTML=figura(ok?4:5,'ltilo')
      q('[role=status]').textContent=(ok?'¡Bien visto! ':'Pista de Tilo. ')+msg
      if(ok){
        box.querySelectorAll('.lop').forEach(b=>b.disabled=true)
        next.hidden=false;next.focus()
        if(orden)aprobar()
      }
    }
    function opcion(t,fn){
      const b=document.createElement('button')
      b.className='lop';b.textContent=t;b.onclick=()=>fn(b)
      q('.lopciones').append(b)
    }
    if(r)r[1].forEach((t,j)=>opcion(t,b=>{
      if(j===r[2])b.classList.add('lacierto')
      resultado(j===r[2],j===r[2]?r[4]:r[3])
    }))
    if(orden){
      let pos=0
      const indices=g.orden.map((_,j)=>j)
      for(let j=indices.length-1;j>0;j--){
        const k=Math.floor(Math.random()*j)
        ;[indices[j],indices[k]]=[indices[k],indices[j]]
      }
      indices.forEach(j=>opcion(g.orden[j],b=>{
        if(j!==pos)return resultado(false,j>pos?'Eso sucede más tarde. Busca lo que ocurrió antes.':'Busca el hecho siguiente.')
        const li=document.createElement('li');li.textContent=b.textContent;q('ol').append(li)
        b.disabled=true;b.classList.add('lacierto')
        if(++pos===indices.length)return resultado(true,'Has reconstruido el relato. Cuenta qué cambió entre el primer hecho y el último.')
        q('.lgesto').innerHTML=figura(3,'ltilo')
        q('[role=status]').textContent='¡En su sitio! ¿Qué pasó después?'
        q('.lop:enabled').focus()
      }))
    }
    q('h2').tabIndex=-1; q('h2').focus({preventScroll:true})
    box.scrollIntoView({block:'start'})
  }
  let hipotesis=''
  abrir()
}


