;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Toledo(root,op={}){
const img=n=>op.imagen?op.imagen(n):'soc5-'+n+'.webp'
const el=(p,t,c='',txt='')=>{let e=document.createElement(t);e.className=c;e.textContent=txt;p.append(e);return e}
function btn(p,t,f,c=''){let b=el(p,'button',c,t);b.type='button';b.onclick=f;return b}
function foto(p,n,alt,c=''){let x=el(p,'img',c);x.alt=alt;x.src=img(n);return x}
const d=el(root,'dialog','viaje6');d.ariaLabel='El último legado de Roma'
const cab=el(d,'header');el(cab,'b','','VIAJE 01   /   HISPANIA');const premio=btn(cab,'',()=>ver(6));btn(cab,'Observatorio',()=>d.close())
const nav=el(d,'nav'),main=el(d,'div','v6main'),escena=el(main,'div','escena'),box=el(main,'section'),mens=el(box,'div','aviso')
const tabs=['Toledo','Yacimiento','Clasificar','Reyes','Fechas','Orfebrería'].map((n,i)=>btn(nav,n,()=>ver(i)))
let estado={orden:0,piezas:[],motivo:false,cavas:[0,0,0],clases:[],reyes:[],...op.estado},paso=0,rey=0,casilla=0,nota,acciones
const s=estado,completo=()=>s.orden===3&&s.motivo&&s.piezas.length===3
let entregada=completo()
function guardar(){op.guardar?.(JSON.parse(JSON.stringify(s)));if(completo()&&!entregada){entregada=true;op.resolver?.('toledo');ver(6);return true}}
function p(t){return el(box,'p','',t)}
function titulo(t){el(box,'h2','',t)}
function pista(t){nota.textContent=t}
function fila(){return el(box,'div','fila')}
function fondo(n,alt){foto(escena,n,alt,'fondo')}
function ver(i,txt=''){
paso=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));premio.textContent=completo()?'✦ Corona votiva':'Pruebas · '+((s.orden===3?1:0)+(s.motivo?1:0))+' / 2'
escena.replaceChildren();box.replaceChildren();d.scrollTop=0;main.dataset.vista=i;nota=el(box,'div','aviso',txt);nota.setAttribute('role','status')
;[ciudad,cavar,clasificar,galeria,fechas,taller,vitrina][i]();box.append(nota)
}
function ciudad(){
fondo('toledo','Recreación de Toledo sobre el Tajo');foto(escena,'vega-descubrimiento','Vega, la exploradora, junto al Tajo','vega')
titulo('El último legado de Roma')
p('Vega ha encontrado una corona con cadenas. ¿Se la pondría un rey en la cabeza? Averigua qué ocurrió en Toledo y cómo se usaba la joya.')
const lecciones=[
['¿Qué pasó con Roma?','En 395 el Imperio romano quedó dividido en Oriente y Occidente. En 476 fue depuesto el último emperador romano de Occidente. El Imperio de Oriente continuó. Las calzadas, las ciudades y el latín siguieron en uso.'],
['¿Quién llegó a Hispania?','Suevos, vándalos y alanos llegaron en 409. Los visigodos, un pueblo germánico, entraron después como aliados de Roma. Tras perder gran parte de sus dominios en la Galia, consolidaron su reino en Hispania. Toledo fue su capital.'],
['¿Cómo vivía la población?','La mayoría vivía en el campo, cultivaba cereales o cuidaba el ganado. Había grandes propietarios, campesinos libres y personas esclavizadas. En las ciudades trabajaban comerciantes y artesanos. Los obispos participaban en los concilios de Toledo.'],
['¿Cómo terminó el reino?','En 711 un ejército dirigido por Tariq cruzó el estrecho y derrotó al rey Rodrigo. El reino visigodo se deshizo y comenzó la conquista musulmana. El control de la Península cambió a lo largo de varios años.']]
lecciones.forEach(([q,a])=>{let dt=el(box,'details');el(dt,'summary','',q);el(dt,'p','',a)})
p('Para recuperar la corona, resuelve Fechas y Orfebrería. Los demás talleres te dan pistas.')
btn(box,'Explorar el yacimiento',()=>ver(1),'oro')
}
const objetos=[
['moneda','Denario de plata','Una ficha del equipo lo fecha en el siglo II. El perfil representa a un emperador.','Hispania romana','Los visigodos también acuñaron monedas. Aquí la fecha permite decidir.'],
['fibula','Fíbula de águila','Este broche de los siglos V y VI sujetaba la ropa. Su forma recuerda a un águila.','Época visigoda','El estilo ayuda a fechar la pieza, pero no identifica por sí solo el origen de quien la usó.'],
['lucerna','Lucerna de barro','La ficha la sitúa en el siglo III. Una mecha absorbía el aceite y daba luz.','Hispania romana','Las lámparas siguieron usándose después. Fíjate en el siglo de esta pieza.']]
function cavar(){
fondo('excavar','Excavación simulada con tres sectores');let grid=el(escena,'div','sectores')
s.cavas.forEach((v,j)=>{let b=btn(grid,(v===2?'✓ ':'')+'ABC'[j],()=>{casilla=j;ver(1)});b.setAttribute('aria-pressed',String(j===casilla))})
let v=s.cavas[casilla],o=objetos[casilla];titulo('Sector '+ 'ABC'[casilla]+' · '+['Superficie','Capa de tierra','Hallazgo'][v])
p('Simulación de una excavación dirigida. Cada letra corresponde a un sector distinto. La posición de cada objeto se registra antes de moverlo.')
if(v<2){p(v?'Asoma una pieza delicada. Retira el polvo sin rayarla.':'Primero registra dónde está el sector. Elige la herramienta adecuada.')
let r=fila();['Cuadrícula y ficha','Pincel suave','Pico'].forEach((t,j)=>btn(r,t,()=>{if(j!==v)return pista(v?'Usa algo suave que no dañe la superficie.':'Anota primero las coordenadas del sector.');s.cavas[casilla]++;guardar();ver(1)}))}
else{foto(box,o[0],o[1],'mini');el(box,'b','',o[1]);p(o[2]);let k=s.cavas.findIndex(n=>n<2);btn(box,k<0?'Clasificar los hallazgos':'Ir al sector '+'ABC'[k],()=>{if(k<0)return ver(2);casilla=k;ver(1)},'oro')}
p('Hallazgos registrados · '+s.cavas.filter(n=>n===2).length+' de 3')
}
function clasificar(){
let j=objetos.findIndex((o,k)=>!s.clases.includes(k));if(j<0){fondo('excavar','Yacimiento');titulo('Tres fichas completas');objetos.forEach(o=>p(o[1]+' · '+o[3]+'. '+o[4]));btn(box,'Conocer a los reyes',()=>ver(3));return}
let o=objetos[j];foto(escena,o[0],o[1],'retrato');titulo('Archivo · '+(j+1)+' de 3');p('El museo presta estas reproducciones para practicar, aunque aún no hayas excavado.');p(o[1]+'. '+o[2]);p('¿A qué época corresponde este ejemplo?')
;['Hispania romana','Época visigoda'].forEach(t=>btn(box,t,()=>{if(t!==o[3])return pista('Los siglos II y III son anteriores a la llegada de los visigodos. '+o[4]);s.clases.push(j);guardar();ver(2,'Bien. '+o[4])}))
}
const reyes=[['Leovigildo','585','Incorporó el reino suevo del noroeste y amplió el territorio que controlaba.','La incorporación del reino suevo'],['Recaredo','589','Hizo pública su conversión al catolicismo en el III Concilio de Toledo. Antes, los reyes visigodos seguían el cristianismo arriano.','El III Concilio de Toledo'],['Recesvinto','654','Promulgó el Liber Iudiciorum, un código de leyes común para la población del reino. Su nombre aparece en una corona del tesoro de Guarrazar.','El código de leyes']]
function galeria(){
let [nom,a,b]=reyes[rey];foto(escena,nom.toLowerCase(),'Retrato imaginado de '+nom,'retrato');titulo(nom+' · '+a)
let r=fila();reyes.forEach(([n],j)=>btn(r,(s.reyes.includes(j)?'✓ ':'')+n,()=>{rey=j;ver(3)}))
p(b);p('¿Qué pista guardarías junto a este retrato imaginado?')
;[2,0,1].forEach(k=>btn(box,reyes[k][3],()=>{if(k!==rey)return pista('Revisa si el texto habla de tierras, religión o leyes.');if(!s.reyes.includes(rey))s.reyes.push(rey);guardar();let j=reyes.findIndex((_,n)=>!s.reyes.includes(n));if(j<0)return ver(4,'¡Has identificado a los tres reyes!');rey=j;ver(3,'¡Correcto! Busca otra pista.')}))}
function fechas(){
fondo('toledo','Toledo y el río Tajo');titulo('Prueba 1 · El orden perdido')
let hechos=['Fin del Imperio romano de Occidente','III Concilio de Toledo con Recaredo','Inicio de la conquista musulmana'],anios=[476,589,711]
p('Elige el hecho que corresponde a cada año, del más antiguo al más reciente.')
anios.forEach((a,j)=>el(box,'div','fecha',a+'  ·  '+(s.orden>j?'✓ '+hechos[j]:s.orden===j?'¿Qué ocurrió?':'…')))
if(s.orden<3){for(let k of [1,2,0])if(k>=s.orden)btn(box,hechos[k],()=>{if(k!==s.orden)return pista(['Primero desaparece el poder imperial en Occidente. Los visigodos ya estaban en Hispania.','Busca al rey que hizo pública su conversión.'][s.orden]);s.orden++;if(!guardar())ver(4)})}
else{p('¡Bien! Entre 476 y 711 pasaron 235 años.');btn(box,s.motivo?'Ver la corona':'Ir al taller',()=>ver(s.motivo?6:5),'oro')}}
function taller(){
fondo('taller','Taller de un orfebre');let panel=el(escena,'div','joya')
const partes=['Cadenas de suspensión','Aro de oro y piedras','Colgantes y cruz']
partes.forEach((t,j)=>{let x=el(panel,'div','trozo',s.piezas.includes(j)?'':(j+1));if(s.piezas.includes(j)){x.style.backgroundImage='url("'+img('corona')+'")';x.style.backgroundPosition='center '+[0,50,100][j]+'%';x.setAttribute('aria-label',t);x.setAttribute('role','img')}})
titulo('Prueba 2 · El orfebre')
if(s.piezas.length<3){p('Reconstruye la réplica de arriba abajo. Empieza por el soporte, sigue con el cuerpo y termina con los adornos que cuelgan.')
for(let j of [2,0,1])if(!s.piezas.includes(j))btn(box,partes[j],()=>{if(j!==s.piezas.length)return pista(s.piezas.length?'¿De qué pieza cuelgan los adornos?':'Busca lo que sujetaría todo el peso desde arriba.');s.piezas.push(j);guardar();ver(5)})}
else if(!s.motivo){p('¿Qué detalle permite deducir que era una ofrenda suspendida?')
;['El oro demuestra que se llevaba en la cabeza.','Las cadenas superiores se unen para sostener el aro desde arriba.','Las piedras azules indican que flotaba.'].forEach((t,j)=>btn(box,t,()=>{if(j!==1)return pista('El color y el precio no explican cómo se sujeta. Sigue las cadenas con la mirada.');s.motivo=true;if(!guardar())ver(5)}))}
else{p('Una corona votiva era una ofrenda. Las cadenas permitían colgarla en una iglesia.');btn(box,completo()?'Ver la reliquia':'Resolver Fechas',()=>ver(completo()?6:4),'oro')}
p('Réplica artística inspirada en Guarrazar, cerca de Guadamur (Toledo).')
}
function vitrina(){if(completo()){fondo('corona','Corona votiva suspendida por cadenas');titulo('¡La primera reliquia!');p('La corona era una ofrenda. Las cadenas superiores servían para suspenderla. En la corona real de Recesvinto, unas letras colgantes identifican al rey que la ofreció.');p('El tesoro de Guarrazar se descubrió en 1858. Al reloj viaja una copia virtual. La joya original se conserva en un museo.');btn(box,'Ver el reloj',()=>d.close(),'oro')}
else{fondo('toledo','Toledo');titulo('La misión de Vega');p('Completa las dos pruebas en el orden que prefieras.');btn(box,(s.orden===3?'✓ ':'')+'Ordenar tres acontecimientos',()=>ver(4));btn(box,(s.motivo?'✓ ':'')+'Montar la corona y explicar su uso',()=>ver(5))}}
return {abrir(){ver(paso);d.showModal()},desmontar(){d.close();d.remove()}}
}
S.Toledo=Toledo;
})(typeof globalThis!=='undefined'?globalThis:this)
