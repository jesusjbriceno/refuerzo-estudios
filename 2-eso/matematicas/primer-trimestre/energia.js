;(() => {
  const elevado=n=>Array.from(String(n),x=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[x]).join('')
  const reto=(pregunta,valor,pista,pasos,datos={})=>({pregunta,valor,pista,pasos,...datos})
  const estaciones=[
    {id:'reactor',nombre:'Reactor exponencial',
      teoria:'La base es el factor que repites. El exponente indica cuántas veces aparece. Una base distinta de cero elevada a cero vale 1.',
      retos:[[3,2],[2,5],[7,1],[9,0],[10,4],[4,3]].map(([b,n])=>
        reto(b+elevado(n),b**n,n?'Cuenta los factores, luego multiplica.':'Divide dos potencias iguales de base 9.',
          n?Array(n).fill(b).join(' × ')+' = '+b**n:'9² ÷ 9² = 9⁰ = 1',{b,n}))},
    {id:'duplicacion',nombre:'Cámara de duplicación',
      teoria:'Cada ciclo duplica todas las células. El número inicial se multiplica por dos en cada paso.',
      retos:[[1,3],[2,4],[3,2],[1,6],[5,0],[3,4]].map(([b,n])=>
        reto('Inicio '+b+' · '+n+' ciclos',b*2**n,'El inicio es el ciclo 0. Avanza hasta el ciclo pedido.',
          b+' × 2'+elevado(n)+' = '+b*2**n,{b,n}))},
    {id:'signos',nombre:'Interruptor de signos',
      teoria:'Los paréntesis indican si el signo menos pertenece a la base. Fuera de la potencia, el menos se aplica al final.',
      retos:[[2,4,true],[2,4,false],[3,3,true],[5,2,true],[4,0,false],[4,0,true]].map(([b,n,dentro])=>{
        const valor=dentro?(-b)**n:-(b**n)
        return reto((dentro?'(−'+b+')':'−'+b)+elevado(n),valor,
          dentro?'El signo se repite con la base. Comprueba si el exponente es par o impar.':'Calcula primero la potencia positiva.',
          (dentro?(n?Array(n).fill('(−'+b+')').join(' × '):'Base no nula con exponente 0'):'−('+b**n+')')+' = '+valor,{b,n,dentro})
      })},
    {id:'combinador',nombre:'Combinador de potencias',
      teoria:'Con igual base, suma exponentes al multiplicar y réstalos al dividir. En una potencia de otra potencia, multiplícalos. Un exponente común se puede aplicar al producto o al cociente de las bases.',
      retos:[
        reto('2³ × 2⁴ = 2ⁿ',7,'Suma los exponentes.','3 + 4 = 7'),
        reto('5⁶ ÷ 5² = 5ⁿ',4,'Cancela dos factores de cada lado.','6 − 2 = 4'),
        reto('(3²)³ = 3ⁿ',6,'Hay tres grupos de dos factores.','2 × 3 = 6'),
        reto('2³ × 5³ = n³',10,'Conserva el exponente común.','2 × 5 = 10'),
        reto('12² ÷ 3² = n²',4,'Divide las bases.','12 ÷ 3 = 4'),
        reto('7⁵ ÷ 7⁵ = 7ⁿ',0,'Busca el exponente, no el valor de la potencia.','5 − 5 = 0. La potencia vale 1.')
      ]},
    {id:'cuadrados',nombre:'Constructor de cuadrados',
      teoria:'Un cuadrado de lado n contiene n filas de n baldosas. Su área es n² unidades cuadradas.',
      retos:[3,5,8,10,12,7].map(b=>reto('Lado '+b+' · ¿Cuántas baldosas?',b*b,'Multiplica filas por columnas.',b+' × '+b+' = '+b*b,{b}))},
    {id:'raices',nombre:'Máquina inversa',
      teoria:'La raíz cuadrada principal es el lado no negativo del cuadrado. Busca el número que multiplicado por sí mismo da el área.',
      retos:[49,16,81,1,144,0].map(b=>reto('√'+b,Math.sqrt(b),'Prueba lados hasta que coincida el área.',Math.sqrt(b)+'² = '+b,{b}))},
    {id:'reparacion',nombre:'Reparación del reactor',
      teoria:'Corrige la lectura averiada. Respeta los paréntesis y calcula potencias y raíces antes de productos, divisiones, sumas y restas.',
      retos:[
        reto('2³ + 3² = 25',17,'Eleva cada base por separado.','8 + 9 = 17'),
        reto('−3² + 10 = 19',1,'El signo está fuera de la potencia.','−9 + 10 = 1'),
        reto('2 × 3² = 36',18,'Solo el 3 está elevado al cuadrado.','2 × 9 = 18'),
        reto('√64 + 2⁰ = 8',9,'Una base no nula elevada a cero vale 1.','8 + 1 = 9'),
        reto('(2 + 3)² = 13',25,'Resuelve primero el paréntesis.','5² = 25'),
        reto('10² ÷ (√25 + 5) = 20',10,'Resuelve la raíz dentro del paréntesis.','100 ÷ (5 + 5) = 10')
      ]}
  ]
  function leer(s){
    const t=s.trim().replace('−','-')
    return /^[+-]?\d{1,6}$/.test(t)?Number(t):null
  }
  const api={estaciones,leer,elevado}
  if(typeof module!=='undefined')module.exports=api
  else window.CdcEnergia=api
})()
