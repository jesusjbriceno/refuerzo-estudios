(() => {
  const destinos = [
    ['cifras','Reino de las cifras',17,34,'Torres de valor posicional|Archivo real|Descomposición|Comparación y ordenación|Aproximaciones|Ruinas romanas','En 43 705 012, ¿cuánto vale el 7?','700 000. Ocupa la posición de las centenas de millar.'],
    ['mina','Mina de las operaciones',50,32,'Multiplicación por varias cifras|División entre dos y tres cifras|Pruebas|Repartos|Distributiva|Operaciones combinadas','¿Cómo calcularías 7 × 102 sin papel?','Separa 102 en 100 + 2. Suma 700 y 14 para obtener 714.'],
    ['volcan','Volcán de los cristales',84,34,'Factores iguales|Base y exponente|Cuadrados|Cubos|Potencias de diez','Un cubo tiene tres capas de 3 × 3 cristales. ¿Cuántos hay?','Cada capa tiene 9. En total hay 3 × 9 = 27 cristales.'],
    ['templo','Isla de los divisores',17,90,'Múltiplos|Divisores|Parejas de factores|Primos y compuestos|Reglas del 2, 5 y 10|Reglas del 3 y 9','¿Puedes repartir 135 piedras en 9 bolsas iguales sin que sobre ninguna?','Sí. Sus cifras suman 9 y 135 ÷ 9 = 15 piedras por bolsa.'],
    ['ciudad','Ciudad de los arquitectos',50,90,'Elementos de polígonos|Clasificación|Triángulos|Cuadriláteros|Perímetro|Área|Cuerpos geométricos|Desarrollos planos','Un jardín mide 6 m de largo y 4 m de ancho. ¿Cuánta valla necesitas para rodearlo?','Suma los cuatro lados. Necesitas 6 + 4 + 6 + 4 = 20 m de valla.'],
    ['puerto','Puerto de los comerciantes',84,90,'Décimas, centésimas y milésimas|Recta decimal|Lectura y escritura|Comparación|Aproximación|Suma y resta iniciales','¿Qué pesa más, 0,7 kg o 0,65 kg?','0,7 kg son 0,70 kg. Son 70 centésimas, cinco más que 65.'],
    ['barco','Barco del explorador',50,54,'Cálculo mental|Resolución de problemas|Detective de errores|Repaso acumulativo','Hay 127 viajeros y caben 12 por barca. ¿Cuántas barcas hacen falta?','Diez llevan a 120 personas. Las 7 restantes necesitan otra barca. Hacen falta 11.']
  ].map(([id,nombre,x,y,lista,pregunta,respuesta]) =>
    ({id,nombre,x,y,talleres:lista.split('|'),pregunta,respuesta}))
  function montar(contenedor, seleccionar) {
    const mapa = document.createElement('nav')
    mapa.className = 'mat5-mapa'
    mapa.setAttribute('aria-label','El archipiélago de los números')
    for (const destino of destinos) {
      const boton = document.createElement('button')
      boton.type = 'button'
      boton.textContent = destino.nombre
      boton.style.left = destino.x + '%'
      boton.style.top = destino.y + '%'
      boton.onclick = () => seleccionar(destino)
      mapa.append(boton)
    }
    contenedor.replaceChildren(mapa)
    return () => mapa.remove()
  }
  globalThis.Mat5Mapa = {destinos,montar}
})()
