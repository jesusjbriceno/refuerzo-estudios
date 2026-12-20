const $ = id => document.getElementById(id)
const num = n => n.toLocaleString('es-ES',{maximumFractionDigits:2})
const lessons = [
 {
  id:'ruffini', name:'Ruffini', title:'Encuentra un factor', goal:'Prueba los divisores de 6 (±1, ±2, ±3 y ±6). ¿Cuáles dejan resto cero? Comprueba también qué ocurre con a = 0.',
  range:['Raíz candidata a',-6,6,0],
  draw(a){
    const b=a-2,c=b*a-5,r=c*a+6
    const row=xs=>'<tr>'+xs.map(x=>'<td>'+x+'</td>').join('')+'</tr>'
    return ['x³ − 2x² − 5x + 6<table>'+row(['',1,-2,-5,6])+row([a,'',a,b*a,c*a])+row(['',1,b,c,r])+'</table><div>Resto = '+r+'</div>',
      'Baja el 1. Multiplica por a y suma el siguiente coeficiente. Repite hasta el final. '+(r?'El resto es P(a). Prueba otro valor.':'¡Raíz encontrada! Puedes dividir entre (x − a). Las tres primeras cifras de la última fila son los coeficientes del cociente.')]
  },
  quiz:['Si P(−2) = 0, ¿qué factor tienes?', ['x − 2','x + 2','x² + 2'],1,
  ['Al sustituir −2, ese factor vale −4.','El factor es x − (−2). La descomposición completa es (x + 2)(x − 1)(x − 3).','Al sustituir −2 obtienes 6. Busca un factor lineal.']]
 },
 {
  id:'potencias', name:'Potencias',title:'Dale la vuelta a la base',goal:'Busca el exponente que convierte una fracción menor que uno en 9/4.',
  range:['Exponente n',-3,3,1],
  draw(n){
    const [a,b]=n<0?[3,2]:[2,3], k=Math.abs(n)
    return ['(2/3)<sup>'+n+'</sup> = '+(k?a**k+'/'+b**k:'1')+'<div>'+(k?Array(k).fill('('+a+'/'+b+')').join(' × '):'La base es distinta de cero')+'</div>',
    'Cada paso a la izquierda divide por 2/3. Con exponente negativo inviertes la fracción y después elevas. Con exponente fraccionario, el denominador indica el índice de la raíz.']
  },
  quiz:['¿Cuánto vale 27⁻¹ᐟ³?', ['−3','3','1/3'],2,
  ['El signo del exponente indica inversión. La base sigue siendo positiva.','Has calculado la raíz cúbica. Falta invertir.','Como 3³ = 27, la raíz cúbica es 3. Su inverso es 1/3.']]
 },
 {
  id:'fracciones', name:'Fracciones',title:'El punto prohibido',goal:'Compara ambas expresiones. Encuentra el valor de x que rompe la igualdad.',
  range:['Valor de x',-5,5,1],
  draw(x){return ['(x² − 9) / (x + 3)<div>'+ (x===-3?'0 / 0 → sin definir':(x*x-9)+' / '+(x+3)+' = '+(x-3))+'</div>x − 3 = '+(x-3),
  'La diferencia de cuadrados se descompone en (x + 3)(x − 3). Solo puedes cancelar el factor común si es distinto de cero. Conserva la restricción del denominador original.']},
  quiz:['Simplifica (x² − 16) / (x − 4)', ['x + 4, con x ≠ 4','x + 4 para todo x','x − 4, con x ≠ 4'],0,
  ['(x − 4)(x + 4) dividido por (x − 4) deja x + 4. En 4 la fracción original sigue sin existir.','¿Qué pasa con el denominador cuando x vale 4?','Escribe los dos factores. ¿Cuál se cancela con el denominador?']]
 },
 {
  id:'ecuaciones', name:'Ecuaciones',title:'Caza la solución falsa',goal:'Al elevar al cuadrado aparecen dos candidatas. Busca la que falla en la ecuación original.',
  range:['Candidata x',0,5,2],
  draw(x){return ['√(x + 1) = x − 1<div>Original · '+num(Math.sqrt(x+1))+(x===3?' = ':' ≠ ')+(x-1)+'</div><div>Al cuadrado · '+(x+1)+(x+1===(x-1)**2?' = ':' ≠ ')+(x-1)**2+'</div>',
  'Al desarrollar x + 1 = x² − 2x + 1 queda x(x − 3) = 0. Prueba 0 y 3. Al cuadrar se pierde el signo, así que hay que volver al principio.']},
  quiz:['¿Qué resuelve √(x + 6) = x?', ['−2 y 3','Solo 3','Solo −2'],1,
  ['Comprueba el signo de la raíz en −2.','x² − x − 6 = (x − 3)(x + 2). En −2 queda 2 = −2, mientras que √9 = 3.','La raíz principal nunca es negativa.']]
 },
 {
  id:'logaritmos', name:'Logaritmos',title:'Dos curvas en el espejo',goal:'Mueve el exponente hasta obtener 8. Sigue los dos puntos al intercambiar sus coordenadas.',
  range:['Exponente n',0,3,1],
  draw(n){
    const y=2**n
    const curve=flip=>Array.from({length:61},(_,i)=>{
      const x=i/20,y=2**x
      return flip?[y,x]:[x,y]
    }).join(' ')
    return [`<svg viewBox="-1 -9 10 10" role="img" aria-label="Exponencial y logaritmo reflejados en la diagonal"><g transform="scale(1 -1)" fill="none" stroke="white" stroke-width=".08">
    <path d="M0 8V0H8M0 0L8 8" opacity=".6"/>
    <polyline stroke="#ffda00" points="${curve(false)}"/><polyline stroke="#17dfdc" points="${curve(true)}"/>
    <circle cx="${n}" cy="${y}" r=".2" fill="#ffda00"/><circle cx="${y}" cy="${n}" r=".2" fill="#17dfdc"/></g></svg>
    2<sup>${n}</sup> = ${y} ↔ <span style="color:#17dfdc">log₂ ${y} = ${n}</span>`,
    'El logaritmo devuelve el exponente. Al invertir la operación, el punto ('+n+', '+y+') pasa a ('+y+', '+n+'). Los dos quedan a la misma distancia de la recta y = x.']
  },
  quiz:['Si log₂(x − 1) = 4, ¿cuánto vale x?', ['8','16','17'],2,
  ['La base se eleva a 4. No se multiplica por 4.','16 es el valor de x − 1. Despeja x.','x − 1 = 2⁴ = 16. Al sumar 1 sale 17 y el argumento es positivo.']]
 },
 {
  id:'interes', name:'Interés',title:'¿Cuándo llegas a la meta?',goal:'Partes de 1.000 € al 6 % nominal anual con capitalización mensual. Encuentra el primer mes en que alcanzas 1.100 €.',
  range:['Meses',0,36,6],
  draw(n){
    const total=1000*1.005**n
    return ['1.000 × 1,005<sup>'+n+'</sup><div>'+num(total)+' € '+(total>=1100?'· ¡Meta alcanzada!':'')+'</div><meter aria-label="Intereses hasta 100 euros" max="100" value="'+Math.min(100,total-1000)+'"></meter>',
    'Divide 0,06 entre 12 para obtener 0,005 al mes. El interés se suma al capital y también genera intereses. Para despejar los meses usa log(1,1) / log(1,005).']
  },
  quiz:['¿Cuántos meses completos necesitas?', ['19','20','2'],1,
  ['En el mes 19 aún faltan unos céntimos. Compruébalo arriba.','El cálculo da unos 19,11 meses. Hay que esperar al siguiente abono mensual.','Has usado la tasa anual. Cada mes se aplica un 0,5 %.']]
 }
]
const retos=new Retos(lessons.map(l=>l.id))
const progreso=new Progreso(entregaActual,retos)
const control=$('control'), nav=document.querySelector('nav')
function score(){
  $('score').textContent=retos.aciertos+' / '+lessons.length+' retos'
  Array.from(nav.children).forEach((b,i)=>b.textContent=(retos.has(lessons[i].id)?'✓ ':i+1+' · ')+lessons[i].name)
}
function openLesson(i){
  persistir(i)
  showNotes(i,false)
  const lesson=lessons[i], [label,min,max,start]=lesson.range
  Array.from(nav.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  $('chapter').textContent='Taller 0'+(i+1)
  $('title').textContent=lesson.title
  $('goal').textContent=lesson.goal
  control.min=min
  control.max=max
  control.value=start
  control.oninput=()=>{
    $('label').textContent=label+' = '+control.value
    const [board,explain]=lesson.draw(+control.value)
    $('board').innerHTML=board
    $('explain').textContent=explain
  }
  control.oninput()
  const [question,answers,right,hints]=lesson.quiz
  $('question').textContent=question
  $('feedback').textContent=''
  $('next').hidden=true
  $('options').replaceChildren()
  answers.forEach((answer,j)=>{
    const button=document.createElement('button')
    button.textContent=answer
    button.onclick=()=>{
      const ok=retos.corregir(lesson.id,j,right,true)
      persistir(i)
      button.className=ok?'good':'bad'
      $('feedback').textContent=(ok?'¡Bien! ':'Prueba otra vez. ')+hints[j]
      if(ok){
        score()
        for(const b of $('options').children)b.disabled=true
        $('next').hidden=false
        $('next').textContent=retos.aciertos===lessons.length?'Repetir la ronda ↻':'Siguiente reto →'
      }
    }
    $('options').append(button)
  })
  $('next').onclick=()=>{
    if(retos.aciertos===lessons.length){retos.cargar({});score();i=-1}
    const j=retos.ids.indexOf(retos.siguiente(lessons[i]?.id))
    openLesson(j)
    nav.children[j].focus()
    nav.scrollIntoView()
  }
}
lessons.forEach((_,i)=>{
  const button=document.createElement('button')
  button.dataset.reto=lessons[i].id
  button.onclick=()=>openLesson(i)
  nav.append(button)
})
