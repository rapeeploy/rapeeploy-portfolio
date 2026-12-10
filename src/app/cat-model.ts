export type Vec3 = [number, number, number];
type Part = 'body' | 'head' | 'paw' | 'tail';
type Vertex = { p: Vec3; n: Vec3 };
type Mesh = { vertices: Vertex[]; color: Vec3; part: Part };
const tailBase: Vec3 = [0.37, 0.42, -0.23];
const orange: Vec3 = [0.94, 0.52, 0.17];
const cream: Vec3 = [1, 0.91, 0.75];
const pink: Vec3 = [0.96, 0.57, 0.59];
const dark: Vec3 = [0.15, 0.1, 0.13];
const stripe: Vec3 = [0.65, 0.28, 0.08];
const normalize = (v: Vec3): Vec3 => {
  const length = Math.hypot(...v) || 1;
  return v.map((x) => x / length) as Vec3;
};

// Actual triangle meshes, kept in memory: no remote model or rendering dependency.
export function createCatModel() {
  const meshes: Mesh[] = [];
  function ball(part: Part, center: Vec3, scale: Vec3, color: Vec3) {
    const vertices: Vertex[] = [];
    const columns = Math.max(...scale) < 0.18 ? 10 : 20;
    const rows = Math.max(...scale) < 0.18 ? 6 : 12;
    const point = (u: number, v: number): Vertex => {
      const n: Vec3 = [
        Math.sin(v) * Math.cos(u),
        Math.cos(v),
        Math.sin(v) * Math.sin(u),
      ];
      return {
        p: n.map((x, i) => center[i] + x * scale[i]) as Vec3,
        n: normalize(n.map((x, i) => x / scale[i]) as Vec3),
      };
    };
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < columns; x++) {
        const a = point((x / columns) * Math.PI * 2, (y / rows) * Math.PI);
        const b = point(
          ((x + 1) / columns) * Math.PI * 2,
          (y / rows) * Math.PI,
        );
        const c = point(
          ((x + 1) / columns) * Math.PI * 2,
          ((y + 1) / rows) * Math.PI,
        );
        const d = point(
          (x / columns) * Math.PI * 2,
          ((y + 1) / rows) * Math.PI,
        );
        vertices.push(a, b, c, a, c, d);
      }
    meshes.push({ vertices, color, part });
  }
  function triangle(points: Vec3[], color: Vec3) {
    const [a, b, c] = points;
    const u = b.map((x, i) => x - a[i]);
    const v = c.map((x, i) => x - a[i]);
    const n = normalize([
      u[1] * v[2] - u[2] * v[1],
      u[2] * v[0] - u[0] * v[2],
      u[0] * v[1] - u[1] * v[0],
    ]);
    meshes.push({
      part: 'head',
      color,
      vertices: points.map((p) => ({ p, n })),
    });
  }
  ball('body', [0, 0.82, 0], [0.65, 0.78, 0.48], orange);
  ball('body', [0, 0.78, 0.42], [0.41, 0.51, 0.12], cream);
  for (const side of [-1, 1]) {
    ball('body', [side * 0.45, 0.18, 0.22], [0.29, 0.21, 0.37], orange);
    ball('body', [side * 0.45, 0.16, 0.48], [0.24, 0.15, 0.18], cream);
  }
  ball('head', [0, 1.87, 0], [0.85, 0.7, 0.61], orange);
  for (const side of [-1, 1]) {
    const a: Vec3 = [side * 0.27, 2.26, 0.12];
    const b: Vec3 = [side * 0.82, 2.21, 0.08];
    const tip: Vec3 = [side * 0.69, 2.98, -0.04];
    const back: Vec3 = [side * 0.51, 2.35, -0.33];
    triangle([a, b, tip], orange);
    triangle([b, back, tip], orange);
    triangle([back, a, tip], orange);
    triangle(
      [
        [side * 0.4, 2.36, 0.128],
        [side * 0.72, 2.33, 0.112],
        [side * 0.67, 2.8, 0.01],
      ],
      pink,
    );
    ball('head', [side * 0.2, 1.65, 0.55], [0.28, 0.22, 0.13], cream);
    ball('head', [side * 0.33, 1.94, 0.558], [0.105, 0.14, 0.075], dark);
    ball(
      'head',
      [side * 0.33 - 0.026, 1.984, 0.625],
      [0.032, 0.038, 0.016],
      cream,
    );
    ball('head', [side * 0.56, 1.71, 0.46], [0.13, 0.065, 0.03], pink);
    for (let i = 0; i < 2; i++)
      ball(
        'head',
        [side * 0.71, 1.84 - i * 0.15, 0.35],
        [0.12, 0.034, 0.048],
        stripe,
      );
  }
  for (const x of [-0.22, 0, 0.22])
    ball('head', [x, 2.33, 0.43], [0.052, 0.16, 0.033], stripe);
  ball('head', [0, 1.72, 0.69], [0.095, 0.065, 0.05], pink);
  // Two tiny curved smiles beneath the nose.
  for (const side of [-1, 1])
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      ball(
        'head',
        [side * t * 0.15, 1.61 - Math.sin(t * Math.PI) * 0.045, 0.68],
        [0.021, 0.021, 0.021],
        dark,
      );
    }
  ball('paw', [-0.67, 1.27, 0.2], [0.22, 0.4, 0.23], orange);
  ball('paw', [-0.74, 1.57, 0.23], [0.22, 0.23, 0.23], cream);
  ball('paw', [-0.74, 1.57, 0.445], [0.095, 0.1, 0.02], pink);
  for (const x of [-0.11, 0, 0.11])
    ball('paw', [-0.74 + x, 1.7, 0.42], [0.038, 0.04, 0.025], pink);
  ball('body', [0.5, 0.74, 0.34], [0.21, 0.4, 0.23], orange);
  // Start inside the torso so the base stays connected when the tail rotates.
  const tailCurve: Vec3[] = [
    tailBase,
    [1.5, 0.28, -0.4],
    [1.45, 1.3, -0.35],
    [0.56, 1.38, -0.3],
  ];
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    const rest = 1 - t;
    const center = tailBase.map(
      (_, axis) =>
        rest ** 3 * tailCurve[0][axis] +
        3 * rest ** 2 * t * tailCurve[1][axis] +
        3 * rest * t ** 2 * tailCurve[2][axis] +
        t ** 3 * tailCurve[3][axis],
    ) as Vec3;
    ball('tail', center, [0.145, 0.145, 0.145], i > 19 ? cream : orange);
  }
  return meshes;
}

function rotate(p: Vec3, angle: number, axis: 'y' | 'z' | 'x'): Vec3 {
  const [x, y, z] = p,
    c = Math.cos(angle),
    s = Math.sin(angle);
  if (axis === 'y') return [x * c + z * s, y, -x * s + z * c];
  if (axis === 'x') return [x, y * c - z * s, y * s + z * c];
  return [x * c - y * s, x * s + y * c, z];
}

export function createCatRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: false,
  });
  if (!gl) throw new Error('WebGL unavailable');
  function shader(type: number, source: string) {
    const result = gl!.createShader(type)!;
    gl!.shaderSource(result, source);
    gl!.compileShader(result);
    if (!gl!.getShaderParameter(result, gl!.COMPILE_STATUS)) {
      gl!.deleteShader(result);
      throw new Error('Shader compilation failed');
    }
    return result;
  }
  const vertex = shader(
    gl.VERTEX_SHADER,
    `
    attribute vec3 position; attribute vec3 normal; attribute vec3 color;
    uniform float aspect; varying vec3 shade;
    void main() {
      float depth = 7.4-position.z;
      gl_Position = vec4(position.x*3.27/aspect, (position.y-1.42)*3.27, 1.004*depth-0.2, depth);
      float light = max(dot(normalize(normal), normalize(vec3(-3.0,5.0,6.0))),0.0);
      float rim = max(dot(normalize(normal), normalize(vec3(3.0,2.0,-2.0))),0.0);
      shade = color*(0.60+0.40*light)+vec3(0.12,0.09,0.2)*rim;
    }
  `,
  );
  const fragment = shader(
    gl.FRAGMENT_SHADER,
    `precision mediump float; varying vec3 shade; void main() { gl_FragColor=vec4(shade,1.0); }`,
  );
  const program = gl.createProgram()!;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    throw new Error('Shader linking failed');
  }
  const buffer = gl.createBuffer()!;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (const [index, name] of ['position', 'normal', 'color'].entries()) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 36, index * 12);
  }
  gl.enable(gl.DEPTH_TEST);
  const aspect = gl.getUniformLocation(program, 'aspect');
  const model = createCatModel();
  const data = new Float32Array(
    model.reduce((sum, mesh) => sum + mesh.vertices.length * 9, 0),
  );
  return {
    draw(progress: number) {
      let offset = 0;
      const turn = -0.18 + Math.sin(progress * Math.PI * 2) * 0.45;
      for (const mesh of model) {
        const pivot: Vec3 =
          mesh.part === 'head'
            ? [0, 1.87, 0]
            : mesh.part === 'paw'
              ? [-0.55, 1.12, 0.1]
              : tailBase;
        const angle =
          mesh.part === 'head'
            ? Math.sin(progress * Math.PI * 2) * 0.12
            : mesh.part === 'paw'
              ? -0.2 - Math.sin(progress * Math.PI * 6) * 0.4
              : Math.sin(progress * Math.PI * 4) * 0.4;
        for (const vertex of mesh.vertices) {
          let p = vertex.p,
            n = vertex.n;
          if (mesh.part !== 'body') {
            const axis = mesh.part === 'tail' ? 'x' : 'z';
            p = rotate(p.map((x, i) => x - pivot[i]) as Vec3, angle, axis).map(
              (x, i) => x + pivot[i],
            ) as Vec3;
            n = rotate(n, angle, axis);
          }
          p = rotate(p, turn, 'y');
          n = rotate(n, turn, 'y');
          data.set(p, offset);
          data.set(n, offset + 3);
          data.set(mesh.color, offset + 6);
          offset += 9;
        }
      }
      gl!.viewport(0, 0, canvas.width, canvas.height);
      gl!.clearColor(0, 0, 0, 0);
      gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
      gl!.uniform1f(aspect, canvas.width / canvas.height);
      gl!.bufferData(gl!.ARRAY_BUFFER, data, gl!.DYNAMIC_DRAW);
      gl!.drawArrays(gl!.TRIANGLES, 0, data.length / 9);
    },
    dispose() {
      gl!.deleteBuffer(buffer);
      gl!.deleteProgram(program);
      gl!.deleteShader(vertex);
      gl!.deleteShader(fragment);
    },
  };
}
