;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Fronteras(root,op={}){
const {pilares,etapas,mensajes,moneda}=S.DatosFronteras
const el=(p,t,c='',txt='')=>{let e=document.createElement(t);e.className=c;e.textContent=txt;p.append(e);return e}
function btn(p,t,f,c=''){let b=el(p,'button',c,t);b.type='button';b.onclick=f;return b}
function foto(p,n,alt,c=''){let x=el(p,'img',c);x.alt=alt;x.src=op.imagen?op.imagen(n):'soc5-'+n+'.webp';return x}
const d=el(root,'dialog','viaje6 viaje7');d.ariaLabel='El ascenso de al-Ándalus'
const cab=el(d,'header');el(cab,'b','','VIAJE 02   /   AL-ÁNDALUS');const premio=btn(cab,'',()=>ver(7));btn(cab,'Observatorio',()=>d.close())
const nav=el(d,'nav'),main=el(d,'div','v6main'),escena=el(main,'div','escena'),box=el(main,'section')
const tabs=['La sala','Islam','711','Etapas','Mensajero','Mesa','Ceca'].map((n,i)=>btn(nav,n,()=>ver(i)))
let s={pilar:0,cruce:0,cartas:0,orden:0,caras:[],prueba:0,...op.estado},paso=0,era=0,cara=0,nota
const completo=()=>s.orden===7&&s.prueba===4
let entregada=completo()
function guardar(txt=''){op.guardar?.(JSON.parse(JSON.stringify(s)));if(completo()&&!entregada){entregada=true;op.resolver?.('fronteras');ver(7)}else ver(paso,txt)}
const p=t=>el(box,'p','',t),titulo=t=>el(box,'h2','',t),fila=()=>el(box,'div','fila'),pista=t=>nota.textContent=t
function ver(i,txt=''){
paso=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));premio.textContent=completo()?'✦ Dírham':'Pruebas · '+((s.orden===7?1:0)+(s.prueba===4?1:0))+' / 2'
escena.replaceChildren();box.replaceChildren();d.scrollTop=0;nota=el(box,'div','aviso',txt);nota.setAttribute('role','status')
let n=['sala','sala','estrecho',era===6?'granada':'sala','sala','sala','ceca',completo()?'ceca':'sala'][i]
foto(escena,n,{sala:'Sala de cartografía imaginada en Córdoba',granada:'Recreación de la Alhambra',estrecho:'Travesía del estrecho de Gibraltar',ceca:'Taller de acuñación'}[n],'fondo')
;[sala,islam,cruce,etapasVista,mensajero,mesa,ceca,final][i]();box.append(nota)
}
function sala(){
foto(escena,'leo-curiosidad','Leo, el personaje de la torre, observando las fichas','vega');titulo('El ascenso de al-Ándalus')
p('Leo ha mezclado las fichas del archivo. Dos dicen «Córdoba», pero una habla de un emir y la otra de un califa. ¿Cómo pueden ser correctas las dos?')
p('Al-Ándalus fue el nombre que recibieron los territorios de la península ibérica bajo poder musulmán. Sus límites cambiaron durante casi ocho siglos.')
p('Para recuperar el dírham, ordena las etapas en la Mesa e investiga la moneda en la Ceca. Puedes consultar las pistas en cualquier momento.')
btn(box,'Empezar por el islam',()=>ver(1),'oro');btn(box,'Consultar las siete etapas',()=>ver(3))}
function islam(){
titulo('El islam y sus cinco pilares')
p('El islam surgió en Arabia en el siglo VII. Para los musulmanes, Mahoma es el profeta que recibió la revelación recogida en el Corán. En 622 viajó de La Meca a Medina. Esta migración, la Hégira, marca el inicio del calendario islámico.')
p('El islam se extendió desde Arabia por Oriente Próximo y el norte de África. Una religión puede reunir a personas de muchas lenguas y pueblos.')
if(s.pilar===5){p('Has relacionado las cinco prácticas.');btn(box,'Cruzar el estrecho',()=>ver(2),'oro');btn(box,'Volver a practicar',()=>{s.pilar=0;guardar()});return}
let k=[2,4,0,3,1][s.pilar];el(box,'b','',s.pilar+1+' / 5 · '+pilares[k][1]);let r=fila();pilares.forEach(([t],j)=>btn(r,t,()=>{if(j!==k)return pista(t+' significa '+pilares[j][1].toLowerCase()+' Prueba de nuevo.');s.pilar++;guardar('Correcto · '+t)}))}
function cruce(){
titulo('711 · El paso del estrecho')
p('Un ejército dirigido por Tariq, formado en gran parte por bereberes del norte de África, cruzó el estrecho de Gibraltar. Derrotó al rey visigodo Rodrigo en la batalla conocida como Guadalete.')
p('Las luchas por el trono visigodo facilitaron el avance. Hubo enfrentamientos y pactos. La conquista duró varios años y no abarcó por igual todo el territorio.')
let puntos=['Norte de África','Estrecho de Gibraltar','Sur de Hispania'];p('Traza la ruta de Tariq desde su punto de partida.')
el(box,'b','',puntos.slice(0,s.cruce).join(' → '));let r=fila()
if(s.cruce<3)[2,0,1].forEach(k=>{if(k>=s.cruce)btn(r,puntos[k],()=>{if(k!==s.cruce)return pista(s.cruce?'Busca el paso marítimo.':'El viaje empezó en la costa africana.');s.cruce++;guardar()})})
else btn(box,'Seguir hasta Córdoba',()=>ver(3),'oro')}
function etapasVista(){
titulo('Siete momentos de al-Ándalus');let r=fila()
etapas.forEach(([a,t],j)=>{let b=btn(r,j+1,()=>{era=j;ver(3)});b.ariaLabel=t;b.setAttribute('aria-pressed',String(j===era))})
let [a,t,desc]=etapas[era];p(a);el(box,'h3','',t);p(desc)
p('Las etapas se solapan. Hubo nuevos periodos de taifas al debilitarse los imperios norteafricanos.')
btn(box,era===6?'Ir a la mesa':'Etapa siguiente',()=>{if(era===6)ver(5);else{era++;ver(3)}},'oro')}
function mensajero(){
titulo('El correo del tiempo')
if(s.cartas===3){p('¡Tres entregas! Córdoba, Toledo y Granada fueron centros de poder en momentos diferentes.');btn(box,'Repetir la ruta',()=>{s.cartas=0;guardar()});return}
let [a,t,l,ayuda]=mensajes[s.cartas];p(a+' · '+t);p('Elige el destino en el mapa o en la lista.')
const mapa=el(escena,'div','mapita')
const sitios=['Toledo','Córdoba','Granada'];let svg='<svg aria-hidden="true" viewBox="0 0 690 540"><path d="'+S.AtlasDatos.costa+'" stroke="#513216" stroke-width="5" fill="#eac88d"/>'
sitios.forEach((nombre,k)=>{let [x,y]=S.AtlasDatos.ciudades[nombre];x=(x+10)*50;y=(44-y)*65;let dx=[115,-141,133][k],dy=[-49,-42,5][k];svg+='<path d="M'+x+' '+y+'l'+dx+' '+dy+'" stroke="#613517" stroke-width="4"/><circle cx="'+x+'" cy="'+y+'" r="10" fill="#9c3024"/>';let f=()=>{if(nombre!==l)return pista(ayuda);s.cartas++;guardar('Entrega completada en '+l+'.')};let b=btn(mapa,nombre,f);b.style.left=(x+dx)*100/690+'%';b.style.top=(y+dy)*100/540+'%';btn(box,nombre,f)})
mapa.insertAdjacentHTML('afterbegin',svg+'</svg>');p('Son tres viajes en fechas distintas. El mapa muestra ubicaciones actuales sin fronteras políticas.')}
function mesa(){
titulo('Prueba 1 · El archivo')
p('Ordena las etapas según cuándo empezaron. Las fichas colocadas quedan en el tablero.')
let lista=el(escena,'ol','tablero');etapas.forEach(([a,t],j)=>el(lista,'li','',j<s.orden?t+' · '+a:'···'))
if(s.orden===7){p('¡Archivo reconstruido! El califato está entre el emirato independiente y las primeras taifas.');btn(box,completo()?'Ver el dírham':'Entrar en la ceca',()=>ver(completo()?7:6),'oro');return}
el(box,'b','', 'Ficha '+(s.orden+1)+' de 7');let r=fila()
;[3,1,6,0,5,2,4].forEach(j=>{if(j>=s.orden)btn(r,etapas[j][1],()=>{if(j!==s.orden)return pista('Busca la etapa que comienza en '+etapas[s.orden][0]+'. '+etapas[s.orden][2]);s.orden++;guardar('Bien situada · '+etapas[j][1])})})
btn(box,'Consultar el archivo',()=>{era=s.orden;ver(3)})}
function mostrarMoneda(){
let m=btn(escena,'',()=>{cara=1-cara;if(!s.caras.includes(cara))s.caras.push(cara);guardar()},'dirham');m.ariaLabel='Girar moneda';el(m,'small','',cara?'AUTORIDAD':'CECA');el(m,'b','',cara?'Abderramán III':'Medina Azahara');el(m,'small','',cara?'CALIFA':'348 H')
}
function ceca(){
titulo('Prueba 2 · La ceca');mostrarMoneda()
p('La ceca es el taller donde se acuñan monedas. Este esquema resume datos de un dírham del MARQ. Las palabras en español son pistas, no una copia de la inscripción.')
p(cara?'Emisor · Abderramán III, califa de Córdoba.':'Dírham de plata · Medina Azahara, cerca de Córdoba. El año 348 de la Hégira corresponde a 959–960 de nuestro calendario.')
btn(box,'Girar la moneda',()=>escena.querySelector('.dirham').click(),'oro')

if(s.caras.length<2){p('Examina también la otra cara.');return}
if(s.prueba===4){p('¡Pieza identificada!');btn(box,completo()?'Ver la reliquia':'Ordenar el archivo',()=>ver(completo()?7:5));return}
let [q,a,k,h]=moneda[s.prueba];p((s.prueba+1)+' / 4 · '+q);a.forEach((t,j)=>btn(box,t,()=>{if(j!==k)return pista(h);s.prueba++;guardar('Correcto. '+h)}))}
function final(){
if(!completo()){titulo('Dos pruebas para Leo');btn(box,(s.orden===7?'✓ ':'')+'Ordenar las etapas',()=>ver(5));btn(box,(s.prueba===4?'✓ ':'')+'Identificar el dírham',()=>ver(6));return}
mostrarMoneda();titulo('¡El dírham del califato!');p('Leo tenía dos fichas válidas. Córdoba fue capital del emirato y después del califato. En 929 cambió el título del gobernante sin que cambiara la capital.');p('La segunda pieza del reloj es una representación de la moneda de Medina Azahara.');btn(box,'Ver el reloj',()=>d.close(),'oro')}
return {abrir(){ver(paso);d.showModal()},desmontar(){d.close();d.remove()}}
}
S.Fronteras=Fronteras;
})(typeof globalThis!=='undefined'?globalThis:this)
