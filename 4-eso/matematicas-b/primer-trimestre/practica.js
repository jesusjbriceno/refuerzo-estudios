// Cada taller conserva su nivel por identificador. El desafío tiene su propia ronda.
const levels = Array(lessons.length).fill(0)
let topic=0, round=0, mode='explore', lastKey='', solved=false
const rand=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1))
const signed=n=>n<0?' − '+Math.abs(n):' + '+n
const factor=n=>'x'+signed(n)
const game=$('game')
const message=text=>$('result').textContent=text
function action(where,text,fn){
  const button=document.createElement('button')
  button.textContent=text
  button.onclick=fn
  where.append(button)
  return button
}
function hint(text){
  $('hint').textContent=''
  $('help').onclick=()=>$('hint').textContent=text
}
function ask(text,answer,tip,success){
  $('solve').hidden=false
  $('prompt').textContent=text
  $('answer').value=''
  hint(tip)
  $('solve').onsubmit=e=>{
    e.preventDefault()
    if(solved)return
    if($('answer').valueAsNumber!==answer){
      message('Revisa este paso. '+tip)
      $('answer').select()
      return
    }
    message('¡Paso correcto!')
    success()
    if(!solved)$('answer').focus()
  }
}
const completados=()=>lessons.filter(l=>progreso.practica[l.id]?.final).length
function track(){
  const final=mode==='final', count=final?lessons.length:3, current=final?completados():levels[topic]
  $('badge').textContent=final?'Desafío final':'Entrenamiento'
  $('progress').textContent=current+' de '+count+(final?' talleres superados':' niveles superados')
  $('trail').replaceChildren()
  for(let n=0;n<count;n++){
    const span=document.createElement('span')
    const superado=final?progreso.practica[lessons[n].id]?.final:n<current
    span.className=superado?'passed':n===(final?round:current)?'active':''
    span.textContent=(superado?'✓ ':'')+(final?lessons[n].name:n+1)
    $('trail').append(span)
  }
}
function finish(text){
  if(solved)return
  solved=true
  $('solve').hidden=true
  $('actions').replaceChildren()
  $('help').hidden=true
  $('hint').textContent=''
  game.querySelectorAll('button').forEach(b=>b.disabled=true)
  const final=mode==='final'
  if(final){
    const id=lessons[round].id
    progreso.practica[id]={...progreso.practica[id],final:true}
    round=pendienteFinal()
  }
  else levels[topic]=Math.min(3,levels[topic]+1)
  const id=lessons[topic].id
  progreso.practica[id]={...progreso.practica[id],nivel:levels[topic]}
  persistir(topic)
  track()
  const end=final&&round===lessons.length
  message((end?'¡Trimestre superado! ':'¡Resuelto! ')+text)
  $('advance').hidden=false
  $('advance').textContent=end?'Nueva ronda ↻':final?'Siguiente taller →':levels[topic]===3?'Repetir nivel 3':'Subir de nivel →'
  $('advance').onclick=()=>{
    if(end)nuevaRonda()
    start()
    $('work').scrollIntoView()
  }
}
function ruffini(n,d){
  const a=d===2?-n:n, b=d===0?1:2, c=n+2
  // (x − a)(x² + bx − c)
  const coefficients=[1,b-a,-c-a*b,a*c]
  const values=[1,a,b,a*b,-c,-a*c,0]
  let step=0
  $('mission').textContent='Completa Ruffini con a = '+a
  function draw(){
    const cell=k=>k===step?'<td class="current">?</td>':'<td>'+(k<step?values[k]:'·')+'</td>'
    game.innerHTML='x³'+(b===a?'':signed(b-a)+'x²')+(-c-a*b===0?'':signed(-c-a*b)+'x')+signed(a*c)+
      '<table><tr><td></td>'+coefficients.map(v=>'<td>'+v+'</td>').join('')+'</tr><tr><td>'+a+'</td><td></td>'+[1,3,5].map(cell).join('')+'</tr><tr><td></td>'+[0,2,4,6].map(cell).join('')+'</tr></table>'
    if(step===7)return finish('Resto cero. El polinomio es (x'+signed(-a)+')(x² + '+(b===1?'':b)+'x − '+c+').')
    const tip=step===0?'Baja el primer coeficiente sin cambiarlo.':step%2?
      'Multiplica '+a+' por '+values[step-1]+'.':'Suma '+coefficients[step/2]+' y '+values[step-1]+'.'
    ask('Casilla '+(step+1)+' de 7 · '+(step===0?'¿Qué número bajas?':step%2?'Calcula el producto.':'Suma la columna.'),values[step],tip,()=>{step++;draw()})
  }
  draw()
}
function powers(n,d){
  const k=d===0?2:3, value=n**k
  $('mission').textContent='De la raíz a la potencia'
  game.innerHTML=value+'<sup>'+(d===2?'−2':'1')+'/'+k+'</sup>'
  ask('¿Cuál es la raíz de índice '+k+' de '+value+'?',n,'Busca un entero que multiplicado por sí mismo '+k+' veces dé '+value+'.',()=>{
    if(d<2)return finish(n+' elevado a '+k+' da '+value+'.')
    game.innerHTML+=' = '+n+'<sup>−2</sup> = 1 / ?'
    ask('¿Qué denominador falta?',n*n,'El signo invierte la base. Después eleva al cuadrado.',()=>finish('La potencia vale 1/'+n*n+'.'))
  })
}
function fractions(n,d){
  const common=d===2?-n:n, other=-common, bottom=n+1
  $('mission').textContent='Cancela el factor común'
  game.innerHTML='<p>x² − '+n*n+'</p><hr>'+(d?'('+factor(common)+')('+factor(bottom)+')':factor(common))
  hint('Usa la diferencia de cuadrados. En pantalla táctil, toca un factor de una fila y después el mismo de la otra; con ratón también puedes arrastrarlo.')
  action($('actions'),'Descomponer el numerador',()=>{
    $('actions').replaceChildren()
    game.replaceChildren()
    message('Une dos factores iguales de filas distintas. En pantalla táctil, toca un factor y después su pareja; con ratón también puedes arrastrar uno sobre el otro.')
    let selected
    function choose(b){
      if(solved)return
      if(!selected||selected.parentNode===b.parentNode){
        selected?.setAttribute('aria-pressed','false')
        selected=b
        b.setAttribute('aria-pressed','true')
        return
      }
      if(selected.textContent!==b.textContent){
        message('Son factores distintos. Solo puedes dividir arriba y abajo por la misma expresión.')
        selected.setAttribute('aria-pressed','false')
        selected=null
        return
      }
      game.innerHTML=factor(other)+(d?'<hr>'+factor(bottom):'')
      message('Factor cancelado. Conserva las restricciones originales.')
      ask('¿Qué valor de x anula el factor eliminado ('+factor(common)+')?',-common,'Iguala el factor a cero y cambia el signo del término independiente.',()=>{
        if(!d)return finish('Queda '+factor(other)+', con x ≠ '+(-common)+'.')
        ask('¿Qué otro valor queda excluido?',-bottom,'El denominador que queda tampoco puede valer cero.',()=>finish('Restricciones originales: x ≠ '+(-common)+' y x ≠ '+(-bottom)+'.'))
      })
    }
    const top=[common,other], low=d?[common,bottom]:[common]
    if(Math.random()<.5)top.reverse()
    if(Math.random()<.5)low.reverse()
    for(const row of [top,low]){
      if(row===low)game.append(document.createElement('hr'))
      const line=document.createElement('div')
      game.append(line)
      for(const number of row){
        const b=action(line,factor(number),()=>choose(b))
        b.draggable=true
        b.ondragstart=e=>{selected?.setAttribute('aria-pressed','false');selected=null;choose(b);e.dataTransfer.setData('text/plain',b.textContent)}
        b.ondragover=e=>e.preventDefault()
        b.ondrop=e=>{e.preventDefault();if(selected)choose(b)}
      }
    }
  })
}
function balance(n,d){
  const a=d+2, b=d===2?-5:3+d, x=n+1, right=a*x+b
  $('mission').textContent='Deja la x sola sin perder el equilibrio'
  let stage=0
  function draw(){
    const left=stage===2?'x':a+'x'+(stage?'':signed(b))
    const rhs=[right,right-b,x][stage]
    game.innerHTML='<div class="scale"><div>'+left+'</div><div>'+rhs+'</div></div><div class="beam"></div><div class="pivot">▲</div>'
    $('actions').replaceChildren()
    if(stage===2)return finish('x = '+x+'. Comprueba la original: '+a+' × '+x+signed(b)+' = '+right+'.')
    const op=stage?'Dividir entre '+a:(b>0?'Restar ':'Sumar ')+Math.abs(b)
    hint(stage?'Reparte ambos miembros en '+a+' partes iguales.':'Deshaz el término independiente en ambos miembros.')
    const options=[op+' solo a la izquierda',op+' en ambos lados',stage?'Restar '+a+' en ambos lados':'Dividir entre '+a+' en ambos lados']
    for(const i of [n%3,(n+1)%3,(n+2)%3]){
      action($('actions'),options[i],()=>{
        if(i===0){
          game.querySelector('.beam').style.transform='rotate('+(stage||b>0?-7:7)+'deg)'
          message('Así se inclinaría la balanza. Prueba la misma operación en ambos lados.')
        }else if(i===2){
          game.querySelector('.beam').style.transform=''
          message(stage?'Se mantiene el equilibrio, pero el coeficiente sigue multiplicando a x.':'Es válido, pero primero elimina el término independiente para evitar fracciones.')
        }else{
          stage++
          message('Equilibrio mantenido. ¿Qué operación deshace la multiplicación?')
          draw()
        }
      })
    }
  }
  draw()
}
function logs(n,d){
  const base=d+2, k=n, shift=d+1
  $('mission').textContent='Recupera el exponente'
  game.innerHTML='log<sub>'+base+'</sub>('+(d?'x − '+shift:'x')+') = '+k
  const p=base**k
  ask('¿Cuánto vale el argumento del logaritmo?',p,'Calcula '+base+' elevado a '+k+'.',()=>{
    if(!d)return finish('El argumento es '+p+' porque '+base+' elevado a '+k+' da '+p+'.')
    game.innerHTML='x − '+shift+' = '+p
    ask('Despeja x.',p+shift,'Suma '+shift+' a ambos miembros.',()=>finish('x = '+(p+shift)+'. El argumento vale '+p+' y es positivo.'))
  })
}
function interest(n,d){
  const rate=3+n, initial=1000, goal=initial+50*(d+1)
  const months=Math.ceil(Math.log(goal/initial)/Math.log1p(rate/1200))
  const amount=m=>num(initial*(1+rate/1200)**m)
  $('mission').textContent='Llega a '+goal+' € con abonos mensuales'
  game.innerHTML='1.000 € · '+rate+' % nominal anual<p>1.000 × (1 + '+rate+'/1200)ⁿ</p>'
  ask('¿Cuántos meses completos necesitas como mínimo?',months,'Calcula log('+goal+'/1000) ÷ log(1 + '+rate+'/1200) y redondea hacia arriba.',()=>finish('Mes '+(months-1)+': '+amount(months-1)+' €. Mes '+months+': '+amount(months)+' €.'))
}
function start(){
  const final=mode==='final'
  const i=final?round:topic, d=final?2:Math.min(levels[i],2)
  persistir(topic)
  showNotes(i,true)
  Array.from(nav.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  let n=rand(2,5)
  if(lastKey===i+'-'+n)n=n===5?2:n+1
  lastKey=i+'-'+n
  solved=false
  $('level').textContent=lessons[i].name+' · '+(final?'Reto '+(completados()+1)+'/'+lessons.length:'Nivel '+(d+1))
  $('solve').hidden=$('advance').hidden=true
  $('help').hidden=false
  $('another').hidden=final
  $('actions').replaceChildren()
  message('')
  track()
  const generators={ruffini,potencias:powers,fracciones:fractions,ecuaciones:balance,logaritmos:logs,interes:interest}
  generators[lessons[i].id](n,d)
}
function switchMode(next){
  if(mode==='explore')topic=Array.from(nav.children).findIndex(b=>b.getAttribute('aria-pressed')==='true')
  if(mode==='final'&&next==='explore')openLesson(topic)
  mode=next
  $('intro').hidden=mode!=='explore'
  $('work').hidden=mode==='explore'
  for(const id of ['explore','train','final'])$(id).setAttribute('aria-pressed',mode===id)
  if(mode==='final'){
    round=pendienteFinal()
    if(round===lessons.length)nuevaRonda()
  }
  if(mode!=='explore')start()
}
for(const id of ['explore','train','final'])$(id).onclick=()=>{if(mode!==id)switchMode(id)}
$('another').onclick=start
nav.addEventListener('click',e=>{
  if(e.target.tagName!=='BUTTON')return
  topic=Array.from(nav.children).indexOf(e.target)
  if(mode!=='explore')switchMode('train')
})

function pendienteFinal(){
  const i=lessons.findIndex(l=>!progreso.practica[l.id]?.final)
  return i<0?lessons.length:i
}
function nuevaRonda(){
  for(const datos of Object.values(progreso.practica))datos.final=false
  round=0
}
const persistir=cuaderno(progreso,i=>{
  lessons.forEach((l,j)=>levels[j]=progreso.practica[l.id]?.nivel??0)
  round=pendienteFinal()
  topic=i
  mode='explore'
  score()
  openLesson(i)
  switchMode('explore')
},()=>{
  lessons.forEach((l,j)=>levels[j]=progreso.practica[l.id]?.nivel??0)
  score()
  if(mode!=='explore')track()
})
score()
openLesson(0)
