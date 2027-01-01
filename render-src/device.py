import bpy, math, sys, os, time
from mathutils import Vector, Euler, Matrix
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','work','')
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene
def mat(n,col,rough,metal=0,coat=0,bump=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.03
    if bump:
        N=m.node_tree.nodes; L=m.node_tree.links; t=N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=90; c=N.new('ShaderNodeTexCoord'); L.new(c.outputs['Object'],t.inputs['Vector'])
        B=N.new('ShaderNodeBump'); B.inputs['Strength'].default_value=bump; B.inputs['Distance'].default_value=.002; L.new(t.outputs[0],B.inputs['Height']); L.new(B.outputs[0],b.inputs['Normal'])
    return m
alu=mat('alu',(.30,.305,.32),.34,1,0,.25); keym=mat('key',(.012,.012,.013),.5); glass=mat('glass',(.003,.003,.003),.05,0,1); deck=mat('well',(.01,.01,.011),.5); pad=mat('pad',(.27,.275,.29),.26,1); floor=mat('floor',(.006,.006,.007),.2)
def rr(w,h,r,n=12):
    o=[]
    for cx,cy,a in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1): t=math.radians(a+90*i/n); o.append((cx+r*math.cos(t),cy+r*math.sin(t)))
    return o
def slab(n,loops,th,m,bev,loc=(0,0,0),parent=None,seg=4):
    c=bpy.data.curves.new(n,'CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'
    for l in loops:
        s=c.splines.new('POLY'); s.points.add(len(l)-1); s.use_cyclic_u=True
        for p,(x,y) in zip(s.points,l): p.co=(x,y,0,1)
    c.extrude=max(th/2-bev,0); c.bevel_depth=bev; c.offset=-bev; c.bevel_resolution=seg
    o=bpy.data.objects.new(n,c); S.collection.objects.link(o); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o)
    for p in me.polygons: p.use_smooth=True
    me.set_sharp_from_angle(angle=math.radians(35)); me.materials.clear(); me.materials.append(m)
    o=bpy.data.objects.new(n,me); S.collection.objects.link(o); o.location=loc; o.parent=parent; return o
def screen(n,w,h,r,img,loc,parent,strength,top=0):
    """rounded screen; the picture is fitted to the width and cropped from `top`"""
    im=bpy.data.images.load(P+img); iw,ih=im.size; frac=(h/w*iw)/ih
    pts=rr(w,h,r); me=bpy.data.meshes.new(n); me.from_pydata([(x,y,0) for x,y in pts],[],[list(range(len(pts)))]); uv=me.uv_layers.new()
    for l in me.loops: x,y=pts[l.vertex_index]; uv.data[l.index].uv=(x/w+.5,1-top-(.5-y/h)*frac)
    m=bpy.data.materials.new(n); m.use_nodes=True; N=m.node_tree.nodes; L=m.node_tree.links; b=N['Principled BSDF']; t=N.new('ShaderNodeTexImage'); t.image=im; t.interpolation='Cubic'; t.extension='EXTEND'
    b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Roughness'].default_value=.08; b.inputs['Specular IOR Level'].default_value=.25
    L.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=strength
    me.materials.append(m); o=bpy.data.objects.new(n,me); S.collection.objects.link(o); o.location=loc; o.parent=parent; return o
def empty(loc,rot=(0,0,0),parent=None):
    e=bpy.data.objects.new('e',None); S.collection.objects.link(e); e.location=loc; e.rotation_euler=rot; e.parent=parent; return e
def laptop(img,rz,loc,st,top=0):
    R=empty(loc,(0,0,rz)); W,D=31.2,22.1
    slab('base',[rr(W,D,1.1)],1.1,alu,.16,(0,0,.62),R)
    slab('well',[rr(27.4,10.9,.35)],.06,deck,.02,(0,3.6,1.15),R)
    y=8.45
    rows=[(14,.95,[1]*14),(14,1.55,[1]*13+[1.55]),(14,1.55,[1.55]+[1]*13),(13,1.55,[1.85]+[1]*11+[1.75]),(12,1.55,[2.4]+[1]*10+[2.25]),(10,1.55,[1,1,1,1.25,5.35,1.25,1,1,1,1])]
    for n,h,ws in rows:
        g=.24; u=(27.0-g*(len(ws)-1))/sum(ws); x=-13.5
        for w in ws: slab('k',[rr(w*u,h,.16,4)],.16,keym,.05,(x+w*u/2,y-h/2,1.24),R,2); x+=w*u+g
        y-=h+g
    slab('pad',[rr(12.6,7.3,.45)],.05,pad,.02,(0,-6.2,1.17),R)
    H=empty((0,D/2-.25,1.15),(math.radians(108),0,0),R) # lid plane: local y is up the lid
    slab('lid',[rr(W,21.2,1.1)],.48,alu,.14,(0,10.6,-.24),H)
    slab('glass',[rr(W-.35,20.85,.95)],.06,glass,.02,(0,10.6,.01),H)
    screen('lscr',29.9,18.69,.45,img,(0,10.95,.05),H,st,top)
def phone(img,loc,rot,st,top=0):
    R=empty(loc,rot); W,Hh=7.15,14.9
    slab('pbody',[rr(W,Hh,1.15)],.8,alu,.2,(0,0,0),R); slab('pglass',[rr(W-.18,Hh-.18,1.08)],.06,glass,.025,(0,0,.395),R)
    screen('pscr',W-.52,Hh-.52,.92,img,(0,0,.43),R,st,top)
S.world=bpy.data.worlds.new('w'); S.world.use_nodes=True; S.world.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
def area(loc,tgt,sx,sy,w):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=w; o=bpy.data.objects.new('a',l); S.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False
me=bpy.data.meshes.new('f'); me.from_pydata([(-400,-400,0),(400,-400,0),(400,400,0),(-400,400,0)],[],[(0,1,2,3)]); me.materials.append(floor); S.collection.objects.link(bpy.data.objects.new('f',me))
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); S.collection.objects.link(co); S.camera=co
def look(loc,t,lens): co.location=loc; co.rotation_euler=(Vector(t)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); cam.lens=lens
def shot(n):
    st=1.0
    if n=='sevapoint':
        laptop('sevapoint.webp',math.radians(-20),(-3,0,0),st); phone('sevapoint-phone.webp',(19.5,-9.5,7.45),(math.radians(84),0,math.radians(14)),st)
        look((6,-74,20),(4.2,0,9.3),55)
    if n=='nilaya':
        laptop('nilaya.webp',math.radians(18),(3.5,0,0),st); phone('nilaya-phone.webp',(-18.5,-9.5,7.45),(math.radians(84),0,math.radians(-16)),st)
        look((-6,-74,20),(-3.6,0,9.3),55)
    if n=='examflow':
        laptop('examflow.webp',math.radians(-9),(-2.5,0,0),st); phone('examflow-phone.webp',(18.6,-10,7.45),(math.radians(84),0,math.radians(-7)),st)
        look((0,-74,24),(3.9,0,9.0),55)
    area((-34,26,34),(0,4,6),8,44,9000); area((40,14,26),(0,0,8),6,40,7000); area((0,-10,62),(0,0,0),50,10,5200)
S.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices()
for d in pr.devices: d.use=d.type=='OPTIX'
C=S.cycles; C.device='GPU'; C.use_denoising=True; C.denoiser='OPENIMAGEDENOISE'; C.denoising_use_gpu=True; C.sample_clamp_indirect=4; C.adaptive_threshold=.01
S.view_settings.view_transform='Standard'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGB'
n,w,spp=sys.argv[sys.argv.index('--')+1:][:3]; C.samples=int(spp); S.render.resolution_x=int(w); S.render.resolution_y=int(w)*10//16
t=time.time(); shot(n); S.render.filepath=os.path.abspath(f'out/{n}.png'); bpy.ops.render.render(write_still=True); print('DONE',n,round(time.time()-t,1),flush=True)
