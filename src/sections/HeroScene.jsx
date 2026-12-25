import { useEffect, useRef } from "react";

// The animated blob is drawn with plain WebGL. It is a single mesh with one
// shader, so a full 3D library would only add download and start-up time.

const vertexShader = `
precision highp float;

attribute vec3 position;
attribute float v;

uniform float u_intensity;
uniform float u_time;
uniform mat4 u_matrix;

varying float vV;
varying float vDisplacement;

vec4 permute(vec4 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}
vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}
vec3 fade(vec3 t) {
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}
float cnoise(vec3 P) {
  vec3 Pi0 = floor(P);
  vec3 Pi1 = Pi0 + vec3(1.0);
  Pi0 = mod(Pi0, 289.0);
  Pi1 = mod(Pi1, 289.0);
  vec3 Pf0 = fract(P);
  vec3 Pf1 = Pf0 - vec3(1.0);
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 / 7.0;
  vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 / 7.0;
  vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x, gy0.x, gz0.x);
  vec3 g100 = vec3(gx0.y, gy0.y, gz0.y);
  vec3 g010 = vec3(gx0.z, gy0.z, gz0.z);
  vec3 g110 = vec3(gx0.w, gy0.w, gz0.w);
  vec3 g001 = vec3(gx1.x, gy1.x, gz1.x);
  vec3 g101 = vec3(gx1.y, gy1.y, gz1.y);
  vec3 g011 = vec3(gx1.z, gy1.z, gz1.z);
  vec3 g111 = vec3(gx1.w, gy1.w, gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(
    dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)
  ));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;

  vec4 norm1 = taylorInvSqrt(vec4(
    dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)
  ));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110),
                 vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
  return 2.2 * n_xyz;
}

void main() {
  vV = v;
  vDisplacement = cnoise(position + vec3(0.8 * u_time));
  vec3 newPosition = position + normalize(position) * (u_intensity * vDisplacement);
  gl_Position = u_matrix * vec4(newPosition, 1.0);
}
`;

const fragmentShader = `
precision highp float;

uniform float u_intensity;
uniform float u_time;
uniform vec3 u_color;

varying float vV;
varying float vDisplacement;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

void main() {
  float distort = 1.5 * vDisplacement * u_intensity * sin(vV * 10.0 + u_time * 0.6);
  vec3 color = mix(u_color, vec3(1.0, 1.0, 1.0), distort);
  float noise = random(gl_FragCoord.xy * u_time * 0.02) * 0.03;
  color += noise;
  gl_FragColor = vec4(color, 1.0);
}
`;

const RADIUS = 2;
const DETAIL = 8;
const SCALE = 1.5;
const CAMERA_Y = 1;
const CAMERA_Z = 3;
const FOV = (75 * Math.PI) / 180;
// #1725D1 in linear colour space.
const BLOB_COLOR = [23, 37, 209].map((channel) => {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});

// Subdivided icosahedron, projected onto a sphere: [x, y, z, v] per vertex.
const createSphere = () => {
  const t = (1 + Math.sqrt(5)) / 2;
  const corners = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  const mix = (a, b, k) => a.map((value, i) => value + (b[i] - value) * k);
  const data = [];
  const push = ([x, y, z]) => {
    const scale = RADIUS / Math.hypot(x, y, z);
    data.push(x * scale, y * scale, z * scale, 0.5 + Math.atan2(y, Math.hypot(x, z)) / Math.PI);
  };
  const cols = DETAIL + 1;

  faces.forEach((face) => {
    const [a, b, c] = face.map((index) => corners[index]);
    const grid = [];
    for (let i = 0; i <= cols; i++) {
      const aj = mix(a, c, i / cols);
      const bj = mix(b, c, i / cols);
      const rows = cols - i;
      grid[i] = [];
      for (let j = 0; j <= rows; j++) {
        grid[i][j] = rows === 0 ? aj : mix(aj, bj, j / rows);
      }
    }
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < 2 * (cols - i) - 1; j++) {
        const k = Math.floor(j / 2);
        if (j % 2 === 0) {
          push(grid[i][k + 1]);
          push(grid[i + 1][k]);
          push(grid[i][k]);
        } else {
          push(grid[i][k + 1]);
          push(grid[i + 1][k + 1]);
          push(grid[i + 1][k]);
        }
      }
    }
  });
  return new Float32Array(data);
};

// projection * view * model for a camera at (0, 1, 3) looking at the origin.
const createMatrix = (aspect) => {
  const f = 1 / Math.tan(FOV / 2);
  const near = 0.1;
  const far = 1000;
  const distance = Math.hypot(CAMERA_Y, CAMERA_Z);
  const cos = CAMERA_Z / distance;
  const sin = CAMERA_Y / distance;
  const a = (far + near) / (near - far);
  const b = (2 * far * near) / (near - far);
  return new Float32Array([
    (SCALE * f) / aspect, 0, 0, 0,
    0, SCALE * f * cos, SCALE * a * sin, -SCALE * sin,
    0, -SCALE * f * sin, SCALE * a * cos, -SCALE * cos,
    0, 0, -distance * a + b, distance,
  ]);
};

const createProgram = (gl) => {
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
};

const HeroScene = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl", { antialias: true, powerPreference: "high-performance" });
    const program = gl && createProgram(gl);
    // Without WebGL the gradient behind the canvas stays visible.
    if (!program) return;

    const sphere = createSphere();
    const buffer = gl.createBuffer();
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, sphere, gl.STATIC_DRAW);
    [["position", 3, 0], ["v", 1, 12]].forEach(([name, size, offset]) => {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 16, offset);
    });
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);

    const uniform = (name) => gl.getUniformLocation(program, name);
    const timeLocation = uniform("u_time");
    const intensityLocation = uniform("u_intensity");
    const matrixLocation = uniform("u_matrix");
    gl.uniform3fv(uniform("u_color"), BLOB_COLOR);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let intensity = reducedMotion ? 1 : 0.3;
    let elapsed = 0;
    let lastFrame = 0;
    let frame = 0;
    let visible = true;

    const draw = () => {
      gl.uniform1f(timeLocation, 0.15 * elapsed);
      gl.uniform1f(intensityLocation, intensity);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, sphere.length / 4);
    };

    const loop = (now) => {
      const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.1) : 0;
      lastFrame = now;
      elapsed += delta;
      // Same easing speed on 60 Hz and 120 Hz screens.
      intensity += (1 - intensity) * (1 - 0.98 ** (delta * 60));
      draw();
      frame = requestAnimationFrame(loop);
    };

    // Only animate while the hero is on screen and the tab is active.
    const sync = () => {
      const shouldRun = visible && !document.hidden && !reducedMotion;
      if (shouldRun && !frame) {
        lastFrame = 0;
        frame = requestAnimationFrame(loop);
      } else if (!shouldRun && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(clientWidth * dpr);
      canvas.height = Math.round(clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniformMatrix4fv(matrixLocation, false, createMatrix(clientWidth / clientHeight));
      draw();
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const handleContextLost = () => {
      visibilityObserver.disconnect();
      visible = false;
      sync();
    };

    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", handleContextLost);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />;
};

export default HeroScene;
