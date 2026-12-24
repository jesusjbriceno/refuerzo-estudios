// Cuaderno de apuntes de El archipiélago de los números: una hoja por isla y otra
// para el barco. Los ejemplos resueltos son distintos de misiones y talleres.
(() => {
  const fila = (nombre, valores, comunes = []) => '<p class="fila"><b>' + nombre + '</b> ' +
    valores.map(v => comunes.includes(v) ? '<mark>' + v + '</mark>' : '<span>' + v + '</span>').join(' ') + '</p>'
  const tabla = (cabecera, filas) => '<table><thead><tr>' + cabecera.map(c => '<th scope="col">' + c + '</th>').join('') +
    '</tr></thead><tbody>' + filas.map(f => '<tr>' + f.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>'

  const paginas = {
    cifras: {
      titulo: '¿Cómo se leen los números grandes?',
      idea: 'Los números grandes se leen en grupos de tres cifras desde la derecha: millones, miles y unidades. Cada grupo tiene centenas, decenas y unidades.',
      dibujo: tabla(['Millones', 'Miles', 'Unidades'], [['58', '204', '317']]) +
        '<p>Se lee: cincuenta y ocho millones doscientos cuatro mil trescientos diecisiete.</p>',
      regla: 'Cada paso a la izquierda multiplica por 10 el valor de la cifra.',
      ejemplo: 'Descompón 58 204 317.',
      pasos: [
        'Separa el número en grupos de tres: 58 | 204 | 317.',
        'Cada cifra vale según su posición: 50 000 000 + 8 000 000 + 200 000 + 4 000 + 300 + 10 + 7.',
        'Suma las partes: 50 000 000 + 8 000 000 + 200 000 + 4 000 + 300 + 10 + 7 = 58 204 317.'
      ],
      resultado: '50 000 000 + 8 000 000 + 200 000 + 4 000 + 300 + 10 + 7',
      ojo: 'El 0 de 204 indica que no hay decenas de millar. No añade nada a la suma, pero si lo quitas, el número cambia.',
      ahora: 'Elige una torre y cambia sus cifras. Después comprueba el valor de cada posición.',
      calculo: {tipo: 'descomponer', numero: 58204317}
    },
    mina: {
      titulo: '¿En qué orden se hacen las operaciones?',
      idea: 'Cuando hay varias operaciones, no se resuelven de izquierda a derecha sin mirar. Primero los paréntesis, después multiplicaciones y divisiones, y al final sumas y restas.',
      dibujo: tabla(['Turno', 'Operaciones'], [['1.º', 'Paréntesis'], ['2.º', 'Multiplicaciones y divisiones'], ['3.º', 'Sumas y restas']]),
      regla: 'Paréntesis → × y ÷ → + y −',
      ejemplo: 'Calcula 32 + 6 × (14 − 5).',
      pasos: [
        'Resuelve el paréntesis: 14 − 5 = 9.',
        'Multiplica: 6 × 9 = 54.',
        'Suma: 32 + 54 = 86.'
      ],
      resultado: '86',
      ojo: 'La multiplicación y la división tienen el mismo turno: si aparecen juntas, empieza por la de la izquierda.',
      ahora: 'Escribe el resultado de cada paso en la mina y usa la pista solo si te atascas.',
      calculo: {tipo: 'jerarquia', a: 32, b: 6, c: 14, d: 5}
    },
    volcan: {
      titulo: '¿Qué significa una potencia?',
      idea: 'Una potencia es una multiplicación de factores iguales. La base es el número que se repite y el exponente dice cuántas veces aparece.',
      dibujo: tabla(['Potencia', 'Significado', 'Valor'], [['7²', '7 × 7', '49'], ['2⁵', '2 × 2 × 2 × 2 × 2', '32'], ['10⁵', '1 seguido de cinco ceros', '100 000']]),
      regla: 'El exponente cuenta cuántas veces se repite la base.',
      ejemplo: 'Calcula 7², 2⁵ y 10⁵.',
      pasos: [
        '7² = 7 × 7 = 49.',
        '2⁵ = 2 × 2 × 2 × 2 × 2 = 32.',
        '10⁵ = 1 seguido de cinco ceros = 100 000.',
        'Resultados: 49, 32, 100 000.'
      ],
      resultado: '49, 32, 100 000',
      ojo: 'El exponente no se multiplica por la base: 7² es 7 × 7, no 7 × 2.',
      ahora: 'Mueve la base y el exponente y cuenta los factores. Después resuelve el reto.',
      calculo: {tipo: 'potencias', base1: 7, exp1: 2, base2: 2, exp2: 5, exp10: 5}
    },
    templo: {
      titulo: '¿Cuándo es un número divisible por otro?',
      idea: 'Un número es divisible por otro cuando la división es exacta, con resto 0. Las reglas de divisibilidad permiten saberlo sin dividir.',
      dibujo: tabla(['Divisible por', 'Pista'], [['2', 'Termina en 0, 2, 4, 6 u 8'], ['3', 'Sus cifras suman un múltiplo de 3'], ['5', 'Termina en 0 o en 5'], ['9', 'Sus cifras suman un múltiplo de 9'], ['10', 'Termina en 0']]),
      regla: 'Para 2, 5 y 10 mira la última cifra; para 3 y 9 suma las cifras.',
      ejemplo: 'Estudia el número 1 782 con las reglas del 2, 3, 5, 9 y 10.',
      pasos: [
        'Termina en 2: es divisible por 2. No termina en 0 ni en 5: no lo es por 5 ni por 10.',
        'Suma las cifras: 1 + 7 + 8 + 2 = 18. Como 18 es múltiplo de 3 y de 9, 1 782 es divisible por 3 y por 9.',
        'Resultado: divisible por 2, 3, 9; no por 5 ni por 10.'
      ],
      resultado: 'divisible por 2, 3, 9',
      ojo: 'Si un número es divisible por 9, también lo es por 3. Al revés no siempre pasa: 12 es divisible por 3, pero no por 9.',
      ahora: 'Prueba las puertas y la criba. Fíjate primero en la última cifra o en la suma de cifras.',
      calculo: {tipo: 'divisibilidad', numero: 1782}
    },
    ciudad: {
      titulo: '¿Qué diferencia hay entre perímetro y área?',
      idea: 'El perímetro mide el contorno de una figura. El área mide la superficie que ocupa. Se escriben con unidades distintas: metros (m) y metros cuadrados (m²).',
      dibujo: tabla(['Figura', 'Perímetro', 'Área'], [['Rectángulo de 9 m por 4 m', '2 × (9 + 4) = 26 m', '9 × 4 = 36 m²'], ['Triángulo', 'Suma de los tres lados', 'base × altura ÷ 2']]),
      regla: 'Perímetro → suma los lados · Área → mide la superficie',
      ejemplo: 'Calcula el perímetro y el área de un rectángulo de 9 m de largo y 4 m de ancho.',
      pasos: [
        'Perímetro: suma los cuatro lados o usa 2 × (9 + 4) = 26 m.',
        'Área: multiplica largo por ancho: 9 × 4 = 36 m².',
        'Resultado: 26 m de perímetro y 36 m² de área.'
      ],
      resultado: '26 m de perímetro y 36 m² de área',
      ojo: 'No confundas las unidades: el perímetro se mide en metros y el área en metros cuadrados.',
      ahora: 'Cambia el largo y el ancho del jardín. Anota el perímetro y el área antes de comprobar.',
      calculo: {tipo: 'rectangulo', base: 9, altura: 4}
    },
    puerto: {
      titulo: '¿Cómo se leen y se suman los decimales?',
      idea: 'Los números decimales tienen una parte entera y una parte decimal separadas por una coma. Después de la coma están las décimas, las centésimas y las milésimas.',
      dibujo: tabla(['Parte entera', 'coma', 'Décimas', 'Centésimas'], [['6', ',', '3', '5']]) +
        '<p>6,35 se lee seis unidades y treinta y cinco centésimas.</p>',
      regla: 'Para sumar o restar decimales, alinea las comas.',
      ejemplo: 'Suma 6,35 y 2,8.',
      pasos: [
        'Escribe 2,8 como 2,80 para que tenga las mismas cifras decimales.',
        'Alinea las comas y suma: 6,35 + 2,80 = 9,15.',
        'Resultado: 9,15.'
      ],
      resultado: '9,15',
      ojo: 'Los ceros al final de la parte decimal no cambian el valor: 2,8 = 2,80. Para comparar, mira primero la parte entera.',
      ahora: 'Escribe los precios con coma y alinea las comas en la caja registradora.',
      calculo: {tipo: 'decimales', a: 635, b: 280}
    },
    barco: {
      titulo: '¿Cómo se resuelve un problema en cuatro pasos?',
      idea: 'Un problema se resuelve con calma. Lee, elige los datos que sirven, planea las operaciones y comprueba que la respuesta tenga sentido.',
      dibujo: tabla(['Paso', 'Qué haces'], [['1.º', 'Leo y entiendo la pregunta'], ['2.º', 'Elijo solo los datos necesarios'], ['3.º', 'Hago las operaciones en orden'], ['4.º', 'Compruebo el resultado y las unidades']]),
      regla: 'Datos → operaciones → comprobación',
      ejemplo: 'Cada estantería tiene 36 libros. Hay 7 estanterías y se prestan 43 libros. ¿Cuántos libros quedan?',
      pasos: [
        'Datos útiles: 36 libros por estantería, 7 estanterías y 43 libros prestados.',
        'Multiplica: 36 × 7 = 252 libros.',
        'Resta los prestados: 252 − 43 = 209 libros.',
        'Resultado: quedan 209 libros.'
      ],
      resultado: '209 libros',
      ojo: 'Si la pregunta pide libros, la respuesta debe ser un número de libros. No mezcles datos que no cambian el resultado.',
      ahora: 'En el barco, marca primero los datos útiles y escribe la respuesta con sus unidades cuando te lo pidan.',
      calculo: {tipo: 'problema', a: 36, b: 7, c: 43}
    }
  }

  function pintar(raiz, id) {
    const p = paginas[id]
    if (!p) return
    raiz.innerHTML = '<div><h2>' + p.titulo + '</h2><p>' + p.idea + '</p><div class="dibujo">' + p.dibujo + '</div>' +
      '<p class="regla">' + p.regla + '</p></div>' +
      '<div class="papel"><small>Ejemplo resuelto</small><h3>' + p.ejemplo + '</h3><ol>' +
      p.pasos.map(paso => '<li>' + paso + '</li>').join('') + '</ol><p class="resultado"><b>Resultado:</b> ' + p.resultado + '</p>' +
      '<p class="ojo"><b>¡Ojo!</b> ' + p.ojo + '</p></div>' +
      '<p class="ahora"><span><b>Ahora tú.</b> ' + p.ahora + '</span> <button type="button" class="practicar">Volver a practicar</button></p>'
  }

  globalThis.Mat5Teoria = {paginas, pintar, fila, tabla}
})()
