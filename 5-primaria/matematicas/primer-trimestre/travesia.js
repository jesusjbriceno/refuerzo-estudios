(() => {
 const islas=['Numeración','Operaciones','Potencias','Divisibilidad','Geometría','Decimales']
 const int=(a,b,r)=>a+Math.floor(r()*(b-a+1))
 const decimal=c=>Math.floor(c/100)+','+String(c%100).padStart(2,'0')
 function normalizar(s){
  const v=String(s).trim().replace(',','.')
  if(!/^\d{1,10}(\.\d{1,3})?$/.test(v))return null
  const [u,d='']=v.split('.')
  return Number(u+d.padEnd(3,'0'))
 }
 function acierto(s,valor){return normalizar(s)!==null&&normalizar(s)===normalizar(valor)}
 function mental(nivel,i,r=Math.random){
  const a=int(2,9,r),b=int(2,9,r),x=int(11,49,r),y=int(101,399,r)
  const lista=[
   [['Doble de '+x,2*x,x+' + '+x],['Mitad de '+2*x,x,'Divide '+2*x+' en dos partes iguales.'],['Completa '+x+' + ? = 100',100-x,'Resta '+x+' a 100.'],[a+' × '+b,a*b,'Recuerda la tabla del '+a+'.'],[a*b+' ÷ '+a,b,'¿Qué número multiplicado por '+a+' da '+a*b+'?']],
   [[x+' × 10',x*10,'Cada cifra pasa una posición a la izquierda.'],[x*100+' ÷ 100',x,'Desplaza las cifras dos posiciones a la derecha.'],[y+' + 99',y+99,'Suma 100 y resta 1.'],[y+' − 99',y-99,'Resta 100 y suma 1.'],['Completa '+y+' + ? = 1 000',1000-y,'Calcula 1 000 − '+y+'.']],
   [[a+' × 102',a*102,a+' × 100 + '+a+' × 2'],[x+' × 5',x*5,'Multiplica por 10 y divide entre 2.'],[a*4+' × 25',a*100,'Agrupa de cuatro en cuatro. 4 × 25 = 100.'],['Estima '+y+' + '+x+' redondeando primero ambos a decenas.',(Math.round(y/10)+Math.round(x/10))*10,'Suma '+Math.round(y/10)*10+' y '+Math.round(x/10)*10+'.'],[x+' × 1 000',x*1000,'Desplaza las cifras tres posiciones a la izquierda.']]
  ][nivel]
  return lista[i%lista.length]
 }
 // Fragmentos, índices necesarios, pregunta, pasos en orden, resultado, unidad, comprobación.
 const mapas=[
  [['Viajan 127 personas.','El muelle mide 80 m.','Caben 12 personas por barca.'],[0,2],'¿Cuántas barcas hacen falta para que viajen todos a la vez?',['Dividir viajeros entre plazas','Reservar otra barca si sobra alguien'],11,'barcas','10 × 12 = 120. Quedan 7 personas. Con 11 barcas hay 132 plazas.'],
  [['Cargamos 8 cajas.','Cada caja trae 24 naranjas.','Se estropean 17 naranjas.','Hay 6 marineros.'],[0,1,2],'¿Cuántas naranjas sanas quedan?',['Multiplicar cajas por naranjas de cada caja','Restar las naranjas estropeadas'],175,'naranjas','8 × 24 = 192. Al quitar 17 quedan 175. Comprueba que 175 + 17 = 192.'],
  [['El barco tiene 3 velas.','El jardín mide 8 m de largo.','Mide 5 m de ancho.','La puerta ocupa 2 m.'],[1,2,3],'¿Cuántos metros de valla necesita el jardín rectangular sin contar la puerta?',['Sumar largo y ancho','Duplicar esa suma','Restar el ancho de la puerta, que no lleva valla'],24,'m','2 × (8 + 5) = 26. Con 24 m de valla y 2 m de puerta se cierra el jardín.'],
  [['Una brújula cuesta 3,75 €.','Un mapa cuesta 2,40 €.','El mapa muestra 6 islas.','Pagas con 10 €.'],[0,1,3],'¿Cuánto dinero te devuelven?',['Sumar los dos precios','Restar el coste al dinero entregado'],'3,85','€','3,75 + 2,40 = 6,15. El cambio es 3,85 porque 6,15 + 3,85 = 10.'],
  [['El cofre mide 40 cm.','Hay 4 cristales en cada arista de un cubo macizo.','Se retiran 6 cristales.'],[1,2],'¿Cuántos cristales quedan?',['Elevar al cubo la cantidad por arista','Restar los cristales retirados'],58,'cristales','4 × 4 × 4 = 64. Al retirar 6 quedan 58.'],
  [['Disponemos de 96 botellas.','Cada tripulante recibe 3 botellas.','Hay 5 mesas.','Viajan 28 tripulantes.'],[0,1,3],'¿Cuántas botellas quedan sin repartir?',['Multiplicar las botellas por persona por los tripulantes','Restar las repartidas a las disponibles'],12,'botellas','28 × 3 = 84. Quedan 12, pues 84 + 12 = 96.']
 ]
 // Cada caso incluye un único paso incorrecto. La justificación correcta se mezcla en la interfaz.
 const casos=[
  ['En 43 705 012, ¿cuánto vale el 7?',['Separo 43 | 705 | 012.','El 7 vale 70 000.'],1,700000,['Está en las centenas de millar.','Está en las unidades de millar.','Toda cifra vale lo mismo en cualquier posición.'],'7 × 100 000 = 700 000.'],
  ['Calcula 8 + 3 × 4.',['Empiezo sumando 8 + 3.','La expresión tiene dos operaciones.'],0,20,['Primero multiplico 3 por 4.','Siempre empiezo por la izquierda.','Hay que sumar los tres números.'],'8 + 12 = 20.'],
  ['Calcula 3 elevado a 4.',['La base es 3 y el exponente es 4.','Multiplico por el exponente y obtengo 12.'],1,81,['El exponente indica cuántas veces uso la base como factor.','El exponente se suma a la base.','Hay que intercambiar base y exponente.'],'3 × 3 × 3 × 3 = 81.'],
  ['¿Cuántos divisores positivos tiene 1?',['El 1 es primo porque se divide entre sí mismo.','Todo primo tiene dos divisores positivos distintos.'],0,1,['Solo se divide exactamente entre 1.','También se puede dividir entre 0.','El 1 y él mismo cuentan por separado.'],'El único divisor positivo es 1. No es primo ni compuesto.'],
  ['¿Cuántos metros de valla rodean un jardín rectangular de 6 m por 4 m?',['El área es 24 m².','Necesito 24 m de valla.'],1,20,['La valla mide el contorno, no la superficie.','Basta con sumar dos lados.','El área y el perímetro siempre coinciden.'],'6 + 4 + 6 + 4 = 20 m.'],
  ['¿Qué masa es mayor, 0,7 o 0,65 kg? Escribe solo el número.',['Elijo 0,65 porque 65 es mayor que 7.','Puedo escribir 0,7 como 0,70.'],0,'0,7',['70 centésimas superan a 65 centésimas.','Más cifras siempre implican mayor cantidad.','Añadir un cero final multiplica por diez.'],'0,70 kg > 0,65 kg.']
 ]
 function examen(r=Math.random){
  const a=int(2,9,r),b=int(2,8,r),x=int(12,39,r),y=int(3,9,r),c=int(110,399,r),d=int(11,95,r)
  const n=int(11,98,r),m=int(1,8,r),u=int(1,9,r)
  const preguntas=[
   ['¿Cuánto vale la cifra de las centenas de millar en '+n+' '+a+'05 012?',a*100000,a+' × 100 000'],
   ['Escribe en cifras el número romano '+('X'.repeat(m%3+1))+['IV','VI','IX'][u%3]+'.',10*(m%3+1)+[4,6,9][u%3],(m%3+1)+' decenas y '+[4,6,9][u%3]+' unidades'],
   ['Calcula '+x+' + '+a+' × '+b+'.',x+a*b,'Multiplica primero. '+x+' + '+a*b],
   ['Calcula '+x*(100+a)+' ÷ '+(100+a)+'.',x,'Prueba inversa: '+x+' × '+(100+a)+' = '+x*(100+a)],
   ['¿Cuánto vale '+a+'³?',a**3,a+' × '+a+' × '+a],
   ['Escribe 10 elevado a '+b+'.',10**b,'Un 1 seguido de '+b+' ceros'],
   ['¿Cuál es el primer múltiplo de '+a+' mayor que '+a*y+'?',a*(y+1),a*y+' + '+a],
   ['¿Cuántos divisores positivos tiene '+[13,17,19,23,29][a%5]+'?',2,'Es primo. Sus divisores son 1 y él mismo'],
   ['Perímetro en metros de un rectángulo de '+x+' m por '+y+' m.',2*(x+y),'2 × ('+x+' + '+y+')'],
   ['Área en m² de un triángulo de base '+2*a+' m y altura '+b+' m.',a*b,2*a+' × '+b+' ÷ 2'],
   ['Suma '+decimal(c)+' y '+decimal(d)+'.',decimal(c+d),'Suma '+c+' y '+d+' céntimos'],
   ['Cambio en euros al pagar '+decimal(c)+' € con 5 €.',decimal(500-c),'Resta '+c+' céntimos a 500']
  ]
  return preguntas.map(([q,v,h],i)=>({q,v,h,isla:islas[Math.floor(i/2)]}))
 }
 globalThis.Mat5Travesia={mental,acierto,mapas,casos,examen,islas}
})()
