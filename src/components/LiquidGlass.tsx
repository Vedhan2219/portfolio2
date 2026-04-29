import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform float u_time;
uniform vec2 u_res;
uniform vec3 u_glassColor;
uniform vec2 u_mouse;
uniform float u_distortion;
uniform float u_refraction;
uniform int u_bgType;

#define PI 3.14159265359
#define TAU 6.28318530718
#define NUM_BLOBS 4
#define GLASS_THICKNESS 1.2

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.866, 0.574, -0.574, 0.866);
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.0 + vec2(100.0);
    a *= 0.5;
  }
  return v;
}

float sdCircle(vec2 p, float r) {
  return length(p) - r;
}

float sdBlob(vec2 p, float t) {
  float d = sdCircle(p, 0.35);
  float angle = atan(p.y, p.x);
  float deform = 0.0;
  deform += 0.03 * sin(3.0 * angle + t * 0.7) * (1.0 + 0.3 * sin(t * 0.3));
  deform += 0.02 * sin(5.0 * angle - t * 0.5 + 1.0);
  deform += 0.015 * sin(7.0 * angle + t * 0.9 + 2.0);
  float pulse = 1.0 + 0.02 * sin(t * 0.8) + 0.01 * sin(t * 1.3);
  return d - deform * pulse;
}

float sceneSDF(vec2 p, float t, float distortion) {
  float d = sdBlob(p, t);
  if (distortion > 0.0) {
    p += vec2(fbm(p * 3.0 + t * 0.2), fbm(p * 3.0 + t * 0.2 + 50.0)) * distortion * 0.1;
    d = min(d, sdBlob(p, t));
  }
  d = min(d, sdCircle(p - vec2(0.25, 0.05), 0.12));
  d = min(d, sdCircle(p + vec2(0.2, 0.15), 0.09));
  d = min(d, sdCircle(p - vec2(-0.1, 0.22), 0.07));
  return d;
}

vec2 normal(vec2 p, float t, float distortion) {
  vec2 eps = vec2(0.001, 0.0);
  float x = sceneSDF(p + eps.xy, t, distortion) - sceneSDF(p - eps.xy, t, distortion);
  float y = sceneSDF(p + eps.yx, t, distortion) - sceneSDF(p - eps.yx, t, distortion);
  return normalize(vec2(x, y));
}

float fresnel(float cosTheta, float f0) {
  return f0 + (1.0 - f0) * pow(1.0 - cosTheta, 5.0);
}

float caustics(vec2 p, float t) {
  float c1 = 0.5 + 0.5 * sin(p.x * 12.0 + t * 2.0) * sin(p.y * 8.0 - t * 1.5);
  float c2 = 0.5 + 0.5 * sin(p.x * 8.0 - t * 1.8) * cos(p.y * 10.0 + t * 2.2);
  return (c1 + c2) * 0.5;
}

vec3 chromaticRefraction(vec2 p, vec2 n, float ior, float t) {
  float dispersion = 0.03 * (ior - 1.0);
  vec2 redUV = p + n * (ior - dispersion - 1.0) * GLASS_THICKNESS * 0.1 + vec2(sin(t * 0.5) * 0.002);
  vec2 greenUV = p + n * (ior - 1.0) * GLASS_THICKNESS * 0.1;
  vec2 blueUV = p + n * (ior + dispersion - 1.0) * GLASS_THICKNESS * 0.1 - vec2(sin(t * 0.7) * 0.002);
  return vec3(fbm(redUV * 2.0), fbm(greenUV * 2.0 + 10.0), fbm(blueUV * 2.0 + 20.0));
}

vec4 glassMaterial(vec2 p, float t, vec3 glassColor, float distortion, float refractionStrength) {
  float d = sceneSDF(p, t, distortion);
  vec2 n = normal(p, t, distortion);

  float blurRadius = smoothstep(0.0, 0.15, -d) * 0.08;
  float bgBlur = (
    fbm((p + vec2(blurRadius, blurRadius)) * 2.0) +
    fbm((p + vec2(-blurRadius, blurRadius)) * 2.0) +
    fbm((p + vec2(blurRadius, -blurRadius)) * 2.0) +
    fbm((p + vec2(-blurRadius, -blurRadius)) * 2.0)
  ) * 0.25;

  float ior = 1.5 + 0.1 * sin(t * 0.3 + p.x * 2.0);
  vec3 refracted = chromaticRefraction(p, n, ior * refractionStrength, t);

  vec3 absorption = exp(-max(-d, 0.0) * vec3(2.5, 2.0, 1.5));
  vec3 refractColor = mix(vec3(bgBlur * 0.7), refracted * 0.8, absorption);

  vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0) + vec3(p * 0.5, 0.0));
  float cosTheta = abs(dot(viewDir.xy, n));
  float fres = fresnel(cosTheta, 0.04);

  float spec = pow(max(dot(reflect(-viewDir, vec3(n, 0.0)), normalize(vec3(0.3, 0.5, 1.0))), 0.0), 80.0);
  vec3 envMap = mix(vec3(0.1, 0.12, 0.15), vec3(0.4, 0.45, 0.5), n.x * 0.5 + 0.5) * 0.3;

  float causticsVal = caustics(p * 2.0 + n * 0.1, t);
  float glassThickness = smoothstep(-0.1, 0.0, d);
  float edgeGlow = smoothstep(0.0, 0.08, d) * smoothstep(0.15, 0.05, d);

  vec3 col = refractColor * (1.0 - fres);
  col += mix(vec3(0.3, 0.35, 0.4), envMap, 0.5) * fres * 1.5;
  col += vec3(1.0, 0.95, 0.9) * spec * fres * 2.0;
  col += glassColor * causticsVal * 0.3 * (1.0 - glassThickness);
  col += vec3(0.9, 0.5, 0.3) * edgeGlow * 2.0;
  col = mix(col, col * glassColor, 0.2);

  float alpha = smoothstep(0.0, 0.05, -d) * 0.85 + smoothstep(0.05, 0.0, d) * smoothstep(0.1, 0.0, d) * 0.4;
  return vec4(col, alpha);
}

float interferencePattern(vec2 uv, float t) {
  float rings = sin(length(uv) * 40.0 - t * 3.0);
  float rings2 = sin(length(uv - vec2(0.1)) * 35.0 + t * 2.5);
  return (rings * rings2 * 0.5 + 0.5) * 0.15;
}

vec3 bubbles(vec2 uv, float t) {
  vec3 bubbles = vec3(0.0);
  for (int i = 0; i < NUM_BLOBS; i++) {
    float fi = float(i);
    vec2 center = vec2(sin(fi * 1.7 + t * 0.3 + fi) * 0.3, cos(fi * 2.3 + t * 0.25) * 0.25);
    vec2 p = uv - center;
    float size = 0.03 + 0.02 * sin(fi * 3.0 + t);
    float d = length(p);
    float highlight = smoothstep(size, size * 0.3, d);
    if (highlight > 0.0) {
      float refractOffset = 0.01 * smoothstep(size * 2.0, 0.0, d);
      vec3 bubbleCol = vec3(fbm((uv + normalize(p) * refractOffset) * 3.0 + fi * 10.0) * 0.7);
      bubbles = mix(bubbles, bubbleCol + vec3(0.3, 0.35, 0.4) * (1.0 - d / size), highlight);
    }
  }
  return bubbles;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  float t = u_time;

  vec2 mouseOffset = vec2(0.0);
  vec2 mUV = vec2(-1.0);
  if (u_mouse.x > 0.0) {
    mUV = (u_mouse - u_res * 0.5) / min(u_res.x, u_res.y);
    mouseOffset = (mUV - uv) * 0.15;
  }

  vec2 blob1Center = vec2(sin(t * 0.2) * 0.1, cos(t * 0.15) * 0.08);
  vec2 blob2Center = vec2(cos(t * 0.25) * 0.15, sin(t * 0.2) * 0.1);

  vec2 interaction = vec2(0.0);
  if (u_mouse.x > 0.0) {
    interaction = mouseOffset * exp(-length(uv - mUV) * 3.0) * 2.0;
  }
  vec2 blob2Offset = vec2(sin(t * 0.4) * 0.05, cos(t * 0.3) * 0.05);

  vec4 glass1 = glassMaterial(uv - blob1Center - interaction, t, u_glassColor, u_distortion, u_refraction);
  vec4 glass2 = glassMaterial((uv - blob2Center - blob2Offset) * 1.3, t * 0.8, u_glassColor * 0.9, u_distortion, u_refraction * 0.9);

  vec3 bgPattern;
  if (u_bgType == 0) {
    bgPattern = vec3(0.05 + 0.02 * fbm(uv * 2.0 + t * 0.1));
  } else if (u_bgType == 1) {
    bgPattern = vec3(0.08 + 0.03 * sin(uv.x * 10.0 + t) * sin(uv.y * 8.0));
  } else if (u_bgType == 2) {
    bgPattern = vec3(0.06, 0.07, 0.09) + vec3(0.02) * fbm(uv * 3.0);
  } else {
    bgPattern = vec3(0.04, 0.045, 0.05);
  }

  vec3 col = bgPattern;
  col += vec3(0.15, 0.08, 0.03) * interferencePattern(uv, t);

  float edgeRing = smoothstep(0.5, 0.3, length(uv)) * smoothstep(0.2, 0.45, length(uv));
  col *= 1.0 - edgeRing * 0.3;

  col += bubbles(uv, t);

  vec3 ambient = vec3(0.3, 0.35, 0.4) * (0.5 + 0.5 * sin(t * 0.5 + uv.x * 2.0));
  col += ambient * 0.15 * (1.0 - glass1.a - glass2.a * 0.5);

  float alphaWeight = glass1.a + glass2.a * 0.5 * (1.0 - glass1.a);
  col = mix(col, glass1.rgb, glass1.a);
  col = mix(col, glass2.rgb, glass2.a * 0.5 * (1.0 - glass1.a * 0.5));

  float edgeHighlight = max(glass1.a, glass2.a * 0.5) * smoothstep(0.3, 0.8, length(uv));
  col += vec3(0.4, 0.3, 0.2) * edgeHighlight * 0.3;

  col += (hash(gl_FragCoord.xy + fract(t * 43.0) * 1000.0) - 0.5) * 0.03;

  float vig = 1.0 - smoothstep(0.5, 1.2, length(uv));
  col *= 0.7 + vig * 0.3;

  col = col / (1.0 + col * 0.2);
  col = pow(col, vec3(0.95, 0.98, 1.05));

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function LiquidGlass() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const uniformsRef = useRef({
    uTime: 0,
    uRes: { x: 0, y: 0 },
    uGlassColor: { x: 0.55, y: 0.62, z: 0.68 },
    uMouse: { x: -1, y: -1 },
    uDistortion: 0.4,
    uRefraction: 1.0,
    uBgType: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;

    // Compile shaders
    function compileShader(src: string, type: number) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        console.error('Shader compile error:', gl!.getShaderInfoLog(shader));
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = compileShader(VERTEX_SHADER, gl.VERTEX_SHADER);
    const fs = compileShader(FRAGMENT_SHADER, gl.FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);

    // Create fullscreen triangle
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    // Get uniform locations
    const locations = {
      uTime: gl.getUniformLocation(prog, 'u_time'),
      uRes: gl.getUniformLocation(prog, 'u_res'),
      uGlassColor: gl.getUniformLocation(prog, 'u_glassColor'),
      uMouse: gl.getUniformLocation(prog, 'u_mouse'),
      uDistortion: gl.getUniformLocation(prog, 'u_distortion'),
      uRefraction: gl.getUniformLocation(prog, 'u_refraction'),
      uBgType: gl.getUniformLocation(prog, 'u_bgType'),
    };

    const uniforms = uniformsRef.current;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = rect.width * dpr;
      canvas!.height = rect.height * dpr;
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
      uniforms.uRes = { x: canvas!.width, y: canvas!.height };
    }

    function render(now: number) {
      const elapsed = now * 0.001;
      uniforms.uTime = elapsed;

      gl!.uniform1f(locations.uTime, uniforms.uTime);
      gl!.uniform2f(locations.uRes, uniforms.uRes.x, uniforms.uRes.y);
      gl!.uniform3f(locations.uGlassColor, 0.55, 0.62, 0.68);
      gl!.uniform2f(locations.uMouse, uniforms.uMouse.x, uniforms.uMouse.y);
      gl!.uniform1f(locations.uDistortion, 0.4);
      gl!.uniform1f(locations.uRefraction, 1.0);
      gl!.uniform1i(locations.uBgType, 0);

      gl!.bindBuffer(gl!.ARRAY_BUFFER, positionBuffer);
      gl!.enableVertexAttribArray(aPos);
      gl!.vertexAttribPointer(aPos, 2, gl!.FLOAT, false, 0, 0);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);

      rafRef.current = requestAnimationFrame(render);
    }

    resize();
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    rafRef.current = requestAnimationFrame(render);

    const handleResize = () => resize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      uniforms.uMouse = {
        x: e.clientX * dpr,
        y: (canvas!.clientHeight - e.clientY) * dpr,
      };
    };

    const handleMouseLeave = () => {
      uniforms.uMouse = { x: -1, y: -1 };
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(positionBuffer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
      }}
    />
  );
}
