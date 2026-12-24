(() => {
 const {potencia,reto,fmt,limites,ordenes}=globalThis.Mat5Potencias
 const nombres=['Cristales','Reactor','Cuadrados','Cubos 3D','Base diez']
 const titulos=['El generador de cristales','El reactor de potencias','El jardín de cuadrados','La cámara de los cubos','La torre del diez']
 const teoria=[
  'Empiezas con un cristal. En cada ronda, cada cristal se transforma en tantos como indica la base. Cuenta solo la última generación.',
  'La base indica qué número se repite. El exponente indica cuántas veces aparece como factor. Por ejemplo, 3² es 3 × 3, no 3 × 2.',
  'Elevar al cuadrado es multiplicar un número por sí mismo. En un cuadrado hay tantas filas como baldosas en cada fila.',
  'Elevar al cubo es usar tres factores iguales. Una capa es un cuadrado. Apila tantas capas como cubitos tiene una arista.',
  'Cada salto a la izquierda multiplica por diez. En una potencia de base 10, el exponente cuenta los ceros que siguen al 1. Al dividir la unidad entre diez llegas a una décima, 0,1.'
 ]
 const notas=[
  'Cada ronda multiplica por la base lo que había.',
  'La base se repite tantas veces como dice el exponente.',
  'Elevar al cuadrado es multiplicar un número por sí mismo.',
  'Una capa es un cuadrado; apila tantas capas como cubitos tiene la arista.',
  'El exponente cuenta los ceros que siguen al 1.'
 ]
 const btn=(id,s)=>'<button type="button" data-id="'+id+'">'+s+'</button>'
 function montar(host,generar=reto){
  const root=document.createElement('section')
  root.className='vol5';host.replaceChildren(root)
  const q=s=>root.querySelector(s)
  let t,b,e,capas,hueco,cubo,actual,pista
  function control(id,titulo,max,v,min=1){
   return '<label>'+titulo+' <b data-num="'+id+'">'+v+'</b><input type="range" min="'+min+'" max="'+max+'" value="'+v+'" data-var="'+id+'"></label>'
  }
  function iniciar(j){
   cubo?.desmontar();cubo=null;t=j
   ;[b,e]=[[2,3],[3,4],[5,2],[4,3],[10,4]][t]
   capas=b;hueco=0
   const [mb,me]=limites[t]
   root.innerHTML='<nav aria-label="Talleres del volcán">'+nombres.map((x,i)=>btn(i,x)).join('')+'</nav><article><div class="intro"><div class="atlas"></div><div><h2>'+titulos[t]+'</h2>'+teoria[t]+'</div></div><p class="nota" role="note"><b>Recuerda.</b> '+notas[t]+'</p><div class="mesa"><div class="vista"><div class="modelo">'+(t===3?'<canvas width="840" height="600"></canvas>':'')+'</div><div class="dato"></div></div><div class="panel"><div class="ajustes">'+
    (t!==4?control('b',t<2?'Base':'Lado',mb,b,t===0?2:1):'')+
    (t<2||t===4?control('e',t===0?'Rondas':'Exponente',me,e):'')+
    (t===3?control('capas','Capas',b,b)+control('hueco','Separación',10,0,0):'')+'</div>'+
    (t===3?'<div class="giros">'+btn('izq','Girar ←')+btn('der','Girar →')+btn('arriba','Inclinar ↑')+btn('abajo','Inclinar ↓')+'</div>':'')+
    '<div class="formula" aria-live="polite"></div><form><small>RETO DE ATLAS</small><label><span></span><input inputmode="numeric" autocomplete="off" placeholder="Tu respuesta" maxlength="18"></label><button>Comprobar</button> '+btn('pista','Pista')+' '+btn('nuevo','Otro reto')+'<output aria-live="polite"></output></form></div></div></article>'
   q('nav').children[t].setAttribute('aria-current','page')
   if(t===3)cubo=Cubos3D.montar(q('canvas'))
   dibujar();nuevo()
  }
  function dibujar(){
   const {valor,factores}=potencia(b,e),m=q('.modelo')
   const formula=b+'<sup>'+e+'</sup> = '+factores+' = <b>'+fmt(valor)+'</b>'
   q('.formula').innerHTML=formula
   let dato=''
   if(t===0){
    const columnas=Math.ceil(Math.sqrt(valor*1.35))
    m.innerHTML='<div class="gemas" style="--n:'+columnas+'">'+'<i></i>'.repeat(valor)+'</div>'
    dato=Array.from({length:e+1},(_,i)=>b**i).join(' → ')+' cristales'
   }else if(t===1){
    m.innerHTML='<div class="cadena">'+Array.from({length:e},(_,i)=>'<div><span>'+(i?'× '+b:'Inicio')+'</span><b>'+fmt(b**(i+1))+'</b></div>').join('')+'</div>'
    dato=e+(e===1?' factor':' factores')+' de valor '+b
   }else if(t===2){
    m.innerHTML='<div class="suelo" style="--n:'+b+'">'+'<i></i>'.repeat(valor)+'</div>'
    dato=b+' × '+b+' = '+valor+' baldosas'
   }else if(t===3){
    cubo.actualizar(b,capas,hueco/10)
    dato='En pantalla · '+capas+' × '+b*b+' = '+capas*b*b+' de '+valor+' cubitos'
    q('.formula').innerHTML='Cubo completo · '+formula
   }else{
    m.innerHTML='<div class="torre">'+Array.from({length:e+1},(_,i)=>'<div><span>'+ordenes[e-i]+'</span><b>'+fmt(10**(e-i))+'</b></div>').join('')+'</div>'
    dato='1 seguido de '+e+(e===1?' cero':' ceros')
   }
   q('.dato').textContent=dato
  }
  function nuevo(){
   actual=generar(t);pista=0
   q('form label span').textContent=actual.pregunta
   q('form input').value='';q('output').textContent=''
  }
  root.oninput=ev=>{
   const id=ev.target.dataset.var
   if(!id)return
   const v=ev.target.valueAsNumber
   q('[data-num="'+id+'"]').textContent=v
   if(id==='b'){
    b=v
    if(t===3){
     capas=b;const rango=q('[data-var="capas"]')
     rango.max=b;rango.value=b;q('[data-num="capas"]').textContent=b
    }
   }else if(id==='e')e=v
   else if(id==='capas')capas=v
   else hueco=v
   dibujar()
  }
  root.onclick=ev=>{
   const id=ev.target.dataset.id
   if(id===undefined)return
   if(/^\d$/.test(id)){iniciar(+id);q('nav').children[t].focus()}
   else if(id==='nuevo'){nuevo();q('form input').focus()}
   else if(id==='pista')q('output').textContent=pista++?actual.solucion:actual.pista
   else cubo.girar(...{izq:[.32],der:[-.32],arriba:[0,.2],abajo:[0,-.2]}[id])
  }
  root.onsubmit=ev=>{
   ev.preventDefault()
   const entrada=q('form input'),s=entrada.value.replace(/\s/g,'')
   const ok=/^\d+$/.test(s)&&Number(s)===actual.valor
   q('output').textContent=ok?'¡Correcto! '+actual.solucion:'Revisa el cálculo. '+actual.pista
   if(!ok)entrada.select()
  }
  iniciar(0)
  return ()=>{cubo?.desmontar();root.remove()}
 }
 globalThis.Mat5Volcan={montar}
})()
