;(() => {
  // Cada fila contiene a/b, c/d y, para el puzle, la operación.
  const retos = {
    balanza:[[2,3,3,4],[3,5,1,2],[2,4,3,6],[1,3,2,5],[5,6,4,5],[3,4,6,8]],
    puzle:[[1,2,1,3,'+'],[3,4,1,2,'−'],[2,5,1,2,'+'],[5,6,1,4,'−'],[1,3,1,6,'+'],[2,3,2,6,'−']],
    mosaico:[[2,3,3,4],[1,2,2,5],[3,5,2,3],[3,4,3,4],[1,3,4,5],[2,5,5,6]],
    encaje:[[3,4,1,4],[2,3,1,6],[1,2,1,3],[3,4,1,2],[2,5,4,5],[5,6,1,4]]
  }
  function mcd(a,b){return b?mcd(b,a%b):a}
  function calcular([a,b,c,d,op]){
    const unidad=b*d/mcd(b,d)
    const izq=a*unidad/b, der=c*unidad/d
    const divisor=mcd(izq,der)
    return {unidad,izq,der,balanza:Math.sign(izq-der),
      puzle:op==='+'?izq+der:izq-der,mosaico:a*c,encaje:[izq/divisor,der/divisor]}
  }
  if(typeof module!=='undefined'){module.exports={retos,calcular};return}
  const nombres=['Balanza','Puzle','Mosaico','¿Cuántas caben?']
  const barra=(k,n,tono='')=>'<div class="regla '+tono+'" role="img" aria-label="'+k+' de '+n+'">'+
    Array.from({length:n},(_,i)=>'<i class="'+(i<k?'pintada':'')+'"></i>').join('')+'</div>'
  class Geometria extends HTMLElement {
    connectedCallback(){
      if(this.firstElementChild)return
      this.innerHTML=`<div class="estudio"><h2>Taller de geometría</h2>
        <div class="puestos"></div><div class="mesas"></div></div>`
      const puestos=this.querySelector('.puestos')
      const mesas=this.querySelector('.mesas')
      Object.keys(retos).forEach((id,j)=>{
        const boton=document.createElement('button')
        boton.textContent='0'+(j+4)+' · '+nombres[j]
        puestos.append(boton)
        const mesa=document.createElement('section')
        mesa.hidden=true
        mesas.append(mesa)
        boton.onclick=()=>{
          Array.from(mesas.children).forEach(m=>m.hidden=m!==mesa)
          Array.from(puestos.children).forEach(b=>b.setAttribute('aria-pressed',String(b===boton)))
        }
        let indice=0
        const iniciar=()=>{
          let intentos=0, ayuda=false, fin=false
          const fila=retos[id][indice]
          const [a,b,c,d,op]=fila
          const {unidad,izq,der,balanza,puzle,mosaico,encaje}=calcular(fila)
          const A=a+'/'+b, B=c+'/'+d
          const titulo=[A+'  ?  '+B,A+' '+op+' '+B,A+' de '+B,'¿Cuántas piezas de '+B+' caben en '+A+'?'][j]
          const teoria=[
            'Las dos barras representan la misma unidad. Compara la parte coloreada de cada una.',
            'Elige el menor denominador común. Cuenta las partes de cada barra y opera con los numeradores.',
            'Marca las columnas de la primera fracción y las filas de la segunda. Cuenta las casillas donde se cruzan.',
            'La barra verde es la cantidad disponible. La naranja es una pieza. Añade piezas enteras y luego partes de otra.'
          ][j]
          const pista=[
            'Con denominador '+unidad+', compara '+izq+' con '+der+'.',
            'La primera barra ocupa '+izq+' partes de '+unidad+' y la segunda '+der+'.',
            'Selecciona '+a+' columnas y '+c+' filas. Cada cruce vale 1/'+(b*d)+'.',
            'Cada pieza ocupa '+der+' divisiones pequeñas. La cantidad disponible ocupa '+izq+'.'
          ][j]
          mesa.innerHTML=`<div class="manipular"><div class="modelo"></div></div>
          <div class="receta"><strong>CERO · RETO ${indice+1} / ${retos[id].length}</strong>
          <h3>${titulo}</h3><p>${teoria}</p><div class="respuesta"></div>
          <button class="ver">Comprobar</button> <button class="pista">Pista</button>
          <p role="status"></p><button class="otro">Otro reto →</button> <button class="mapa">Ver taller</button></div>`
          const get=s=>mesa.querySelector(s)
          const modelo=get('.modelo'), respuesta=get('.respuesta'), mensaje=get('[role=status]')
          let comprobar
          function evaluar(valor,ok,error,resultado){
            if(fin)return
            fin=ok
            mensaje.textContent=ok?'¡Exacto! '+resultado:error
            if(ok)mesa.querySelectorAll('.modelo button,.respuesta button,input,select,.ver,.pista').forEach(el=>el.disabled=true)
            mesa.dispatchEvent(new CustomEvent('cdc-intento',{bubbles:true,detail:{
              actividad:id,nivel:1,indice,respuesta:valor,acierto:ok,ayuda,intentos:++intentos
            }}))
          }
          function rango(texto,max){
            const label=document.createElement('label')
            label.innerHTML=texto+' <output>0</output><input type="range" min="0" max="'+max+'" value="0">'
            respuesta.append(label)
            const campo=label.querySelector('input')
            campo.addEventListener('input',()=>{label.querySelector('output').textContent=campo.value;mensaje.textContent=''})
            return campo
          }
          if(id==='balanza'){
            modelo.innerHTML=A+barra(a,b)+B+barra(c,d,'naranja')+
              '<div class="fiel" aria-hidden="true"><div></div>▲</div>'
            respuesta.innerHTML='<label>Relación <select><option value="">Elige</option><option value="-1">&lt;</option><option value="0">=</option><option value="1">&gt;</option></select></label>'
            comprobar=()=>{
              const v=get('select').value
              if(!v){mensaje.textContent='Elige un signo.';return}
              get('.fiel div').style.transform='rotate('+(-balanza*9)+'deg)'
              evaluar(Number(v),Number(v)===balanza,'El lado que baja tiene más cantidad. Si queda horizontal, son iguales.',A+' '+['<','=','>'][balanza+1]+' '+B)
            }
          }
          if(id==='puzle'){
            const den=rango('Denominador',b*d)
            const num=rango('Numerador del resultado',unidad)
            const dibujar=()=>{
              const n=Number(den.value)
              modelo.innerHTML=n&&n%b===0&&n%d===0?
                A+barra(a*n/b,n)+B+barra(c*n/d,n,'naranja'):
                A+barra(a,b)+B+barra(c,d,'naranja')+'Busca un múltiplo de '+b+' y de '+d+'.'
            }
            den.oninput=dibujar
            dibujar()
            comprobar=()=>{
              const n=Number(den.value),k=Number(num.value)
              evaluar([k,n],n===unidad&&k===puzle,n!==unidad?'Busca el primer múltiplo positivo que compartan ambos denominadores.':'Mantén el denominador y revisa la operación de las partes.',titulo+' = '+puzle+'/'+unidad)
            }
          }
          if(id==='mosaico'){
            const x=rango('Columnas',b),y=rango('Filas',d),total=rango('Cruces',b*d)
            const dibujar=()=>{
              modelo.innerHTML='<div class="cuadricula" style="grid-template-columns:repeat('+b+',1fr)">'+
                Array.from({length:b*d},(_,i)=>'<i class="'+(i%b<x.value?'col ':'')+(Math.floor(i/b)<y.value?'fila':'')+'"></i>').join('')+'</div>Cuenta los cuadros rayados. En total hay '+b*d+' casillas.'
            }
            x.oninput=y.oninput=dibujar
            dibujar()
            comprobar=()=>{
              const k=Number(total.value)
              evaluar([+x.value,+y.value,k],+x.value===a&&+y.value===c&&k===mosaico,
                +x.value!==a||+y.value!==c?'Revisa los numeradores de las dos fracciones.':'Cuenta solo la intersección.',A+' × '+B+' = '+mosaico+'/'+b*d)
            }
          }
          if(id==='encaje'){
            const enteras=rango('Piezas enteras',Math.floor(unidad/der)+1)
            const partes=rango('Trozos de otra pieza (cada pieza tiene '+der+')',der-1)
            const dibujar=()=>{
              const k=enteras.value*der+Number(partes.value)
              modelo.innerHTML='Cantidad '+A+barra(izq,unidad)+'Una pieza '+B+barra(der,unidad,'naranja')+
                'Tu montaje'+barra(k,unidad,'naranja')+(k>unidad?'Sobresalen '+(k-unidad)+' divisiones.':'')
            }
            enteras.oninput=partes.oninput=dibujar
            dibujar()
            comprobar=()=>{
              const k=enteras.value*der+Number(partes.value)
              evaluar([k,der],k===izq,k<izq?'Aún queda espacio.':'Tu montaje supera la cantidad disponible.',A+' ÷ '+B+' = '+encaje[0]+(encaje[1]===1?'':'/'+encaje[1]))
            }
          }
          get('.ver').onclick=()=>comprobar()
          get('.pista').onclick=()=>{ayuda=true;mensaje.textContent=pista}
          get('.otro').onclick=()=>{indice=(indice+1)%retos[id].length;iniciar();get('h3').tabIndex=-1;get('h3').focus()}
          get('.mapa').onclick=()=>{mesa.hidden=true;boton.removeAttribute('aria-pressed');boton.focus()}
        }
        iniciar()
      })
    }
  }
  customElements.define('cdc-geometria',Geometria)
})()
