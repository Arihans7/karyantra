import bpy, math, sys, time, os
from mathutils import Vector
TAU=math.tau; SUN,PLANET,RING,NP=18,12,42,6
def gear_pts(t,internal=False):
    rp=t/2; tip=rp-.85 if internal else rp+.85; root=rp+1.1 if internal else rp-1.1; p=TAU/t; o=[]
    def at(r,a): o.append((math.cos(a)*r,math.sin(a)*r))
    for i in range(t):
        c=i*p
        at(root,c-p*.36); at(root,c-p*.315)
        # involute-like flank, slightly convex
        for k in range(1,6):
            f=k/6; r=root+(tip-root)*f; w=.315-(.315-.125)*(f**1.25); at(r,c-p*w)
        at(tip,c-p*.115); at(tip,c); at(tip,c+p*.115)
        for k in range(5,0,-1):
            f=k/6; r=root+(tip-root)*f; w=.315-(.315-.125)*(f**1.25); at(r,c+p*w)
        at(root,c+p*.315); at(root,c+p*.36)
    return o
def circ(r,x=0,y=0,n=96): return [(x+math.cos(i*TAU/n)*r,y+math.sin(i*TAU/n)*r) for i in range(n)]
def pose(s):
    pl=lambda k:(k*TAU/NP)+math.pi+(SUN*((k*TAU/NP)-s)-math.pi)/PLANET
    return s,pl,-(math.pi-PLANET*pl(0))/RING
def centre(k):
    a=k*TAU/NP; return 15*math.cos(a),15*math.sin(a)

bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
def plate(name,loops,th,mat,bev=.12,z=0,parent=None,loc=(0,0),seg=3):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'
    for l in loops:
        s=c.splines.new('POLY'); s.points.add(len(l)-1); s.use_cyclic_u=True
        for p,(x,y) in zip(s.points,l): p.co=(x,y,0,1)
    c.extrude=th/2-bev; c.bevel_depth=bev; c.offset=-bev; c.bevel_resolution=seg
    o=bpy.data.objects.new(name,c); S.collection.objects.link(o)
    me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(o)
    for p in me.polygons: p.use_smooth=True
    me.set_sharp_from_angle(angle=math.radians(32))
    me.materials.clear(); me.materials.append(mat)
    o=bpy.data.objects.new(name,me); S.collection.objects.link(o); o.location=(*loc,z)
    if parent: o.parent=parent
    return o
def ball(r,loc,mat,parent=None):
    import bmesh
    me=bpy.data.meshes.new('ball'); b=bmesh.new(); bmesh.ops.create_uvsphere(b,u_segments=40,v_segments=24,radius=r); b.to_mesh(me); b.free()
    for p in me.polygons: p.use_smooth=True
    me.materials.append(mat); o=bpy.data.objects.new('ball',me); S.collection.objects.link(o); o.location=loc
    if parent: o.parent=parent
def metal(name,col,rough,aniso=.6,groove=.35,metallic=1,coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; L=m.node_tree.links; b=n['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Metallic'].default_value=metallic
    b.inputs['Anisotropic'].default_value=aniso; b.inputs['Coat Weight'].default_value=coat
    tc=n.new('ShaderNodeTexCoord'); ln=n.new('ShaderNodeVectorMath'); ln.operation='LENGTH'
    mul=n.new('ShaderNodeVectorMath'); mul.operation='MULTIPLY'; mul.inputs[1].default_value=(1,1,0)
    L.new(tc.outputs['Object'],mul.inputs[0]); L.new(mul.outputs[0],ln.inputs[0])
    g=n.new('ShaderNodeTexNoise'); g.noise_dimensions='1D'; g.inputs['Scale'].default_value=14; g.inputs['Detail'].default_value=6; g.inputs['Roughness'].default_value=.75
    L.new(ln.outputs['Value'],g.inputs['W'])
    sm=n.new('ShaderNodeTexNoise'); sm.inputs['Scale'].default_value=.55; sm.inputs['Detail'].default_value=8; sm.inputs['Roughness'].default_value=.65
    L.new(tc.outputs['Object'],sm.inputs['Vector'])
    r=n.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.3; r.inputs['From Max'].default_value=.7; r.inputs['To Min'].default_value=rough*.9; r.inputs['To Max'].default_value=rough*1.14
    L.new(sm.outputs[0],r.inputs['Value']); L.new(r.outputs[0],b.inputs['Roughness'])
    bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=groove; bp.inputs['Distance'].default_value=.012
    L.new(g.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
    t=n.new('ShaderNodeTangent'); t.direction_type='RADIAL'; t.axis='Z'; L.new(t.outputs[0],b.inputs['Tangent'])
    return m
steel=metal('steel',(.60,.61,.63),.25); steel2=metal('steel2',(.42,.43,.45),.3); brass=metal('brass',(.83,.56,.24),.22)
dark=metal('dark',(.045,.046,.05),.38,.5,.3,1); black=metal('black',(.02,.02,.022),.45,.4,.2,.9); chrome=metal('chrome',(.8,.8,.82),.06,0,0)

def empty(n,loc=(0,0,0)):
    e=bpy.data.objects.new(n,None); S.collection.objects.link(e); e.location=loc; return e
# sun
sun=empty('sun')
plate('sunrim',[gear_pts(SUN),circ(7.05)],4.4,brass,.13,0,sun)
plate('sunweb',[circ(7.1)]+[circ(.95,math.cos(i*TAU/9)*5.25,math.sin(i*TAU/9)*5.25,48) for i in range(9)]+[circ(2.2)],2.5,brass,.1,0,sun)
plate('sunhub',[circ(3.5),circ(2.0)],4.9,brass,.16,0,sun)
plate('shaft',[circ(1.97),circ(.55,0,0,6)],5.6,steel,.2,0,sun)
# planets
planets=[];cages=[]
for k in range(NP):
    x,y=centre(k); e=empty('p%d'%k,(x,y,0)); planets.append(e)
    plate('prim',[gear_pts(PLANET),circ(4.15)],3.8,steel,.12,0,e)
    plate('pweb',[circ(4.2)]+[circ(.42,math.cos(i*TAU/6)*3.5,math.sin(i*TAU/6)*3.5,32) for i in range(6)]+[circ(2.75)],2.4,steel,.08,0,e)
    plate('bo',[circ(2.8),circ(2.28)],3.0,chrome,.09,0,e)
    st=empty('s%d'%k,(x,y,0)); plate('bi',[circ(1.5),circ(1.0)],3.0,chrome,.09,0,st)
    plate('pin',[circ(.98),circ(.42,0,0,6)],4.4,steel2,.14,0,st)
    plate('seal',[circ(2.25),circ(1.52)],1.2,black,.03,0,st)
    c=empty('c%d'%k,(x,y,0)); cages.append(c)
    for i in range(10): a=i*TAU/10; ball(.37,(math.cos(a)*1.89,math.sin(a)*1.89,.95),chrome,c)
# ring + housing
ring=empty('ring'); plate('ringg',[circ(25.0,n=256),gear_pts(RING,True)],4.6,steel2,.12,0,ring)
plate('house',[circ(30.2,n=320),circ(25.15,n=320)]+[circ(1.02,math.cos((i+.5)*TAU/16)*27.7,math.sin((i+.5)*TAU/16)*27.7,48) for i in range(16)],6.2,dark,.3,-.2)
plate('lip',[circ(30.9,n=320),circ(24.4,n=320)],1.6,dark,.2,-4.0)
for i in range(16):
    a=(i+.5)*TAU/16; h=empty('b',(math.cos(a)*27.7,math.sin(a)*27.7,0)); h.rotation_euler.z=i*.7
    plate('bolt',[circ(.92,n=48),circ(.48,0,0,6)],2,steel,.12,2.0,h); plate('boltf',[circ(.6,n=24)],.5,black,.02,1.6,h)
plate('back',[circ(25,n=256)],1.2,dark,.05,-4.2)

# lights: softboxes that the metal reflects, black everywhere else
S.world=bpy.data.worlds.new('w'); S.world.use_nodes=True; S.world.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
def area(loc,tgt,sx,sy,w,col=(1,1,1),spread=math.pi):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=w; l.color=col; l.spread=spread
    o=bpy.data.objects.new('a',l); S.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False
K=float(os.environ.get('K','1'))
area((-10,62,40),(0,0,0),70,16,60000*K)
area((-62,8,34),(0,0,0),14,60,42000*K,(.93,.96,1))
area((58,20,26),(0,0,0),10,60,30000*K,(1,.97,.93))
area((10,-20,90),(0,0,0),22,22,16000*K)

def setang(s):
    a,pl,r=pose(s); sun.rotation_euler.z=a; ring.rotation_euler.z=r
    for k in range(NP):
        planets[k].rotation_euler.z=pl(k); cages[k].rotation_euler.z=(pl(k)-pl(k)%1e9) if 0 else -(s*36/40)
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); S.collection.objects.link(co); S.camera=co
VIEWS={ # loc, target, lens, fstop, size, shift
 'hero':((-26,-64,66),(-7.5,-3.5,0),64,1.5,(1,1)),
 'mesh':((4,-26,20),(7.2,-2.2,1.2),70,.55,(16,9)),
 'bearing':((24,-24,17),(13.2,2.6,1),75,.5,(16,9)),
 'edge':((-30,-44,22),(-10,-13,0),74,.6,(16,9)),
 'top':((0,-10,104),(-9,1,0),62,2.2,(16,9)),
}
def view(n,w):
    loc,t,lens,f,asp=VIEWS[n]; co.location=loc; d=Vector(t)-Vector(loc); co.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
    cam.lens=lens; cam.clip_end=1000; cam.dof.use_dof=True; cam.dof.focus_distance=d.length; cam.dof.aperture_fstop=f*.1
    S.render.resolution_x=w; S.render.resolution_y=w*asp[1]//asp[0]
S.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences
pr.compute_device_type='OPTIX'; pr.get_devices()
for d in pr.devices: d.use=d.type=='OPTIX'
C=S.cycles; C.device='GPU'; C.use_denoising=True; C.denoiser='OPENIMAGEDENOISE'; C.denoising_use_gpu=True; C.max_bounces=8; C.use_adaptive_sampling=True; C.adaptive_threshold=.015
C.sample_clamp_indirect=6; S.render.use_persistent_data=True
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'
S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGB'
args=sys.argv[sys.argv.index('--')+1:]
mode,w,spp=args[0],int(args[1]),int(args[2]); C.samples=spp
if mode=='loop':
    n,a,b=int(args[3]),int(args[4]),int(args[5]); view('hero',w)
    for i in range(a,b):
        fp=os.path.abspath(f'out/loop/{i:04d}.png')
        if os.path.exists(fp): continue
        setang(.2+math.radians(40)*i/n); S.render.filepath=fp; bpy.ops.render.render(write_still=True)
else:
    for v in mode.split(','):
        t=time.time(); view(v,w); setang(.2); S.render.filepath=os.path.abspath(f'out/{v}.png'); bpy.ops.render.render(write_still=True); print('DONE',v,round(time.time()-t,1),flush=True)
