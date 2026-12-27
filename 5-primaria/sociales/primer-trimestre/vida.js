;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Vida12(root,op){
const {titulos,ropas,oficio,archivo,casos}=S.VidaDatos
const s={menu:[],mesa:0,casa:0,ropa:0,oficio:0,sacos:[0,0,0,0],reparto:false,mujeres:[],epidemia:0,duo:[0,1],pruebas:[],...op.estado}
const el=(p,t,c='',txt='')=>{let e=document.createElement(t);e.className=c;e.textContent=txt;p.append(e);return e}
function btn(p,t,f,c=''){let b=el(p,'button',c,t);b.type='button';b.onclick=f;return b}
const d=el(root,'dialog','vida12');d.ariaLabel='La vida detrás de las murallas'
const h=el(d,'header');btn(h,'Actividades',()=>ver(-1));let llave=btn(h,'',()=>ver(s.entregada?8:7));btn(h,'Volver a la villa',()=>d.close())
let main=el(d,'div','panel12'),fig=el(main,'div','fig12'),box=el(main,'section'),i=-1,nota,casa=0,autora=0
const save=()=>op.guardar?.(JSON.parse(JSON.stringify(s))),p=t=>el(box,'p','',t),fila=()=>el(box,'div','fila12')
function foto(n,alt,padre=fig){let im=el(padre,'img');im.src=op.imagen?op.imagen(n):'soc5-'+n+'.webp';im.alt=alt;return im}
function pista(t){nota.textContent=t;nota.scrollIntoView({block:'nearest'})}
function completas(){return [s.mesa===2,s.casa===2,s.ropa===3,s.oficio===3,s.reparto,s.mujeres.length===3,s.epidemia===3,!!s.consejo]}
function comprobar(){
if(s.entregada||!op.clasificados()||!s.consejo)return false
s.entregada=true;save();op.resolver?.('villa');ver(8);if(!d.open)d.showModal();return true}
function ver(k,msj=''){
i=k;box.replaceChildren();fig.replaceChildren();d.scrollTop=0;nota=document.createElement('p');nota.className='nota12';nota.setAttribute('role','status');nota.textContent=msj
llave.textContent=s.entregada?'✦ Llave de la villa':'Pruebas · '+(+op.clasificados()+Number(!!s.consejo))+'/2'
el(box,'h2','',i<0?'La vida detrás de las murallas':i===8?'La llave de Valdelagua':titulos[i])
if(i<0){foto('plaza','Mercado de Valdelagua');p('Para obtener la llave, clasifica a los siete vecinos en la pirámide y compara a dos mujeres en el consejo. Elige el orden que prefieras.');btn(box,(op.clasificados()?'✓ ':'✦ ')+'Pirámide estamental',()=>{d.close();op.piramide()})
let g=el(box,'div','menu12');titulos.forEach((t,j)=>btn(g,(completas()[j]?'✓ ':j===7?'✦ ':'')+t,()=>ver(j)));return}
if(i===8){foto('llave','Llave de hierro de Valdelagua');p('¡El concejo te entrega la quinta reliquia! Has situado a los siete vecinos en su estamento y demostrado con dos ejemplos quién podía decidir sobre cada recurso.');p('Beatriz podía disponer de dinero para su negocio sin tener los privilegios de Leonor. Inés administraba bienes que pertenecían a la comunidad.');btn(box,'Ver el reloj',()=>{d.close();op.reloj()});return}
;[mesa,viviendas,ropa,taller,feudo,historia,peste,consejo][i]()
if(completas()[i]){el(box,'p','nota12','✓ Actividad resuelta');btn(box,'Elegir otra actividad',()=>ver(-1))}
box.append(nota)
}
function quiz(key,items){
let j=s[key];if(j>=items.length)return
let [q,a,v,ayuda]=items[j];p((j+1)+' de '+items.length+' · '+q)
a.forEach((t,k)=>btn(box,t,()=>{if(k!==v)return pista(ayuda);s[key]++;save();ver(i,ayuda)}))}
function mesa(){
foto('comida','Pan, potaje, fruta y cebollas')
if(s.mesa===2){p('Has preparado dos comidas. El pan estaba presente en mesas muy diferentes. Una casa con más recursos podía acceder con mayor frecuencia a carne y especias.');return}
const alimentos=[['Pan',1],['Lentejas',1],['Cebollas',1],['Uvas',2],['Asado',4],['Especias',3]],saldo=(s.mesa?9:3)-s.menu.reduce((t,j)=>t+alimentos[j][1],0)
p(s.mesa?'Banquete de Leonor. Sirve pan, un asado y un condimento traído de lejos.':'Comida de Elvira. Elige pan, una legumbre y una hortaliza.')
p('Presupuesto de juego · '+saldo+' puntos disponibles. Pulsa de nuevo para quitar un alimento.')
let f=fila();alimentos.forEach(([n,c],j)=>{let b=btn(f,n+' · '+c,()=>{if(s.menu.includes(j))s.menu=s.menu.filter(x=>x!==j);else if(c<=saldo)s.menu.push(j);else return pista('Te faltan puntos. Retira un alimento antes de añadir otro.');save();ver(0)});b.setAttribute('aria-pressed',String(s.menu.includes(j)))})
btn(box,'Servir la mesa',()=>{if(!(s.mesa?[0,4,5]:[0,1,2]).every(j=>s.menu.includes(j)))return pista(s.mesa?'Las especias servían para condimentar.':'Prueba a combinar las lentejas con cebollas.');s.mesa++;s.menu=[];save();ver(0)})}
function viviendas(){
foto(casa?'camara':'hogar',casa?'Cámara con dosel y arcón':'Hogar con jergón y fogón')
let r=fila();['Casa campesina','Cámara noble'].forEach((t,j)=>btn(r,t,()=>{casa=j;ver(1)}).setAttribute('aria-pressed',String(casa===j)))
p('Alterna las dos escenas e investiga los muebles. Son ejemplos imaginados. Los hogares variaban incluso dentro de un mismo estamento.')
quiz('casa',[['¿Dónde comparten espacio el fogón y el jergón?',['En la cámara noble','En la casa campesina'],1,'En la casa campesina se cocina junto al lugar de descanso.'],['¿Qué indica que una familia puede pagar trabajos artesanales costosos?',['El arcón pintado y la cama con dosel','La simple presencia de una puerta'],0,'La talla, la pintura y los tejidos requieren materiales y horas de trabajo.']])}
function ropa(){foto('tejidos','Puesto de tejidos');p('Beatriz te enseña a distinguir fibras. El precio variaba con el material, la calidad, los adornos y los tintes.');quiz('ropa',ropas)}
function taller(){foto('forja','Taller de Martín');p('Los gremios podían regular el aprendizaje y la calidad. El recorrido variaba entre villas y oficios.');el(box,'b','',['Aprendiz','Oficial','Aspirante a maestro','Maestro del taller'][s.oficio]);quiz('oficio',oficio)}
function feudo(){
foto('aldea','Campos y molino');p('Elvira recoge 20 sacos. El contrato de esta partida fija 4 para la renta. Hacen falta 5 para sembrar, 8 para comer y al menos 2 de reserva. Distribuye todos los sacos.')
let quedan=20-s.sacos.reduce((a,b)=>a+b,0);el(box,'b','','Sin repartir · '+quedan)
;['Renta','Semilla','Consumo','Reserva'].forEach((t,j)=>{let f=fila();el(f,'span','',t+' · '+s.sacos[j]);[-1,1].forEach(k=>{let b=btn(f,k<0?'−':'+',()=>{s.sacos[j]+=k;s.reparto=false;save();ver(4);box.querySelectorAll('.fila12')[j].querySelectorAll('button')[k===1?1:0].focus()});b.ariaLabel=(k<0?'Reducir ':'Aumentar ')+t;b.disabled=k===1?!quedan:!s.sacos[j]})})
btn(box,'Comprobar el reparto',()=>{let [a,b,c,e]=s.sacos;if(quedan||a!==4||b<5||c<8||e<2)return pista(quedan?'Todavía quedan sacos sin repartir.':a!==4?'La renta acordada es de cuatro sacos.':b<5?'Falta semilla.':c<8?'Falta alimento.':'Guarda al menos dos sacos de reserva.');s.reparto=true;save();ver(4,'Hay un saco de margen sobre las cantidades mínimas. ¿Qué cambiarías si temieras una mala cosecha?')})}
function historia(){
let [n,a,b,im]=archivo[autora];foto(im,'Escenario evocador de '+n);p('Archivo de otras épocas. Estas tres mujeres fueron reales y vivieron en siglos distintos. Los objetos son pistas recreadas.')
let r=fila();archivo.forEach(([nom],j)=>btn(r,(s.mujeres.includes(j)?'✓ ':'')+nom,()=>{autora=j;ver(5)}))
el(box,'h3','',n+' · '+a);p(b)
if(s.mujeres.includes(autora)){p(archivo[autora][4]);return}
p('¿Qué pista corresponde a su historia?')
;[2,0,1].forEach(k=>btn(box,archivo[k][4],()=>{if(k!==autora)return pista('Compara la actividad, el lugar y el siglo.');s.mujeres.push(k);let j=archivo.findIndex((v,x)=>!s.mujeres.includes(x));if(j!==-1)autora=j;save();ver(5,'Pista registrada para '+n+'.')}))}
function peste(){foto('aldea','Campos de la villa');p('En 1348 la peste negra golpeó la península ibérica. Murieron muchas personas y faltaron trabajadores en el campo y las ciudades. Hubo nuevos brotes. Las consecuencias variaron según el lugar.')
p('Ejemplo ficticio de dos registros de la misma aldea, antes y después de un brote.')
let t=el(box,'table');[['Registro','Antes','Después'],['Hogares ocupados',30,21],['Parcelas cultivadas',24,16]].forEach((row,j)=>{let tr=el(t,'tr');row.forEach((x,k)=>el(tr,j&&k?'td':'th','',x))})
quiz('epidemia',[['¿Cuántos hogares ocupados menos aparecen?',['9','21','30'],0,'Resta 21 a 30.'],['¿Qué pudo pasar si faltaban manos para trabajar?',['Se duplicaron las cosechas.','Algunas parcelas quedaron sin cultivar.'],1,'El segundo registro muestra ocho parcelas cultivadas menos.'],['¿Demuestran estos datos que murieron nueve personas?',['Sí, una por cada casa.','No. Un hogar puede tener varios miembros y también hubo desplazamientos.'],1,'Las casas no cuentan personas ni indican por qué se marcharon.']])}
function consejo(){
let pareja=s.duo.map(k=>casos[k]);let g=el(fig,'div','par12')
pareja.forEach(([idx,n],j)=>{let c=el(g,'div');foto(S.VillaDatos.vecinos[idx][2],'Retrato imaginado de '+n,c);el(c,'b','',n);el(c,'small','',S.VillaDatos.vecinos[idx][1]);p2(c,S.VillaDatos.vecinos[idx][9])})
function p2(c,t){el(c,'p','',t)}
if(s.consejo){p('Has comparado a '+pareja[0][1]+' e '+pareja[1][1]+'. La posición social condicionaba sus decisiones. Cambiaban también según el oficio y las circunstancias familiares.');if(!op.clasificados())btn(box,'Completar la pirámide',()=>{d.close();op.piramide()});return}
p('Elige dos mujeres de estamentos distintos. Busca en cada testimonio una prueba del recurso sobre el que podía decidir.')
let r=fila();s.duo.forEach((v,j)=>{let sl=el(r,'select');sl.ariaLabel='Mujer '+(j+1);casos.forEach(([,n],k)=>{let o=el(sl,'option','',n);o.value=k;o.disabled=k===s.duo[1-j]});sl.value=v;sl.onchange=()=>{s.duo[j]=+sl.value;s.pruebas=[];save();ver(7)}})
if(pareja.every(([id])=>S.VillaDatos.vecinos[id][4]===2)){p('Elvira y Beatriz pertenecen al tercer estado. Aunque sus recursos son diferentes, para esta prueba compara a una de ellas con Inés o Leonor.');return}
let k=s.pruebas.length
if(k<2){let [,n,a,b,h]=pareja[k];p('¿Qué podía administrar '+n+'?');(k?[b,a]:[a,b]).forEach(t=>btn(box,t,()=>{if(t!==a)return pista(h);s.pruebas.push(s.duo[k]);save();ver(7,h)}));return}
p('¿Qué conclusión respaldan ambos testimonios?')
btn(box,'Toda mujer podía administrar cualquier bien de la villa.',()=>pista('Cada testimonio describe un ámbito de decisión concreto.'))
btn(box,'Sus responsabilidades dependían de su posición y de los recursos a su cargo.',()=>{s.consejo=true;save();if(!comprobar())ver(7)})}
return {abrir(k=-1){ver(k);if(!d.open)d.showModal()},comprobar,desmontar(){d.close();d.remove()}}
}
S.Vida12=Vida12;
})(typeof globalThis!=='undefined'?globalThis:this)
