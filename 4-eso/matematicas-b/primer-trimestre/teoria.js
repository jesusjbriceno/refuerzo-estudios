// Apuntes de los seis talleres de Matemáticas B. Los datos van al componente común Apuntes.
const paginasApuntes = {
  ruffini:{
    id:'ruffini',
    titulo:'¿Qué te dice el resto?',
    idea:'Factorizar es escribir un polinomio como un producto. Ruffini permite dividirlo entre (x − a). Si el resto vale cero, la división es exacta y ya tienes un factor.',
    dibujo:'<table class="apuntes-tabla" aria-label="Tabla de Ruffini para dividir x al cuadrado menos 5x más 6 entre x menos 2">'+
      '<thead><tr><th scope="col">Ruffini</th><th scope="col">1</th><th scope="col">−5</th><th scope="col">6</th></tr></thead>'+
      '<tbody><tr><td>a = 2</td><td></td><td>2</td><td>−6</td></tr>'+
      '<tr><td>Cociente y resto</td><td>1</td><td>−3</td><td>0</td></tr></tbody></table>'+
      '<p class="apuntes-pie">Cociente: x − 3 · Resto: 0 → (x − 2)(x − 3)</p>',
    regla:'P(a) = 0  ⇒  (x − a) es factor',
    ejemplo:'Divide x² − 5x + 6 entre x − 2',
    pasos:[
      'Usa a = 2. Escribe los coeficientes 1, −5 y 6. Baja el 1.',
      'Multiplica y suma en cada columna. Primero −5 + 2 × 1 = −3. Después 6 + 2 × (−3) = 0.',
      'El 1 y el −3 forman el cociente x − 3. El último 0 es el resto. Queda (x − 2)(x − 3).'
    ],
    ojo:'Si falta un grado, reserva su sitio con un cero. Por ejemplo, x³ − 4x se escribe 1, 0, −4, 0.',
    ahora:'En la tabla, empieza por la izquierda. Cada producto va en la columna siguiente y cada suma, debajo de la raya.',
    nota:'Si el resto vale 0, (x − a) es un factor. Escribe los coeficientes en orden y no olvides los ceros de los grados que faltan.'
  },
  potencias:{
    id:'potencias',
    titulo:'¿Qué significa un exponente fraccionario?',
    idea:'El denominador indica qué raíz sacar y el numerador, a qué potencia elevar el resultado. Si el exponente es negativo, toma el inverso.',
    dibujo:'<div class="apuntes-diagrama" role="img" aria-label="Esquema del exponente 2/3 en 8: el denominador 3 pide la raíz cúbica de 8, que es 2, y el numerador 2 eleva el resultado al cuadrado, que da 4. Un exponente negativo invierte el resultado.">'+
      '<p class="apuntes-fila"><span class="apuntes-caja">8</span><sup>2/3</sup></p>'+
      '<p class="apuntes-fila"><span class="apuntes-caja">denominador 3</span><span class="apuntes-flecha" aria-hidden="true">→</span> raíz cúbica de 8 = 2</p>'+
      '<p class="apuntes-fila"><span class="apuntes-caja">numerador 2</span><span class="apuntes-flecha" aria-hidden="true">→</span> elevar 2 al cuadrado = 4</p>'+
      '<p class="apuntes-fila"><span class="apuntes-caja">negativo</span><span class="apuntes-flecha" aria-hidden="true">→</span> invertir: 1 ÷ resultado</p>'+
      '</div>',
    regla:'a<sup>m/n</sup> → raíz n-ésima de a, elevada a m',
    ejemplo:'Calcula 16<sup>−3/4</sup>',
    pasos:[
      'Saca la raíz cuarta de 16. Es 2 porque 2 × 2 × 2 × 2 = 16.',
      'Eleva el resultado al cubo. Obtienes 2³ = 8.',
      'Aplica el signo del exponente. El inverso de 8 es 1/8.'
    ],
    ojo:'Un exponente negativo invierte la base. Por ejemplo, (3/5)⁻² = (5/3)² = 25/9.',
    ahora:'Pasa por el exponente 0. Toda base distinta de cero elevada a 0 vale 1. Desde ahí, compara los exponentes 1 y −1.',
    nota:'El denominador es la raíz y el numerador, la potencia. Si el exponente es negativo, invierte el resultado.'
  },
  fracciones:{
    id:'fracciones',
    titulo:'¿Cuándo puedes tachar?',
    idea:'Cancelar un factor equivale a dividir el numerador y el denominador por la misma cantidad. Para hacerlo, esa cantidad tiene que multiplicar a todo lo demás y ser distinta de cero.',
    dibujo:'<div class="apuntes-diagrama" role="img" aria-label="Fracción x al cuadrado menos 25 entre x más 5. Se descompone en x menos 5 por x más 5 arriba y x más 5 abajo; el factor x más 5 se cancela y queda x menos 5, con x distinto de menos 5.">'+
      '<p class="apuntes-fila"><span class="apuntes-frac"><span class="apuntes-num">(x − 5) · <span class="apuntes-tachado">(x + 5)</span></span><span class="apuntes-den"><span class="apuntes-tachado">(x + 5)</span></span></span><span class="apuntes-flecha" aria-hidden="true">=</span><span class="apuntes-caja">x − 5</span></p>'+
      '<p class="apuntes-pie">Se cancela (x + 5) porque no puede valer cero: x ≠ −5.</p>'+
      '</div>',
    regla:'x² − a² = (x − a)(x + a)',
    ejemplo:'Simplifica (x² − 25) / (x + 5)',
    pasos:[
      'Anota primero el valor prohibido. Si x = −5, el denominador vale cero.',
      'Descompón x² − 25 en (x − 5)(x + 5). Ahora aparece el mismo factor arriba y abajo.',
      'Divide ambos por (x + 5). Queda x − 5, con x ≠ −5.'
    ],
    ojo:'En (x + 2)/(x + 4) la x está sumando. Tacharla cambiaría el resultado.',
    ahora:'Prueba el valor prohibido en el control. En la práctica, toca un factor de cada fila o arrastra uno sobre su pareja.',
    nota:'Solo se tacha un factor común que multiplica. Conserva siempre el valor prohibido.'
  },
  ecuaciones:{
    id:'ecuaciones',
    titulo:'¿Por qué hay que comprobar la solución?',
    idea:'Una ecuación es una balanza. Para despejar x, deshaz las operaciones en orden inverso en los dos lados. Por ejemplo, en 3x + 2 = 14, resta 2 y divide entre 3. Sale x = 4.',
    dibujo:'<table class="apuntes-tabla" aria-label="Comprobación de las candidatas de la raíz de x más 2 igual a x: x igual a 2 cumple porque la raíz de 4 es 2; x igual a menos 1 no cumple porque la raíz de 1 es 1 y no menos 1.">'+
      '<thead><tr><th scope="col">x</th><th scope="col">√(x+2)</th><th scope="col">Derecha</th><th scope="col">¿Vale?</th></tr></thead>'+
      '<tbody><tr><td>2</td><td>√4 = 2</td><td>2</td><td>Sí</td></tr>'+
      '<tr><td>−1</td><td>√1 = 1</td><td>−1</td><td>No</td></tr></tbody></table>'+
      '<p class="apuntes-pie">Elevar al cuadrado no guarda el signo. La candidata −1 es falsa: 1 ≠ −1. Comprueba siempre en la ecuación original.</p>',
    regla:'Si elevas al cuadrado, comprueba cada solución en la ecuación original',
    ejemplo:'Resuelve √(x + 2) = x',
    pasos:[
      'La raíz ya está sola. Eleva ambos lados al cuadrado y obtienes x + 2 = x².',
      'Pasa todo a un lado. Como x² − x − 2 = (x − 2)(x + 1), las candidatas son 2 y −1.',
      'Sustituye en la original. √4 = 2 funciona. Para −1 queda √1 = −1, que es falso.'
    ],
    ojo:'Al cuadrar se pierde el signo: (−3)² y 3² valen 9. La raíz cuadrada principal siempre es cero o positiva.',
    ahora:'En Explorar, compara las dos igualdades. En la balanza de práctica, elimina primero el número que suma o resta y luego divide por el coeficiente de x.',
    nota:'Al elevar al cuadrado pueden salir soluciones falsas. Comprueba siempre en la ecuación original.'
  },
  logaritmos:{
    id:'logaritmos',
    titulo:'¿Qué pregunta responde un logaritmo?',
    idea:'El logaritmo te dice a qué exponente debes elevar una base para obtener un número. Por ejemplo, log₂ 8 vale 3 porque 2³ = 8.',
    dibujo:'<div class="apuntes-diagrama" role="img" aria-label="Correspondencia entre logaritmo y potencia: log en base 3 de 9 igual a 2 se corresponde con 3 elevado a 2 igual a 9. La base 3 es la base de la potencia, el 2 es el exponente y el 9 es el argumento y el resultado.">'+
      '<p class="apuntes-fila"><span class="apuntes-caja">log<sub>3</sub></span><span class="apuntes-caja">9</span><span>=</span><span class="apuntes-caja">2</span></p>'+
      '<p class="apuntes-flecha" aria-hidden="true">⇅</p>'+
      '<p class="apuntes-fila"><span class="apuntes-caja">3<sup>2</sup></span><span>=</span><span class="apuntes-caja">9</span></p>'+
      '<p class="apuntes-pie">La base 3 se eleva al exponente 2 y da el argumento 9. El argumento debe ser positivo.</p>'+
      '</div>',
    regla:'log<sub>b</sub> A = n  ⇔  b<sup>n</sup> = A',
    ejemplo:'Resuelve log₃(x + 2) = 2',
    pasos:[
      'Localiza la base 3, el argumento (x + 2) y el exponente 2.',
      'Escribe la potencia equivalente. Si x + 2 = 3² = 9, entonces x = 7.',
      'Comprueba que el argumento es positivo. Con x = 7 vale 9 y log₃ 9 = 2.'
    ],
    ojo:'El argumento debe ser positivo. La base también debe ser positiva y distinta de 1.',
    ahora:'Mueve el exponente y observa los puntos. Si la potencia pasa por (2, 4), su función inversa pasa por (4, 2).',
    nota:'Un logaritmo devuelve el exponente. El argumento tiene que ser positivo.'
  },
  interes:{
    id:'interes',
    titulo:'¿Por qué cada mes ganas un poco más?',
    idea:'Cada mes se suman los intereses al capital. Al mes siguiente también generan intereses. Si empiezas con C euros y el tipo mensual es i, tras n meses tendrás A euros.',
    dibujo:'<table class="apuntes-tabla" aria-label="Crecimiento mes a mes de 500 euros al 12 por ciento nominal anual con capitalización mensual del 1 por ciento: mes 0, 500 euros; mes 1, 505; mes 2, 510,05; mes 3, 515,15.">'+
      '<thead><tr><th scope="col">Mes</th><th scope="col">Inicio</th><th scope="col">Interés</th><th scope="col">Final</th></tr></thead>'+
      '<tbody><tr><td>0</td><td>—</td><td>—</td><td>500,00 €</td></tr>'+
      '<tr><td>1</td><td>500,00 €</td><td>5,00 €</td><td>505,00 €</td></tr>'+
      '<tr><td>2</td><td>505,00 €</td><td>5,05 €</td><td>510,05 €</td></tr>'+
      '<tr><td>3</td><td>510,05 €</td><td>5,10 €</td><td>515,15 €</td></tr></tbody></table>'+
      '<p class="apuntes-pie">Cada mes el interés se suma al capital y el mes siguiente también produce intereses.</p>',
    regla:'A = C × (1 + i)<sup>n</sup>',
    ejemplo:'De 500 € a 515 € al 12 % nominal anual',
    pasos:[
      'Convierte el porcentaje a decimal y divide entre 12. El tipo mensual es 0,12 / 12 = 0,01.',
      'Para hallar el tiempo, divide por el capital y aplica logaritmos. n = log(515/500) / log(1,01) ≈ 2,97.',
      'Tras 2 meses tienes 510,05 €. Tras 3, unos 515,15 €. Alcanzas la meta en el tercer abono.'
    ],
    ojo:'Si solo se abonan intereses al final del mes, redondea hacia arriba para alcanzar la meta.',
    ahora:'Busca el primer mes que supera o iguala el objetivo. Retrocede un mes para comprobar que aún faltaba dinero.',
    nota:'Cada mes los intereses se suman al capital y también generan intereses. Si buscas meses completos, redondea hacia arriba.'
  }
}

if(typeof window!=='undefined')window.CdcApuntesMatesB={paginas:paginasApuntes}

function showNotes(i,practice){
  const item=paginasApuntes[lessons[i].id]
  $('unit').textContent=lessons[i].name
  Apuntes.colocarHoja($('notes'),item)
  Apuntes.colocarNota($('nota'),item)
  $('notebook').open=!practice
}
