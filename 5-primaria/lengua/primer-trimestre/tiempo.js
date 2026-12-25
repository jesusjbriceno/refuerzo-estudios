function Len5NoPersonales(v){
 const raiz=v.slice(0,-2), ar=v.endsWith('ar')
 return [v,raiz+(ar?'ando':'iendo'),v==='escribir'?'escrito':raiz+(ar?'ado':'ido')]
}
function Len5Tiempo(c,estado){
 const ramas=['Personales','No personales','Simples y compuestas','Viaje temporal']
 const grupos=[['Infinitivo',Len5Verbos],['Sujeto',['Yo','Tú','Ella','Nosotros','Vosotras','Ellos']],['Tiempo',Len5Tiempos],['Relato',Len5Viajes.map(x=>x[0])],['Protagonistas',['Vera','Vera y Leo']],['Momento',['Ayer','Hoy','Mañana']]]
 const haber=['he has ha hemos habéis han','había habías había habíamos habíais habían','habré habrás habrá habremos habréis habrán']
 const q=s=>c.querySelector(s)
 const valores=estado.valores??=[0,0,0,0,0,0]
 c.innerHTML='<div class="lmodos">'+ramas.map(x=>'<button>'+x+'</button>').join('')+'</div><div class="lcontroles"></div><div class="lresultado" role="status"></div><button class="lsig">Probar los retos</button>'
 function mostrar(k){
   estado.rama=k
   c.querySelectorAll('.lmodos button').forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
   const controles=q('.lcontroles');controles.replaceChildren()
   function resultado(){
     const [a,p,t,h,s,m]=valores,v=Len5Verbos[a],pers=p%3,num=Math.floor(p/3)
     const [inf,ger,part]=Len5NoPersonales(v)
     const simple=Len5Forma(v,t,pers,num).forma
     const sujeto=grupos[1][1][p]
     let html
     if(k===0)html='<strong>'+sujeto+' '+simple+'</strong><p>'+['Primera','Segunda','Tercera'][pers]+' persona del '+(num?'plural':'singular')+' · '+Len5Tiempos[t]+' de indicativo.</p>Cambia el sujeto. ¿Qué ocurre con la terminación?'
     if(k===1)html='<p>Infinitivo · <b>'+inf+'</b></p><p>Gerundio · <b>'+ger+'</b></p><p>Participio · <b>'+part+'</b></p>Quiero '+inf+'. Estoy '+ger+'. Ya he '+part+'.'+(a===8?' El participio de escribir es irregular.':'')
     if(k===2){
       const u=estado.aux??0,aux=haber[u].split(' ')[p],tiempo=[0,1,3][u]
       html='<b>'+Len5Tiempos[tiempo]+'</b><p>'+sujeto+' '+Len5Forma(v,tiempo,pers,num).forma+'</p><b>'+['Pretérito perfecto compuesto','Pretérito pluscuamperfecto','Futuro compuesto'][u]+'</b><p>'+sujeto+' <mark>'+aux+'</mark> '+part+'</p>El auxiliar aparece resaltado. Cambia el sujeto y observa qué palabra permanece igual.'
     }
     if(k===3){
       const viaje=Len5Viajes[h],personaje=grupos[4][1][s]
       const versiones=['Ayer','Hoy','Mañana'].map((dia,j)=>{
         const verbo=r=>Len5Forma(viaje[r],[2,0,3][j],2,s).forma
         return dia+' '+personaje+' '+verbo(1)+viaje[2]+', '+verbo(3)+viaje[4]+' y '+verbo(5)+viaje[6]+'.'
       })
       estado.semilla=versiones[m]
       html='<strong>'+versiones[m]+'</strong><hr>Compara con otra época<p>'+versiones[(m+1)%3]+'</p>¿Qué palabras cambian y cuáles conservan el orden del viaje?'
     }
     q('.lresultado').innerHTML=html
   }
   for(const j of [[0,1,2],[0],[0,1,2],[3,4,5]][k]){
     const [nombre,ops]=grupos[j],l=document.createElement('label'),select=document.createElement('select')
     const comparar=j===2&&k===2
     l.textContent=comparar?'Tiempo del auxiliar haber':nombre
     for(const op of comparar?['Presente','Imperfecto','Futuro']:ops)select.add(new Option(op))
     select.selectedIndex=comparar?(estado.aux??0):valores[j]
     select.onchange=()=>{if(comparar)estado.aux=select.selectedIndex;else valores[j]=select.selectedIndex;resultado()}
     l.append(select);controles.append(l)
   }
   resultado()
 }
 c.querySelectorAll('.lmodos button').forEach((b,j)=>b.onclick=()=>mostrar(j))
 mostrar(estado.rama??0)
}
function Len5Vivero(c,estado){
 const q=s=>c.querySelector(s),cultivo=estado.cultivo??=new Set()
 c.innerHTML='<label>Elige una semilla<select>'+Len5Semillas.map(x=>'<option>'+x[0]+'</option>').join('')+'</select></label><div class="lplanta"></div><div class="lcosecha"></div><button class="lsig">Probar los retos</button>'
 const sel=q('select'),panel=q('.lplanta')
 sel.selectedIndex=estado.planta??0
 function sembrar(){
   const i=estado.planta=sel.selectedIndex,[base,tipo,pre,raiz,fin,def,frase]=Len5Semillas[i]
   const verbo=pre+raiz+fin
   panel.innerHTML='<p><b>'+base+'</b> · '+tipo+'</p><p>'+frase+'</p><div class="lfases" aria-label="Etapas del crecimiento"></div><div class="lpiezas"></div><p role="status"></p>'
   const piezas=q('.lpiezas'),fases=q('.lfases'),msg=q('[role=status]')
   function fase(n){
     fases.style.backgroundPosition=n*100/3+'% 65%'
     fases.setAttribute('role','img');fases.setAttribute('aria-label',['Brote','Tallo','Capullo','Flor'][n])
     piezas.replaceChildren()
     if(n===3){
       cultivo.add(i)
       piezas.innerHTML='<div class="lresultado"><strong>'+(pre?'<mark>'+pre+'</mark>':'')+raiz+'<mark>'+fin+'</mark></strong><p>'+def+'</p>'+frase.replace('___',verbo)+'</div><button class="lsiguiente">Otra semilla</button>'
       q('.lsiguiente').onclick=()=>{sel.selectedIndex=(i+1)%Len5Semillas.length;sembrar();sel.focus()}
       msg.textContent=base==='dulce'?'En dulz- cambia la c de dulce por z.':pre==='em'?'Ante b o p se escribe m.':'Compara '+base+' con '+verbo+'. ¿Qué letras se conservan?'
       q('.lcosecha').textContent='Tu jardín · '+Array.from(cultivo,j=>Len5Semillas[j].slice(2,5).join('')).join(' · ')
       return
     }
     const clave=[raiz,pre,fin][n]
     const opciones=[Array.from(new Set([raiz,Len5Semillas[(i+2)%12][3],Len5Semillas[(i+5)%12][3]])).sort(),['','a','en','em'],['ar','ear','ecer','izar']][n]
     const h=document.createElement('h4')
     h.textContent=['Elige la parte de la base que usaremos.','¿Qué va delante de '+raiz+'-?','Completa '+pre+raiz+'…'][n]
     h.tabIndex=-1;piezas.append(h);msg.textContent=''
     for(const op of opciones){
       const b=document.createElement('button');b.textContent=op||'Sin prefijo'
       b.onclick=()=>{
         if(op!==clave){msg.textContent=['Busca la pieza que más se parece a '+base+'.','Prueba a pronunciar el verbo. '+(pre?'Empieza por '+pre[0]+'.':'Empieza directamente por '+raiz+'-.'),'Busca la terminación que da este significado: '+def][n];return}
         fase(n+1);(q('.lpiezas h4')||q('.lsiguiente')).focus()
       };piezas.append(b)
     }
   }
   fase(0)
 }
 sel.onchange=sembrar;sembrar();if(cultivo.size)q('.lcosecha').textContent='Tu jardín · '+Array.from(cultivo,j=>Len5Semillas[j].slice(2,5).join('')).join(' · ')
}

