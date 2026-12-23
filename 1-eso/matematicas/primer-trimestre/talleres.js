// Cada taller conserva su estado mientras esté montada la sala.
;(() => {
  function montar(raiz, id, titulo, teoria, contenido) {
    raiz.innerHTML = '<h2>'+titulo+'</h2><p>'+teoria+'</p>'+contenido+
      '<p class="feedback" role="status"></p>'
    const get = s => raiz.querySelector(s)
    const decir = texto => {get('.feedback').textContent = texto}
    let intentos = 0
    function evaluar(indice, respuesta, acierto, texto, ayuda=false) {
      decir(texto)
      raiz.dispatchEvent(new CustomEvent('cdc-intento',{bubbles:true,detail:{
        actividad:id, nivel:1, indice, respuesta, acierto, ayuda, intentos:++intentos
      }}))
    }
    function reiniciar() { intentos=0; decir('') }
    return {get, decir, evaluar, reiniciar}
  }

  function fichas(raiz) {
    const {get,decir,evaluar,reiniciar} = montar(raiz,'fichas','La batalla de los signos',
      'Cada ficha verde suma 1 y cada ficha roja resta 1. El saldo es lo que vale toda la mesa. Una verde y una roja juntas valen 0.',
      `<button class="reset">1 · Practicar</button> <button class="reto">2 · Reto: 2 − (−3)</button>
       <h3></h3><p class="guia"></p><ol class="pasos"></ol><button class="menos">Añadir −1</button> <button class="mas">Añadir +1</button>
       <button class="par">Añadir pareja</button><div class="bandeja"></div>
       <output></output> <button class="cancelar">Cancelar parejas</button>`)
    let p,n,reto,fin
    // El reto se explica en tres pasos; el paso en curso se destaca y cuenta lo hecho.
    function pintarPasos() {
      const parejas=p-2, retiradas=parejas-n
      const pasos=[
        ['Añade 3 parejas. Aparecen las negativas que te faltan y el saldo sigue siendo 2. ('+parejas+' de 3)',parejas===3],
        ['Quita tres fichas −1 pulsándolas. Mira cómo cambia el saldo. ('+retiradas+' de 3)',retiradas===3],
        [fin?'El saldo final es el resultado: 2 − (−3) = 5.':'El saldo que quede será el resultado de 2 − (−3).',fin]
      ]
      const actual=pasos.findIndex(([,hecho])=>!hecho)
      get('.pasos').replaceChildren(...pasos.map(([texto,hecho],i)=>{
        const li=document.createElement('li')
        li.textContent=(hecho?'✓ ':'')+texto
        if(i===actual) li.setAttribute('aria-current','step')
        return li
      }))
    }
    function pintar() {
      if(reto) pintarPasos()
      const bandeja=get('.bandeja')
      bandeja.replaceChildren()
      for(let i=0;i<p+n;i++) {
        const positiva=i<p
        const boton=document.createElement('button')
        boton.textContent=positiva?'+1':'−1'
        boton.className=positiva?'mas':'menos'
        boton.setAttribute('aria-label','Retirar '+boton.textContent)
        boton.disabled=fin
        boton.onclick=()=>{
          if(reto && positiva) {
            evaluar(0,1,false,'Esa es positiva. Restar −3 significa quitar tres fichas −1, las rojas. Las verdes se quedan.')
            return
          }
          if(positiva) p--
          else n--
          if(reto) {
            fin=p-n===5
            if(fin) evaluar(0,5,true,'¡Exacto! Al quitar tres fichas −1, el saldo sube de 2 a 5. Restar −3 es lo mismo que sumar 3: 2 − (−3) = 2 + 3 = 5.')
            else decir('Has quitado una ficha −1: el saldo sube a '+(p-n)+'.'+(n?'':' Ya no quedan rojas: añade otra pareja.'))
          }
          pintar()
          ;(bandeja.children[i] || bandeja.lastChild || get('.par')).focus()
        }
        bandeja.append(boton)
      }
      get('output').textContent=p+' positivas · '+n+' negativas · Saldo: '+p+' − '+n+' = '+(p-n)
      get('.cancelar').disabled=reto||!p||!n
      get('button.mas').disabled=get('button.menos').disabled=reto||p+n>=24
      get('.par').disabled=fin||p+n>22||(reto&&p>=5)
    }
    function iniciar(guiado) {
      reiniciar()
      reto=guiado; p=2; n=reto?0:5; fin=false
      get('.reset').setAttribute('aria-pressed',String(!reto))
      get('.reto').setAttribute('aria-pressed',String(reto))
      get('h3').textContent=reto?'¿Cuánto es 2 − (−3)?':'¿Cambia el saldo al cancelar parejas?'
      get('.guia').textContent=reto?
        'Tienes 2 fichas +1. Restar −3 es quitar tres fichas −1, pero en la mesa no hay ninguna. El truco es añadir parejas: valen 0, así que no cambian el saldo.':
        'Añade fichas con los botones y pulsa cualquiera de la mesa para quitarla. Después pulsa «Cancelar parejas» y compara el saldo de antes y el de después. Aquí no hay fallos: prueba lo que quieras.'
      get('.pasos').hidden=!reto
      // En el reto solo se ve lo que sirve para resolverlo.
      for(const s of ['button.mas','button.menos','.cancelar']) get(s).hidden=reto
      pintar()
    }
    get('.reset').onclick=()=>iniciar(false)
    get('.reto').onclick=()=>iniciar(true)
    get('button.mas').onclick=()=>{p++;pintar()}
    get('button.menos').onclick=()=>{n++;pintar()}
    get('.par').onclick=()=>{p++;n++;pintar()}
    get('.cancelar').onclick=()=>{
      const k=Math.min(p,n)
      p-=k;n-=k;pintar()
      decir('Se han cancelado '+k+' parejas. El saldo sigue siendo '+(p-n)+'.')
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
        get('.bandeja').animate([{opacity:.25,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],350)
    }
    iniciar(false)
  }

  function orden(raiz) {
    const {get,evaluar,reiniciar}=montar(raiz,'orden','Desactiva la bomba',
      'Primero paréntesis, luego productos y divisiones, después sumas y restas. A igual prioridad sigue de izquierda a derecha.',
      '<h3></h3><div class="opciones"></div><button class="nuevo">Otra secuencia</button>')
    const series=[
      [['12 − 6 ÷ 3 × 2','6 ÷ 3','12 − 6','3 × 2'],['12 − 2 × 2','2 × 2','12 − 2'],['12 − 4','8','16']],
      [['9 − 4 − 2','9 − 4','4 − 2'],['5 − 2','3','7']],
      [['3 × (2 − 5) + 1','2 − 5','3 × 2','5 + 1'],['3 × (−3) + 1','3 × (−3)','−3 + 1'],['−9 + 1','−8','−10']]
    ]
    let i=0,paso=0
    function mostrar() {
      const [expr,...opciones]=series[i][paso]
      get('h3').textContent=expr+(paso===series[i].length-1?' = ?':' · ¿Qué resuelves primero?')
      const caja=get('.opciones')
      caja.replaceChildren()
      opciones.forEach((op,j)=>{
        const b=document.createElement('button')
        b.textContent=op
        b.onclick=()=>{
          if(j) return evaluar(i,j,false,'Revisa el orden y el signo de cada número.')
          paso++
          if(paso===series[i].length) {
            caja.replaceChildren()
            evaluar(i,Number(op.replace('−','-')),true,'¡Desactivada! Resultado '+op+'.')
          } else mostrar()
        }
        if(Math.random()<.5) caja.prepend(b)
        else caja.append(b)
      })
    }
    get('.nuevo').onclick=()=>{i=(i+1)%series.length;paso=0;reiniciar();mostrar()}
    mostrar()
  }

  function detector(raiz) {
    const {get,evaluar,reiniciar}=montar(raiz,'detector','Detector de divisibilidad',
      'Para 2 busca una cifra final par. Para 5 busca 0 o 5 y para 10 busca 0. Para 3 y 9 comprueba la suma de las cifras.',
      '<h3></h3><div class="opciones"></div><button class="ver">Comprobar</button> <button class="nuevo">Otro número</button>')
    const divisores=[2,3,5,9,10], numeros=[135,123,90,42,100,81,17]
    let i=0
    function mostrar(){
      reiniciar()
      get('.ver').disabled=false
      get('h3').textContent='Selecciona todos los divisores de '+numeros[i]
      get('.opciones').innerHTML=divisores.map(x=>'<button aria-pressed="false">'+x+'</button>').join(' ')
      get('.opciones').querySelectorAll('button').forEach(b=>b.onclick=()=>{
        b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))
      })
    }
    get('.ver').onclick=()=>{
      const elegidos=[...raiz.querySelectorAll('[aria-pressed=true]')].map(b=>Number(b.textContent))
      const x=numeros[i], error=divisores.find(d=>elegidos.includes(d)!==(x%d===0))
      evaluar(i,elegidos,!error,error?'Revisa el '+error+'. '+([3,9].includes(error)?'Las cifras suman '+[...String(x)].reduce((a,b)=>a+Number(b),0)+'.':'Termina en '+x%10+'.'):'¡Correcto! Has identificado todos los divisores de la lista.')
      get('.ver').disabled=!error
    }
    get('.nuevo').onclick=()=>{i=(i+1)%numeros.length;mostrar()}
    mostrar()
  }

  function criba(raiz) {
    const {get,evaluar,reiniciar}=montar(raiz,'criba','Criba de Eratóstenes',
      'El 1 no es primo ni compuesto. Elige el menor número aún sin clasificar para tachar sus múltiplos desde su cuadrado.',
      '<div class="tabla"></div><button class="nuevo">Reiniciar</button>')
    function mostrar(){
      reiniciar()
      const tabla=get('.tabla')
      tabla.replaceChildren()
      let paso=0
      for(let x=1;x<=100;x++){
        const b=document.createElement('button')
        b.textContent=x
        b.disabled=x===1
        b.onclick=()=>{
          if(x!==[2,3,5,7][paso]) return evaluar(0,x,false,'Busca el primer número sin marcar desde arriba a la izquierda.')
          b.disabled=true;b.className='primo'
          b.setAttribute('aria-label',x+', primo')
          for(let k=x*x;k<=100;k+=x){
            tabla.children[k-1].disabled=true
            tabla.children[k-1].setAttribute('aria-label',k+', tachado')
          }
          if(++paso===4){
            for(const celda of tabla.children){
              const valor=Number(celda.textContent)
              if(!celda.disabled) celda.className='primo'
              celda.disabled=true
              if(celda.className==='primo') celda.setAttribute('aria-label',valor+', primo')
            }
            evaluar(0,25,true,'Quedan 25 primos. El siguiente primo es 11 y su cuadrado ya supera 100.')
          }
        }
        tabla.append(b)
      }
    }
    get('.nuevo').onclick=mostrar
    mostrar()
  }
  window.CdcTalleres={montar,fichas,orden,detector,criba}
})()
