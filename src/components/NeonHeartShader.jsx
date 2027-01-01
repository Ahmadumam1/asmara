import { useEffect, useRef } from 'react';

const VERTEX_SOURCE = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SOURCE = `
  precision highp float;

  uniform float width;
  uniform float height;
  uniform float time;

  #define POINT_COUNT 8

  vec2 points[POINT_COUNT];
  const float speed = -0.5;
  const float len = 0.25;
  const float intensity = 1.3;
  const float radius = 0.008;

  float sdBezier(vec2 pos, vec2 A, vec2 B, vec2 C) {
    vec2 a = B - A;
    vec2 b = A - 2.0 * B + C;
    vec2 c = a * 2.0;
    vec2 d = A - pos;

    float kk = 1.0 / dot(b, b);
    float kx = kk * dot(a, b);
    float ky = kk * (2.0 * dot(a, a) + dot(d, b)) / 3.0;
    float kz = kk * dot(d, a);

    float res = 0.0;
    float p = ky - kx * kx;
    float p3 = p * p * p;
    float q = kx * (2.0 * kx * kx - 3.0 * ky) + kz;
    float h = q * q + 4.0 * p3;

    if (h >= 0.0) {
      h = sqrt(h);
      vec2 x = (vec2(h, -h) - q) / 2.0;
      vec2 uv = sign(x) * pow(abs(x), vec2(1.0 / 3.0));
      float t = clamp(uv.x + uv.y - kx, 0.0, 1.0);
      vec2 qos = d + (c + b * t) * t;
      res = length(qos);
    } else {
      float z = sqrt(-p);
      float v = acos(q / (p * z * 2.0)) / 3.0;
      float m = cos(v);
      float n = sin(v) * 1.732050808;
      vec3 t = clamp(vec3(m + m, -n - m, n - m) * z - kx, 0.0, 1.0);

      vec2 qos = d + (c + b * t.x) * t.x;
      float dis = dot(qos, qos);
      res = dis;

      qos = d + (c + b * t.y) * t.y;
      res = min(res, dot(qos, qos));

      qos = d + (c + b * t.z) * t.z;
      res = min(res, dot(qos, qos));

      res = sqrt(res);
    }

    return res;
  }

  vec2 getHeartPosition(float t) {
    return vec2(
      16.0 * sin(t) * sin(t) * sin(t),
      -(13.0 * cos(t) - 5.0 * cos(2.0 * t) - 2.0 * cos(3.0 * t) - cos(4.0 * t))
    );
  }

  float getGlow(float dist, float r, float inten) {
    return pow(r / dist, inten);
  }

  float getSegment(float t, vec2 pos, float offset, float scale) {
    for (int i = 0; i < POINT_COUNT; i++) {
      points[i] = getHeartPosition(offset + float(i) * len + fract(speed * t) * 6.28);
    }

    vec2 c = (points[0] + points[1]) / 2.0;
    vec2 c_prev;
    float dist = 10000.0;

    for (int i = 0; i < POINT_COUNT - 1; i++) {
      c_prev = c;
      c = (points[i] + points[i + 1]) / 2.0;
      dist = min(dist, sdBezier(pos, scale * c_prev, scale * points[i], scale * c));
    }

    return max(0.0, dist);
  }

  void main() {
    vec2 resolution = vec2(width, height);
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    float minDim = min(width, height);

    // Uniform aspect-preserving coordinates centered on screen
    vec2 pos = (vec2(0.5, 0.5) - uv) * resolution / minDim;
    pos.y += 0.02;

    // Large, balanced heart size on both mobile portrait and desktop landscape
    bool isPortrait = width < height;
    float scale = isPortrait ? 0.0225 : 0.019;
    float lineRadius = isPortrait ? 0.011 : 0.0085;

    vec3 col = vec3(0.0);

    // Pink-Red neon Bezier trail
    float dist = getSegment(time, pos, 0.0, scale);
    float glow = getGlow(dist, lineRadius, intensity);
    col += 10.0 * vec3(smoothstep(0.0038, 0.0012, dist));
    col += glow * vec3(1.0, 0.08, 0.34);

    // Electric Blue neon Bezier trail
    dist = getSegment(time, pos, 3.4, scale);
    glow = getGlow(dist, lineRadius, intensity);
    col += 10.0 * vec3(smoothstep(0.0038, 0.0012, dist));
    col += glow * vec3(0.12, 0.44, 1.0);

    // Tone mapping & gamma
    col = 1.0 - exp(-col);
    col = pow(col, vec3(0.4545));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function NeonHeartShader({ isPlaying = false }) {
  const canvasRef = useRef(null);
  const playingRef = useRef(isPlaying);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
    if (!gl) return;

    const compileShader = (source, type) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(VERTEX_SOURCE, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(FRAGMENT_SOURCE, gl.FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const vertexData = new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertexData, gl.STATIC_DRAW);

    const positionHandle = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionHandle);
    gl.vertexAttribPointer(positionHandle, 2, gl.FLOAT, false, 8, 0);

    const timeHandle = gl.getUniformLocation(program, 'time');
    const widthHandle = gl.getUniformLocation(program, 'width');
    const heightHandle = gl.getUniformLocation(program, 'height');

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform1f(widthHandle, w);
      gl.uniform1f(heightHandle, h);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let time = 0;
    let lastFrame = performance.now();

    const draw = (now) => {
      const dt = (now - lastFrame) / 1000;
      lastFrame = now;
      // Slightly livelier pulse while Asmara is playing
      time += dt * (playingRef.current ? 1.15 : 0.92);

      gl.uniform1f(timeHandle, time);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full bg-black"
    />
  );
}
