// Apuntes del tema 3: una hoja por estación, en el orden de los rótulos 01 a 07.
// Los ejemplos resueltos no coinciden con los retos de las estaciones.
;(() => {
  const {tabla, fila} = window.CdcTeoria
  const cuadrado = n => '<div class="cruce" style="--n:' + n + '">' + '<i class="una"></i>'.repeat(n * n) + '</div>'
  window.CdcTeoria.potencias = [
    {
      titulo: '¿Qué es una potencia?',
      idea: 'Una potencia es una forma corta de escribir una multiplicación en la que siempre se repite el mismo número. La base es el número que se repite. El exponente, escrito en pequeño y arriba, dice cuántas veces aparece.',
      dibujo: tabla(['Se escribe', 'Significa', 'Se lee'], [
        ['5²', '5 × 5', 'cinco al cuadrado'], ['5³', '5 × 5 × 5', 'cinco al cubo'], ['5⁴', '5 × 5 × 5 × 5', 'cinco a la cuarta']
      ]),
      regla: 'Base → qué número se repite · Exponente → cuántas veces aparece',
      ejemplo: 'Calcula 5³',
      pasos: [
        'La base es 5 y el exponente es 3: el 5 aparece tres veces.',
        'Escríbelo como multiplicación: 5³ = 5 × 5 × 5.',
        'Multiplica por partes: 5 × 5 = 25 y 25 × 5 = 125. Entonces 5³ = 125.'
      ],
      ojo: 'El exponente no multiplica a la base: 5³ no es 5 × 3. Además, un número elevado a 1 es él mismo, y cualquier número distinto de 0 elevado a 0 vale 1.',
      ahora: 'Mueve la base y el exponente para ver cómo cambia la multiplicación. Después resuelve el reto de Cero.'
    },
    {
      titulo: '¿Por qué crece tan rápido?',
      idea: 'Cuando algo se duplica una y otra vez, cada paso multiplica por 2 todo lo que ya había. Por eso crece poco al principio y muchísimo después. Las potencias de 2 cuentan esas duplicaciones.',
      dibujo: tabla(['Ciclo', 'Cuenta', 'Células'], [
        ['0', '5', '5'], ['1', '5 × 2', '10'], ['2', '5 × 2 × 2', '20'], ['3', '5 × 2 × 2 × 2', '40']
      ]),
      regla: 'Cantidad final = cantidad inicial × 2 elevado al número de ciclos',
      ejemplo: 'Empiezas con 5 células. ¿Cuántas hay tras 3 ciclos?',
      pasos: [
        'Cada ciclo multiplica por 2. Tres ciclos son 2³ = 2 × 2 × 2 = 8.',
        'Multiplica por las que había al principio: 5 × 8 = 40.',
        'Hay 40 células. En una sola cuenta: 5 × 2³ = 40.'
      ],
      ojo: 'El ciclo 0 es el principio: todavía no se ha duplicado nada. Y no es sumar 2 en cada ciclo: de 5 pasas a 10, no a 7.',
      ahora: 'Avanza ciclo a ciclo y observa las células. Fíjate en cuántas hay al empezar: no siempre es una.'
    },
    {
      titulo: '¿El signo menos también se eleva?',
      idea: 'Depende de los paréntesis. En (−3)² la base es −3, así que el signo se repite con el número. En −3² la base es solo 3: primero calculas la potencia y después pones el menos.',
      dibujo: tabla(['Se escribe', 'Significa', 'Resultado'], [
        ['(−3)²', '(−3) × (−3)', '9'], ['−3²', '−(3 × 3)', '−9']
      ]),
      regla: 'Base negativa entre paréntesis: exponente par → positivo · exponente impar → negativo',
      ejemplo: 'Calcula (−10)³ y −10²',
      pasos: [
        'En (−10)³ el signo está dentro: se multiplica −10 tres veces.',
        'El exponente 3 es impar, así que el resultado es negativo: (−10)³ = −1000.',
        'En −10² el signo está fuera: calculas 10² = 100 y luego pones el menos. Sale −100.'
      ],
      ojo: 'Los menos se cancelan de dos en dos. Con un número par de factores negativos no queda ninguno suelto; con un número impar queda uno.',
      ahora: 'Busca el paréntesis antes de calcular. Con los botones «Dentro» y «Fuera» puedes ver qué se repite en cada caso.'
    },
    {
      titulo: '¿Cómo se combinan las potencias?',
      idea: 'Si escribes las potencias como multiplicaciones, las reglas salen solas. En 3² × 3⁵ hay dos treses y luego otros cinco: en total, siete treses. No hace falta memorizar sin entender.',
      dibujo: tabla(['Caso', 'Qué haces', 'Ejemplo'], [
        ['Producto, misma base', 'Sumas exponentes', '3² × 3⁵ = 3⁷'], ['División, misma base', 'Restas exponentes', '10⁶ ÷ 10⁴ = 10²'],
        ['Potencia de potencia', 'Multiplicas exponentes', '(2²)⁴ = 2⁸'], ['Mismo exponente', 'Operas las bases', '4² × 5² = 20²']
      ]),
      regla: 'Misma base: × suma exponentes, ÷ los resta · Potencia de potencia: los multiplica',
      ejemplo: 'Escribe 3² × 3⁵ y (2²)⁴ con una sola potencia',
      pasos: [
        'Mira qué tienen en común. En 3² × 3⁵ la base es la misma: sumas 2 + 5 = 7 y queda 3⁷.',
        'En (2²)⁴ el grupo 2² aparece cuatro veces: 2² × 2² × 2² × 2².',
        'Son cuatro grupos de dos factores: 2 × 4 = 8. Queda 2⁸.'
      ],
      ojo: 'Estas reglas no valen para sumar potencias: 2³ + 2² = 8 + 4 = 12, que no es 2⁵ = 32. Y si las bases y los exponentes son distintos, calcula cada potencia por separado.',
      ahora: 'Decide primero qué caso es: misma base, potencia de potencia o mismo exponente. El reto pide n, no el valor de la potencia.'
    },
    {
      titulo: '¿Por qué se dice «al cuadrado»?',
      idea: 'Si colocas baldosas formando un cuadrado, hay tantas filas como baldosas en cada fila. Por eso un número multiplicado por sí mismo se llama cuadrado, y el resultado es el área de ese cuadrado.',
      dibujo: cuadrado(6) + '<p>6 filas de 6 baldosas: 36 en total.</p>',
      regla: 'Área del cuadrado = lado × lado = lado²',
      ejemplo: '¿Cuántas baldosas tiene un cuadrado de lado 6?',
      pasos: [
        'Hay 6 filas y en cada una caben 6 baldosas.',
        'Multiplica filas por columnas: 6 × 6 = 36.',
        'Tiene 36 baldosas. Se escribe 6² = 36, y 36 es un cuadrado perfecto.'
      ],
      ojo: 'No confundas el área con el borde. Dar la vuelta al cuadrado mide 6 × 4 = 24, pero las baldosas que lo llenan son 36.',
      ahora: 'Construye el cuadrado con el control y cuenta por filas. Aprenderte los cuadrados hasta 12² te ayudará en la siguiente estación.'
    },
    {
      titulo: '¿Qué hace una raíz cuadrada?',
      idea: 'La raíz cuadrada deshace el cuadrado. Si conoces el área y quieres saber el lado, buscas el número que multiplicado por sí mismo da esa área. Se escribe con el signo √.',
      dibujo: fila('Lado:', [2, 3, 5, 6, 11], [6]) + fila('Área:', [4, 9, 25, 36, 121], [36]) +
        '<p>De lado a área, elevas al cuadrado. De área a lado, haces la raíz.</p>',
      regla: '√área = lado, porque lado × lado = área',
      ejemplo: 'Calcula √36',
      pasos: [
        'Pregúntate qué número por sí mismo da 36.',
        'Prueba: 5 × 5 = 25 se queda corto y 7 × 7 = 49 se pasa.',
        'Con 6 sale justo: 6 × 6 = 36. Entonces √36 = 6.'
      ],
      ojo: 'La raíz no es la mitad: la mitad de 36 es 18, pero 18 × 18 es mucho más que 36. También (−6)² = 36, pero el signo √ indica solo el valor no negativo.',
      ahora: 'Cambia el lado hasta que el cuadrado tenga el área que pide el reto. Usa los cuadrados que ya conoces.'
    },
    {
      titulo: '¿En qué orden se calcula ahora?',
      idea: 'Ya conoces el orden de las operaciones. Las potencias y las raíces entran justo después de los paréntesis y antes de multiplicar y dividir, porque son multiplicaciones agrupadas.',
      dibujo: tabla(['Turno', 'Qué se resuelve'], [
        ['1.º', 'Paréntesis'], ['2.º', 'Potencias y raíces'], ['3.º', 'Multiplicaciones y divisiones'], ['4.º', 'Sumas y restas']
      ]),
      regla: 'Paréntesis → potencias y raíces → × y ÷ → + y −',
      ejemplo: 'Calcula √49 + 2 × 5²',
      pasos: [
        'No hay paréntesis. Resuelve la raíz y la potencia: √49 = 7 y 5² = 25. Queda 7 + 2 × 25.',
        'Sigue con la multiplicación: 2 × 25 = 50. Queda 7 + 50.',
        'Termina con la suma: 7 + 50 = 57.'
      ],
      ojo: 'El exponente solo afecta a lo que tiene pegado: en 2 × 5² se eleva el 5, no el 2. Y (1 + 2)² no es 1² + 2²: primero sumas y sale 3² = 9.',
      ahora: 'La lectura de la pantalla está mal. Calcula tú la expresión por turnos y escribe el resultado correcto.'
    }
  ]
})()
