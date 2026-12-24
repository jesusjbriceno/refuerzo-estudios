const Len5Espacios=['Mesa del escritor','Oráculo de las palabras','Pergamino encantado','Pequeño teatro','Diccionario mágico']
// Regla que acompaña a cada plantilla de la mesa: la de su hoja de apuntes o una propia.
const Len5Consejos=['diario','predicciones','cuento-novela','leyendas','instrucciones','comic',
 'Describe en orden, de lo general a los detalles, y usa los cinco sentidos.','Un desenlace es consecuencia de lo que ha ocurrido antes.']
function Len5Repaso(box,k,mem,salir,abrir,figura){
 const q=s=>box.querySelector(s)
 if(k===3){
   Len5Radio(box,salir,()=>{},[
    ['Vera y Leo · sorpresa','Vera preguntó en voz baja: | ¿Has oído ese ruido? || Leo abrió la maleta. | ¡Es un DRAGÓN! || Y el dragón susurró: | ¿Tenéis miedo de mí?'],
    ['Tilo · emoción','¡Por fin! | ¡Mi primer vuelo! || Un momento… | ¿Quién ha movido el SUELO?'],
    ['Narrador · misterio','El reloj dio las doce. || En el andén vacío | una sombra levantó la mano. || ¿A quién esperaba?'],
    ['Guía · claridad','Para cruzar el puente | caminad DESPACIO. || Mirad al frente | y contad los tablones en voz alta.'],
    ['Mi escena','']])
   q('h2').textContent=Len5Espacios[k]
   q('.lsala').textContent='Biblioteca'
   q('.lpaisaje').className='lpaisaje lr3'
   return
 }
 box.innerHTML='<div class="lpage lm lr"><article><button class="lsala">Biblioteca</button><h2 tabindex="-1">'+Len5Espacios[k]+'</h2><div class="lpaisaje '+(k?'lr'+k:'mesa')+'"></div><div class="lop"></div></article><section></section></div>'
 q('.lsala').onclick=salir
 q('h2').focus()
 const panel=q('section'),op=q('.lop')
 function boton(parent,label,fn){
   const b=document.createElement('button')
   b.textContent=label;b.onclick=fn;parent.append(b);return b
 }
 function elegir(label,items,fn){
   op.innerHTML='<label>'+label+'<select>'+items.map(x=>'<option>'+x[0]+'</option>').join('')+'</select></label>'
   const s=q('select')
   s.selectedIndex=mem['sel'+k]||0
   s.onchange=()=>{mem['sel'+k]=s.selectedIndex;fn(items[s.selectedIndex],s.selectedIndex)}
   s.onchange()
 }
 if(!k)return elegir('Elige qué escribir',Len5Plantillas,([titulo,reto,inicio,revision],i)=>{
    panel.innerHTML='<h3>'+titulo+'</h3>'+figura(1,'ltilo')+'<p class="lpostit"><b>Recuerda.</b> '+(Len5Apuntes[Len5Consejos[i]]?.regla??Len5Consejos[i])+'</p><label>'+reto+'<textarea rows="8" maxlength="2400"></textarea></label><small>Usa personajes inventados. Los borradores se pierden al cerrar la materia.</small><h4>Revisa tu texto</h4>'+[revision,'Lo he leído en voz alta. ¿He revisado las tildes, las mayúsculas y los puntos?'].map(x=>'<label><input type="checkbox"> '+x+'</label>').join('')
    const a=q('textarea');a.placeholder=inicio;a.value=mem['texto'+i]||''
    a.oninput=()=>mem['texto'+i]=a.value
 })
 if(k===4){
    op.innerHTML='<label>Buscar una palabra o un ejemplo<input type="search"></label><div class="lalf"></div>'
    const input=q('input'),normal=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    function buscar(letra=''){
      mem.busca=input.value;mem.letra=letra
      const lista=Len5Glosario.filter(x=>letra?x[0][0]===letra:normal(x.slice(0,3).join(' ')).includes(normal(input.value.trim())))
      panel.innerHTML='<p role="status">'+lista.length+(lista.length===1?' entrada':' entradas')+(letra?' con '+letra:'')+'</p><div class="lfichas"></div>'
      lista.forEach(([t,d,e,u,j,r])=>{
        const item=document.createElement('details')
        item.innerHTML='<summary>'+t+'</summary><p>'+d+'</p><p><em>'+e+'</em></p>'
        item.open=lista.length===1||mem.termino===t
        boton(item,'Ver '+r,()=>{input.value=r;mem.termino=r;buscar();q('details[open] summary').focus()})
        boton(item,'Practicar '+t,()=>{mem.termino=t;abrir(u,j)})
        q('.lfichas').append(item)
      })
    }
    input.oninput=()=>buscar()
    input.value=mem.busca||''
    for(const l of ['Todas',...new Set(Len5Glosario.map(x=>x[0][0]))])boton(q('.lalf'),l,()=>{input.value='';buscar(l==='Todas'?'':l)})
    return buscar(mem.letra)
 }
 const t=Len5Talleres,p=Len5Pueblo,b=Len5Bosque
 const grupos=k===1?[
   ['Sinónimos y antónimos',t[1].retos],['Enunciados',t[2].retos],['Interjecciones',t[3].retos],
   ['Prefijos y sufijos',p[3].retos.slice(1,6)],['Familias léxicas',[p[3].retos[0],...p[3].retos.slice(6),b[2].retos[7]]],
   ['Análisis verbal',p[2].retos],['Formas verbales',b[1].retos],['Formación de verbos',b[2].retos.slice(0,7).concat(b[2].retos.slice(8))]
 ]:[
   ['Sílabas y acento',t[4].retos],['Clasificación y tildes',p[4].retos],['Diptongo, hiato y triptongo',b[3].retos],
   ['Corrige el texto',[
    ['El río','Corrige «Maria cruzo el rio ayer».',['María cruzo el río ayer.','María cruzó el río ayer.','Maria cruzó el rio ayer.'],1,'Fíjate en los dos hiatos y en el pasado.','María y río llevan í tónica en hiato. Cruzó es aguda acabada en vocal.'],
    ['La pregunta','Corrige «¿Cuando llegara el tren?».',['¿Cuando llegará el tren?','¿Cuándo llegara el tren?','¿Cuándo llegará el tren?'],2,'Pregunta por el momento de una acción futura.','Cuándo es interrogativo y llegará es aguda acabada en vocal.'],
    ['El bosque','Corrige «El pajaro volo al arbol».',['El pájaro voló al árbol.','El pajaro voló al árbol.','El pájaro voló al arbol.'],0,'Busca una esdrújula, una aguda y una llana.','Pájaro es esdrújula, voló termina en vocal y árbol es llana acabada en l.']
   ]]
 ]
 elegir('Practica por tema o mezcla retos',[['Ronda mixta',grupos.flatMap(g=>g[1])],...grupos],([nombre,datos])=>{
    function empezar(repetir=false){
      const retos=datos.slice()
      for(let i=retos.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[retos[i],retos[j]]=[retos[j],retos[i]]}
      const total=Math.min(5,retos.length)
      let n=0
      function paso(){
        const [titulo,pregunta,ops,ok,pista,exp]=retos[n]
        panel.innerHTML='<small>'+nombre+' · '+(n+1)+' de '+total+'</small><h3 tabindex="-1">'+titulo+'</h3>'+figura(2,'ltilo')+'<p>'+pregunta+'</p><div class="lresp"></div><p role="status"></p>'
        if(n||repetir)q('h3').focus()
        const tilo=n=>q('.ltilo').outerHTML=figura(n,'ltilo')
        ops.forEach((x,i)=>boton(q('.lresp'),x,e=>{
          tilo(i===ok?4:5)
          if(i!==ok){q('[role=status]').textContent='Pista de Tilo. '+pista;return}
          e.currentTarget.classList.add('lacierto')
          q('[role=status]').textContent='¡Bien visto! '+exp
          q('.lresp').querySelectorAll('button').forEach(btn=>btn.disabled=true)
          n++
          boton(panel,n===total?'Otra ronda':'Siguiente',n===total?()=>empezar(true):paso).focus()
        }))
      }
      paso()
    }
    empezar()
 })
}
