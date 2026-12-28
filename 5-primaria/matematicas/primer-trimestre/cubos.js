(() => {
 function modelo(n,capas=n,separacion=0){
  if(!Number.isInteger(n)||n<1||n>10||!Number.isInteger(capas)||capas<1||capas>n||!Number.isFinite(separacion)||separacion<0||separacion>3)throw RangeError('Dimensiones no válidas')
  const piezas=[],m=(n-1)/2
  for(let j=0;j<capas;j++)for(let x=0;x<n;x++)for(let z=0;z<n;z++)
   piezas.push({x:x-m,y:(j-(capas-1)/2)*(1+separacion),z:z-m,j})
  return piezas
 }
 function montar(canvas,{n=4,capas=n,separacion=0}={}){
  const ctx=canvas.getContext('2d')
  let giro=.68,altura=.5,arrastre=null
  canvas.tabIndex=0
  canvas.style.touchAction='none'
  const colores=[174,197,225,260,288,319,350,28,48,100]
  function dibujar(){
   const piezas=modelo(n,capas,separacion)
   const c=Math.cos(giro),s=Math.sin(giro),a=Math.cos(altura),b=Math.sin(altura)
   const ancho=n*(Math.abs(c)+Math.abs(s)),alto=(capas+(capas-1)*separacion)*a+ancho*b
   const escala=.92*Math.min(canvas.width/ancho,canvas.height/alto)
   const profundidad=p=>s*p.x+c*p.z
   piezas.sort((u,v)=>u.j-v.j||profundidad(u)-profundidad(v))
   ctx.clearRect(0,0,canvas.width,canvas.height)
   ctx.lineWidth=Math.max(1,escala*.018)
   ctx.lineJoin='round'
   ctx.strokeStyle='#162445'
   for(const p of piezas){
    function cara(eje,signo,luz){
     ctx.beginPath()
     for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      const xyz=[u,v];xyz.splice(eje,0,signo)
      const x=p.x+xyz[0]*.487,y=p.y+xyz[1]*.487,z=p.z+xyz[2]*.487
      ctx.lineTo(canvas.width/2+escala*(c*x-s*z),canvas.height/2+escala*(b*(s*x+c*z)-a*y))
     }
     ctx.closePath()
     ctx.fillStyle='hsl('+colores[p.j]+' 76% '+luz+'%)'
     ctx.fill();ctx.stroke()
    }
    cara(0,Math.sign(s)||1,44);cara(2,Math.sign(c)||1,59);cara(1,1,77)
   }
   canvas.setAttribute('aria-label',capas+' capas de '+n+' por '+n+'. '+piezas.length+' cubitos visibles en el modelo. Usa las flechas para girar.')
  }
  function girar(dx,dy=0){
   giro+=dx;altura=Math.min(1.53,Math.max(.06,altura+dy));dibujar()
  }
  function inicio(e){canvas.setPointerCapture(e.pointerId);arrastre=e}
  function mover(e){
   if(arrastre?.pointerId!==e.pointerId)return
   girar((arrastre.clientX-e.clientX)/100,(e.clientY-arrastre.clientY)/100)
   arrastre=e
  }
  function fin(){arrastre=null}
  function teclado(e){
   const delta={ArrowLeft:[.2],ArrowRight:[-.2],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key]
   if(delta){e.preventDefault();girar(...delta)}
  }
  const eventos={pointerdown:inicio,pointermove:mover,lostpointercapture:fin,keydown:teclado}
  dibujar()
  for(const [tipo,fn] of Object.entries(eventos))canvas.addEventListener(tipo,fn)
  return {girar,actualizar(lado,visibles=lado,hueco=0){
   modelo(lado,visibles,hueco);n=lado;capas=visibles;separacion=hueco;dibujar()
  },desmontar(){for(const [tipo,fn] of Object.entries(eventos))canvas.removeEventListener(tipo,fn)}}
 }
 globalThis.Cubos3D={modelo,montar}
})()
