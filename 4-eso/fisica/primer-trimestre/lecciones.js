// Apuntes de las siete salas de Física. Los datos van al componente común Apuntes.
const paginasApuntes={
  orbitas:{
    id:'orbitas',
    titulo:'¿Por qué un satélite no cae al suelo?',
    idea:'Un satélite sí cae continuamente hacia la Tierra, pero avanza en horizontal lo bastante rápido para que la superficie se curve bajo su trayectoria. En una órbita circular, la gravedad solo cambia la dirección de la velocidad; su módulo se mantiene constante. La masa del satélite no aparece en la velocidad orbital porque se cancela al dividir entre ella.',
    dibujo:`<svg viewBox="0 0 320 190" role="img" aria-label="Órbita circular de un satélite alrededor de la Tierra: el radio orbital r va del centro al satélite, la velocidad v es tangente a la órbita y la gravedad apunta hacia el centro.">
      <circle cx="120" cy="95" r="78" fill="none" stroke="#4f74a8" stroke-width="2" stroke-dasharray="6 5"/>
      <circle cx="120" cy="95" r="33" fill="#9cc7e8" stroke="#091435" stroke-width="2"/>
      <text x="120" y="90" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">Tierra</text>
      <line x1="120" y1="95" x2="170" y2="155" stroke="#091435" stroke-width="2"/>
      <circle cx="120" cy="95" r="3" fill="#091435" stroke="#091435" stroke-width="2"/>
      <text x="180" y="172" text-anchor="start" font-size="15" font-weight="700" fill="#091435">r = R + h</text>
      <line x1="198" y1="95" x2="198" y2="50" stroke="#0b5f74" stroke-width="3"/><polygon points="198,38 192,51 204,51" fill="#0b5f74"/>
      <text x="210" y="52" text-anchor="start" font-size="15" font-weight="700" fill="#0b5f74">v</text>
      <line x1="198" y1="95" x2="172" y2="95" stroke="#a62b4d" stroke-width="3"/>
      <polygon points="160,95 173,89 173,101" fill="#a62b4d"/>
      <text x="178" y="83" text-anchor="middle" font-size="15" font-weight="700" fill="#a62b4d">F</text>
      <circle cx="198" cy="95" r="7" fill="#ffda00" stroke="#091435" stroke-width="2"/>
      <text x="212" y="100" text-anchor="start" font-size="15" font-weight="700" fill="#091435">satélite</text>
    </svg>`,
    regla:'La gravedad da la aceleración centrípeta: GM/r² = v²/r, así que v = √(GM/r).',
    ejemplo:'Un satélite orbita la Tierra a 1000 km de altura. Calcula su radio orbital, su velocidad y su periodo.',
    pasos:[
      'El radio de la Tierra es 6371 km. Suma la altura: r = 6371 + 1000 = 7371 km.',
      'Aplica v = √(GM/r) con GM ≈ 398 600 km³/s². Queda v = √(398 600 / 7371) ≈ 7,35 km/s.',
      'El periodo es la longitud de una vuelta dividida entre la velocidad: T = 2π × 7371 / 7,35 ≈ 6298 s. Son unos 105 min, es decir, 1 h 45 min.'
    ],
    ojo:'No confundas la altura h con el radio orbital r: el radio se mide desde el centro de la Tierra, así que r = R + h.',
    ahora:'Mueve la altura y la masa del astronauta. Compara la velocidad, el periodo y el peso gravitatorio; después responde al reto de la sala.',
    nota:'El satélite está en caída continua hacia la Tierra, pero avanza lo bastante rápido para no acercarse más.'
  },
  movimiento:{
    id:'movimiento',
    titulo:'¿Cómo leer el movimiento?',
    idea:'La posición dice dónde está un cuerpo. La velocidad indica cómo cambia la posición cada segundo y hacia dónde se mueve. La aceleración mide cuánto cambia la velocidad cada segundo. Si eliges el avance como sentido positivo, los valores negativos de la velocidad indican retroceso; una aceleración de signo contrario a la velocidad indica frenada.',
    dibujo:`<svg viewBox="0 0 320 190" role="img" aria-label="Gráfica velocidad-tiempo de un movimiento acelerado: la recta sube con el tiempo y el área sombreada bajo la recta representa la distancia recorrida.">
      <polygon points="50,150 50,120 260,50 260,150" fill="#d8eaf7"/>
      <line x1="50" y1="150" x2="296" y2="150" stroke="#091435" stroke-width="2"/>
      <polygon points="304,150 292,145 292,155" fill="#091435"/>
      <line x1="50" y1="150" x2="50" y2="28" stroke="#091435" stroke-width="2"/>
      <polygon points="50,20 45,32 55,32" fill="#091435"/>
      <line x1="50" y1="120" x2="260" y2="50" stroke="#0b5f74" stroke-width="3"/>
      <text x="58" y="20" font-size="15" font-weight="700" fill="#091435">v (m/s)</text>
      <text x="272" y="174" font-size="15" font-weight="700" fill="#091435">t (s)</text>
      <text x="36" y="126" text-anchor="end" font-size="15" font-weight="700" fill="#0b5f74">v₀</text>
      <text x="248" y="40" text-anchor="end" font-size="15" font-weight="700" fill="#0b5f74">aceleración a</text>
      <text x="178" y="128" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">área = distancia</text>
    </svg>`,
    regla:'El área bajo la gráfica v–t es el desplazamiento. Si a es constante, v = v₀ + a·t.',
    ejemplo:'Un tren viaja a 54 km/h y frena con una aceleración de −2 m/s². ¿Cuánto tarda en pararse y qué distancia recorre?',
    pasos:[
      'Pasa la velocidad inicial a m/s: 54 km/h ÷ 3,6 = 15 m/s.',
      'La velocidad final es cero. Despeja el tiempo en v = v₀ + a·t: t = (0 − 15) / (−2) = 7,5 s.',
      'La distancia es el área del triángulo de la gráfica: d = ½ × 15 m/s × 7,5 s = 56,25 m. También sale con x = v₀t + ½at².'
    ],
    ojo:'No mezcles unidades: pasa la velocidad a m/s antes de operar con tiempos en segundos y aceleraciones en m/s².',
    ahora:'Prueba con aceleración cero y con aceleración negativa. Observa el área de la gráfica v–t y comprueba cómo cambia la distancia recorrida.',
    nota:'En la gráfica v–t, el área entre la recta y el eje de tiempos es el desplazamiento recorrido.'
  },
  caida:{
    id:'caida',
    titulo:'Caer no es ir a velocidad constante',
    idea:'Sin aire, una pelota y una pesa sueltas a la vez caen con la misma aceleración. La pesa sufre más fuerza, pero también cuesta más acelerarla; al dividir el peso entre la masa queda g. Si el cuerpo parte del reposo, su rapidez aumenta cada segundo y la distancia recorrida crece con el cuadrado del tiempo.',
    dibujo:`<svg viewBox="0 0 320 190" role="img" aria-label="Dos cuerpos de distinta masa caen desde la misma altura sin aire con la misma aceleración g y llegan a la vez al suelo.">
      <text x="160" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="#091435">Sin aire</text>
      <line x1="25" y1="158" x2="295" y2="158" stroke="#091435" stroke-width="3"/>
      <circle cx="105" cy="60" r="13" fill="#ffda00" stroke="#091435" stroke-width="2"/>
      <circle cx="195" cy="60" r="21" fill="#a199ff" stroke="#091435" stroke-width="2"/>
      <line x1="138" y1="52" x2="138" y2="125" stroke="#0b5f74" stroke-width="3"/>
      <polygon points="138,138 131,124 145,124" fill="#0b5f74"/>
      <text x="151" y="98" font-size="15" font-weight="700" fill="#0b5f74">g</text>
      <line x1="235" y1="52" x2="235" y2="125" stroke="#0b5f74" stroke-width="3"/>
      <polygon points="235,138 228,124 242,124" fill="#0b5f74"/>
      <text x="248" y="98" font-size="15" font-weight="700" fill="#0b5f74">g</text>
      <text x="160" y="180" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">Caen a la vez</text>
    </svg>`,
    regla:'Desde el reposo y sin aire: h = ½·g·t² y v = g·t.',
    ejemplo:'Una sonda suelta una caja desde 80 m de altura en la Luna, donde g = 1,6 m/s². ¿Cuánto tarda en llegar al suelo y con qué rapidez llega?',
    pasos:[
      'Parte del reposo. Despeja el tiempo en h = ½·g·t²: t = √(2 × 80 / 1,6) = √100 = 10 s.',
      'Calcula la rapidez final: v = g × t = 1,6 × 10 = 16 m/s.',
      'Comprueba: la velocidad media es (0 + 16) / 2 = 8 m/s y, en 10 s, recorre 8 × 10 = 80 m.'
    ],
    ojo:'La masa no cambia la aceleración de caída. En la Tierra, es el rozamiento con el aire lo que hace que una pluma caiga más despacio que un martillo.',
    ahora:'Cambia la altura y la gravedad. Fíjate en el tiempo de caída y en la rapidez con la que llega el objeto al suelo.',
    nota:'Sin aire, todos los cuerpos caen con la misma aceleración. La masa grande no cae más rápido.'
  },
  fuerzas:{
    id:'fuerzas',
    titulo:'¿Qué fuerzas actúan sobre la caja?',
    idea:'Para estudiar una caja, aísla y dibuja las fuerzas que la tocan o la atraen. El peso apunta siempre hacia abajo y la normal es perpendicular al suelo. El rozamiento cinético se opone al deslizamiento. La fuerza neta es la suma vectorial de todas ellas y decide la aceleración.',
    dibujo:`<svg viewBox="0 0 320 190" role="img" aria-label="Diagrama de fuerzas de una caja sobre suelo horizontal: el peso P apunta hacia abajo, la normal N hacia arriba, el empuje F hacia la derecha y el rozamiento Fr hacia la izquierda.">
      <line x1="20" y1="124" x2="300" y2="124" stroke="#091435" stroke-width="3"/>
      <line x1="160" y1="78" x2="160" y2="44" stroke="#0b5f74" stroke-width="3"/>
      <polygon points="160,32 153,46 167,46" fill="#0b5f74"/>
      <text x="172" y="44" font-size="15" font-weight="700" fill="#0b5f74">N</text>
      <line x1="160" y1="122" x2="160" y2="166" stroke="#a62b4d" stroke-width="3"/>
      <polygon points="160,178 153,164 167,164" fill="#a62b4d"/>
      <text x="174" y="170" font-size="15" font-weight="700" fill="#a62b4d">P = mg</text>
      <line x1="195" y1="100" x2="264" y2="100" stroke="#a62b4d" stroke-width="3"/>
      <polygon points="276,100 262,93 262,107" fill="#a62b4d"/>
      <text x="232" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#a62b4d">F</text>
      <line x1="125" y1="100" x2="60" y2="100" stroke="#0b5f74" stroke-width="3"/>
      <polygon points="48,100 62,93 62,107" fill="#0b5f74"/>
      <text x="88" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#0b5f74">Fr</text>
      <rect x="125" y="78" width="70" height="44" fill="#fffdf1" stroke="#091435" stroke-width="2"/>
      <text x="160" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">m</text>
    </svg>`,
    regla:'La suma vectorial de las fuerzas es la masa por la aceleración: ΣF = m·a.',
    ejemplo:'Un bloque de 4 kg desliza por un suelo horizontal con un empuje hacia la derecha de 26 N y un coeficiente de rozamiento cinético de 0,5. Calcula su aceleración.',
    pasos:[
      'En vertical no hay aceleración: N = m·g = 4 × 9,8 = 39,2 N.',
      'El rozamiento se opone al movimiento: Fᵣ = μ·N = 0,5 × 39,2 = 19,6 N hacia la izquierda.',
      'Suma en horizontal: ΣF = 26 − 19,6 = 6,4 N. Divide entre la masa: a = 6,4 / 4 = 1,6 m/s² hacia la derecha.'
    ],
    ojo:'El peso apunta siempre hacia abajo y la normal es perpendicular a la superficie de apoyo; no dibujes la normal en la dirección del movimiento.',
    ahora:'Cambia la masa, el empuje y el coeficiente de rozamiento. Observa cómo cambian el rozamiento y la aceleración del bloque.',
    nota:'Dibuja primero el peso hacia abajo y la normal perpendicular al suelo. El rozamiento apunta en sentido contrario al deslizamiento.'
  },
  polea:{
    id:'polea',
    titulo:'Una cuerda conecta dos movimientos',
    idea:'Cuando una masa baja, la otra sube la misma distancia, porque la cuerda ideal no se estira ni tiene masa. La tensión es la misma en los dos lados de la polea ideal. Las dos masas tienen aceleraciones de igual módulo y sentidos opuestos. La diferencia de pesos es la que pone en movimiento el conjunto.',
    dibujo:`<svg viewBox="0 0 320 190" role="img" aria-label="Polea ideal con dos masas de distinta masa unidas por la misma cuerda: la masa de la derecha baja y la de la izquierda sube con la misma aceleración, y la tensión es igual en los dos lados.">
      <line x1="120" y1="8" x2="200" y2="8" stroke="#091435" stroke-width="3"/>
      <line x1="160" y1="8" x2="160" y2="42" stroke="#091435" stroke-width="3"/>
      <circle cx="160" cy="42" r="30" fill="#fffdf1" stroke="#091435" stroke-width="2"/>
      <circle cx="160" cy="42" r="3" fill="#091435" stroke="#091435" stroke-width="2"/>
      <line x1="130" y1="42" x2="130" y2="84" stroke="#091435" stroke-width="2"/>
      <line x1="190" y1="42" x2="190" y2="108" stroke="#091435" stroke-width="2"/>
      <rect x="112" y="84" width="36" height="34" fill="#9cc7e8" stroke="#091435" stroke-width="2"/>
      <text x="130" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">m₁</text>
      <rect x="169" y="108" width="42" height="42" fill="#ffda00" stroke="#091435" stroke-width="2"/>
      <text x="190" y="134" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">m₂</text>
      <text x="118" y="66" text-anchor="end" font-size="15" font-weight="700" fill="#091435">T</text>
      <text x="202" y="66" text-anchor="start" font-size="15" font-weight="700" fill="#091435">T</text>
      <line x1="94" y1="124" x2="94" y2="90" stroke="#0b5f74" stroke-width="3"/><polygon points="94,78 88,91 100,91" fill="#0b5f74"/>
      <text x="82" y="106" text-anchor="end" font-size="15" font-weight="700" fill="#0b5f74">a</text>
      <line x1="229" y1="106" x2="229" y2="140" stroke="#a62b4d" stroke-width="3"/><polygon points="229,152 223,139 235,139" fill="#a62b4d"/>
      <text x="241" y="134" text-anchor="start" font-size="15" font-weight="700" fill="#a62b4d">a</text>
      <text x="160" y="180" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">m₂ mayor que m₁</text>
    </svg>`,
    regla:'Con cuerda y polea ideales, a = (m₂ − m₁)·g / (m₁ + m₂).',
    ejemplo:'Dos masas de 2 kg y 6 kg cuelgan de una polea ideal. Suelta el sistema desde el reposo y calcula la aceleración y la tensión de la cuerda.',
    pasos:[
      'Los pesos valen 2 × 9,8 = 19,6 N y 6 × 9,8 = 58,8 N. La diferencia es 58,8 − 19,6 = 39,2 N.',
      'La masa total es 2 + 6 = 8 kg. La aceleración vale a = 39,2 / 8 = 4,9 m/s²: la masa de 6 kg baja y la de 2 kg sube.',
      'En la masa de 2 kg, T − 19,6 = 2 × 4,9, así que T = 29,4 N. Comprueba en la otra: 58,8 − 6 × 4,9 = 29,4 N.'
    ],
    ojo:'La tensión no es igual al peso de ninguna de las dos masas cuando el sistema se acelera.',
    ahora:'Cambia las dos masas y suelta el sistema. Compara la aceleración y la tensión en los dos lados de la cuerda.',
    nota:'La cuerda ideal no se estira: las dos masas se mueven la misma distancia en el mismo tiempo.'
  },
  muelle:{
    id:'muelle',
    titulo:'¿Cuánto cuesta estirarlo?',
    idea:'La elongación x es lo que se estira el muelle respecto a su longitud sin deformar, no la longitud total. Dentro del límite elástico lineal, la fuerza que ejerce el muelle es proporcional a x y apunta hacia el equilibrio. Un muelle más rígido necesita más fuerza para estirarse lo mismo.',
    dibujo:`<svg viewBox="0 0 320 190" role="img" aria-label="Muelle sujeto a una pared y estirado respecto a su longitud sin deformar: la elongación x es la distancia entre la posición natural y la estirada, y la fuerza aplicada F tira hacia la derecha.">
      <line x1="25" y1="30" x2="25" y2="150" stroke="#091435" stroke-width="4"/>
      <line x1="150" y1="40" x2="150" y2="165" stroke="#4f74a8" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="150" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">sin deformar</text>
      <polyline points="25,90 41,78 57,102 73,78 89,102 105,78 121,102 137,78 153,102 169,78 185,90" fill="none" stroke="#0b5f74" stroke-width="3" stroke-linejoin="round"/>
      <rect x="185" y="68" width="42" height="44" fill="#fffdf1" stroke="#091435" stroke-width="2"/>
      <text x="206" y="95" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">m</text>
      <line x1="229" y1="90" x2="281" y2="90" stroke="#a62b4d" stroke-width="3"/>
      <polygon points="293,90 279,83 279,97" fill="#a62b4d"/>
      <text x="258" y="76" text-anchor="middle" font-size="15" font-weight="700" fill="#a62b4d">F</text>
      <line x1="150" y1="160" x2="185" y2="160" stroke="#091435" stroke-width="2"/>
      <polygon points="144,160 156,155 156,165" fill="#091435"/>
      <polygon points="191,160 179,155 179,165" fill="#091435"/>
      <text x="168" y="180" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">x</text>
    </svg>`,
    regla:'La fuerza del muelle es proporcional a la elongación y contraria a ella: F = −k·x.',
    ejemplo:'Se estira un muelle de constante 200 N/m una longitud de 5 cm desde su posición de reposo. ¿Qué fuerza aplicada hace falta y cuánto vale la fuerza que ejerce el muelle?',
    pasos:[
      'Pasa la elongación a metros: x = 5 cm = 0,05 m.',
      'Aplica la ley de Hooke en módulo: F = k·x = 200 N/m × 0,05 m = 10 N.',
      'La fuerza del muelle vale −10 N: tiene la misma dirección y sentido contrario a la elongación. Si se estira hasta 10 cm (0,10 m), la fuerza aplicada es 20 N.'
    ],
    ojo:'No uses la longitud total del muelle: la elongación x es solo lo que se estira respecto a su longitud sin deformar.',
    ahora:'Mueve la elongación y la rigidez. Compara la fuerza aplicada y observa cuánto se estira el muelle.',
    nota:'La elongación se mide desde la longitud sin deformar y se pasa a metros antes de multiplicar por k.'
  },
  giro:{
    id:'giro',
    titulo:'Girar también es acelerar',
    idea:'En un movimiento circular uniforme, el módulo de la velocidad no cambia, pero su dirección cambia continuamente. La velocidad es tangente a la trayectoria y la aceleración centrípeta apunta al centro. Todos los puntos de una rueda completan una vuelta en el mismo tiempo, aunque los más alejados recorren más distancia.',
    dibujo:`<svg viewBox="0 0 320 190" role="img" aria-label="Rueda que gira: el punto del borde y el punto intermedio tienen flechas de velocidad tangente en el mismo sentido, pero la flecha del borde mide el doble que la del punto intermedio.">
      <circle cx="160" cy="88" r="72" fill="none" stroke="#091435" stroke-width="3"/>
      <circle cx="160" cy="88" r="36" fill="none" stroke="#4f74a8" stroke-width="2" stroke-dasharray="5 4"/>
      <line x1="160" y1="88" x2="232" y2="88" stroke="#091435" stroke-width="2"/>
      <line x1="196" y1="88" x2="196" y2="70" stroke="#0b5f74" stroke-width="3"/><polygon points="196,58 190,71 202,71" fill="#0b5f74"/>
      <line x1="232" y1="88" x2="232" y2="40" stroke="#a62b4d" stroke-width="3"/><polygon points="232,28 226,41 238,41" fill="#a62b4d"/>
      <circle cx="160" cy="88" r="4" fill="#091435" stroke="#091435" stroke-width="2"/>
      <circle cx="196" cy="88" r="4" fill="#0b5f74" stroke="#091435" stroke-width="1"/>
      <circle cx="232" cy="88" r="5" fill="#ffda00" stroke="#091435" stroke-width="2"/>
      <text x="205" y="72" text-anchor="start" font-size="14" font-weight="700" fill="#0b5f74">v/2</text>
      <text x="244" y="42" text-anchor="start" font-size="15" font-weight="700" fill="#a62b4d">v</text>
      <text x="178" y="105" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">r/2</text>
      <text x="214" y="105" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">r</text>
      <text x="160" y="184" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">Misma ω, distinta v</text>
    </svg>`,
    regla:'Todos los puntos comparten ω = 2π·f; la rapidez de cada uno es v = ω·r.',
    ejemplo:'Una rueda de 20 cm de diámetro gira a 60 rpm. Calcula su periodo, su velocidad angular, la rapidez del borde y su aceleración centrípeta.',
    pasos:[
      'El radio es la mitad del diámetro: r = 20 cm / 2 = 10 cm = 0,10 m.',
      'La frecuencia es f = 60 rpm / 60 = 1 Hz. El periodo es T = 1/f = 1 s y la velocidad angular es ω = 2π·f ≈ 6,28 rad/s.',
      'En el borde, v = ω·r ≈ 6,28 × 0,10 ≈ 0,63 m/s. La aceleración centrípeta es ω²·r ≈ 39,48 × 0,10 ≈ 3,95 m/s².'
    ],
    ojo:'Las rpm no son vueltas por segundo: para obtener la frecuencia en hercios divide las rpm entre 60.',
    ahora:'Cambia las rpm y el radio. Compara la rapidez del borde con la del punto intermedio y calcula el periodo.',
    nota:'El periodo es lo que tarda una vuelta completa. Todos los puntos de la rueda lo comparten, aunque no recorran la misma distancia.'
  }
}

if(typeof window!=='undefined')window.CdcApuntesFisica={paginas:paginasApuntes}

function showNotes(i){
  const item=paginasApuntes[rooms[i].id]
  $('unit').textContent=rooms[i].name
  Apuntes.colocarHoja($('notes'),item)
  Apuntes.colocarNota($('nota'),item)
}
