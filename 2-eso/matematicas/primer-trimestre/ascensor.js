;(() => {
  const {retos, explicar} = window.CdcEnteros
  class Ascensor extends HTMLElement {
    connectedCallback() {
      if (this.childElementCount) return
      this.innerHTML = `
        <section class="fabrica">
          <div class="visor" aria-hidden="true"></div>
          <div class="panel">
            <h2>El ascensor infinito</h2>
            <label>Nivel <select><option>1 · Sumar positivos</option><option>2 · Sumar enteros</option><option>3 · Sumar y restar</option></select></label>
            <h3></h3>
            <p class="mision"></p>
            <button data-accion="pista">Pista</button>
            <button data-accion="solucion">Ver pasos</button>
            <button class="otro">Otro viaje →</button>
          </div>
          <div class="torre">
            <strong>PLANTAS</strong>
            <div class="pisos"></div>
            <output></output>
          </div>
          <div class="dialogo"><b>Cero</b> <span role="status"></span></div>
        </section>`
      const buscar = selector => this.querySelector(selector)
      const estado = buscar('[role=status]')
      const visor = buscar('.visor')
      let reloj
      function viajar(destino) {
        clearInterval(reloj)
        let planta = reto.a
        const paso = Math.sign(destino - planta)
        if (!paso || matchMedia('(prefers-reduced-motion: reduce)').matches) {
          visor.textContent = 'PLANTA ' + destino
          return
        }
        visor.textContent = (paso > 0 ? '▲ ' : '▼ ') + planta
        reloj = setInterval(() => {
          planta += paso
          if (planta === destino) {
            clearInterval(reloj)
            visor.textContent = 'PLANTA ' + planta
          } else visor.textContent = (paso > 0 ? '▲ ' : '▼ ') + planta
        }, 155)
      }
      const nivel = buscar('select')
      const pisos = buscar('.pisos')
      let reto, resuelto, ayuda, intentos, indice
      const botones = Array.from({length: 13}, (_, i) => {
        const boton = document.createElement('button')
        const piso = 6 - i
        boton.textContent = piso
        boton.onclick = () => {
          if (resuelto) return
          intentos++
          resuelto = piso === reto.fin
          marcar(piso)
          if (resuelto) viajar(piso)
          estado.textContent = explicar(reto, piso)
          this.dispatchEvent(new CustomEvent('cdc-intento', {
            bubbles: true,
            detail: {actividad: 'ascensor', nivel: nivel.selectedIndex + 1, indice,
              respuesta: piso, acierto: resuelto, ayuda, intentos}
          }))
        }
        pisos.append(boton)
        return boton
      })
      function marcar(piso) {
        botones.forEach((boton, i) => {
          const actual = 6 - i
          const etiqueta = actual === reto.a ? 'Salida' : ''
          boton.dataset.origen = etiqueta
          boton.disabled = resuelto
          boton.setAttribute('aria-label', 'Planta ' + actual + ' ' + etiqueta)
          boton.setAttribute('aria-pressed', String(actual === piso))
        })
        buscar('output').textContent = piso == null ? 'Salida ' + reto.a :
          '|' + piso + '| = ' + Math.abs(piso)
      }
      function iniciar(primero) {
        const lista = retos(nivel.selectedIndex + 1)
        const previo = indice
        indice = primero ? lista.findIndex(r => r.a === -2 && r.b === 5) :
          Math.floor(Math.random() * lista.length)
        if (!primero && indice === previo) indice = (indice + 1) % lista.length
        reto = lista[indice]
        clearInterval(reloj)
        visor.textContent = 'PLANTA ' + reto.a
        resuelto = ayuda = false
        intentos = 0
        marcar(null)
        const {a, op, b} = reto
        buscar('h3').textContent = a + ' ' + op + ' ' + (b < 0 ? '(' + b + ')' : b) + ' = ?'
        buscar('.mision').textContent = 'Sales de la planta ' + a + '. Elige la planta de llegada.'
        estado.textContent = op === '-' ? 'Para restar, suma el opuesto del segundo número.' :
          'El 0 es la calle. Sumar un positivo te hace subir y sumar un negativo te hace bajar.'
      }
      buscar('[data-accion=pista]').onclick = () => {
        ayuda = true
        estado.textContent = reto.cambio === 0 ? 'El cero no te desplaza.' :
          'Desde la salida, cuenta hacia ' + (reto.cambio > 0 ? 'arriba.' : 'abajo.')
      }
      buscar('[data-accion=solucion]').onclick = () => {
        ayuda = true
        const {a, cambio, fin} = reto
        const ruta = Array.from({length: Math.abs(cambio)+1}, (_, i) => a + i*Math.sign(cambio))
        estado.textContent = 'Desplazamiento ' + cambio + '. ' + ruta.join(' → ') +
          '. Elige ' + fin + ' para comprobarlo.'
      }
      nivel.onchange = () => iniciar(false)
      buscar('.otro').onclick = () => iniciar(false)
      iniciar(true)
    }
  }
  customElements.define('cdc-ascensor', Ascensor)
})()
