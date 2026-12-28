// Apuntes del tema 2: una hoja por estación, en el orden de los rótulos 01 a 10.
// Los ejemplos resueltos no coinciden con los retos de las estaciones.
;(() => {
  const {tabla, barra} = window.CdcTeoria
  window.CdcTeoria.fracciones = [
    {
      titulo: '¿Qué significa una fracción?',
      idea: 'Una fracción expresa partes iguales de una unidad. El número de abajo, el denominador, dice en cuántas partes iguales se corta. El de arriba, el numerador, dice cuántas se toman.',
      dibujo: barra('3/8', 3, 8) + '<p>Ocho partes iguales y tres coloreadas: tres octavos.</p>',
      regla: 'Denominador → en cuántas partes cortas · Numerador → cuántas tomas',
      ejemplo: 'Sirve 3/8 de pizza',
      pasos: [
        'El denominador es 8: la pizza se corta en 8 partes iguales.',
        'El numerador es 3: sirves 3 de esas partes.',
        'Quedan 5 partes sin servir. Juntas hacen la pizza entera: 3/8 + 5/8 = 8/8 = 1.'
      ],
      ojo: 'Las partes tienen que ser iguales. Y un denominador mayor no significa más pizza: 1/8 es menos que 1/4, porque los trozos son más pequeños.',
      ahora: 'Lee primero el denominador y después añade tantas porciones como diga el numerador.'
    },
    {
      titulo: '¿Pueden dos fracciones valer lo mismo?',
      idea: 'Sí. Si cortas cada trozo por la mitad, tienes el doble de trozos, pero la misma cantidad. Las fracciones que representan la misma cantidad se llaman equivalentes.',
      dibujo: barra('3/4', 3, 4) + barra('9/12', 9, 12) + '<p>Las dos barras miden lo mismo y la parte coloreada también.</p>',
      regla: 'Multiplica o divide el numerador y el denominador por el mismo número (que no sea 0)',
      ejemplo: '¿Cuántos doceavos son 3/4?',
      pasos: [
        'Busca cómo pasar de 4 a 12: 4 × 3 = 12.',
        'Haz lo mismo con el numerador: 3 × 3 = 9.',
        'Entonces 3/4 = 9/12. Al revés, dividiendo entre 3, se simplifica: de 9/12 vuelves a 3/4.'
      ],
      ojo: 'Sumar el mismo número arriba y abajo no sirve: si a 1/2 le sumas 1 arriba y 1 abajo sale 2/3, que es más que la mitad.',
      ahora: 'Mira la barra de arriba y colorea la de abajo hasta que las dos cubran la misma longitud.'
    },
    {
      titulo: '¿Y si hay más de una unidad?',
      idea: 'Cuando el numerador es mayor que el denominador, la fracción vale más de 1. Se llama fracción impropia. También puedes escribirla como número mixto: las unidades completas y la fracción que sobra.',
      dibujo: barra('4/4', 4, 4) + barra('4/4', 4, 4) + barra('3/4', 3, 4) + '<p>En total hay 11 cuartos: dos unidades completas y tres cuartos.</p>',
      regla: 'Numerador ÷ denominador → el cociente son las unidades y el resto, las partes que sobran',
      ejemplo: 'Escribe 11/4 como número mixto',
      pasos: [
        'Cada unidad tiene 4 cuartos. Divide 11 entre 4.',
        'Cabe 2 veces y sobran 3, porque 2 × 4 + 3 = 11.',
        'Son 2 unidades y 3/4. Se escribe 2&nbsp;3/4 y se lee «dos y tres cuartos».'
      ],
      ojo: 'El denominador no cambia: las partes que sobran siguen siendo cuartos. Si el resto es 0, solo hay unidades completas: 8/4 = 2.',
      ahora: 'Llena los vasos medida a medida. Después cuenta los que llegan al borde y las franjas del último.'
    },
    {
      titulo: '¿Qué fracción es mayor?',
      idea: 'Para comparar, las partes tienen que ser del mismo tamaño. Si los denominadores son iguales, gana el numerador mayor. Si son distintos, busca fracciones equivalentes con el mismo denominador.',
      dibujo: barra('3/4', 9, 12) + barra('5/6', 10, 12) + '<p>En doceavos se ve claro: 9 partes contra 10.</p>',
      regla: 'Mismo denominador y comparas los numeradores',
      ejemplo: 'Compara 3/4 y 5/6',
      pasos: [
        'Busca un múltiplo común de 4 y de 6. El menor es 12.',
        'Cambia las dos a doceavos: 3/4 = 9/12 y 5/6 = 10/12.',
        'Como 9 es menor que 10, 3/4 es menor que 5/6. Se escribe 3/4 &lt; 5/6.'
      ],
      ojo: 'No compares solo los números que ves. En 1/3 y 1/5, el 5 es mayor que el 3, pero 1/5 es la fracción menor.',
      ahora: 'Elige el signo: la punta señala al menor y la abertura, al mayor. La balanza baja hacia el lado con más cantidad.'
    },
    {
      titulo: '¿Cómo se suman y se restan fracciones?',
      idea: 'Solo se pueden sumar o restar directamente partes del mismo tamaño. Por eso primero buscas un denominador común. El más cómodo es el mínimo común múltiplo (mcm) de los denominadores.',
      dibujo: barra('1/4', 3, 12) + barra('2/3', 8, 12) + '<p>Tres doceavos y ocho doceavos.</p>',
      regla: 'Mismo denominador, operas los numeradores y el denominador se queda igual',
      ejemplo: 'Calcula 1/4 + 2/3',
      pasos: [
        'El mcm de 4 y 3 es 12.',
        'Cambia las dos a doceavos: 1/4 = 3/12 y 2/3 = 8/12.',
        'Suma los numeradores y conserva el denominador: 3/12 + 8/12 = 11/12.'
      ],
      ojo: 'No sumes los denominadores. Si haces 1/2 + 1/2 y escribes 2/4, te sale media unidad, y dos mitades hacen una entera.',
      ahora: 'Elige el menor denominador común y luego el numerador del resultado. Aquí no hace falta simplificar.'
    },
    {
      titulo: '¿Qué es una fracción de otra fracción?',
      idea: 'Tomar «la mitad de un tercio» es multiplicar 1/2 por 1/3. Si dibujas un rectángulo, una fracción marca columnas y la otra marca filas. El resultado es la zona donde se cruzan.',
      dibujo: '<div class="cruce" style="--n:4">' + Array.from({length: 20}, (_, i) =>
        '<i class="' + (i % 4 < 3 && i < 8 ? 'doble' : i % 4 < 3 || i < 8 ? 'una' : '') + '"></i>').join('') +
        '</div><p>3 de 4 columnas y 2 de 5 filas: se cruzan en 6 de las 20 casillas.</p>',
      regla: 'Numerador por numerador y denominador por denominador',
      ejemplo: 'Calcula 3/4 de 2/5',
      pasos: [
        'La palabra «de» significa multiplicar: 3/4 × 2/5.',
        'Multiplica arriba, 3 × 2 = 6, y abajo, 4 × 5 = 20.',
        'Sale 6/20. Si divides arriba y abajo entre 2, queda simplificado: 6/20 = 3/10.'
      ],
      ojo: 'Para multiplicar no hace falta un denominador común. Y el resultado puede ser menor que las dos fracciones, porque tomas solo una parte de una parte.',
      ahora: 'Marca tantas columnas como diga el primer numerador y tantas filas como diga el segundo. Luego cuenta los cruces.'
    },
    {
      titulo: '¿Qué significa dividir fracciones?',
      idea: 'Dividir es preguntar cuántas veces cabe una cantidad en otra. En 6 ÷ 2 preguntas cuántos doses caben en 6. Con fracciones es igual: 1/2 ÷ 1/8 pregunta cuántos octavos caben en media unidad.',
      dibujo: barra('Hay', 8, 10) + barra('Pieza', 5, 10) + '<p>Hay 8 décimos y cada pieza ocupa 5. Cabe una entera y 3 trozos de los 5 de otra.</p>',
      regla: 'Dividir entre una fracción es multiplicar por su inversa: se cambian de sitio numerador y denominador',
      ejemplo: '¿Cuántas piezas de 1/2 caben en 4/5?',
      pasos: [
        'Usa trozos iguales. En décimos: 4/5 = 8/10 y 1/2 = 5/10.',
        'Divide 8 trozos entre los 5 de cada pieza: cabe 1 pieza y 3/5 de otra. En total, 8/5 de pieza.',
        'Compruébalo con la inversa: 4/5 ÷ 1/2 = 4/5 × 2/1 = 8/5.'
      ],
      ojo: 'Dividir no siempre da un número menor. Si la pieza mide menos de una unidad, caben más piezas que unidades tenías.',
      ahora: 'Añade piezas enteras mientras quepan. Si queda hueco, complétalo con trozos de otra pieza.'
    },
    {
      titulo: '¿Cómo se calcula con dinero?',
      idea: 'El precio por kilo dice cuánto cuesta 1 kg. Para otro peso, multiplicas precio por peso. El dinero tiene céntimos, así que el resultado se redondea a dos cifras decimales.',
      dibujo: tabla(['Tercera decimal', 'Qué haces', 'Ejemplo'], [
        ['0, 1, 2, 3 o 4', 'Dejas los céntimos igual', '2,343 → 2,34'], ['5, 6, 7, 8 o 9', 'Sumas un céntimo', '2,346 → 2,35']
      ]),
      regla: 'Total = precio × peso · Cambio = pago − total',
      ejemplo: '1,5 kg a 2,30 €/kg. Pagas con 5 € y lo repartís entre 3',
      pasos: [
        'Multiplica precio por peso: 2,30 × 1,5 = 3,45. El total es 3,45 €.',
        'Resta al dinero entregado: 5 − 3,45 = 1,55. El cambio es 1,55 €.',
        'Reparte el total: 3,45 ÷ 3 = 1,15. Cada persona paga 1,15 €.'
      ],
      ojo: 'Para sumar o restar decimales, pon coma debajo de coma. Y recuerda que 1,5 kg son 1500 g: un kilo tiene mil gramos.',
      ahora: 'Sigue el orden: total, cambio y, si hay varias personas, reparto. Puedes hacer las cuentas en papel.'
    },
    {
      titulo: '¿Dónde está un decimal en la recta?',
      idea: 'Entre 0 y 1 caben diez décimas. Cada décima se divide en diez centésimas, y cada centésima, en diez milésimas. Cada cifra después de la coma elige un trozo más pequeño.',
      dibujo: tabla(['Unidades', 'Décimas', 'Centésimas', 'Milésimas'], [['0', '3', '6', '4'], ['', '3/10', '6/100', '4/1000']]),
      regla: 'Cada lugar a la derecha vale diez veces menos',
      ejemplo: 'Localiza 0,364',
      pasos: [
        'La primera cifra es 3: está entre 0,3 y 0,4.',
        'Amplía. La segunda es 6: está entre 0,36 y 0,37.',
        'Amplía otra vez. La tercera es 4: llegas a 0,364, que son 364 milésimas.'
      ],
      ojo: 'Más cifras no significa más grande: 0,5 es mayor que 0,364, porque 0,5 = 0,500. Los ceros al final no cambian el valor, pero los del medio sí: 0,05 no es 0,5.',
      ahora: 'Coloca la marca en la décima, pulsa «+ Zoom» y repite con la centésima y la milésima, aunque la cifra sea 0.'
    },
    {
      titulo: '¿Cómo se pasa de fracción a decimal?',
      idea: 'Una fracción también es una división: 3/5 es lo mismo que 3 ÷ 5. Si haces la cuenta, obtienes su decimal. Al revés, un decimal exacto se escribe como fracción mirando cuántas cifras tiene después de la coma.',
      dibujo: tabla(['Decimales', 'Denominador', 'Ejemplo'], [
        ['Una', '10', '0,3 = 3/10'], ['Dos', '100', '0,17 = 17/100'], ['Tres', '1000', '0,009 = 9/1000']
      ]),
      regla: 'De fracción a decimal, divides · De decimal a fracción, lo pones sobre 10, 100 o 1000',
      ejemplo: 'Convierte 3/5 en decimal y 0,625 en fracción',
      pasos: [
        'Divide el numerador entre el denominador: 3 ÷ 5 = 0,6.',
        '0,625 tiene tres cifras decimales: son 625 milésimas, 625/1000.',
        'Simplifica dividiendo arriba y abajo entre 125: 625/1000 = 5/8.'
      ],
      ojo: 'El orden importa: 3/5 es 3 entre 5, no 5 entre 3. Algunas fracciones, como 1/3 = 0,333…, no terminan nunca; aquí no aparecen.',
      ahora: 'Fíjate en la barra para hacerte una idea y después calcula. Vale cualquier fracción equivalente.'
    }
  ]
})()
