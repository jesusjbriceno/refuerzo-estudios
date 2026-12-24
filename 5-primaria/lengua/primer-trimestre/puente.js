function Len5Puente(c,estado){
 const tipos=['Diptongo','Hiato','Triptongo']
 const limpio=s=>s.normalize('NFD').replace(/\u0301/g,'').normalize('NFC')
 const duende=v=>{
   const i='aeiou'.indexOf(limpio(v.toLowerCase()).replace('y','i'))
   return '<span class="lduende"><i aria-hidden="true" style="background-position:'+i*25+'% center"></i>'+v.toUpperCase()+'</span>'
 }
 estado.indices??=[0,0,0,0,0,0]
 estado.orden??=Len5Encuentros.map((_,j)=>j)
 if(!estado.barajado){
   for(let j=estado.orden.length-1;j>0;j--){
     const r=Math.floor(Math.random()*(j+1))
     ;[estado.orden[j],estado.orden[r]]=[estado.orden[r],estado.orden[j]]
   }
   estado.barajado=true
 }
 Len5MapaRuta(c,Len5Paradas,(zona,panel)=>{
   const q=s=>panel.querySelector(s)
   if(!zona){
     panel.innerHTML='<p>Pulsa una vocal. Di su nombre despacio y observa cuánto abres la boca.</p><div class="lgrupo"></div><p role="status"></p><button class="lempezar">Ir al puente</button>'
     for(const v of 'aeiou'){
       const b=document.createElement('button');b.innerHTML=duende(v)
       b.onclick=()=>{
         const abierta='aeo'.includes(v)
         q('[role=status]').textContent=v.toUpperCase()+' es una vocal '+(abierta?'abierta, como en ':'cerrada, como en ')+({a:'ala',e:'eco',i:'isla',o:'oso',u:'uva'})[v]+'. '+(abierta?'Dos abiertas se separan.':'Si esta vocal es tónica junto a una abierta, forma hiato y lleva tilde.')
         panel.querySelectorAll('.lgrupo button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
       }
       q('.lgrupo').append(b)
     }
     q('.lgrupo button').click()
     q('.lempezar').onclick=()=>c.closest('.lpage').querySelectorAll('.lruta button')[1].click()
     return
   }
   const banco=zona===5?estado.orden.map(i=>Len5Encuentros[i]):Len5Encuentros.filter(([s,t,g,tipo])=>zona===3||tipo===[0,0,1,0,2][zona])
   const [s,ton,grupo,tipo,regla]=banco[estado.indices[zona]],palabra=s.replaceAll('-',''),base=limpio(palabra)
   const partes=s.split('-'),correctos=new Set()
   let suma=0
   for(const p of partes.slice(0,-1)){suma+=p.length;correctos.add(suma)}
   const cortes=new Set()
   panel.innerHTML='<div class="lgrupo">'+[...grupo].map(duende).join('')+'</div><h4 tabindex="-1">'+palabra+' · '+(estado.indices[zona]+1)+' de '+banco.length+'</h4><div class="ltablones"></div><div class="lpasov"></div><p role="status"></p><button class="lotrav">Otra palabra</button>'
   const tarea=q('.lpasov'),msg=q('[role=status]'),tablas=q('.ltablones')
   function pintar(fuerte=false){
     const sil=[...palabra].map((v,j)=>(cortes.has(j)?'|':'')+v).join('').split('|')
     tablas.innerHTML=sil.map((x,j)=>'<span>'+(fuerte&&j===ton?'<mark>'+x+'</mark>':x)+'</span>').join('')
     tablas.setAttribute('aria-label',sil.join(' · '))
   }
   function opciones(enunciado,ops,clave,pista,siguiente){
     tarea.innerHTML='<p tabindex="-1">'+enunciado+'</p>';msg.textContent=''
     ops.forEach((v,j)=>{
       const b=document.createElement('button');b.textContent=v
       b.onclick=()=>{if(j!==clave){msg.textContent=pista;return} siguiente()}
       tarea.append(b)
     })
     tarea.firstChild.focus()
   }
   function resuelto(){
     q('h4').textContent=palabra;q('.lgrupo').innerHTML=[...grupo].map(duende).join('');pintar(true);tarea.innerHTML='<div class="lresultado" tabindex="-1"><b>'+s+' · '+tipos[tipo]+'</b><p>'+regla+'</p></div>'
     msg.textContent='¡Has cruzado el puente!';tarea.firstChild.focus()
   }
   function tilde(){
     pintar(true)
     const opcionesTilde=[base]
     for(let j=0;j<base.length;j++)if(/[aeiou]/i.test(base[j]))opcionesTilde.push((base.slice(0,j+1)+'\u0301'+base.slice(j+1)).normalize('NFC'))
     opciones('La sílaba resaltada es la tónica. Elige la escritura correcta, con tilde o sin ella.',opcionesTilde,opcionesTilde.indexOf(palabra),regla,resuelto)
     q('h4').textContent=base+' · Sin tildes'
     tablas.querySelectorAll('span').forEach((el,j)=>{if(j===ton)el.innerHTML='<mark>'+limpio(partes[j])+'</mark>';else el.textContent=limpio(partes[j])})
     q('.lgrupo').innerHTML=[...limpio(grupo)].map(duende).join('')
   }
   function tonica(){
     opciones('¿Qué sílaba es tónica?',partes,ton,'Pronuncia la palabra sin cambiar su acento natural.',tilde)
   }
   function clasificar(){
     opciones('¿Qué forman las vocales destacadas?',tipos,tipo,'Dos en una sílaba forman diptongo. Tres juntas, triptongo. Si se separan, hay hiato.',tonica)
   }
   function iniciar(){
     pintar()
     tarea.innerHTML='<p>Marca las separaciones entre sílabas. Pulsa de nuevo para unir. Si solo hay una sílaba, comprueba sin separar.</p><div class="lcortes"></div><button class="lvalidar">Comprobar tablones</button>'
     const fila=q('.lcortes')
     for(let j=0;j<palabra.length;j++){
       fila.append(palabra[j])
       if(j===palabra.length-1)break
       const b=document.createElement('button')
       b.setAttribute('aria-label','Separación después de la letra '+(j+1)+', entre '+palabra[j]+' y '+palabra[j+1])
       b.setAttribute('aria-pressed','false');b.textContent='·'
       b.onclick=()=>{
         if(cortes.has(j+1))cortes.delete(j+1);else cortes.add(j+1)
         b.setAttribute('aria-pressed',String(cortes.has(j+1)));b.textContent=cortes.has(j+1)?'|':'·';pintar();msg.textContent=''
       }
       fila.append(b)
     }
     let intentos=0
     q('.lvalidar').onclick=()=>{
       if(cortes.size!==correctos.size||[...correctos].some(j=>!cortes.has(j))){
         msg.textContent=++intentos===1?'Cuenta los golpes de voz. Necesitas '+partes.length+(partes.length===1?' tablón.':' tablones.'):'Fíjate en esta separación y vuelve a probar: '+s+'.'
         return
       }
       clasificar()
     }
   }
   q('.lotrav').onclick=()=>{estado.indices[zona]=(estado.indices[zona]+1)%banco.length;c.querySelector('select').onchange();c.querySelector('h4').focus()}
   if(zona===3){correctos.forEach(j=>cortes.add(j));tilde()}else iniciar()
 },estado)
}


