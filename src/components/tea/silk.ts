import { ease } from "./performance";
import type { RigProgram } from "../terrace/rig";

// Points are in the illustrator's 1024 x 1536 frame. The eyes are registered
// once for the whole wardrobe. The cup stays on its original plate.
export const silk: RigProgram = {
  fallback: layered,
  mixPoses: true,
  vertex: `
attribute vec2 point;
uniform float time, tilt, hand, breath, lift, invite;
uniform float pour, sip, rest, reach, seat;
varying vec2 uv;
vec2 rotateAt(vec2 p,vec2 origin,float a){
 float c=cos(a),s=sin(a);
 return (mat2(c,s,-s,c)*(p-origin))+origin;
}
void main(){
 vec2 p=point;
 uv=p/vec2(1024.,1536.);
 float x=p.x,y=p.y;
 float torso=1.-smoothstep(530.,1110.,y);
 float neck=(1.-smoothstep(365.,472.,y))*smoothstep(160.,243.,x)*(1.-smoothstep(578.,721.,x));
 float locks=smoothstep(565.,910.,x)*(1.-smoothstep(562.,857.,y));
 float pin=(1.-smoothstep(265.,324.,x))*(1.-smoothstep(388.,431.,y))*smoothstep(147.,227.,y);
 vec2 q=rotateAt(p,vec2(464.,419.),tilt*neck);
 // Yun Xi's waist joint. Keep the centre line, hips and bust fixed.
 float mid=500.+30.*invite;
 float rib=smoothstep(674.,821.,y)*(1.-smoothstep(866.,1042.,y));
 float side=(x-mid)*(1.-smoothstep(140.,325.,abs(x-mid)));
 float prop=1.-(1.-seat-invite-rest)*smoothstep(348.,421.,x)*(1.-smoothstep(629.,731.,x));
 q.x+=.094*rib*side*prop;
 q=rotateAt(q,vec2(260.,161.),pin*(.022*sin(time*1.32)-tilt*.46));
 q+=locks*vec2(5.*sin(time*.88-y*.005),6.*sin(time*.78-x*.007));
 float hem=smoothstep(750.,1160.,y)*smoothstep(190.,478.,abs(x-520.));
 q+=hem*vec2(3.*sin(time*.88-y*.006),2.*sin(time*.99+x*.009));
 // Grip, kettle and spout rotate together. The cup remains level below them.
 float pot=smoothstep(462.,566.,y)*(1.-smoothstep(810.,995.,y))*(1.-smoothstep(409.,530.,x)*smoothstep(735.,786.,y))*(1.-smoothstep(472.,552.,x));
 q=rotateAt(q,vec2(350.,724.),pour*pot*.108);
 q+=pot*pour*vec2(3.,-23.);
 // Ease into the lift between the neck and wrists. Pin everything below
 // the elbows, including the two seams where hair and sheer silk meet skin.
 float grip=smoothstep(405.,466.,y)*(1.-smoothstep(617.,744.,y))
     *smoothstep(232.,395.,x)*(1.-smoothstep(604.,793.,x));
 q.y+=seat*grip*(reach-14.*sip);
 float offer=invite*smoothstep(640.,774.,x)*smoothstep(605.,800.,y)*(1.-smoothstep(935.,1190.,y));
 q=rotateAt(q,vec2(710.,709.),offer*(hand+.045*breath));
 q+=vec2(4.,-10.)*breath*offer;
 q+=rest*smoothstep(800.,946.,y)*(1.-smoothstep(1040.,1220.,y))*vec2(1.6*sin(time*.8),-5.*breath-42.*hand);
 float chest=smoothstep(430.,615.,y)*(1.-smoothstep(705.,890.,y))*smoothstep(522.,690.,x);
 q+=vec2(4.,-4.)*chest*breath;
 q+=vec2(3.*breath,-8.*breath)*torso;
 q+=vec2(16.,lift);
 gl_Position=vec4((q+vec2(64.,40.))/vec2(1152.,1600.)*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
}`,
  fragment: `
precision highp float;
varying vec2 uv;
uniform sampler2D robe, face;
uniform float opacity;
void main(){
 vec4 paint=texture2D(robe,uv);
 vec2 f=(uv*vec2(1024.,1536.)-vec2(368.,184.))/vec2(224.,216.);
 if(f.x>0. && f.y>0. && f.x<1. && f.y<1.){
   vec4 layer=texture2D(face,f);
   paint=paint*(1.-layer.a)+layer;
 }
 gl_FragColor=paint*opacity;
}`,
};

// Canvas fallback composes opaque poses first, then mixes the weighted frames.
function layered(
  target: CanvasRenderingContext2D,
  source: (HTMLImageElement | HTMLCanvasElement)[],
): import("../terrace/rig").Draw {
  // Match the rib and waist weights on phones using Canvas2D. Bake the
  // neutral joint positions once per costume rather than every frame.
  const baked = new Map<
    HTMLImageElement | HTMLCanvasElement,
    HTMLCanvasElement
  >();
  const images = source.map((image, index) => {
    const cached = baked.get(image);
    if (cached) return cached;
    const sheet = document.createElement("canvas");
    sheet.width = 1024;
    sheet.height = 1536;
    const g = sheet.getContext("2d")!;
    g.drawImage(image, 0, 0);
    const mid = index === 2 ? 530 : 500;
    g.clearRect(mid - 324, 674, 648, 368);
    for (let y = 674; y < 1042; y++) {
      const delta = 13 * ease((y - 674) / 147) * (1 - ease((y - 866) / 176));
      for (const sign of [-1, 1]) {
        const end = mid + sign * 324;
        const seam = mid + sign * 140;
        const weighted = seam + sign * delta;
        const pin = index === 0 ? mid + sign * 104 : mid;
        g.drawImage(
          image,
          Math.min(pin, seam),
          y,
          Math.abs(pin - seam),
          1,
          Math.min(pin, weighted),
          y,
          Math.abs(pin - weighted),
          1,
        );
        g.drawImage(
          image,
          Math.min(seam, end),
          y,
          184,
          1,
          Math.min(weighted, end),
          y,
          184 - delta,
          1,
        );
      }
      if (index === 0)
        g.drawImage(image, mid - 104, y, 208, 1, mid - 104, y, 208, 1);
    }
    baked.set(image, sheet);
    return sheet;
  });
  const buffer = document.createElement("canvas");
  buffer.width = 1024;
  buffer.height = 1536;
  const ctx = buffer.getContext("2d")!;
  return (
    pose,
    face,
    _,
    _time,
    tilt,
    _hand,
    breath,
    lift,
    opacity,
    over,
    motion = [],
  ) => {
    const [pour, sip, , reach] = motion;
    ctx.clearRect(0, 0, 1024, 1536);
    const image = images[pose];
    if (pose === 1) {
      // Whole-pixel joins in the source frame avoid anti-aliased gaps.
      const offset = Math.round(reach - 14 * sip);
      ctx.drawImage(image, 0, 0, 1024, 405, 0, 0, 1024, 405);
      ctx.drawImage(image, 0, 405, 1024, 61, 0, 405, 1024, 61 + offset);
      ctx.drawImage(image, 0, 466, 1024, 151, 0, 466 + offset, 1024, 151);
      ctx.drawImage(
        image,
        0,
        617,
        1024,
        127,
        0,
        617 + offset,
        1024,
        127 - offset,
      );
      ctx.drawImage(image, 0, 744, 1024, 792, 0, 744, 1024, 792);
    } else {
      ctx.drawImage(image, 0, 0);
      if (pour > 0) {
        // Ease the whole kettle assembly up at the wrist. The head and the
        // hand supporting the receiving cup do not move with the handle.
        for (let x = 112; x < 512; x += 4) {
          const weight =
            ease((x - 112) / 129) * (1 - ease((x - 468) / 44)) * pour;
          const rise = (23 - (x - 350) * 0.108) * weight;
          const bottom = x < 412 ? 809 : 752;
          const a = bottom + 146;
          ctx.drawImage(image, x, 440, 4, 126, x, 440, 4, 126 - rise);
          ctx.drawImage(
            image,
            x,
            566,
            4,
            bottom - 566,
            x,
            566 - rise,
            4,
            bottom - 566,
          );
          ctx.drawImage(
            image,
            x,
            bottom,
            4,
            a - bottom,
            x,
            bottom - rise,
            4,
            a - bottom + rise,
          );
        }
      }
    }
    ctx.drawImage(face, 368, 184);
    target.save();
    if (!over)
      target.clearRect(0, 0, target.canvas.width, target.canvas.height);
    target.setTransform(
      target.canvas.width / 1152,
      0,
      0,
      target.canvas.height / 1600,
      0,
      0,
    );
    target.globalAlpha = opacity;
    if (over) target.globalCompositeOperation = "lighter";
    target.translate(80 + 3 * breath, 40 - 6 * breath + lift);
    target.translate(465, 419);
    target.rotate(pose === 0 ? 0 : tilt * 0.35);
    target.translate(-465, -419);
    target.drawImage(buffer, 0, 0);
    target.restore();
  };
}
