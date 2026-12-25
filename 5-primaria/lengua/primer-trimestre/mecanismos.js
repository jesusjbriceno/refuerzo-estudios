function Len5Forma(verbo,tiempo,persona,numero){
 const fin=verbo.slice(-2),raiz=verbo.slice(0,-2),i=persona+3*numero
 const des=tiempo===3?fin+['é','ás','á','emos','éis','án'][i]:Len5Modelos[fin][tiempo].split(' ')[i]
 return {raiz,des,forma:raiz+des,sujeto:['yo','tú','él / ella','nosotros / nosotras','vosotros / vosotras','ellos / ellas'][i],grupo:['ar','er','ir'].indexOf(fin)+1}
}
function Len5Reloj(c){
 const items=[['Infinitivo',Len5Verbos],['Persona',['Primera','Segunda','Tercera']],['Número',['Singular','Plural']],['Tiempo',Len5Tiempos]]
 c.innerHTML='<div class="lesfera" role="status"></div><div class="lruedas">'+items.map(([titulo,ops])=>'<label>'+titulo+'<select>'+ops.map(x=>'<option>'+x+'</option>').join('')+'</select></label>').join('')+'</div><p>Prueba a cambiar solo el tiempo. ¿Qué ocurre con la raíz? Para el pasado, compara una costumbre con una acción terminada.</p><button class="lsig">Probar los retos</button>'
 const [v,p,n,t]=c.querySelectorAll('select')
 n.selectedIndex=t.selectedIndex=1
 function pintar(){
   const a=Len5Forma(v.value,t.selectedIndex,p.selectedIndex,n.selectedIndex)
   const nota=n.selectedIndex===1&&p.selectedIndex===0&&!v.value.endsWith('er')&&[0,2].includes(t.selectedIndex)?'Esta forma coincide en presente y perfecto simple. Busca una pista como «hoy» o «ayer».':''
   c.querySelector('.lesfera').innerHTML=`<small>${a.grupo}.ª conjugación · Indicativo</small><p>${a.sujeto}</p><strong><span>${a.raiz}</span>${a.des}</strong><p>Raíz <b>${a.raiz}-</b> · Desinencia <b>-${a.des}</b></p><small>${t.value} · ${p.value} persona del ${n.value.toLowerCase()}</small><div>${nota}</div>`
 }
 c.onchange=pintar;pintar()
}
function Len5Fabrica(c,estado){
 const q=s=>c.querySelector(s)
 const halladas=estado.halladas??=Len5Familias.map(()=>new Set())
 c.innerHTML='<div class="lmodos"><button>Encajar piezas</button><button>Árbol de familias</button></div><div class="lbanco"></div><button class="lsig">Probar los retos</button>'
 const banco=q('.lbanco')
 function piezas(){
   banco.innerHTML='<label>Tipo de pieza<select><option>Prefijo</option><option>Sufijo</option></select></label><div class="lruedas"><label>Base<select></select></label><label>Pieza<select></select></label></div><p class="lpedido"></p><button class="lmontar">Fabricar</button><button class="lotro">Otro pedido</button><div class="lresultado" role="status"></div>'
   const [tipo,base,afijo]=banco.querySelectorAll('select')
   let lista
   function pedido(){
     const [a,b,p,d]=lista[base.selectedIndex]
     q('.lpedido').textContent='Pedido · '+d.split('.')[0]+'.'
     q('.lresultado').textContent=a.startsWith('-')?b+' + '+afijo.value:afijo.value+' + '+b
   }
   function cargar(){
     lista=Len5Afijos.filter(([a])=>a.startsWith('-')===Boolean(tipo.selectedIndex))
     base.replaceChildren();afijo.replaceChildren()
     lista.forEach(x=>base.add(new Option(x[1])))
     Array.from(new Set(lista.map(x=>x[0]))).reverse().forEach(x=>afijo.add(new Option(x)))
     pedido()
   }
   tipo.onchange=cargar;base.onchange=afijo.onchange=pedido
   q('.lotro').onclick=()=>{base.selectedIndex=(base.selectedIndex+1)%lista.length;pedido()}
   q('.lmontar').onclick=()=>{
     const [a,b,p,d]=lista[base.selectedIndex]
     q('.lresultado').textContent=afijo.value===a?'¡Encaja! '+p+' · '+d:'Esa pieza no resuelve este pedido. Busca una que '+(a.startsWith('-')?'termine en '+a.slice(-2):'empiece por '+a[0])+'.'
   }
   cargar()
 }
 function arbol(){
   banco.innerHTML='<label>Palabra de partida<select>'+Len5Familias.map(([base])=>'<option>'+base+'</option>').join('')+'</select></label><p>Haz crecer el árbol. Busca cuatro palabras que compartan la raíz y el significado de la base.</p><div class="larbol"></div><div class="lhojas"></div><p role="status"></p>'
   const sel=q('select')
   sel.onchange=()=>{
     const [base,validas,intrusas,pista]=Len5Familias[sel.selectedIndex],vistas=halladas[sel.selectedIndex]
     function crecer(){
       q('.larbol').innerHTML='<div>'+Array.from(vistas).map(w=>'<span>'+w+'</span>').join('')+'</div><strong>'+base+'</strong>'
     }
     crecer();q('.lhojas').replaceChildren();q('[role=status]').textContent=vistas.size===4?'¡Familia completa!':''
     for(const w of [...validas,...intrusas].sort((a,b)=>a.localeCompare(b,'es'))){
       const btn=document.createElement('button');btn.textContent=w;btn.disabled=vistas.has(w)
       btn.onclick=()=>{
         if(!validas.includes(w)){q('[role=status]').textContent=pista;return}
         vistas.add(w);btn.disabled=true;crecer()
         q('[role=status]').textContent=vistas.size===4?'¡Familia completa! Prueba con otra raíz.':'¡Una rama nueva! Has encontrado '+vistas.size+' de 4.'
         const siguiente=q('.lhojas button:enabled')
         if(siguiente)siguiente.focus()
       }
       q('.lhojas').append(btn)
     }
   };sel.onchange()
 }
 c.querySelectorAll('.lmodos button').forEach((btn,j)=>btn.onclick=()=>{
   c.querySelectorAll('.lmodos button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
   if(j)arbol();else piezas()
 })
 q('.lmodos button').click()
}


