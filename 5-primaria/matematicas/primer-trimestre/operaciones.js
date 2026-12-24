(() => {
 const azar=(min,max)=>min+Math.floor(Math.random()*(max-min+1))
 function limites(a,b){
  if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<1||a>999999||b>999)throw RangeError('Operandos fuera de rango')
 }
 function ficha(titulo,regla){
  const pasos=[]
  function paso(pregunta,valor,pista,razon,tabla){
   pasos.push({pregunta,valor,pista,razon,tabla})
  }
  return {titulo,regla,pasos,paso,fin:''}
 }
 function multiplicar(a,b){
  limites(a,b)
  const f=ficha('La excavadora','Multiplica de derecha a izquierda. Escribe las unidades y lleva las decenas. Cada fila nueva empieza una posición más a la izquierda.')
  const filas=[],ancho=String(a*b).length+2
  const linea=x=>String(x).padStart(ancho)
  const base=[linea(a),linea('× '+b),'─'.repeat(ancho)]
  const ver=()=>[...base,...filas].join('\n')
  for(const [j,y] of [...String(b)].reverse().entries()){
   let lleva=0,parcial=''
   const ceros='0'.repeat(j)
   for(const [k,x] of [...String(a)].reverse().entries()){
    const total=x*y+lleva,cuenta=x+' × '+y+' + '+lleva
    const tablero=ver()+'\n'+linea('?'+parcial+ceros)
    f.paso('Fila '+(j+1)+' · '+cuenta+'. ¿Qué cifra escribes?',total%10,'Suma la llevada y mira las unidades.',cuenta+' = '+total+'. Escribe '+total%10+'.',tablero)
    parcial=total%10+parcial
    lleva=Math.floor(total/10)
    if(total>=10)f.paso('¿Cuánto te llevas?',lleva,'Cuenta los grupos completos de diez.',total+' tiene '+lleva+' decenas completas.',ver()+'\n'+linea(parcial+ceros))
   }
   const fila=Number(String(lleva)+parcial+ceros)
   f.paso('¿Cuánto aporta la cifra '+y+' en la posición de '+10**j+'?',fila,'Añade la última llevada a la izquierda y conserva los '+j+' ceros de posición.',a+' × '+(y*10**j)+' = '+fila+'.',ver()+'\n'+linea((lleva||'')+parcial+ceros))
   filas.push(linea(fila))
  }
  const suma=ver()+'\n'+'─'.repeat(ancho)
  f.paso('Suma los productos parciales.',a*b,'Alinea las unidades y suma por columnas.',filas.map(x=>x.trim()).join(' + ')+' = '+a*b,suma)
  f.fin=suma+'\n'+linea(a*b)
  return f
 }
 function dividir(a,b){
  limites(a,b)
  const f=ficha('El repartidor','Toma el primer grupo que alcance al divisor. Divide, multiplica, resta y baja una cifra. Si ya empezaste y el divisor no cabe, escribe 0 en el cociente.')
  const s=String(a),filas=[]
  let k=Math.min(String(b).length,s.length),q='',r=0
  if(+s.slice(0,k)<b&&k<s.length)k++
  const ver=()=>[s+' │ '+b,' '.repeat(s.length)+' ├───────',...filas.map((x,j)=>x.padEnd(s.length)+(j===0?' │ '+q:''))].join('\n')
  let p=+s.slice(0,k)
  f.paso('¿Con qué dividendo parcial empiezas?',p,'Empieza por la izquierda. Si todo el dividendo es menor, usa el número entero.',p+' es el primer grupo que puedes usar.',ver())
  while(true){
   filas.push(String(p).padStart(k))
   const c=Math.floor(p/b),m=c*b
   f.paso('¿Cuántas veces cabe '+b+' en '+p+'?',c,'Prueba una cifra del 0 al 9 sin pasarte.',m+' ≤ '+p+' < '+(m+b)+'. La cifra es '+c+'.',ver())
   q+=c
   f.paso('Multiplica '+b+' × '+c+'.',m,'Usa la última cifra del cociente.',b+' × '+c+' = '+m,ver())
   filas.push(('−'+m).padStart(k))
   r=p-m
   f.paso('Resta '+p+' − '+m+'.',r,'El resto debe ser menor que '+b+'.',p+' − '+m+' = '+r,ver())
   filas.push(String(r).padStart(k))
   if(k===s.length)break
   p=r*10+Number(s[k])
   f.paso('Baja el '+s[k]+'. ¿Qué número formas?',p,'Multiplica el resto por 10 y añade la cifra.',r+' × 10 + '+s[k]+' = '+p,ver())
   k++
  }
  f.paso('¿Cuál es el cociente completo?',Number(q),'Lee todas las cifras, incluidos los ceros.',q+' grupos completos.',ver())
  f.paso('Comprueba la división. ¿Cuánto da '+b+' × '+q+' + '+r+'?',a,'Debes recuperar el dividendo.',a+' = '+b+' × '+q+' + '+r+' y '+r+' < '+b,ver())
  f.fin=ver()+'\nCociente '+q+' · Resto '+r
  return f
 }
 function taller(t,modo=0){
  const a=azar(12,89),b=azar(11,49),c=azar(2,8),r=azar(1,b-1),n=a*b+r
  if(t===0)return multiplicar(azar(123,9876),azar(12,999))
  if(t===1)return dividir(azar(1200,99999),modo?azar(100,999):azar(12,99))
  if(t===2){
   const f=ficha('La báscula','Para comprobar un producto, divide entre un factor. En una división comprueba la igualdad y que el resto sea menor que el divisor.')
   const mal=azar(0,1),p=a*b+mal
   f.paso('¿Qué producto debería marcar la báscula?',a*b,'Multiplica los factores sin copiar la etiqueta.',a+' × '+b+' = '+a*b,a+' × '+b+'\nEtiqueta: '+p)
   f.paso('¿Cuántas unidades de más marca la etiqueta?',mal,'Si coincide, escribe 0.',p+' − '+a*b+' = '+mal,'Etiqueta: '+p+'\nProducto: '+a*b)
   f.paso('Comprueba el producto correcto. ¿Qué factor recuperas?',a,'Deshaz la multiplicación.',a*b+' ÷ '+b+' = '+a,a*b+' ÷ '+b)
   f.paso('Un minero propone este reparto. ¿Qué resto ha anotado?',b+r,'Resta los grupos completos del total.',n+' − '+b+' × '+(a-1)+' = '+(b+r),n+' = '+b+' × '+(a-1)+' + ?')
   f.paso('Ese resto aún permite otro grupo. ¿Qué resto es válido?',r,'Quita un grupo de '+b+'.',b+r+' − '+b+' = '+r,'Resto anotado: '+(b+r))
   f.fin=n+' = '+b+' × '+a+' + '+r
   return f
  }
  if(t===3){
   const f=ficha('El almacén','Un resto puede quedar suelto o requerir otro viaje. Decide según lo que pide el problema.')
   const tabla=n+' cristales\n'+b+' por caja'
   f.paso('¿Cuántas cajas completas se llenan?',a,'Divide sin redondear.',a+' × '+b+' = '+a*b,tabla)
   f.paso('¿Cuántos cristales quedan sueltos?',r,'Resta los que ya has guardado.',n+' − '+a*b+' = '+r,tabla)
   f.paso('Para enviar TODOS los cristales, ¿cuántas cajas necesitas?',a+1,'También hay que guardar los sueltos.',a+' completas y otra con '+r+' cristales.',tabla)
   f.fin=(a+1)+' cajas · '+(b-r)+' huecos libres'
   return f
  }
  if(t===4){
   const f=ficha('La grúa distributiva','Multiplica cada parte por el mismo factor. Si separas una suma, suma los productos. Si separas una resta, réstalos.')
   const signo=modo?' − ':' + ',x=modo?100:10*Math.floor(a/10),y=modo?-c:c
   const tabla=b+' × '+(x+y)+'\n= '+b+' × ('+x+signo+c+')'
   for(const z of [x,c])f.paso('Calcula '+b+' × '+z+'.',b*z,'Aplica el factor exterior a esta parte.',b+' × '+z+' = '+b*z,tabla)
   f.paso('Combina las dos cargas.',b*(x+y),'Mantén el signo del paréntesis.',b*x+signo+b*c+' = '+b*(x+y),b*x+signo+b*c)
   f.fin=tabla+'\n= '+b*(x+y)
   return f
  }
  const f=ficha('La central','Primero los paréntesis. Después multiplicaciones y divisiones de izquierda a derecha. Por último sumas y restas de izquierda a derecha.')
  const cola=' ÷ '+c+' × 2 − '+b, inicio=a+' + '
  f.paso('Resuelve el paréntesis.',b*c,'Empieza por lo que está entre paréntesis.',b*c-c+' + '+c+' = '+b*c,inicio+'('+(b*c-c)+' + '+c+')'+cola)
  f.paso('Calcula la división.',b,'División y multiplicación tienen la misma prioridad.',b*c+' ÷ '+c+' = '+b,inicio+b*c+cola)
  f.paso('Ahora multiplica.',2*b,'Todavía no sumes.',b+' × 2 = '+2*b,inicio+b+' × 2 − '+b)
  f.paso('Suma de izquierda a derecha.',a+2*b,'Conserva la resta para el final.',a+' + '+2*b+' = '+(a+2*b),inicio+2*b+' − '+b)
  f.paso('Termina la operación.',a+b,'Solo queda restar.',a+2*b+' − '+b+' = '+(a+b),a+2*b+' − '+b)
  f.fin='Energía total: '+(a+b)
  return f
 }
 globalThis.Mat5Operaciones={multiplicar,dividir,taller}
})()
