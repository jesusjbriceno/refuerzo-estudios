// Cuaderno de teoría de la fábrica: una doble página por máquina, en el orden de los puestos.
// Los ejemplos resueltos no coinciden con los ejercicios de las máquinas.
;(() => {
  const fila = (nombre, valores, comunes = []) => '<p class="fila"><b>' + nombre + '</b> ' +
    valores.map(v => comunes.includes(v) ? '<mark>' + v + '</mark>' : '<span>' + v + '</span>').join(' ') + '</p>'
  const tabla = (cabecera, filas) => '<table><thead><tr>' + cabecera.map(c => '<th scope="col">' + c + '</th>').join('') +
    '</tr></thead><tbody>' + filas.map(f => '<tr>' + f.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>'

  const paginas = [
    {
      titulo: '¿Qué es un número entero?',
      idea: 'Los enteros son los positivos (1, 2, 3…), el 0 y los negativos (−1, −2, −3…). Sirven para contar a los dos lados de un punto de partida: pisos y sótanos, grados sobre cero y bajo cero, dinero que tienes o que debes.',
      dibujo: fila('La recta', ['−4', '−3', '−2', '−1', '0', '1', '2', '3', '4'], ['0']) +
        '<p>Cuanto más a la derecha, mayor es el número. Por eso −1 es mayor que −4.</p>',
      regla: 'Sumar un positivo → subes · Sumar un negativo → bajas · Restar → sumas el opuesto',
      ejemplo: 'Calcula −4 + 6',
      pasos: [
        'Empieza en la planta −4.',
        'Sumas 6, que es positivo: sube 6 plantas. La de salida no se cuenta: −3, −2, −1, 0, 1, 2.',
        'Llegas a la planta 2. Entonces −4 + 6 = 2.'
      ],
      ojo: 'El valor absoluto es la distancia al 0 y nunca es negativo: |−4| = 4 y |4| = 4. Dos números a la misma distancia y en lados distintos, como −4 y 4, son opuestos.',
      ahora: 'Mira de qué planta sales y elige a cuál llegas. Empieza por el nivel 1 y cambia de nivel cuando te salga sin pista.'
    },
    {
      titulo: '¿Por qué restar un negativo es sumar?',
      idea: 'El opuesto de 3 es −3, y juntos suman 0. Con fichas se ve muy bien: una verde vale +1, una roja vale −1 y la pareja vale 0. Puedes poner o quitar parejas sin que cambie el saldo.',
      dibujo: '<p class="fila"><i class="mas">+1</i> y <i class="menos">−1</i> <b>= 0</b></p>',
      regla: 'Restar un número es sumar su opuesto: a − (−b) = a + b',
      ejemplo: 'Calcula 1 − (−2)',
      pasos: [
        'Empiezas con una ficha +1. Hay que quitar dos fichas −1, pero no tienes ninguna.',
        'Añade dos parejas. Ahora hay tres +1 y dos −1. El saldo sigue siendo 1.',
        'Quita las dos −1. Quedan tres +1. Entonces 1 − (−2) = 3, igual que 1 + 2.'
      ],
      ojo: 'Distingue el signo de la operación del signo del número. En 4 + (−6) se suma un número negativo y el resultado es −2.',
      ahora: 'Practica primero con las fichas. Después haz el reto y fíjate en el saldo cada vez que quitas una roja.'
    },
    {
      titulo: '¿Qué signo tiene el resultado?',
      idea: 'Multiplicar por −1 convierte un número en su opuesto. Si lo haces una vez, el signo cambia. Si lo haces dos veces, vuelves al signo del principio. Por eso basta con mirar si los dos signos son iguales o distintos.',
      dibujo: tabla(['Signos', 'Resultado', 'Ejemplo'], [
        ['+ y +', 'Positivo', '2 × 5 = 10'], ['− y −', 'Positivo', '−2 × (−5) = 10'],
        ['+ y −', 'Negativo', '2 × (−5) = −10'], ['− y +', 'Negativo', '−2 × 5 = −10']
      ]),
      regla: 'Signos iguales → positivo · Signos distintos → negativo',
      ejemplo: 'Calcula −20 ÷ (−5)',
      pasos: [
        'Mira los signos. Son iguales, así que el resultado es positivo.',
        'Divide sin pensar en los signos: 20 ÷ 5 = 4.',
        'El resultado es 4. Compruébalo multiplicando: 4 × (−5) = −20.'
      ],
      ojo: 'Esta regla es solo para multiplicar y dividir. En una suma no vale: −3 + (−4) = −7. Además, 0 por cualquier número es 0, y no se puede dividir entre 0.',
      ahora: 'Decide primero el signo. Después escribe el número sin signo, que es su valor absoluto.'
    },
    {
      titulo: '¿Qué operación va primero?',
      idea: 'Si cada persona calculase en el orden que quisiera, una misma cuenta tendría varios resultados. Para que todo el mundo obtenga el mismo, hay un orden acordado.',
      dibujo: tabla(['Turno', 'Qué se resuelve'], [
        ['1.º', 'Lo que hay dentro de los paréntesis'], ['2.º', 'Multiplicaciones y divisiones'], ['3.º', 'Sumas y restas']
      ]),
      regla: 'Si dos operaciones tienen el mismo turno, se va de izquierda a derecha',
      ejemplo: 'Calcula 20 − 3 × (6 − 2)',
      pasos: [
        'Resuelve el paréntesis: 6 − 2 = 4. Queda 20 − 3 × 4.',
        'Sigue con la multiplicación: 3 × 4 = 12. Queda 20 − 12.',
        'Termina con la resta: 20 − 12 = 8.'
      ],
      ojo: 'La multiplicación no va antes que la división: comparten turno. En 12 ÷ 2 × 3 primero se divide: 6 × 3 = 18.',
      ahora: 'En cada paso, elige la operación que toca resolver. No hay reloj, así que piensa con calma.'
    },
    {
      titulo: '¿Se puede dividir sin que sobre nada?',
      idea: 'Un número es divisible por otro cuando la división es exacta, con resto 0. Como 12 = 3 × 4, decimos que 12 es múltiplo de 3 y que 3 es divisor de 12. Hay trucos para saberlo sin hacer la división.',
      dibujo: tabla(['Divisible por', 'Cómo se reconoce'], [
        ['2', 'Acaba en 0, 2, 4, 6 u 8'], ['3', 'Sus cifras suman un múltiplo de 3'], ['5', 'Acaba en 0 o en 5'],
        ['9', 'Sus cifras suman un múltiplo de 9'], ['10', 'Acaba en 0']
      ]),
      regla: 'Para 2, 5 y 10, mira la última cifra · Para 3 y 9, suma todas las cifras',
      ejemplo: 'Examina el número 234',
      pasos: [
        'Mira la última cifra. Acaba en 4: es divisible por 2, pero no por 5 ni por 10.',
        'Suma las cifras: 2 + 3 + 4 = 9.',
        'El 9 es múltiplo de 3 y de 9. Entonces 234 es divisible por 2, por 3 y por 9.'
      ],
      ojo: 'Si un número es divisible por 9, también lo es por 3. Al revés no siempre pasa: 12 es divisible por 3, pero no por 9.',
      ahora: 'Marca todos los divisores que encuentres y después pulsa «Comprobar». Puede que no haya ninguno.'
    },
    {
      titulo: '¿Qué tiene de especial un número primo?',
      idea: 'Un número primo tiene exactamente dos divisores: el 1 y él mismo. Si tiene más, es compuesto. La criba es un método muy antiguo para encontrar primos: se tachan los múltiplos y lo que queda sin tachar es primo.',
      dibujo: fila('Divisores de 7:', ['1', '7']) + '<p>Tiene dos, así que es primo.</p>' +
        fila('Divisores de 6:', ['1', '2', '3', '6']) + '<p>Tiene cuatro, así que es compuesto.</p>',
      regla: 'Primo → exactamente dos divisores',
      ejemplo: 'Encuentra los primos hasta 30',
      pasos: [
        'El 2 es primo. Tacha sus otros múltiplos: 4, 6, 8…',
        'El siguiente sin tachar es 3. Tacha desde 3 × 3 = 9, porque el 6 ya está tachado. Haz lo mismo con el 5, desde 25.',
        'El siguiente es 7, pero 7 × 7 = 49 ya pasa de 30. Paras. Quedan 2, 3, 5, 7, 11, 13, 17, 19, 23 y 29.'
      ],
      ojo: 'El 1 no es primo, porque solo tiene un divisor. Y el 2 es el único primo par.',
      ahora: 'Pulsa el menor número que siga sin clasificar. La máquina tacha sus múltiplos por ti. Repite hasta terminar.'
    },
    {
      titulo: '¿De qué piezas está hecho un número?',
      idea: 'Cualquier número compuesto se puede escribir como una multiplicación de primos. Esos primos son sus factores primos, y siempre salen los mismos aunque empieces de otra manera.',
      dibujo: '<div class="arbolito"><p><span>24</span></p><p><span>4</span> × <span>6</span></p><p><mark>2</mark> × <mark>2</mark> × <mark>2</mark> × <mark>3</mark></p></div>',
      regla: 'Divide cada rama hasta que solo queden primos',
      ejemplo: 'Descompón el 24',
      pasos: [
        'Busca dos números que multiplicados den 24. Por ejemplo, 4 × 6.',
        'Ninguno es primo, así que sigue: 4 = 2 × 2 y 6 = 2 × 3.',
        'Ya son todos primos: 24 = 2 × 2 × 2 × 3. Si empiezas con 3 × 8, llegas a lo mismo.'
      ],
      ojo: 'El 1 no se usa como factor. Multiplicar por 1 no cambia nada y el árbol no terminaría nunca.',
      ahora: 'Elige un producto que dé justo el número de la rama. Las hojas que ya son primas cambian de color.'
    },
    {
      titulo: '¿Cuántos lotes iguales puedo hacer?',
      idea: 'Tienes 12 bolis y 20 gomas y quieres hacer lotes iguales sin que sobre nada. El número de lotes tiene que ser divisor de 12 y de 20 a la vez: un divisor común. El mayor de todos es el máximo común divisor, o MCD.',
      dibujo: fila('Divisores de 12:', [1, 2, 3, 4, 6, 12], [1, 2, 4]) + fila('Divisores de 20:', [1, 2, 4, 5, 10, 20], [1, 2, 4]) +
        '<p>Los marcados son comunes. El mayor es 4.</p>',
      regla: 'MCD → factores primos comunes, con la menor repetición',
      ejemplo: 'Calcula el MCD de 12 y 20',
      pasos: [
        'Descompón los dos: 12 = 2 × 2 × 3 y 20 = 2 × 2 × 5.',
        'Quédate con lo que aparece en los dos: 2 × 2.',
        'El MCD es 4. Salen 4 lotes, cada uno con 3 bolis y 5 gomas.'
      ],
      ojo: 'No basta con que no sobre nada. Con 2 lotes tampoco sobra, pero no es el máximo. Y si el único divisor común es 1, solo puedes hacer un lote.',
      ahora: 'Mueve el control y busca el mayor número de lotes en el que todas las filas digan «sobran 0».'
    },
    {
      titulo: '¿Cuándo volverán a coincidir?',
      idea: 'Una luz parpadea cada 4 segundos y otra cada 10. Si empiezan juntas, coinciden en los múltiplos de 4 que también son múltiplos de 10. La primera vez que ocurre es el mínimo común múltiplo, o mcm.',
      dibujo: fila('Múltiplos de 4:', [4, 8, 12, 16, 20, 24], [20]) + fila('Múltiplos de 10:', [10, 20, 30], [20]) +
        '<p>El primero que aparece en las dos filas es 20.</p>',
      regla: 'mcm → todos los factores primos, con la mayor repetición',
      ejemplo: 'Calcula el mcm de 4 y 10',
      pasos: [
        'Descompón los dos: 4 = 2 × 2 y 10 = 2 × 5.',
        'Toma cada primo las veces que más se repita: el 2, dos veces; el 5, una.',
        'El mcm es 2 × 2 × 5 = 20. Coinciden a los 20 segundos.'
      ],
      ojo: 'Si multiplicas los dos números obtienes una coincidencia, pero puede no ser la primera: 4 × 10 = 40, y ya habían coincidido en el 20.',
      ahora: 'Mueve el tiempo hasta que todos los engranajes completen vueltas enteras. Recuerda: para repartir, MCD; para volver a coincidir, mcm.'
    }
  ]

  // Barra de la unidad: k partes coloreadas de n.
  const barra = (nombre, k, n) => '<p class="unidad"><b>' + nombre + '</b><span role="img" aria-label="' + k + ' de ' + n + ' partes">' +
    Array.from({length: n}, (_, i) => '<i' + (i < k ? ' class="llena"' : '') + '></i>').join('') + '</span></p>'

  function pintar(raiz, i, hojas = paginas) {
    const p = hojas[i]
    raiz.innerHTML = '<div><h2>' + p.titulo + '</h2><p>' + p.idea + '</p><div class="dibujo">' + p.dibujo + '</div>' +
      '<p class="regla">' + p.regla + '</p></div>' +
      '<div class="papel"><small>Ejemplo resuelto</small><h3>' + p.ejemplo + '</h3><ol>' +
      p.pasos.map(paso => '<li>' + paso + '</li>').join('') + '</ol><p class="ojo"><b>¡Ojo!</b> ' + p.ojo + '</p></div>' +
      '<p class="ahora"><span><b>Ahora tú.</b> ' + p.ahora + '</span> <button class="practicar">¡A practicar! →</button></p>'
  }
  window.CdcTeoria = {paginas, pintar, fila, tabla, barra}
})()
