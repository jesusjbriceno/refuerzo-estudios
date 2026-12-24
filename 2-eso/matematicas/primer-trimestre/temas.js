// Selector de temas y apuntes de las estaciones de los temas 2 y 3.
// Cada tema vive en su .tema y sigue montado al cambiar: no se pierde ningún reto.
// Los apuntes van fuera del componente, que se oculta mientras se leen.
;(() => {
  const visible = e => e.getClientRects().length > 0
  // abierta: número de la estación a la vista, o −1 si se ve la sala. volver: cómo regresar a ella.
  const ESTACIONES = {
    fracciones: {
      abierta: c => {
        const b = [...c.querySelectorAll('section')].find(visible)?.closest('.obrador,.estudio')
          .querySelector(':is(.estaciones,.puestos,.tiendas) [aria-pressed=true]')
        return b ? parseInt(b.textContent, 10) - 1 : -1
      },
      volver: c => [...c.querySelectorAll('section')].find(visible).querySelector('.mapa')
    },
    potencias: {
      abierta: c => [...c.querySelectorAll('section')].findIndex(visible),
      volver: c => c.querySelector('.salir')
    }
  }

  function apuntes(raiz, tema, {abierta, volver}, paginas) {
    const componente = tema.firstElementChild
    componente.insertAdjacentHTML('beforebegin', '<div class="mandos" hidden><button class="plano">← Ver la sala</button> ' +
      '<button class="alternar"></button><p class="nota"></p></div><section class="teoria" aria-label="Cuaderno de teoría" hidden></section>')
    const [mandos, hoja] = tema.children
    const [plano, alternar, nota] = mandos.children
    const leidas = new Set()
    let actual = -1
    function mostrar(leyendo) {
      hoja.hidden = !leyendo
      componente.hidden = nota.hidden = leyendo
      tema.classList.toggle('leyendo', leyendo)
      alternar.textContent = leyendo ? 'Practicar →' : 'Repasar la teoría'
    }
    // La primera visita a cada estación abre su hoja; después se entra a practicar.
    function sincronizar() {
      const n = abierta(componente)
      if (n === actual) return
      actual = n
      mandos.hidden = n < 0
      if (n < 0) return
      tema.dataset.estacion = n + 1
      window.CdcTeoria.pintar(hoja, n, paginas)
      nota.innerHTML = '<b>Recuerda</b> ' + paginas[n].regla
      hoja.querySelector('.practicar').onclick = practicar
      const nueva = !leidas.has(n)
      leidas.add(n)
      mostrar(nueva)
      if (nueva) alternar.focus()
      raiz.scrollTop = tema.offsetTop
    }
    function practicar() {
      mostrar(false)
      alternar.focus()
      raiz.scrollTop = tema.offsetTop
    }
    alternar.onclick = () => hoja.hidden ? mostrar(true) : practicar()
    plano.onclick = () => {
      mostrar(false)
      volver(componente).click()
    }
    componente.addEventListener('click', sincronizar)
  }

  function montar(raiz) {
    const botones = [...raiz.querySelectorAll('.temas button')]
    const temas = [...raiz.querySelectorAll('.tema')]
    let actual = 0
    function elegir(i) {
      actual = i
      temas.forEach((t, j) => t.hidden = i !== j)
      botones.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
    }
    botones.forEach((b, i) => b.onclick = () => elegir(i))
    for (const tema of temas) {
      const estaciones = ESTACIONES[tema.dataset.tema]
      if (estaciones) apuntes(raiz, tema, estaciones, window.CdcTeoria[tema.dataset.tema])
    }
    elegir(0)
    return {elegir, actual: () => actual}
  }
  window.CdcTemas = {montar}
})()
