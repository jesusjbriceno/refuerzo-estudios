function Len5Maquina(box,i,figura,salir,aprobar,taller){
 const estado={}
 const t=taller??Len5Talleres[i], q=s=>box.querySelector(s)
 let n=0, borrador='', logrado=false
 box.innerHTML=`<div class="lpage lm"><article><button class="lsala"></button><h2 tabindex="-1">${t.titulo}</h2><div class="lpaisaje ${t.fondo}"></div><nav aria-label="Modos del taller"><button>Aprende</button><button>Experimenta</button><button>Practica</button><button>Escribe</button></nav></article><section></section></div>`
 q('.lsala').textContent=t.destino??(taller?'Plaza de la estación':'Ciudad del mañana');q('.lsala').onclick=salir
 const panel=q('section'), tabs=box.querySelectorAll('nav button')
 function modo(k){
   const mapa=q('.lpaisaje');mapa.replaceChildren();mapa.classList.remove('lruta')
   tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
   panel.innerHTML='<h3 tabindex="-1">'+['Cómo funciona','Prueba y compara','Retos de Tilo','Tu turno'][k]+'</h3><div class="lcuerpo"></div>'
   const cuerpo=q('.lcuerpo')
   if(k===0)cuerpo.innerHTML=figura(1,'ltilo')+Len5Hoja(t.id,t)+'<button class="lsig">Experimentar</button>'
   if(k===1 && t.experimento)t.experimento(cuerpo,estado)
   else if(k===1 && i>=2) Len5Experimentar(cuerpo,t.id)
   if(k===1 && !t.experimento && i<2){
     const campos=i?[['Contexto','El cristal está claro.','El mensaje está claro.','El vestido es claro.'],['Cambio','Significado parecido','Significado opuesto']]:[['Cielo','Despejado','Nubes oscuras'],['Viento','En calma','Rachas fuertes'],['Temperatura','18 °C','−2 °C']]
     cuerpo.innerHTML=campos.map(([titulo,...ops])=>'<label>'+titulo+'<select>'+ops.map(x=>'<option>'+x+'</option>').join('')+'</select></label>').join('')+'<div class="lresultado" role="status"></div><button class="lsig">Probar los retos</button>'
     function simular(){
       const [a,b,c]=Array.from(cuerpo.querySelectorAll('select'),s=>s.selectedIndex)
       const res=q('.lresultado')
       if(i){
         const [inicio,par,op,sign]=[['El cristal está','transparente','opaco','el paso de la luz'],['El mensaje está','comprensible','confuso','la facilidad para entenderlo'],['El vestido es','de color pálido','oscuro','el color de la tela']][a]
         res.innerHTML='<strong>'+inicio+' '+(b?op:par)+'.</strong><p>Aquí «claro» se refiere a '+sign+'. El cambio '+(b?'invierte':'mantiene')+' el sentido.</p>'
       }else{
         const efecto=a?(c?'podría nevar':'podría llover'):(c?'podría formarse hielo en los charcos':'probablemente habrá buena luz para leer')
         res.innerHTML='<strong>'+ (a?'Hay nubes oscuras':'El cielo está despejado')+' y el termómetro marca '+(c?'−2':'18')+' °C.</strong><p>En las próximas horas '+efecto+'. '+(b?'Con estas rachas, las hojas sueltas volarán.':'Si sigue la calma, el molino de viento seguirá parado.')+'</p><small>Simulación de la ciudad. Cambia un solo dato y compara las dos frases.</small>'
       }
     }
     cuerpo.onchange=simular;simular()
   }
   if(k===2){
     const [tipo,preg,ops,clave,pista,razon]=t.retos[n]
     cuerpo.innerHTML=figura(2,'ltilo')+'<small>'+tipo+'</small><p>'+preg+'</p>'+ops.map(x=>'<button class="lop">'+x+'</button>').join('')+'<p role="status"></p>'+Len5Postit(t.id)+'<button class="lsig" hidden>'+(n===t.retos.length-1?'Pasar a escritura':'Siguiente reto')+'</button>'
     const botones=cuerpo.querySelectorAll('.lop')
     botones.forEach((b,j)=>b.onclick=()=>{
       const ok=j===clave
       q('.ltilo').outerHTML=figura(ok?4:5,'ltilo')
       q('[role=status]').textContent=ok?'¡Bien visto! '+razon:'Pista de Tilo. '+pista
       if(!ok)return
       b.classList.add('lacierto');botones.forEach(x=>x.disabled=true)
       q('.lsig').hidden=false;q('.lsig').focus()
       if(n===t.retos.length-1&&!logrado){logrado=true;aprobar(t.id)}
     })
   }
   if(k===3 && t.editor)t.editor(cuerpo,estado)
   else if(k===3){
     cuerpo.innerHTML=Len5Postit(t.id)+'<label>'+t.mision+'<textarea rows="4"></textarea></label><small>El borrador se pierde al salir de esta máquina.</small>'+t.revision.map(x=>'<label><input type="checkbox"> '+x+'</label>').join('')+'<details><summary>Ver un ejemplo</summary><p>'+t.modelo+'</p></details><button class="lsig">Practicar desde el principio</button>'
     q('textarea').value=borrador;if(estado.semilla){const copiar=document.createElement('button');copiar.textContent=t.id==='formas-verbales'?'Añadir mi viaje temporal':'Añadir la escena de la casa';copiar.onclick=()=>{borrador=(borrador?borrador+'\n':'')+estado.semilla;q('textarea').value=borrador;q('textarea').focus()};q('textarea').parentElement.after(copiar)};q('textarea').oninput=e=>borrador=e.target.value
   }
   q('.lsig').onclick=()=>{
     if(k===3){n=0;modo(2)}
     else if(k===2&&n<t.retos.length-1){n++;modo(2)}
     else modo(k+1)
   }
   q('h3').focus()
 }
 tabs.forEach((b,j)=>b.onclick=()=>modo(j))
 modo(0)
}








