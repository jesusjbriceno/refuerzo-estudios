function Len5MapaRuta(c,lista,abrir,estado){
 const mapa=c.closest('.lpage').querySelector('.lpaisaje')
 mapa.classList.add('lruta')
 c.innerHTML='<label>Destino<select>'+lista.map(([t],i)=>'<option>'+(i+1)+' · '+t+'</option>').join('')+'</select></label><div class="letapa"></div><button class="lsig">Probar los retos</button>'
 const sel=c.querySelector('select')
 lista.forEach(([t,x,y],i)=>{
   const b=document.createElement('button')
   b.textContent=i+1;b.title=t;b.setAttribute('aria-label',t);b.style.left=x+'%';b.style.top=y+'%'
   b.onclick=()=>{sel.selectedIndex=i;sel.onchange();sel.focus()};mapa.append(b)
 })
 sel.onchange=()=>{
   estado.zona=sel.selectedIndex
   Array.from(mapa.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===estado.zona))
   abrir(estado.zona,c.querySelector('.letapa'))
 }
 sel.selectedIndex=estado.zona??0;sel.onchange()
}
function Len5Montana(c,estado){
 const tipos=['Aguda','Llana','Esdrújula','Sobresdrújula']
 const limpiar=s=>s.normalize('NFD').replace(/\u0301/g,'').normalize('NFC')
 const clase=([s,i])=>Math.min(3,s.split('-').length-i-1)
 Len5MapaRuta(c,Len5Rutas,(zona,panel)=>{
   const lista=zona>=4?Len5Extras[zona-4]:Len5Banco.filter(d=>!zona||(zona===3?clase(d)>=2:clase(d)===zona-1))
   let n=0
   panel.innerHTML='<div class="lpaso"></div><p role="status"></p><button class="lotra">Otra ficha</button>'
   const paso=panel.querySelector('.lpaso'),msg=panel.querySelector('[role=status]')
   function pregunta(titulo,ops,clave,pista,siguiente){
     msg.textContent=''
     paso.innerHTML='<h4 tabindex="-1">'+titulo+'</h4>'
     ops.forEach((op,j)=>{
       const b=document.createElement('button');b.textContent=op
       b.onclick=()=>{if(j!==clave){msg.textContent=pista;return} siguiente();paso.querySelector('h4').focus()}
       paso.append(b)
     })
   }
   function fin(texto){
     paso.innerHTML='<h4 tabindex="-1">¡Etapa superada!</h4><div class="lresultado">'+texto+'</div>'
     msg.textContent=''
   }
   function ficha(){
     const d=lista[n]
     if(zona>=4){
       const [p,ops,clave,razon]=d
       pregunta(p,ops,clave,zona===4?'¿Hay una pregunta o se destaca una cualidad?':'Comprueba si se escribe junto, con guion o con -mente.',()=>fin('<b>'+ops[clave]+'</b> · '+razon))
       return
     }
     const [sil,ton]=d,partes=limpiar(sil).split('-'),palabra=partes.join(''),tipo=clase(d)
     const correcta=sil.replaceAll('-',''),tilde=correcta!==palabra
     const regla=tipo>=2?'Siempre lleva tilde por su posición tónica.':'Termina en «'+palabra.at(-1)+'». En este caso '+(tilde?'lleva':'no lleva')+' tilde por ser '+tipos[tipo].toLowerCase()+'.'
     const resolver=()=>fin('<strong>'+correcta+'</strong> · '+sil.split('-').map((s,j)=>j===ton?'<mark>'+s+'</mark>':s).join(' · ')+'<p>'+tipos[tipo]+'. '+regla+'</p>')
     function colocar(){
       if(!tilde)return resolver()
       const vocales=Array.from(palabra).map((v,j)=>'aeiou'.includes(v)?palabra.slice(0,j)+v.normalize('NFD')+'\u0301'+palabra.slice(j+1):null).filter(Boolean).map(s=>s.normalize('NFC'))
       pregunta('¿Dónde va la tilde?',vocales,vocales.indexOf(correcta),'Busca la vocal de la sílaba que destacaste. En un diptongo con vocal abierta, marca la abierta.',resolver)
     }
     const decidir=()=>pregunta(palabra+' · '+tipos[tipo]+'. ¿Necesita tilde?',['Sí','No'],tilde?0:1,'Comprueba la terminación. Las esdrújulas y sobresdrújulas siempre llevan tilde.',colocar)
     const clasificar=()=>pregunta('¿Qué clase de palabra es '+partes.map((s,j)=>j===ton?s.toUpperCase():s).join('-')+'?',tipos,tipo,'Cuenta desde la derecha. Última, penúltima, antepenúltima o anterior.',decidir)
     const fuerza=()=>pregunta('Pronuncia la palabra y pulsa la tónica.',partes,ton,'Pronuncia cada golpe de voz. ¿Cuál destaca de forma natural?',clasificar)
     paso.innerHTML='<h4 tabindex="-1">Separa en sílabas · '+palabra+'</h4><p>La ficha oculta las tildes. Escribe las sílabas con guiones.</p><form><label>Separación<input class="lfecha" placeholder="Ejemplo · ca-mi-no" autocomplete="off" spellcheck="false"></label><button>Comprobar</button></form><details><summary>Una pista</summary>Hay '+partes.length+' sílabas. La primera es «'+partes[0]+'».</details>'
     msg.textContent=''
     paso.querySelector('form').onsubmit=e=>{
       e.preventDefault()
       const intento=limpiar(paso.querySelector('input').value.trim().toLowerCase()).replace(/\s*[-–· ]\s*/g,'-')
       if(intento!==partes.join('-')){msg.textContent='Prueba a dar una palmada por cada sílaba. '+(msg.textContent?'Una separación correcta es '+partes.join('-')+'.':'');return}
       fuerza();paso.querySelector('h4').focus()
     }
   }
   panel.querySelector('.lotra').onclick=()=>{n=(n+1)%lista.length;ficha();paso.querySelector('h4').focus()}
   ficha()
 },estado)
}
function Len5Casa(c,estado){
 const grupos=[
 ['Protagonista','Vera','Leo','Tilo'],
 ['Lugar','la estación','el bosque','el desván'],
 ['Conflicto','un billete perdido','una puerta cerrada','una voz misteriosa'],
 ['Desenlace','Una amiga','Una pista','Una decisión']]
 const conflictos=['una ráfaga se llevó el billete del último tren','una puerta secreta se cerró de golpe','una voz desconocida pidió ayuda']
 const finales=[
 ['Una amiga siguió el vuelo del papel y lo recuperó.','Un rastro de hojas señaló el rincón donde había caído el billete.','Decidió pedir ayuda y entre todos encontraron el billete.'],
 ['Una amiga abrió la puerta desde el otro lado.','Una flecha grabada en la pared reveló el escondite de la llave.','Decidió llamar tres veces y la puerta se abrió.'],
 ['Una amiga reconoció la voz y lograron liberar a un niño atrapado.','Unas pisadas llevaron hasta un niño perdido y pudieron ayudarlo a regresar.','Decidió pedir ayuda y el equipo de rescate encontró a una viajera perdida.']]
 const sel=estado.seleccion??=[0,0,0,0]
 Len5MapaRuta(c,Len5Cuartos,(i,p)=>{
   const [nombre,,,tema,detalle]=Len5Cuartos[i]
   p.innerHTML='<h4>'+nombre+' · '+tema+'</h4><p>'+detalle+'</p>'
 },estado)
 const inicio=document.createElement('details')
 inicio.open=true
 inicio.innerHTML='<summary>El último billete · Cuento</summary>Al anochecer, Vera esperaba en la estación. Una ráfaga se llevó su billete. Buscó bajo los bancos, pero ya no veía nada. Leo llegó con una linterna. Al iluminar juntos el suelo, descubrieron el billete junto a una maleta. Vera lo recogió justo a tiempo.'
 c.prepend(inicio)
 const taller=document.createElement('div')
 taller.innerHTML='<h4>Inventa otra aventura</h4><div class="lruedas">'+grupos.map(([t,...ops])=>'<label>'+t+'<select>'+ops.map(x=>'<option>'+x+'</option>').join('')+'</select></label>').join('')+'</div><div class="lresultado" role="status"></div><p>¿Qué cambiarías para convertir esta escena en el primer capítulo de una novela?</p>'
 c.querySelector('.lsig').before(taller)
 function contar(){
   const [a,b,d,e]=sel
   estado.semilla='Al amanecer, '+grupos[0][a+1]+' llegó a '+grupos[1][b+1]+'. De pronto, '+conflictos[d]+'. '+finales[d][e]
   estado.semilla=estado.semilla.replace('llegó a el ','llegó al ')
   taller.querySelector('.lresultado').textContent=estado.semilla
 }
 taller.querySelectorAll('select').forEach((s,j)=>{s.selectedIndex=sel[j];s.onchange=()=>{sel[j]=s.selectedIndex;contar()}})
 contar()
}


