export type RigProgram = {
  mixPoses?: boolean;
  vertex: string;
  fragment: string;
  fallback: (
    ctx: CanvasRenderingContext2D,
    poses: (HTMLImageElement | HTMLCanvasElement)[],
  ) => Draw;
};
export type Draw = (
  pose: number,
  face: HTMLCanvasElement,
  changed: boolean,
  t: number,
  tilt: number,
  hand: number,
  breath: number,
  lift: number,
  opacity: number,
  over: boolean,
  motion?: readonly number[],
) => void;
export function rig(
  canvas: HTMLCanvasElement,
  poses: (HTMLImageElement | HTMLCanvasElement)[],
  program: RigProgram,
): { draw: Draw; dispose: () => void } {
  const count = poses.length;
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    depth: false,
  });
  canvas.dataset.renderer = gl ? "mesh" : "layers";
  if (!gl) {
    const c = canvas.getContext("2d")!;
    return { draw: program.fallback(c, poses), dispose: () => {} };
  }
  const prog = gl.createProgram()!;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, program.vertex],
    [gl.FRAGMENT_SHADER, program.fragment],
  ] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
    gl.deleteShader(s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(prog) ?? "Rig unavailable");
  gl.useProgram(prog);
  const mesh: number[] = [];
  for (let y = 0; y < 1536; y += 16)
    for (let x = 0; x < 1024; x += 16)
      mesh.push(
        x,
        y,
        x + 16,
        y,
        x,
        y + 16,
        x,
        y + 16,
        x + 16,
        y,
        x + 16,
        y + 16,
      );
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh), gl.STATIC_DRAW);
  const pt = gl.getAttribLocation(prog, "point");
  gl.vertexAttribPointer(pt, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(pt);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const shared = new Map<
    HTMLImageElement | HTMLCanvasElement,
    WebGLTexture | null
  >();
  const tex = Array.from({ length: count + 1 }, (_, i) => {
    if (i < count && shared.has(poses[i])) return shared.get(poses[i])!;
    const texture = gl.createTexture();
    if (i < count) shared.set(poses[i], texture);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    if (i < count)
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        poses[i],
      );
    return texture;
  });
  gl.uniform1i(gl.getUniformLocation(prog, "face"), 1);
  const uniforms = [
    "seat",
    "time",
    "tilt",
    "hand",
    "breath",
    "lift",
    "invite",
    "opacity",
    "pour",
    "sip",
    "rest",
    "reach",
  ].map((n) => gl.getUniformLocation(prog, n));
  gl.enable(gl.BLEND);
  // Weighted premultiplied colours keep registered areas solid during a dissolve.
  gl.blendFunc(gl.ONE, program?.mixPoses ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
  const draw: Draw = (
    pose,
    face,
    changed,
    t,
    tilt,
    hand,
    breath,
    lift,
    opacity,
    over,
    motion = [],
  ) => {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex[pose]);
    if (changed) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tex[count]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, face);
    }
    const values = [
      +(pose === 1),
      t,
      tilt,
      hand,
      breath,
      lift,
      +(pose === 2),
      opacity,
      ...motion,
    ];
    uniforms.forEach((loc, i) => gl.uniform1f(loc, values[i]));
    if (!over) gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2);
  };
  return {
    draw,
    dispose: () => {
      new Set(tex).forEach((a) => gl.deleteTexture(a));
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
