"""Piezas de arcilla modeladas por código (Blender/Cycles). Sin Recraft."""
import bpy, math, sys, os
from mathutils import Vector, Matrix
OUT=os.path.join(os.path.abspath(os.environ.get('SALIDA','piezas')),'')
def hexc(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES'; s.cycles.device='CPU'
    s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'
    s.cycles.max_bounces=8; s.cycles.transparent_max_bounces=8
    s.render.film_transparent=True; s.cycles.film_transparent_glass=True
    s.view_settings.view_transform='Standard'
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True
    bg=w.node_tree.nodes['Background'] if 'Background' in w.node_tree.nodes else w.node_tree.nodes.new('ShaderNodeBackground')
    bg.inputs[0].default_value=(.80,.90,1,1); bg.inputs[1].default_value=.55
    def area(loc,size,e,col):
        l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=size; l.color=col
        o=bpy.data.objects.new('a',l); s.collection.objects.link(o); o.location=loc
        o.rotation_euler=(-Vector(loc)+Vector((0,0,2))).to_track_quat('-Z','Y').to_euler()
    area((-5,-7,8),4,620,(1,.95,.86)); area((6,-6,3),6,150,(.86,.94,1)); area((2,6,7),3,300,(1,.93,.8))
    MATS.clear()
MATS={}
def clay(h,rough=.6,grain=1.0,sss=.12):
    k=(h,rough,grain)
    if k in MATS: return MATS[k]
    m=bpy.data.materials.new(h); m.use_nodes=True; nt=m.node_tree; p=nt.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=hexc(h); p.inputs['Roughness'].default_value=rough
    p.inputs['Subsurface Weight'].default_value=sss; p.inputs['Subsurface Radius'].default_value=(.12,.06,.04)
    p.inputs['Specular IOR Level'].default_value=.35
    tc=nt.nodes.new('ShaderNodeTexCoord')
    n1=nt.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=2.6; n1.inputs['Detail'].default_value=2
    n2=nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=55; n2.inputs['Detail'].default_value=3
    b1=nt.nodes.new('ShaderNodeBump'); b1.inputs['Strength'].default_value=.35*grain; b1.inputs['Distance'].default_value=.12
    b2=nt.nodes.new('ShaderNodeBump'); b2.inputs['Strength'].default_value=.22*grain; b2.inputs['Distance'].default_value=.02
    for n in (n1,n2): nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
    nt.links.new(n1.outputs[0],b1.inputs['Height']); nt.links.new(n2.outputs[0],b2.inputs['Height'])
    nt.links.new(b1.outputs[0],b2.inputs['Normal']); nt.links.new(b2.outputs[0],p.inputs['Normal'])
    MATS[k]=m; return m
def glass(h='#a8dfe9'):
    m=bpy.data.materials.new('vidrio'); m.use_nodes=True; p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=hexc(h); p.inputs['Roughness'].default_value=.12
    p.inputs['Transmission Weight'].default_value=.86; p.inputs['IOR'].default_value=1.12
    p.inputs['Coat Weight'].default_value=.6; p.inputs['Coat Roughness'].default_value=.08
    return m
def obj(name,verts,faces,mat):
    me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.update()
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat)
    for p in me.polygons: p.use_smooth=True
    return o
def ball(c,r,mat,scale=(1,1,1),rot=None,seg=40):
    v=[];f=[];n=seg;m=seg//2
    for i in range(m+1):
        t=math.pi*i/m
        for j in range(n):
            a=2*math.pi*j/n; v.append((r*scale[0]*math.sin(t)*math.cos(a),r*scale[1]*math.sin(t)*math.sin(a),r*scale[2]*math.cos(t)))
    for i in range(m):
        for j in range(n): f.append((i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n))
    o=obj('ball',v,f,mat); o.location=c
    if rot: o.rotation_euler=rot
    return o
def lathe(prof,mat,c=(0,0,0),sy=1.0,rot=None,seg=64,closed=True):
    """prof: lista (radio,z) suavizada con Catmull-Rom"""
    P=[];n=len(prof)
    for i in range(n-1):
        p0=prof[max(i-1,0)];p1=prof[i];p2=prof[i+1];p3=prof[min(i+2,n-1)]
        for k in range(10):
            t=k/10
            P.append(tuple(max(0,.5*((2*p1[q])+(-p0[q]+p2[q])*t+(2*p0[q]-5*p1[q]+4*p2[q]-p3[q])*t*t+(-p0[q]+3*p1[q]-3*p2[q]+p3[q])*t**3)) if q==0 else .5*((2*p1[q])+(-p0[q]+p2[q])*t+(2*p0[q]-5*p1[q]+4*p2[q]-p3[q])*t*t+(-p0[q]+3*p1[q]-3*p2[q]+p3[q])*t**3) for q in (0,1)))
    P.append(prof[-1]); v=[];f=[]
    for r,z in P:
        for j in range(seg): a=2*math.pi*j/seg; v.append((r*math.cos(a),r*sy*math.sin(a),z))
    for i in range(len(P)-1):
        for j in range(seg): f.append((i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j))
    if closed: f.append(tuple(range(seg-1,-1,-1))); f.append(tuple((len(P)-1)*seg+j for j in range(seg)))
    o=obj('lathe',v,f,mat); o.location=c
    if rot: o.rotation_euler=rot
    return o
def bez(pts,k=24):
    """Catmull-Rom por puntos 3D+radio"""
    R=[];n=len(pts)
    for i in range(n-1):
        p0=pts[max(i-1,0)];p1=pts[i];p2=pts[i+1];p3=pts[min(i+2,n-1)]
        for q in range(k):
            t=q/k; R.append(tuple(.5*((2*p1[d])+(-p0[d]+p2[d])*t+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*t*t+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*t**3) for d in range(4)))
    R.append(tuple(pts[-1])); return R
def tube(pts,mat,k=14,voxel=None,seg=24):
    """tubo redondeado: puntos (x,y,z,r)"""
    P=bez(pts,k); v=[];f=[]
    prev=None
    rings=[]
    N=len(P)
    # tapas redondeadas
    d0=(Vector(P[1][:3])-Vector(P[0][:3])).normalized(); d1=(Vector(P[-1][:3])-Vector(P[-2][:3])).normalized()
    full=[]
    for a in range(6): 
        t=math.pi/2*(1-a/6); r=P[0][3]; full.append((Vector(P[0][:3])-d0*r*math.sin(t),r*math.cos(t)+1e-4))
    full+=[(Vector(p[:3]),p[3]) for p in P]
    for a in range(1,7):
        t=math.pi/2*a/6; r=P[-1][3]; full.append((Vector(P[-1][:3])+d1*r*math.sin(t),r*math.cos(t)+1e-4))
    M=len(full); u=None
    for i,(c,r) in enumerate(full):
        d=(full[min(i+1,M-1)][0]-full[max(i-1,0)][0]).normalized()
        if u is None: u=d.orthogonal().normalized()
        u=(u-d*u.dot(d)).normalized(); w=d.cross(u)
        for j in range(seg): a=2*math.pi*j/seg; v.append(tuple(c+(u*math.cos(a)+w*math.sin(a))*r))
    for i in range(M-1):
        for j in range(seg): f.append((i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j))
    return obj('tube',v,f,mat)
def fuse(objs,mat,voxel=.03,smooth=6):
    """une piezas como arcilla amasada"""
    dg=bpy.context.evaluated_depsgraph_get()
    v=[];f=[]
    bpy.context.view_layer.update()
    for o in objs:
        b=len(v); v+=[tuple(o.matrix_world@x.co) for x in o.data.vertices]; f+=[tuple(b+i for i in p.vertices) for p in o.data.polygons]
        bpy.data.objects.remove(o,do_unlink=True)
    o=obj('fuse',v,f,mat)
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=voxel; r.use_smooth_shade=True
    s=o.modifiers.new('s','SMOOTH'); s.iterations=smooth; s.factor=.5
    return o
def group(objs,loc=(0,0,0),rot=(0,0,0),pivot=(0,0,0)):
    M=Matrix.Translation(Vector(loc)+Vector(pivot))@__import__('mathutils').Euler(rot).to_matrix().to_4x4()@Matrix.Translation(-Vector(pivot))
    bpy.context.view_layer.update()
    for o in objs: o.matrix_world=M@o.matrix_world
    return objs
def shoot(name,cx,cz,w,h,px,samples=48,tilt=4):
    os.makedirs(OUT,exist_ok=True); samples=int(os.environ.get('MUESTRAS',samples)); px=px*float(os.environ.get('ESCALA','1'))
    """cámara ortográfica de frente; w,h en unidades; px = pixeles por unidad"""
    s=bpy.context.scene; s.cycles.samples=samples
    s.render.resolution_x=int(w*px); s.render.resolution_y=int(h*px)
    cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=max(w,h)
    o=bpy.data.objects.new('c',cam); s.collection.objects.link(o)
    t=math.radians(tilt); o.location=(cx,-20*math.cos(t),cz+20*math.sin(t)); o.rotation_euler=(math.pi/2-t,0,0)
    s.camera=o; s.render.filepath=OUT+name+'.png'; bpy.ops.render.render(write_still=True)
