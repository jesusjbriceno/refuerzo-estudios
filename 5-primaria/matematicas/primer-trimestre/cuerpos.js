(() => {
 const nombres=['Cubo','Prisma rectangular','Pirámide cuadrangular','Prisma triangular','Cilindro','Cono','Esfera']
 const elementos=['6 caras cuadradas · 12 aristas · 8 vértices','6 caras rectangulares · 12 aristas · 8 vértices','5 caras · 8 aristas · 5 vértices','5 caras · 9 aristas · 6 vértices','2 bases circulares y una superficie lateral curva · 0 vértices','1 base circular y una superficie lateral curva · 1 vértice','Una superficie curva · Sin bases ni vértices']
 const lista=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 function desarrollo(id,f){
  if(![0,1,2].includes(id)||!(f>=0&&f<=1))throw RangeError('Desarrollo no válido')
  const x=id===1?1.5:1,z=id===1?.75:1,h=id===1?1.5:2
  const base=[[-x,0,-z],[x,0,-z],[x,0,z],[-x,0,z]]
  const caras=[base],pir=id===2
  const a=pir?f*Math.atan2(h,-1):Math.min(1,f*1.5)*Math.PI/2
  const longitud=pir?Math.hypot(1,h):h
  for(let i=0;i<4;i++){
   const p=base[i],q=base[(i+1)%4]
   const dx=Math.sign(p[0]+q[0]),dz=Math.sign(p[2]+q[2])
   const rot=v=>[v[0]+dx*longitud*Math.cos(a),longitud*Math.sin(a),v[2]+dz*longitud*Math.cos(a)]
   if(pir)caras.push([p,q,rot([(p[0]+q[0])/2,0,(p[2]+q[2])/2])])
   else caras.push([p,q,rot(q),rot(p)])
  }
  if(!pir){
   const [,,q,p]=caras[1],b=a+Math.max(0,3*f-2)*Math.PI/2
   const tapa=v=>[v[0],v[1]+2*z*Math.sin(b),v[2]-2*z*Math.cos(b)]
   caras.push([p,q,tapa(q),tapa(p)])
  }
  return caras
 }
 function solido(id){
  if(id<3)return desarrollo(id,1)
  const n=id===3?3:40
  const anillo=(y,r)=>lista(n,i=>[r*Math.cos(2*Math.PI*i/n),y,r*Math.sin(2*Math.PI*i/n)])
  const caras=[]
  function unir(a,b){
   for(let i=0;i<n;i++){const j=(i+1)%n;caras.push([a[i],a[j],b[j],b[i]])}
  }
  if(id===6){
   const fila=i=>anillo(Math.sin(i*Math.PI/20),Math.cos(i*Math.PI/20))
   for(let i=-10;i<10;i++)unir(fila(i),fila(i+1))
  }else{
   const a=anillo(-1,1),b=anillo(1,id===5?0:1)
   caras.push(a);if(id!==5)caras.push(b);unir(a,b)
  }
  return caras
 }
 function montar(canvas){
  const ctx=canvas.getContext('2d')
  let yaw=.56,pitch=.48,figura=0,caras=solido(0),drag
  const paleta=['#ffe19a','#42cfc0','#7caaff','#ed8858','#c0a3ff','#fbc749']
  function pintar(){
   const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch)
   const proyectar=([x,y,z])=>[c*x-s*z,v*(s*x+c*z)-u*y,u*(s*x+c*z)+v*y]
   const ps=caras.map(f=>f.map(proyectar)),todos=ps.flat()
   const lim=k=>[Math.min(...todos.map(p=>p[k])),Math.max(...todos.map(p=>p[k]))]
   const [l,r]=lim(0),[a,b]=lim(1)
   const escala=Math.min(canvas.width/(r-l),canvas.height/(b-a))*.86
   ctx.clearRect(0,0,canvas.width,canvas.height)
   ctx.lineJoin='round'
   ps.map((f,i)=>({f,i,z:f.reduce((acc,p)=>acc+p[2],0)/f.length})).sort((a,b)=>a.z-b.z).forEach(({f,i,z})=>{
    ctx.beginPath()
    for(const [x,y] of f)ctx.lineTo(canvas.width/2+(x-(l+r)/2)*escala,canvas.height/2+(y-(a+b)/2)*escala)
    ctx.closePath()
    ctx.fillStyle=figura<4?paleta[i]:f.length>4?'#ffe19a':'hsl(174 65% '+(43+z*13-f[0][1]*11)+'%)'
    ctx.strokeStyle=figura<4?'#132d41':ctx.fillStyle
    ctx.lineWidth=figura<4?3:1
    ctx.fill();ctx.stroke()
   })
  }
  function girar(x,y=0){yaw+=x;pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,pitch+y));pintar()}
  canvas.tabIndex=0
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e}
  canvas.onpointermove=e=>{
   if(drag?.pointerId!==e.pointerId)return
   girar((drag.clientX-e.clientX)/100,(e.clientY-drag.clientY)/100);drag=e
  }
  canvas.onlostpointercapture=()=>drag=null
  canvas.onkeydown=e=>{
   const d={ArrowLeft:[.2],ArrowRight:[-.2],ArrowUp:[0,.2],ArrowDown:[0,-.2]}[e.key]
   if(d){e.preventDefault();girar(...d)}
  }
  return {girar,mostrar(id,f=1){
   figura=id;caras=id<3?desarrollo(id,f):solido(id)
   canvas.setAttribute('aria-label',nombres[id]+'. '+elementos[id]+'. Usa las flechas para girar.')
   pintar()
  },planta(){yaw=0;pitch=Math.PI/2;pintar()},reiniciar(){yaw=.56;pitch=.48;pintar()},
  desmontar(){canvas.onpointerdown=canvas.onpointermove=canvas.onlostpointercapture=canvas.onkeydown=null}}
 }
 globalThis.Mat5Cuerpos={nombres,elementos,desarrollo,solido,montar}
})()
