from lib import *
def inlaid(name,c1,c2,gold=(.86,.56,.18),grough=.22,**kw):
    """a material with gold where the vertex attribute `g` is 1 and a dark wash where `d` is"""
    m=mat(name,c1,noise=(c2,*kw.pop('n',(1.5,(1,1,1),1.6))),**kw);nt=m.node_tree;b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');L=nt.links
    a=nt.nodes.new('ShaderNodeAttribute');a.attribute_name='g';d=nt.nodes.new('ShaderNodeAttribute');d.attribute_name='d'
    src=b.inputs['Base Color'].links[0].from_socket
    mx=nt.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';L.new(d.outputs['Fac'],mx.inputs['Factor']);L.new(src,mx.inputs[6]);mx.inputs[7].default_value=(.16,.13,.12,1)
    my=nt.nodes.new('ShaderNodeMix');my.data_type='RGBA';L.new(a.outputs['Fac'],my.inputs['Factor']);L.new(mx.outputs[2],my.inputs[6]);my.inputs[7].default_value=(*gold,1);L.new(my.outputs[2],b.inputs['Base Color'])
    L.new(a.outputs['Fac'],b.inputs['Metallic'])
    r=nt.nodes.new('ShaderNodeMapRange');r.inputs['To Min'].default_value=b.inputs['Roughness'].default_value;r.inputs['To Max'].default_value=grough;L.new(a.outputs['Fac'],r.inputs['Value']);L.new(r.outputs[0],b.inputs['Roughness'])
    s=nt.nodes.new('ShaderNodeMapRange');s.inputs['To Min'].default_value=b.inputs['Subsurface Weight'].default_value;s.inputs['To Max'].default_value=0;L.new(a.outputs['Fac'],s.inputs['Value']);L.new(s.outputs[0],b.inputs['Subsurface Weight'])
    return m
def attr(o,name,fn):
    m=o.data;n=len(m.vertices);co=np.empty(n*3);m.vertices.foreach_get('co',co);co=co.reshape(-1,3)
    a=m.attributes.new(name,'FLOAT','POINT');a.data.foreach_set('value',fn(co[:,0],co[:,1],co[:,2]).astype(np.float32))
def finish(src,dst,size,ink=.9,ow=1.0,q=88,crop=False,sharp=60):
    """down to size, with a thin ink line round it so it sits with the painted art"""
    im=Image.open(src).convert('RGBA')
    if crop:im=im.crop(im.getbbox())
    k=size/im.width;im=im.resize((size,round(im.height*k)),Image.LANCZOS)
    a=np.asarray(im).astype(float);al=a[...,3]/255;d=ND.gaussian_filter(ND.maximum_filter(al,footprint=np.hypot(*np.mgrid[-3:4,-3:4])<=ow+1),.6)
    ink3=np.array([34,18,12.]);oa=al+ (1-al)*d*ink;rgb=np.where(oa[...,None]>0,(a[...,:3]*al[...,None]+ink3*((1-al)*d*ink)[...,None])/np.maximum(oa,1e-4)[...,None],0)
    o=Image.fromarray(np.dstack([rgb,oa*255]).clip(0,255).astype(np.uint8),'RGBA')
    if sharp:
        r,g,b,A=o.split();o=Image.merge('RGBA',(*Image.merge('RGB',(r,g,b)).filter(ImageFilter.UnsharpMask(1.2,sharp,1)).split(),A))
    os.makedirs(os.path.dirname(dst),exist_ok=True);o.save(dst,quality=q,method=6,alpha_quality=90);return os.path.getsize(dst)
def jade(name,deep,mid,pale,gold=(.9,.62,.22),scale=1.5,glow=.8,stretch=(1,1,1),vein=.35,clear=.5):
    """polished jade: light goes in and comes out again, clouds of three tones, pale threads. Attributes: `p` lifts a carving, `d` sinks the ground, `g` is gold."""
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;L=nt.links;b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');N=nt.nodes.new
    tc=N('ShaderNodeTexCoord');mp=N('ShaderNodeMapping');mp.inputs['Scale'].default_value=stretch;mp.inputs['Location'].default_value=(sum(map(ord,name))%7*1.7,0,3);L.new(tc.outputs['Object'],mp.inputs[0])
    def noise(sc,det,dis):
        n=N('ShaderNodeTexNoise');n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=det;n.inputs['Distortion'].default_value=dis;L.new(mp.outputs[0],n.inputs['Vector']);return n.outputs[0]
    r=N('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.33;e[0].color=(*deep,1);e[1].position=.72;e[1].color=(*pale,1);q=e.new(.52);q.color=(*mid,1);L.new(noise(scale,5,.9),r.inputs[0])
    # threads: where a second cloud crosses its middle
    v=N('ShaderNodeMath');v.operation='SUBTRACT';v.inputs[1].default_value=.5;L.new(noise(scale*1.3,4,2.2),v.inputs[0]);w=N('ShaderNodeMath');w.operation='ABSOLUTE';L.new(v.outputs[0],w.inputs[0]);t=N('ShaderNodeMapRange');t.inputs['From Max'].default_value=.028;t.inputs['To Min'].default_value=vein;t.inputs['To Max'].default_value=0;L.new(w.outputs[0],t.inputs['Value'])
    def mix(f,a,c,mode='MIX'):
        x=N('ShaderNodeMix');x.data_type='RGBA';x.blend_type=mode;L.new(f,x.inputs['Factor']);L.new(a,x.inputs[6]);x.inputs[7].default_value=(*c,1);return x.outputs[2]
    A={}
    for k in 'pdg':
        a=N('ShaderNodeAttribute');a.attribute_name=k;A[k]=a.outputs['Fac']
    c=mix(t.outputs[0],r.outputs[0],pale);c=mix(A['d'],c,tuple(x*.42+.02 for x in deep),'MIX');c=mix(A['p'],c,tuple(min(1,x*1.12+.05) for x in pale));c=mix(A['g'],c,gold);L.new(c,b.inputs['Base Color'])
    b.inputs['Subsurface Weight'].default_value=glow;b.inputs['Subsurface Radius'].default_value=tuple(.35+x for x in mid);b.inputs['Subsurface Scale'].default_value=.16;b.inputs['Coat Weight'].default_value=1;b.inputs['Coat Roughness'].default_value=.04;b.inputs['IOR'].default_value=1.62
    def rng(k,lo,hi,inp):
        x=N('ShaderNodeMapRange');x.inputs['To Min'].default_value=lo;x.inputs['To Max'].default_value=hi;L.new(A[k],x.inputs['Value']);L.new(x.outputs[0],b.inputs[inp])
    rng('g',0,1,'Metallic');rng('g',.2,.2,'Roughness');rng('g',glow,0,'Subsurface Weight');return m
