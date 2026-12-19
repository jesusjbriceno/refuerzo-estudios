const notes = {
  ruffini:{
    title:'¿Qué te dice el resto?',
    idea:'Factorizar es escribir un polinomio como un producto. Ruffini permite dividirlo entre (x − a). Si el resto vale cero, la división es exacta y ya tienes un factor.',
    rule:'P(a) = 0  ⇒  (x − a) es factor',
    example:'Divide x² − 5x + 6 entre x − 2',
    steps:[
      'Usa a = 2. Escribe los coeficientes 1, −5 y 6. Baja el 1.',
      'Multiplica y suma en cada columna. Primero −5 + 2 × 1 = −3. Después 6 + 2 × (−3) = 0.',
      'El 1 y el −3 forman el cociente x − 3. El último 0 es el resto. Queda (x − 2)(x − 3).'
    ],
    watch:'Si falta un grado, reserva su sitio con un cero. Por ejemplo, x³ − 4x se escribe 1, 0, −4, 0.',
    tryIt:'En la tabla, empieza por la izquierda. Cada producto va en la columna siguiente y cada suma, debajo de la raya.'
  },
  potencias:{
    title:'¿Qué significa un exponente fraccionario?',
    idea:'El denominador indica qué raíz sacar y el numerador, a qué potencia elevar el resultado. Si el exponente es negativo, toma el inverso.',
    rule:'8<sup>2/3</sup> = (∛8)² = 2² = 4',
    example:'Calcula 16<sup>−3/4</sup>',
    steps:[
      'Saca la raíz cuarta de 16. Es 2 porque 2 × 2 × 2 × 2 = 16.',
      'Eleva el resultado al cubo. Obtienes 2³ = 8.',
      'Aplica el signo del exponente. El inverso de 8 es 1/8.'
    ],
    watch:'Un exponente negativo invierte la base. Por ejemplo, (3/5)⁻² = (5/3)² = 25/9.',
    tryIt:'Pasa por el exponente 0. Toda base distinta de cero elevada a 0 vale 1. Desde ahí, compara los exponentes 1 y −1.'
  },
  fracciones:{
    title:'¿Cuándo puedes tachar?',
    idea:'Cancelar un factor equivale a dividir el numerador y el denominador por la misma cantidad. Para hacerlo, esa cantidad tiene que multiplicar a todo lo demás y ser distinta de cero.',
    rule:'x² − a² = (x − a)(x + a)',
    example:'Simplifica (x² − 25) / (x + 5)',
    steps:[
      'Anota primero el valor prohibido. Si x = −5, el denominador vale cero.',
      'Descompón x² − 25 en (x − 5)(x + 5). Ahora aparece el mismo factor arriba y abajo.',
      'Divide ambos por (x + 5). Queda x − 5, con x ≠ −5.'
    ],
    watch:'En (x + 2)/(x + 4) la x está sumando. Tacharla cambiaría el resultado.',
    tryIt:'Prueba el valor prohibido en el control. En la práctica, toca un factor de cada fila o arrastra uno sobre su pareja.'
  },
  ecuaciones:{
    title:'¿Por qué hay que comprobar la solución?',
    idea:'Una ecuación es una balanza. Para despejar x, deshaz las operaciones en orden inverso en los dos lados. Por ejemplo, en 3x + 2 = 14, resta 2 y divide entre 3. Sale x = 4.',
    rule:'(−3)² = 3² = 9',
    example:'Resuelve √(x + 2) = x',
    steps:[
      'La raíz ya está sola. Eleva ambos lados al cuadrado y obtienes x + 2 = x².',
      'Pasa todo a un lado. Como x² − x − 2 = (x − 2)(x + 1), las candidatas son 2 y −1.',
      'Sustituye en la original. √4 = 2 funciona. Para −1 queda √1 = −1, que es falso.'
    ],
    watch:'Al cuadrar se pierde el signo. La raíz cuadrada principal siempre es cero o positiva.',
    tryIt:'En Explorar, compara las dos igualdades. En la balanza de práctica, elimina primero el número que suma o resta y luego divide por el coeficiente de x.'
  },
  logaritmos:{
    title:'¿Qué pregunta responde un logaritmo?',
    idea:'El logaritmo te dice a qué exponente debes elevar una base para obtener un número. Por ejemplo, log₂ 8 vale 3 porque 2³ = 8.',
    rule:'log<sub>b</sub> A = n  ⇔  b<sup>n</sup> = A',
    example:'Resuelve log₃(x + 2) = 2',
    steps:[
      'Localiza la base 3, el argumento (x + 2) y el exponente 2.',
      'Escribe la potencia equivalente. Si x + 2 = 3² = 9, entonces x = 7.',
      'Comprueba que el argumento es positivo. Con x = 7 vale 9 y log₃ 9 = 2.'
    ],
    watch:'El argumento debe ser positivo. La base también debe ser positiva y distinta de 1.',
    tryIt:'Mueve el exponente y observa los puntos. Si la potencia pasa por (2, 4), su función inversa pasa por (4, 2).'
  },
  interes:{
    title:'¿Por qué cada mes ganas un poco más?',
    idea:'Cada mes se suman los intereses al capital. Al mes siguiente también generan intereses. Si empiezas con C euros y el tipo mensual es i, tras n meses tendrás A euros.',
    rule:'A = C × (1 + i)<sup>n</sup>',
    example:'De 500 € a 515 € al 12 % nominal anual',
    steps:[
      'Convierte el porcentaje a decimal y divide entre 12. El tipo mensual es 0,12 / 12 = 0,01.',
      'Para hallar el tiempo, divide por el capital y aplica logaritmos. n = log(515/500) / log(1,01) ≈ 2,97.',
      'Tras 2 meses tienes 510,05 €. Tras 3, unos 515,15 €. Alcanzas la meta en el tercer abono.'
    ],
    watch:'Si solo se abonan intereses al final del mes, redondea hacia arriba para alcanzar la meta.',
    tryIt:'Busca el primer mes que supera o iguala el objetivo. Retrocede un mes para comprobar que aún faltaba dinero.'
  }
}

function showNotes(i,practice){
  const item=notes[lessons[i].id]
  $('unit').textContent=lessons[i].name
  $('notes').innerHTML=`
    <div>
      <h2>${item.title}</h2>
      <p>${item.idea}</p>
      <div class="rule">${item.rule}</div>
      <p class="watch"><b>¡Ojo!</b> ${item.watch}</p>
    </div>
    <div class="paper">
      <small>Ejemplo resuelto</small>
      <h3>${item.example}</h3>
      <ol>${item.steps.map(step=>'<li>'+step+'</li>').join('')}</ol>
    </div>
    <div class="bridge"><b>Ahora tú.</b> ${item.tryIt}</div>`
  $('notebook').open=!practice
}
