function muestra(items,n=items.length){
  const copy=items.slice()
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy.slice(0,n)
}

async function examen(){
  const shell=element(main,'div','')
  shell.className='exam'
  let bank
  try { bank=await datosFilosofia('banco') }
  catch { shell.textContent='No se ha podido abrir el examen. Recarga la página.';return }
  if(!shell.isConnected)return
  const apuntes=bloqueApuntes('examen')
  if(apuntes)main.insertBefore(apuntes,shell)
  const verApuntes=visible=>{if(apuntes)apuntes.hidden=!visible}
  const back=document.querySelector('.volver-experiencia')
  const salir=document.querySelector('.cabecera-materia .volver')
  function intro(){
    verApuntes(true)
    shell.replaceChildren()
    element(shell,'small','FILOSOFÍA · PRIMER TRIMESTRE')
    element(shell,'h2','Ponte a prueba')
    element(shell,'p','Cinco partes de 2 puntos. Corrige el test y las parejas al instante al entregar. Después, compara tus respuestas escritas con los ejemplos y aplica la rúbrica.')
    element(shell,'button','Entrenamiento · Con apuntes',()=>run(false))
    element(shell,'button','Simulacro · 50 minutos sin apuntes',()=>run(true)).className='gold'
    element(shell,'p','Puedes moverte entre partes. Al salir se pierden las respuestas. El simulacro se entrega cuando se agota el tiempo.')
  }
  function run(timed,repeat){
    shell.replaceChildren()
    verApuntes(!timed)
    const end=Date.now()+3000000
    const clock=element(shell,'strong',timed?'50:00':'Entrenamiento')
    const tabs=element(shell,'nav','')
    const pages=[]
    const fields=[]
    const written=[]
    const names=['A · Test','B · Parejas','C · Casos','D · Dilema','E · Reflexión']
    const sections=repeat?[...new Set(repeat.map(x=>x.part))]:[0,1,2,3,4]
    function show(i){
      pages.forEach((p,j)=>{
        p.hidden=i!==j
        tabs.children[j].setAttribute('aria-pressed',String(i===j))
      })
      window.scrollTo(0,0)
    }
    for(const i of sections){
      const index=pages.length
      element(tabs,'button',names[i],()=>show(index))
      const page=element(shell,'section','')
      pages.push(page)
      element(page,'h2',names[i])
      if(i<2){
        const source=i?bank.pairs:bank.test
        const rows=repeat?repeat.filter(x=>x.part===i).map(x=>x.row):muestra(source,8)
        const terms=rows.map(r=>r[0])
        const choices=muestra([...terms,...(i&&repeat?muestra(source.map(r=>r[0]).filter(t=>!terms.includes(t)),8-terms.length):[])])
        if(i)element(page,'p','Relaciona cada definición con un término. No repitas términos.')
        rows.forEach((row,k)=>{
          const label=element(page,'label',(k+1)+'. '+(i?row[1]:row[0]))
          const select=element(label,'select','')
          element(select,'option','Elige…').value=''
          for(const option of i?choices:muestra(row[1]))element(select,'option',option)
          fields.push({part:i,row,select,correct:i?row[0]:row[1][row[2]]})
        })
        continue
      }
      function answer(prompt,model,rubric,points){
        const label=element(page,'label',prompt)
        const input=element(label,'textarea','')
        input.rows=i===4?11:5
        written.push({label,input,model,rubric,points})
      }
      if(i===2){
        element(page,'p','Identifica el problema, explica el error y propone cómo contrastar la afirmación o mejorar el razonamiento.')
        for(const [q,a] of muestra(bank.cases,3)){
          answer(q,a,['Identifico el problema','Explico el error','Propongo una comprobación o alternativa'],[2/9,2/9,2/9])
        }
      }
      if(i===3){
        const [title,facts,values,decision]=muestra(bank.dilemmas,1)[0]
        element(page,'b',title)
        answer('1. Formula dos preguntas sobre hechos comprobables.',facts,['Primera pregunta teórica','Segunda pregunta teórica'],[.25,.25])
        answer('2. Explica dos valores o derechos en tensión.',values,['Explico el primer valor','Explico el segundo','Relaciono el conflicto con el caso'],[.25,.25,.25])
        answer('3. Decide, justifica y establece un límite concreto.',decision,['Decisión clara','Justificación basada en valores','Condición concreta'],[.25,.25,.25])
      }
      if(i===4){
        const [q,hint]=muestra(bank.essays,1)[0]
        answer(q+' Escribe entre 8 y 12 líneas.',hint,['Tesis clara','Dos razones distintas y desarrolladas','Objeción y respuesta','Expresión filosófica precisa'],[.5,.75,.5,.25])
      }
    }
    show(0)
    const actions=element(shell,'div','')
    pages.forEach((p,j)=>{
      if(j+1<pages.length)element(p,'button','Siguiente parte →',()=>show(j+1))
    })
    element(actions,'button','Entregar',()=>{
      if(confirm('¿Entregar ahora? Las respuestas quedarán cerradas.'))grade()
    }).className='gold'
    let timer
    function cleanup(){
      clearInterval(timer)
      verApuntes(true)
      window.removeEventListener('hashchange',cleanup)
      window.removeEventListener('beforeunload',warn)
      back?.removeEventListener('click',leave)
      salir?.removeEventListener('click',leave)
    }
    function warn(e){e.preventDefault();e.returnValue=true}
    function leave(e){if(!confirm('¿Salir y descartar este intento?'))e.preventDefault()}
    back?.addEventListener('click',leave)
    salir?.addEventListener('click',leave)
    window.addEventListener('beforeunload',warn)
    window.addEventListener('hashchange',cleanup)
    if(timed)timer=setInterval(()=>{
      const left=Math.max(0,Math.ceil((end-Date.now())/1000))
      clock.textContent=[Math.floor(left/60),left%60].map(n=>String(n).padStart(2,'0')).join(':')
      if(!left)grade()
    },250)
    function grade(){
      cleanup()
      tabs.remove()
      actions.remove()
      pages.forEach(p=>{p.hidden=false;p.querySelector('button')?.remove()})
      const errors=[]
      for(const field of fields){
        const {select,correct,row,part}=field
        select.disabled=true
        const hit=select.value===correct
        if(!hit)errors.push(field)
        element(select.parentNode,'p',(hit?'✓ ':'Solución · ')+correct+(part?'':' — '+row[3])).className=hit?'hit':'missed'
      }
      const hits=fields.length-errors.length
      clock.textContent=repeat?hits+' de '+fields.length+' aciertos':'Corrección automática · '+(hits/4).toFixed(2)+' / 4'
      const summary=element(shell,'div','')
      clock.after(summary)
      if(errors.length)element(summary,'button','Repasar '+errors.length+' fallos',()=>{run(false,errors);window.scrollTo(0,0)})
      element(summary,'button','Nuevo intento',intro)
      const score=element(summary,'p','')
      const checks=[]
      function update(){
        const total=checks.reduce((sum,[box,w])=>sum+(box.checked?w:0),0)
        if(!repeat)score.textContent='Autoevaluación C–E · '+total.toFixed(2)+' / 6. Nota orientativa con tus marcas · '+(hits/4+total).toFixed(2)+' / 10.'
      }
      if(!repeat)element(summary,'p','Revisa C, D y E y marca lo que hayas conseguido. En C los tres casos pesan lo mismo. La rúbrica es orientativa.')
      for(const {label,input,model,rubric,points} of written){
        input.readOnly=true
        const box=document.createElement('div')
        label.after(box)
        element(box,'p','Para comparar · '+model)
        rubric.forEach((text,j)=>{
          const item=element(box,'label','')
          item.className='rubrica'
          const check=element(item,'input','')
          check.type='checkbox'
          check.disabled=!input.value.trim()
          check.onchange=update
          checks.push([check,points[j]])
          item.append(' '+text)
        })
      }
      update()
      window.scrollTo(0,0)
    }
  }
  intro()
}
