;(() => {
  const {estaciones,leer,elevado}=window.CdcEnergia
  function simular(panel,id,r){
    const {b,n}=r
    const pantalla=panel.querySelector('.pantalla')
    const controles=panel.querySelector('.controles')
    function rango(nombre,min,max,inicial,dibujar){
      const label=document.createElement('label')
      label.innerHTML=nombre+' <output></output><input type="range" min="'+min+'" max="'+max+'" value="'+inicial+'">'
      controles.append(label)
      const input=label.querySelector('input')
      input.oninput=()=>{
        label.querySelector('output').textContent=input.value
        dibujar(Number(input.value))
      }
      input.oninput()
    }
    function selector(opciones,accion){
      opciones.forEach((op,i)=>{
        const boton=document.createElement('button')
        boton.textContent=op
        boton.setAttribute('aria-pressed','false')
        controles.append(boton)
        boton.onclick=()=>{
          for(const el of controles.children)el.setAttribute('aria-pressed',String(el===boton))
          accion(i)
        }
      })
    }
    if(id==='reactor'){
      let base=b, exp=n
      function pintar(){
        pantalla.textContent=base+elevado(exp)+' = '+(exp?Array(exp).fill(base).join(' × '):'1')
      }
      rango('Base',1,10,b,v=>{base=v;pintar()})
      rango('Exponente',0,5,n,v=>{exp=v;pintar()})
    }
    if(id==='duplicacion'){
      rango('Ciclo',0,n,0,v=>{
        const cantidad=b*2**v
        pantalla.innerHTML='<div class="celulas" aria-hidden="true">'+'<i></i>'.repeat(cantidad)+'</div>'+b+' × 2'+elevado(v)
      })
    }
    if(id==='signos'){
      selector(['Dentro','Fuera'],i=>{
        pantalla.textContent=i?'−('+b+elevado(n)+')':n?Array(n).fill('(−'+b+')').join(' × '):'(−'+b+')⁰'
      })
      controles.children[r.dentro?0:1].click()
    }
    if(id==='cuadrados'||id==='raices'){
      rango('Lado',0,12,id==='cuadrados'?b:1,v=>{
        pantalla.innerHTML=v?'<div class="baldosas" style="--lado:'+v+'" aria-hidden="true">'+'<i></i>'.repeat(v*v)+'</div>'+v+' × '+v:'Sin baldosas · lado 0'
      })
    }
    if(id==='combinador'){
      pantalla.textContent='Explora las reglas'
      selector(['Producto','Cociente','Potencia','Exponente común'],i=>{
        pantalla.textContent=['aᵐ × aⁿ = aᵐ⁺ⁿ','aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0, m ≥ n)','(aᵐ)ⁿ = aᵐˣⁿ','aⁿ × bⁿ = (a × b)ⁿ · aⁿ ÷ bⁿ = (a ÷ b)ⁿ si b ≠ 0'][i]
      })
    }
    if(id==='reparacion'){
      const [expr,falso]=r.pregunta.split(' = ')
      pantalla.innerHTML='<small>LECTURA AVERIADA</small><br>'+expr+' = <s>'+falso+'</s>'
      selector(['1 · Agrupar','2 · Elevar','3 · Calcular'],i=>{
        panel.querySelector('.aux').textContent=['Resuelve paréntesis de dentro hacia fuera.','Calcula las potencias y raíces antes de aplicar signos externos.','Multiplica y divide antes de sumar y restar.'][i]
      })
    }
  }

  class Central extends HTMLElement {
    connectedCallback(){
      if(this.firstElementChild)return
      this.innerHTML=`<div class="planta">
        <div class="mapa">
          <div class="rotulo"><h2>La central de energía</h2><p role="status"></p></div>
          <div class="puestos"></div>
        </div>
        <div class="taller" hidden><button class="salir">← Central</button><div class="paneles"></div></div>
      </div>`
      const get=s=>this.querySelector(s)
      const mapa=get('.mapa'),taller=get('.taller')
      const completados=estaciones.map(()=>new Set())
      function actualizar(){
        let total=0
        completados.forEach((lista,j)=>{
          total+=lista.size
          get('.puestos').children[j].querySelector('small').textContent=lista.size===6?'✓ Activa':lista.size+' / 6'
        })
        get('.rotulo p').textContent=total===42?'¡Energía restaurada! La fábrica y el mercado vuelven a funcionar.':
          'Cero necesita tu ayuda para encender la fábrica. '+total+' de 42 retos resueltos.'
      }
      let activo
      get('.salir').onclick=()=>{
        taller.hidden=true
        mapa.hidden=false
        activo.focus()
      }
      estaciones.forEach(({id,nombre,teoria,retos},j)=>{
        const boton=document.createElement('button')
        boton.innerHTML='<b>0'+(j+1)+'</b> '+nombre+' <small></small>'
        get('.puestos').append(boton)
        const panel=document.createElement('section')
        panel.hidden=true
        get('.paneles').append(panel)
        const buscar=s=>panel.querySelector(s)
        boton.onclick=()=>{
          activo=boton
          mapa.hidden=true
          taller.hidden=false
          for(const p of get('.paneles').children)p.hidden=p!==panel
          buscar('h2').focus()
        }
        let indice=0
        const iniciar=()=>{
          const r=retos[indice]
          let intentos=0, ayuda=false, fin=false
          panel.innerHTML=`<div class="sim">
            <h2 tabindex="-1">${nombre}</h2><p>${teoria}</p>
            <div class="pantalla"></div><div class="controles"></div>
            <p class="aux">${j<5?'Prueba los controles. El reto de Cero sigue siendo el mismo.':''}</p>
          </div>
          <div class="reto"><strong>CERO · RETO ${indice+1} / 6</strong>
            <h3>${r.pregunta}</h3>
            <form><label>${['Valor de la potencia','Células al final','Resultado con signo','Valor de n','Número de baldosas','Lado del cuadrado','Resultado corregido'][j]}
              <input autocomplete="off" maxlength="7" required></label>
              <button>Comprobar</button> <button type="button" class="pista">Pista</button></form>
            <p role="status"></p><button class="otro">Otro reto →</button>
          </div>`
          simular(panel,id,r)
          const msg=buscar('[role=status]'),input=buscar('input:not([type=range])')
          buscar('.pista').onclick=()=>{ayuda=true;msg.textContent=r.pista}
          buscar('form').onsubmit=e=>{
            e.preventDefault()
            if(fin)return
            const respuesta=leer(input.value)
            if(respuesta===null){msg.textContent='Escribe un número entero con su signo si es negativo.';return}
            intentos++
            fin=respuesta===r.valor
            if(fin){
              completados[j].add(indice)
              actualizar()
              msg.textContent='¡Correcto! '+r.pasos+(completados[j].size===6?' Estación activa.':'')
              panel.querySelectorAll('form button,form input').forEach(el=>el.disabled=true)
              buscar('.otro').focus()
            }else{
              msg.textContent=id==='signos'&&respuesta===-r.valor?'La magnitud es correcta. Revisa si el menos está dentro del paréntesis.':
                id==='raices'&&respuesta<0?'El lado de un cuadrado no puede ser negativo.':
                id==='reactor'&&respuesta===r.b*r.n?'El exponente indica repeticiones, no multiplica a la base.':r.pista
              input.select()
            }
            this.dispatchEvent(new CustomEvent('cdc-intento',{bubbles:true,detail:{
              actividad:id,nivel:1,indice,respuesta,acierto:fin,ayuda,intentos
            }}))
          }
          buscar('.otro').onclick=()=>{
            indice=(indice+1)%retos.length
            iniciar()
            buscar('h2').focus()
          }
        }
        iniciar()
      })
      actualizar()
    }
  }
  customElements.define('cdc-potencias',Central)
})()
