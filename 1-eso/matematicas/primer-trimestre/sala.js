;(() => {
  class Sala extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild) return
      this.innerHTML = `
        <nav aria-label="Salas"><button>Enteros</button><button>Clasificación</button><button>Producción</button></nav>
        <section class="nave">
          <h2>La fábrica de números</h2>
          <div class="puestos">
            <button>01 · Ascensor</button>
            <button>02 · Fichas</button>
            <button>03 · Máquina de signos</button>
          </div>
          <p>¡Soy Cero! Elige una máquina para empezar.</p>
        </section>
        <div hidden class="zona">
          <div class="mandos"><button class="plano">← Ver las máquinas</button> <button class="alternar"></button><p class="nota" hidden></p></div>
          <section class="teoria" aria-label="Cuaderno de teoría"></section>
          <cdc-ascensor hidden></cdc-ascensor>
          <article hidden class="mesa"></article>
          <article hidden class="signos">
            <h2>La máquina de signos</h2>
            <p>En productos y divisiones con números distintos de cero, signos iguales dan positivo y signos distintos dan negativo. Predice el signo antes de calcular.</p>
            <h3></h3>
            <button data-signo="1">+ Positivo</button>
            <button data-signo="-1">− Negativo</button>
            <button data-signo="0">Cero</button>
            <p role="status"></p>
            <form hidden><label>Valor absoluto <input type="number" min="0" required></label> <button>Comprobar</button></form>
            <button class="siguiente">Otro cálculo →</button>
          </article>
          <article hidden></article><article hidden></article><article hidden></article>
          <article hidden></article><article hidden></article><article hidden></article>
        </div>`
      const buscar = s => this.querySelector(s)
      const nave = buscar('.nave')
      const zona = buscar('.zona')
      const puestos = [...nave.querySelectorAll('button')]
      const talleres = [...zona.querySelectorAll('cdc-ascensor,article')]
      let activo, sala=0, maquinaActual=0
      // La primera visita a cada máquina abre su teoría; después se entra a practicar.
      const teoria = buscar('.teoria'), alternar = buscar('.alternar'), leidas = new Set()
      function mostrar(leyendo) {
        buscar('.nota').hidden = leyendo
        teoria.hidden = !leyendo
        zona.classList.toggle('leyendo', leyendo)
        talleres.forEach((t, j) => t.hidden = leyendo || maquinaActual !== j)
        alternar.textContent = leyendo ? 'Practicar →' : 'Repasar la teoría'
      }
      alternar.onclick = () => mostrar(teoria.hidden)
      const nav = buscar('nav')
      const nombres = ['Ascensor','Fichas','Máquina de signos','Desactiva la bomba','Detector','Criba','Árbol de factores','Paquetes','Engranajes']
      const guias = ['¡Soy Cero! Elige una máquina para empezar.','Ordena las operaciones y descubre los números primos.','Descompón, reparte y sincroniza los ciclos.']
      nav.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{
        sala=k
        nav.querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===k)))
        nave.dataset.sala=k
        zona.dataset.sala=k
        nave.querySelector('p').textContent=guias[k]
        puestos.forEach((boton,i)=>boton.textContent='0'+(3*k+i+1)+' · '+nombres[3*k+i])
      })
      nav.firstElementChild.click()
      puestos.forEach((boton, i) => {
        boton.onclick = () => {
          activo = boton
          maquinaActual = 3*sala+i
          window.CdcTeoria.pintar(teoria, maquinaActual)
          buscar('.nota').innerHTML = '<b>Recuerda</b> ' + window.CdcTeoria.paginas[maquinaActual].regla
          teoria.querySelector('.practicar').onclick = () => {
            mostrar(false)
            alternar.focus()
            zona.scrollIntoView({block: 'start'})
          }
          mostrar(!leidas.has(maquinaActual))
          leidas.add(maquinaActual)
          nav.hidden = nave.hidden = true
          zona.hidden = false
          buscar('.plano').focus()
        }
      })
      buscar('.plano').onclick = () => {
        zona.hidden = true
        nav.hidden = nave.hidden = false
        activo.focus()
      }

      const t = window.CdcTalleres
      t.fichas(talleres[1])
      t.orden(talleres[3])
      t.detector(talleres[4])
      t.criba(talleres[5])
      t.arbol(talleres[6])
      t.ciclos(talleres[7],true)
      t.ciclos(talleres[8],false)

      const maquina = talleres[2]
      const cuentas = [[-3,'×',-4],[12,'÷',-3],[0,'×',-6],[-8,'÷',-2],[-5,'×',4],[9,'÷',3]]
      const mensaje = maquina.querySelector('[role=status]')
      let indice = -1, intentos, acierto
      buscar('.siguiente').onclick = () => {
        indice = (indice+1)%cuentas.length
        intentos=0
        acierto=false
        const [a,op,b] = cuentas[indice]
        maquina.querySelector('h3').textContent = a+' '+op+' '+(b<0?'('+b+')':b)+' = ?'
        mensaje.textContent = ''
        maquina.querySelector('form').hidden=true
      }
      maquina.querySelectorAll('[data-signo]').forEach(boton => {
        boton.onclick = () => {
          if (acierto) return
          const [a,op,b] = cuentas[indice]
          const valor = op==='×' ? a*b : a/b
          const respuesta = Number(boton.dataset.signo)
          acierto = respuesta === Math.sign(valor)
          const form = maquina.querySelector('form')
          if(acierto){
            form.hidden=false
            form.reset()
            form.onsubmit=e=>{
              e.preventDefault()
              const respuesta=Number(form.querySelector('input').value)
              const ok=respuesta===Math.abs(valor)
              mensaje.textContent=ok?'¡Correcto! Resultado '+valor+'.':'Calcula sin los signos y vuelve a probar.'
              form.hidden=ok
              this.dispatchEvent(new CustomEvent('cdc-intento',{bubbles:true,detail:{
                actividad:'magnitud',nivel:1,indice,respuesta,acierto:ok,ayuda:false,intentos:++intentos
              }}))
            }
          }
          mensaje.textContent = acierto ? '¡Signo correcto! Calcula ahora el valor absoluto.' :
            a===0 ? 'Multiplicar por cero siempre da cero.' : 'Compara los dos signos. ¿Son iguales o distintos?'
          this.dispatchEvent(new CustomEvent('cdc-intento',{bubbles:true,detail:{
            actividad:'signos', nivel:1, indice, respuesta, acierto, ayuda:false, intentos:++intentos
          }}))
        }
      })
      buscar('.siguiente').click()
    }
  }
  customElements.define('cdc-sala-enteros', Sala)
})()
