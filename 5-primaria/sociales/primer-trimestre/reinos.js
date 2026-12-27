;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Reinos(root,op={}){
const {reyes,tiempo,pactos,origen}=S.Consejo10
const s={pares:[],cambio:false,sello:false,reyes:[],blason:0,turno:0,fecha:0,plan:[0,0,0,0],...op.estado}
const el=(p,t,c='',txt='')=>{let e=document.createElement(t);e.className=c;e.textContent=txt;p.append(e);return e}
function btn(p,t,f,c=''){let b=el(p,'button',c,t);b.type='button';b.onclick=f;return b}
function foto(n,alt,c='fondo'){let x=el(fig,'img',c);x.alt=alt;x.src=op.imagen?op.imagen(n):'soc5-'+n+'.webp';return x}
const d=el(root,'dialog','viaje6 norte10');d.ariaLabel='Los reinos del norte'
const cab=el(d,'header');el(cab,'b','','VIAJE 04  /  EL CONSEJO');let sello=btn(cab,'',()=>ver(7));btn(cab,'Observatorio',()=>d.close())
let nav=el(d,'nav'),main=el(d,'div','v6main'),fig=el(main,'div','escena'),box=el(main,'section'),paso=0,rey=0,nota
const tabs=['Consejo','Mapas','Personajes','Heráldica','Aldea','Pactos','Cronología','Granada'].map((n,j)=>btn(nav,n,()=>ver(j)))
const guardar=()=>op.guardar?.(JSON.parse(JSON.stringify(s))),p=t=>el(box,'p','',t),titulo=t=>el(box,'h2','',t),fila=()=>el(box,'div','fila')
const pruebas=()=>Number(s.pares.length===2)+Number(s.cambio)
function pista(t){nota.textContent=t;nota.scrollIntoView({block:'nearest'})}
function ver(i,txt=''){
paso=i;tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));sello.textContent=s.sello?'✦ Sello real':'Pruebas · '+pruebas()+'/2'
fig.replaceChildren();box.replaceChildren();d.scrollTop=0;nota=el(box,'div','aviso',txt);nota.setAttribute('role','status')
;[consejo,mapas,personajes,escudos,aldea,alianzas,orden,granada][i]();box.append(nota)
}
function consejo(){
foto('consejo','Sala del consejo con una mesa de estrategia');titulo('Los reinos del norte')
p('Dos escribas discuten. Uno dice que en 950 gobernaba un califa. El otro insiste en que había un rey en León. ¿Pueden tener razón los dos?')
p('Resuelve las dos pruebas de Mapas. Después revisa el documento de Granada para conseguir el sello. Puedes visitar los demás talleres en cualquier orden.')
btn(box,'Abrir la mesa de mapas',()=>ver(1),'oro')
origen.forEach(([q,t])=>{let a=el(box,'details');el(a,'summary','',q);el(a,'p','',t)})}
function mapas(){
foto('valle','Recreación del paisaje asturiano');titulo('El Tajo y los reinos')
p('Consulta los mapas aproximados. Cierra el atlas para volver aquí. En el de 1050 puedes fijar Comparar y elegir 1250.')
let r=fila();[950,1050,1250,1480].forEach(a=>btn(r,'Mapa '+a,()=>op.atlas(a)))
if(s.pares.length<2){p('Prueba 1 · Elige dos poderes que coexistían en el año 950.');['Reino nazarí de Granada','Reino de León','Califato de Córdoba','Reino independiente de Portugal'].forEach((n,j)=>{let b=btn(box,(s.pares.includes(j)?'✓ ':'')+n,()=>{if(j===0||j===3)return pista(j?'Portugal se convirtió en reino en el siglo XII. Busca una ciudad del norte que ya tenía rey.':'La dinastía nazarí llegó en el siglo XIII. ¿Quién gobernaba al-Ándalus desde Córdoba?');s.pares.push(j);guardar();ver(1,'Bien. '+n+' existía hacia 950.')});b.disabled=s.pares.includes(j)});return}
p('✓ En 950 coincidieron el reino de León y el califato de Córdoba.')
if(!s.cambio){p('Prueba 2 · En 1050 Toledo dirigía una taifa. En 1250 está en la Corona de Castilla. ¿Qué acontecimiento explica este cambio?')
;['La victoria de Pelayo en Covadonga','La toma de Toledo por Alfonso VI en 1085','La entrega de Granada en 1492'].forEach((t,k)=>btn(box,t,()=>{if(k!==1)return pista('El hecho debe situarse entre 1050 y 1250 y afectar directamente a Toledo.');s.cambio=true;guardar();ver(1)}))}
else{p('✓ En 1085 Alfonso VI incorporó Toledo a sus dominios. La ciudad cambió de gobierno, pero siguió en el mismo lugar.');btn(box,'Revisar el documento de Granada',()=>ver(7),'oro')}}
function personajes(){
let [id,n,a,t]=reyes[rey];foto(id,'Retrato imaginado de '+n,'retrato');titulo(n);let r=fila()
reyes.forEach((v,j)=>btn(r,(s.reyes.includes(j)?'✓ ':'')+v[1],()=>{rey=j;ver(2)}));p(a);p(t);el(box,'small','','Retrato artístico de interpretación libre.')
if(s.reyes.includes(rey)){p('✓ '+reyes[rey][4]);return}
p('Elige la etiqueta para este retrato.')
;[0,2,4].map(k=>(rey+k+rey%3*2)%6).forEach(j=>btn(box,reyes[j][4],()=>{if(j!==rey)return pista('Busca una coincidencia entre el lugar, la fecha y su actuación.');s.reyes.push(rey);guardar();ver(2,'¡Etiqueta correcta!')}))}
function escudos(){
const dibujos=['<path fill="#f3c146" d="M37 134V58H27V31H41V42H50V31H64V58H58V75H75V42H70V15H83V26H94V15H106V26H117V15H130V42H125V75H142V58H136V31H150V42H159V31H173V58H163V134Z"/><path fill="#72211c" d="M85 134V110A15 15 0 0 1 115 110V134Z"/>','<path fill="#80215c" d="M113 53L110 22 95 33 73 30 55 42 71 52 88 47 78 72 44 59 33 39 21 50 32 73 76 94 51 98 42 87 30 100 48 117 81 108 102 132 72 150 56 143 54 160 84 164 129 139 142 154 129 173 147 176 163 151 139 117 127 85Z"/><path d="M127 113Q181 102 156 64T169 32" fill="none" stroke="#80215c" stroke-width="9"/><circle cx="87" cy="39" r="3" fill="white"/>','<path stroke="#b22b25" stroke-width="20" d="M40 0V210M80 0V210M120 0V210M160 0V210"/>']
let j=s.blason%3;fig.innerHTML='<svg viewBox="0 0 200 212" role="img" aria-label="'+['Castillo dorado en campo rojo','León púrpura sobre plata','Cuatro palos rojos sobre oro'][j]+'"><defs><clipPath id="esc10"><path d="M10 6H190V105Q190 170 100 205Q10 170 10 105Z"/></clipPath></defs><g clip-path="url(#esc10)"><rect width="200" height="210" fill="'+['#a12b24','#fff5dd','#f6c048'][j]+'"/>'+dibujos[j]+'</g></svg>'
titulo('El lenguaje de los escudos');p('Son emblemas simplificados de la Plena y Baja Edad Media. No los atribuyas a los guerreros de Covadonga. Un símbolo podía representar a una familia real y aparecer en varios territorios.')
if(s.blason===3){p('✓ Castillo de Castilla, león de León y cuatro palos de la casa real de Aragón.');btn(box,'Volver a practicar',()=>{s.blason=0;guardar();ver(3)});return}
p('¿Con qué nombre relacionas este símbolo?')
;[2,0,1].forEach(k=>btn(box,['Castilla','León','Casa real de Aragón'][k],()=>{if(k!==j)return pista(['Piensa en el nombre del edificio.','Este animal da una pista sonora.','Busca la casa real que también gobernó Valencia.'][j]);s.blason++;guardar();ver(3,'¡Correcto!')}))}
function aldea(){
foto('aldea','Aldea junto a un arroyo');titulo('Un valle con vecinos')
p('La repoblación consistió en organizar y poblar territorios. Muchos ya tenían habitantes. En este valle imaginario se respetan sus casas, su acceso al agua y sus tierras.')
p('Llegan tres familias. Reparte 10 jornadas de trabajo. Cada casa aloja una familia, cada huerto alimenta a dos. Hace falta un pozo común y al menos una torre para vigilar el paso.')
let coste=[1,2,2,1],resto=10-s.plan.reduce((n,x,k)=>n+x*coste[k],0)
el(box,'b','','Jornadas disponibles · '+resto)
;['Casas','Huertos','Pozos','Torres'].forEach((n,j)=>{let r=fila();el(r,'span','',n+' · '+s.plan[j]+' (coste '+coste[j]+')');[-1,1].forEach(k=>{let b=btn(r,k<0?'−':'+',()=>{s.plan[j]+=k;guardar();ver(4)});b.ariaLabel=(k<0?'Quitar ':'Añadir ')+n;b.disabled=k===1?resto<coste[j]:!s.plan[j]})})
btn(box,'Reunir al concejo',()=>{let [a,b,c,e]=s.plan;pista(a<3?'Faltan casas. Redistribuye las jornadas.':b<2?'Falta comida para una familia.':!c?'Reserva dos jornadas para el pozo.':!e?'Falta proteger el paso.':'¡Acuerdo aprobado! Las tres familias tienen casa, comida, agua y vigilancia. El modelo simplifica las decisiones reales.')},'oro')}
function alianzas(){
foto('consejo','Mesa de negociación');titulo('Aliados, vasallos y coronas')
if(s.turno===3){p('Tres acuerdos, tres consecuencias. Una alianza militar no crea un reino nuevo. El vasallaje establece obligaciones. Una unión dinástica vincula coronas.');btn(box,'Repetir',()=>{s.turno=0;guardar();ver(5)});return}
let [a,q,ops,k,exp]=pactos[s.turno];el(box,'b','',a);p(q);ops.forEach((t,j)=>btn(box,t,()=>{if(k!==j)return pista(exp);s.turno++;guardar();ver(5,exp)}))}
function orden(){
foto('valle','Valle de montaña');titulo('La Reconquista en siete hitos')
p('Ordena los hechos desde la fecha tradicional de Covadonga hasta la entrega de Granada.')
tiempo.slice(0,s.fecha).forEach(([a,t])=>el(box,'div','fecha',a+' · '+t))
if(s.fecha===7){btn(box,'Repetir',()=>{s.fecha=0;guardar();ver(6)});return}
p('Busca el hecho de '+tiempo[s.fecha][0]+'.');let r=fila()
;[3,1,6,0,4,2,5].forEach(j=>{if(j>=s.fecha)btn(r,tiempo[j][1],()=>{if(j!==s.fecha)return pista(tiempo[s.fecha][2]);s.fecha++;guardar();ver(6,tiempo[j][2])})})}
function granada(){
foto(s.sello?'sello':'granada',s.sello?'Sello de cera con castillo':'Recreación de Granada');titulo(s.sello?'El sello real':'Dos fechas para Granada')
p('El 25 de noviembre de 1491 los representantes de Boabdil acordaron las condiciones de entrega con los Reyes Católicos. El 2 de enero de 1492 se entregó la ciudad. Terminó el reino nazarí, y la población quedó bajo un nuevo gobierno.')
if(s.sello){p('El sello de cera identificaba a la autoridad que respaldaba un documento. Este sello con castillo es una recreación para tu archivo.');btn(box,'Ver el reloj',()=>d.close(),'oro');return}
if(pruebas()<2){p('Faltan las pruebas de la mesa de mapas.');btn(box,'Resolver Mapas',()=>ver(1));return}
p('Valida la ficha del archivo escolar. ¿Qué texto refleja lo que ocurrió?')
;['Granada fue entregada antes de firmarse las condiciones.','Las condiciones se acordaron en 1491 y la ciudad se entregó en 1492.'].forEach((t,j)=>btn(box,t,()=>{if(!j)return pista('Compara noviembre de 1491 con enero de 1492.');s.sello=true;guardar();op.resolver?.('reinos');ver(7)}))}
return {abrir(){ver(paso);d.showModal()},desmontar(){d.close();d.remove()}}
}
S.Reinos=Reinos;
})(typeof globalThis!=='undefined'?globalThis:this)
