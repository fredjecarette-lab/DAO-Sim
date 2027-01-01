// Qi as a liquid (owner, Jan 2027: “that swirly liquidy feel”): jade that folds into itself, lit from above, with a
// bright crest where it ends. One small WebGL shader draws every bar of it, each into its own canvas: the picture is
// reckoned for the moment, so it never loops, and the whole top bar is about 35,000 pixels. It rests with the other
// always-on motion (utils/idleMotion: two minutes without a touch), when the page is hidden and where it is scrolled away.
import { frameGap, isMotionIdle, onMotionIdle } from "../utils/idleMotion";

type Rgb = [number, number, number];
/** One of the game's own, or any colour of its own (`#rrggbb`: a pill's brew). */
export type LiquidTone = "jade" | "gold" | "violet" | "ember" | "dragon" | "cinnabar" | "water" | `#${string}`;
/** `bar` runs from left to right, `orb` is a glass ball that fills from the bottom, `brew` the top of a pot, turning;
 *  `fire` a low fire, `fireBack`/`fireFront` the far and near side of a ring of it; `water` a pond seen from its bank; `steam`
 *  rises off a bath, or off ice as cold; `void` is a dark sphere, its light drawn in to the middle. */
export type LiquidShape = "bar" | "orb" | "brew" | "fire" | "fireBack" | "fireFront" | "water" | "steam" | "void";
const SHAPES: LiquidShape[] = ["bar", "orb", "brew", "fire", "fireBack", "fireFront", "water", "steam", "void"];

/** deep, body, light, thread */
const TONES: Record<string, Rgb[]> = {
  jade: [[0.05, 0.23, 0.19], [0.14, 0.47, 0.37], [0.5, 0.78, 0.66], [0.92, 0.88, 0.7]],
  gold: [[0.34, 0.21, 0.08], [0.66, 0.46, 0.2], [0.9, 0.74, 0.45], [0.98, 0.9, 0.7]],
  violet: [[0.13, 0.06, 0.28], [0.42, 0.25, 0.68], [0.83, 0.7, 1], [1, 0.9, 0.98]],
  ember: [[0.34, 0.04, 0.01], [0.93, 0.31, 0.06], [1, 0.66, 0.24], [1, 0.93, 0.7]],
  dragon: [[0.25, 0, 0.03], [0.82, 0.12, 0.06], [1, 0.46, 0.18], [1, 0.86, 0.58]],
  cinnabar: [[0.2, 0.02, 0.02], [0.56, 0.08, 0.05], [0.86, 0.3, 0.2], [1, 0.72, 0.56]],
  water: [[0.04, 0.12, 0.14], [0.15, 0.32, 0.35], [0.62, 0.79, 0.79], [0.95, 0.98, 0.92]],
};

function toneOf(t: LiquidTone): Rgb[] {
  if (TONES[t]) return TONES[t];
  const c = [1, 3, 5].map((i) => parseInt(t.slice(i, i + 2), 16) / 255);
  const hi = Math.max(...c, 0.01);
  const lo = Math.min(...c);
  // Its own hue, clear: deep in the folds, pale where the light catches it. A pale colour stays milky.
  const floor = 0.5 - 0.34 * Math.min(1, (hi - lo) / 0.28);
  const hue = c.map((x) => (hi - lo < 0.04 ? 0.8 : floor + ((1 - floor) * (x - lo)) / (hi - lo)));
  const mix = (k: number, w: number) => hue.map((x) => x * k + (1 - x * k) * w) as Rgb;
  return (TONES[t] = [mix(0.2, 0), mix(0.66, 0.02), mix(1, 0.5), mix(1, 0.84)]);
}

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
// Everything is measured in the bar's own height, so a tall bar swirls as a low one does.
const FRAG = `precision highp float;
uniform vec2 res;uniform float t,level,surge,orb;uniform vec3 deep,body,light,thread;
float hash(vec2 p){p=fract(p*vec2(.1031,.1030)+p.yx*.0973);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return noise(p)*.66+noise(p*2.03+vec2(7.1,3.7))*.26+noise(p*4.1+vec2(1.3,9.2))*.08;}
vec2 fold(vec2 p){
  vec2 q=vec2(fbm(p+vec2(0.,t*.3)),fbm(p+vec2(5.2,1.3-t*.25)))-.5;
  return p+q*2.1+(vec2(fbm(p*1.3+q*3.+vec2(1.7,9.2+t*.34)),fbm(p*1.3+q*3.+vec2(8.3-t*.28,2.8)))-.5)*1.15;
}
/** The liquid's own colour at a point, lit from above: its folds, and threads of light drawn out along them. */
vec3 flow(vec2 s,vec2 e){
  vec2 f=fold(s);float h=fbm(f*1.15);
  float hx=fbm(fold(s+vec2(e.x,0.))*1.15)-h,hy=fbm(fold(s+vec2(0.,e.y))*1.15)-h,k=smoothstep(.27,.74,h);
  vec3 c=mix(deep,body,smoothstep(0.,.55,k));c=mix(c,light,smoothstep(.5,1.,k)*.5);
  float th=abs(fbm(f*1.9+vec2(3.,-t*.05))-.5);c=mix(c,thread,smoothstep(.06,0.,th)*.2*smoothstep(.2,.7,k));
  float lit=clamp(-hy*5.-hx*2.5,-1.,1.);return c*(1.+lit*.2)+light*pow(max(lit,0.),3.)*.07;
}
/** In a glass ball it turns slowly about itself, and stands as high as the level. */
vec4 ball(){
  vec2 q=gl_FragCoord.xy/res*2.-1.;float r=length(q),px=2./res.y,z=sqrt(max(0.,1.-r*r));
  float a=t*.22+(1.-r)*1.9,ca=cos(a),sa=sin(a);vec2 s=vec2(ca*q.x-sa*q.y,sa*q.x+ca*q.y)*(.95-.3*z);
  float top=-1.06+2.12*level+(.05*sin(q.x*3.6+t*1.5)+.03*sin(q.x*6.4-t*2.2))*smoothstep(0.,.06,level)*step(level,.999);
  float d=top-q.y,wet=smoothstep(-px,px,d);
  vec3 c=flow(s+4.,vec2(.05,.07));c+=light*exp(-max(d,0.)*9.)*.45*step(level,.999);
  float run=surge*3.2-1.3;c=mix(c,light,exp(-pow((q.y-run)*3.,2.))*step(.001,surge)*.7);
  c=mix(deep*.3+light*.05*exp(min(d,0.)*2.5),c,wet);
  c*=.42+.72*pow(z,.55);c+=light*pow(1.-z,3.)*.35*max(0.,.2-q.y);
  vec2 g=(q-vec2(-.34,.5))*vec2(1.,1.5);c+=vec3(.3)*exp(-dot(g,g)*12.);
  return vec4(c,1.)*smoothstep(1.,1.-2.*px,r);
}
/** The top of a pot of it: drawn in to the middle as it turns, bubbles coming up and going. */
vec4 brew(){
  vec2 q=gl_FragCoord.xy/res*2.-1.;float r=length(q),px=2./res.y;
  float a=t*.5+2.6*exp(-r*1.7),ca=cos(a),sa=sin(a);vec2 s=vec2(ca*q.x-sa*q.y,sa*q.x+ca*q.y);
  vec3 c=flow(s*1.05+vec2(3.,t*.03),vec2(.05,.06));
  float arm=sin(atan(q.y,q.x)*3.+t*1.5+9.*exp(-r*1.5));c+=light*pow(max(arm,0.),5.)*.3*smoothstep(1.,.35,r);
  c+=light*exp(-r*r*16.)*.5;
  for(int i=0;i<7;i++){
    float k=float(i),life=t*(.42+.1*hash(vec2(k,2.)))+hash(vec2(k,5.)),n=floor(life),f=fract(life),b=6.283*hash(vec2(n,k)),d=.18+.62*hash(vec2(k+9.,n));
    float R=(.05+.07*hash(vec2(n+3.,k)))*sqrt(f),e=length(q-d*vec2(cos(b),sin(b)));
    c=mix(c,light,smoothstep(.035,0.,abs(e-R))*.75*(1.-f));c+=thread*smoothstep(R*.5,0.,length(q-d*vec2(cos(b),sin(b))-R*vec2(-.3,.45)))*.6*(1.-f)*step(.01,R);
  }
  c*=1.-.55*smoothstep(.2,1.05,q.y*.8+r*.35);c+=light*smoothstep(.90,.97,r)*.28;
  c=mix(c,light,exp(-pow((r-surge*1.3)*6.,2.))*step(.001,surge)*(1.-surge)*.9);
  return vec4(c,1.)*smoothstep(1.,1.-3.*px,r);
}
/** A low fire, its tongues slow: along a hearth's floor, or round the far or the near side of a ring. */
vec4 flame(){
  vec2 p=gl_FragCoord.xy/res;float w=res.x/res.y,X=p.x*2.-1.,arc=sqrt(max(0.,1.-X*X));
  float y=p.y-(orb<3.5?0.:orb<4.5?.18*arc:.37*(1.-arc)),side=orb<3.5?smoothstep(0.,.55,1.-abs(X)):smoothstep(0.,.38,1.-abs(X));
  float gust=surge>0.?sin(surge*3.1416)*.45:0.,x=p.x*w;
  float h=(.3+.62*noise(vec2(x*3.1+2.,t*.55)))*(1.+gust)*level*(.35+.65*side)*(orb<3.5?1.:.62);
  float sway=(fbm(vec2(x*1.8,y*1.6-t*.55))-.5)*1.1;
  float heat=1.-y/max(h,.01)+(fbm(vec2(x*3.4+sway*2.,y*1.9-t*.9))-.5)*1.25;heat=clamp(heat,0.,1.)*side*smoothstep(-.03,.05,y);
  vec3 c=mix(deep,body,smoothstep(0.,.34,heat));c=mix(c,light,smoothstep(.34,.72,heat));c=mix(c,thread,smoothstep(.72,1.,heat));
  float a=smoothstep(.04,.6,heat)*smoothstep(1.,.8,p.y);return vec4(c*a,a*.72);
}
/** Still water from the near bank to the far side, light drawn out along its slow swell. */
vec4 water(){
  vec2 p=gl_FragCoord.xy/res;float w=res.x/res.y,d=1.-p.y,k=1./(d*.9+.2);
  vec2 s=vec2((p.x-.5)*w*k*.5,k*1.5);float n=fbm(vec2(s.x*.8+t*.05,s.y*2.1+t*.07));
  vec3 c=mix(mix(body,light,.45),mix(deep,body,.55),smoothstep(0.,.75,d));c=mix(c,body*1.15,smoothstep(.4,.75,n)*.5);
  float l=abs(fbm(vec2(s.x*1.1-t*.045,s.y*2.7+t*.06)+n*.8)-.5);c+=light*smoothstep(.05,0.,l)*(.14+.26*d)*smoothstep(0.,.12,d);
  float a=mix(.62,.94,d)*smoothstep(1.,.93,p.y);return vec4(c*a,a);
}
/** Wisps that rise, lean and come apart. */
vec4 steam(){
  vec2 p=gl_FragCoord.xy/res;float w=res.x/res.y;vec2 s=vec2(p.x*w*2.1,p.y*1.5-t*.3);
  // Turned and folded through itself, so no wisp ever ends along a straight edge.
  vec2 q=vec2(fbm(s*.9+vec2(0.,3.)),fbm(s*.9+vec2(5.2,1.3)))-.5;s+=q*vec2(2.1,1.3)*(.35+p.y);s=mat2(.83,-.55,.55,.83)*s;
  float n=fbm(s*1.1),m=fbm(s*2.3+q*3.+vec2(4.,t*.2));
  float side=smoothstep(0.,.42,p.x)*smoothstep(1.,.58,p.x),up=smoothstep(0.,.2,p.y)*pow(1.-p.y,1.25);
  float wisp=smoothstep(.24,.86,n*.66+m*.40),a=.6*(1.-exp(-2.9*wisp*wisp*side*up*(1.25+.6*sin(surge*3.14))*1.5));
  return vec4(mix(light,thread,.7)*a,a);
}
/** What presses on you from every side. */
vec4 voids(){
  vec2 q=gl_FragCoord.xy/res*2.-1.;float r=length(q),px=2./res.y,a=atan(q.y,q.x),in_=log(max(r,.03));
  float turn=a/6.28318,l=0.;
  vec2 k=vec2(cos(a+in_*1.7+t*.22),sin(a+in_*1.7+t*.22));
  float n=fbm(k*1.7+vec2(in_*1.5+t*.16,2.)),f=abs(n-.5);
  l=smoothstep(.075,0.,f)*smoothstep(.16,.5,r);
  vec3 c=deep*.34+body*.5*smoothstep(.3,.75,n)*smoothstep(.1,.85,r)+light*l*.5;
  float shell=exp(-abs(r-.955+.05*sin(surge*3.14))*52.);c+=mix(light,thread,.5)*shell*(.55+.3*sin(a*3.+t*.7));
  float run=surge>0.?exp(-pow((r-1.+surge*.95)*9.,2.))*(1.-surge):0.;c+=light*run*.8;
  c+=light*exp(-r*r*7.)*.16;float al=smoothstep(1.,.97,r)*mix(.62,.94,smoothstep(.2,.9,r));return vec4(c*al,al);
}
void main(){
  if(orb>7.5){gl_FragColor=voids();return;}
  if(orb>6.5){gl_FragColor=steam();return;}
  if(orb>5.5){gl_FragColor=water();return;}
  if(orb>2.5){gl_FragColor=flame();return;}
  if(orb>1.5){gl_FragColor=brew();return;}
  if(orb>.5){gl_FragColor=ball();return;}
  vec2 p=gl_FragCoord.xy/res.y;float w=res.x/res.y,y=p.y;
  // Where it ends: a bulging face that never stands quite still.
  float face=level*w+(.30-1.25*(y-.5)*(y-.5))+(noise(vec2(y*1.6,t*.9))-.5)*.55*min(1.,level*w);
  float full=step(.9995,level);face=mix(face,w+2.,full);face=mix(-1.,face,step(.0005,level));
  float px=1./res.y,inside=smoothstep(-1.2*px,1.2*px,face-p.x);
  vec3 c=flow(vec2(p.x*.42-t*.16,y*.8),vec2(.045,.09));
  // Silk, not foil: its folds drawn towards the middle colour.
  c=mix(c,mix(body,light,.24+.24*y),.38);float tube=y*(1.-y)*4.;c*=.7+.32*sqrt(tube);
  // The crest, and what a gift of Qi sends running through it.
  float d=face-p.x;c+=light*exp(-max(d,0.)*1.5)*(1.-full)*.6;
  float run=surge*(w+6.)-3.;c=mix(c,light*1.05,exp(-pow((p.x-run)*.3,2.))*step(.001,surge)*(1.-surge*.6)*.72);
  float halo=exp(-max(-d,0.)*1.3)*.34*(1.-full)*step(.0005,level);
  float a=max(inside,halo);gl_FragColor=vec4(mix(light*halo,c,inside),a);
}`;

interface Bar {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  tone: Rgb[];
  /** The colours it is turning from, and since when. */
  was: Rgb[];
  turned: number;
  turnMs: number;
  shape: LiquidShape;
  from: number;
  to: number;
  at: number;
  ms: number;
  surge: number;
  seen: boolean;
  /** On the page, which a full-screen scene covers (utils/windowNav.ts). */
  page: boolean;
  dirty: boolean;
}

const bars = new Set<Bar>();
let gl: WebGLRenderingContext | null = null;
let board: HTMLCanvasElement | null = null;
let at: Record<string, WebGLUniformLocation | null> = {};
let failed = false;
let raf = 0;
let clock = 40;
let last = 0;
const still = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const SURGE_MS = 1100;

function setUp(): boolean {
  if (gl && !gl.isContextLost()) return true;
  if (failed) return false;
  board = document.createElement("canvas");
  gl = board.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
  const g = gl;
  const made = g?.createProgram();
  if (!g || !made) return !(failed = true);
  for (const [kind, src] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, FRAG]] as const) {
    const s = g.createShader(kind)!;
    g.shaderSource(s, src);
    g.compileShader(s);
    g.attachShader(made, s);
  }
  g.linkProgram(made);
  if (!g.getProgramParameter(made, g.LINK_STATUS)) {
    console.warn("liquid:", g.getProgramInfoLog(made));
    gl = null;
    return !(failed = true);
  }
  g.useProgram(made);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const a = g.getAttribLocation(made, "a");
  g.enableVertexAttribArray(a);
  g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  at = Object.fromEntries(["res", "t", "level", "surge", "orb", "deep", "body", "light", "thread"].map((n) => [n, g.getUniformLocation(made, n)]));
  return true;
}

const levelNow = (b: Bar, now: number): number => {
  const k = b.ms ? Math.min(1, (now - b.at) / b.ms) : 1;
  return b.from + (b.to - b.from) * (b.to < b.from ? 1 - (1 - k) ** 3 : k);
};

const toneNow = (b: Bar, now: number): Rgb[] => {
  const k = b.turnMs ? Math.min(1, (now - b.turned) / b.turnMs) : 1;
  return k >= 1 ? b.tone : b.tone.map((c, i) => c.map((x, j) => b.was[i][j] + (x - b.was[i][j]) * k) as Rgb);
};

function paint(b: Bar, now: number): void {
  const { width: w, height: h } = b.canvas;
  if (!w || !h) return;
  const v = levelNow(b, now);
  b.dirty = false;
  b.ctx.clearRect(0, 0, w, h);
  const tone = toneNow(b, now);
  if (!setUp() || !gl || !board) {
    // No WebGL: the same colours, standing still.
    const css = (c: [number, number, number]) => `rgb(${c.map((x) => Math.round(x * 255)).join(" ")})`;
    const g = b.ctx.createLinearGradient(0, 0, 0, h);
    [tone[2], tone[1], tone[0]].forEach((c, i) => g.addColorStop(i / 2, css(c)));
    b.ctx.fillStyle = g;
    if (b.shape.startsWith("fire")) {
      // A still glow where the fire lies.
      const f = b.ctx.createRadialGradient(w / 2, h, 0, w / 2, h, w / 2);
      [tone[2], tone[1]].forEach((c, i) => f.addColorStop(i / 2, css(c)));
      f.addColorStop(1, "transparent");
      b.ctx.fillStyle = f;
      b.ctx.fillRect(0, 0, w, h);
    } else if (b.shape === "steam") b.ctx.clearRect(0, 0, w, h);
    else if (b.shape === "orb" || b.shape === "brew" || b.shape === "void") {
      b.ctx.beginPath();
      b.ctx.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, 7);
      b.ctx.fill();
    } else b.ctx.fillRect(0, 0, w * v, h);
    return;
  }
  if (board.width < w) board.width = w;
  if (board.height < h) board.height = h;
  gl.viewport(0, 0, w, h);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(at.res, w, h);
  gl.uniform1f(at.t, clock);
  gl.uniform1f(at.level, v);
  gl.uniform1f(at.orb, SHAPES.indexOf(b.shape));
  const s = b.surge ? (now - b.surge) / SURGE_MS : 0;
  if (s >= 1) b.surge = 0;
  gl.uniform1f(at.surge, still || s >= 1 ? 0 : s);
  (["deep", "body", "light", "thread"] as const).forEach((n, i) => gl!.uniform3fv(at[n], tone[i]));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  b.ctx.drawImage(board, 0, board.height - h, w, h, 0, 0, w, h);
}

function frame(now: number): void {
  raf = 0;
  window.clearTimeout(nap);
  const resting = still || isMotionIdle() || document.hidden;
  if (!resting) clock += Math.min(0.05, (now - last) / 1000);
  last = now;
  const covered = document.documentElement.hasAttribute("data-scene-cover");
  let more = false;
  for (const b of bars) {
    if (!b.seen || (covered && b.page)) continue;
    if (!resting || b.dirty || b.surge) paint(b, now);
    more = true;
  }
  if (more && (!resting || [...bars].some((b) => b.seen && !(covered && b.page) && b.surge))) next(resting || [...bars].some((b) => b.surge) ? 16 : frameGap());
}
/** The next frame, no sooner than this: sixty a second is plenty on a 120 Hz screen too, and thirty when nobody touches
 *  it (utils/idleMotion.ts). It sleeps in between, so the phone does as well. */
let nap = 0;
function next(gap: number): void {
  window.clearTimeout(nap);
  nap = window.setTimeout(wake, gap - 9);
}
function wake(): void {
  if (!raf && typeof window !== "undefined") raf = requestAnimationFrame(frame);
}
if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => !document.hidden && wake());
  new MutationObserver(wake).observe(document.documentElement, { attributeFilter: ["data-scene-cover"] });
}

export interface Liquid {
  /** 0 to 1. It rises evenly over `ms` and falls easing out. */
  level(v: number, ms?: number): void;
  /** Turn to another colour over `ms`. */
  tint(tone: LiquidTone, ms?: number): void;
  /** A gift of Qi: a wave of light runs through it. */
  surge(): void;
  stop(): void;
}

/** Fill a canvas with it. The canvas is drawn at its laid-out size. */
export function pourLiquid(canvas: HTMLCanvasElement, tone: LiquidTone, level: number, shape: LiquidShape = "bar"): Liquid {
  const b: Bar = { canvas, ctx: canvas.getContext("2d")!, tone: toneOf(tone), was: toneOf(tone), turned: 0, turnMs: 0, shape, from: level, to: level, at: 0, ms: 0, surge: 0, seen: true, page: !!canvas.closest("[data-under-scene]"), dirty: true };
  bars.add(b);
  const size = (w: number, h: number) => {
    // Steam is soft: drawn small, it costs a quarter.
    const dpr = shape === "steam" ? 1 : Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    b.dirty = true;
    wake();
  };
  const ro = new ResizeObserver((e) => size(e[0].contentRect.width, e[0].contentRect.height));
  ro.observe(canvas);
  const io = new IntersectionObserver((e) => {
    b.seen = e[e.length - 1].isIntersecting;
    b.dirty = true;
    wake();
  });
  io.observe(canvas);
  const un = onMotionIdle(wake);
  return {
    level(v, ms = 0) {
      const now = performance.now();
      b.from = still || isMotionIdle() ? v : levelNow(b, now);
      b.to = v;
      b.at = now;
      b.ms = ms;
      b.dirty = true;
      wake();
    },
    tint(t, ms = 0) {
      const now = performance.now();
      b.was = toneNow(b, now);
      b.tone = toneOf(t);
      b.turned = now;
      b.turnMs = still || isMotionIdle() ? 0 : ms;
      b.dirty = true;
      wake();
    },
    surge() {
      b.surge = performance.now();
      wake();
    },
    stop() {
      bars.delete(b);
      ro.disconnect();
      io.disconnect();
      un();
    },
  };
}
