const ink='#070f2c',sun='#ffda13',aqua='#19e6db'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function escenario(i){
  const fondo='<image href="escena-'+i+'.webp" width="640" height="360" preserveAspectRatio="xMidYMid slice"/>'
  const sombra='<rect width="640" height="360" fill="#060d28" opacity="'+[.23,.08,.08,.44,.28,.35,.32][i]+'"/>'
  const extras=[
    '',
    box(18,14,593,200,'#071538c9')+repeat(6,j=>line(100+j*70,28,100+j*70,193,'#ffffff33',1))+
      repeat(5,j=>line(100,193-j*32,545,193-j*32,'#ffffff33',1)),
    '',
    box(0,218,640,34,ink)+line(0,250,640,250,sun,3),
    line(320,0,320,88,ink,18)+line(320,0,320,88,gold,6),
    box(58,269,68,9,ink)+line(90,270,575,270,'#fffa',2)+
      repeat(31,j=>line(240+7*j,270,240+7*j,j%5===0?288:277,'white',2)),
    path('M310 180L330 180L352 336H288Z','#566786')+box(264,332,112,12,ink)
  ]
  const sprites=[
    '<defs><image id="orbiter" href="satelite.webp" x="-35" y="-22" width="70" height="35"/></defs><image href="tierra.webp" x="239" y="99" width="162" height="162"/>',
    '<defs><image id="rally" href="coche.webp" x="-72" y="-27" width="144" height="50"/></defs>'
  ]
  return fondo+sombra+extras[i]+(sprites[i]||'')
}
const path=(d,c,w=3)=>'<path d="'+d+'" fill="'+c+'" stroke="'+ink+'" stroke-linejoin="round" stroke-width="'+w+'"/>'
function rueda(r,angle){
  return group(0,0,angle,dot(0,0,r,ink)+dot(0,0,r*.86,'#435393')+
    dot(0,0,r*.74,ink)+repeat(6,i=>group(0,0,i*60,line(0,0,r*.78,0,'#ccf6ff',r*.09)))+
    dot(0,0,r*.25,sun)+dot(0,0,r*.13,ink)+dot(0,-r*.91,r*.07,sun))
}
function coche(x,speed){
  const angle=(x-78)*180/(12*pi)
  const rim=dot(0,0,9,ink)+repeat(6,i=>group(0,0,i*60,line(1,0,8,0,'#939ab1',1.8)))+dot(0,0,2,sun)
  return group(x,281,0,'<ellipse cy="22" rx="73" ry="5" fill="#060820aa"/>'+
    repeat(4,i=>line(-64,-14+i*7,-64-speed*(.6+i%3),-14+i*7,'#bfffffbb',2))+
    '<use href="#rally"/>'+group(-40,10,angle,rim)+group(41,10,angle,rim))
}
function satelite(u,x,y,R){
  return repeat(16,i=>dot(320+R*Math.cos(u-i*.045),180+R*Math.sin(u-i*.045),3-i*.15,aqua))+
    group(x,y,90+u*180/pi,'<use href="#orbiter"/>')
}
function caida(y,s,T){
  const hit=s===T
  return group(320,y,0,(hit?repeat(9,i=>group(0,18,195+i*19,path('M19 0L'+(35+i%3*13)+' -4L24 5Z',sun,1))):
    repeat(3,i=>line(-11+i*11,-15,-11+i*11,-16-s*(i===1?25:15),aqua,2)))+
    dot(0,0,18,ink)+dot(0,0,15,'#ed5d28')+dot(-2,-3,12,sun)+dot(-6,-8,4,'white'))
}
function caja(x,y,w,h,c){
  return group(x,y,0,box(0,0,w,h,ink)+box(3,3,w-6,h-6,c)+
    path('M4 5L'+(w-4)+' 5L4 '+(h-5)+'Z','#ffffff44',0)+
    repeat(4,i=>dot(i%2?w-9:9,i<2?9:h-9,3,ink)))
}
function fuerza(t,a){
  // Seguimos la caja durante el primer segundo. Con 10 m/s iniciales sigue deslizándose.
  const s=Math.min(t%1.5,1),offset=12*(10*s+a*s*s/2)
  return repeat(18,i=>group(i*40-offset%40,227,0,line(0,0,-13,15,'#6d87bc',5)))+
    line(0,219,640,219)+caja(265,139,110,80,'#8452ce')+
    txt(495,285,fmt(10+a*s)+' m/s')
}
function giro(R,t,f,v){
  const angle=t*f*360
  return group(320,180,angle,rueda(R,0)+ring(0,0,R/2)+line(0,0,R,0,'white',3)+
    dot(R,0,9,mint)+dot(R/2,0,7,gold)+arrow(R,0,R,v*18,mint)+arrow(R/2,0,R/2,v*9,gold))+
    txt(105,78,'Borde',mint)+txt(105,116,fmt(v)+' m/s')+txt(550,242,'Mitad',gold)+txt(550,280,fmt(v/2)+' m/s')
}
