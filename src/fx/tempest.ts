// The tribulation's heaven (owner, 1 Jan 2027: “make the actual lightning and fire in breakthrough look better, more
// impressive”): storm cloud coiling above the Sovereign and real bolts out of it; fire that burns and comets that trail it;
// a black wind that parts round whoever stands. Two canvases over the whole scene, each a small WebGL shader: the sky, soft
// and drawn small, behind what you read; the light in front, added to the picture under it. It is drawn only while a
// tribulation is fought (ten to twenty seconds), so it never warms the phone at rest. No WebGL: the games keep their
// drawn pieces (minigames/tribulationPieces.tsx).

import { FRAME_MS, Pace } from "../utils/idleMotion";
export type TempestKind = "lightning" | "fire" | "wind";
export interface TempestSpark {
  /** Where it is, from the middle of the arena, in half-widths of it (y down, as on the page). */
  x: number;
  y: number;
  /** 0 at the rim, 1 at the heart. */
  p: number;
  seed: number;
}

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

// Everything is measured from the middle of the arena, in half-widths of it, with up as up.
const COMMON = `precision highp float;
uniform vec2 res,mid;uniform float unit,t,charge,shield,hit,ok,seed,heat,ring,prog,top;uniform vec2 dir;uniform vec4 sp[8],bu[6];
float h1(float n){n=fract(n*.1031);n*=n+33.33;n*=n+n;return fract(n);}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030)+p.yx*.0973);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return v;}
vec2 turn(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
vec2 here(){return (gl_FragCoord.xy-mid)/unit;}
vec3 burn(float h){h=clamp(h,0.,1.3);return vec3(.62,.045,.008)*smoothstep(.02,.34,h)+vec3(.72,.22,.02)*smoothstep(.26,.62,h)+vec3(.35,.42,.07)*smoothstep(.55,.9,h)+vec3(.1,.35,.5)*smoothstep(.88,1.25,h);}
/** Fire torn by its own rush, with no grain of the noise left in it. */
float torn(vec2 p,float go){vec2 w=vec2(fbm(p+go),fbm(p+vec2(5.2,1.3)-go))-.5;vec2 v=p*1.1+w*3.2;return fbm(v-vec2(0.,go*.6))*.82+fbm(v*2.7+w*2.)*.24;}
/** Flame: a field of tongues drawn upward, torn finer toward their tips. 0 to about 1. */
float tongues(vec2 p,float go){vec2 q=vec2(p.x*3.,p.y*1.5-go);float w=fbm(q*.9+vec2(0.,-go*.3));
  q.x+=(w-.5)*1.7;float a=fbm(q*1.5),b=noise(vec2(q.x*5.2,q.y*3.1-go*.7));return a*.86+b*.2;}
`;

const SKY: Record<TempestKind, string> = {
  lightning: `void main(){
  vec2 p=here(),e=vec2(0.,top*.80),q=(p-e)*vec2(.62,1.35);float r=length(q);
  // The cloud coils about an eye above the peak, faster near it and as the bolt gathers.
  vec2 s=turn(q,1.9/(r+.42)+t*(.10+.06*charge));vec2 w=vec2(fbm(s*1.1+t*.05),fbm(s*1.1+7.3-t*.04));
  float f=fbm(s*1.5+w*1.7),g=fbm((s*1.5+w*1.7)*1.02+normalize(s+.001)*-.16);
  float dens=smoothstep(.30,.72,f),relief=clamp((g-f)*3.4+.5,0.,1.);
  float fade=smoothstep(-1.5,top*.62,p.y);
  vec3 c=mix(vec3(.022,.024,.045),mix(vec3(.07,.075,.13),vec3(.25,.27,.40),relief),dens);
  float lit=exp(-r*1.5)*(.16+.95*charge*charge);
  for(int i=0;i<3;i++){float k=float(i),n=t*(.55+.11*k)+k*.37,cell=floor(n),u=fract(n);
    float on=step(.52-.3*charge,h1(cell*3.7+k*11.)),pulse=(exp(-u*9.)+.6*exp(-abs(u-.16)*26.))*on;
    vec2 o=vec2((h1(cell+k*5.)-.5)*3.4,top*(.55+.5*h1(cell*2.+k)));vec2 d=(p-o)*vec2(.8,1.5);lit+=pulse*exp(-dot(d,d)*1.3)*.75;}
  float strike=hit>=0.?exp(-hit*5.)*(.65+.35*cos(hit*38.)*exp(-hit*6.)):0.;
  lit+=strike*(1.5*exp(-r*.75)+.25);
  c+=(vec3(.42,.47,.95)*(.35+.9*dens*relief)+vec3(.5,.5,.6)*lit*.3)*lit;
  gl_FragColor=vec4(c,1.)*fade;}`,
  fire: `void main(){
  vec2 p=here();float r=length(p);
  // Smoke above, lit from under; a wall of fire round the arena, its tongues drawn up.
  float s=fbm(vec2(p.x*.9+fbm(p*.8-t*.1)*1.2,p.y*.7-t*.22));
  float up=smoothstep(-1.,top,p.y),hot=.35+.65*heat;
  vec3 c=mix(vec3(.05,.012,.01),vec3(.20,.06,.03),smoothstep(.35,.8,s))*(1.1-.55*up);
  c+=vec3(.75,.2,.05)*smoothstep(.42,.85,s)*exp(-max(p.y+.3,0.)*.75)*.35*hot;
  vec2 o1=p/max(r,.01);float d=r-1.03;
  // Low under the arena, high over it; each tongue stands and falls by itself.
  float tall=(.16+.40*smoothstep(-.75,1.,o1.y))*(.62+.55*heat)*(.45+1.1*noise(o1*2.6+vec2(3.,-t*.9)));
  float y=max(d,0.)/tall,n=tongues(p*1.15,t*2.1);
  float h=(n*2.25-.52-y*.92)*smoothstep(-.085,.015,d)*smoothstep(1.35,.6,y);
  c+=burn(h*(.92+.2*heat))*1.15;
  c+=vec3(.9,.24,.05)*exp(-abs(d)*3.6)*(.10+.16*heat);
  float gone=hit>=0.?exp(-hit*3.)*(1.-ok):0.;c+=vec3(.9,.25,.08)*gone*exp(-r*.6)*.8;
  // Embers carried up.
  for(int i=0;i<14;i++){float k=float(i),n2=t*(.10+.09*h1(k))+h1(k*3.1),u=fract(n2),cy=floor(n2);
    vec2 o=vec2((h1(cy*7.+k)-.5)*3.6+sin(u*7.+k)*.16,mix(-2.2,top,u));float q=length((p-o)*vec2(1.,.75));
    c+=vec3(1.,.5,.14)*smoothstep(.035,0.,q)*(1.-u)*1.3+vec3(.8,.25,.05)*exp(-q*16.)*.14*(1.-u);}
  gl_FragColor=vec4(c,1.)*smoothstep(-3.4,-1.2,p.y+.3*n)*.96;}`,
  wind: `void main(){
  vec2 p=here(),n=vec2(-dir.y,dir.x);float r=length(p);
  // A black wind: torn cloud and dust driven across, hardest from where the gust comes.
  float a=dot(p,dir),b=dot(p,n),go=t*(.5+2.2*prog);
  vec2 s=vec2(a*.45-go,b*1.7+fbm(vec2(a*.5-go*.6,b*.9))*1.4);
  float f=fbm(s*1.3),g=fbm(s*1.3+vec2(.05,.16));float dens=smoothstep(.32,.74,f),relief=clamp((g-f)*3.+.5,0.,1.);
  vec3 c=mix(vec3(.022,.026,.032),mix(vec3(.07,.085,.09),vec3(.33,.37,.36),relief),dens);
  c*=.75+.5*prog*smoothstep(1.2,-2.2,a);
  float struck=hit>=0.?exp(-hit*4.):0.;c+=mix(vec3(.5,.16,.12),vec3(.5,.42,.24),ok)*struck*exp(-r*.9)*.5;
  gl_FragColor=vec4(c,1.)*mix(.55,.95,smoothstep(-2.5,1.5,p.y));}`,
};

const LIGHT: Record<TempestKind, string> = {
  lightning: `
float ln(float x,float s){float i=floor(x),f=x-i;return mix(h1(i+s),h1(i+1.+s),f)-.5;}
float zig(float x,float s){return ln(x,s)+.52*ln(x*2.3,s+17.)+.27*ln(x*5.3,s+41.)+.13*ln(x*12.,s+83.);}
float wob(float k,float u,float s){return zig(u*3.1,s)*smoothstep(0.,.10,k)*smoothstep(1.,.86,k);}
/** How far a point lies from a bolt between two others, drawn out as far as it has reached. */
float bolt(vec2 p,vec2 a,vec2 b,float s,float jag,float reach){
  vec2 d=b-a;float L=max(length(d),.001);d/=L;vec2 q=p-a;float u=dot(q,d),k=clamp(u/L,0.,1.);
  return length(vec2((dot(q,vec2(-d.y,d.x))-jag*wob(k,u,s))*.74,max(max(-u,u-L*reach),0.)));}
vec2 along(vec2 a,vec2 b,float s,float jag,float k){vec2 d=b-a;float L=length(d);d/=L;return a+d*k*L+vec2(-d.y,d.x)*jag*wob(k,k*L,s);}
float glow(float d,float w){float g=w/(d+w*.55);return smoothstep(w,w*.25,d)*1.5+g*g*.30+exp(-d*6.5)*.10;}
float arcRing(vec2 p,float rad,float s,float amp){
  float a=atan(p.y,p.x)/6.28318+.5,x=a*26.,i=floor(x),f=x-i;
  float z=mix(h1(mod(i,26.)+s),h1(mod(i+1.,26.)+s),f)-.5;float x2=a*78.,i2=floor(x2),f2=x2-i2;
  z+=.45*(mix(h1(mod(i2,78.)+s+50.),h1(mod(i2+1.,78.)+s+50.),f2)-.5);
  return abs(length(p)-rad-z*amp)*.8;}
void main(){
  vec2 p=here();float r=length(p),an=atan(p.y,p.x);vec3 c=vec3(0.);float a=0.;
  const vec3 V=vec3(.50,.52,1.),W=vec3(.93,.95,1.),G=vec3(1.,.77,.34);
  // The ring that closes: two strands that leap to a new shape a dozen times a second.
  if(ring>=0.&&r<1.5){float rad=mix(.56,.97,ring),n=floor(t*13.),near=1.-ring;
    float one=arcRing(p,rad,mod(n,91.)*7.,.10+.05*near),two=arcRing(p,rad-.01,mod(floor(t*9.+.5),83.)*5.+300.,.17);
    float gate=.45+.55*smoothstep(.35,.6,noise(vec2(an*1.6+t*2.,n*.31)));
    c+=(W*glow(one,.011)*.85+V*glow(two,.008)*.75*gate)*(.35+.75*near);
    c+=V*exp(-abs(r-rad)*9.)*(.10+.30*near);
    // Sparks leap inward from it just before it falls.
    if(ring<.45)for(int i=0;i<3;i++){float k=float(i),b=h1(n+k*13.)*6.283;vec2 o=vec2(cos(b),sin(b));
      c+=V*glow(bolt(p,o*rad,o*(rad-.16-.16*near)+.06*vec2(-o.y,o.x),n+k*9.,.16,1.),.007)*(1.-ring/.45)*.8;}}
  // What feels its way down out of the cloud while it gathers.
  if(charge>.35){float n=floor(t*7.),go=fract(t*7.);for(int i=0;i<2;i++){float k=float(i),on=step(.45,h1(n*1.7+k*5.));
      vec2 o=vec2((h1(n+k*3.)-.5)*1.1,top*.86),e=vec2((h1(n*2.+k)-.5)*1.7,top*(.42-.18*charge));
      c+=V*glow(bolt(p,o,e,n+k*21.,.55,.35+.65*go),.008)*on*(charge-.35)*.85*(1.-go*.5);}}
  // The golden shield: a shell, bright at its edge, its own light turning in it.
  float S=.56;
  if(shield>.002&&r<1.1){float e=r-S*(.9+.1*shield),sw=fbm(turn(p,t*.35+r*2.)*3.2+t*.2);
    float in_=smoothstep(.02,-.02,e);
    c+=G*shield*(exp(-abs(e)*34.)*1.05+exp(-abs(e)*8.)*.28+in_*pow(r/S,3.)*(.10+.42*smoothstep(.42,.75,sw)));
    a=max(a,in_*shield*.12);}
  // The bolt itself: it falls, and leaps again down new paths, then burns away.
  if(hit>=0.&&hit<1.3){
    float n=hit<.11?0.:hit<.23?1.:2.,since=hit-(n<.5?0.:n<1.5?.11:.23),sd=seed*17.+n*31.;
    float life=(n<.5?1.:n<1.5?.85:1.)*exp(-since*(n<1.5?6.:4.6));
    vec2 from=vec2((h1(seed)-.5)*.9,top*1.05),to=ok>.5?vec2(.10*(h1(sd)-.5),S*.99):vec2(0.,.02);
    float fall=n<.5?clamp(hit/.045,0.,1.):1.,jag=.52;
    float d=bolt(p,from,to,sd,jag,fall),far=clamp((p.y-to.y)/(from.y-to.y),0.,1.);
    vec3 hue=mix(V,mix(V,G,smoothstep(.45,0.,far)),ok);
    c+=(W*glow(d,.030)+hue*(glow(d,.085)*.55+exp(-d*2.6)*.20))*life;
    for(int i=0;i<5;i++){float k=float(i),u=.14+.16*k+.05*h1(sd+k);vec2 o=along(from,to,sd,jag,u);
      float side=mod(k+floor(seed),2.)*2.-1.,len=(.55+.75*h1(sd+k*7.));vec2 e=o+vec2(side*(.45+.45*h1(sd+k*3.)),-1.)*len*.62;
      c+=(W*glow(bolt(p,o,e,sd+k*5.+2.,.36,fall),.011)*.75+V*glow(bolt(p,o,e,sd+k*5.+2.,.36,fall),.02)*.25)*life*step(u,fall);}
    float after=exp(-hit*3.4);
    if(ok>.5){
      // It breaks on the shell: arcs run down it on both sides and off into the dial.
      float spread=clamp(hit*7.,0.,1.)*3.14,from_=abs(atan(p.x,p.y)),lit=smoothstep(spread,spread-.5,from_);
      float m=floor(t*19.);c+=(W*glow(arcRing(p,S+.005,mod(m,97.)*3.,.09),.012)+G*glow(arcRing(p,S+.02,mod(m+40.,89.)*3.,.15),.009))*lit*after*1.15;
      for(int i=0;i<6;i++){float k=float(i),b=1.57+(mod(k,2.)*2.-1.)*(.55+.72*floor(k*.5))+.2*(h1(sd+k)-.5);vec2 o=vec2(cos(b),sin(b));
        c+=mix(W,G,.55)*glow(bolt(p,o*S,o*(1.02+.2*h1(k+sd))+.14*vec2(-o.y,o.x)*(h1(k*3.+sd)-.5),sd+k*3.,.22,clamp(hit*11.-.4,0.,1.)),.011)*after*.85;}
      vec2 q=p-to;c+=(W*exp(-dot(q,q)*34.)*1.5+G*exp(-length(q)*4.)*.6)*after;
      float wave=abs(r-S-hit*1.3);c+=G*exp(-wave*26.)*exp(-hit*5.)*.55;
    }else{
      // It goes through: the heart white, and the dial alive with it.
      c+=(W*exp(-r*r*9.)*1.25+vec3(1.,.42,.34)*exp(-r*2.4)*.55)*exp(-hit*5.);
      for(int i=0;i<7;i++){float k=float(i),b=k*.8976+h1(sd+k)*.7;vec2 o=vec2(cos(b),sin(b));
        c+=mix(W,V,.45)*glow(bolt(p,o*.05,o*(.75+.5*h1(k+sd)),sd+k*4.,.34,clamp(hit*9.,0.,1.)),.012)*after*.95;}
      float wave=abs(r-.1-hit*1.5);c+=vec3(1.,.5,.42)*exp(-wave*22.)*exp(-hit*5.)*.5;
    }
    // What it throws off.
    for(int i=0;i<12;i++){float k=float(i),b=6.283*h1(seed+k*2.),v=.5+1.1*h1(k+seed*3.);vec2 o=(ok>.5?to:vec2(0.))+vec2(cos(b),sin(b)*.8+.3)*v*(1.-exp(-hit*3.))*.8-vec2(0.,hit*hit*.9);
      float q=length(p-o);c+=mix(W,ok>.5?G:V,.5)*(smoothstep(.016,0.,q)*1.3+exp(-q*34.)*.35)*exp(-hit*3.2);}
  }
  c=1.-exp(-c*1.25);gl_FragColor=vec4(c,max(a,max(c.r,max(c.g,c.b))*.35));}`,
  fire: `void main(){
  vec2 p=here();vec3 c=vec3(0.);float a=0.;
  for(int i=0;i<8;i++){vec4 s=sp[i];if(s.w<0.)continue;
    vec2 o=s.xy,out_=normalize(o+.0001),q=p-o;float u=dot(q,out_),v=dot(q,vec2(-out_.y,out_.x));
    float len=.62+.34*s.z,wide=.105+.045*s.z;
    c+=vec3(1.,.34,.07)*(exp(-length(q)*6.)*.42+exp(-abs(v)*9.)*exp(-abs(u-.15)*5.)*.14)*(.7+.5*s.z);
    if(u>len*1.1||u<-.4||abs(v)>.5)continue;
    // The head burns white; its tail streams off behind it in torn tongues.
    float k=clamp(u/len,0.,1.),go=t*3.4+s.w;vec2 w1=vec2(v*5.,u*2.6-go);
    float n=fbm(w1*1.3+s.w),m=fbm(vec2(v*15.+n*2.,u*6.5-go*1.9));
    float sway=(n-.5)*.42*k,body=u<0.?length(vec2(u*1.25,v)):abs(v-sway)/mix(1.,.42,k);
    float h=1.22-body/wide*.80-k*.92+(m-.48)*(.55+1.5*k)+.12*s.z;h*=smoothstep(1.,.75,k);
    c+=burn(h)*1.5;
    a=max(a,clamp(h,0.,1.)*.6);
    for(int j=0;j<4;j++){float w=float(j),l=fract(t*(1.1+.3*w)+h1(w+s.w));vec2 e=o+out_*(l*len*1.5)+vec2(-out_.y,out_.x)*(h1(w*3.+s.w)-.5)*.26*l;
      c+=vec3(1.,.55,.16)*smoothstep(.017,0.,length(p-e))*(1.-l)*1.5;}
  }
  for(int i=0;i<6;i++){vec4 b=bu[i];float h=b.z;if(h<0.||h>1.2)continue;vec2 q=p-b.xy;float r=length(q),an=atan(q.y,q.x);
    if(b.w>.5){
      // Put out: it bursts into a ring of its own fire that tears and is gone, and a breath of steam goes up.
      float R=.40*(1.-exp(-h*5.5)),n=torn(turn(q,.6)*6.5,h*4.+b.x*7.);
      c+=burn((n*2.3-.35-abs(r-R)/(.13+.05*h)*.75)*(1.-smoothstep(.1,.62,h)*1.1))*1.4*smoothstep(.62,.3,h);
      c+=vec3(1.,.92,.75)*(exp(-r*r*90.)*1.6+exp(-r*9.)*.5)*exp(-h*11.)+vec3(1.,.55,.18)*exp(-r*5.)*exp(-h*6.)*.4;
      vec2 sq=q-vec2(0.,h*.42);float st=fbm(sq*7.+vec2(b.x*5.,-h*3.));
      c+=vec3(.55,.62,.62)*smoothstep(.42,.85,st)*exp(-dot(sq,sq)*16.)*smoothstep(.1,.35,h)*smoothstep(1.1,.4,h)*.3;
    }else{
      // Let through: the heart takes fire and it rolls outward to the rim.
      float R=1.0*(1.-exp(-h*3.6)),n=torn(turn(q,.9)*3.,h*3.+b.x*5.);
      c+=burn((n*2.5-.42-abs(r-R*.8)/(.30+.1*h)*.8)*(1.-smoothstep(.25,.95,h)))*1.5*smoothstep(.95,.5,h);
      c+=vec3(1.,.72,.38)*exp(-r*r*10.)*exp(-h*7.)*1.5;
    }
    for(int j=0;j<10;j++){float w=float(j),g=6.283*(w+h1(w+b.x*3.))/10.,v=(b.w>.5?.34:.8)*(.6+.8*h1(w*2.+b.y*5.));
      vec2 e=vec2(cos(g),sin(g))*v*(1.-exp(-h*4.))+vec2(0.,h*h*.25);float d=length(q-e);
      c+=vec3(1.,.66,.26)*(smoothstep(.02,0.,d)*1.3+exp(-d*30.)*.3)*exp(-h*3.);}
  }
  c=1.-exp(-c*1.2);gl_FragColor=vec4(c,max(a,max(c.r,c.g)*.4));}`,
  wind: `void main(){
  vec2 p=here(),n=vec2(-dir.y,dir.x);float r=length(p),x=dot(p,dir),y=dot(p,n);vec3 c=vec3(0.);
  float struck=hit>=0.?exp(-hit*3.2):0.,S=.46;
  // It parts round whoever stands in it, as water does round a stone.
  float round_=S*S*(.55+.45*struck*ok)/max(r*r,.02),b=y*(1.-clamp(round_,0.,.97)),al=x*(1.+clamp(round_,0.,1.));
  float front=mix(-2.6,2.4,smoothstep(0.,1.,prog)),on=smoothstep(front+.5,front-.7,x)*smoothstep(0.,.08,prog)+struck*1.2*smoothstep(1.3,0.,hit);
  float go=t*(3.+4.*prog),w=0.,clear_=smoothstep(.30,.50,r);
  for(int i=0;i<3;i++){float k=float(i),f=5.5+4.5*k,v=b*f+(fbm(vec2(al*.55-go*(.34+.1*k),b*1.1+k*9.))-.5)*(2.2+k);
    float id=floor(v),g=fract(v)-.5,l=noise(vec2(al*(.55+.2*h1(id+k*7.))-go*(.6+.5*h1(id+k*3.)),id*3.7+k*11.));
    w+=smoothstep(.17,.0,abs(g))*smoothstep(.56,.86,l)*(.75-.17*k);}
  c+=mix(vec3(.72,.82,.80),vec3(.95,.94,.86),w)*w*on*clear_*(.35+.65*prog);
  // Grit in it.
  for(int i=0;i<10;i++){float k=float(i),u=fract(t*(1.1+.9*h1(k))*(.5+prog)+h1(k*5.));vec2 o=vec2(mix(-2.2,2.2,u),(h1(k*2.+floor(t*1.1))-.5)*2.4);
    vec2 q=vec2(x,b)-o;c+=vec3(.85,.86,.78)*smoothstep(.02,0.,length(q*vec2(.22,1.)))*on*clear_*.7;}
  if(hit>=0.&&hit<1.2){float an=atan(p.y,p.x);
    if(ok>.5){vec3 G=vec3(1.,.80,.42);c+=G*(exp(-abs(r-S*1.1)*30.)*.9+exp(-abs(r-S*1.1)*7.)*.3)*struck*smoothstep(1.,-.6,x/max(r,.01));c+=G*exp(-abs(r-S-hit*1.3)*20.)*exp(-hit*5.)*.4;}
    else{
      // It bowls through: the air whirls where you sit, in torn ribbons.
      float tw=an/6.28318,warp=fbm(vec2(r*2.6-hit*2.,cos(an)*1.3+4.))*.9,l=0.;
      for(int i=0;i<2;i++){float N=11.+8.*float(i),v=tw*N+r*(3.4+float(i))-hit*9.+warp*2.,id=mod(floor(v),N),g=fract(v)-.5;
        l+=smoothstep(.16,0.,abs(g))*smoothstep(.45,.9,noise(vec2(r*3.-hit*5.,id*4.7+20.*float(i))));}
      c+=mix(vec3(.95,.55,.46),vec3(.92,.94,.9),.5+.5*smoothstep(.2,.9,r))*l*smoothstep(.12,.3,r)*exp(-r*1.15)*struck*1.5;
      c+=vec3(.9,.32,.24)*exp(-r*2.6)*exp(-hit*6.)*.45;}}
  // Fainter past the arena, where there are words and buttons to read.
  c*=1.-.80*smoothstep(1.02,1.25,-p.y)-.45*smoothstep(1.02,1.25,p.y);
  c=1.-exp(-c*1.1);gl_FragColor=vec4(c,max(c.r,max(c.g,c.b))*.45);}`,
};

const NAMES = ["res", "mid", "unit", "t", "charge", "shield", "hit", "ok", "seed", "heat", "ring", "prog", "top", "dir", "sp", "bu"] as const;
interface Layer {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  at: Record<(typeof NAMES)[number], WebGLUniformLocation | null>;
  /** Canvas pixels to one of the page's. */
  scale: number;
}

function layer(kind: TempestKind, front: boolean): Layer | null {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.dataset.tempest = front ? "light" : "sky";
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
  const made = gl?.createProgram();
  if (!gl || !made) return null;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, COMMON + (front ? LIGHT : SKY)[kind]]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(made, s);
  }
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS)) {
    console.warn("tempest:", kind, front, gl.getProgramInfoLog(made), ...(gl.getAttachedShaders(made) ?? []).map((s) => gl.getShaderInfoLog(s)));
    return null;
  }
  gl.useProgram(made);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(made, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const at = Object.fromEntries(NAMES.map((n) => [n, gl.getUniformLocation(made, n)])) as Layer["at"];
  return { canvas, gl, at, scale: 1 };
}

export class Tempest {
  /** 0 to 1: how near the next bolt is. */
  charge = 0;
  /** The closing ring, 1 far to 0 at the shield; under 0 there is none. */
  ring = -1;
  /** Is the shield up? It comes and goes softly. */
  shield = false;
  heat = 0;
  sparks: TempestSpark[] = [];
  /** Where the gust blows to (degrees, 0 to the right), and how near it is. */
  gust: { deg: number; prog: number } | null = null;

  private layers: Layer[];
  private clock = Math.random() * 40;
  private last = 0;
  private raf = 0;
  private pace = new Pace();
  private stage: Element | null = null;
  private box = { x: 0, y: 0, r: 0 };
  private goal = { x: 0, y: 0, r: 120 };
  private struck = { at: -1e9, ok: 0, seed: 1 };
  private bursts: { x: number; y: number; at: number; ok: number }[] = [];
  private now = { charge: 0, shield: 0, heat: 0, prog: 0, dx: 1, dy: 0 };
  private measure = 0;

  private constructor(
    readonly kind: TempestKind,
    readonly root: HTMLElement,
    layers: Layer[]
  ) {
    this.layers = layers;
  }

  /** Raise it over a scene: the sky behind what `inside` belongs to, the light over everything. */
  static raise(kind: TempestKind, root: HTMLElement, inside: Element): Tempest | null {
    const sky = layer(kind, false);
    const light = sky && layer(kind, true);
    if (!sky || !light) return null;
    let child: Element = inside;
    while (child.parentElement && child.parentElement !== root) child = child.parentElement;
    for (const [l, z] of [[sky, 0], [light, 20]] as const)
      Object.assign(l.canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: String(z), opacity: "0", transition: "opacity 700ms ease-out" });
    root.insertBefore(sky.canvas, root.firstElementChild === child ? child : (root.querySelector(":scope > header") ?? child));
    root.appendChild(light.canvas);
    const t = new Tempest(kind, root, [sky, light]);
    t.stage = inside;
    requestAnimationFrame(() => t.layers.forEach((l) => (l.canvas.style.opacity = "1")));
    t.raf = requestAnimationFrame(t.frame);
    return t;
  }

  /** What it turns about. */
  around(stage: Element): void {
    this.stage = stage;
    this.measure = 0;
  }
  strike(ok: boolean): void {
    this.struck = { at: performance.now(), ok: ok ? 1 : 0, seed: 1 + Math.floor(Math.random() * 60) };
  }
  burst(x: number, y: number, ok: boolean): void {
    this.bursts = [...this.bursts.slice(-5), { x, y, at: performance.now(), ok: ok ? 1 : 0 }];
    if (!ok) this.strike(false);
  }
  /** It clears away, and lets go of the phone's graphics. */
  clear(): void {
    this.layers.forEach((l) => (l.canvas.style.opacity = "0"));
    window.setTimeout(() => {
      cancelAnimationFrame(this.raf);
      for (const l of this.layers) {
        l.canvas.remove();
        l.gl.getExtension("WEBGL_lose_context")?.loseContext();
      }
      this.layers = [];
    }, 720);
  }

  private frame = (now: number): void => {
    if (!this.layers.length) return;
    this.raf = requestAnimationFrame(this.frame);
    if (document.hidden || now - this.last < FRAME_MS) return;
    if (this.pace.tick(now - this.last)) this.measure = 0;
    this.draw(now);
  };

  draw(now: number): void {
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.clock += dt;
    if (--this.measure < 0 && this.stage) {
      // Where the arena stands, looked up a few times a second only.
      this.measure = 20;
      const r = this.root.getBoundingClientRect();
      const s = this.stage.getBoundingClientRect();
      if (s.width) this.goal = { x: s.left + s.width / 2 - r.left, y: s.top + s.height / 2 - r.top, r: s.width / 2 };
      if (!this.box.r) this.box = { ...this.goal };
      const dpr = window.devicePixelRatio || 1;
      this.layers.forEach((l, i) => {
        // The sky is soft, so it is drawn small; the light as sharp as the phone is, within reason.
        l.scale = i ? Math.min(dpr, 2, Math.sqrt(1.1e6 / Math.max(1, r.width * r.height))) : this.kind === "fire" ? Math.min(dpr, 1) : 0.5;
        l.scale *= this.pace.size;
        const w = Math.round(r.width * l.scale);
        const h = Math.round(r.height * l.scale);
        if (l.canvas.width !== w || l.canvas.height !== h) Object.assign(l.canvas, { width: w, height: h });
      });
    }
    const n = this.now;
    const ease = (from: number, to: number, perSec: number) => from + (to - from) * (1 - Math.exp(-dt * perSec));
    for (const k of ["x", "y", "r"] as const) this.box[k] = ease(this.box[k], this.goal[k], 7);
    n.charge = ease(n.charge, this.charge, 12);
    n.shield = ease(n.shield, this.shield ? 1 : 0, 18);
    n.heat = ease(n.heat, this.heat, 5);
    n.prog = ease(n.prog, this.gust?.prog ?? 0, this.gust ? 20 : 4);
    if (this.gust) {
      const a = (this.gust.deg * Math.PI) / 180;
      n.dx = Math.cos(a);
      n.dy = -Math.sin(a);
    }
    const hit = (now - this.struck.at) / 1000;
    const sp = new Float32Array(32).fill(-1);
    this.sparks.slice(0, 8).forEach((s, i) => sp.set([s.x, -s.y, s.p, s.seed], i * 4));
    const bu = new Float32Array(24).fill(-1);
    this.bursts.forEach((b, i) => bu.set([b.x, -b.y, (now - b.at) / 1000, b.ok], i * 4));
    for (const l of this.layers) {
      const { gl, at, canvas: c, scale: k } = l;
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(at.res, c.width, c.height);
      gl.uniform2f(at.mid, this.box.x * k, c.height - this.box.y * k);
      gl.uniform1f(at.unit, this.box.r * k);
      gl.uniform1f(at.top, this.box.y / this.box.r);
      gl.uniform1f(at.t, this.clock);
      gl.uniform1f(at.charge, n.charge);
      gl.uniform1f(at.shield, n.shield);
      gl.uniform1f(at.hit, hit < 3 ? hit : -1);
      gl.uniform1f(at.ok, this.struck.ok);
      gl.uniform1f(at.seed, this.struck.seed);
      gl.uniform1f(at.heat, n.heat);
      gl.uniform1f(at.ring, this.ring);
      gl.uniform1f(at.prog, n.prog);
      gl.uniform2f(at.dir, n.dx, n.dy);
      if (at.sp) gl.uniform4fv(at.sp, sp);
      if (at.bu) gl.uniform4fv(at.bu, bu);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
}

let works: boolean | null = null;
/** Can this phone draw it? Asked once. */
export function tempestWorks(): boolean {
  if (works == null) {
    const gl = document.createElement("canvas").getContext("webgl");
    works = !!gl && (gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision ?? 0) > 0;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return works;
}
export const tempestFailed = (): void => void (works = false);
