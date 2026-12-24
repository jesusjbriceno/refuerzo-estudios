(() => {
 const G=globalThis.Mat5Geo,C=globalThis.Mat5Cuerpos
 const tabs=['Tablero','Polígonos','Triángulos','Cuadriláteros','Perímetro','Área','Cuerpos 3D','Papiroflexia']
 const titulos=['El tablero del arquitecto','El taller de figuras','El laboratorio de triángulos','La fábrica de cuadriláteros','El jardín del perímetro','El taller de baldosas','El almacén tridimensional','El taller de papiroflexia']
 const textos=[
 'Arrastra los vértices o usa las flechas sobre uno de ellos. Cada cuadrícula mide 1 cm de lado. Una diagonal une vértices no consecutivos. Trabajamos con polígonos convexos.',
 'Un polígono regular tiene todos sus lados iguales y todos sus ángulos iguales. Mueve un vértice y compara. Recupera la forma inicial con Regular.',
 'Clasifica por lados iguales (tres, dos o ninguno) y por el ángulo mayor (menor, igual o mayor que 90°). Los tres ángulos siempre suman 180°.',
 'Observa los lados opuestos. Dos pares paralelos forman un paralelogramo, un par forma un trapecio y ninguno un trapezoide. El cuadrado es a la vez rectángulo y rombo.',
 'El perímetro mide el contorno. Cada tramo de valla mide 1 m. Compara dos jardines con la misma superficie y distinta longitud de valla.',
 'Cada baldosa mide 1 m². Un paralelogramo ocupa lo mismo que el rectángulo de igual base y altura perpendicular. El triángulo ocupa la mitad.',
 'Gira el cuerpo con el dedo, el ratón o las flechas. Una arista une dos caras planas. En un prisma hay dos bases iguales y paralelas. En una pirámide las caras laterales se unen en un vértice.',
 'Un desarrollo plano reúne las caras por sus aristas. Mueve el control poco a poco. ¿Qué cara quedará frente a la base? Usa la vista superior para comprobar el plano.'
 ]
 const notas=[
  'Una diagonal une dos vértices que no son consecutivos.',
  'Regular significa lados iguales y ángulos iguales.',
  'Los tres ángulos de un triángulo suman 180°.',
  'El cuadrado es a la vez rectángulo y rombo.',
  'El perímetro es el contorno: suma todos los lados.',
  'El triángulo ocupa la mitad que el rectángulo de igual base y altura.',
  'Un prisma tiene dos bases iguales y paralelas.',
  'Un desarrollo plano reúne todas las caras por sus aristas.'
 ]
 const ejemplos=[
 [[ [3,7],[9,7],[3,2] ],[[2,7],[10,7],[6,2]],[[2,7],[10,7],[5,6]],G.regular(3)],
 [[[3,2],[8,2],[8,7],[3,7]],[[2,3],[10,3],[10,7],[2,7]],[[2,4],[6,1],[10,4],[6,7]],[[4,2],[10,2],[8,7],[2,7]],[[4,2],[8,2],[10,7],[2,7]],[[3,2],[8,3],[10,7],[2,6]]]
 ]
 const fmt=x=>Number(x.toFixed(2)).toLocaleString('es-ES')
 const btn=(id,s)=>'<button type="button" data-id="'+id+'">'+s+'</button>'
 const rango=(id,s,min,max,v)=>'<label>'+s+' <b data-num="'+id+'">'+v+'</b><input type="range" min="'+min+'" max="'+max+'" value="'+v+'" data-var="'+id+'"></label>'
 const select=(lista)=>'<label>Figura <select>'+lista.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select></label>'
 function montar(host,generar=G.reto){
  const root=document.createElement('section')
  root.className='geo5';host.replaceChildren(root)
  const q=s=>root.querySelector(s)
  let t,n,puntos,base,h,forma,pliegue,vista,drag,diags,actual,pista,guardado
  function iniciar(j){
   vista?.desmontar();vista=null;drag=null;t=j;n=5;base=6;h=4;forma=0;pliegue=0;diags=t===0;guardado=''
   const controles=[
    rango('n','Vértices',3,10,n)+btn('regular','Regular')+btn('diag','Diagonales'),
    rango('n','Lados',3,10,n)+btn('regular','Regular')+btn('deformar','Deformar'),
    select(['Rectángulo','Isósceles','Obtusángulo','Equilátero'])+btn('restaurar','Restaurar'),
    select(['Cuadrado','Rectángulo','Rombo','Romboide','Trapecio','Trapezoide'])+btn('restaurar','Restaurar'),
    rango('base','Largo (m)',1,10,base)+rango('h','Ancho (m)',1,8,h)+btn('guardar','Anotar jardín')+btn('comparar','Comparar 6 × 4 y 8 × 3'),
    select(['Rectángulo','Triángulo','Paralelogramo'])+rango('base','Base (m)',1,9,base)+rango('h','Altura (m)',1,8,h),
    select(C.nombres),select(C.nombres.slice(0,3))+rango('pliegue','Plegado (%)',0,100,0)+btn('plano','Desplegar')+btn('cerrar','Plegar')
   ]
   root.innerHTML='<nav aria-label="Talleres de geometría">'+tabs.map((x,i)=>btn(i,x)).join('')+'</nav><article><div class="intro"><div class="atlas"></div><div><h2>'+titulos[t]+'</h2>'+textos[t]+'</div></div><p class="nota" role="note"><b>Recuerda.</b> '+notas[t]+'</p><div class="mesa"><div class="vista">'+(t<6?'<svg viewBox="0 0 480 360" aria-label="Plano geométrico"></svg>':'<canvas width="840" height="630"></canvas>')+'<div class="dato" aria-live="polite"></div></div><div class="panel"><div class="ajustes">'+controles[t]+(t>=6?btn('izq','Girar ←')+btn('der','Girar →')+btn('planta','Vista superior')+btn('reset','Vista inicial'):'')+'</div><div class="info"></div><form><small>RETO DE ATLAS</small><label><span></span><input inputmode="numeric" maxlength="6" autocomplete="off" placeholder="Tu respuesta"></label><button>Comprobar</button>'+btn('pista','Pista')+btn('nuevo','Otro reto')+'<output aria-live="polite"></output></form></div></div></article>'
   q('nav').children[t].setAttribute('aria-current','page')
   if(t<6){
    const svg=q('svg')
    svg.onpointerdown=e=>{
     if(e.target.dataset.v===undefined)return
     drag={i:+e.target.dataset.v,id:e.pointerId}
     svg.setPointerCapture(e.pointerId)
    }
    svg.onpointermove=e=>{
     if(drag?.id!==e.pointerId)return
     const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
     mover(drag.i,Math.round(x/20)/2,Math.round(y/20)/2)
    }
    svg.onlostpointercapture=()=>drag=null
    svg.onkeydown=e=>{
     const i=+e.target.dataset.v,delta={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]}[e.key]
     if(!delta||!Number.isInteger(i))return
     e.preventDefault();mover(i,puntos[i][0]+delta[0],puntos[i][1]+delta[1]);q('[data-v="'+i+'"]').focus()
    }
   }else{vista=C.montar(q('canvas'));if(t===7)vista.planta()}
   restaurar();nuevo()
  }
  function restaurar(){
   if(t<4)puntos=t<2?G.regular(n):ejemplos[t-2][forma].map(v=>v.slice())
   dibujar()
  }
  function mover(i,x,y){
   const copia=puntos.slice();copia[i]=[x,y]
   if(x<.5||x>11.5||y<.5||y>8.5||!G.medir(copia)){
    q('.info').textContent='Mantén la figura dentro del tablero, sin cruces, entrantes ni lados alineados.';return
   }
   puntos=copia;dibujar()
  }
  function dibujar(){
   const dato=q('.dato'),info=q('.info')
   if(t>=6){
    vista.mostrar(forma,t===6?1:pliegue/100)
    dato.textContent=C.elementos[forma]
    info.textContent=t===6?C.nombres[forma]:'Plegado al '+pliegue+' % · '+(forma===2?'Base y cuatro triángulos':'Base, cuatro laterales y tapa')
    return
   }
   if(t>=4)puntos=G.parcela(base,h,forma).map(([x,y])=>[x+.5,8.5-y])
   const m=G.medir(puntos),unit=t<4?'cm':'m'
   const coords=puntos.map(([x,y])=>[40*x,40*y])
   let dibujo='<path d="M20 20H460V340H20Z" fill="#143f51"/>'
   const linea=([x,y],[a,b],color,ancho=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+color+'" stroke-width="'+ancho+'"/>'
   dibujo+='<polygon points="'+coords.map(v=>v.join(',')).join(' ')+'" fill="#43d5ae" fill-opacity=".72" stroke="#ffe096" stroke-width="4"/>'
   for(let x=t<4?0:20;x<=480;x+=40)dibujo+=linea([x,0],[x,360],'#ffffff44')
   for(let y=t<4?0:20;y<=360;y+=40)dibujo+=linea([0,y],[480,y],'#ffffff44')
   if(t<4){
    if(diags)coords.forEach((v,i)=>coords.forEach((w,j)=>{if(j>i+1&&j-i!==coords.length-1)dibujo+=linea(v,w,'#fff2bd',1.8)}))
    coords.forEach(([x,y],i)=>{
     const l=String.fromCharCode(65+i)
     dibujo+='<circle tabindex="0" role="button" aria-label="Vértice '+l+', mueve con flechas" data-v="'+i+'" cx="'+x+'" cy="'+y+'" r="16" stroke="#513619" stroke-width="2" fill="#ffda87"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" pointer-events="none" fill="#132c44" font-size="18" font-weight="bold">'+l+'</text>'
    })
    dato.textContent=(t<2?m.nombre+' '+(m.esRegular?'regular':'irregular'):m.tipo)+' · P ≈ '+fmt(m.perimetro)+' cm · A ≈ '+fmt(m.area)+' cm²'
    info.textContent=t<2?puntos.length+' lados y vértices · '+m.diagonales+' diagonales.':''
    info.textContent+=' Desde A, en orden. Lados (cm) ≈ '+m.lados.map(fmt).join(' · ')+'. Ángulos ≈ '+m.angulos.map(x=>fmt(x)+'°').join(' · ')+'.'
   }else{
    if(t===4)for(let i=0;i<4;i++){
     const [x,y]=coords[i],[a,b]=coords[(i+1)%4],len=m.lados[i]
     for(let j=0;j<len;j++)dibujo+='<circle cx="'+(x+(a-x)*j/len)+'" cy="'+(y+(b-y)*j/len)+'" r="5" fill="#ffcf64"/>'
    }
    if(t===5&&forma===2)dibujo+=linea(coords[3],[100,340],'#ffda70',3)
    dato.textContent='Perímetro ≈ '+fmt(m.perimetro)+' '+unit+' · Área = '+fmt(m.area)+' m²'
    info.textContent=t===4?'Valla = 2 × ('+base+' + '+h+') = '+m.perimetro+' m. '+guardado:'Área = '+base+' × '+h+(forma===1?' ÷ 2':'')+' = '+m.area+' m².'
   }
   q('svg').innerHTML=dibujo
  }
  function nuevo(){
   actual=generar(t);pista=0;q('form span').textContent=actual[0];q('form input').value='';q('output').textContent=''
  }
  function valor(id,v){
   q('[data-var="'+id+'"]').value=v;q('[data-num="'+id+'"]').textContent=v
   if(id==='n')n=v
   if(id==='base')base=v
   if(id==='h')h=v
   if(id==='pliegue')pliegue=v
  }
  root.oninput=e=>{
   const id=e.target.dataset.var
   if(!id)return
   valor(id,e.target.valueAsNumber);restaurar()
  }
  root.onchange=e=>{if(e.target.tagName==='SELECT'){forma=+e.target.value;restaurar()}}
  root.onclick=e=>{
   const id=e.target.dataset.id
   if(id===undefined)return
   if(/^\d$/.test(id)){iniciar(+id);q('nav').children[t].focus();return}
   if(id==='pista'){q('output').textContent=pista++?actual[3]:actual[2];return}
   if(id==='nuevo'){nuevo();q('form input').focus();return}
   if(id==='restaurar'||id==='regular'){restaurar();return}
   if(id==='deformar'){puntos=G.regular(n).map(([x,y])=>[6+(x-6)*1.3,y]);if(n===4)puntos[0][0]-=.75}
   if(id==='diag')diags=!diags
   if(id==='guardar')guardado='Anotado: '+base+' × '+h+' m, '+2*(base+h)+' m de valla y '+base*h+' m².'
   if(id==='comparar'){valor('base',base===6&&h===4?8:6);valor('h',base===8?3:4);guardado='Ambos ocupan 24 m². Las vallas miden 20 y 22 m.'}
   if(id==='plano'){valor('pliegue',0);vista.planta()}
   if(id==='cerrar'){valor('pliegue',100);vista.reiniciar()}
   if(id==='planta')vista.planta()
   if(id==='reset')vista.reiniciar()
   if(id==='izq'||id==='der')vista.girar(id==='izq'?.32:-.32)
   dibujar()
  }
  root.onsubmit=e=>{
   e.preventDefault()
   const s=q('form input').value.trim()
   q('output').textContent=/^\d+$/.test(s)&&Number(s)===actual[1]?'¡Correcto! '+actual[3]:'Prueba de nuevo. '+actual[2]
  }
  iniciar(0)
  return ()=>{vista?.desmontar();root.remove()}
 }
 globalThis.Mat5Ciudad={montar}
})()
