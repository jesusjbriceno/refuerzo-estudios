(() => {
 function natural(x,max=9999999){
  if(!Number.isInteger(x)||x<0||x>max)throw RangeError('Cantidad no válida')
 }
 function leer(texto,cifras=3){
  natural(cifras,3)
  const s=String(texto).trim().replace('.',',')
  if(!/^\d{1,4}(,\d{1,3})?$/.test(s))return null
  const [u,d='']=s.split(',')
  return d.length>cifras?null:Number(u+d.padEnd(cifras,'0'))
 }
 function numero(n,cifras=3){
  natural(n);natural(cifras,3)
  const s=String(n).padStart(cifras+1,'0')
  return cifras?s.slice(0,-cifras)+','+s.slice(-cifras):s
 }
 const euro=c=>numero(c,2)+' €'
 function redondear(n,pos){
  natural(n,99999);natural(pos,2)
  const paso=10**(3-pos)
  return Math.floor((n+paso/2)/paso)*paso
 }
 function marcas(camino){
  if(!/^\d{0,2}$/.test(camino)||typeof camino!=='string')throw RangeError('Intervalo no válido')
  const paso=10**(2-camino.length)
  return Array.from({length:11},(_,i)=>(Number(camino)*10+i)*paso)
 }
 const simples='cero una dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuna veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' ')
 function palabras(n){
  if(n<30)return simples[n]
  if(n<100)return 'x x x treinta cuarenta cincuenta sesenta setenta ochenta noventa'.split(' ')[Math.floor(n/10)]+(n%10?' y '+simples[n%10]:'')
  if(n===100)return 'cien'
  return 'x ciento doscientas trescientas cuatrocientas quinientas seiscientas setecientas ochocientas novecientas'.split(' ')[Math.floor(n/100)]+(n%100?' '+palabras(n%100):'')
 }
 function letras(n,cifras){
  natural(n,9999);natural(cifras,3)
  if(!cifras||n%10**(3-cifras))throw RangeError('Precisión incompatible')
  const u=Math.floor(n/1000),d=n%1000/10**(3-cifras)
  return palabras(u)+(u===1?' unidad':' unidades')+' y '+palabras(d)+' '+['','décima','centésima','milésima'][cifras]+(d===1?'':'s')
 }
 const productos=[['🍎','Manzana',85],['🍞','Pan',125],['🍇','Uvas',235],['🧀','Queso',360],['🍐','Pera',65],['🍯','Miel',475]]
 const monedas=[1000,500,200,100,50,20,10,5,2,1]
 function caja(cesta,pagado,presupuesto=1000){
  natural(pagado);natural(presupuesto)
  if(cesta.length!==productos.length)throw RangeError('Cesta no válida')
  const total=cesta.reduce((a,x,i)=>{natural(x,99);return a+x*productos[i][2]},0)
  const estado=total===0?'vacía':total>presupuesto?'exceso':pagado>presupuesto?'límite':pagado<total?'falta':'lista'
  return {total,estado,cambio:estado==='lista'?pagado-total:null}
 }
 function desglosar(c){
  natural(c)
  return monedas.map(m=>{const k=Math.floor(c/m);c%=m;return k})
 }
 function reto(t,azar=Math.random){
  const int=(a,b)=>a+Math.floor(azar()*(b-a+1))
  const n=int(1,999),d=int(1,3),v=int(1,10**d-1),x=int(0,9)*1000+v*10**(3-d)
  const a=int(100,999),b=int(100,999),p=int(0,2),z=redondear(x,p)
  const suma=int(0,1),c=int(100,499),e=int(1,99)
  return [
   ['Escribe como decimal '+n+(n===1?' milésima.':' milésimas.'),n,'Una unidad contiene 1 000 milésimas.',n+' ÷ 1 000 = '+numero(n)],
   ['¿Qué número está una milésima después de '+numero(n)+'?',n+1,'Avanza una marca en la última ampliación.',numero(n)+' + 0,001 = '+numero(n+1)],
   ['Escribe en cifras '+letras(x,d)+'.',x,'Reserva '+d+' posiciones después de la coma.',numero(x/10**(3-d),d)+' = '+numero(x)],
   ['¿Cuánto pesa el paquete más pesado entre '+numero(a)+' kg y '+numero(b)+' kg? Escribe su masa en kg.',Math.max(a,b),'Compara las cifras desde la izquierda.',numero(a)+(a===b?' = ':a>b?' > ':' < ')+numero(b)],
   ['Redondea '+numero(x)+' a '+['unidades','décimas','centésimas'][p]+'.',z,'Observa la primera cifra que vas a quitar.',numero(x)+' ≈ '+numero(z/10**(3-p),p)],
   [suma?'Suma '+euro(c)+' y '+euro(e)+'.':'Pagas con 5 € una compra de '+euro(c)+'. ¿Cuánto te devuelven?',10*(suma?c+e:500-c),'Alinea las comas y calcula en céntimos.',(suma?euro(c)+' + '+euro(e):'5,00 € − '+euro(c))+' = '+euro(suma?c+e:500-c)]
  ][t]
 }
 globalThis.Mat5Decimales={leer,numero,euro,letras,redondear,marcas,caja,desglosar,productos,monedas,reto}
})()
