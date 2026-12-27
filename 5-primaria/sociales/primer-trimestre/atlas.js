;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Atlas(root,data,op={}){
const {cortes,ciudades,costa}=data,colores=['#74c4ad','#edbd66','#db8675','#9ebbe3','#c1a6d9','#a8be76','#ead9b4','#eea759']
const el=(p,t,c='',txt='')=>{let e=document.createElement(t);e.className=c;e.textContent=txt;p.append(e);return e}
function btn(p,t,f,c=''){let b=el(p,'button',c,t);b.type='button';b.onclick=f;return b}
const d=el(root,'dialog','atlas5');d.ariaLabel='El atlas de los reinos'
let actual=950,fijo=null,reto=-1,ok=false,serie=0
const retos=[[700,'Señala la ciudad donde los reyes visigodos tienen su corte.','Toledo','Busca en el centro peninsular.'],[950,'Localiza la capital del califato.','Córdoba','Está al sur de Toledo, junto al Guadalquivir.'],[1050,'Encuentra la ciudad que da nombre a la taifa de la que depende Mayrit.','Toledo','Está al sur de Mayrit.'],[1250,'Encuentra la ciudad portuguesa situada en el estuario del Tajo.','Lisboa','Mira en la costa occidental.'],[1480,'¿Dónde está la capital del último reino de al-Ándalus?','Granada','Busca en el sur, cerca del Mediterráneo.']]
const cab=el(d,'header');el(cab,'strong','','El atlas de los reinos')
const comparar=btn(cab,'Comparar',()=>{fijo=fijo===null?actual:null;render()})
const quiz=btn(cab,'Retos',()=>{if(reto>=0){reto=-1;render()}else jugar(0)})
if(op.telar)btn(cab,'Telar',()=>{d.close();op.telar(actual)})
btn(cab,'Cerrar',()=>d.close())
const nav=el(d,'nav'),info=el(d,'div','info'),panel=el(d,'div','panel'),pie=el(d,'footer','','Norte arriba · Límites aproximados · Selección de ciudades · Trama explicada en la leyenda')
info.setAttribute('role','status')
const tabs=cortes.map(([a])=>btn(nav,a,()=>{actual=a;render();op.cambio?.(a)}))
function jugar(n){reto=n;ok=false;fijo=null;actual=retos[n][0];render();op.cambio?.(actual)}
function elegir(n){if(ok)return;const r=retos[reto];if(n!==r[2]){info.textContent='Has elegido '+n+'. '+r[3]+' '+r[1];return}
ok=true;info.textContent='¡Correcto! '+n+' · '+actual+'  ';let b=btn(info,reto===retos.length-1?'Terminar':'Siguiente',()=>{if(reto===retos.length-1){reto=-1;render();info.textContent='Has localizado las cinco ciudades.'}else jugar(reto+1)});b.focus()}
function render(){
panel.replaceChildren();info.replaceChildren();let c=cortes.find(x=>x[0]===actual)
tabs.forEach((b,i)=>{b.disabled=reto>=0;b.setAttribute('aria-pressed',String(cortes[i][0]===actual))})
comparar.disabled=!c||reto>=0;comparar.textContent=fijo===null?'Comparar':'Soltar '+fijo;quiz.textContent=reto<0?'Retos':'Salir del reto'
if(!c){info.textContent='El telar está en '+actual+'. No hay mapa para ese año. Elige un corte de la lista.';el(panel,'p','vacio','Cada mapa representa un momento aproximado. Las fronteras no avanzaban a velocidad constante.');return}
info.textContent=reto>=0?(reto+1)+' / 5 · '+retos[reto][1]:fijo===actual?'Elige otro año para compararlo con '+actual+'.':fijo!==null?fijo+' ↔ '+actual+' · '+Math.abs(fijo-actual)+' años de diferencia':c[2]
const doble=fijo!==null&&fijo!==actual;panel.classList.toggle('doble',doble)
if(doble)mapa(cortes.find(x=>x[0]===fijo),true);mapa(c,doble)
}
function mapa([a,t,resumen,reg],doble){
const cont=el(panel,'article');el(cont,'h2','','Hacia '+a+' · '+t)
const cuerpo=el(cont,'div','cuerpo'),fig=el(cuerpo,'div','fig'),id='geo'+(++serie)
const derecha=['Barcelona','Valencia','Tarragona','Jaca','Zaragoza']
let html='<svg viewBox="0 0 690 540" role="group" aria-label="Península hacia '+a+'"><defs><clipPath id="'+id+'"><path d="'+costa+'"/></clipPath><pattern id="r'+id+'" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#ead9b4"/><path d="M0 10L10 0" stroke="#9d7d54" stroke-width="2"/></pattern></defs><g clip-path="url(#'+id+')">'
reg.forEach(([n,desc,path,k],j)=>{html+='<path data-r="'+j+'" d="'+(path||costa)+'" fill="'+(k===6?'url(#r'+id+')':colores[k])+'" stroke="#684931" stroke-width="2.5" stroke-dasharray="6 3"><title>'+n+'</title></path>'})
html+='</g><path d="'+costa+'" fill="none" stroke="#583822" stroke-width="3" pointer-events="none"/><g transform="translate(590 392)" fill="#663a20"><circle r="35" stroke="#8e613b" stroke-width="2" fill="none"/><path d="M0 -47L9 -8 42 0 9 8 0 47 -9 8 -42 0 -9 -8Z"/><path d="M0 0V-45L9 -8Z M0 0V45L-9 8Z" fill="#fff1b1"/><text y="-52" text-anchor="middle" font-size="21">N</text></g>'
reg.forEach(([n,desc,path,k,...lugares],j)=>lugares.forEach(l=>{let [lon,lat]=ciudades[l],x=(lon+10)*50,y=(44-lat)*65,iz=derecha.includes(l),dy=l==='Jaca'?20:l==='Pamplona'?-10:l==='Mayrit'||l==='Madrid'?-4:6;
html+='<g data-l="'+l+'" data-j="'+j+'" transform="translate('+x+' '+y+')"><circle r="17" fill="transparent"/><circle r="6" fill="#672818" stroke="#ffedb9" stroke-width="2"/><text x="'+(iz?-10:10)+'" y="'+dy+'" text-anchor="'+(iz?'end':'start')+'">'+l+'</text></g>'}))
fig.innerHTML=html+'</svg>'
const aside=el(cuerpo,'aside'),ley=el(aside,'div','ley'),ficha=el(aside,'div','ficha');ficha.setAttribute('aria-live','polite')
const paths=[...fig.querySelectorAll('[data-r]')],botones=[]
function ver(j,l){if(reto>=0){if(l)elegir(l);return}
paths.forEach((p,k)=>{p.style.filter=j===k?'brightness(1.13)':'';botones[k].setAttribute('aria-pressed',String(j===k))})
ficha.replaceChildren();el(ficha,'b','',(l?l+' · ':'')+reg[j][0]);el(ficha,'p','',reg[j][1]);el(ficha,'small','',reg[j].slice(4).join(' · '))}
reg.forEach(([n,desc,path,k],j)=>{paths[j].onclick=()=>ver(j);if(reto<0){let b=btn(ley,n,()=>ver(j));let s=el(b,'i');s.style.background=k===6?'repeating-linear-gradient(135deg,#ead9b4 0 4px,#a27b50 4px 6px)':colores[k];botones.push(b)}})
fig.querySelectorAll('[data-l]').forEach(g=>{g.onclick=()=>ver(+g.dataset.j,g.dataset.l);if(reto>=0)btn(ley,g.dataset.l,()=>elegir(g.dataset.l))})
if(reto<0){ficha.textContent=doble?resumen:'Pulsa un territorio o una ciudad para descubrir su historia.';const lista=el(aside,'select');lista.ariaLabel='Ciudades de '+a;el(lista,'option','','Explorar ciudades…');reg.forEach((r,j)=>r.slice(4).forEach(l=>el(lista,'option','',l).value=j));lista.onchange=()=>{if(lista.selectedIndex)ver(+lista.value,lista.selectedOptions[0].textContent)}}
}
return {abrir(a=actual){actual=a;fijo=null;reto=-1;render();d.showModal();(tabs.find(b=>+b.textContent===a)||tabs[0]).focus()},desmontar(){d.close();d.remove()}}
}
S.Atlas=Atlas;
})(typeof globalThis!=='undefined'?globalThis:this)
