;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Cordoba(root,op={}){
const rutas=S.RutasCordoba,casos=S.CasosCordoba
const el=(p,t,c='',txt='')=>{let e=document.createElement(t);e.className=c;e.textContent=txt;p.append(e);return e}
function btn(p,t,f,c=''){let b=el(p,'button',c,t);b.type='button';b.onclick=f;return b}
const d=el(root,'dialog','viaje8');d.ariaLabel='Los secretos de Córdoba'
const head=el(d,'header');el(head,'strong','','Córdoba · Año 975')
const talleres=S.Talleres9(root,{...op.talleres,imagen:op.imagen,reloj:()=>d.close()});btn(head,'Talleres',()=>talleres.abrir());const plano=btn(head,'Lugares',()=>{modo='lugares';pinta()})
const libreta=btn(head,'',()=>{modo='notas';pinta()})
btn(head,'Observatorio',()=>d.close())
const main=el(d,'div','cuerpo8'),fig=el(main,'div','vista8'),fondo=el(fig,'img'),puntos=el(fig,'div'),pie=el(fig,'div','pie8'),box=el(main,'section')
const s={lugar:0,vistos:[],pistas:[],casos:[],...op.estado}
let modo='visita',clave=null,caso=0,historial=[],retorno=false
const url=n=>op.imagen?op.imagen(n):'soc5-'+n+'.webp'
const guardar=()=>op.guardar?.(JSON.parse(JSON.stringify(s)))
const anota=(lista,k)=>{if(!lista.includes(k))lista.push(k)}
function ve(j,desde=false,prev=false){if(!prev&&s.lugar!==j)historial.push(s.lugar);s.lugar=j;clave=null;modo='visita';retorno=desde;pinta()}
function investiga(k){clave=k;modo='visita';anota(s.pistas,s.lugar+'-'+k);pinta()}
function pinta(focus=true){
const i=s.lugar,[archivo,nombre,intro,vecinos,datos]=rutas[i]
anota(s.vistos,i);guardar()
plano.setAttribute('aria-pressed',String(modo==='lugares'));libreta.setAttribute('aria-pressed',String(modo==='notas'));libreta.textContent='Cuaderno · '+s.casos.length+'/4'
if(fondo.alt!==nombre){fondo.src=url(archivo);fondo.alt=nombre;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)fondo.animate([{opacity:.3},{opacity:1}],{duration:180})}
puntos.replaceChildren();pie.replaceChildren();box.replaceChildren()
datos.forEach(([x,y,n],k)=>{let b=btn(puntos,k+1,()=>investiga(k),'punto8');b.style.left=x+'%';b.style.top=y+'%';b.title=n;b.ariaLabel='Investigar '+n;b.classList.toggle('vista',s.pistas.includes(i+'-'+k));b.setAttribute('aria-pressed',String(modo==='visita'&&clave===k))})
el(pie,'b','',nombre);el(pie,'span','',s.pistas.filter(x=>x.startsWith(i+'-')).length+' / 3 pistas')
let titulo=el(box,'h2','',modo==='visita'?nombre:modo==='notas'?'Cuaderno de campo':'Explora la ciudad');titulo.tabIndex=-1
function volver(){btn(box,'Continuar en '+nombre,()=>{modo='visita';pinta()})}
if(modo==='lugares'){
el(box,'p','',s.vistos.length+' de 8 lugares visitados. Elige un destino para saltar a él. El recorrido es una recreación, no un plano histórico.')
let l=el(box,'div','lista8')
rutas.forEach((v,j)=>btn(l,(s.vistos.includes(j)?'✓ ':'')+v[1]+' · '+s.pistas.filter(x=>x.startsWith(j+'-')).length+'/3',()=>ve(j)))
}else if(modo==='notas'){
el(box,'small','',s.pistas.length+' de 24 pistas registradas')
let t=el(box,'div','linea8');casos.forEach((v,k)=>{let b=btn(t,(s.casos.includes(k)?'✓ ':'')+(k+1),()=>{caso=k;pinta()});b.title=v[0];b.ariaLabel=v[0];b.setAttribute('aria-pressed',String(caso===k))})
const [n,q,ids,resp,correcta,pista]=casos[caso];el(box,'h3','',n);el(box,'p','',q)
let pistas=el(box,'div','lista8')
ids.forEach(id=>{let [j,k]=id.split('-').map(Number);btn(pistas,(s.pistas.includes(id)?'✓ ':'→ ')+rutas[j][1]+' · '+rutas[j][4][k][2],()=>{ve(j,true);if(s.pistas.includes(id))investiga(k)})})
if(s.casos.includes(caso)){el(box,'p','acierto8','✓ '+resp[correcta]);if(s.casos.length===4)el(box,'p','','Has resuelto los cuatro casos. Abre Talleres para investigar el astrolabio.');else btn(box,'Otra investigación',()=>{caso=casos.findIndex((v,j)=>!s.casos.includes(j));pinta()})}
else if(ids.every(k=>s.pistas.includes(k))){let l=el(box,'div','lista8'),aviso=el(box,'p','acierto8');aviso.setAttribute('role','status');resp.forEach((r,j)=>btn(l,r,()=>{if(j!==correcta){aviso.textContent=pista;aviso.scrollIntoView({block:'nearest'});return}anota(s.casos,caso);pinta()}))}
else el(box,'p','','Sigue las flechas y examina cada objeto para poder responder.')
volver()
}else{
if(clave===null)el(box,'p','',intro);else{el(box,'h3','',datos[clave][2]);el(box,'p','',datos[clave][3])}
let l=el(box,'div','lista8');datos.forEach((v,k)=>{let b=btn(l,(k+1)+' · '+v[2]+(s.pistas.includes(i+'-'+k)?'  ✓':''),()=>investiga(k));b.setAttribute('aria-pressed',String(k===clave))})
const taller=[5,5,3,2,6,4,1,0][i];btn(box,['Ingeniería hidráulica','Mosaicos','El arco de herradura','Palabras viajeras','La casa de la ciencia','Tres comunidades','Tres encargos'][taller],()=>talleres.abrir(taller),'oro8');if(retorno)btn(box,'Volver al caso '+(caso+1),()=>{modo='notas';pinta()},'oro8')
else if(!s.pistas.length)el(box,'p','ayuda8','Pulsa los números de la escena. El cuaderno te propone cuatro investigaciones.')
}
if(focus){titulo.focus({preventScroll:true});d.scrollTop=0;box.scrollTop=0}
salidas.replaceChildren()
let back=btn(salidas,'← Atrás',()=>ve(historial.pop(),false,true));back.disabled=!historial.length
vecinos.forEach(j=>btn(salidas,'→ '+rutas[j][1],()=>ve(j)))
}
const salidas=el(d,'nav');salidas.ariaLabel='Caminos desde aquí'
return {abrir(){pinta(false);d.showModal()},desmontar(){talleres.desmontar();d.close();d.remove()}}
}
S.Cordoba=Cordoba;
})(typeof globalThis!=='undefined'?globalThis:this)
