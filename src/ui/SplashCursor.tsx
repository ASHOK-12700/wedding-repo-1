import React, { useEffect, useRef } from 'react';

export interface SplashCursorProps {
  colors?: string[];
  rainbow?: boolean;
  colorSpeed?: number;
  intensity?: number;
  size?: number;
  force?: number;
  swirl?: number;
  trail?: number;
  momentum?: number;
  shading?: number;
  glow?: number;
  quality?: 'low' | 'medium' | 'high';
  clickSplash?: boolean;
  intro?: boolean;
  contained?: boolean;
  theme?: 'dark' | 'light';
  zIndex?: number;
  className?: string;
  style?: React.CSSProperties;
  enabled?: boolean;
  onWebGLFallback?: () => void;
}

interface RGBColor {
  r: number;
  g: number;
  b: number;
}

const DEFAULT_WEDDING_COLORS = ['#134E3E', '#6B192C', '#C59B43', '#EAD3A8', '#FAF6EE'];

function hexToNormRgb(hex: string): RGBColor {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 0.77, g: 0.61, b: 0.26 };
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

/**
 * Adapted React Bits SplashCursor WebGL fluid ripple & trail layer.
 * Uses restrained wedding palette colors (emerald, soft maroon, champagne gold, ivory),
 * low/medium resolution presets suitable for integrated GPUs, idle-sleep throttling,
 * pointer-events: none layering, and graceful fallback when WebGL2/half-float or motion isn't suitable.
 */
export const SplashCursor: React.FC<SplashCursorProps> = ({
  colors = DEFAULT_WEDDING_COLORS,
  rainbow = false,
  colorSpeed = 0.42,
  intensity = 0.42,
  size = 0.78,
  force = 0.72,
  swirl = 2.1,
  trail = 0.78,
  momentum = 0.85,
  shading = 0.65,
  glow = 0.18,
  quality = 'low',
  clickSplash = true,
  intro = false,
  contained = false,
  theme = 'dark',
  zIndex = 3,
  className = '',
  style,
  enabled = true,
  onWebGLFallback,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    if (typeof window === 'undefined' || !window.matchMedia) {
      onWebGLFallback?.();
      return;
    }

    const fineMq = window.matchMedia('(any-pointer: fine)');
    if (!fineMq.matches || window.innerWidth < 900) {
      onWebGLFallback?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const qualityMap = {
      low: { simRes: 64, dyeRes: 384, pressureIters: 8, maxDpr: 1 },
      medium: { simRes: 96, dyeRes: 512, pressureIters: 12, maxDpr: 1.25 },
      high: { simRes: 128, dyeRes: 768, pressureIters: 18, maxDpr: 1.5 },
    } as const;
    const preset = qualityMap[quality];

    const glParams: WebGLContextAttributes = {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      preserveDrawingBuffer: false,
      powerPreference: 'default',
    };

    const gl = canvas.getContext('webgl2', glParams);
    if (!gl) {
      onWebGLFallback?.();
      return;
    }

    const extColorBufferFloat = gl.getExtension('EXT_color_buffer_float');
    const linearExt = gl.getExtension('OES_texture_half_float_linear') || gl.getExtension('OES_texture_float_linear');
    const texType = gl.HALF_FLOAT;
    const rgbaFmt = { internalFormat: gl.RGBA16F, format: gl.RGBA };
    const rgFmt = { internalFormat: gl.RG16F, format: gl.RG };
    const rFmt = { internalFormat: gl.R16F, format: gl.RED };

    const checkFboSupport = (): boolean => {
      if (!extColorBufferFloat) return false;
      const tex = gl.createTexture();
      const fbo = gl.createFramebuffer();
      if (!tex || !fbo) return false;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, rgbaFmt.internalFormat, 4, 4, 0, rgbaFmt.format, texType, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.deleteTexture(tex);
      gl.deleteFramebuffer(fbo);
      return ok;
    };

    if (!checkFboSupport()) {
      onWebGLFallback?.();
      return;
    }

    let disposed = false;
    let rafId = 0;

    const palette = (colors.length > 0 ? colors : DEFAULT_WEDDING_COLORS).map(hexToNormRgb);
    const filtering = linearExt ? gl.LINEAR : gl.NEAREST;

    const compileShader = (type: number, source: string): WebGLShader | null => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const createProgram = (vsSrc: string, fsSrc: string) => {
      const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
      const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return null;
      const prog = gl.createProgram();
      if (!prog) return null;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        return null;
      }
      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(prog, i);
        if (info) uniforms[info.name] = gl.getUniformLocation(prog, info.name);
      }
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return { prog, uniforms };
    };

    const BASE_VS = `#version 300 es
      precision highp float;
      layout(location = 0) in vec2 aPosition;
      out vec2 vUv;
      out vec2 vL;
      out vec2 vR;
      out vec2 vT;
      out vec2 vB;
      uniform vec2 texelSize;
      void main() {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const CLEAR_FS = `#version 300 es
      precision mediump float;
      in vec2 vUv;
      out vec4 fragColor;
      uniform sampler2D uTexture;
      uniform float value;
      void main() { fragColor = value * texture(uTexture, vUv); }
    `;

    const SPLAT_FS = `#version 300 es
      precision highp float;
      in vec2 vUv;
      out vec4 fragColor;
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;
      void main() {
        vec2 p = vUv - point;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture(uTarget, vUv).xyz;
        fragColor = vec4(base + splat, 1.0);
      }
    `;

    const ADVECT_FS = `#version 300 es
      precision highp float;
      in vec2 vUv;
      out vec4 fragColor;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform float dt;
      uniform float dissipation;
      void main() {
        vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
        vec4 result = texture(uSource, coord);
        float decay = 1.0 + dissipation * dt;
        fragColor = result / decay;
      }
    `;

    const DIVERGENCE_FS = `#version 300 es
      precision mediump float;
      in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB;
      out vec4 fragColor;
      uniform sampler2D uVelocity;
      void main() {
        float L = texture(uVelocity, vL).x;
        float R = texture(uVelocity, vR).x;
        float T = texture(uVelocity, vT).y;
        float B = texture(uVelocity, vB).y;
        vec2 C = texture(uVelocity, vUv).xy;
        if (vL.x < 0.0) L = -C.x;
        if (vR.x > 1.0) R = -C.x;
        if (vT.y > 1.0) T = -C.y;
        if (vB.y < 0.0) B = -C.y;
        float div = 0.5 * (R - L + T - B);
        fragColor = vec4(div, 0.0, 0.0, 1.0);
      }
    `;

    const CURL_FS = `#version 300 es
      precision mediump float;
      in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB;
      out vec4 fragColor;
      uniform sampler2D uVelocity;
      void main() {
        float L = texture(uVelocity, vL).y;
        float R = texture(uVelocity, vR).y;
        float T = texture(uVelocity, vT).x;
        float B = texture(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        fragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }
    `;

    const VORTICITY_FS = `#version 300 es
      precision highp float;
      in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB;
      out vec4 fragColor;
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;
      void main() {
        float L = texture(uCurl, vL).x;
        float R = texture(uCurl, vR).x;
        float T = texture(uCurl, vT).x;
        float B = texture(uCurl, vB).x;
        float C = texture(uCurl, vUv).x;
        vec2 f = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        f /= length(f) + 0.0001;
        f *= curl * C;
        f.y *= -1.0;
        vec2 vel = texture(uVelocity, vUv).xy + f * dt;
        fragColor = vec4(clamp(vel, -1000.0, 1000.0), 0.0, 1.0);
      }
    `;

    const PRESSURE_FS = `#version 300 es
      precision mediump float;
      in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB;
      out vec4 fragColor;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;
      void main() {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        float div = texture(uDivergence, vUv).x;
        fragColor = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
      }
    `;

    const GRADIENT_SUBTRACT_FS = `#version 300 es
      precision mediump float;
      in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB;
      out vec4 fragColor;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;
      void main() {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        vec2 vel = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
        fragColor = vec4(vel, 0.0, 1.0);
      }
    `;

    const DISPLAY_FS = `#version 300 es
      precision highp float;
      in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB;
      out vec4 fragColor;
      uniform sampler2D uTexture;
      uniform float shadingStrength;
      uniform float glowStrength;
      uniform float alphaScale;
      uniform float isLightTheme;
      void main() {
        vec3 c = texture(uTexture, vUv).rgb;
        if (shadingStrength > 0.01) {
          float lc = length(texture(uTexture, vL).rgb);
          float rc = length(texture(uTexture, vR).rgb);
          float tc = length(texture(uTexture, vT).rgb);
          float bc = length(texture(uTexture, vB).rgb);
          vec3 n = normalize(vec3(rc - lc, tc - bc, 0.14));
          float diff = clamp(dot(n, normalize(vec3(0.25, 0.35, 1.0))) + 0.65, 0.72, 1.2);
          c *= mix(1.0, diff, shadingStrength);
        }
        float mag = max(c.r, max(c.g, c.b));
        c += c * mag * glowStrength;
        float a = clamp(mag * alphaScale, 0.0, isLightTheme > 0.5 ? 0.32 : 0.42);
        fragColor = vec4(c, a);
      }
    `;

    const clearProg = createProgram(BASE_VS, CLEAR_FS);
    const splatProg = createProgram(BASE_VS, SPLAT_FS);
    const advectProg = createProgram(BASE_VS, ADVECT_FS);
    const divProg = createProgram(BASE_VS, DIVERGENCE_FS);
    const curlProg = createProgram(BASE_VS, CURL_FS);
    const vortProg = createProgram(BASE_VS, VORTICITY_FS);
    const pressProg = createProgram(BASE_VS, PRESSURE_FS);
    const gradProg = createProgram(BASE_VS, GRADIENT_SUBTRACT_FS);
    const dispProg = createProgram(BASE_VS, DISPLAY_FS);

    if (
      !clearProg ||
      !splatProg ||
      !advectProg ||
      !divProg ||
      !curlProg ||
      !vortProg ||
      !pressProg ||
      !gradProg ||
      !dispProg
    ) {
      onWebGLFallback?.();
      return;
    }

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    type FBO = {
      texture: WebGLTexture;
      fbo: WebGLFramebuffer;
      width: number;
      height: number;
      texelSizeX: number;
      texelSizeY: number;
      attach: (id: number) => number;
    };

    const createFBO = (w: number, h: number, intFmt: number, fmt: number, filter: number): FBO => {
      gl.activeTexture(gl.TEXTURE0);
      const texture = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, intFmt, w, h, 0, fmt, texType, null);
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return {
        texture,
        fbo,
        width: w,
        height: h,
        texelSizeX: 1 / w,
        texelSizeY: 1 / h,
        attach(id: number) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          return id;
        },
      };
    };

    const createDoubleFBO = (w: number, h: number, intFmt: number, fmt: number, filter: number) => {
      let fbo1 = createFBO(w, h, intFmt, fmt, filter);
      let fbo2 = createFBO(w, h, intFmt, fmt, filter);
      return {
        width: w,
        height: h,
        texelSizeX: fbo1.texelSizeX,
        texelSizeY: fbo1.texelSizeY,
        get read() {
          return fbo1;
        },
        get write() {
          return fbo2;
        },
        swap() {
          const tmp = fbo1;
          fbo1 = fbo2;
          fbo2 = tmp;
        },
      };
    };

    const getRes = (resolution: number) => {
      let aspectRatio = gl.drawingBufferWidth / Math.max(1, gl.drawingBufferHeight);
      if (aspectRatio < 1) aspectRatio = 1 / aspectRatio;
      const min = Math.round(resolution);
      const max = Math.round(resolution * aspectRatio);
      return gl.drawingBufferWidth > gl.drawingBufferHeight
        ? { width: max, height: min }
        : { width: min, height: max };
    };

    const resizeCanvas = () => {
      const target = contained && canvas.parentElement ? canvas.parentElement : null;
      const dpr = Math.min(window.devicePixelRatio || 1, preset.maxDpr);
      const cssW = target ? target.clientWidth : window.innerWidth;
      const cssH = target ? target.clientHeight : window.innerHeight;
      const w = Math.max(1, Math.floor(cssW * dpr));
      const h = Math.max(1, Math.floor(cssH * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        return true;
      }
      return false;
    };

    resizeCanvas();
    const simSize = getRes(preset.simRes);
    const dyeSize = getRes(preset.dyeRes);

    let velocity = createDoubleFBO(simSize.width, simSize.height, rgFmt.internalFormat, rgFmt.format, filtering);
    let dye = createDoubleFBO(dyeSize.width, dyeSize.height, rgbaFmt.internalFormat, rgbaFmt.format, filtering);
    const divergence = createFBO(simSize.width, simSize.height, rFmt.internalFormat, rFmt.format, gl.NEAREST);
    const curl = createFBO(simSize.width, simSize.height, rFmt.internalFormat, rFmt.format, gl.NEAREST);
    const pressure = createDoubleFBO(simSize.width, simSize.height, rFmt.internalFormat, rFmt.format, gl.NEAREST);

    const blit = (target: FBO | null, clear = false) => {
      if (!target) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      } else {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      }
      if (clear) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const pickColor = (idxOffset: number): RGBColor => {
      if (rainbow) {
        const h = ((performance.now() * 0.00025 * Math.max(0.2, colorSpeed) + idxOffset * 0.17) % 1 + 1) % 1;
        const i = Math.floor(h * 6);
        const f = h * 6 - i;
        const q = 1 - f;
        switch (i % 6) {
          case 0: return { r: 0.78, g: f * 0.7, b: 0.25 };
          case 1: return { r: q * 0.78, g: 0.7, b: 0.25 };
          case 2: return { r: 0.12, g: 0.45, b: 0.35 };
          case 3: return { r: 0.42, g: 0.1, b: 0.17 };
          default: return { r: 0.91, g: 0.82, b: 0.65 };
        }
      }
      const step = Math.floor(performance.now() * 0.0012 * Math.max(0.15, colorSpeed) + idxOffset) % palette.length;
      const base = palette[(step + palette.length) % palette.length];
      return {
        r: base.r * intensity,
        g: base.g * intensity,
        b: base.b * intensity,
      };
    };

    const splat = (x: number, y: number, dx: number, dy: number, col: RGBColor, radiusScale = 1) => {
      const aspectRatio = canvas.width / Math.max(1, canvas.height);
      const radius = (0.0016 * size * radiusScale) / Math.max(aspectRatio > 1 ? 1 : aspectRatio, 0.7);

      gl.useProgram(splatProg.prog);
      gl.uniform1i(splatProg.uniforms.uTarget, velocity.read.attach(0));
      gl.uniform1f(splatProg.uniforms.aspectRatio, aspectRatio);
      gl.uniform2f(splatProg.uniforms.point, x, y);
      gl.uniform3f(splatProg.uniforms.color, dx * force, dy * force, 0);
      gl.uniform1f(splatProg.uniforms.radius, radius);
      blit(velocity.write);
      velocity.swap();

      gl.uniform1i(splatProg.uniforms.uTarget, dye.read.attach(0));
      gl.uniform3f(splatProg.uniforms.color, col.r, col.g, col.b);
      blit(dye.write);
      dye.swap();
    };

    let lastActivity = performance.now();
    let activePointerX = -1;
    let activePointerY = -1;
    let strokeIndex = 0;

    const wake = () => {
      lastActivity = performance.now();
      if (!rafId && !disposed && !document.hidden) {
        lastTick = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    const toNormCoords = (clientX: number, clientY: number) => {
      const rect = contained && canvas.parentElement
        ? canvas.parentElement.getBoundingClientRect()
        : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
      return {
        x: (clientX - rect.left) / Math.max(1, rect.width),
        y: 1 - (clientY - rect.top) / Math.max(1, rect.height),
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('dialog[open]')) return;

      const { x, y } = toNormCoords(e.clientX, e.clientY);
      if (activePointerX < 0) {
        activePointerX = x;
        activePointerY = y;
        return;
      }
      const dx = (x - activePointerX) * 4200;
      const dy = (y - activePointerY) * 4200;
      activePointerX = x;
      activePointerY = y;
      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) return;

      strokeIndex += 1;
      splat(x, y, dx, dy, pickColor(strokeIndex), 0.72);
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!clickSplash || (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen')) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('dialog[open]')) return;

      const { x, y } = toNormCoords(e.clientX, e.clientY);
      const burstCol = pickColor(strokeIndex + 1);
      const angle = Math.random() * Math.PI * 2;
      splat(
        x,
        y,
        Math.cos(angle) * 280,
        Math.sin(angle) * 280,
        { r: burstCol.r * 1.15, g: burstCol.g * 1.15, b: burstCol.b * 1.15 },
        1.15,
      );
      wake();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      disposed = true;
      cancelAnimationFrame(rafId);
      onWebGLFallback?.();
    };

    let lastTick = performance.now();
    const velDissipation = 1.9 / Math.max(0.3, momentum);
    const dyeDissipation = 2.6 / Math.max(0.35, trail);

    const loop = (now: number) => {
      if (disposed) return;
      if (document.hidden || now - lastActivity > 3400) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.016, Math.max(0.004, (now - lastTick) / 1000));
      lastTick = now;
      resizeCanvas();

      gl.disable(gl.BLEND);

      // Curl
      gl.useProgram(curlProg.prog);
      gl.uniform2f(curlProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(curlProg.uniforms.uVelocity, velocity.read.attach(0));
      blit(curl);

      // Vorticity confinement
      gl.useProgram(vortProg.prog);
      gl.uniform2f(vortProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(vortProg.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(vortProg.uniforms.uCurl, curl.attach(1));
      gl.uniform1f(vortProg.uniforms.curl, swirl * 8);
      gl.uniform1f(vortProg.uniforms.dt, dt);
      blit(velocity.write);
      velocity.swap();

      // Divergence
      gl.useProgram(divProg.prog);
      gl.uniform2f(divProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(divProg.uniforms.uVelocity, velocity.read.attach(0));
      blit(divergence);

      // Clear pressure
      gl.useProgram(clearProg.prog);
      gl.uniform1i(clearProg.uniforms.uTexture, pressure.read.attach(0));
      gl.uniform1f(clearProg.uniforms.value, 0.8);
      blit(pressure.write);
      pressure.swap();

      // Pressure Poisson solve
      gl.useProgram(pressProg.prog);
      gl.uniform2f(pressProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(pressProg.uniforms.uDivergence, divergence.attach(0));
      for (let i = 0; i < preset.pressureIters; i++) {
        gl.uniform1i(pressProg.uniforms.uPressure, pressure.read.attach(1));
        blit(pressure.write);
        pressure.swap();
      }

      // Gradient subtract
      gl.useProgram(gradProg.prog);
      gl.uniform2f(gradProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(gradProg.uniforms.uPressure, pressure.read.attach(0));
      gl.uniform1i(gradProg.uniforms.uVelocity, velocity.read.attach(1));
      blit(velocity.write);
      velocity.swap();

      // Advect velocity
      gl.useProgram(advectProg.prog);
      gl.uniform2f(advectProg.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(advectProg.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(advectProg.uniforms.uSource, velocity.read.attach(0));
      gl.uniform1f(advectProg.uniforms.dt, dt);
      gl.uniform1f(advectProg.uniforms.dissipation, velDissipation);
      blit(velocity.write);
      velocity.swap();

      // Advect dye
      gl.uniform2f(advectProg.uniforms.texelSize, dye.texelSizeX, dye.texelSizeY);
      gl.uniform1i(advectProg.uniforms.uVelocity, velocity.read.attach(0));
      gl.uniform1i(advectProg.uniforms.uSource, dye.read.attach(1));
      gl.uniform1f(advectProg.uniforms.dissipation, dyeDissipation);
      blit(dye.write);
      dye.swap();

      // Display pass
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(dispProg.prog);
      gl.uniform2f(dispProg.uniforms.texelSize, dye.texelSizeX, dye.texelSizeY);
      gl.uniform1i(dispProg.uniforms.uTexture, dye.read.attach(0));
      gl.uniform1f(dispProg.uniforms.shadingStrength, shading);
      gl.uniform1f(dispProg.uniforms.glowStrength, glow);
      gl.uniform1f(dispProg.uniforms.alphaScale, theme === 'light' ? 0.55 : 0.72);
      gl.uniform1f(dispProg.uniforms.isLightTheme, theme === 'light' ? 1 : 0);
      blit(null, true);

      rafId = requestAnimationFrame(loop);
    };

    if (intro) {
      splat(0.5, 0.5, 160, 80, palette[2], 0.9);
      wake();
    }

    canvas.addEventListener('webglcontextlost', onContextLost);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const onVisibility = () => {
      if (!document.hidden && !disposed) wake();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [
    clickSplash,
    colorSpeed,
    colors,
    contained,
    enabled,
    force,
    glow,
    intensity,
    intro,
    momentum,
    onWebGLFallback,
    quality,
    rainbow,
    shading,
    size,
    swirl,
    theme,
    trail,
  ]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`splash-cursor-canvas ${className}`}
      style={{
        position: contained ? 'absolute' : 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex,
        ...style,
      }}
    />
  );
};
