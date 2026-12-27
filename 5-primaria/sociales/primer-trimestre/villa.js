;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Villa(root,op={}){
const {lugares,grupos,vecinos,lecturas}=S.VillaDatos
const s={sitio:0,pj:4,elecciones:Array(7).fill(null),clase:[],comparar:[0,4],...op.estado}
const el=(p,t,c='',txt='')=>{let e=document.createElement(t);e.className=c;e.textContent=txt;p.append(e);return e}
function btn(p,t,f,c=''){let b=el(p,'button',c,t);b.type='button';b.onclick=f;return b}
function foto(p,n,alt,c=''){let x=el(p,'img',c);x.alt=alt;x.src=op.imagen?op.imagen(n):'soc5-'+n+'.webp';return x}
const d=el(root,'dialog','villa11');d.ariaLabel='Un día en la Edad Media'
let h=el(d,'header');el(h,'strong','','Valdelagua · Castilla, hacia 1380');const vida=S.Vida12(root,{...op.vida,imagen:op.imagen,clasificados:()=>s.clase.length===7,piramide:()=>ver(3),reloj:()=>d.close()});btn(h,'Vida cotidiana',()=>vida.abrir());btn(h,'Observatorio',()=>d.close())
let nav=el(d,'nav'),main=el(d,'div','main11'),tabs=['Villa','Vecinos','Decisiones','Pirámide','Comparar','Al anochecer'].map((t,j)=>btn(nav,t,()=>ver(j))),vista=0
const save=()=>op.guardar?.(JSON.parse(JSON.stringify(s))),p=(a,t)=>el(a,'p','',t),tit=(a,t)=>el(a,'h2','',t),fila=a=>el(a,'div','fila11')
function ver(i){
vista=i;main.replaceChildren();tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));d.scrollTop=0;[pueblo,lista,turno,piramide,comparar,informe][i]()}
function ir(j){s.sitio=j;save();ver(0)}
function elegir(j){s.pj=j;s.sitio=vecinos[j][3];save();ver(2)}
function escena(j){let v=el(main,'div','foto11');foto(v,lugares[j][0],lugares[j][1]);return v}
function pueblo(){
let [id,n,t,salidas]=lugares[s.sitio],v=escena(s.sitio),a=el(main,'section')
el(v,'span','','Día de mercado · El molino está averiado');tit(a,n);p(a,t)
el(a,'b','','¿De quién quieres vivir el día?')
vecinos.forEach(([nom,rol,im,j],k)=>{if(j!==s.sitio)return;let b=btn(a,'',()=>elegir(k),'persona11');foto(b,im,'');el(b,'span','',nom+' · '+rol+(s.elecciones[k]!==null?' ✓':''))})
el(a,'b','','Caminos');let r=fila(a);salidas.forEach(k=>btn(r,'→ '+lugares[k][1],()=>ir(k)))
if(!s.sitio){el(a,'small','','Villa ficticia. Elige un vecino, toma una decisión y consulta el resultado al anochecer.');lecturas.forEach(([q,t])=>{let z=el(a,'details');el(z,'summary','',q);p(z,t)})}}
function lista(){
let a=el(main,'section','ancho11');tit(a,'Siete vidas, un mismo día');p(a,'Elige un retrato para decidir por ese personaje. Puedes cambiar de idea y observar cómo afecta a los demás.')
let g=el(a,'div','caras11');vecinos.forEach(([n,r,im],j)=>{let b=btn(g,'',()=>elegir(j));foto(b,im,'');el(b,'b','',n+(s.elecciones[j]!==null?' ✓':''));el(b,'small','',r)})}
function turno(){
let j=s.pj,[n,r,im,l,,bio,q,ops,ef]=vecinos[j],v=escena(l);foto(v,im,'Retrato imaginado de '+n,'busto11');let a=el(main,'section');tit(a,n+' · '+r);p(a,bio);el(a,'b','',q)
ops.forEach((t,k)=>{let b=btn(a,t,()=>{s.elecciones[j]=k;save();ver(2)},'op11');b.setAttribute('aria-pressed',String(k===s.elecciones[j]))})
if(s.elecciones[j]!==null){p(a,ef[s.elecciones[j]]);let k=s.elecciones.indexOf(null);btn(a,k<0?'Ver el resultado':'Siguiente vecino · '+vecinos[k][0],()=>k<0?ver(5):elegir(k),'oro11')}
btn(a,'Explorar · '+lugares[l][1],()=>ir(l))}
function piramide(){
let g=el(main,'div','pira11'),a=el(main,'section')
el(g,'b','','Estamentos con privilegios');let r=fila(g)
grupos.forEach((n,j)=>{if(j===2)el(g,'b','','Mayoría de la población');let z=el(j===2?g:r,'div','grupo11');el(z,'strong','',n);s.clase.filter(k=>vecinos[k][4]===j).forEach(k=>el(z,'span','',vecinos[k][0]))})
el(g,'small','','Esquema de privilegios. El tamaño de las casillas no representa cifras de población.')
let k=vecinos.findIndex((_,j)=>!s.clase.includes(j))
if(k<0){tit(a,'¡Siete vecinos clasificados!');p(a,'Elvira y Beatriz pertenecen al tercer estado aunque sus recursos son distintos. Inés dirige un monasterio y Leonor administra un señorío.');btn(a,'Ir al consejo de la villa',()=>vida.abrir(7));btn(a,'Comparar sus vidas',()=>ver(4));return}
let [n,rol,im,l,j]=vecinos[k];tit(a,'¿A qué estamento pertenece?');foto(a,im,n,'mini11');el(a,'b','',n+' · '+rol);p(a,vecinos[k][5]);let f=fila(a),nota=el(a,'p','nota11');nota.setAttribute('role','status')
grupos.forEach((t,i)=>btn(f,t,()=>{if(i!==j){nota.textContent=vecinos[k][10];return}s.clase.push(k);save();ver(3);vida.comprobar()}))
btn(a,'Repasar los estamentos',()=>ir(0))}
function comparar(){
s.comparar.forEach((j,k)=>{let a=el(main,'section','tarjeta11'),sl=el(a,'select');sl.ariaLabel='Personaje '+(k+1)
vecinos.forEach(([n,r],i)=>{let o=el(sl,'option','',n+' · '+r);o.value=i;o.disabled=i===s.comparar[1-k]});sl.value=j;sl.onchange=()=>{s.comparar[k]=+sl.value;save();ver(4);main.querySelectorAll('select')[k].focus()}
let [n,rol,im,l,grupo,bio,q,ops,ef,poder]=vecinos[j];foto(a,im,n,'mini11');tit(a,n);el(a,'b','',s.clase.includes(j)?grupos[grupo]:rol);p(a,poder);el(a,'b','','Consecuencia de hoy');p(a,s.elecciones[j]===null?'Aún no has elegido.':ef[s.elecciones[j]]);btn(a,'Decidir como '+n,()=>elegir(j))})
el(main,'p','ancho11','¿Qué puede decidir cada persona? ¿Quién controla recursos que no le pertenecen? Prueba a comparar a Inés con Leonor.') }
function informe(){
let a=el(main,'section','ancho11'),e=s.elecciones,n=e.filter(x=>x!==null).length;tit(a,'Al anochecer · '+n+' de 7 decisiones')
if(n<7){p(a,'Faltan las decisiones de '+vecinos.filter((_,k)=>e[k]===null).map(v=>v[0]).join(', ')+'. Puedes resolver la pirámide por separado.');btn(a,'Continuar la jornada',()=>elegir(e.indexOf(null)));return}
let rapido=[1,3,5].every(k=>e[k]===0),harina=[2,4].filter(k=>e[k]===0).length
p(a,'Este desenlace sigue las reglas del relato. Puede cambiar si modificas una decisión.')
let g=el(a,'div','res11')
function bloque(t,desc,ids){let c=el(g,'section','tarjeta11');el(c,'h3','',t);p(c,desc);let f=fila(c);ids.forEach(k=>btn(f,vecinos[k][0],()=>elegir(k)))}
bloque(rapido?'El molino vuelve a girar':'El molino sigue parado',rapido?'El aviso y el hierro llegaron pronto. Martín dio prioridad a la abrazadera. El arriero tuvo que esperar.':'La reparación queda para mañana. '+[e[5]?'El aviso llegó tarde.':'',e[1]?'La patrulla vigiló el mercado y el carro se retrasó.':'',e[3]?'Martín terminó antes las herraduras.':''].join(' '),[5,1,3])
bloque('La harina del barrio',['No llega harina de reserva. '+(rapido?'Se puede volver a moler.':'Las familias dependen de lo que ya tenían.'),'La villa recibe harina '+(e[2]===0?'del monasterio. El granero deberá reponerla.':'de otra villa. Beatriz aplaza sus entregas.'),'El monasterio y el carro de Beatriz aportan harina. Quedan menos reservas y se retrasan las ventas.'][harina],[2,4])
bloque('La próxima cosecha',(e[0]?'Elvira ha protegido la simiente. ':'Elvira comparte grano y tendrá que buscar semilla. ')+(e[6]?'El pago de la renta sigue pendiente para hoy.':'El aplazamiento da tiempo a las familias. Leonor adelanta el arreglo.'),[0,6])
btn(a,'Clasificar a los vecinos',()=>ver(3),'oro11')}
return {abrir(){ver(vista);d.showModal()},desmontar(){vida.desmontar();d.close();d.remove()}}
}
S.Villa=Villa;
})(typeof globalThis!=='undefined'?globalThis:this)
