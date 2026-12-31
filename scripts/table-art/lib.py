import bpy,math,numpy as np,glob,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy import ndimage as ND
from mathutils import Vector
FONTS=[(ImageFont.truetype(p,700),set(__import__('fontTools.ttLib',fromlist=['TTFont']).TTFont(p).getBestCmap())) for p in sorted(glob.glob('f/*.ttf'))]
def font(ch,size):
    for p,(f,c) in zip(sorted(glob.glob('f/*.ttf')),FONTS):
        if ord(ch) in c:return ImageFont.truetype(p,size)
    raise SystemExit('no glyph '+ch)
def glyph(ch,N,size,cx=.5,cy=.5):
    im=Image.new('L',(N,N),0);f=font(ch,int(size*N));d=ImageDraw.Draw(im);b=d.textbbox((0,0),ch,font=f)
    d.text((cx*N-(b[0]+b[2])/2,cy*N-(b[1]+b[3])/2),ch,font=f,fill=255);return np.asarray(im)/255.
def bevel(mask,w):
    """a mask (0..1) as a rounded raised shape, w px to full height"""
    d=ND.distance_transform_edt(mask>.5);t=np.clip(d/w,0,1);return ND.gaussian_filter(np.sqrt(1-(1-t)**2),w*.12)
def reset(w,h,samples=96):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
    s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=samples;s.cycles.use_denoising=True;s.cycles.denoiser='OPENIMAGEDENOISE'
    s.render.film_transparent=True;s.render.resolution_x=w;s.render.resolution_y=h;s.view_settings.view_transform='Standard'
    s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    W=bpy.data.worlds.new('w');s.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.55,.6,.72,1);W.node_tree.nodes['Background'].inputs[1].default_value=.55
    return s
def cam(scale,tilt=0,dist=20,target=(0,0,0)):
    c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=scale;o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o)
    a=math.radians(tilt);o.location=Vector(target)+Vector((0,-dist*math.sin(a),dist*math.cos(a)));o.rotation_euler=(a,0,0);bpy.context.scene.camera=o;return o
def area(loc,size,power,col=(1,1,1),target=(0,0,0)):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=power;l.color=col;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def lights(k=1,warm=(1,.93,.82)):
    area((-4,5,7),4,900*k,warm);area((6,-3,6),5,260*k,(.75,.86,1));area((0,-7,3),3,120*k,(1,.85,.7))
def mesh(name,V,F,mat=None,smooth=True):
    m=bpy.data.meshes.new(name);m.from_pydata(V.tolist() if hasattr(V,'tolist') else V,[],F.tolist() if hasattr(F,'tolist') else F);m.update()
    if smooth:m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    o=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(o)
    if mat:m.materials.append(mat)
    return o
def grid(P):
    """P: (n,m,3) points -> verts, quads"""
    n,m,_=P.shape;i=np.arange(n*m).reshape(n,m);return P.reshape(-1,3),np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4)
def lathe(prof,mat,seg=360,relief=None,name='l'):
    """prof: list of (r,z) from the axis out; relief(x,y) added to z on the way"""
    pr=np.array(prof);th=np.linspace(0,2*np.pi,seg+1);X=pr[:,0:1]*np.cos(th);Y=pr[:,0:1]*np.sin(th);Z=np.repeat(pr[:,1:2],seg+1,1)
    if relief is not None:Z=Z+relief(X,Y)
    V,F=grid(np.stack([X,Y,Z],-1));o=mesh(name,V,F[:,::-1],mat);return o
def sampler(h,R):
    """a height picture laid over the square -R..R"""
    N=h.shape[0]
    def f(X,Y):return ND.map_coordinates(h,[(.5-Y/(2*R))*N,(.5+X/(2*R))*N],order=1,mode='nearest')
    return f
def mat(name,col,rough=.3,metal=0,sss=0,sssc=None,coat=0,noise=None,bump=0,trans=0,emit=0,spec=.5):
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(sssc or col);b.inputs['Subsurface Scale'].default_value=.25
    b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.08;b.inputs['Transmission Weight'].default_value=trans
    if emit:b.inputs['Emission Color'].default_value=(*col,1);b.inputs['Emission Strength'].default_value=emit
    if noise:
        c2,scale,stretch,dist=noise
        tc=nt.nodes.new('ShaderNodeTexCoord');mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=stretch;nz=nt.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=scale;nz.inputs['Detail'].default_value=9;nz.inputs['Distortion'].default_value=dist
        r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.68;r.color_ramp.elements[0].color=(*col,1);r.color_ramp.elements[1].color=(*c2,1)
        nt.links.new(tc.outputs['Object'],mp.inputs[0]);nt.links.new(mp.outputs[0],nz.inputs['Vector']);nt.links.new(nz.outputs['Fac'] if 'Fac' in nz.outputs else nz.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],b.inputs['Base Color'])
        if bump:
            bp=nt.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.02;nt.links.new(nz.outputs[0],bp.inputs['Height']);nt.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def render(p):
    bpy.context.scene.render.filepath=os.path.abspath(p);bpy.ops.render.render(write_still=True)
def srgb(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)];return tuple(((x+.055)/1.055)**2.4 if x>.04 else x/12.92 for x in c)
