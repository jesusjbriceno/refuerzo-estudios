const $=id=>document.getElementById(id)
const svg=body=>'<svg viewBox="0 0 480 240" aria-hidden="true">'+body+'</svg>'
const row=(items,active=-1)=>'<div class="row">'+items.map((t,i)=>'<span class="tile '+(i===active?'active':'')+'">'+t+'</span>').join('')+'</div>'
function draw(html,caption){
  $('view').innerHTML=html
  $('caption').textContent=caption
}
function button(parent,text,fn){
  const b=document.createElement('button')
  b.textContent=text
  b.onclick=fn
  $(parent).append(b)
  return b
}
function choices(names,show){
  const choose=i=>{
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
    show(i)
  }
  const buttons=names.map((name,i)=>button('controls',name,()=>choose(i)))
  choose(0)
}
function cell(){
  choices(['Núcleo','Mitocondria','Ribosomas','Membrana'],i=>{
    const color=j=>i===j?'#ffd253':['#b39aff','#ff8199','#82f5ca','#63c7eb'][j]
    draw(svg(`<ellipse cx="240" cy="120" rx="199" ry="107" fill="#215677" stroke="${color(3)}" stroke-width="8"/>
    <circle cx="180" cy="120" r="67" fill="${color(0)}"/><circle cx="164" cy="107" r="28" fill="#132745" opacity=".55"/>
    <g transform="translate(282 125) rotate(15)"><rect width="108" height="46" rx="23" fill="${color(1)}"/><path d="M12 25Q23 -8 34 25T56 25T78 25T96 25" stroke="#542f60" stroke-width="5" fill="none"/></g>
    ${Array.from({length:12},(_,k)=>`<circle cx="${275+k*10}" cy="${83+17*Math.sin(k)}" r="5" fill="${color(2)}"/>`).join('')}`),
    ['El núcleo protege el ADN. La cromatina contiene ADN e histonas y se condensa al dividirse la célula.','En las mitocondrias se produce gran parte del ATP de la respiración aerobia. La fermentación ocurre en el citoplasma y permite que la glucólisis siga produciendo ATP sin oxígeno.','Los ribosomas leen el ARN mensajero y unen aminoácidos para construir proteínas.','La membrana regula qué entra y qué sale. También la tienen las bacterias.'][i])
  })
}
function division(){
  choices(['Inicio','Fase S','Mitosis','Meiosis I','Meiosis II'],i=>{
    const n=[1,1,2,2,4][i], count=i<3?4:2
    let body=''
    for(let k=0;k<n;k++){
      const x=240+(k-(n-1)/2)*(n===4?116:210)
      body+=`<circle cx="${x}" cy="117" r="${n===4?54:98}" stroke="#8beacc" stroke-width="3" fill="#265372"/>`
      for(let j=0;j<count;j++){
        const a=x+(j-(count-1)/2)*35,h=(count===4?j<2:j===0)?29:18
        const pink=count===4?j%2:(n===4?Math.floor(k/2):k)!==j
        body+=`<path d="M${a-9} ${117-h}l18 ${2*h}${i===1||i===3?'m0 -'+2*h+'l-18 '+2*h:''}" stroke="${pink?'#ff8bac':'#ffd057'}" stroke-linecap="round" stroke-width="9"/>`
      }
    }
    draw(svg(body),['2n = 4. Dos pares de homólogos, uno largo y otro corto. Los colores indican el origen parental.','Se duplica el ADN. Hay cuatro cromosomas con dos cromátidas cada uno, ocho cromátidas en total.','Dos células con cuatro cromosomas cada una. Se separan las cromátidas hermanas.','Dos células haploides. Se separan los homólogos y las cromátidas siguen unidas.','Cuatro células con dos cromosomas cada una. Modelo simplificado sin entrecruzamiento.'][i])
  })
}
function cross(){
  choices(['Aa × Aa','AaBb × AaBb','XᵈY × XXᵈ'],i=>{
    const gametes=[['A','a'],['AB','Ab','aB','ab'],['X','Xᵈ']][i]
    const pair=(a,b)=>[a,b].sort().join('')
    const rows=i===2?['Xᵈ','Y']:gametes
    let table='<table><tr><th>×</th>'+gametes.map(g=>'<th>'+g+'</th>').join('')+'</tr>'
    for(const a of rows){
      table+='<tr><th>'+a+'</th>'
      for(const b of gametes){
        const g=i===2?b+a:pair(a[0],b[0])+(i===1?pair(a[1],b[1]):'')
        const hit=i===2?b==='Xᵈ':g.includes('A')&&(!i||g.includes('B'))
        table+='<td class="'+(hit?'hit':'')+'">'+g+'</td>'
      }
      table+='</tr>'
    }
    draw(table+'</table>',['En verde, fenotipo dominante 3/4 = 75 %. Genotipos 25 % AA, 50 % Aa y 25 % aa.','Dos genes independientes. Ambos dominantes 9/16 (56,25 %), solo A o solo B 3/16 cada uno (18,75 %), ninguno 1/16 (6,25 %).','Xᵈ es recesivo. En verde, descendientes afectados. XᵈY representa 1 de 4 del total (25 %) y 1 de 2 entre los varones (50 %).'][i])
  })
}
function bases(){
  const slider=document.createElement('input')
  slider.type='range'
  slider.max=2000
  slider.step=100
  slider.value=800
  slider.setAttribute('aria-label','Número de adeninas')
  $('controls').append(slider)
  slider.oninput=()=>{
    const a=+slider.value,g=2000-a
    draw(svg([a,a,g,g].map((v,i)=>`<rect x="${28+i*115}" y="${192-v*.077}" width="80" height="${v*.077}" rx="7" fill="${i<2?'#ffca56':'#71edc6'}"/><text x="${68+i*115}" y="${182-v*.077}" text-anchor="middle" fill="white" font-size="21">${v}</text><text x="${68+i*115}" y="222" text-anchor="middle" fill="white" font-size="21">${'ATGC'[i]}</text>`).join('')),
    'A = '+a+' · G = (4000 − 2 × '+a+') / 2 = '+g+'. Puentes de hidrógeno = 2 × '+a+' + 3 × '+g+' = '+(2*a+3*g)+'.')
  }
  slider.oninput()
}
function protein(){
  choices(['Codificante','Molde','Mutar C → G','Insertar STOP'],i=>{
    const seq=['ATG',['CTC','CTC','GTC','TAG'][i],'AAT','GTT']
    const template=seq.map(s=>s.replace(/./g,c=>({A:'T',T:'A',G:'C',C:'G'})[c]))
    const aa=['Met',['Leu','Leu','Val','STOP'][i],...(i===3?['—','—']:['Asn','Val'])]
    draw((i===1?'ADN molde · 3′ → 5′':'ADN codificante · 5′ → 3′')+row(i===1?template:seq,1)+'↓ Transcripción · ARNm 5′ → 3′'+row(seq.map(s=>s.replaceAll('T','U')),1)+'↓ Traducción en el ribosoma'+row(aa,1),
    ['La secuencia del ARNm coincide con la codificante al sustituir T por U.','Lee la molde en sentido 3′ → 5′ y empareja T con A, A con U, C con G y G con C. El resultado es el mismo.','El segundo codón cambia de CUC a GUC. La valina sustituye a la leucina. Sin más datos no sabemos si es perjudicial.','UAG detiene la traducción. No codifica un aminoácido y los tripletes posteriores ya no se traducen.'][i])
  })
}
function plasmid(){
  choices(['1 · Cortar','2 · Unir','3 · Introducir','4 · Producir'],i=>{
    draw(svg(`${i>=2?'<rect x="46" y="12" width="388" height="216" rx="108" fill="#235976" stroke="#78e6c6" stroke-width="5"/>':''}
    <path d="M207 58 A70 70 0 1 0 273 58" fill="none" stroke="#80eed3" stroke-width="14"/>
    <path d="M207 58 Q240 40 273 58" fill="none" stroke="#ffcb52" stroke-width="14" transform="translate(0 ${i?0:-34})"/>
    ${i===3?[0,1,2,3,4].map(k=>`<path d="M340 ${65+k*27}l11 -9 11 13 10 -7" stroke="#ff99b8" stroke-width="6" fill="none"/>`).join(''):''}`),
    ['Una enzima de restricción corta el ADN y abre el plásmido circular para obtener extremos compatibles.','La ADN ligasa sella las uniones. El fragmento dorado queda integrado en el plásmido recombinante.','La bacteria incorpora el plásmido. Se seleccionan las bacterias que lo llevan.','Con las señales adecuadas, la bacteria expresa el gen. La proteína se recoge y se purifica.'][i])
  })
}
function karyotype(){
  choices(['45,X','47,XXY','47,XX,+21','47,XY,+18'],i=>{
    const sex=['X','XXY','XX','XY'][i]
    const groups=Array.from({length:23},(_,j)=>{
      const extra=(i===2&&j===20)||(i===3&&j===17)
      const label=j===22?sex:extra?'Ⅲ':'Ⅱ'
      return `<g transform="translate(${42+j%8*56} ${40+Math.floor(j/8)*79})" text-anchor="middle" fill="${extra||j===22&&i<2?'#ffcd57':'#7dedce'}"><text font-size="24" font-weight="bold">${label}</text><text y="23" font-size="15" fill="white">${j===22?'Sex.':j+1}</text></g>`
    })
    draw(svg(groups.join('')),['Turner. Hay un solo cromosoma X. El 0 de X0 indica ausencia.','Klinefelter. Hay una X adicional en XXY.','Down. Hay tres copias del cromosoma 21.','Edwards. Hay tres copias del cromosoma 18.'][i])
  })
}
const topics=[
 ['celula','Célula','Dentro de una célula animal',cell,
 'La célula es la unidad básica de los seres vivos. Toda célula procede de otra y realiza nutrición, relación y reproducción.|Las procariotas carecen de núcleo. Las eucariotas lo tienen. El dibujo muestra una célula animal. A diferencia de ella, las células vegetales poseen pared celular y una gran vacuola. En los tejidos fotosintéticos también hay cloroplastos.|Los autótrofos fabrican materia orgánica a partir de materia inorgánica. Los heterótrofos la obtienen de otros seres. Explora las partes en amarillo.',
 'Una bacteria sin núcleo fabrica proteínas. ¿Qué utiliza?',['Ribosomas','Mitocondrias','Cloroplastos'],0,'Los ribosomas existen tanto en procariotas como en eucariotas.'],
 ['cariotipo','Cariotipo','Encuentra la copia extra',karyotype,
 'En humanos, una célula somática típica tiene 46 cromosomas (2n) y un gameto tiene 23 (n). El cariotipo los ordena por pares.|El centrómero separa los brazos de un cromosoma. Los telómeros protegen los extremos.|Lee primero el total, después los cromosomas sexuales y por último el número tras el signo +. Compara los cuatro casos.',
 '¿Qué fórmula corresponde a Klinefelter?',['45,X','47,XXY','47,XY,+18'],1,'XXY suma 44 autosomas y tres cromosomas sexuales. 45,X corresponde a Turner.'],
 ['division','División','¿Qué se reparte?',division,
 'En la interfase la célula crece (G1), copia su ADN (S) y se prepara (G2). Después se divide.|Mitosis para crecer y reparar. En profase se condensan los cromosomas, en metafase se alinean, en anafase se separan las cromátidas y en telofase se forman los núcleos. La citocinesis divide el citoplasma.|La meiosis forma células haploides. El intercambio de fragmentos en profase I y el reparto al azar generan diversidad. Compara las dos rutas desde la fase S.',
 'Si 2n = 8, ¿qué queda al terminar la meiosis?',['2 células de 8','4 células de 8','4 células de 4'],2,'Se copia el ADN una vez y hay dos divisiones. Cada célula final tiene n = 4.'],
 ['herencia','Herencia','Cruza los alelos',cross,
 'Un gen es un tramo de ADN. Sus versiones son alelos. El genotipo es la combinación heredada y el fenotipo es el rasgo observable.|Con dominancia completa, AA y Aa muestran el rasgo dominante. Solo aa muestra el recesivo. Cada gameto lleva un alelo de cada gen.|Combina fila y columna. Cada casilla es equiprobable en estos cruces. En la herencia ligada al X, el padre transmite su X a las hijas y su Y a los hijos varones.',
 'En XᵈY × XXᵈ, ¿qué porcentaje de los hijos varones estará afectado?',['25 %','50 %','100 %'],1,'Cuenta solo XY y XᵈY. Uno de los dos está afectado. Del total de descendientes, un 25 % son varones afectados y otro 25 % son mujeres afectadas. En conjunto, el 50 % está afectado.'],
 ['adn','ADN y ARN','Cuatro bases, dos reglas',bases,
 'Un nucleótido contiene fosfato, azúcar y base. El ADN tiene desoxirribosa y suele formar una doble hélice. El ARN tiene ribosa, suele ser monocatenario y usa U en vez de T.|En ADN de doble cadena, A se une a T por dos puentes de hidrógeno y G a C por tres. Cuenta cada pareja una sola vez.|Mueve el control para cambiar las adeninas de una molécula con 4000 nucleótidos entre ambas hebras.',
 'Si hay 1000 adeninas en este modelo, ¿cuántos puentes hay?',['2000','4000','5000'],2,'Hay 1000 parejas A–T y 1000 G–C. Suma 2000 y 3000 puentes.'],
 ['proteinas','Proteínas','Lee el mensaje',protein,
 'En la replicación cada molécula nueva conserva una hebra original y una recién sintetizada. La helicasa separa las hebras y la ADN polimerasa construye las copias.|En la transcripción, la ARN polimerasa lee la hebra molde. En la traducción, el ribosoma lee tripletes del ARNm y los ARNt aportan aminoácidos.|AUG suele marcar el inicio. UAA, UAG y UGA indican parada. Cambia de hebra y observa qué ocurre al modificar el segundo triplete.',
 'Si la codificante es 5′–ATG CTC–3′, ¿qué ARNm se forma?',['AUG CUC','UAC GAG','ATG CTC'],0,'La codificante coincide con el ARNm salvo por el cambio de T a U. La complementaria es la molde.'],
 ['mutaciones','Mutaciones','Tres preguntas para un cambio',()=>{
   choices(['Sustitución','Deleción','Trisomía'],i=>draw(
    'Antes'+row(i===2?['21','21']:['A','B','C','D'])+'↓ Después'+row([['A','B′','C','D'],['A','C','D'],['21','21','21']][i],i===0?1:i===2?2:-1),
    ['Génica. B representa una base sustituida por otra.','Cromosómica. Aquí cada letra es un segmento grande de un cromosoma y se pierde B. Una deleción también puede ser génica si se pierde, por ejemplo, una base dentro de un gen.','Genómica. Aparece una tercera copia del cromosoma 21.'][i]))
 },'¿Cuánto abarca? Distingue cambios en un gen, en la estructura de un cromosoma o en el número de cromosomas.|¿Cómo surgió? Puede ser espontánea, por ejemplo por un error de copia, o inducida por un agente como la radiación UV. ¿Qué efecto tiene? Puede ser neutro, perjudicial o beneficioso.|Una mutación somática queda en la línea celular afectada. Una germinal puede pasar a la descendencia.',
 'La radiación UV cambia una base en una célula de la piel. ¿Cómo la clasificas?',['Genómica espontánea','Génica inducida','Cromosómica inducida'],1,'Cambia una base y conocemos el agente. Es somática y el enunciado no permite deducir su efecto.'],
 ['biotecnologia','Biotecnología','Una fábrica microscópica',plasmid,
 'Un plásmido es una pequeña molécula de ADN que puede servir de vehículo para introducir un gen en una bacteria.|Para obtener una proteína como la insulina se usa una secuencia apta para expresarse en bacterias. Sigue el fragmento amarillo desde el corte hasta la producción.|Otras aplicaciones del ADN incluyen la identificación mediante regiones variables y la terapia génica para tratar determinadas enfermedades.',
 'El gen y el plásmido ya tienen extremos compatibles. ¿Qué enzima sella la unión?',['Helicasa','Enzima de restricción','ADN ligasa'],2,'La enzima de restricción corta. La ligasa une los fragmentos de ADN.']
]
const retos=new Retos(topics.map(t=>t[0]))
const progreso=new Progreso(entregaActual,retos)
const persistir=cuaderno(progreso,openTopic,update)
function openTopic(i){
  update()
  persistir(i)
  const [id,,title,experiment,notes,question,answers,correct,why]=topics[i]
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  $('number').textContent='EXPERIMENTO 0'+(i+1)
  $('title').textContent=title
  $('notes').innerHTML=notes.split('|').map(p=>'<p>'+p+'</p>').join('')
  $('controls').replaceChildren()
  experiment()
  $('question').textContent=question
  $('answers').replaceChildren()
  $('feedback').textContent=''
  $('next').hidden=true
  answers.forEach((a,j)=>button('answers',a,()=>{
    const ok=retos.corregir(id,j,correct,true)
    persistir(i)
    $('feedback').textContent=(ok?'¡Correcto! ':'Revisa tu respuesta. ')+why
    if(ok){
      update()
      $('next').hidden=false
      $('next').textContent=retos.aciertos===topics.length?'Volver al inicio': 'Siguiente reto →'
    }
  }))
  $('next').onclick=()=>{
    const pending=retos.ids.indexOf(retos.siguiente(id)??retos.ids[0])
    openTopic(pending)
    tabs[pending].focus()
    window.scrollTo(0,0)
  }
}
function update(){
  tabs.forEach((b,j)=>b.textContent=(retos.has(topics[j][0])?'✓ ':'')+topics[j][1])
  $('score').textContent=retos.aciertos+' / '+topics.length+' retos superados'
}
const tabs=topics.map(([,name],i)=>button('topics',name,()=>openTopic(i)))
openTopic(0)
