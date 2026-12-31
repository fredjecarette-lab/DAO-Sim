"""The paper crane of the crane flight (src/art/table/crane.webp): folded in 3D, its wings in nine poses from high to low, side
by side in one strip; the scene slides from one to the next (CraneGame.tsx). python crane.py [pose ...] renders into out/;
python crane.py to=<repo>/src/art/table joins the strip, with its thin outline and a warm glow painted in (no filters at play)."""
import sys, os, math
import numpy as np
from PIL import Image, ImageFilter
POSES = [62, 50, 38, 26, 13, 0, -13, -25, -35]
W, H = 480, 400
def build(deg):
    import bpy
    from mathutils import Vector
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = 40; s.cycles.use_denoising = True
    s.render.film_transparent = True; s.render.resolution_x = W; s.render.resolution_y = H; s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (.62, .62, .72, 1); b.inputs[1].default_value = .6
    def paper(name, col, metal=0., rough=.75):
        m = bpy.data.materials.new(name); m.use_nodes = True; p = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        p.inputs['Base Color'].default_value = (*col, 1); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal; return m
    cream, red, gold, shade = paper('c', (.93, .84, .66)), paper('r', (.62, .045, .025)), paper('g', (.95, .6, .17), .75, .32), paper('s', (.86, .72, .5))
    def tri(P, m):
        me = bpy.data.meshes.new('t'); me.from_pydata([tuple(p) for p in P], [], [tuple(range(len(P)))]); me.update(); o = bpy.data.objects.new('t', me); bpy.context.collection.objects.link(o); me.materials.append(m)
    A = lambda *p: np.array(p, float)
    front, back, keel, top = A(.62, 0, .06), A(-.62, 0, .06), A(0, 0, -.40), A(0, 0, .26)
    for sd in (-1, 1):
        side = A(0, .2 * sd, .02)
        tri([front, side, keel], cream); tri([back, keel, side], shade); tri([front, top, side], shade); tri([back, side, top], cream)
        # neck and tail: narrow folded blades
        hd, tl = A(1.12, 0, .98), A(-1.38, 0, .86)
        tri([A(.30, .09 * sd, .06), hd + A(-.05, .02 * sd, .02), hd, front + A(.02, 0, -.06)], cream); tri([A(.30, .09 * sd, .06), A(.36, 0, .22), hd + A(-.05, .02 * sd, .02)], shade)
        tri([A(-.30, .09 * sd, .06), tl, back + A(-.02, 0, -.06)], cream); tri([A(-.30, .09 * sd, .06), A(-.36, 0, .22), tl], shade)
        # the head, folded down over the neck; its tip dipped in red
        tri([hd + A(-.07, .035 * sd, -.04), hd + A(-.02, 0, .05), hd + A(.24, 0, -.10)], cream); tri([hd + A(.10, .025 * sd, -.05), hd + A(.11, 0, -.005), hd + A(.36, 0, -.16)], red)
        # a wing: root, the crease, the tip, which trails behind the beat
        a = math.radians(deg); c = math.radians(deg * .55 - 14 * math.cos(math.radians(deg * 1.6)))
        up = lambda r, an, x, base: A(x, base[1] + sd * r * math.cos(an), base[2] + r * math.sin(an))
        o0 = A(0, .05 * sd, .15); r1, r2 = .66, .62
        R0, R1 = A(.50, .05 * sd, .13), A(-.50, .05 * sd, .13); M0, M1 = up(r1, a, .30, o0), up(r1, a, -.42, o0); m = (M0 + M1) / 2
        T = lambda r, x: A(x, m[1] + sd * r * math.cos(c), m[2] + r * math.sin(c)); f = .26
        E0, E1 = T(r2 * f, .30 - .24 * f), T(r2 * f, -.42 + .02 * f); G0, G1 = T(r2 * (f + .07), .30 - .24 * (f + .07)), T(r2 * (f + .07), -.42 + .02 * (f + .07)); T0, T1 = T(r2, .02), T(r2, -.40)
        tri([R0, M0, M1, R1], cream); tri([M0, E0, E1, M1], cream); tri([E0, G0, G1, E1], gold); tri([G0, T0, T1, G1], red)
    cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = 3.3; co = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(co)
    t = math.radians(20); yaw = math.radians(16); d = Vector((math.sin(yaw) * math.cos(t), -math.cos(yaw) * math.cos(t), math.sin(t))); tg = Vector((-.06, 0, .24)); co.location = tg + d * 12; co.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); s.camera = co
    def area(loc, size, power, col):
        l = bpy.data.lights.new('l', 'AREA'); l.size = size; l.energy = power; l.color = col; o = bpy.data.objects.new('l', l); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (tg - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    area((2.5, -4, 5), 2.5, 330, (1, .95, .85)); area((-5, -3, 1), 4, 120, (.75, .85, 1)); area((0, 5, 3), 4, 140, (1, .8, .55))
def join(to):
    h = 152; fr = []
    for i in range(len(POSES)):
        im = Image.open(f'out/crane{i}.png').convert('RGBA'); w = round(W * h / H); big = im.resize((w * 2, h * 2), Image.LANCZOS); al = big.getchannel('A')
        ink = al.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(.8)); glow = al.filter(ImageFilter.GaussianBlur(17)).point(lambda v: int(min(255, v * 1.5) * .62))
        o = Image.new('RGBA', big.size); o.paste((255, 232, 168, 255), (0, 0), glow); k = Image.new('RGBA', big.size, (74, 42, 16, 255)); k.putalpha(ink.point(lambda v: int(v * .95))); o = Image.alpha_composite(o, k); o = Image.alpha_composite(o, big); fr.append(o.resize((w, h), Image.LANCZOS))
    st = Image.new('RGBA', (fr[0].width * len(fr), h)); [st.paste(f, (i * fr[0].width, 0)) for i, f in enumerate(fr)]; st.save(os.path.join(to, 'crane.webp'), quality=88, method=6); print(st.size, os.path.getsize(os.path.join(to, 'crane.webp')))
if __name__ == '__main__':
    to = [a[3:] for a in sys.argv[1:] if a.startswith('to=')]
    if to: join(to[0])
    else:
        import bpy
        for i in ([int(a) for a in sys.argv[1:]] or range(len(POSES))): build(POSES[i]); bpy.context.scene.render.filepath = os.path.abspath(f'out/crane{i}.png'); bpy.ops.render.render(write_still=True)
