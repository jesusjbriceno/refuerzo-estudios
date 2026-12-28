function Len5Ilustracion(i){
 const d=document.createElement('div')
 d.className='lmural'
 d.setAttribute('role','img');d.setAttribute('aria-label',Len5Leyendas[i].alt)
 d.style.backgroundImage='url('+Len5Laminas+')'
 d.style.backgroundPosition=(i%2*100)+'% '+(i>1?100:0)+'%'
 return d
}
function Len5Cueva(c,estado){
 Len5MapaRuta(c,Len5Leyendas.map(l=>[l.titulo,l.x,l.y]),(i,p)=>{
   const l=Len5Leyendas[i]
   p.innerHTML='<small>Leyenda original de la biblioteca</small><h4>'+l.titulo+'</h4>'+l.texto.map(t=>'<p>'+t+'</p>').join('')+
   '<details><summary>¿Qué podría suceder y qué es mágico?</summary><p><b>Posible.</b> '+l.tierra+'</p><p><b>Fantástico.</b> '+l.magia+'</p></details><strong>'+l.pregunta+'</strong><details><summary>Pista de Tilo</summary>'+l.pista+'</details><details><summary>Comparar mi respuesta</summary>'+l.respuesta+'</details><div class="lresultado"><b>Cuéntalo en voz alta</b><p>'+l.oral+'</p></div><button class="linventar">Crear mi leyenda</button>'
   p.querySelector('h4').after(Len5Ilustracion(i))
   p.querySelector('.linventar').onclick=()=>{
     if(!estado.ficha)estado.imagen=i
     c.closest('.lpage').querySelectorAll('nav button')[3].click()
   }
 },estado)
}
function Len5Boceto(indices){
 const [l,p,o,s,f,d]=indices.map((v,j)=>Len5Opciones[j][v+1])
 const origen=['una brasa','una gota azul','una nota de música'][indices[3]]
 const prodigio=['cruzó el cielo dejando una raya de luz. Desde entonces, algunas noches vemos estrellas fugaces','rodó por la ladera y abrió un manantial que todavía cae en forma de cascada','se escondió entre las ramas. Desde entonces las hojas susurran cuando corre el aire','se dividió en cinco chispas que alumbran el puente al anochecer'][indices[4]]
 const cierre=[p+' guardó el secreto hasta que pudo confiárselo a alguien más joven.',p+' lo contó en la plaza. Cada año el pueblo representa aquella noche.',p+' grabó una señal en una piedra. Dicen que todavía se puede encontrar.'][indices[5]]
 return 'Cuentan en '+l+' que, una noche sin luna, '+p+' encontró '+o+' al pie de un árbol. Al tocarla, '+s+'.\n\nDel interior del objeto salió '+origen+' que '+prodigio+'.\n\n'+cierre
}
function Len5EditorLeyenda(c,estado){
 const q=s=>c.querySelector(s)
 const ficha=estado.ficha??={indices:[0,0,0,0,estado.imagen??estado.zona??0,0],titulo:'',texto:'',checks:[false,false,false]}
 c.innerHTML='<p>Inventa una explicación fantástica para algo que puedas ver u oír. Usa personajes inventados. Descarga tu historia antes de salir de la cueva.</p><div class="lruedas"></div><div class="lidea"></div><details><summary>Ver propuesta de partida</summary><p class="lboceto"></p></details><button class="lusar">Añadir propuesta al borrador</button><label>Título<input class="ltitulo" maxlength="64" placeholder="Mi leyenda"></label><label>Mi versión<textarea rows="9" maxlength="1800"></textarea></label><p class="lcuenta"></p><small>Revisa tu historia antes de descargarla.</small>'+['¿Se reconoce el lugar?','¿Se entiende cómo surge el fenómeno?','¿Se distingue qué podría ocurrir de lo que es mágico?'].map(t=>'<label><input type="checkbox"> '+t+'</label>').join('')+'<button class="lguardar">Descargar página PNG</button><p role="status"></p><button class="lsig">Practicar desde el principio</button>'
 const area=q('textarea'),titulo=q('.ltitulo'),msg=q('[role=status]'),boton=q('.lguardar')
 const checks=c.querySelectorAll('input[type=checkbox]')
 function propuesta(){
   q('.lidea').replaceChildren(Len5Ilustracion(ficha.indices[4]))
   q('.lboceto').textContent=Len5Boceto(ficha.indices)
 }
 Len5Opciones.forEach(([texto,...ops],j)=>{
   const lab=document.createElement('label'),sel=document.createElement('select')
   lab.textContent=texto;ops.forEach(x=>sel.add(new Option(x)))
   sel.selectedIndex=ficha.indices[j]
   sel.onchange=()=>{ficha.indices[j]=sel.selectedIndex;propuesta();msg.textContent='Propuesta actualizada. Tu texto sigue igual.'}
   lab.append(sel);q('.lruedas').append(lab)
 })
 propuesta()
 titulo.value=ficha.titulo;area.value=ficha.texto
 checks.forEach((b,j)=>{b.checked=ficha.checks[j];b.onchange=()=>ficha.checks[j]=b.checked})
 function revisar(cambio){
   ficha.titulo=titulo.value;ficha.texto=area.value
   q('.lcuenta').textContent=area.value.length+' / 1800 caracteres'
   boton.disabled=!area.value.trim();msg.textContent=''
   if(cambio)checks.forEach((b,j)=>{b.checked=ficha.checks[j]=false})
 }
 titulo.oninput=area.oninput=()=>revisar(true);revisar(false)
 q('.lusar').onclick=()=>{
   const texto=(area.value.trim()?area.value+'\n\n':'')+q('.lboceto').textContent
   if(texto.length>1800){msg.textContent='No hay espacio suficiente. Tu borrador se mantiene intacto.';return}
   area.value=texto;revisar(true);area.focus()
 }
 boton.onclick=async()=>{
   const nombre=titulo.value.trim()||'Mi leyenda',contenido=area.value.trim(),indice=ficha.indices[4]
   const im=new Image()
   try{
     await new Promise((ok,fail)=>{im.onload=ok;im.onerror=fail;im.src=Len5Laminas})
     if(!boton.isConnected)return
     const lienzo=document.createElement('canvas'),x=lienzo.getContext('2d')
     const lineas=[]
     function escribir(texto,fuente,alto,color){
       x.font=fuente
       for(const parrafo of texto.split(/\n+/)){
         let linea=''
         for(const palabra of parrafo.trim().split(/\s+/)){
           let s=(linea+' '+palabra).trim()
           if(linea&&x.measureText(s).width>1000){lineas.push([linea,fuente,alto,color]);s=palabra}
           linea=''
           for(const letra of s){
             if(x.measureText(linea+letra).width>1000){lineas.push([linea,fuente,alto,color]);linea=''}
             linea+=letra
           }
         }
         lineas.push([linea,fuente,alto,color],['',fuente,20,color])
       }
     }
     escribir(nombre,'bold 54px Georgia',70,'#154b46')
     escribir(contenido,'36px Georgia',52,'#31233e')
     const alto=750+lineas.reduce((a,l)=>a+l[2],0)
     const escala=Math.min(1,14000/alto)
     lienzo.width=Math.ceil(1200*escala);lienzo.height=Math.ceil(alto*escala);x.scale(escala,escala)
     x.fillStyle='#fff4d8';x.fillRect(0,0,1200,alto);x.strokeStyle='#a36824';x.lineWidth=4;x.strokeRect(28,28,1144,alto-56)
     const w=im.width/2,h=im.height/2
     x.drawImage(im,indice%2*w+2,Math.floor(indice/2)*h+2,w-4,h-4,80,74,1040,585)
     let y=674
     for(const [t,font,paso,color] of lineas){y+=paso;x.font=font;x.fillStyle=color;x.fillText(t,100,y)}
     const a=document.createElement('a');a.href=lienzo.toDataURL('image/png')
     if(!a.href.startsWith('data:image/png'))throw Error()
     a.download='mi-leyenda.png';a.click();msg.textContent='Página preparada. Comprueba las descargas del navegador.'
   }catch{msg.textContent='No se pudo preparar la página. Conserva tu texto antes de salir.'}
 }
}
