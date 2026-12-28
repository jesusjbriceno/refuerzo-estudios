"""Run from repository root with Blender 5.3 in background mode."""
from pathlib import Path
import sys
import bpy as b,math,random,os
from mathutils import Vector
random.seed(8)
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES';s.cycles.samples=6;s.cycles.max_bounces=4;s.cycles.use_denoising=True
s.render.resolution_x=1440;s.render.resolution_y=810;s.render.resolution_percentage=100
s.world=b.data.worlds.new("Sky");s.world.color=(.54,.72,1)
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
materials={}
def mat(c):
 if c not in materials:
  m=b.data.materials.new(c);m.use_nodes=True;n=m.node_tree.nodes.get('Principled BSDF')
  col=tuple((int(c[i:i+2],16)/255)**2.2 for i in [0,2,4])+(1,)
  n.inputs['Base Color'].default_value=col
  if len(c)>6:n.inputs['Emission Color'].default_value=col;n.inputs['Emission Strength'].default_value=4
  n.inputs['Roughness'].default_value=.43
  materials[c]=m
 return materials[c]
def finish(c):
 o=b.context.object;o.data.materials.append(mat(c));return o
def ball(x,y,z,w,d,h,c):
 b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=(x,y,z));o=finish(c);o.scale=(w,d,h);return o
font=b.data.fonts.load('C:/Windows/Fonts/arialbd.ttf') if Path('C:/Windows/Fonts/arialbd.ttf').exists() else None
def label(x,y,z,t,size,c,rot=0):
 b.ops.object.text_add(location=(x,y,z),rotation=(math.pi/2,0,rot));o=finish(c);o.data.body=t;o.data.font=font or o.data.font;o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.size=size;o.data.extrude=.002
cream='f7e8cb';blue='165064';ink='173444';wood='c27a42';yellow='ffb323';red='dc543c';green='318976';white='fffcf1';glass='bceaff!'
def light(x,y,z,p,size,col=(1,.83,.62),target=None):
 b.ops.object.light_add(type='AREA',location=(x,y,z));o=b.context.object;o.data.energy=p;o.data.shape='DISK';o.data.size=size;o.data.color=col
 if target:o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def plant(x,y,z,k):
 b.ops.mesh.primitive_cone_add(vertices=32,radius1=.18*k,radius2=.24*k,depth=.42*k,location=(x,y,z+.21*k));finish('cb5935')['maceta']=k
 for j in range(13):
  a=j*2.4;u=.12+.15*random.random()
  o=ball(x+u*k*math.cos(a),y+u*k*math.sin(a),z+k*(.57+random.random()*.38),.09*k,.05*k,.40*k,random.choice(['247356','609934','339050']));o.rotation_euler=(0,u*3,a);o['hoja']=True
def poster(x,y,z,i):
 cube(x,y,z,.82,.055,1.14,ink);cube(x,y-.032,z,.76,.02,1.08,[red,blue,green][i])
 ball(x,y-.06,z+.1,.27,.01,.27,yellow)
 for j in range(4):cube(x,y-.08,z-.15+j*.06,.66,.01,.021,cream).rotation_euler.y=-.23
 label(x,y-.06,z-.38,['ARTE','CIENCIA','LETRAS'][i],.128,white)
# Avoid operator overhead for repeated architectural modules.
def cube(x,y,z,w,d,h,c,r=0):
 mesh=b.data.meshes.new(c)
 mesh.from_pydata([(i*w/2,j*d/2,k*h/2) for i in [-1,1] for j in [-1,1] for k in [-1,1]],[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)])
 o=b.data.objects.new(c,mesh);s.collection.objects.link(o);o.location=(x,y,z);mesh.materials.append(mat(c));return o
def wall(x,y,w,d):
 for z,h,c in [(1.9,3.8,cream),(.55,1.1,blue),(1.11,.07,wood),(.08,.15,ink)]:
  # Stagger the trim and skirting to avoid coplanar faces on the wainscot.
  extra={cream:0,blue:.02,wood:.03,ink:.04}[c]
  cube(x,y,z,w+extra,d+extra,h,c)
cube(0,6,3.85,6,14,.1,cream)
cube(0,6,-.08,6,14,.14,ink)
for j in range(-1,13):
 for i in range(-3,3):cube(i+.5,j+.5,-.032,.994,.994,.064,random.choice(['d6c6ab','e2d5bf','d8ccb8']))
wall(0,13,6,.14);wall(3,7.75,.14,10.5)
for y,l in [(1,4),(9,8)]:
 for z,h,c in [(.5,1,blue),(1,.11,wood),(3.48,.67,cream),(2.72,.07,ink),(3.15,.09,ink)]:
  cube(-3,y,z,.19,l,h,c)
 for j in range(l+1):cube(-3,y-l/2+j,2.1,.14,.08,2.2,ink)
for j in range(1,13,3):
 cube(0,j,3.74,1.65,.43,.09,ink);cube(0,j,3.68,1.55,.37,.04,'fff7db!')
 light(0,j,3.58,150,2)
for x in [-1.12,1.12]:cube(x,6.5,.004,.058,13,.008,yellow)
for j in range(3):
 y=3.9+3.25*j
 cube(2.81,y,1.32,.19,1.65,2.64,ink);cube(2.68,y,1.27,.1,1.43,2.54,'447b8a')
 cube(2.61,y,1.79,.05,.97,.86,ink);label(2.56,y,1.8,str(j+1)+'º',.55,white,-math.pi/2)
 cube(2.54,y-.44,1,.2,.26,.055,yellow)
 for k in range(3):
  q=y+1.07+k*.45
  cube(2.58,q,1.04,.56,.44,2.08,[blue,'32878c','569c99'][k])
  for z in [1.83,1.88,1.93,.18,.23]:cube(2.287,q,z,.02,.28,.018,ink)
  cube(2.28,q-.12,1.05,.05,.06,.22,cream)
cube(0,12.76,1.43,2.22,.25,2.86,ink)
cube(0,12.59,1.37,2,.14,2.74,yellow)
cube(0,12.5,1.84,1.46,.06,1.11,ink)
label(0,12.45,1.86,'4º ESO',.44,white)
cube(.72,12.39,1,.32,.13,.06,ink)
for i,x in enumerate([-1.83,1.83]):poster(x,12.79,2.03,i)
plant(-1.88,12,0,1.2)
for j in [2,6,9]:plant(-2.39,j,0,1.3)
for j in [3,5,7,9,11]:
 for d in [-1,1]:cube(.15*d,j,.015,.39,.09,.014,blue).rotation_euler.z=-d*.56

# South and east wings
# Local +Y follows the corridor. Classrooms occupy its left side.
def study_wing(name,origin,angle,width,topics,colors):
 from mathutils import Matrix
 transform=Matrix.Translation(origin) @ Matrix.Rotation(angle,4,'Z')
 group=b.data.collections.new(name)
 s.collection.children.link(group)
 def collect(title):
  part=b.data.collections.new(title)
  group.children.link(part)
  for obj in list(s.collection.objects):
   if obj in existing:continue
   obj.matrix_world=transform @ obj.matrix_basis
   part.objects.link(obj)
   s.collection.objects.unlink(obj)
 def camera(title,x,y,heading):
  data=b.data.cameras.new(title)
  data.lens=17
  obj=b.data.objects.new(title,data)
  s.collection.objects.link(obj)
  obj.location=(x,y,1.55)
  obj.rotation_euler=(math.pi/2,0,heading)
 existing=set(s.collection.objects)
 primary=name=='Primaria'
 length=6*len(topics)
 left=-width
 outer=left-7
 center=left-3.5
 wall(0,length,2*width,.14)
 for z in [-.05,3.85]:
  cube(-3.5,length/2,z,2*width+7,length,.1,cream if z>0 else wood)
 # Match the central hall's terrazzo, brass guides and teal arrows.
 tile=2*width/round(2*width)
 for i in range(round(2*width)):
  x=left+(i+.5)*tile
  for j in range(length):
   stone=random.choice(['d6c6ab','e2d5bf','d8ccb8'])
   mat(stone).node_tree.nodes.get('Principled BSDF').inputs['Roughness'].default_value=.21
   cube(x,j+.5,.003,tile-.006,.994,.006,stone)
  cube(x+tile/2,length/2,3.795,.012,length,.01,'ab9c86')
 for j in range(1,length):
  cube(0,j,3.795,width*2,.012,.01,'ab9c86')
 for side in [-1,1]:
  cube(side*min(1.12,width*.55),length/2,.009,.058,length,.006,yellow)
  for j in range(1,length,2):
   cube(.15*side,j,.013,.39,.09,.014,blue).rotation_euler.z=-side*.56
 sign(0,length-.15,2.1,name.upper(),0,width*1.6,blue if primary else colors[-1])
 plant(width-.62,length-.65,0,1.1)
 camera('Plano-'+name,0,.18,0)
 wall(center,0,7,.14)
 collect('Pasillo '+name)
 for n,(topic,color) in enumerate(zip(topics,colors,strict=True),1):
  y=(n-1)*6
  title=f'{n}º {name}'
  # Window bays, low sill and transom
  # The first seven metres face the solid rear wall of Primary.
  for x in [width,outer]:
   if not primary and x==width:
    if n==1:continue
    start,span=7,5
   else:
    start,span=y,6
   for z,h,c in [(.5,1,blue),(1,.1,wood),(3.4,.8,cream),(2.65,.06,ink)]:
    cube(x,start+span/2,z,.16,span,h,c)
   for j in range(5):cube(x,start+.05+(span-.1)*j/4,2,.1,.09,2,ink)
  cube(0,y+3,3.76,1.59,.53,.07,ink)
  cube(0,y+3,3.72,1.45,.42,.08,'fff7db!')
  light(0,y+3,3.5,340,3)
  # Door sits in a clear 1.4 m opening.
  # Reserve a clear entrance bay behind the wet-floor barrier, including the plaque.
  door=y+(4.75 if n==1 else 1.5)
  if primary:assert door-1.125 > .04
  gap=door-.7-y
  wall(left,y+gap/2,.14,gap)
  wall(left,(door+.7+y+6)/2,.14,y+6-door-.7)
  cube(left,door,3.2,.14,1.4,1.2,cream)
  cube(left,door,1.3,.16,1.4,2.6,ink)
  cube(left+.02,door,1.26,.16,1.26,2.52,'206765').name='Puerta '+title
  cube(left+.12,door,1.72,.05,1.06,.85,ink)
  label(left+.16,door,1.72,f'{n}º',.54,white,math.pi/2)
  cube(left+.2,door+.5,1,.21,.23,.06,yellow)
  sign(left+.13,door,2.98,title.upper(),math.pi/2,2.25)
  # Project gallery and reading bench
  panel=y+(1.85 if n==1 else 4.15)
  cube(left+.11,panel,1.98,.08,2.8,1.45,wood)
  cube(left+.16,panel,1.98,.04,2.68,1.34,color)
  label(left+.2,panel,2.36,topic,.25,white,math.pi/2)
  for j in range(4):
   q=panel-.93+j*.62
   cube(left+.2,q,1.81,.025,.5,.65,white).rotation_euler.x=.09*(-1)**j
   if j==0:
    ball(left+.23,q,1.88,.02,.14,.14,yellow)
    for k in range(3):cube(left+.25,q,1.76+k*.04,.02,.41,.018,blue)
   elif j==1:
    cube(left+.23,q,1.79,.02,.045,.23,wood)
    for k in [-1,0,1]:ball(left+.25,q+k*.08,1.99-abs(k)*.09,.02,.104,.11,green)
   elif j==2:
    ball(left+.23,q,1.87,.02,.14,.14,red)
    cube(left+.26,q,1.87,.02,.45,.04,ink).rotation_euler.x=.38
   else:
    for k in range(4):
     h=.09+k*.078
     cube(left+.23,q-.15+k*.1,1.69+h/2,.02,.075,h,[blue,green,yellow,red][k])
   cube(left+.23,q,1.59,.02,.31,.03,ink)
  cube(left+.36,panel,.47,.56,2.55,.09,wood)
  for q in [panel-1.05,panel+1.05]:cube(left+.36,q,.22,.46,.12,.44,ink)
  if primary:
   plant(width-.56,y+1,0,1.1)
   for j in range(6):
    q=y+2+j*.48
    cube(width-.34,q,.51,.5,.47,1.02,'206765')
    for h in [.83,.88,.93]:cube(width-.6,q,h,.018,.29,.02,ink)
    cube(width-.61,q+.13,.53,.04,.05,.16,yellow)
    label(width-.62,q,.69,'*',.21,[yellow,cream,red][j%3],-math.pi/2)
  else:
   plant(left+.58,panel+1.64,0,.92)
  for j,c in enumerate([blue,red,green,yellow]):
   x=width-.35 if primary else left+.36
   cube(x,(y+3.6 if primary else panel-.55),(1.05 if primary else .545)+j*.064,.32,.46,.06,c).rotation_euler.z=.07*j
  collect('Tramo '+title)
  wall(center,y+6,7,.14)
  cube(center,y+5.87,1.78,4.4,.09,1.68,wood)
  cube(center,y+5.81,1.78,4.25,.04,1.54,'204d46')
  label(center,y+5.77,2.06,topic,.36,white)
  label(center,y+5.77,1.48,title,.23,yellow)
  light(center,y+3,3.55,630,4)
  for dx in [-1.6,1.6]:cube(center+dx,y+3,3.73,.4,2,.07,'fff7db!')
  height=.64 if primary else .76
  for dx in [-2.25,-.75,.75,2.25]:
   for row in range(3):
    x=center+dx
    q=y+1.25+row*1.35
    cube(x,q,height,1.07,.62,.07,'edbb80')
    for side in [-1,1]:cube(x+side*.44,q,height/2,.055,.49,height,ink)
    cube(x,q-.55,height*.31,.43,.4,height*.62,color)
    cube(x,q-.76,height,.43,.055,height*.78,color)
    cube(x+.16,q,height+.05,.29,.38,.025,white).rotation_euler.z=.12
  camera('Plano-'+name+'-'+str(n),center+.6,y+.28,.1)
  collect('Aula '+title)

def sign(x,y,z,t,a,w,c=ink):
 cube(x,y,z,w,.09,.55,c).rotation_euler.z=a
 label(x+.06*math.sin(a),y-.06*math.cos(a),z,t,min(.32,1.4*w/len(t)),white,a)
# Dos destinos en un cartel colgado; rot 0 se lee mirando al norte y pi, al sur.
def indicaciones(y,z,izquierda,derecha,rot,size=.2,borde=1.33):
 k=math.cos(rot)
 for texto,x in [('← '+izquierda,-borde),(derecha+' →',borde)]:
  label(x*k,y,z,texto,size,white,rot)
  b.context.object.data.align_x='LEFT' if x<0 else 'RIGHT'
for x,y,a,t,msg in [(0,-.96,math.pi,'PRIMARIA',''),(3.12,.8,-math.pi/2,'BACHILLERATO','EN OBRAS')]:
 sign(x,y,2.24 if y<0 else 2.55,t,a,2.9)
 if y<0:
  rotulo=b.context.object
  rotulo.location.z=2.36;rotulo.data.size=.22
 # Primaria está abierta: conserva el cartel colgado y pierde la barrera.
 if y<0:
  # El anverso orienta a quien llega de Secundaria; el reverso, a quien vuelve de Primaria.
  indicaciones(y+.06,2.09,'BACHILLERATO','PATIO',a,.15)
  indicaciones(y-.06,2.24,'PATIO','BACHILLERATO',0)
  continue
 for j in [-1,1]:
  cube(x+j*math.cos(a),y+j*math.sin(a),.58,.12,.12,1.16,ink)
 for j in range(-6,7):
  cube(x+.2*j*math.cos(a),y+.2*j*math.sin(a),.63,.202,.1,.22,yellow if j%2 else ink).rotation_euler.z=a
 sign(x,y,1.23,msg,a,2.35,red)
sign(-3,4,2.95,'PATIO',math.pi/2,2,green)
# Cabecera de Secundaria, después del acceso al patio. Se lee mirando al norte.
sign(0,6.30,2.62,'SECUNDARIA',0,2.55)
# El reverso, para quien vuelve de las aulas de Secundaria.
indicaciones(6.36,2.62,'BACHILLERATO','PATIO',math.pi,.17,1.17)
for side in [-1,1]:
 cube(side*1.02,6.30,3.34,.025,.025,.92,ink)
cube(-3,4,3.45,.16,2,.75,cream)
# Courtyard
cube(-10,2,-.12,14,24,.2,'71a55c')
cube(-9,4,-.04,12,2.6,.08,'dfbf92')
cube(-8,3,-.05,3,18,.08,'dfbf92')
for x,y,w,d in [(-17,2,.2,24),(-10,14,14,.2),(-10,-10,14,.2)]:
 cube(x,y,.8,w,d,1.6,'b57753')
for x in [-14,-5.95]:
 for y in [-7,-2,9,12]:
  cube(x,y,1.35,.35,.35,2.7,'834930')
  for j in [-1,0,1]:
   cx=x+j*.68
   # West facade is at x=-3. Keep the whole crown beyond the window frames.
   assert cx+1.4 < -3.7
   ball(cx,y,3.8-abs(j)*.7,1.4,1.6,1.6,['69963b','97b634','39844a'][j])
for y in [1.8,6.2]:
 for x in [-11,-9]:cube(x,y,.24,.14,.45,.48,ink)
 for j in range(4):cube(-10,y+j*.13,.5,2.5,.12,.1,wood)
# Basketball hoop
cube(-15,4,1.6,.12,.12,3.2,ink);cube(-14.9,4,3,.1,2,1.25,white)
b.ops.mesh.primitive_torus_add(major_radius=.32,minor_radius=.034,location=(-14.5,4,2.7));finish(red)
b.ops.object.light_add(type='SUN');sun=b.context.object;sun.rotation_euler=(.35,-.94,-.45);sun.data.energy=5;sun.data.color=(1,.76,.45)
s.world.use_nodes=True;s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.42,.66,1,1)
study_wing('Primaria',(0,-1,0),math.pi,3,
 ['EL MAR','EL BOSQUE','LOS PLANETAS','LOS INVENTOS','EL ARTE','LA MÚSICA'],
 ['137b95','387656','584895','bb4b32','a53561','326a87'])
study_wing('Bachillerato',(3,.75,0),-math.pi/2,1.75,
 ['CIENCIAS','HUMANIDADES'],['21586e','78394d'])
s.cycles.samples=3;s.cycles.max_bounces=2
s.render.resolution_x=1024;s.render.resolution_y=576
s.render.image_settings.file_format='WEBP';s.render.image_settings.quality=88
s.render.use_persistent_data=True
s.render.threads_mode='FIXED';s.render.threads=8
s.render.filepath='//referencias-blender/'
for name,x,y in [('0',0,.8),('uno',0,3.9),('dos',0,7.15),('1',0,10.4),('salida',-4.4,3.9),('patio',-8,3.9),
 # Una parada por curso; la primera encuadra el mural y la puerta de 1.º.
 ('primaria',0,-3.8),('prim2',0,-8.5),('prim3',0,-14.5),('prim4',0,-20.5),('prim5',0,-26.5)]:
 for h in range(0,360,90):
  b.ops.object.camera_add(location=(x,y,1.57),rotation=(math.pi/2,0,-math.radians(h)))
  cam=b.context.object;cam.name=f'Vista-{name}-{h}';cam.data.lens=17
s.camera=b.data.objects['Vista-0-0']
b.ops.wm.save_as_mainfile(filepath=str(Path(__file__).resolve().with_name('instituto.blend')),compress=True)
for cam in list(s.objects):
 if cam.type!='CAMERA':continue
 if '--' in sys.argv and cam.name not in sys.argv[sys.argv.index('--')+1:]:continue
 s.camera=cam;s.render.filepath='//referencias-blender/'+cam.name+'.webp'
 b.ops.render.render(write_still=True)
