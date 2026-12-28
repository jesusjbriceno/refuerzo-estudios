function Len5Alquimia(c,estado){
 const q=s=>c.querySelector(s)
 const icono=i=>'<span aria-hidden="true" class="lmagia" style="background-position:'+((i%4)*100/3)+'% '+(i>=4?100:0)+'%"></span>'
 const cuenta=([id,n])=>n+' '+Len5Piezas[id][Number(n>1)]
 const frase=par=>(par[0]===5?'Da ':'Añade ')+cuenta(par)+'.'
 const mezcla=arr=>{
   const a=arr.slice()
   for(let j=a.length-1;j>0;j--){
     const r=Math.floor(Math.random()*j)
     ;[a[r],a[j]]=[a[j],a[r]]
   }
   return a
 }
 estado.fichas??={};estado.libro??=0;estado.juego??=0
 c.innerHTML='<label>Recetario fantástico<select class="lrecetas">'+Len5Recetas.map(r=>'<option>'+r.nombre+'</option>').join('')+'</select></label><div class="lmodos"><button>Crear</button><button>Ordenar</button><button>Completar</button></div><div class="ltarea"></div><button class="lsig">Probar los retos</button>'
 const selector=q('.lrecetas'),banco=q('.ltarea')
 selector.selectedIndex=estado.libro
 selector.onchange=()=>{estado.libro=selector.selectedIndex;mostrar()}
 c.querySelectorAll('.lmodos button').forEach((b,j)=>b.onclick=()=>{estado.juego=j;mostrar()})
 function mostrar(){
   const r=Len5Recetas[estado.libro],m=estado.juego,clave=estado.libro+'-'+m
   const f=estado.fichas[clave]??={n:0,orden:mezcla(r.pasos.map((_,j)=>j)),cantidad:1}
   const fin=f.n===(m===2?1:r.pasos.length)
   c.querySelectorAll('.lmodos button').forEach((b,j)=>b.setAttribute('aria-pressed',j===m))
   const objetos=r.pasos.filter(x=>x[0]!==5).map(cuenta).sort()
   banco.innerHTML='<p><b>'+r.meta+'</b></p><details open><summary>Materiales del juego</summary>Un cuenco, una varita, '+objetos.slice(0,-1).join(', ')+' y '+objetos.at(-1)+'.</details><div class="llibro"></div><div class="lacciones"></div><p role="status"></p><button class="lnuevo">Reiniciar esta ficha</button>'
   const libro=q('.llibro'),acciones=q('.lacciones'),msg=q('[role=status]')
   q('.lnuevo').onclick=()=>{delete estado.fichas[clave];mostrar();q('.lnuevo').focus()}
   const paso=j=>j===0?'Primero':(j===r.pasos.length-1?'Por último, justo después de añadir ':'Justo después de añadir ')+cuenta(r.pasos[j-1])
   const lista=r.pasos.map((par,j)=>'<li'+(m===0&&j===f.n?' aria-current="step"':'')+'>'+(m===1?paso(j):j===r.pasos.length-1?'Por último':['Primero','Después','A continuación','Luego'][j])+', '+frase(par).toLowerCase()+'</li>')
   function error(txt){
     msg.textContent=txt
     libro.classList.add('lpausa')
   }
   function acierto(){
     f.n++;mostrar()
     const el=q('[role=status]')
     if(!el.textContent)el.textContent='¡Bien! Continúa con el paso '+(f.n+1)+'.'
     el.tabIndex=-1;el.focus()
   }
   if(fin){
     libro.innerHTML='<ol>'+lista.join('')+'</ol><div class="lresultado">'+icono(r.final)+'<b>'+r.efecto+'</b></div>'
     msg.textContent='¡Ficha resuelta! Puedes cambiar de receta o de modalidad.'
     return
   }
   if(m===0){
     libro.innerHTML='<ol>'+lista.join('')+'</ol><div class="lcuenco">'+icono(4)+r.pasos.slice(0,f.n).map(par=>'<span>'+icono(par[0])+'×'+par[1]+'</span>').join('')+'</div>'
     acciones.innerHTML='<label>Cantidad<select class="lcantidad"><option>1</option><option>2</option><option>3</option></select></label><div class="ldespensa"></div>'
     const cantidad=q('.lcantidad')
     cantidad.value=f.cantidad;cantidad.onchange=()=>f.cantidad=Number(cantidad.value)
     const [obj,num]=r.pasos[f.n]
     for(const id of [0,1,2,3,5]){
       const btn=document.createElement('button')
       btn.innerHTML=icono(id)+['Pétalo','Gota','Cristal','Hoja','','Girar varita'][id]
       btn.onclick=()=>{
         if(obj!==id){
           if(r.pasos.slice(f.n+1).some(x=>x[0]===id))return error('Aún es pronto. Ese paso va después. Relee la línea marcada.')
           if(r.pasos.slice(0,f.n).some(x=>x[0]===id))return error('Ese paso ya está hecho. Mira lo que contiene el cuenco.')
           return error('Ese ingrediente no figura en esta receta. Comprueba los materiales.')
         }
         if(f.cantidad!==num)return error((f.cantidad<num?'Has seleccionado menos de lo necesario.':'Has seleccionado más de lo necesario.')+' Ajusta la cantidad y vuelve a pulsar la pieza.')
         acierto()
       }
       q('.ldespensa').append(btn)
     }
   }else if(m===1){
     libro.innerHTML='<p>Reconstruye la receta. Los conectores te dan pistas.</p><ol>'+lista.slice(0,f.n).join('')+'</ol>'
     for(const j of f.orden){
       const b=document.createElement('button');b.className='lop'
       b.innerHTML=lista[j].replace(/<[^>]+>/g,'');b.disabled=j<f.n
       b.onclick=()=>j===f.n?acierto():error('Ese paso viene después. Busca la pista que enlaza con el último ingrediente o la palabra «Primero».')
       acciones.append(b)
     }
   }else{
     lista[r.hueco]='<li><strong>¿Qué paso falta?</strong></li>'
     libro.innerHTML='<p>Usa todos los materiales una sola vez y respeta las cantidades.</p><ol>'+lista.join('')+'</ol>'
     const [id,n]=r.pasos[r.hueco]
     for(const par of mezcla([[id,n],[id,n===3?2:n+1],r.pasos[0]])){
       const b=document.createElement('button');b.className='lop';b.textContent=frase(par)
       b.onclick=()=>par[0]!==id?error('Ese ingrediente ya aparece en otro paso. Busca el que queda sin usar.'):par[1]!==n?error('El ingrediente encaja. Compara la cantidad con la lista de materiales.'):acierto()
       acciones.append(b)
     }
   }
 }
 mostrar()
}


