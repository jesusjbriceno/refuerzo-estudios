;(() => {
  // Precio en céntimos/kg, peso en gramos, efectivo en céntimos, reparto.
  const caja=[['Naranjas',240,1250,500,1],['Peras',315,500,200,1],
    ['Cerezas',480,750,500,3],['Manzanas',225,1500,500,2],
    ['Uvas',350,1250,1000,2],['Melocotones',320,2250,1000,4]]
  const lupa=[400,730,125,806,39,999]
  const conversiones=[[3,4],[2,5],[1,8],[7,10],[9,20],[3,8]]
  function ticket([,precio,gramos,pago,personas]){
    const total=Math.floor((precio*gramos+500)/1000)
    return [total,pago-total,total/personas]
  }
  function leer(valor,digitos){
    const t=valor.trim().replace(',','.')
    if(!/^\d{1,5}(\.\d+)?$/.test(t))return null
    const [entero,decimal='']=t.split('.')
    if(decimal.length>digitos)return null
    return Number(entero+decimal.padEnd(digitos,'0'))
  }
  if(typeof module!=='undefined'){module.exports={caja,ticket,leer,lupa,conversiones};return}
  const fmt=(n,d=2)=>(n/10**d).toFixed(d).replace('.',',')
  class Mercado extends HTMLElement{
    connectedCallback(){
      if(this.firstElementChild)return
      this.innerHTML=`<div class="estudio"><h2>El mercado</h2>
      <div class="tiendas"><button>08 · Caja</button><button>09 · Microscopio</button><button>10 · Conversor</button></div>
      <div class="bancos"></div></div>`
      const bancos=this.querySelector('.bancos')
      const botones=[...this.querySelectorAll('.tiendas button')]
      botones.forEach((boton,j)=>{
        const id=['caja','microscopio','conversor'][j]
        const serie=[caja,lupa,conversiones][j]
        const mesa=document.createElement('section')
        mesa.hidden=true
        bancos.append(mesa)
        boton.onclick=()=>{
          for(const m of bancos.children)m.hidden=m!==mesa
          botones.forEach(b=>b.setAttribute('aria-pressed',String(b===boton)))
        }
        let indice=0
        function iniciar(){
          let intentos=0,ayuda=false,fin=false
          const dato=serie[indice]
          const get=s=>mesa.querySelector(s)
          mesa.innerHTML=`<div class="manipular"></div><div class="receta">
            <strong>CERO · RETO ${indice+1} / ${serie.length}</strong><h3></h3>
            <p class="explica"></p><form><div class="campos"></div>
            <button>Comprobar</button> <button type="button" class="pista">Pista</button></form>
            <p role="status"></p><button class="otro">Otro reto →</button> <button class="mapa">Ver mercado</button></div>`
          const modelo=get('.manipular'),mensaje=get('[role=status]')
          let pista,comprobar
          function campo(nombre,decimales){
            const label=document.createElement('label')
            label.textContent=nombre
            const input=document.createElement('input')
            input.inputMode=decimales?'decimal':'numeric'
            input.required=true
            label.append(input)
            get('.campos').append(label)
            return ()=>leer(input.value,decimales)
          }
          function evaluar(respuesta,ok,texto){
            fin=ok
            mensaje.textContent=(ok?'¡Exacto! ':'')+texto
            if(ok)mesa.querySelectorAll('form button,input,.manipular button').forEach(el=>el.disabled=true)
            mesa.dispatchEvent(new CustomEvent('cdc-intento',{bubbles:true,detail:{
              actividad:id,nivel:1,indice,respuesta,acierto:ok,ayuda,intentos:++intentos
            }}))
          }
          if(j===0){
            const [fruta,precio,g,pago,n]=dato
            const [total,cambio,cuota]=ticket(dato)
            modelo.innerHTML=`<div class="ticket"><b>Frutería · ${fruta}</b><hr>
              Precio · ${fmt(precio)} €/kg<br>Peso · ${fmt(g,3)} kg<hr>
              Pago · ${fmt(pago)} €<br>Personas · ${n}</div>`
            get('h3').textContent='Cobra la compra'
            get('.explica').textContent='Multiplica precio por peso. Redondea el total a céntimos antes de calcular el cambio y repartir el coste.'
            const campos=[campo('Total (€)',2),campo('Cambio (€)',2)]
            if(n>1)campos.push(campo('Coste por persona (€)',2))
            pista='Si la tercera cifra decimal es 5 o más, sube un céntimo. Resta el total al pago y divide el total entre las personas.'
            comprobar=()=>{
              const r=campos.map(f=>f())
              if(r.includes(null)){mensaje.textContent='Escribe euros con un máximo de dos decimales.';return}
              const error=r.findIndex((v,i)=>v!==[total,cambio,cuota][i])
              evaluar(r,error<0,error<0?'El total es '+fmt(total)+' € y devuelves '+fmt(cambio)+' €.':
                ['Revisa el producto y el redondeo.','Resta la compra al dinero entregado.','Divide el coste entre '+n+'.'][error])
            }
          }else if(j===1){
            get('h3').textContent='Localiza '+fmt(dato,3)
            get('.explica').textContent='Cada ampliación divide el intervalo en diez partes. Elige la décima, después la centésima y por último la milésima.'
            const cifras=[0,0,0]
            let nivel=0
            function dibujar(){
              const paso=[100,10,1][nivel]
              const base=(nivel>0?cifras[0]*100:0)+(nivel>1?cifras[1]*10:0)
              const k=base+cifras[nivel]*paso
              modelo.innerHTML=`<b>${['Décimas','Centésimas','Milésimas'][nivel]}</b>
              <div class="recta"><i style="left:${cifras[nivel]*10}%"></i></div>
              <div class="extremos"><span>${fmt(base,3)}</span><span>${fmt(base+10*paso,3)}</span></div>
              <label>Marca · ${fmt(k,3)}<input type="range" min="0" max="9" value="${cifras[nivel]}"></label>
              <div><button type="button" class="menos">− Zoom</button> <button type="button" class="mas">+ Zoom</button></div>`
              const control=get('input')
              control.oninput=()=>{
                cifras[nivel]=Number(control.value)
                cifras.fill(0,nivel+1)
                get('.recta i').style.left=control.value*10+'%'
                get('label').firstChild.textContent='Marca · '+fmt(base+cifras[nivel]*paso,3)
                mensaje.textContent=''
              }
              get('.menos').disabled=nivel===0
              get('.mas').disabled=nivel===2
              get('.menos').onclick=()=>{nivel--;dibujar()}
              get('.mas').onclick=()=>{nivel++;dibujar()}
            }
            dibujar()
            pista='Lee las cifras tras la coma de izquierda a derecha. Amplía dos veces, incluso cuando una cifra sea cero.'
            comprobar=()=>{
              if(nivel<2){mensaje.textContent='Amplía hasta ver las milésimas.';return}
              const r=100*cifras[0]+10*cifras[1]+cifras[2]
              const error=cifras.findIndex((x,i)=>x!==Number(String(dato).padStart(3,'0')[i]))
              evaluar(r,r===dato,r===dato?fmt(r,3)+' = '+r+'/1000.':'Revisa las '+['décimas','centésimas','milésimas'][error]+'. Usa − Zoom para retroceder.')
            }
          }else{
            const [a,b]=dato,k=a*1000/b, inverso=indice%2===1
            get('h3').textContent=inverso?'Expresa '+fmt(k,3)+' como fracción.':'Convierte '+a+'/'+b+' en decimal.'
            get('.explica').textContent='Cada barra representa una unidad. Dividir el numerador entre el denominador da el decimal equivalente.'
            modelo.innerHTML='<b>Parte coloreada</b><div class="medida"><i style="width:'+k/10+'%"></i></div><div class="extremos"><span>0</span><span>1</span></div>'
            pista=inverso?'Escribe las tres cifras decimales sobre 1000. Puedes simplificar.':'Divide '+a+' entre '+b+'. Usa hasta tres decimales.'
            if(inverso){
              const num=campo('Numerador',0),den=campo('Denominador',0)
              comprobar=()=>{
                const x=num(),y=den()
                if(x===null||!y){mensaje.textContent='Usa enteros y un denominador mayor que cero.';return}
                const ok=x*b===a*y
                evaluar([x,y],ok,ok?fmt(k,3)+' = '+a+'/'+b:'Comprueba cuánto vale el cociente.')
              }
            }else{
              const decimal=campo('Decimal',3)
              comprobar=()=>{
                const r=decimal()
                if(r===null){mensaje.textContent='Usa hasta tres decimales.';return}
                evaluar(r,r===k,r===k?a+'/'+b+' = '+fmt(k,3):'Revisa la posición de la coma y el cociente.')
              }
            }
          }
          get('form').onsubmit=e=>{e.preventDefault();if(!fin)comprobar()}
          get('.pista').onclick=()=>{ayuda=true;mensaje.textContent=pista}
          get('.otro').onclick=()=>{indice=(indice+1)%serie.length;iniciar()}
          get('.mapa').onclick=()=>{mesa.hidden=true;boton.removeAttribute('aria-pressed');boton.focus()}
        }
        iniciar()
      })
    }
  }
  customElements.define('cdc-mercado',Mercado)
})()
