function volverLinea(){
  const control=document.createElement('a')
  control.className='volver-experiencia'
  control.href='#inicio'
  control.textContent='← Volver a la línea del tiempo'
  const destino=document.querySelector('.escena-materia main')||main
  destino.append(control)
  return control
}
function ruta({done,complete,home,mesas}) {
  function picture(parent,stop){
    const pic=element(parent,'div','')
    pic.className='scene scene'+stop.imagen
    if(stop.inicio==='cafe')pic.className='scene coffee'
  }
  function focusPage(){
    main.focus({preventScroll:true})
    window.scrollTo(0,0)
  }
  function timeline(){
    const tablet=element(main,'div','')
    tablet.className='tablet'
    const bar=element(tablet,'div','')
    bar.className='status'
    element(bar,'span','4.º ESO  /  1.er trimestre')
    const clock=element(bar,'time','')
    function tick(){
      clock.textContent=new Date().toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})
      if(clock.isConnected)setTimeout(tick,15000)
    }
    tick()
    element(tablet,'h1','Filosofía en el tiempo')
    const dock=element(tablet,'div','')
    dock.className='dock'
    const essay=element(dock,'a','Reflexión')
    essay.href='#reflexion'
    element(dock,'a','Practicar examen →').href='#examen'
    const line=element(tablet,'nav','')
    line.className='timeline'
    line.setAttribute('aria-label','Elige una época o un caso actual')
    for(const stop of paradas){
      const link=element(line,'a','')
      link.href='#'+stop.inicio
      const ok=stop.inicio==='cafe'?mesas.every(m=>done.has(m.inicio)):done.has(stop.inicio)
      element(link,'strong',(ok?'✓ ':'')+stop.fecha)
      picture(link,stop)
      element(link,'b',stop.titulo+'\u00a0→')
    }
    focusPage()
  }
  function page(stop,label){
    main.replaceChildren()
    volverLinea()
    const apuntes=stop.inicio?bloqueApuntes(stop.inicio):null
    if(apuntes)main.append(apuntes)
    const card=element(main,'article','')
    picture(card,stop)
    const panel=element(card,'div','')
    element(panel,'small',label)
    element(panel,'h2',stop.titulo)
    focusPage()
    return panel
  }
  function finish(stop,score){
    complete(stop.inicio)
    const panel=page(stop,'REPASO COMPLETADO')
    element(panel,'p',score+' de '+stop.retos.length+' aciertos en la primera elección.')
    element(panel,'p',stop.nota)
    element(panel,'button','Repetir los retos',()=>challenge(stop))
    element(panel,'button','Volver a la línea del tiempo',()=>location.hash='inicio').className='gold'
  }
  function write(panel,prompt,criteria,model,action){
    const label=element(panel,'label',prompt)
    const field=element(label,'textarea','')
    field.placeholder='Escribe aquí. El borrador dura hasta salir de esta actividad.'
    const review=element(panel,'button','Revisar mi argumento',()=>{
      review.remove()
      element(panel,'p','Autoevaluación · Marca lo que has incluido.')
      for(const item of criteria){
        const check=element(panel,'label','')
        check.className='rubrica'
        element(check,'input','').type='checkbox'
        check.append(' '+item)
      }
      element(panel,'p',model)
      element(panel,'button','Terminar',action).className='gold'
    })
  }
  function vote(stop,score){
    const panel=page(stop,'DECISIÓN PERSONAL')
    element(panel,'p',stop.decision.pregunta)
    for(const [option,result] of stop.decision.opciones){
      element(panel,'button',option,()=>{
        const reply=page(stop,'TU VOTO')
        element(reply,'b',option)
        write(reply,result,['He usado datos.','He explicado dos valores.','He respondido a la objeción.'],'Tu postura es libre. Comprueba que has explicado qué harías y por qué.',()=>finish(stop,score))
      })
    }
  }
  function challenge(stop,index=0,ronda=new Retos(stop.retos.map((_,j)=>String(j)))){
    const [question,answers,right,why]=stop.retos[index]
    const panel=page(stop,'RETO '+(index+1)+' / '+stop.retos.length)
    element(panel,'p',question)
    answers.forEach((answer,i)=>element(panel,'button',answer,()=>{
      panel.querySelectorAll('button').forEach((btn,j)=>{
        btn.disabled=true
        if(j===right)btn.className='correct'
        else if(j===i)btn.className='miss'
      })
      const hit=ronda.corregir(String(index),i,right)
      const score=ronda.aciertos
      const feedback=element(panel,'p',(hit?'¡Bien! ':'Revisa la opción en verde. ')+why)
      feedback.setAttribute('role','status')
      const next=element(panel,'button',index+1<stop.retos.length?'Siguiente reto →':stop.decision?'Votar en el consejo →':'Ver resumen →',()=>{
        if(index+1<stop.retos.length)challenge(stop,index+1,ronda)
        else if(stop.decision)vote(stop,score)
        else finish(stop,score)
      })
      next.className='gold'
      next.focus({preventScroll:true})
      feedback.scrollIntoView({block:'nearest'})
    }))
  }
  function render(){
    const id=location.hash.slice(1)
    const stop=paradas.find(s=>s.inicio===id)
    const inside=stop||id==='reflexion'||id==='examen'
    document.querySelector('.escena-materia').classList.toggle('mapa',!inside)
    main.replaceChildren()
    if(!inside)return timeline()
    if(id==='examen'){volverLinea();return examen()}
    if(id==='cafe')return home()
    if(stop)return challenge(stop)
    const panel=page({inicio:'examen',imagen:1,titulo:'¿Más ciencia, más justicia?'},'REFLEXIÓN · 2 PUNTOS')
    write(panel,'¿El progreso científico y tecnológico nos convierte necesariamente en una sociedad más justa? Escribe de 8 a 12 líneas en tu cuaderno o ensaya aquí.',[
      'Tesis clara (0,50)','Dos razones distintas y explicadas (0,75)','Objeción y respuesta (0,50)','Expresión filosófica (0,25)'
    ],'Una posible objeción es que los avances médicos salvan vidas. ¿Basta con disponer de un tratamiento si solo algunos pueden acceder a él?',()=>location.hash='inicio')
  }
  window.addEventListener('hashchange',render)
  render()
}
