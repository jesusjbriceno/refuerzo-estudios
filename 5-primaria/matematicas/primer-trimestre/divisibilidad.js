(() => {
 function natural(n,max=999999){
  if(!Number.isInteger(n)||n<0||n>max)throw RangeError('Número fuera del intervalo')
 }
 function reparto(n,d){
  natural(n);natural(d)
  if(!d)throw RangeError('No se puede dividir entre cero')
  return {grupos:Math.floor(n/d),resto:n%d}
 }
 function parejas(n){
  natural(n)
  if(!n)throw RangeError('El cero no tiene una lista finita de divisores positivos')
  const lista=[]
  for(let d=1;d*d<=n;d++)if(n%d===0)lista.push([d,n/d])
  return lista
 }
 function tipo(n){
  natural(n)
  return n<2?'ni primo ni compuesto':parejas(n).length===1?'primo':'compuesto'
 }
 function criba(paso){
  natural(paso,4)
  const primos=[2,3,5,7].slice(0,paso)
  return Array.from({length:100},(_,i)=>{
   const n=i+1
   return {n,tachadoPor:primos.find(p=>n!==p&&n%p===0)||null}
  })
 }
 function reglas(n){
  natural(n)
  const suma=[...String(n)].reduce((a,b)=>a+Number(b),0),u=n%10
  return {suma,u,abre:{2:u%2===0,5:u===0||u===5,10:u===0,3:suma%3===0,9:suma%9===0}}
 }
 function reto(t,azar=Math.random){
  const int=(a,b)=>a+Math.floor(azar()*(b-a+1))
  const d=int(2,10),k=int(2,9),n=d*k+int(0,d-1),r=n%d
  if(t===0)return ['Das '+k+' saltos de '+d+' desde 0. ¿Dónde aterrizas?',d*k,'Suma '+d+' tantas veces como saltos. ',k+' × '+d+' = '+k*d]
  if(t===1)return ['Reparte '+n+' exploradores entre '+d+' tiendas por igual. ¿Cuántos quedan fuera?',r,'Busca el múltiplo de '+d+' más próximo sin pasarte.',n+' = '+d+' × '+k+' + '+r]
  if(t===2){
   const m=int(2,36),p=parejas(m)
   return ['Con '+m+' baldosas, ¿cuántos rectángulos distintos puedes formar sin que sobre ninguna?',p.length,'Cuenta cada pareja una vez, aunque gires la figura.',p.map(a=>a.join(' × ')).join(', ')]
  }
  if(t===3){
   const m=int(1,100),ds=[...new Set(parejas(m).flat())].sort((a,b)=>a-b)
   return ['¿Cuántos divisores positivos tiene el '+m+'?',ds.length,'Busca parejas de factores y no repitas divisores.',ds.join(', ')+'. El '+m+' es '+tipo(m)+'.']
  }
  const m=int(100,99999),op=t===4?[2,5,10]:[3,9],a=reglas(m)
  const ok=op.filter(x=>a.abre[x])
  return ['¿Cuántas puertas de este taller abre el '+m+'?',ok.length,t===4?'Mira la última cifra.':'Suma las cifras y prueba los dos divisores.',(t===4?'Termina en '+a.u:'Las cifras suman '+a.suma)+'. '+(ok.length?'Abre '+ok.join(' y ')+'.':'No abre ninguna puerta.')]
 }
 globalThis.Mat5Divisibilidad={reparto,parejas,tipo,criba,reglas,reto}
})()
