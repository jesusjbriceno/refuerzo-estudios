;(() => {
  const {montar}=window.CdcTalleres
  function factores(x) {
    const lista=[]
    for(let d=2;d<=x;d++) while(x%d===0){lista.push(d);x/=d}
    return lista
  }
  function arbol(raiz){
    const {get,evaluar,reiniciar,decir}=montar(raiz,'arbol','Árbol de factores',
      'Abre cada rama compuesta en dos factores mayores que 1. Los primos son las hojas finales.',
      '<div class="ramas"></div><div class="opciones"></div><button class="nuevo">Otro árbol</button>')
    const numeros=[36,60,48,90,84]
    let i=0, hojas
    function mostrar(){
      const ramas=get('.ramas'), opciones=get('.opciones')
      ramas.replaceChildren()
      opciones.replaceChildren()
      const j=hojas.findIndex(x=>factores(x).length>1)
      for(const x of hojas){
        const hoja=document.createElement('span')
        hoja.textContent=x
        hoja.className=factores(x).length===1?'primo':''
        ramas.append(hoja)
      }
      if(j<0){
        evaluar(i,hojas.slice(),true,'¡Todo primo! '+numeros[i]+' = '+hojas.join(' × '))
        return
      }
      const x=hojas[j]
      decir('Descompón el '+x+'. Elige un producto que conserve su valor.')
      for(let d=2;d<=Math.ceil(Math.sqrt(x));d++){
        const b=document.createElement('button')
        const otro=Math.max(2,Math.floor(x/d))
        b.textContent=d+' × '+otro
        b.onclick=()=>{
          if(d*otro!==x) return evaluar(i,[d,otro],false,'Ese producto da '+d*otro+'. Necesitas '+x+'.')
          hojas.splice(j,1,d,otro)
          mostrar()
        }
        opciones.append(b)
        if(d===otro && d*d===x) break
      }
    }
    function iniciar(){reiniciar();hojas=[numeros[i]];mostrar()}
    get('.nuevo').onclick=()=>{i=(i+1)%numeros.length;iniciar()}
    iniciar()
  }
  function ciclos(raiz,paquetes){
    const {get,evaluar,reiniciar,decir}=montar(raiz,paquetes?'paquetes':'ciclos',
      paquetes?'Fábrica de paquetes':'Engranajes sincronizados',
      paquetes?'Busca el mayor número de lotes idénticos sin sobrantes. El MCD usa los factores comunes con la menor repetición.':
      'Busca el primer instante positivo en que todos completan vueltas enteras. El mcm usa todos los factores con su mayor repetición.',
      `<h3></h3><div class="datos"></div>
      <label></label> <button class="ver">Comprobar</button>
      <button class="pista">Ver factores</button> <button class="nuevo">Otro reto</button><div class="detalle"></div>`)
    const casos=paquetes?[[18,24],[12,18],[15,25,35],[14,15]]:[[6,8],[4,12],[12,18],[3,4,5]]
    let i=0, ayuda, meta
    const control=document.createElement('input')
    control.type='range'
    control.min=1
    function pintar(){
      const valor=Number(control.value)
      get('output').textContent=valor+(paquetes?' lotes':' s')
      get('.datos').innerHTML=casos[i].map((x,j)=>{
        const total=paquetes?x:valor, divisor=paquetes?valor:x
        const resto=total%divisor
        return '<p>'+(paquetes?x+' piezas '+('ABC'[j]):'Ciclo de '+x+' s')+' · '+Math.floor(total/divisor)+
          (paquetes?' por lote · sobran ':' vueltas · resto ')+resto+
          '</p><progress max="'+divisor+'" value="'+(resto||divisor)+'" aria-label="'+(paquetes?'Reparto de '+x+' piezas en '+valor+' lotes':'Ciclo de '+x+' segundos con '+valor+' de paso')+'"></progress>'
      }).join('')
    }
    control.oninput=pintar
    function iniciar(){
      ayuda=false;reiniciar()
      const lista=casos[i]
      const max=paquetes?Math.min(...lista):120
      const validos=Array.from({length:max},(_,j)=>j+1).filter(k=>lista.every(x=>paquetes?x%k===0:k%x===0))
      meta=paquetes?validos.at(-1):validos[0]
      get('h3').textContent=paquetes?'¿Cuántos lotes puedes preparar como máximo?':'¿Cuándo vuelven a coincidir?'
      get('label').textContent=paquetes?'Lotes ':'Segundos '
      get('label').append(control,document.createElement('output'))
      control.max=max;control.value=1;control.disabled=false
      get('.ver').disabled=false
      get('.detalle').textContent=''
      pintar()
    }
    get('.pista').onclick=()=>{
      ayuda=true
      get('.detalle').textContent=casos[i].map(x=>x+' = '+factores(x).join(' × ')).join('  ·  ')
    }
    get('.ver').onclick=()=>{
      const k=Number(control.value)
      const valido=casos[i].every(x=>paquetes?x%k===0:k%x===0)
      const ok=k===meta
      evaluar(i,k,ok,ok?'¡Exacto! '+(paquetes?'MCD':'mcm')+' = '+meta+'.':
        !valido?'Aún hay restos. Busca barras completas en todas las filas.':
        paquetes?'Sin sobrantes, pero puedes formar más lotes.':'Coinciden, pero ya habían coincidido antes.',ayuda)
      control.disabled=get('.ver').disabled=ok
    }
    get('.nuevo').onclick=()=>{i=(i+1)%casos.length;iniciar()}
    iniciar()
  }
  Object.assign(window.CdcTalleres,{arbol,ciclos,factores})
})()
