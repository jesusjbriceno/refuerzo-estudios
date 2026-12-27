;(function(g){
'use strict'
const S=g.Soc5=g.Soc5||{}
function Observatorio(raiz, opciones={}){
const viajes=[
['toledo','El último legado de Roma','Corona votiva','Las cadenas de algunas coronas visigodas permitían colgarlas como ofrendas.','¿Qué detalle sugiere que una corona se suspendía?','Sus cadenas','El brillo del oro'],
['fronteras','El ascenso de al-Ándalus','Moneda califal','En 929 Abderramán III se proclamó califa en Córdoba. La ciudad ya era la capital del emirato independiente.','¿Qué cambió en 929?','La ubicación de Córdoba','El título del gobernante'],
['cordoba','Los secretos de Córdoba','Astrolabio','Las acequias conducían el agua hasta las parcelas. En los zocos se vendían productos de la huerta.','¿Qué utilizarías para regar dos huertos?','Una acequia con dos ramales','Dos puestos en el zoco'],
['reinos','Los reinos del norte','Sello real','En 950 coexistían el reino de León y el califato de Córdoba. Sus gobernantes ejercían el poder en territorios diferentes.','¿Qué mapa representa mejor el año 950?','Solo aparece el califato en toda la Península','Aparecen León y el califato a la vez'],
['villa','Un día en la Edad Media','Llave de la villa','En las villas cristianas una comerciante podía tener más dinero que un noble. La riqueza y los privilegios de nacimiento eran cosas distintas.','¿Bastaba con vender muchas telas para ser noble?','No, ganar dinero no otorgaba por sí solo la nobleza','Sí, dependía de las ventas'],
['camino','El camino de las catedrales','Concha de peregrino','Los arcos apuntados y las grandes vidrieras son pistas del gótico. Muchos edificios combinan elementos de varias épocas.','¿Qué pareja de pistas apunta al gótico?','Muros gruesos y ventanas pequeñas','Arcos apuntados y grandes vidrieras'],
['mayrit','El misterio de Mayrit','Fragmento de muralla','En el parque del Emir Mohamed I se conserva parte del primer recinto amurallado de Madrid, del siglo IX. Un dibujo de la ciudad completa incluye hipótesis.','¿Qué puedes investigar como resto original?','La muralla conservada','Una ilustración moderna de Mayrit']
]
const claves=['toledo','fronteras','cordoba','reinos','villa','camino','mayrit']
const piezas=new Set(opciones.resueltos||[])
const recurso=n=>'soc5-'+n
const ALT={'leo-duda':'Leo, el personaje de la torre, con una duda','cronos-neutral':'Cronos, el guardián del tiempo, con gesto neutral','cronos-celebracion':'Cronos, el guardián del tiempo, celebrando','vega-descubrimiento':'Vega descubriendo una pista'}
raiz.classList.add('torre');raiz.replaceChildren()
const el=(tag,txt='',cl='',padre=raiz)=>{let e=document.createElement(tag);e.className=cl;e.textContent=txt;padre.append(e);return e}
const btn=(p,t,f,c='')=>{let b=el('button',t,c,p);b.type='button';b.onclick=f;return b}
const situar=(b,x,y)=>{b.style.left=x+'%';b.style.top=y+'%';return b}
const mapa=el('div','','torre-mapa',raiz)
const luz=el('div','','brillo',mapa)
const ranuras=viajes.map((v,i)=>{
  const b=situar(btn(mapa,i+1,()=>viaje(i),'hueco'),49.65+13.05*Math.sin(i*2*Math.PI/7),31.7-23.2*Math.cos(i*2*Math.PI/7))
  b.dataset.viaje=String(i)
  return b
})
const zonas=[
 ['Biblioteca',12,29,()=>lista('Biblioteca',true)],
 ['Vitrina',10,68,vitrina],
 ['Atlas',54,80,()=>opciones.atlas?.()],
 ['Viajes',42,80,()=>lista('Elige un viaje')],
 ['Fechas',78,48,fechas],
 ['Repaso',91,73,()=>pregunta(0)],
 ['Reloj',49.65,31.7,reloj]
]
for(const [t,x,y,f] of zonas){
 const b=situar(btn(mapa,t,f,'zona'),x,y)
 b.dataset.zona=t
 if(t==='Atlas'&&!opciones.atlas)b.hidden=true
}
const guia=btn(mapa,'',inicio,'guia');guia.setAttribute('aria-label','Cronos · Cómo jugar');const ave=el('img','','',guia);ave.alt=''
// En vertical, la ilustración queda arriba y los siete viajes y las zonas, en una lista cómoda.
const panelLista=el('div','','torre-lista',raiz)
const grupoViajes=el('div','','torre-lista-grupo',panelLista)
el('h3','Viajes','',grupoViajes)
const botonesViaje=viajes.map((v,i)=>{
 const b=btn(grupoViajes,(i+1)+' · '+v[1],()=>viaje(i),'viaje-lista')
 b.dataset.viaje=String(i)
 return b
})
const grupoZonas=el('div','','torre-lista-grupo',panelLista)
el('h3','Zonas','',grupoZonas)
const botonesZona=el('div','','torre-lista-zonas',grupoZonas)
for(const [t,,,f] of zonas){
 if(t==='Atlas'&&!opciones.atlas)continue
 const b=btn(botonesZona,t,f,'zona-lista')
 b.dataset.zona=t
}
btn(botonesZona,'Cómo jugar',inicio,'zona-lista')
const d=el('dialog');d.setAttribute('aria-label','Observatorio')
function panel(t,imagen){
 d.replaceChildren();let close=btn(d,'Cerrar',()=>d.close(),'salir')
 el('small','OBSERVATORIO','',d);el('h2',t,'',d)
 if(imagen){let im=el('img','','retrato',d);im.alt=ALT[imagen]||imagen;im.src=recurso(imagen+'.webp')}
 if(!d.open)d.showModal();d.scrollTop=0;close.focus()
}
function texto(t){return el('p',t,'',d)}
function inicio(){
 panel('Dos historias a la vez','leo-duda')
 texto('Leo pregunta «Si en el año 950 había un califa en Córdoba, ¿podía haber también un rey en León?»')
 texto('Compara las fechas en el globo. El mapa abre los siete viajes y la biblioteca guarda pistas.')
 btn(d,'Investigar el año 950',fechas)
}
function lista(t,libro=false){
 panel(t);let l=el('div','','lista',d)
 viajes.forEach((v,i)=>btn(l,(i+1)+' · '+v[1],()=>libro?ficha(i):viaje(i)))
}
function ficha(i){
 panel(viajes[i][1],'vega-descubrimiento')
 texto(viajes[i][3]);btn(d,'Explorar',()=>viaje(i));btn(d,'Otros temas',()=>lista('Biblioteca',true))
}
function viaje(i){
 const clave=claves[i]
 d.close()
 if(clave&&opciones[clave]){opciones[clave]();return}
 pregunta(i)
}
function pregunta(i){
 const v=viajes[i]
 panel('Repaso · '+(i+1)+' / 7');texto(v[4])
 const l=el('div','','lista',d),aviso=texto('');aviso.setAttribute('role','status')
 ;[0,1].forEach(k=>btn(l,v[5+k],()=>{
   if(k!==i%2){aviso.textContent='Prueba otra vez. '+v[3];return}
   panel(v[2],'cronos-celebracion');texto(v[3])
   if(i<6)btn(d,'Siguiente pregunta',()=>pregunta(i+1))
   else texto('Has resuelto las siete preguntas de repaso.')
 }))
}
function vitrina(){
 panel('Las siete reliquias');let l=el('div','','lista',d)
 viajes.forEach((v,i)=>btn(l,(piezas.has(v[0])?'✦ ':'○ ')+v[2],()=>ficha(i),piezas.has(v[0])?'acierto':''))
}
function fechas(){
 if(opciones.cronologia){d.close();opciones.cronologia();return}
 panel('El globo del tiempo');texto('Elige una fecha para comparar lo que sucedía en distintos lugares.')
 let p
 for(const [a,t] of [[589,'En Toledo, Recaredo adopta públicamente el catolicismo en el III Concilio. Todavía no existe al-Ándalus.'],[950,'En Córdoba gobierna un califa y en León, un rey. Mayrit forma parte de al-Ándalus. Las tres historias coinciden.'],[1031,'El califato de Córdoba llega a su fin. En la Península coexisten distintos reinos de taifas y reinos cristianos.']])
   btn(d,a,()=>p.textContent=t)
 p=texto('Selecciona 950 para resolver la duda de Leo.');p.setAttribute('aria-live','polite')
}
function reloj(){
 if(!viajes.every(v=>piezas.has(v[0]))){
   panel('El reloj sin agujas','cronos-neutral')
   texto('Cada hueco corresponde a un viaje. Faltan estas reliquias.')
   let l=el('div','','lista',d)
   viajes.forEach((v,i)=>{if(!piezas.has(v[0]))btn(l,v[2],()=>viaje(i))})
   return
 }
 if(opciones.paradoja){d.close();opciones.paradoja();return}
 panel('El tiempo vuelve a latir','cronos-celebracion')
 texto('¡Sí, Leo! En 950 un rey gobernaba en León mientras un califa gobernaba en Córdoba. Las historias pueden suceder al mismo tiempo.')
}
function actualiza(){
 ranuras.forEach((b,i)=>{
   const v=viajes[i],ok=piezas.has(v[0])
   b.classList.toggle('lleno',ok)
   b.title=v[1]
   b.setAttribute('aria-label',v[1]+(ok?' · Recuperada · ':' · Pendiente · ')+v[2])
 })
 botonesViaje.forEach((b,i)=>{
   const v=viajes[i],ok=piezas.has(v[0])
   b.classList.toggle('lleno',ok)
   b.textContent=(i+1)+' · '+v[1]+(ok?' · ✓':'')
   b.setAttribute('aria-label',v[1]+(ok?' · Recuperada · ':' · Pendiente · ')+v[2])
 })
 luz.hidden=!viajes.every(v=>piezas.has(v[0]))
 ave.src=recurso((luz.hidden?'cronos-neutral':'cronos-celebracion')+'.webp')
}
actualiza()
return {
 sincronizar(ids){piezas.clear();viajes.forEach(v=>{if(ids.includes(v[0]))piezas.add(v[0])});actualiza()},
 desmontar(){d.close();raiz.replaceChildren();raiz.classList.remove('torre')}
}
}
S.Observatorio=Observatorio
})(typeof globalThis!=='undefined'?globalThis:this)
