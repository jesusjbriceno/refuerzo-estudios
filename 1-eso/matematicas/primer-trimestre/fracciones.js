;(() => {
  // Cada pedido contiene numerador, denominador y partición de la segunda barra.
  const pedidos = [[3,4,8],[1,2,6],[2,3,9],[3,5,10],[4,6,3],[2,8,4],[5,6,12],[4,4,8]]
  const equivalente = (a,b,c,d) => b>0 && d>0 && a*d===b*c
  const mezclas=[[7,4],[5,3],[9,4],[6,3],[11,5],[8,6],[5,2],[13,6]]
  function repartir(k,b){
    return {enteros:Math.floor(k/b),resto:k%b,
      vasos:[0,1,2].map(i=>Math.min(b,Math.max(0,k-i*b)))}
  }
  if(typeof module!=='undefined'){
    module.exports={pedidos,equivalente,mezclas,repartir}
    return
  }
  class Taller extends HTMLElement {
    connectedCallback(){
      if(this.firstElementChild) return
      this.innerHTML = `
      <nav class="salas" aria-label="Salas de fracciones"><button aria-pressed="true">Obrador</button><button aria-pressed="false">Geometría</button><button aria-pressed="false">Mercado</button></nav>
      <cdc-mercado hidden></cdc-mercado>
      <cdc-geometria hidden></cdc-geometria>
      <div class="obrador">
        <h2>El taller de las proporciones</h2>
        <div class="estaciones">
          <button>01 · Pizzería</button>
          <button>02 · Muro de fracciones</button>
          <button>03 · Mezclas</button>
        </div>
        <section hidden>
          <div class="manipular">
            <div class="pizza" role="img"></div>
            <div class="muro"></div>
            <div class="laboratorio" hidden>
              <div class="vasos" aria-hidden="true"></div>
              <p class="lectura"></p>
            </div>
            <div class="porciones">
              <button aria-label="Quitar una parte">−</button>
              <output></output>
              <button aria-label="Añadir una parte">+</button>
            </div>
          </div>
          <div class="receta">
            <strong>CERO · PEDIDO <span></span></strong>
            <h3></h3>
            <p class="explica"></p>
            <div class="mixto" hidden>
              <label>Unidades completas <select class="enteros"></select></label>
              <label>Partes que sobran <select class="resto"></select></label>
            </div>
            <button class="ver">Comprobar</button>
            <button class="pista">Pista</button>
            <p role="status"></p>
            <button class="otro">Otro pedido →</button>
            <button class="mapa">Ver obrador</button>
          </div>
        </section>
      </div>`
      const get = s=>this.querySelector('.obrador').querySelector(s)
      const salas=this.querySelectorAll('.salas button')
      salas.forEach((boton,i)=>boton.onclick=()=>{
        this.querySelector('.obrador').hidden=i!==0
        this.querySelector('cdc-geometria').hidden=i!==1
        this.querySelector('cdc-mercado').hidden=i!==2
        salas.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
      })
      const tabs=[...this.querySelectorAll('.estaciones button')]
      const estados=tabs.map(()=>({indice:0, cantidad:0, intentos:0, ayuda:false, fin:false, mensaje:''}))
      let modo=0
      const actual=()=>estados[modo]
      const cambio=delta=>{
        const e=actual()
        if(e.fin)return
        e.cantidad+=delta
        e.mensaje=''
        pintar()
      }
      function pintar(){
        const e=actual()
        const lab=modo===2
        tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(modo===i)))
        get('.laboratorio').hidden=get('.mixto').hidden=!lab
        get('.pizza').hidden=modo!==0
        get('.muro').hidden=modo!==1
        get('.otro').textContent=lab?'Otra mezcla →':'Otro pedido →'
        if(lab){
          const [a,b]=mezclas[e.indice]
          const {vasos}=repartir(e.cantidad,b)
          get('.receta span').textContent=(e.indice+1)+' / '+mezclas.length
          get('h3').textContent='Prepara '+a+'/'+b+' de litro.'
          get('.explica').textContent='Cada vaso contiene 1 litro. Añade medidas de 1/'+b+' L y cuenta los vasos llenos y las partes que quedan en el último.'
          get('.vasos').innerHTML=vasos.map(v=>'<div class="vaso">'+
            Array.from({length:b},(_,i)=>'<i class="'+(i<v?'liquido':'')+'"></i>').join('')+'</div>').join('')
          get('.lectura').textContent=vasos.map(v=>v+'/'+b+' L').join('   ·   ')
          get('output').textContent=e.cantidad+'/'+b+' L'
          get('.porciones button:first-child').disabled=e.fin||!e.cantidad
          get('.porciones button:last-child').disabled=e.fin||e.cantidad===3*b
          for(const [clave,limite] of [['enteros',4],['resto',b]]){
            const campo=get('.'+clave)
            if(campo.options.length!==limite+1)
              campo.replaceChildren(new Option('—',''),...Array.from({length:limite},(_,i)=>new Option(i,i)))
            campo.value=e[clave]??''
            campo.disabled=e.fin
            campo.onchange=()=>{e[clave]=campo.value;e.mensaje='';get('[role=status]').textContent=''}
          }
          get('.ver').disabled=get('.pista').disabled=e.fin
          get('[role=status]').textContent=e.mensaje
          return
        }
        const [a,b,d]=pedidos[e.indice]
        const n=modo?d:b
        get('.receta span').textContent=(e.indice+1)+' / '+pedidos.length
        get('h3').textContent=modo?'Iguala '+a+'/'+b+' en la segunda barra.':'Sirve '+a+'/'+b+' de pizza.'
        get('.explica').textContent=modo?
          'Las barras miden lo mismo. Dos fracciones son equivalentes cuando cubren la misma longitud.':
          'El denominador indica en cuántas partes iguales se corta la pizza. El numerador indica cuántas debes servir.'
        const pizza=get('.pizza')
        pizza.hidden=!!modo
        get('.muro').hidden=!modo
        pizza.style.setProperty('--paso',360/n+'deg')
        pizza.style.setProperty('--porcion',360*e.cantidad/n+'deg')
        pizza.setAttribute('aria-label',e.cantidad+' de '+n+' porciones servidas')
        if(modo){
          const barra=(k,total)=>'<b>'+k+'/'+total+'</b><div class="barra">'+
            Array.from({length:total},(_,i)=>'<i class="'+(i<k?'llena':'')+'"></i>').join('')+'</div>'
          get('.muro').innerHTML=barra(a,b)+barra(e.cantidad,d)
        }
        get('output').textContent=e.cantidad+'/'+n
        get('.porciones button:first-child').disabled=e.fin||!e.cantidad
        get('.porciones button:last-child').disabled=e.fin||e.cantidad===n
        get('.ver').disabled=get('.pista').disabled=e.fin
        get('[role=status]').textContent=e.mensaje
      }
      tabs.forEach((t,i)=>t.onclick=()=>{
        modo=i
        get('section').hidden=false
        pintar()
      })
      get('.mapa').onclick=()=>{
        get('section').hidden=true
        tabs.forEach(t=>t.removeAttribute('aria-pressed'))
        tabs[modo].focus()
      }
      get('.porciones button:first-child').onclick=()=>cambio(-1)
      get('.porciones button:last-child').onclick=()=>cambio(1)
      get('.otro').onclick=()=>{
        const e=actual()
        Object.assign(e,{indice:(e.indice+1)%(modo===2?mezclas:pedidos).length,cantidad:0,intentos:0,ayuda:false,fin:false,mensaje:'',enteros:'',resto:''})
        pintar()
      }
      get('.pista').onclick=()=>{
        const e=actual()
        const [a,b,d]=pedidos[e.indice]
        e.ayuda=true
        if(modo===2){
          const [x,y]=mezclas[e.indice]
          e.mensaje='Divide '+x+' entre '+y+'. El cociente indica los litros completos y el resto, las partes sobrantes. Si no sobra nada, elige 0.'
          pintar()
          return
        }
        e.mensaje=modo?(d>b?'Multiplica ambos términos por '+d/b+'.':'Divide ambos términos entre '+b/d+'.'):
          'Usa + hasta que haya '+a+' partes de color en el plato.'
        pintar()
      }
      get('.ver').onclick=()=>{
        const e=actual()
        if(e.fin)return
        if(modo===2){
          const [x,y]=mezclas[e.indice]
          const {enteros,resto}=repartir(x,y)
          if(!e.enteros||!e.resto){
            e.mensaje='Elige los dos valores. Usa 0 si no queda ninguna parte.'
            pintar()
            return
          }
          e.fin=e.cantidad===x && Number(e.enteros)===enteros && Number(e.resto)===resto
          e.mensaje=e.cantidad!==x ? (e.cantidad<x?'Añade más líquido.':'Retira algo de líquido.') :
            Number(e.enteros)!==enteros?'Cuenta solo los vasos que llegan al borde.':
            Number(e.resto)!==resto?'Cuenta las franjas llenas del vaso incompleto.':
            '¡Exacto! '+x+'/'+y+' L = '+enteros+(resto?' '+resto+'/'+y:'')+' L. '+enteros+' × '+y+' + '+resto+' = '+x+'.'
          pintar()
          this.dispatchEvent(new CustomEvent('cdc-intento',{bubbles:true,detail:{
            actividad:'mezclas',nivel:1,indice:e.indice,respuesta:[e.cantidad,y],
            mixto:[Number(e.enteros),Number(e.resto),y],acierto:e.fin,ayuda:e.ayuda,intentos:++e.intentos
          }}))
          return
        }
        const [a,b,d]=pedidos[e.indice]
        const n=modo?d:b
        const k=e.cantidad
        e.fin=equivalente(a,b,k,n)
        e.mensaje=e.fin?(modo?'¡Coinciden! '+a+'/'+b+' = '+k+'/'+n+'. Ambas cubren lo mismo.':
          '¡Pedido listo! '+k+' de '+n+' porciones. Quedan '+(n-k)+' por servir de esta pizza.'):
          (k*b<a*n?'Te falta cantidad. Añade una parte.':'Te has pasado. Quita una parte.')
        pintar()
        this.dispatchEvent(new CustomEvent('cdc-intento',{bubbles:true,detail:{
          actividad:modo?'muro':'pizzeria',nivel:1,indice:e.indice,respuesta:[k,n],
          acierto:e.fin,ayuda:e.ayuda,intentos:++e.intentos
        }}))
      }
      tabs.forEach(t=>t.removeAttribute('aria-pressed'))
    }
  }
  customElements.define('cdc-fracciones',Taller)
})()
