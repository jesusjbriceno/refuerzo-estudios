(() => {
 const limites=[[4,4],[12,6],[12,2],[6,3],[10,9]]
 const ordenes=['unidades','decenas','centenas','unidades de millar','decenas de millar','centenas de millar','unidades de millón','decenas de millón','centenas de millón','unidades de millar de millón']
 const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')
 function potencia(b,e){
  if(!Number.isInteger(b)||!Number.isInteger(e)||b<1||b>12||e<1||e>9)throw RangeError('Base o exponente no admitido')
  return {valor:b**e,factores:Array(e).fill(b).join(' × ')}
 }
 function reto(t,azar=Math.random){
  const [maxB,maxE]=limites[t]
  const b=t===4?10:2+Math.floor(azar()*(maxB-1))
  const e=t===2||t===3?maxE:2+Math.floor(azar()*(maxE-1))
  const {valor,factores}=potencia(b,e)
  const pregunta=[
   'Partes de un cristal y cada uno se convierte en '+b+' en cada ronda. ¿Cuántos hay tras '+e+' rondas?',
   '¿Cuánto vale '+b+' elevado a '+e+'?',
   'Un suelo cuadrado tiene '+b+' baldosas por lado. ¿Cuántas baldosas lo cubren?',
   'Una roca cúbica tiene '+b+' cubitos por arista. ¿Cuántos hay en total, incluidos los interiores?',
   'Escribe en cifras la potencia de diez con exponente '+e+'.'
  ][t]
  return {b,e,valor,pregunta,pista:['Multiplica por '+b+' una vez por ronda.','La base se repite '+e+' veces como factor.','Hay '+b+' filas de '+b+' baldosas.','Cada capa contiene '+b*b+' cubitos. Hay '+b+' capas.','Escribe un 1 y después '+e+' ceros.'][t],solucion:factores+' = '+fmt(valor)}
 }
 globalThis.Mat5Potencias={potencia,reto,fmt,limites,ordenes}
})()
