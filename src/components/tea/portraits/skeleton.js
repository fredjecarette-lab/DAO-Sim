// Orthographic portrait rig. Distances are in the painter's 512 x 768 study.
// Neck pivot, skull and face extents, shoulder line, waist, rib cage, hair fall.
const anatomy = [
  [228, 210, 239, 125, 108, 264, 438, 225, 164, -1],
  [237, 106, 230, 65, 58, 150, 262, 231, 78, 1],
  [244, 185, 253, 103, 97, 225, 417, 258, 147, -1],
  [240, 180, 228, 104, 96, 226, 392, 239, 135, -1],
  [174, 228, 165, 155, 100, 294, 479, 138, 126, -1],
];
const clamp = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const fade = (d, begin, end) => 1 - smooth((d - begin) / (end - begin));
const bell = (x) => Math.exp(-x * x);

// Small, independent beats with long holds. Positive roll is clockwise.
// Left to right, the three columns are the authored answers for this beat.
const score = [
  [[-1.6, 0.4, 0, 1.9]],
  [
    [-2.95, 0.5, 0.65, 0.25],
    [1.7, 1.8, 0.12, 0.5],
    [-2.65, -1.7, -0.5, 0.4],
  ],
  [
    [1.45, 3, 0.6, 1.0],
    [-2.25, 1.45, 0.42, 0.18],
    [-2.8, -0.4, -0.78, 0.54],
  ],
  [
    [1.15, 3.8, 0.36, 0.78],
    [-2.65, 0.78, 0.62, 0.32],
    [0.55, 3.35, -0.65, 0.13],
  ],
];
export function direction(step, tone, choice) {
  const match = choice?.match(/([abc])$/);
  let column = match
    ? "abc".indexOf(match[1])
    : (step === 1
        ? ["charm", "noble", "villain"]
        : ["noble", "charm", "villain"]
      ).indexOf(tone);
  return (score[step] || score[0])[Math.max(0, column)] || score[0][0];
}
export function filteredPose() {
  let angles,
    last = -1;
  return function pose(scene, t, cue) {
    const [roll, bow, lean, start] = cue.gesture;
    const age = cue.age - start;
    const play = smooth(age / 1.26) * fade(age, 2.4, 6.1);
    const nod = smooth(age / 0.92) * fade(age, 1.21, 2.5);
    const wave = t * 1.41 + 0.24 * Math.sin(0.67 * t);
    const breath = 0.88 * Math.sin(wave) + 0.12 * Math.sin(2 * wave - 0.48);
    const glance = Math.sin(0.69 * t + 0.6) * 0.78 + 0.22 * Math.sin(1.34 * t);
    const settle = Math.sin(t * 0.38 - 0.8);
    // A slow inclination, followed by a longer hold before returning upright.
    // The tea ceremony keeps its own timing. Stay still around the sleeping child.
    const lift = scene.locks ? (scene.energy ?? 1) : 0;
    const listen = Math.sin(t * 0.53 + (scene.delay ?? 0) * 1.8);
    const angle =
      glance * 0.68 +
      settle * 0.29 +
      roll * play * 0.49 +
      lift * (0.79 * listen + 0.19 * Math.sin(t * 0.81 - 1.4));
    const pitch =
      bow * nod * (0.36 + 0.12 * lift) +
      (0.42 + 0.23 * lift) * Math.sin(0.88 * t - 1);
    const sway = settle * 0.002 + lean * 0.002 * play;
    const target = [
      ((lift ? 1.94 * Math.tanh(angle / 1.8) : angle) * Math.PI) / 180,
      (pitch * Math.PI) / 180,
      sway,
      breath,
    ];
    const mix = 1 - Math.exp(-Math.max(0, t - last) * 8);
    angles = !angles
      ? target
      : target.map((value, i) => angles[i] + (value - angles[i]) * mix);
    last = t;
    return angles;
  };
}
// Rest geometry and bone weights. The cheek, chin and crown move as one,
// with their own depth in front of the neck. Rib movement falls to zero
// before the hand and cup, bench or railing.
export function vertex(scene, x, y) {
  const [nx, ny, cx, cy, r, sy, wy, mid, w, wind] =
    scene.bones ?? anatomy[scene];
  const side = Math.abs((x - cx) / r),
    distance = Math.abs((x - mid) / w);
  const edge =
    fade(side, 1, 1.48) *
    smooth(y / 12) *
    smooth((512 - x) / 30) *
    smooth(x / 30);
  const head = edge * fade(y, ny + r * 0.18, sy + r * 0.29);
  const chest =
    fade(distance, 0.36, 0.73) *
    smooth((y - sy + r) / r) *
    fade(y, sy + 0.1 * (wy - sy), sy + 0.68 * (wy - sy));
  const body = Math.max(head, chest);
  const front =
    bell((x - cx - r * 0.24) / (r * 0.77)) * bell((y - ny + r * 0.3) / r);
  const depth = r * (0.34 + 0.64 * front);
  const distanceFromRoot = (wind * (x - cx)) / r;
  let locks = smooth((distanceFromRoot - 0.71) / 0.6) * smooth((y - ny) / r);
  if (scene === 1) locks *= fade(y, 228, 285) * fade(x, 480, 512);
  else if (scene === 4) locks *= fade(y, 373, 522);
  else locks *= fade(distanceFromRoot, 1.3, 1.7) * fade(y, sy + 120, wy + 12);
  if (scene === 0) locks = 0; // Painted locks have their own path above the resting arm.
  if (scene === 2 || scene === 3) locks *= fade(y, ny, sy);
  if (scene === 3) locks *= smooth((x - 48) / 41);
  if (scene.locks) {
    const [hx, hy, rx, ry] = scene.locks;
    locks = fade(Math.hypot((x - hx) / rx, (y - hy) / ry), 0.22, 1);
  }
  locks *= smooth(x / 35) * smooth((512 - x) / 28);
  // Keep resting fingers, objects and other faces in the same place as the painting.
  let free = 1;
  for (const [px, py, rx, ry] of scene.pins ?? []) {
    free *= smooth((Math.hypot((x - px) / rx, (y - py) / ry) - 1) / 0.75);
  }
  return [x, y, depth, head * free, body * free, chest * free, locks * free];
}
const vert = `
precision highp float;
attribute vec3 rest;
attribute vec4 weights;
uniform vec4 motion;
uniform vec4 pivot;
uniform float time;
uniform vec2 breeze;
uniform float energy;
varying vec2 uv;
void main(){
  uv=rest.xy/vec2(512.,768.);
  vec3 p=rest-vec3(pivot.xy,0.);
  float a=motion.x, b=motion.y;
  // Pitch around the axis through the ears, then roll at the neck.
  float y=p.y*cos(b)+sin(b)*p.z;
  vec2 turn=vec2(p.x*cos(a)-y*sin(a),p.x*sin(a)+y*cos(a));
  vec2 xy=rest.xy+weights.x*(turn-p.xy);
  // Upper spine pivots at the waist. The head follows the shoulder girdle.
  float scale=pivot.w;
  xy.x += motion.z*(pivot.z-rest.y)*weights.y;
  xy.y -= scale*(1.15*weights.y+.28*weights.z)*motion.w;
  xy.x += weights.z*motion.w*.004*p.x;
  // The wave reaches the ends later than the roots. Keep the existing mask and contact pins.
  float phase=time*(1.27-.24*energy)+.32*sin(time*.71)-length(p.xy)*.018-energy*.008*p.y;
  xy+=weights.w*breeze*(1.+1.9*energy)*(.75*sin(phase)+.25*sin(phase*1.75+.7));
  gl_Position=vec4(xy*vec2(1./256.,-1./384.)+vec2(-1.,1.),0.,1.);
}`;
const frag = `
precision mediump float;
uniform sampler2D ink;
uniform sampler2D wash;
varying vec2 uv;
void main(){
  vec4 light=texture2D(ink,uv);
  gl_FragColor=vec4(texture2D(wash,uv).rgb*(1.-light.a)+light.rgb,1.);
}`;
export function skeleton(canvas, base, overlay, scene) {
  const [nx, ny, cx, cy, r, sy, wy, mid, w] = scene.bones ?? anatomy[scene];
  const pose = filteredPose();
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    preserveDrawingBuffer: false,
  });
  if (!gl) return layered(canvas, base, overlay, scene);
  const program = gl.createProgram();
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(program, s);
    gl.deleteShader(s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniforms = (name) => gl.getUniformLocation(program, name);
  gl.uniform1f(uniforms("energy"), scene.locks ? (scene.energy ?? 1) : 0);
  gl.uniform4f(uniforms("pivot"), nx, ny, wy, r / 100);
  gl.uniform2fv(
    uniforms("breeze"),
    scene.wind ??
      [
        [1, 0],
        [1.3, 4],
        [-2, 1],
        [-2, 1],
        [-2, 1],
      ][scene],
  );
  const motion = uniforms("motion"),
    time = uniforms("time");
  const verts = [],
    indices = [],
    buffers = [],
    textures = [];
  for (let y = 0; y <= 192; y++)
    for (let x = 0; x <= 128; x++) {
      verts.push(...vertex(scene, x * 4, y * 4));
      const i = y * 129 + x;
      if (x && y) indices.push(i - 130, i - 129, i, i, i - 1, i - 130);
    }
  function bind(kind, arr) {
    const buffer = gl.createBuffer();
    buffers.push(buffer);
    gl.bindBuffer(kind, buffer);
    gl.bufferData(kind, arr, gl.STATIC_DRAW);
  }
  bind(gl.ARRAY_BUFFER, new Float32Array(verts));
  bind(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices));
  for (const [name, n, offset] of [
    ["rest", 3, 0],
    ["weights", 4, 12],
  ]) {
    const i = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, offset);
  }
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const upload = (src) =>
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  for (const [unit, name] of ["wash", "ink"].entries()) {
    const texture = gl.createTexture();
    textures.push(texture);
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(uniforms(name), unit);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    if (!unit) upload(base);
  }
  return {
    draw(t, cue) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      upload(overlay);
      gl.uniform4fv(motion, pose(scene, t, cue));
      gl.uniform1f(time, t);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      buffers.forEach((b) => gl.deleteBuffer(b));
      textures.forEach((b) => gl.deleteTexture(b));
      gl.deleteProgram(program);
    },
  };
}
// Unaccelerated WebViews use two feathered, rigid plates.
function layered(canvas, base, overlay, scene) {
  const pose = filteredPose();
  const g = canvas.getContext("2d");
  const [nx, ny, cx, cy, r, sy, wy, mid, w] = scene.bones ?? anatomy[scene];
  function plate(x, y, rx, ry) {
    const surface = document.createElement("canvas");
    surface.width = 1024;
    surface.height = 1536;
    const c = surface.getContext("2d");
    c.save();
    c.translate(x * 2, y * 2);
    c.scale(2 * rx, 2 * ry);
    const alpha = c.createRadialGradient(0, 0, 0.7, 0, 0, 1);
    alpha.addColorStop(0, "black");
    alpha.addColorStop(1, "transparent");
    c.fillStyle = alpha;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
    c.globalCompositeOperation = "source-in";
    c.drawImage(base, 0, 0, 1024, 1536);
    return surface;
  }
  const head = plate(cx, cy, r * 1.56, r * 1.74),
    body = plate(mid, sy, w * 0.73, (wy - sy) * 0.65);
  return {
    draw(t, cue) {
      const [a, b, sway, breath] = pose(scene, t, cue);
      g.setTransform(canvas.width / 512, 0, 0, canvas.height / 768, 0, 0);
      g.drawImage(base, 0, 0, 512, 768);
      // A rigid fallback plate cannot isolate overlapping faces or props.
      if (scene.pins) {
        g.drawImage(overlay, 0, 0, 512, 768);
        return;
      }
      g.save();
      g.translate(nx + sway * (wy - ny), ny - breath * r * 0.012);
      g.drawImage(body, -nx, -ny, 512, 768);
      g.translate(0, b * r * 0.6);
      g.rotate(a * 0.8);
      g.drawImage(head, -nx, -ny, 512, 768);
      g.drawImage(overlay, -nx, -ny, 512, 768);
      g.restore();
    },
    dispose() {},
  };
}
