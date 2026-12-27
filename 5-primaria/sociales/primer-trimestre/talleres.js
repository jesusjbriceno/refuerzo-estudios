;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Talleres9(root,op={}){
const nombres=['Ingeniería hidráulica','Mosaicos','El arco de herradura','Palabras viajeras','La casa de la ciencia','Tres comunidades','Tres encargos en la ciudad']
const sitios=['Huerta','Casa del patio','Mezquita','Zoco','Biblioteca','Medina','Recorrido final']
const ini={agua:[0,0,0],teselas:[0,0,0,0],arco:0,palabras:0,grados:20,ciencia:0,culturas:0,lugares:0,hechos:[]}
const s={...ini,...op.estado}
const el=(p,t,c='',txt='')=>{let e=document.createElement(t);e.className=c;e.textContent=txt;p.append(e);return e}
function btn(p,t,f,c=''){let b=el(p,'button',c,t);b.type='button';b.onclick=f;return b}
const d=el(root,'dialog','taller9');d.ariaLabel='Los talleres de Córdoba'
const cab=el(d,'header');btn(cab,'Talleres',()=>ver(-1));let medalla=btn(cab,'',()=>ver(listo()?7:-1));btn(cab,'Volver a la ciudad',()=>d.close())
let area=el(d,'div','area9'),fig=el(area,'div','fig9'),texto=el(area,'section'),aviso,actual=-1
const listo=()=>[0,6].every(j=>s.hechos.includes(j))
const guardar=()=>op.guardar?.(JSON.parse(JSON.stringify(s)))
const p=t=>el(texto,'p','',t),titulo=t=>el(texto,'h2','',t)
const svg=(v,label,html)=>{fig.innerHTML='<svg role="img" aria-label="'+label+'" viewBox="'+v+'">'+html+'</svg>'}
function imagen(n,alt){let im=el(fig,'img');im.alt=alt;im.src=op.imagen?op.imagen(n):'soc5-'+n+'.webp'}
function pista(t){aviso.textContent=t;aviso.scrollIntoView({block:'nearest'})}
function fin(){let antes=listo();if(!s.hechos.includes(actual))s.hechos.push(actual);guardar();if(!antes&&listo()){op.resolver?.('cordoba');ver(7)}else ver(actual)}
function ver(i){
actual=i;fig.replaceChildren();texto.replaceChildren();d.scrollTop=0;aviso=document.createElement('p');aviso.setAttribute('role','status');aviso.className='pista9'
medalla.textContent=listo()?'✦ Astrolabio':'Pruebas · '+[0,6].filter(j=>s.hechos.includes(j)).length+' / 2'
if(i<0){imagen('sala','Sala de estudio cordobesa');titulo('Los talleres de Córdoba');p('Dos pruebas recuperan el astrolabio. Explora los demás talleres a tu ritmo.')
for(let j of [0,6,1,2,3,4,5])btn(texto,(s.hechos.includes(j)?'✓ ':j===0||j===6?'✦ ':'')+nombres[j]+' · '+sitios[j],()=>ver(j));return}
if(i===7){imagen('astrolabio','Recreación de un astrolabio de latón');titulo('El astrolabio de Córdoba');p('¡Tercera reliquia recuperada! Has repartido el agua entre dos parcelas y has identificado tres lugares por las actividades que se realizan allí.');p('Con la regla móvil del dorso, llamada alidada, se podía medir la altura de una estrella sobre el horizonte. El disco plano representa el cielo. ¿Recuerdas los aros de la esfera armilar de la biblioteca?');btn(texto,'Medir una estrella',()=>{if(s.ciencia===3){s.ciencia=0;s.grados=20;repite.add(4);guardar()}ver(4)});btn(texto,'Ver el reloj',()=>{d.close();op.reloj?.()});return}
el(texto,'small','',sitios[i].toUpperCase());titulo(nombres[i])
;[agua,mosaico,arco,palabras,ciencia,culturas,lugares][i]()
if(s.hechos.includes(i)&&!repite.has(i)){el(texto,'p','pista9','✓ '+['El agua llega a las dos parcelas a la vez.','Las cuatro piezas forman un rombo simétrico.','Las dovelas se prolongan por debajo del diámetro.','Has reconocido seis palabras de origen árabe.','Has medido un ángulo y relacionado números y medicina con la transmisión del saber.','Intercambio y desigualdad podían coexistir.','Has justificado tres destinos.'][i]);btn(texto,'Elegir otro taller',()=>ver(-1));btn(texto,'Practicar de nuevo',()=>{let k=['agua','teselas','arco','palabras','ciencia','culturas','lugares'][i];s[k]=i===0?[0,0,0]:i===1?[0,0,0,0]:0;if(i===4)s.grados=20;repite.add(i);guardar();ver(i)})}
texto.append(aviso)
}
const repite=new Set(s.hechos.filter(i=>[!s.agua.every(Boolean),s.teselas.join('')!=='2310',s.arco<3,s.palabras<6,s.ciencia<3,s.culturas<3,s.lugares<3][i]))
function agua(){
let [y,a,b]=s.agua,iz=y&&a,de=y&&b
svg('0 0 480 340','Acequia con dos ramales. A '+(iz?'regada':'seca')+', B '+(de?'regada':'seca'),'<rect width="480" height="340" rx="14" fill="#eed099"/><path d="M0 40H480M240 40V111" stroke="#2797b2" stroke-width="26"/>'+[113,367].map((x,j)=>'<rect x="'+(x-85)+'" y="221" width="170" height="104" rx="12" fill="'+((j?de:iz)?'#4c8051':'#966238')+'"/><path d="M240 111H'+x+'V227" fill="none" stroke="'+((j?de:iz)?'#218fb3':'#ab895e')+'" stroke-width="18"/><path d="M'+(x-18)+' 164h36" stroke="'+((j?b:a)?'#4d8045':'#692f20')+'" stroke-width="10"/><text x="'+x+'" y="281" text-anchor="middle" fill="white" font-size="24">'+(j?'B':'A')+' · '+((j?de:iz)?'regada':'seca')+'</text>').join('')+'<circle cx="240" cy="111" r="32" fill="#62432d"/><path d="M240 79V111'+(y?'M208 111H272':'V143')+'" stroke="#8ae3f3" stroke-width="12"/><text x="26" y="48" fill="white" font-size="23">Canal</text>')
p('La noria ya elevó el agua. Coloca una bifurcación en el canal y regula las dos compuertas. ¿Cómo regarías ambas parcelas a la vez?')
if(iz&&de&&s.hechos.includes(0)&&!repite.has(0))return
;['Unión','Compuerta A','Compuerta B'].forEach((n,j)=>btn(texto,n+' · '+(j?(s.agua[j]?'abierta':'cerrada'):(y?'en T':'recta')),()=>{s.agua[j]=1-s.agua[j];guardar();ver(0)}))
btn(texto,'Comprobar el riego',()=>{if(iz&&de){repite.delete(0);fin();return}pista(!y?'La pieza recta no conecta con los lados. Cambia la unión.':'Mira qué ramal sigue seco y abre su compuerta.')})}
function mosaico(){
let g=el(fig,'div','teselas9'),dest=[2,3,1,0];let ok=s.teselas.every((n,i)=>n===dest[i])
s.teselas.forEach((v,i)=>{let b=btn(g,'',()=>{if(s.hechos.includes(1)&&!repite.has(1))return;s.teselas[i]=(v+1)%4;guardar();ver(1);fig.querySelectorAll('button')[i].focus()});b.ariaLabel='Pieza '+(i+1)+', ángulo de color '+['arriba izquierda','arriba derecha','abajo derecha','abajo izquierda'][v];b.innerHTML='<span style="transform:rotate('+v*90+'deg)"></span>'})
p('Los artesanos combinaban figuras geométricas para cubrir superficies. Aquí cada pulsación gira una tesela un cuarto de vuelta.')
p('Forma un rombo turquesa haciendo que las cuatro esquinas de color se encuentren en el centro. Comprueba la simetría vertical y horizontal.')
btn(texto,'Comprobar el mosaico',()=>{if(ok){repite.delete(1);fin()}else pista('Revisa la pieza '+(1+s.teselas.findIndex((v,i)=>v!==dest[i]))+'. Su esquina de color debe tocar el centro.')})}
function arco(){
let a=s.arco,partes='';const pos=(ang,r)=>[230+r*Math.cos(ang*Math.PI/180),182+r*Math.sin(ang*Math.PI/180)].join(' ')
for(let j=0;j<15;j++){let t=150+j*16;if((a<2&&j!==7)||(a<3&&j===7))continue;partes+='<path d="M'+pos(t,160)+' A160 160 0 0 1 '+pos(t+16,160)+' L'+pos(t+16,112)+' A112 112 0 0 0 '+pos(t,112)+'Z" stroke="#583326" fill="'+(j%2?'#f7d99d':'#b64932')+'"/>'}
svg('0 0 460 360','Arco de herradura en '+a+' de 3 fases','<rect width="460" height="360" fill="#f3d9aa"/><circle cx="230" cy="182" r="136" stroke="#8f7752" stroke-dasharray="5 6" fill="none"/><path d="M50 182H410" stroke="#826744" stroke-dasharray="6 4"/>'+(a?'<path d="M112 243V350M348 243V350" stroke="#7d5240" stroke-width="44"/><path d="M78 247H146M314 247H382" stroke="#51352a" stroke-width="18"/>':'')+partes)
p('Reconstruye el esquema del arco inferior de la mezquita. En un arco de herradura la curva continúa por debajo de la línea del diámetro y se estrecha en los extremos.')
if(a<3){p('Suponemos que un armazón provisional sostiene las piezas.');[2,0,1].forEach(k=>{if(k>=a)btn(texto,['Columnas y apoyos','Dovelas laterales','Clave central'][k],()=>{if(a!==k)return pista(a?'Coloca las piezas a los lados antes de cerrar arriba.':'Busca qué sostiene el arco.');s.arco++;guardar();if(a===2){repite.delete(2);fin()}else ver(2)})})}}
function quiz(k,lista){
let j=s[k];if(j>=lista.length)return
let [q,ops,correcta,ayuda]=lista[j];p((j+1)+' / '+lista.length+' · '+q)
ops.forEach((t,n)=>btn(texto,t,()=>{if(n!==correcta)return pista(ayuda);s[k]++;guardar();if(s[k]===lista.length){repite.delete(actual);fin()}else ver(actual)}))}
function palabras(){
imagen('zoco','Mercado de Córdoba');p('El castellano incorporó muchas palabras a través del árabe hispánico. Relaciona cada pista con su palabra.')
let vocab=[['Acequia','Canal que lleva agua a los cultivos'],['Almohada','Sirve para apoyar la cabeza al dormir'],['Aceite','Se obtiene al prensar aceitunas'],['Alcalde','Hoy preside un ayuntamiento. Su origen se relaciona con un juez'],['Azúcar','Endulza y puede proceder de la caña'],['Almacén','Lugar donde se guardan mercancías']]
quiz('palabras',vocab.map(([w,q],i)=>{let ops=[vocab[(i+2)%6][0],vocab[(i+1)%6][0]];ops.splice((i+1)%3,0,w);return [q,ops,(i+1)%3,'Empieza por «'+w.slice(0,3).toLowerCase()+'» y termina en «'+w.slice(-2)+'».']}))}
function ciencia(){
if(!s.ciencia){
p('La altura de una estrella es el ángulo entre el horizonte y la línea que apunta hacia ella. Mueve la regla hasta alcanzar la estrella dorada. Es una simulación del principio de medida.')
const r=el(texto,'input');r.type='range';r.min=0;r.max=90;r.step=5;r.value=s.grados;r.ariaLabel='Altura en grados';let out=el(texto,'output')
function pintar(){let a=s.grados*Math.PI/180;out.textContent=s.grados+'° sobre el horizonte';svg('0 0 420 340','Regla a '+s.grados+' grados. Objetivo a 60 grados.','<path d="M50 300 H380 M50 300V20 M50 40A260 260 0 0 1 310 300" fill="none" stroke="#e8bd70" stroke-width="3"/><text x="180" y="85" fill="#ffd367" font-size="39" text-anchor="middle">★</text><path d="M50 300L'+(50+260*Math.cos(a))+' '+(300-260*Math.sin(a))+'" stroke="#74e4d7" stroke-width="6"/><text x="246" y="327" fill="white" font-size="18">Horizonte</text>')}
r.oninput=()=>{s.grados=+r.value;guardar();pintar()};pintar();btn(texto,'Leer la altura',()=>{if(s.grados!==60)return pista(s.grados<60?'Eleva un poco la regla.':'Baja un poco la regla.');s.ciencia=1;guardar();ver(4)});return}
imagen('biblioteca','Biblioteca y mesa de escritura');p('La regla marcaba 60°. Ahora ayuda a organizar los trabajos de la biblioteca.')
quiz('ciencia',[null,['Un copista prepara 3 cuadernos de 12 hojas. Si se escribe por ambas caras, ¿cuántas caras hay?',['36','72','24'],1,'Cada hoja tiene dos caras. Multiplica 3 por 12 y luego por 2.'],['Dos copias de un tratado médico describen la misma planta con palabras distintas. ¿Cómo investigarías la diferencia?',['Compararía ambas con otros manuscritos y dibujos.','Conservaría solo la más bonita.'],0,'Un copista puede cometer errores. Busca otras versiones.']])}
function culturas(){
imagen('medina','Calle de la medina');p('En al-Ándalus vivían musulmanes, judíos y cristianos. Muchos compartían el árabe. Sus derechos y obligaciones no eran iguales y cambiaron según el lugar y la época.')
quiz('culturas',[['Hasday ibn Shaprut fue médico y diplomático judío en la corte de califas musulmanes de Córdoba. ¿Qué demuestra su trabajo?',['Que todos tenían los mismos derechos.','Que hubo colaboración entre personas de religiones distintas.'],1,'Un ejemplo de colaboración no demuestra igualdad de derechos.'],['Muchos cristianos y judíos podían mantener su religión y estaban sujetos a tributos específicos. ¿Cómo explicarías esa situación?',['Había prácticas religiosas distintas y diferencias legales.','Todas las personas debían practicar una única religión.'],0,'Conservar la religión no significaba vivir bajo las mismas normas.'],['En el siglo XII, bajo los almohades, hubo persecuciones y familias que tuvieron que marcharse. ¿Podemos describir ocho siglos con un solo ejemplo?',['Sí, todo fue igual.','No. Hay que comparar momentos de intercambio y de conflicto.'],1,'Compara los siglos X y XII.']])}
function lugares(){
let casos=[['zoco','Una familia quiere vender higos por peso.',['Zoco, porque hay balanzas para pesar mercancías.','Baños, porque hay pilas.'],0,'Busca dónde se comercia.'],['banos','Una persona quiere lavarse en salas con distintas temperaturas.',['Biblioteca, porque allí se hacen copias.','Hammam, porque dispone de salas de baño.'],1,'Recuerda el horno y las pilas de agua.'],['biblioteca','Un estudiante necesita cotejar dos copias de un manuscrito.',['Huerta, porque tiene compuertas.','Biblioteca, porque reúne ejemplares para leer y comparar.'],1,'Busca dónde se conservan libros.']]
imagen(casos[s.lugares]?.[0]||'puerta','Escenario de Córdoba');p('Escoge el lugar y la razón que resuelven cada encargo.');quiz('lugares',casos.map(x=>x.slice(1)))}
return {abrir(i=-1){ver(i);if(!d.open)d.showModal()},desmontar(){d.close();d.remove()}}
}
S.Talleres9=Talleres9;
})(typeof globalThis!=='undefined'?globalThis:this)
