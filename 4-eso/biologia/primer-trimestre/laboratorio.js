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
    draw(svg([a,a,g,g].map((v,i)=>`<rect x="${28+i*115}" y="${192-v*.077}" width="80" height="${v*.077}" rx="7" fill="${i<2?'#ffca56':'#71edc6'}"/><text x="${68+i*115}" y="${182-v*.077}" text-anchor="middle" fill="white" font-size="28">${v}</text><text x="${68+i*115}" y="222" text-anchor="middle" fill="white" font-size="28">${'ATGC'[i]}</text>`).join('')),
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
      return `<g transform="translate(${42+j%8*56} ${40+Math.floor(j/8)*79})" text-anchor="middle" fill="${extra||j===22&&i<2?'#ffcd57':'#7dedce'}"><text font-size="30" font-weight="bold">${label}</text><text y="23" font-size="26" fill="white">${j===22?'Sex.':j+1}</text></g>`
    })
    draw(svg(groups.join('')),['Turner. Hay un solo cromosoma X. El 0 de X0 indica ausencia.','Klinefelter. Hay una X adicional en XXY.','Down. Hay tres copias del cromosoma 21.','Edwards. Hay tres copias del cromosoma 18.'][i])
  })
}
const paginasApuntes={
 celula:{
  id:'celula',
  titulo:'¿Qué hay dentro de una célula?',
  idea:'La célula es la unidad básica de los seres vivos: toda célula procede de otra y realiza las funciones de nutrición, relación y reproducción. Las procariotas no tienen núcleo; las eucariotas sí. La célula animal no tiene pared celular; la vegetal tiene pared, una gran vacuola y cloroplastos en los tejidos verdes. Los autótrofos fabrican materia orgánica a partir de materia inorgánica y los heterótrofos la obtienen de otros seres.',
  dibujo:`<svg viewBox="0 0 320 176" role="img" aria-label="Dos células comparadas. La eucariota tiene el ADN dentro de un núcleo y tiene mitocondrias. La procariota tiene el ADN en el citoplasma, sin núcleo. Las dos tienen membrana y ribosomas, dibujados como puntos.">
    <text x="84" y="16" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">Eucariota</text>
    <ellipse cx="84" cy="82" rx="72" ry="56" fill="#fff3cf" stroke="#091435" stroke-width="2"/>
    <circle cx="70" cy="78" r="25" fill="#cfe3f5" stroke="#091435" stroke-width="2"/>
    <path d="M58 72q6-8 12 0t12 0M58 84q6-8 12 0t12 0" fill="none" stroke="#2f6fb0" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="122" cy="64" rx="16" ry="9" fill="#ffc2a8" stroke="#091435" stroke-width="2"/>
    <path d="M112 64l5-4 5 8 5-8 5 4" fill="none" stroke="#091435" stroke-width="1.5" stroke-linecap="round"/>
    <ellipse cx="116" cy="108" rx="16" ry="9" fill="#ffc2a8" stroke="#091435" stroke-width="2"/>
    <path d="M106 108l5-4 5 8 5-8 5 4" fill="none" stroke="#091435" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="30" cy="70" r="2.6" fill="#c2375f"/><circle cx="34" cy="96" r="2.6" fill="#c2375f"/><circle cx="58" cy="122" r="2.6" fill="#c2375f"/><circle cx="84" cy="120" r="2.6" fill="#c2375f"/><circle cx="104" cy="86" r="2.6" fill="#c2375f"/><circle cx="98" cy="42" r="2.6" fill="#c2375f"/><circle cx="66" cy="40" r="2.6" fill="#c2375f"/><circle cx="140" cy="86" r="2.6" fill="#c2375f"/>
    <text x="240" y="16" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">Procariota</text>
    <rect x="184" y="50" width="112" height="64" rx="32" fill="#fff3cf" stroke="#091435" stroke-width="4"/>
    <path d="M214 82q8-18 18 0t18 0 16-4M222 92q8 8 18-2t20 4" fill="none" stroke="#2f6fb0" stroke-width="3" stroke-linecap="round"/>
    <circle cx="202" cy="72" r="2.6" fill="#c2375f"/><circle cx="204" cy="94" r="2.6" fill="#c2375f"/><circle cx="226" cy="62" r="2.6" fill="#c2375f"/><circle cx="250" cy="62" r="2.6" fill="#c2375f"/><circle cx="274" cy="70" r="2.6" fill="#c2375f"/><circle cx="280" cy="90" r="2.6" fill="#c2375f"/><circle cx="256" cy="104" r="2.6" fill="#c2375f"/><circle cx="230" cy="105" r="2.6" fill="#c2375f"/>
    <text x="84" y="164" text-anchor="middle" font-size="15" font-weight="700" fill="#2f6fb0">ADN en el núcleo</text>
    <text x="240" y="164" text-anchor="middle" font-size="15" font-weight="700" fill="#2f6fb0">ADN sin núcleo</text>
   </svg>
   <table class="apuntes-tabla" aria-label="Esquema de partes de la célula: la membrana regula lo que entra y sale; el núcleo guarda el ADN en las eucariotas; la mitocondria produce ATP en la respiración; el ribosoma construye proteínas y también existe en procariotas. La célula vegetal añade pared celular y cloroplastos.">
   <thead><tr><th scope="col">Parte</th><th scope="col">Qué hace</th></tr></thead>
   <tbody>
    <tr><th scope="row"><span class="apuntes-caja">Membrana&nbsp;<span aria-hidden="true">→</span></span></th><td>Regula lo que entra y sale</td></tr>
    <tr><th scope="row"><span class="apuntes-caja">Núcleo&nbsp;<span aria-hidden="true">→</span></span></th><td>Guarda el ADN (solo en eucariotas)</td></tr>
    <tr><th scope="row"><span class="apuntes-caja">Mitocondria&nbsp;<span aria-hidden="true">→</span></span></th><td>Produce ATP en la respiración</td></tr>
    <tr><th scope="row"><span class="apuntes-caja">Ribosoma&nbsp;<span aria-hidden="true">→</span></span></th><td>Construye proteínas (también en procariotas)</td></tr>
   </tbody></table>
   <p class="apuntes-pie">La célula vegetal añade cloroplastos y una pared de celulosa.</p>`,
  regla:'Toda célula se nutre, se relaciona y se reproduce; solo las eucariotas tienen núcleo.',
  ejemplo:'Una célula toma materia orgánica ya elaborada de otros seres. ¿Qué tipo de nutrición tiene y a qué grupo de células puede pertenecer?',
  pasos:[
   'Toma materia orgánica hecha por otros: su nutrición es heterótrofa.',
   'No fabrica su propia materia orgánica a partir de inorgánica, como harían los autótrofos.',
   'Puede ser una célula animal, de un hongo o de muchas bacterias; todas realizan nutrición, relación y reproducción.'
  ],
  ojo:'Las bacterias son procariotas: no tienen núcleo, pero sí membrana, citoplasma, ADN y ribosomas. No todas las células sin núcleo son células animales.',
  ahora:'Pulsa cada parte de la célula en el laboratorio y lee qué función tiene. Después compara lo que aparece con las células procariotas y vegetales.',
  nota:'Cada célula procede de otra y todas realizan las tres funciones vitales. Antes de decidir, mira si tiene núcleo.'
 },
 cariotipo:{
  id:'cariotipo',
  titulo:'¿Cómo se lee un cariotipo?',
  idea:'En humanos, una célula somática típica tiene 46 cromosomas (2n) y un gameto tiene 23 (n). El cariotipo es el conjunto de cromosomas de una célula, ordenado por pares: los pares 1 a 22 son autosomas y el par 23 son los cromosomas sexuales. El centrómero separa los brazos de un cromosoma y los telómeros protegen sus extremos.',
  dibujo:`<table class="apuntes-tabla" aria-label="Fórmula de un cariotipo 46,XX: 46 es el número total de cromosomas, XX son los cromosomas sexuales y el signo más indica un cromosoma extra cuando aparece.">
   <thead><tr><th scope="col">Signo</th><th scope="col">Qué indica</th></tr></thead>
   <tbody>
    <tr><th scope="row"><span class="apuntes-caja">46&nbsp;<span aria-hidden="true">→</span></span></th><td>Total: 44 autosomas y 2 cromosomas sexuales</td></tr>
    <tr><th scope="row"><span class="apuntes-caja">XX&nbsp;<span aria-hidden="true">→</span></span></th><td>Cromosomas sexuales (mujer)</td></tr>
    <tr><th scope="row"><span class="apuntes-caja">+&nbsp;<span aria-hidden="true">→</span></span></th><td>Una copia extra del cromosoma que se indica detrás</td></tr>
   </tbody></table>
   <p class="apuntes-pie">El signo + se usa con los autosomas. Un cromosoma sexual de más o de menos se ve en las letras.</p>`,
  regla:'Se escribe el total, los cromosomas sexuales y, si sobra un autosoma, el signo + y su número.',
  ejemplo:'Interpreta la fórmula 47,XYY.',
  pasos:[
   'El total es 47: hay un cromosoma más de los 46 habituales.',
   'Los cromosomas sexuales son XYY, tres en lugar de dos. Hay un Y, así que es un varón.',
   'Quedan 47 − 3 = 44 autosomas, los habituales. El cromosoma de más es un Y y por eso no hace falta el signo +.'
  ],
  ojo:'No leas solo el número total: 46,XX y 46,XY tienen los mismos cromosomas, pero distinto par sexual. El signo + indica una copia extra, no una falta.',
  ahora:'Elige cada caso del laboratorio y lee primero el total, después los cromosomas sexuales y por último el número que acompaña al signo +.',
  nota:'Lee la fórmula en orden: total, cromosomas sexuales y, si aparece, el signo + con el cromosoma extra.'
 },
 division:{
  id:'division',
  titulo:'¿Qué se reparte en cada división?',
  idea:'En la interfase la célula crece (G1), copia su ADN (S) y se prepara (G2). Tras la fase S cada cromosoma tiene dos cromátidas hermanas. En la mitosis se separan las cromátidas hermanas y se forman dos células con el mismo número de cromosomas (2n → 2n). En la meiosis hay dos divisiones y se forman cuatro células haploides (2n → n): en la meiosis I se separan los homólogos y en la meiosis II, las cromátidas. El intercambio de fragmentos en profase I y el reparto al azar generan diversidad.',
  dibujo:`<svg viewBox="0 0 320 262" role="img" aria-label="Una célula con dos cromosomas homólogos ya copiados. En la mitosis se separan las cromátidas y salen dos células con los dos cromosomas, 2n. En la meiosis I se separan los homólogos y en la meiosis II las cromátidas: salen cuatro células con un solo cromosoma, n.">
    <text x="6" y="18" text-anchor="start" font-size="15" font-weight="700" fill="#0b5f74">Mitosis</text>
    <circle cx="44" cy="60" r="27" fill="#fffdf1" stroke="#091435" stroke-width="2"/>
    <path d="M30 49Q38.5 60 30 71M40 49Q31.5 60 40 71" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M48 49Q56.5 60 48 71M58 49Q49.5 60 58 71" fill="none" stroke="#c2375f" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M80 60L124 60M116.1 55.7L124 60L116.1 64.3" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <circle cx="156" cy="60" r="24" fill="#fffdf1" stroke="#091435" stroke-width="2"/><path d="M149 51L149 69" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linecap="round"/><path d="M163 51L163 69" fill="none" stroke="#c2375f" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="214" cy="60" r="24" fill="#fffdf1" stroke="#091435" stroke-width="2"/><path d="M207 51L207 69" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linecap="round"/><path d="M221 51L221 69" fill="none" stroke="#c2375f" stroke-width="3.5" stroke-linecap="round"/>
    <text x="248" y="65" text-anchor="start" font-size="15" font-weight="700" fill="#091435">2n → 2n</text>
    <line x1="6" y1="98" x2="314" y2="98" stroke="#b9bccb" stroke-width="2"/>
    <text x="6" y="120" text-anchor="start" font-size="15" font-weight="700" fill="#0b5f74">Meiosis</text>
    <circle cx="44" cy="185" r="27" fill="#fffdf1" stroke="#091435" stroke-width="2"/>
    <path d="M30 174Q38.5 185 30 196M40 174Q31.5 185 40 196" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M48 174Q56.5 185 48 196M58 174Q49.5 185 58 196" fill="none" stroke="#c2375f" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M74 172L108 156M99.0 155.5L108 156L102.7 163.3" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <path d="M74 198L108 214M102.7 206.7L108 214L99.0 214.5" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <text x="84" y="150" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">I</text>
    <circle cx="136" cy="150" r="22" fill="#fffdf1" stroke="#091435" stroke-width="2"/>
    <path d="M131 139Q139.5 150 131 161M141 139Q132.5 150 141 161" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="136" cy="220" r="22" fill="#fffdf1" stroke="#091435" stroke-width="2"/>
    <path d="M131 209Q139.5 220 131 231M141 209Q132.5 220 141 231" fill="none" stroke="#c2375f" stroke-width="3.5" stroke-linecap="round"/>
    <text x="178" y="121" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">II</text>
    <path d="M162 144L196 132M187.1 130.6L196 132L190.0 138.7" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <path d="M162 156L196 166M189.6 159.6L196 166L187.2 167.9" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <path d="M162 214L196 204M187.2 202.1L196 204L189.6 210.4" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <path d="M162 226L196 238M190.0 231.3L196 238L187.1 239.4" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <circle cx="214" cy="130" r="15" fill="#fffdf1" stroke="#091435" stroke-width="2"/><path d="M214 123L214 137" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="214" cy="168" r="15" fill="#fffdf1" stroke="#091435" stroke-width="2"/><path d="M214 161L214 175" fill="none" stroke="#2f6fb0" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="214" cy="203" r="15" fill="#fffdf1" stroke="#091435" stroke-width="2"/><path d="M214 196L214 210" fill="none" stroke="#c2375f" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="214" cy="241" r="15" fill="#fffdf1" stroke="#091435" stroke-width="2"/><path d="M214 234L214 248" fill="none" stroke="#c2375f" stroke-width="3.5" stroke-linecap="round"/>
    <text x="248" y="190" text-anchor="start" font-size="15" font-weight="700" fill="#091435">2n → n</text>
   </svg>
   <p class="apuntes-pie">Modelo con 2n = 2. Cada X es un cromosoma con dos cromátidas; cada barra, un cromosoma con una.</p>`,
  regla:'La mitosis conserva el número de cromosomas (2n → 2n) y la meiosis lo reduce a la mitad (2n → n).',
  ejemplo:'Una célula somática humana (2n = 46) entra en mitosis. ¿Cuántas cromátidas hay tras la fase S y cuántos cromosomas tiene cada célula hija?',
  pasos:[
   'En G1 hay 46 cromosomas, cada uno con una cromátida.',
   'En la fase S se copia el ADN: siguen siendo 46 cromosomas, pero ahora hay 92 cromátidas hermanas.',
   'Al terminar la mitosis se separan las cromátidas y quedan dos células con 46 cromosomas cada una.'
  ],
  ojo:'No confundas cromosomas con cromátidas: tras la fase S hay el mismo número de cromosomas, pero cada uno tiene dos cromátidas hermanas.',
  ahora:'Compara las etapas con los botones del laboratorio. Cuenta cromosomas y cromátidas antes y después de la fase S y de cada división.',
  nota:'En la fase S se duplica el ADN, pero el número de cromosomas no cambia. Cuenta cromátidas cuando cada cromosoma ya tiene dos.'
 },
 herencia:{
  id:'herencia',
  titulo:'¿Cómo se combinan los alelos?',
  idea:'Un gen es un tramo de ADN y sus versiones son alelos. El genotipo es la combinación de alelos heredada; el fenotipo es el rasgo observable. Un individuo es homocigoto si sus dos alelos son iguales y heterocigoto si son distintos. Con dominancia completa, AA y Aa muestran el rasgo dominante y solo aa muestra el recesivo. Cada gameto lleva un alelo de cada gen y, en la herencia ligada al X, el padre transmite su X a las hijas y su Y a los hijos varones.',
  dibujo:`<table class="apuntes-tabla" aria-label="Cuadrado de Punnett del cruce Pp por pp: los gametos son P y p por un lado y p y p por el otro; salen dos casillas Pp y dos casillas pp, es decir, dos descendientes de flores púrpura y dos de flores blancas por cada cuatro.">
   <thead><tr><th scope="col">×</th><th scope="col">p</th><th scope="col">p</th></tr></thead>
   <tbody><tr><th scope="row">P</th><td>Pp</td><td>Pp</td></tr><tr><th scope="row">p</th><td>pp</td><td>pp</td></tr></tbody>
  </table>
  <p class="apuntes-pie">Cada casilla tiene la misma probabilidad: dos de cada cuatro son Pp (púrpura) y dos son pp (blanca).</p>`,
  regla:'Cada progenitor transmite, al azar, uno de sus dos alelos de cada gen.',
  ejemplo:'Cruza una planta de flores púrpuras heterocigota (Pp) con una de flores blancas (pp). ¿Qué genotipos y fenotipos esperas en la descendencia?',
  pasos:[
   'Escribe los gametos de cada progenitor: Pp produce P y p; pp produce solo p.',
   'Coloca los gametos en la tabla de Punnett: salen dos casillas Pp y dos casillas pp.',
   'Traduce los genotipos al fenotipo: Pp es púrpura por dominancia y pp es blanca. Quedan dos de cada cuatro de cada tipo.'
  ],
  ojo:'Un heterocigoto muestra el carácter dominante, pero transmite el alelo dominante y el recesivo con la misma probabilidad. No confundas su aspecto con sus gametos.',
  ahora:'Elige cada cruce en el laboratorio y cuenta las casillas de la tabla que comparten fenotipo. En el cruce ligado al X, separa primero los hijos varones de las hijas.',
  nota:'Cada casilla de la tabla de Punnett tiene la misma probabilidad. Suma las casillas que comparten el mismo fenotipo.'
 },
 adn:{
  id:'adn',
  titulo:'¿Cómo se emparejan las bases?',
  idea:'Un nucleótido está formado por un fosfato, un azúcar y una base nitrogenada. El ADN tiene desoxirribosa, suele formar una doble hélice y usa las bases A, T, G y C. El ARN tiene ribosa, usa U en lugar de T y suele ser monocatenario. En una doble hebra de ADN, A se empareja con T y G con C; las dos hebras son complementarias y antiparalelas: una va de 5′ a 3′ y la otra de 3′ a 5′.',
  dibujo:`<svg viewBox="0 0 320 176" role="img" aria-label="Dos hebras de ADN paralelas y en sentidos opuestos: la de arriba va de 5 prima a 3 prima y la de abajo de 3 prima a 5 prima. A y T se unen con dos puentes de hidrógeno; G y C, con tres.">
    <path d="M50 28L274 28M266.1 23.7L274 28L266.1 32.3" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <text x="32" y="33" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">5′</text>
    <text x="292" y="33" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">3′</text>
    <path d="M78 28V40" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/><rect x="62" y="40" width="32" height="26" rx="3" fill="#ffe58a" stroke="#091435" stroke-width="2"/><text x="78.0" y="58.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">A</text>
    <path d="M132 28V40" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/><rect x="116" y="40" width="32" height="26" rx="3" fill="#cfe3f5" stroke="#091435" stroke-width="2"/><text x="132.0" y="58.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">T</text>
    <path d="M186 28V40" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/><rect x="170" y="40" width="32" height="26" rx="3" fill="#d3f0dc" stroke="#091435" stroke-width="2"/><text x="186.0" y="58.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">G</text>
    <path d="M240 28V40" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/><rect x="224" y="40" width="32" height="26" rx="3" fill="#ffd0c4" stroke="#091435" stroke-width="2"/><text x="240.0" y="58.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">C</text>
    <line x1="74.0" y1="66" x2="74.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/><line x1="82.0" y1="66" x2="82.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/><line x1="128.0" y1="66" x2="128.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/><line x1="136.0" y1="66" x2="136.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/><line x1="178.0" y1="66" x2="178.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/><line x1="186.0" y1="66" x2="186.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/><line x1="194.0" y1="66" x2="194.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/><line x1="232.0" y1="66" x2="232.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/><line x1="240.0" y1="66" x2="240.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/><line x1="248.0" y1="66" x2="248.0" y2="102" stroke="#c2375f" stroke-width="2.5" stroke-dasharray="4 4"/>
    <path d="M270 140L46 140M53.9 144.3L46 140L53.9 135.7" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <text x="292" y="145" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">5′</text>
    <text x="28" y="145" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">3′</text>
    <path d="M78 128V140" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/><rect x="62" y="102" width="32" height="26" rx="3" fill="#cfe3f5" stroke="#091435" stroke-width="2"/><text x="78.0" y="120.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">T</text>
    <path d="M132 128V140" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/><rect x="116" y="102" width="32" height="26" rx="3" fill="#ffe58a" stroke="#091435" stroke-width="2"/><text x="132.0" y="120.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">A</text>
    <path d="M186 128V140" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/><rect x="170" y="102" width="32" height="26" rx="3" fill="#ffd0c4" stroke="#091435" stroke-width="2"/><text x="186.0" y="120.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">C</text>
    <path d="M240 128V140" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/><rect x="224" y="102" width="32" height="26" rx="3" fill="#d3f0dc" stroke="#091435" stroke-width="2"/><text x="240.0" y="120.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">G</text>
    <text x="105" y="168" text-anchor="middle" font-size="15" font-weight="700" fill="#c2375f">2 puentes</text>
    <text x="213" y="168" text-anchor="middle" font-size="15" font-weight="700" fill="#c2375f">3 puentes</text>
   </svg>
   <p class="apuntes-pie">En el ARN se usa U en lugar de T y suele haber una sola hebra.</p>`,
  regla:'En una doble hebra de ADN, A = T y G = C; cada pareja A–T tiene dos puentes de hidrógeno y cada pareja G–C, tres.',
  ejemplo:'Una molécula de ADN bicatenario tiene 3000 nucleótidos y 700 adeninas. ¿Cuántas citosinas tiene y cuántos puentes de hidrógeno hay?',
  pasos:[
   'Como A = T, hay 700 timinas. Entre adeninas y timinas suman 700 + 700 = 1400 nucleótidos.',
   'El resto son guaninas y citosinas: 3000 − 1400 = 1600. Como G = C, hay 1600 / 2 = 800 citosinas.',
   'Los puentes son 2 por cada pareja A–T (700 parejas) y 3 por cada pareja G–C (800 parejas): 2 × 700 + 3 × 800 = 1400 + 2400 = 3800.'
  ],
  ojo:'Al contar puentes de hidrógeno, cada pareja A–T aporta dos puentes y cada G–C, tres. No sumes dos veces A y T por separado.',
  ahora:'Mueve el deslizador de adeninas y observa cómo cambian A, T, G, C y el número de puentes de hidrógeno.',
  nota:'En el ADN de doble hebra, A = T y G = C. El ARN usa U en lugar de T y suele ser monocatenario.'
 },
 proteinas:{
  id:'proteinas',
  titulo:'¿Cómo se pasa del gen a la proteína?',
  idea:'En la replicación, cada molécula nueva de ADN conserva una hebra original y una recién sintetizada; la helicasa separa las hebras y la ADN polimerasa construye las copias. En la transcripción, la ARN polimerasa lee la hebra molde en sentido 3′ → 5′ y sintetiza el ARNm en sentido 5′ → 3′, cambiando T por U. En la traducción, el ribosoma lee los tripletes del ARNm y los ARNt aportan los aminoácidos. AUG suele marcar el inicio y UAA, UAG y UGA indican la parada.',
  dibujo:`<table class="apuntes-tabla" aria-label="Esquema de la transcripción y la traducción con la secuencia de ejemplo: el ADN codificante es 5′ GAA TGG 3′, el ADN molde es 3′ CTT ACC 5′, el ARNm es 5′ GAA UGG 3′ y los tripletes GAA y UGG corresponden a los aminoácidos Glu y Trp.">
   <thead><tr><th scope="col">Hebra</th><th scope="col">Secuencia y sentido</th></tr></thead>
   <tbody>
    <tr><th scope="row">ADN codificante</th><td>5′–GAA TGG–3′</td></tr>
    <tr><th scope="row">ADN molde</th><td>3′–CTT ACC–5′</td></tr>
    <tr><th scope="row">ARNm</th><td>5′–GAA UGG–3′</td></tr>
   </tbody></table>
   <p class="apuntes-pie">Traducción: GAA → Glu y UGG → Trp. La ARN polimerasa lee el molde de 3′ a 5′ y escribe el ARNm de 5′ a 3′.</p>`,
  regla:'El ARNm es complementario de la hebra molde y lleva U en lugar de T.',
  ejemplo:'La hebra codificante de un gen empieza 5′–GAA TGG–3′. Escribe el ARNm y los dos primeros aminoácidos.',
  pasos:[
   'El ARNm copia la hebra codificante cambiando T por U: queda 5′–GAA UGG–3′.',
   'Comprueba la hebra molde: 3′–CTT ACC–5′, que es la complementaria y antiparalela de la codificante.',
   'Agrupa el ARNm en tripletes: GAA corresponde a Glu y UGG a Trp. El ribosoma une esos dos aminoácidos.'
  ],
  ojo:'La hebra molde es la complementaria de la codificante, no la codificante. Si lees la molde al revés o copias la T sin cambiarla por U, el ARNm sale mal.',
  ahora:'Cambia entre la hebra codificante y la molde y comprueba que el ARNm resultante es el mismo. Después modifica el segundo codón y observa la proteína.',
  nota:'El ARNm se escribe de 5′ a 3′ y lleva U en lugar de T. Los tripletes se leen de tres en tres desde el inicio.'
 },
 mutaciones:{
  id:'mutaciones',
  titulo:'¿Qué tipo de cambio es una mutación?',
  idea:'Una mutación es un cambio en el ADN. Según cuánto abarca, puede ser génica (cambia una o pocas bases de un gen), cromosómica (cambia la estructura de un cromosoma) o genómica (cambia el número de cromosomas). Puede surgir de forma espontánea, por un error de copia, o inducida por agentes como la radiación UV. Su efecto puede ser neutro, perjudicial o beneficioso. Una mutación somática queda en la línea celular afectada; una germinal puede pasar a la descendencia.',
  dibujo:`<svg viewBox="0 0 320 214" role="img" aria-label="Tres tipos de mutación. Génica: en la secuencia G A T cambia una base y queda G T T. Cromosómica: un cromosoma con los segmentos A B C D pierde el segmento C. Genómica: de dos cromosomas de un par se pasa a tres.">
    <text x="6" y="18" text-anchor="start" font-size="15" font-weight="700" fill="#0b5f74">Génica: cambia una base</text>
    <rect x="26" y="28" width="26" height="24" rx="3" fill="#fffdf1" stroke="#091435" stroke-width="2"/><text x="39.0" y="45.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">G</text><rect x="52" y="28" width="26" height="24" rx="3" fill="#fffdf1" stroke="#091435" stroke-width="2"/><text x="65.0" y="45.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">A</text><rect x="78" y="28" width="26" height="24" rx="3" fill="#fffdf1" stroke="#091435" stroke-width="2"/><text x="91.0" y="45.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">T</text>
    <path d="M124 40L180 40M172.1 35.7L180 40L172.1 44.3" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <rect x="204" y="28" width="26" height="24" rx="3" fill="#fffdf1" stroke="#091435" stroke-width="2"/><text x="217.0" y="45.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">G</text><rect x="230" y="28" width="26" height="24" rx="3" fill="#ffb3c4" stroke="#091435" stroke-width="2"/><text x="243.0" y="45.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">T</text><rect x="256" y="28" width="26" height="24" rx="3" fill="#fffdf1" stroke="#091435" stroke-width="2"/><text x="269.0" y="45.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">T</text>
    <text x="6" y="86" text-anchor="start" font-size="15" font-weight="700" fill="#0b5f74">Cromosómica: cambia la estructura</text>
    <rect x="20" y="96" width="22" height="24" rx="3" fill="#cfe3f5" stroke="#091435" stroke-width="2"/><text x="31.0" y="113.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">A</text><rect x="42" y="96" width="22" height="24" rx="3" fill="#ffe58a" stroke="#091435" stroke-width="2"/><text x="53.0" y="113.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">B</text><rect x="64" y="96" width="22" height="24" rx="3" fill="#d3f0dc" stroke="#091435" stroke-width="2"/><text x="75.0" y="113.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">C</text><rect x="86" y="96" width="22" height="24" rx="3" fill="#ffd0c4" stroke="#091435" stroke-width="2"/><text x="97.0" y="113.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">D</text>
    <path d="M124 108L180 108M172.1 103.7L180 108L172.1 112.3" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <rect x="208" y="96" width="22" height="24" rx="3" fill="#cfe3f5" stroke="#091435" stroke-width="2"/><text x="219.0" y="113.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">A</text><rect x="230" y="96" width="22" height="24" rx="3" fill="#ffe58a" stroke="#091435" stroke-width="2"/><text x="241.0" y="113.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">B</text><rect x="252" y="96" width="22" height="24" rx="3" fill="#ffd0c4" stroke="#091435" stroke-width="2"/><text x="263.0" y="113.0" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">D</text>
    <text x="6" y="154" text-anchor="start" font-size="15" font-weight="700" fill="#0b5f74">Genómica: cambia el número</text>
    <path d="M44.5 169.5Q58 186 44.5 202.5M59.5 169.5Q46 186 59.5 202.5" fill="none" stroke="#2f6fb0" stroke-width="6.0" stroke-linecap="round"/>
    <path d="M72.5 169.5Q86 186 72.5 202.5M87.5 169.5Q74 186 87.5 202.5" fill="none" stroke="#2f6fb0" stroke-width="6.0" stroke-linecap="round"/>
    <path d="M124 186L180 186M172.1 181.7L180 186L172.1 190.3" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <path d="M206.5 169.5Q220 186 206.5 202.5M221.5 169.5Q208 186 221.5 202.5" fill="none" stroke="#2f6fb0" stroke-width="6.0" stroke-linecap="round"/>
    <path d="M234.5 169.5Q248 186 234.5 202.5M249.5 169.5Q236 186 249.5 202.5" fill="none" stroke="#2f6fb0" stroke-width="6.0" stroke-linecap="round"/>
    <path d="M262.5 169.5Q276 186 262.5 202.5M277.5 169.5Q264 186 277.5 202.5" fill="none" stroke="#c2375f" stroke-width="6.0" stroke-linecap="round"/>
   </svg>
   <p class="apuntes-pie">Cualquiera de estos cambios puede ser espontáneo o inducido por un agente, como la radiación.</p>`,
  regla:'Génica: cambia un gen. Cromosómica: cambia la estructura de un cromosoma. Genómica: cambia el número.',
  ejemplo:'En un cromosoma, un segmento de varios genes se repite dos veces. ¿Cómo se clasifica este cambio y qué puede ocurrir?',
  pasos:[
   'No cambia una sola base ni el número total de cromosomas: cambia la estructura de un cromosoma, así que es una mutación cromosómica.',
   'Al haber copias extra de esos genes, puede aumentar la dosis de algunas proteínas y alterar el desarrollo.',
   'El efecto depende de los genes afectados: puede ser neutro o perjudicial, y si es germinal puede pasar a la descendencia.'
  ],
  ojo:'No confundas mutación cromosómica con genómica: la cromosómica cambia la estructura de un cromosoma y la genómica cambia el número de cromosomas.',
  ahora:'Pasa por Sustitución, Deleción y Trisomía y fíjate en cuántas letras o cromosomas cambian. Después relaciona cada caso con el nivel génico, cromosómico o genómico.',
  nota:'Una mutación somática queda en las células del tejido afectado; una germinal puede pasar a la descendencia.'
 },
 biotecnologia:{
  id:'biotecnologia',
  titulo:'¿Cómo produce una bacteria una proteína?',
  idea:'La biotecnología usa seres vivos o sus componentes para obtener productos o servicios. Un plásmido es una pequeña molécula de ADN que puede servir de vehículo para introducir un gen en una bacteria. Para obtener una proteína como la insulina se usa una secuencia apta para expresarse en bacterias. Otras aplicaciones del ADN son la identificación mediante regiones variables y la terapia génica para tratar determinadas enfermedades.',
  dibujo:`<svg viewBox="0 0 320 150" role="img" aria-label="Un gen y un plásmido se unen en un plásmido recombinante. La bacteria lo incorpora y fabrica la proteína.">
    <circle cx="38" cy="74" r="20" fill="none" stroke="#2f6fb0" stroke-width="5"/>
    <path d="M22 30H54" fill="none" stroke="#c2375f" stroke-width="6" stroke-linecap="round"/>
    <text x="38" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="#c2375f">gen</text>
    <path d="M66 74L84 74M76.1 69.7L84 74L76.1 78.3" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <circle cx="112" cy="74" r="20" fill="none" stroke="#2f6fb0" stroke-width="5"/>
    <path d="M98.0 60.0A20 20 0 0 1 126.0 60.0" fill="none" stroke="#c2375f" stroke-width="6" stroke-linecap="round"/>
    <path d="M140 74L158 74M150.1 69.7L158 74L150.1 78.3" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <rect x="166" y="46" width="78" height="56" rx="28" fill="#d3f0dc" stroke="#091435" stroke-width="3"/>
    <circle cx="205" cy="74" r="14" fill="none" stroke="#2f6fb0" stroke-width="4"/>
    <path d="M195.2 64.2A14 14 0 0 1 214.8 64.2" fill="none" stroke="#c2375f" stroke-width="6" stroke-linecap="round"/>
    <path d="M250 74L268 74M260.1 69.7L268 74L260.1 78.3" fill="none" stroke="#091435" stroke-width="2" stroke-linecap="round"/>
    <circle cx="284" cy="62" r="6" fill="#ffda00" stroke="#091435" stroke-width="1.5"/><circle cx="296" cy="70" r="6" fill="#ffda00" stroke="#091435" stroke-width="1.5"/><circle cx="286" cy="78" r="6" fill="#ffda00" stroke="#091435" stroke-width="1.5"/><circle cx="298" cy="86" r="6" fill="#ffda00" stroke="#091435" stroke-width="1.5"/>
    <text x="38" y="124" text-anchor="middle" font-size="15" font-weight="700" fill="#2f6fb0">plásmido</text>
    <text x="112" y="124" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">unión</text>
    <text x="205" y="124" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">bacteria</text>
    <text x="284" y="124" text-anchor="middle" font-size="15" font-weight="700" fill="#091435">proteína</text>
   </svg>
   <table class="apuntes-tabla" aria-label="Esquema de cuatro pasos de la biotecnología con plásmidos: cortar el plásmido y el gen, unir el gen al plásmido para formar un plásmido recombinante, introducirlo en una bacteria y seleccionar las bacterias que lo llevan, y producir y purificar la proteína.">
   <thead><tr><th scope="col">Paso</th><th scope="col">Qué ocurre</th></tr></thead>
   <tbody>
    <tr><th scope="row"><span class="apuntes-caja">1.&nbsp;Cortar&nbsp;<span aria-hidden="true">→</span></span></th><td>Se abre el plásmido y se corta el gen</td></tr>
    <tr><th scope="row"><span class="apuntes-caja">2.&nbsp;Unir&nbsp;<span aria-hidden="true">→</span></span></th><td>El gen entra en el plásmido recombinante</td></tr>
    <tr><th scope="row"><span class="apuntes-caja">3.&nbsp;Introducir&nbsp;<span aria-hidden="true">→</span></span></th><td>La bacteria incorpora el plásmido</td></tr>
    <tr><th scope="row"><span class="apuntes-caja">4.&nbsp;Producir&nbsp;<span aria-hidden="true">→</span></span></th><td>La bacteria fabrica la proteína</td></tr>
   </tbody></table>
   <p class="apuntes-pie">Después se recoge y se purifica la proteína.</p>`,
  regla:'Un plásmido sirve de vehículo para introducir un gen en una bacteria y obtener la proteína que codifica.',
  ejemplo:'Un laboratorio quiere obtener una proteína humana a partir de bacterias. Explica por qué introduce el gen en un plásmido y no lo deja suelto.',
  pasos:[
   'Un trozo de ADN suelto se degrada con facilidad y la bacteria no lo copia al dividirse.',
   'El plásmido sí se copia. Si el gen va dentro, pasa también a las bacterias hijas.',
   'Con las señales adecuadas, la bacteria fabrica la proteína humana; después se recoge y se purifica.'
  ],
  ojo:'Un plásmido no es el gen que quieres obtener: es el vehículo que lo lleva a la bacteria. No confundas el vehículo con el producto.',
  ahora:'Avanza por las cuatro etapas del esquema y fíjate en qué ocurre con el plásmido, el gen y la bacteria en cada una.',
  nota:'El plásmido es el vehículo que lleva el gen; la bacteria es la fábrica que produce la proteína.'
 }
}
const topics=[
 ['celula','Célula','Dentro de una célula animal',cell,
  'Una bacteria sin núcleo fabrica proteínas. ¿Qué utiliza?',['Ribosomas','Mitocondrias','Cloroplastos'],0,'Los ribosomas existen tanto en procariotas como en eucariotas.'],
 ['cariotipo','Cariotipo','Encuentra la copia extra',karyotype,
  '¿Qué fórmula corresponde a Klinefelter?',['45,X','47,XXY','47,XY,+18'],1,'XXY suma 44 autosomas y tres cromosomas sexuales. 45,X corresponde a Turner.'],
 ['division','División','¿Qué se reparte?',division,
  'Si 2n = 8, ¿qué queda al terminar la meiosis?',['2 células de 8','4 células de 8','4 células de 4'],2,'Se copia el ADN una vez y hay dos divisiones. Cada célula final tiene n = 4.'],
 ['herencia','Herencia','Cruza los alelos',cross,
  'En XᵈY × XXᵈ, ¿qué porcentaje de los hijos varones estará afectado?',['25 %','50 %','100 %'],1,'Cuenta solo XY y XᵈY. Uno de los dos está afectado. Del total de descendientes, un 25 % son varones afectados y otro 25 % son mujeres afectadas. En conjunto, el 50 % está afectado.'],
 ['adn','ADN y ARN','Cuatro bases, dos reglas',bases,
  'Si hay 1000 adeninas en este modelo, ¿cuántos puentes hay?',['2000','4000','5000'],2,'Hay 1000 parejas A–T y 1000 G–C. Suma 2000 y 3000 puentes.'],
 ['proteinas','Proteínas','Lee el mensaje',protein,
  'Si la codificante es 5′–ATG CTC–3′, ¿qué ARNm se forma?',['AUG CUC','UAC GAG','ATG CTC'],0,'La codificante coincide con el ARNm salvo por el cambio de T a U. La complementaria es la molde.'],
 ['mutaciones','Mutaciones','Tres preguntas para un cambio',()=>{
   choices(['Sustitución','Deleción','Trisomía'],i=>draw(
    'Antes'+row(i===2?['21','21']:['A','B','C','D'])+'↓ Después'+row([['A','B′','C','D'],['A','C','D'],['21','21','21']][i],i===0?1:i===2?2:-1),
    ['Génica. B representa una base sustituida por otra.','Cromosómica. Aquí cada letra es un segmento grande de un cromosoma y se pierde B. Una deleción también puede ser génica si se pierde, por ejemplo, una base dentro de un gen.','Genómica. Aparece una tercera copia del cromosoma 21.'][i]))
 },'La radiación UV cambia una base en una célula de la piel. ¿Cómo la clasificas?',['Genómica espontánea','Génica inducida','Cromosómica inducida'],1,'Cambia una base y conocemos el agente. Es somática y el enunciado no permite deducir su efecto.'],
 ['biotecnologia','Biotecnología','Una fábrica microscópica',plasmid,
  'El gen y el plásmido ya tienen extremos compatibles. ¿Qué enzima sella la unión?',['Helicasa','Enzima de restricción','ADN ligasa'],2,'La enzima de restricción corta. La ligasa une los fragmentos de ADN.']
]
const retos=new Retos(topics.map(t=>t[0]))
const progreso=new Progreso(entregaActual,retos)
const persistir=cuaderno(progreso,openTopic,update)
function openTopic(i){
  update()
  persistir(i)
  const [id,,title,experiment,question,answers,correct,why]=topics[i]
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  $('number').textContent='EXPERIMENTO 0'+(i+1)
  $('title').textContent=title
  const pagina=paginasApuntes[id]
  Apuntes.colocarHoja($('notes'),pagina)
  Apuntes.colocarNota($('nota'),pagina)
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
}
const tabs=topics.map(([id,name],i)=>{
  const b=button('topics',name,()=>openTopic(i))
  b.dataset.reto=id
  return b
})
openTopic(0)
