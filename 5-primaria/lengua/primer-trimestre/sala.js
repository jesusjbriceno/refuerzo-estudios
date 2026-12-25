Materia.iniciar = function(escenario, contexto) {
  const box = escenario.querySelector('.len5')
  function mostrar(html, foco='h2') {
    box.innerHTML=html
    if(foco) box.querySelector(foco).focus()
  }
  const memoria={}
  const figura=(n,clase='lobj')=>'<i aria-hidden="true" class="'+clase+'" style="background-position:'+((n%4)*100/3)+'% '+(n>3?100:0)+'%"></i>'
  function repaso(k){
    const salir=()=>{sala(k?undefined:3);if(k)box.querySelectorAll('.lrepaso button')[k-1].focus()}
    function abrir(u,j){
      const volver=()=>repaso(4),ok=id=>contexto.marcarAprobada(id)
      if(!u&&j===5) Len5Comic(box,volver,ok)
      else if(!u&&j===6) Len5Radio(box,volver,ok)
      else if(u===1&&j<2) Len5UnidadDos(box,j,volver,ok)
      else Len5Maquina(box,j,figura,volver,ok,[Len5Talleres,Len5Pueblo,Len5Bosque][u][j])
      box.querySelector('.lsala').textContent='Diccionario'
    }
    Len5Repaso(box,k,memoria,salir,abrir,figura)
  }
  function extra(k){
    if(!k)return repaso(0)
    Len5Camara(box,memoria,figura,()=>sala(4))
  }

  function sala(i) {
    mostrar(`<div class="lmap"><div class="lsaludo">Soy Tilo. ¿Qué libro abrimos?</div>
    <div class="lave" aria-hidden="true"></div>
    ${Len5Libros.map((l,j)=>`<button style="left:${33+j*23.5}%" aria-label="${l.titulo}"><span>${['El mañana','Los recuerdos','El bosque'][j]}</span></button>`).join('')}<button class="lextra">${figura(0)}Mesa del escritor</button><button class="lextra">${figura(1)}Cámara secreta</button></div>`,i==null?null:'button:nth-of-type('+(i+1)+')')
    box.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>j===0?ciudad():j===1?pueblo():j===2?claro():extra(j-3))
    const nav=document.createElement('nav')
    nav.className='lrepaso'
    nav.setAttribute('aria-label','Repaso libre')
    Len5Espacios.slice(1).forEach((nombre,i)=>{
      const b=document.createElement('button')
      b.innerHTML='<span class="lpaisaje lr'+(i+1)+'"></span>'+nombre
      b.onclick=()=>repaso(i+1)
      nav.append(b)
    })
    box.append(nav)
  }
  function ciudad(foco=0){
    mostrar(`<div class="lpage lm"><article><button class="lsala">Los tres libros</button><h2>La ciudad del mañana</h2><div class="lpaisaje manana"></div><button class="llectura">Leer «El último tejado»</button></article><section><h3>Talleres de la unidad 1</h3>${Len5Talleres.map(t=>'<button class="lentrada"><span class="lpaisaje '+t.fondo+'"></span>'+t.titulo+'</button>').join('')}</section></div>`,foco?'.lentrada:nth-of-type('+foco+')':'.llectura')
    box.querySelector('.lsala').onclick=()=>sala(0)
    box.querySelector('.llectura').onclick=()=>leer(0)
    box.querySelectorAll('.lentrada').forEach((b,j)=>b.onclick=()=>{const volver=()=>ciudad(j+1),ok=id=>contexto.marcarAprobada(id)
      if(j===5)return Len5Comic(box,volver,ok)
      if(j===6)return Len5Radio(box,volver,ok)
      Len5Maquina(box,j,figura,volver,ok)
    })
  }

  function pueblo(foco=0){
    mostrar(`<div class="lpage lm"><article><button class="lsala">Los tres libros</button><h2>La plaza de la estación</h2><div class="lpaisaje recuerdos"></div><button class="llectura">Leer «El billete de ida»</button></article><section><h3>Talleres de la unidad 2</h3>${Len5Pueblo.map(t=>'<button class="lentrada"><span class="lpaisaje '+t.fondo+'"></span>'+t.titulo+'</button>').join('')}</section></div>`,foco?'.lentrada:nth-of-type('+foco+')':'.llectura')
    box.querySelector('.lsala').onclick=()=>sala(1)
    box.querySelector('.llectura').onclick=()=>leer(1)
    box.querySelectorAll('.lentrada').forEach((b,j)=>b.onclick=()=>{
      const taller=Len5Pueblo[j],volver=()=>pueblo(j+1),ok=id=>contexto.marcarAprobada(id)
      if(taller.experimento)return Len5Maquina(box,j,figura,volver,ok,taller)
      Len5UnidadDos(box,j,volver,ok)
    })
  }

  function claro(foco=0){
    mostrar(`<div class="lpage lm"><article><button class="lsala">Los tres libros</button><h2>El claro del bosque</h2><div class="lpaisaje bosque"></div><button class="llectura">Leer «El eco de la fuente»</button></article><section><h3>Talleres de la unidad 3</h3>${Len5Bosque.map(t=>'<button class="lentrada"><span class="lpaisaje '+t.fondo+'"></span>'+t.titulo+'</button>').join('')}</section></div>`,foco?'.lentrada:nth-of-type('+foco+')':'.llectura')
    box.querySelector('.lsala').onclick=()=>sala(2)
    box.querySelector('.llectura').onclick=()=>leer(2)
    box.querySelectorAll('.lentrada').forEach((b,j)=>b.onclick=()=>Len5Maquina(box,j,figura,()=>claro(j+1),id=>contexto.marcarAprobada(id),Len5Bosque[j]))
  }

  function leer(i){
    const l=Len5Libros[i]
    Len5Lector(box,l,Len5Guias[l.id],figura,()=>sala(i),()=>contexto.marcarAprobada(l.id))
  }
  sala()
}
