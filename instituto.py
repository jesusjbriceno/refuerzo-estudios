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
def cube(x,y,z,w,d,h,c,r=.012):
 b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=finish(c);o.dimensions=(w,d,h);b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if r:
  mod=o.modifiers.new('edge','BEVEL');mod.width=r;mod.segments=2
 return o
def ball(x,y,z,w,d,h,c):
 b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=(x,y,z));o=finish(c);o.scale=(w,d,h);return o
font=b.data.fonts.load('C:/Windows/Fonts/arialbd.ttf')
def label(x,y,z,t,size,c,rot=0):
 b.ops.object.text_add(location=(x,y,z),rotation=(math.pi/2,0,rot));o=finish(c);o.data.body=t;o.data.font=font;o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.size=size;o.data.extrude=.002
cream='f7e8cb';blue='165064';ink='173444';wood='c27a42';yellow='ffb323';red='dc543c';green='318976';white='fffcf1';glass='bceaff!'
def light(x,y,z,p,size,col=(1,.83,.62),target=None):
 b.ops.object.light_add(type='AREA',location=(x,y,z));o=b.context.object;o.data.energy=p;o.data.shape='DISK';o.data.size=size;o.data.color=col
 if target:o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def plant(x,y,z,k):
 b.ops.mesh.primitive_cone_add(vertices=32,radius1=.18*k,radius2=.24*k,depth=.42*k,location=(x,y,z+.21*k));finish('cb5935')
 for j in range(13):
  a=j*2.4;u=.12+.15*random.random()
  o=ball(x+u*k*math.cos(a),y+u*k*math.sin(a),z+k*(.57+random.random()*.38),.09*k,.05*k,.40*k,random.choice(['247356','609934','339050']));o.rotation_euler=(0,u*3,a)
def poster(x,y,z,i):
 cube(x,y,z,.82,.055,1.14,ink);cube(x,y-.032,z,.76,.02,1.08,[red,blue,green][i])
 ball(x,y-.06,z+.1,.27,.01,.27,yellow)
 for j in range(4):cube(x,y-.08,z-.15+j*.06,.66,.01,.021,cream).rotation_euler.y=-.23
 label(x,y-.06,z-.38,['ARTE','CIENCIA','LETRAS'][i],.128,white)
def shell(X,W,L):
 cube(X,L/2,1.9,W*2,L,.05,cream).location.z=3.8
 cube(X,L/2,-.08,W*2,L,.13,ink)
 for j in range(L):
  for i in range(-W,W):cube(X+i+.5,j+.5,-.03,.995,.995,.06,random.choice(['d6c6ab','e2d5bf','d8ccb8']),.002)
 cube(X,L,1.9,W*2,.15,3.8,cream)
 for sign in [-1,1]:
  x=X+W*sign
  if sign==1:cube(x,L/2,1.9,.15,L,3.8,cream)
  else:
   cube(x,L/2,2.1,.1,L,2.4,glass)
   for j in range(L+1):cube(x+.08,j,2.1,.18,.09,2.4,white)
   for z in [1.12,2.65,3.3]:cube(x+.08,L/2,z,.2,L,.08,white)
   cube(x,L/2,3.56,.2,L,.52,cream)
  for z,h,c in [(.56,1.12,blue),(1.13,.06,wood),(.08,.16,ink)]:cube(x-sign*.1,L/2,z,.1,L,h,c)
  for z,h,c in [(.56,1.12,blue),(1.13,.06,wood),(.08,.16,ink)]:cube(X,L-.1,z,W*2,.1,h,c)
 for j in range(1,L,3):
  cube(X,j,3.74,1.65,.43,.09,ink);cube(X,j,3.68,1.55,.37,.04,'fff7db!')
  light(X,j,3.58,145,2);light(X-W+.28,j,2.56,310,2,(1,.89,.76),(X,j+1,.3))
shell(0,3,13)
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
for j in [3,6,9]:plant(-2.39,j,0,1.3)
for j in [3,5,7,9,11]:
 for d in [-1,1]:cube(.15*d,j,.015,.39,.09,.014,blue).rotation_euler.z=-d*.56
shell(20,5,9)
for i in [-1,0,1]:
 x=20+i*2.12
 cube(x,8.7,1.39,2.05,.12,2.78,'91512f')
 for dx in [-.98,.98]:cube(x+dx,8.39,1.39,.1,.66,2.78,wood)
 for z in [.12,.76,1.4,2.04,2.74]:cube(x,8.4,z,2.04,.7,.085,'e1a862')
 cube(x,8.19,2.4,1.86,.19,.56,[blue,green,blue][i+1])
 label(x,8.075,2.4,['LENGUA','FÍSICA','MATEMÁTICAS'][i+1],.21,white)
for i in range(3):
 x=19.44+i*.18
 cube(x,8.38,1.72,.17,.48,.54,[yellow,'eba324',yellow][i])
 cube(x,8.13,1.8,.12,.02,.22,white);label(x,8.11,1.81,'1º',.1,ink)
 ball(x,8.116,1.55,.031,.01,.031,ink)
label(19.62,8.04,1.4,'1.er TRIMESTRE',.084,ink)
plant(17.6,8.45,2.8,.78);plant(23.9,8,0,1.7)
for i in range(3):poster(16,8.8,1.32+i*.08,2) if i==0 else None
ball(20.3,8.4,3.18,.28,.28,.28,'3191bc');cube(20.3,8.4,2.91,.37,.32,.16,ink)
for z in [3.05,3.18,3.31]:
 b.ops.mesh.primitive_torus_add(major_radius=.284 if z==3.18 else .25,minor_radius=.007,location=(20.3,8.4,z));finish(cream)
for x in [16.9,18.3,21.7,23.1]:
 for y in [2,3.8,5.6]:
  cube(x,y,.81,1.26,.78,.08,'efb96b')
  for dx in [-.53,.53]:
   for dy in [-.31,.31]:cube(x+dx,y+dy,.39,.048,.048,.79,ink)
   cube(x+dx*.6,y-.83,.46,.045,.045,.93,ink)
  cube(x,y-.68,.49,.72,.51,.07,blue);cube(x,y-.85,.89,.74,.08,.28,blue)
  cube(x+.16,y,.87,.41,.32,.04,random.choice([blue,green,red])).rotation_euler.z=.22
light(20,6.4,3,120,2,(1,.91,.8),(20,8.4,1.5))
b.ops.object.camera_add();cam=b.context.object;s.camera=cam;cam.data.lens=25
for name,x,y,z,look in [('pasillo',0,4.85,1.57,1.60),('puerta',0,9.25,1.55,1.55),('aula',20,2.55,1.57,1.48),('estante',20,5.73,1.66,1.69)]:
 cam.location=(x,y,z);cam.rotation_euler=(Vector((x,12.5 if x==0 else 8.08,look))-cam.location).to_track_quat('-Z','Y').to_euler()
 s.render.filepath=os.path.abspath(name+'.png')
 b.ops.render.render(write_still=True)

