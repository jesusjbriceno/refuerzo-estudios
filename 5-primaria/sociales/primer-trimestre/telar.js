;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{};
function Telar(raiz,datos,op={}){
const {bandas,hitos}=datos;let i=Math.max(0,hitos.findIndex(h=>h.a===op.fecha)),fijo=null;
const el=(p,t,c='',txt='')=>{let e=document.createElement(t);e.className=c;e.textContent=txt;p.append(e);return e}
const btn=(p,t,f)=>{let b=el(p,'button','',t);b.type='button';b.onclick=f;return b}
const d=el(raiz,'dialog','telar');d.setAttribute('aria-label','El telar del tiempo')
const cab=el(d,'header');el(cab,'strong','','✧  El telar del tiempo')
const fijar=btn(cab,'Comparar',()=>{fijo=fijo===null?i:null;pintar();if(fijo!==null)sel.focus()})
if(op.retos?.length)btn(cab,'Retos',()=>{reto.hidden=!reto.hidden;pintar()})
if(op.atlas)btn(cab,'Atlas',()=>{d.close();op.atlas(hitos[i].a)})
btn(cab,'Cerrar',()=>d.close())
let nivel=0;const reto=el(d,'div','reto');reto.hidden=true
const desafio=el(reto,'span'),probar=btn(reto,'Comprobar',()=>{
const r=op.retos[nivel];if(!r)return;
if(hitos[i].a===r[1]){respuesta.textContent=r[3];probar.hidden=true;sigue.hidden=false}else respuesta.textContent='Pista · '+r[2]})
const sigue=btn(reto,'Continuar',()=>{nivel=(nivel+1)%op.retos.length;if(!nivel)reto.hidden=true;pintar()})
const respuesta=el(reto,'span');respuesta.setAttribute('role','status')
const nav=el(d,'div','mando'),ant=btn(nav,'‹',()=>mover(i-1)),centro=el(nav,'div'),titulo=el(centro,'div','titulo'),sel=el(titulo,'select'),nombre=el(titulo,'span'),barra=el(centro,'input'),sig=btn(nav,'›',()=>mover(i+1));
ant.ariaLabel='Hito anterior';sig.ariaLabel='Hito siguiente';sel.ariaLabel='Elegir año';barra.type='range';barra.min=0;barra.max=hitos.length-1;barra.ariaLabel='Recorrer los hitos';nombre.setAttribute('aria-live','polite')
hitos.forEach((h,j)=>{el(sel,'option','',h.a).value=j});sel.onchange=()=>mover(+sel.value);barra.oninput=()=>mover(+barra.value)
const nota=el(d,'div','nota'),caja=el(d,'div','rollos')
const tiras=bandas.map(b=>{let a=el(caja,'article');el(a,'h3','',b);let lectura=el(a,'div','lectura');return [0,1].map(()=>{let p=el(lectura,'section');return [p,el(p,'b'),el(p,'p')]})})
function mover(j){if(j<0||j>=hitos.length)return;i=j;pintar();op.cambio?.(hitos[i].a)}
function pintar(){
let h=hitos[i];sel.value=barra.value=i;barra.setAttribute('aria-valuetext',h.a);nombre.textContent='Siglo '+['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV'][Math.ceil(h.a/100)]+' · '+h.t;ant.disabled=!i;sig.disabled=i===hitos.length-1;
fijar.textContent=fijo===null?'Comparar':'Soltar '+hitos[fijo].a
nota.textContent=(fijo===null?'Hito '+(i+1)+' de '+hitos.length+' · Saltos de duración desigual':fijo===i?'Año fijado. Elige otro para comparar.':hitos[fijo].a+' ↔ '+h.a+' · '+Math.abs(h.a-hitos[fijo].a)+' años de diferencia')
if(!reto.hidden){desafio.textContent=(nivel+1)+' / '+op.retos.length+' · '+op.retos[nivel][0];respuesta.textContent='';probar.hidden=false;sigue.hidden=true;sigue.textContent=nivel===op.retos.length-1?'Terminar':'Siguiente reto'}
tiras.forEach((par,k)=>par.forEach(([p,b,t],j)=>{let x=j?h:hitos[fijo];p.hidden=!x;if(!x)return;b.textContent=(fijo===null?'':x.a+' · ')+x.z[2*k];t.textContent=x.z[2*k+1];if(j&&!matchMedia('(prefers-reduced-motion: reduce)').matches)p.animate([{transform:'translateY(-5px)',opacity:.6},{transform:'translateY(0)',opacity:1}],{duration:180})}))
}
return {abrir(a){if(a!==undefined){let j=hitos.findIndex(h=>h.a===a);if(j>=0)i=j}pintar();d.showModal();sel.focus()},desmontar(){d.close();d.remove()}}
}
S.Telar=Telar;
})(typeof globalThis!=='undefined'?globalThis:this)
