(() => {
  const bajo = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' ')
  const decenas = 'x x x treinta cuarenta cincuenta sesenta setenta ochenta noventa'.split(' ')
  const centenas = 'x ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos'.split(' ')
  function grupo(n) {
    if (n < 30) return bajo[n]
    if (n < 100) return decenas[Math.floor(n/10)] + (n%10 ? ' y '+bajo[n%10] : '')
    if (n === 100) return 'cien'
    return centenas[Math.floor(n/100)] + (n%100 ? ' '+grupo(n%100) : '')
  }
  const corto = n => grupo(n).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un')
  function letras(n) {
    if (!Number.isInteger(n) || n < 0 || n >= 1e9) throw RangeError('Se admiten hasta nueve cifras')
    const m=Math.floor(n/1e6), k=Math.floor(n/1000)%1000
    return [m===1?'un millón':m?corto(m)+' millones':'',k===1?'mil':k?corto(k)+' mil':'',n%1000?grupo(n%1000):''].filter(Boolean).join(' ') || 'cero'
  }
  const tabla = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]
  function bloques(n) {
    if (!Number.isInteger(n) || n<1 || n>3999) throw RangeError('Elige del 1 al 3999')
    const partes=[]
    for(const [v,s] of tabla) while(n>=v){partes.push([v,s]);n-=v}
    return partes
  }
  const romano=n=>bloques(n).map(p=>p[1]).join('')
  const digitos=n=>String(n).padStart(9,'0').split('').map(Number)
  const valores=n=>digitos(n).map((d,i)=>d*10**(8-i))
  const redondear=(n,u)=>Math.floor((n+u/2)/u)*u
  const azar=n=>Math.floor(Math.random()*n)
  const grande=()=>azar(2)?10000000+azar(90000000):100000000+azar(900000000)
  const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')
  globalThis.Mat5Numeros={letras,bloques,romano,digitos,valores,redondear,azar,grande,fmt}
})()
