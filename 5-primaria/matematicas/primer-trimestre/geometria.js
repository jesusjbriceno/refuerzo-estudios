(() => {
 const eq=(x,y)=>Math.abs(x-y)<1e-7
 const resta=([x,y],[a,b])=>[x-a,y-b]
 const cruz=([x,y],[a,b])=>x*b-y*a
 const nombres=['','','','Triángulo','Cuadrilátero','Pentágono','Hexágono','Heptágono','Octógono','Eneágono','Decágono']
 function regular(n){
  if(!Number.isInteger(n)||n<3||n>10)throw RangeError('Se admiten de 3 a 10 lados')
  return Array.from({length:n},(_,i)=>{
   const a=2*Math.PI*i/n-Math.PI/2+(n===4?Math.PI/4:0)
   return [6+3.5*Math.cos(a),4.5+3.5*Math.sin(a)]
  })
 }
 function medir(p){
  const n=p.length
  if(n<3||n>10||!p.every(v=>v.length===2&&v.every(Number.isFinite)))return null
  const ar=p.map((v,i)=>resta(p[(i+1)%n],v))
  const doble=p.reduce((s,v,i)=>s+cruz(v,p[(i+1)%n]),0)
  const signo=Math.sign(doble)
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)
   if(j!==i&&j!==(i+1)%n&&signo*cruz(ar[i],resta(p[j],p[i]))<1e-6)return null
  const lados=ar.map(v=>Math.hypot(...v))
  const angulos=ar.map(([x,y],i)=>{
   const [u,v]=ar[(i+n-1)%n]
   return Math.atan2(Math.abs(x*v-y*u),-x*u-y*v)*180/Math.PI
  })
  const iguales=lados.every(l=>eq(l,lados[0])),rectos=angulos.every(a=>eq(a,90))
  const esRegular=iguales&&angulos.every(a=>eq(a,angulos[0]))
  let tipo=nombres[n]
  if(n===3){
   const mayor=Math.max(...angulos)
   tipo=(iguales?'Equilátero':lados.some((l,i)=>eq(l,lados[(i+1)%3]))?'Isósceles':'Escaleno')+' · '+(eq(mayor,90)?'rectángulo':mayor>90?'obtusángulo':'acutángulo')
  }
  if(n===4){
   const pares=[0,1].filter(i=>eq(cruz(ar[i],ar[i+2]),0)).length
   tipo=rectos?(iguales?'Cuadrado':'Rectángulo'):iguales?'Rombo':pares===2?'Romboide':pares?'Trapecio':'Trapezoide'
  }
  return {tipo,nombre:nombres[n],esRegular,lados,angulos,area:Math.abs(doble)/2,perimetro:lados.reduce((a,b)=>a+b),diagonales:n*(n-3)/2}
 }
 function parcela(base,h,forma){
  const s=forma===2?2:0
  return forma===1?[[0,0],[base,0],[base,h]]:[[0,0],[base,0],[base+s,h],[s,h]]
 }
 function reto(t,azar=Math.random){
  const a=3+Math.floor(azar()*8),b=2+Math.floor(azar()*5)
  const datos=[
   ['¿Cuántas diagonales tiene un polígono de '+a+' lados?',a*(a-3)/2,'De cada vértice salen '+(a-3)+' diagonales. Cada una se cuenta dos veces.',a+' × '+(a-3)+' ÷ 2'],
   ['Un polígono regular tiene '+a+' lados de '+b+' m. ¿Cuánto mide su contorno en metros?',a*b,'Todos sus lados miden lo mismo.',a+' × '+b],
   ['Un triángulo tiene ángulos de 90° y '+a*5+'°. ¿Cuántos grados mide el tercero?',90-a*5,'Los tres suman 180°.','180 − 90 − '+a*5],
   ['Un paralelogramo tiene lados consecutivos de '+a+' y '+b+' cm. ¿Cuántos centímetros suman sus cuatro lados?',2*(a+b),'Los lados opuestos miden lo mismo.','2 × ('+a+' + '+b+')'],
   ['Un jardín de '+a+' × '+b+' m tiene una puerta de 1 m. ¿Cuántos metros de valla necesitas?',2*(a+b)-1,'Descuenta la puerta del perímetro.','2 × ('+a+' + '+b+') − 1'],
   ['Un triángulo tiene '+2*a+' m de base y '+b+' m de altura. ¿Cuántos m² ocupa?',a*b,'Ocupa medio rectángulo.',2*a+' × '+b+' ÷ 2'],
   ['¿Cuántas aristas tiene un prisma de base de '+a+' lados?',3*a,'Cuenta las dos bases y las uniones entre ellas.',a+' + '+a+' + '+a],
   ['Una pirámide tiene una base de '+a+' lados. ¿Cuántas caras tiene incluida la base?',a+1,'Cada lado de la base sostiene un triángulo.',a+' + 1']
  ][t]
  datos[3]+=' = '+datos[1]
  return datos
 }
 globalThis.Mat5Geo={medir,regular,parcela,reto}
})()
