;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Canteria(root,op){
 const d=document.createElement('dialog');root.append(d);d.className='can13'
 const s={plan:[-1,-1,-1,-1],ok:[],q:0,...structuredClone(op.estado||{})}
 let tab=0,t=0,msg='',inside=0
 const names=['Románico','Gótico'],goal=[[0,1,0,1],[1,0,1,0]]
 const rows=[
 ['Arco','Medio punto','Apuntado','Traza media circunferencia sobre la puerta.','Dos curvas se encuentran en punta.'],
 ['Bóveda','Crucería','Cañón','Los nervios se cruzan y conducen las cargas hacia los pilares. En este modelo elevamos la nave.','Imagina un arco redondo que se prolonga como un túnel.'],
 ['Apoyo','Contrafuerte adosado','Arbotante','Un refuerzo de piedra pegado al muro resiste el empuje lateral.','Un arco lleva el empuje de la nave alta a un contrafuerte separado.'],
 ['Luz','Vidriera','Vano estrecho','Los grandes huecos dejan pasar luz de colores. La ventana circular decorada se llama rosetón.','Un vano es una abertura. Con pocos huecos pequeños entra menos luz.']]
 const quiz=[
 ['La puerta tiene un arco apuntado. ¿Basta para fechar toda la iglesia?','Sí, toda es gótica','Buscaré más pistas',1,'La portada pudo añadirse siglos después. Observa también la cubierta.'],
 ['¿Qué lleva el empuje de la nave a un contrafuerte separado?','Arbotante','Rosetón',0,'Busca un arco que cruce el espacio exterior.'],
 ['Ves un techo como un túnel, ventanas pequeñas y arcos redondos. ¿Qué estilo predomina?','Gótico','Románico',1,'La cubierta es una bóveda de cañón. Revisa el primer encargo.']]
 function plano(){
 let [a,b,c,l]=s.plan,y=b===0?94:153
 return `<svg viewBox="0 0 400 320" role="img" aria-label="Plano de fachada"><g stroke="#ffe2a1" stroke-width="3" fill="#ffffff0c" stroke-linejoin="round"><path d="M20 300H380M110 300V${y}L200 ${y-65}L290 ${y}V300"/>
 ${b===0?'<path d="M110 94Q110 56 200 29Q290 56 290 94M110 94L245 62M290 94L155 62"/>':b===1?'<path d="M110 153A90 75 0 0 1 290 153M125 153A75 60 0 0 1 275 153"/>':''}
 ${[0,1].map(k=>'<g transform="'+(k?'translate(400 0) scale(-1 1)':'translate(0 0)')+'">'+(c===0?`<path d="M110 300H75L91 ${y+25}H110Z"/>`:c===1?`<path d="M35 300V190L48 150L61 190V300ZM61 190Q62 ${y+28} 110 ${y+20}V${y}L53 170Z"/>`:'')+(l===0?'<path fill="#66d5ed" d="M120 261v-61l12 -24 12 24v61Z"/>':l===1?'<path d="M135 208v37" stroke-width="7"/>':'')+'</g>').join('')}
 ${a<0?'':`<path fill="#071729" d="M160 300V230${a?'Q160 195 200 175Q240 195 240 230':'A40 40 0 0 1 240 230'}V300"/>`}
 ${l===0?`<circle cx="200" cy="${y-4}" r="22" fill="#d35355"/>`+Array.from({length:8},(_,i)=>`<ellipse cx="200" cy="${y-15}" rx="5" ry="10" transform="rotate(${45*i} 200 ${y-4})" fill="#61d6ea"/>`).join(''):''}</g></svg>`}
 function draw(){
 d.innerHTML='<header><strong>El maestro constructor</strong></header><section><article></article><article></article></section>'
 let h=d.firstChild,[left,z]=d.querySelectorAll('article')
 function btn(el,label,fn,on=false){let e=document.createElement('button');e.textContent=label;e.classList.toggle('sel',on);e.onclick=()=>{msg='';fn();op.guardar?.(structuredClone(s));if(d.open)draw()};el.append(e)}
 ;['Taller','Comparar','Dictamen'].forEach((x,i)=>btn(h,x,()=>tab=i,i===tab));btn(h,'Peregrinación',()=>{d.close();op.ruta()});btn(h,'Observatorio',()=>d.close())
 const img=i=>'<img alt="'+(inside?'Interior':'Exterior')+' · '+names[i]+'" src="'+op.imagen(['roman','gotic','naveR','naveG'][i+2*inside])+'">'
 if(tab===1){
 ;[left,z].forEach((el,i)=>el.innerHTML=img(i)+'<h2>'+names[i]+'</h2>'+(inside?['Sigue la curva continua del techo. ¿Qué zonas quedan en sombra?','Sigue los nervios que se cruzan sobre la nave. ¿Dónde entra la luz?']:['Busca los pequeños huecos y los arcos redondos.','Localiza el rosetón y los apoyos que sobresalen de los muros.'])[i])
 btn(h,inside?'Ver exteriores':'Ver interiores',()=>inside=1-inside);return}
 if(tab===2){
 let q=quiz[s.q];left.innerHTML=img(s.q===2?0:1)
 if(s.ok.length<2){z.innerHTML='<h2>Faltan planos por aprobar</h2>Completa los dos encargos del taller.';btn(z,'Ir al taller',()=>tab=0);return}
 if(!q){z.innerHTML='<h2>Maestría de cantería</h2>Ya sabes leer las piedras. '+(op.completo()?'¡Concha recuperada!':'Continúa en Peregrinación para conseguir la concha.')+'';btn(z,'Practicar de nuevo',()=>s.q=0);return}
 z.innerHTML='<small>PRUEBA '+(1+s.q)+' / 3</small><h2>'+q[0]+'</h2>'
 ;[0,1].forEach(i=>btn(z,q[i+1],()=>{if(i!==q[3])msg=q[4];else if(++s.q===3&&!s.aprobado){s.aprobado=true;op.resolver?.('canteria')}}))
 z.insertAdjacentHTML('beforeend','<p role="status">'+msg+'</p>');return}
 left.innerHTML=plano()+'<small>FACHADA · CUBIERTA EN ESQUEMA</small>'
 z.innerHTML='<nav></nav>'
 names.forEach((x,i)=>btn(z.firstChild,(s.ok.includes(i)?'✓ ':'')+x,()=>t=i,i===t))
 z.insertAdjacentHTML('beforeend','<p>'+['Siglos XI y XII · Levanta una iglesia de muros gruesos, luz tenue y curvas redondas.','Desde el siglo XII en Europa · Eleva la nave y abre grandes ventanas de colores.'][t]+'</p>')
 rows.forEach(([x,a,b],i)=>{let row=document.createElement('div');row.innerHTML='<b>'+x+'</b>';z.append(row);[a,b].forEach((v,j)=>btn(row,v,()=>{s.plan[i]=j;msg=rows[i][3+j]},s.plan[i]===j))})
 z.insertAdjacentHTML('beforeend','<p role="status">'+(msg||'Elige una pieza por fila. Puedes mezclar estilos y observar los cambios.')+'</p>')
 btn(z,'Comprobar plano',()=>{let i=s.plan.findIndex((x,k)=>x!==goal[t][k]);if(i>=0)msg=rows[i][0]+' · '+rows[i][3+goal[t][i]];else{if(!s.ok.includes(t))s.ok.push(t);msg='¡Plano aprobado! '+(s.ok.length===2?'Ya puedes emitir tu dictamen.':'Prueba el otro estilo.')}})
 if(s.ok.length===2)btn(z,'Emitir dictamen',()=>tab=2)
 }
 return {abrir(){draw();d.showModal()},desmontar(){d.remove()}}
}
S.Canteria=Canteria;
})(typeof globalThis!=='undefined'?globalThis:this)
