import { useEffect, useRef, useState } from 'react'
import { backgroundConfig as cfg } from '../../lib/config'
import { onFrame, frameSubscriberCount } from '../../lib/frame'
import { getPointer, pointerAllowed, pointerRefCount, retainPointer } from '../../lib/pointer'

/**
 * Fundo vivo: UM canvas WebGL2 que resolve, num só fragment shader, gradiente, luz difusa,
 * linhas de profundidade e grão, todos derivados do mesmo campo de ruído (fbm 3D com o tempo
 * como 3ª dimensão e domain warping). O tempo é monotônico: sem reset, sem ciclo.
 *
 * Camadas (ver o bloco "Hierarquia de camadas" em index.css): este elemento é fixo, no
 * nível mais baixo, sem eventos de ponteiro. O conteúdo vive acima, em .app-layer.
 * O teto de luminância é aplicado no fim do shader, depois de todas as camadas.
 *
 * Sem WebGL2 (ou com o contexto perdido) sobra o gradiente CSS escuro de .backdrop.
 */

const VERT = `#version 300 es
void main() {
  // triângulo único que cobre a tela, sem buffers
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAG = `#version 300 es
precision highp float;
precision highp int;

uniform vec2  u_res;      // px do canvas
uniform float u_t;        // tempo monotônico (unidades de ruído)
uniform vec2  u_mouse;    // 0..1, y para cima
uniform float u_mInf;     // influência do cursor 0..1 (já escalada pela velocidade)
uniform vec2  u_mDir;     // direção suavizada do movimento
uniform float u_mRad;     // raio (fração do menor lado)
uniform float u_mStr;     // força do deslocamento
uniform float u_scroll;   // 0..1
uniform vec2  u_light;    // posição da luz difusa, 0..1, y para cima
uniform float u_cap;      // teto de luminância relativa
uniform float u_grain;    // amplitude do grão
uniform float u_grainMod; // modulação do grão por ruído de baixa frequência
uniform uint  u_seed;     // semente do grão (muda em ~fps)
uniform float u_lineDensity;
uniform float u_lineAlpha;
uniform float u_lineW;    // px
uniform int   u_oct;

out vec4 outColor;

// ---------- ruído de valor 3D (hash inteiro PCG, domínio público) ----------
uint pcg(uint v) {
  uint s = v * 747796405u + 2891336053u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
float h3(vec3 i) {
  return fract(sin(dot(i, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}
float vnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); // quíntica: derivadas contínuas
  float n000 = h3(i),                  n100 = h3(i + vec3(1,0,0));
  float n010 = h3(i + vec3(0,1,0)),    n110 = h3(i + vec3(1,1,0));
  float n001 = h3(i + vec3(0,0,1)),    n101 = h3(i + vec3(1,0,1));
  float n011 = h3(i + vec3(0,1,1)),    n111 = h3(i + vec3(1,1,1));
  return mix(mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
             mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y), f.z);
}
float fbm(vec3 p, int oct) {
  float a = 0.5, s = 0.0, n = 0.0;
  for (int i = 0; i < 4; i++) {
    if (i >= oct) break;
    s += a * vnoise(p);
    n += a;
    p = p * 2.03 + vec3(17.1, 9.7, 3.3);
    a *= 0.5;
  }
  return s / n;
}

float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / u_res;                 // 0..1, y para cima
  float aspect = u_res.x / u_res.y;
  vec2 uvA = vec2(uv.x * aspect, uv.y);   // proporcional

  // ---------- cursor: deslocamento local do campo ----------
  vec2 mA = vec2(u_mouse.x * aspect, u_mouse.y);
  vec2 d = uvA - mA;
  float rad = max(u_mRad * min(aspect, 1.0), 1e-3);
  float fall = exp(-dot(d, d) / (rad * rad));          // queda suave por distância
  float push = fall * u_mInf;
  vec2 disp = (d * 0.9 + u_mDir * 0.35) * push * u_mStr;

  // ---------- campo: três velocidades (parallax de movimento) ----------
  float t = u_t;
  vec2 q = uvA * 1.15 + vec2(0.0, u_scroll * 0.9) - disp;
  q += vec2(0.011, 0.007) * t;                          // deriva lenta
  vec3 pw = vec3(q * 0.85, t * 0.55);
  vec2 warp = vec2(fbm(pw, 2), fbm(pw + vec3(5.2, 1.3, 2.7), 2)) - 0.5;
  float f0 = fbm(vec3(q + warp * 1.25, t * 0.9), u_oct);
  float f = f0;                       // regiões densas
  float b = fbm(vec3(q * 0.7 + warp * 0.8 + vec2(9.0, 3.0), t * 0.6), 2);     // 2ª camada
  // o fbm concentra os valores perto de 0.5: estica o contraste para as regiões ocuparem a tela
  f = clamp((f - 0.5) * 1.9 + 0.5, 0.0, 1.0);
  b = clamp((b - 0.5) * 1.9 + 0.5, 0.0, 1.0);

  // ---------- gradiente (paleta do VII) ----------
  vec3 ink     = vec3(0.012, 0.008, 0.024);   // #030206
  vec3 bordo   = vec3(0.412, 0.008, 0.118);   // #69021E
  vec3 wine    = vec3(0.667, 0.008, 0.208);   // #AA0235
  vec3 navy    = vec3(0.008, 0.071, 0.200);   // #021233
  vec3 magenta = vec3(0.443, 0.027, 0.333);   // #710755

  float lg = exp(-dot(uv - u_light, uv - u_light) * 3.2);   // luz difusa, ampla
  vec3 col = ink;
  col = mix(col, navy,    smoothstep(0.48, 0.85, b) * (1.0 - uv.y * 0.5) * 0.6);
  col = mix(col, bordo,   smoothstep(0.36, 0.78, f) * 0.85);
  col = mix(col, magenta, smoothstep(0.50, 0.85, b) * smoothstep(0.42, 0.8, f) * 0.5);
  col = mix(col, wine,    smoothstep(0.62, 0.9, f) * (0.2 + 0.6 * lg) * 0.5);
  col += vec3(1.0, 0.90, 0.93) * lg * 0.045;              // branco só como luz pontual e difusa
  col *= 1.0 + 0.10 * push;                                // cursor ilumina de leve (o teto vale depois)

  // vinheta
  vec2 vc = (uv - 0.5) * vec2(1.15, 1.0);
  col *= mix(1.0, 0.5, smoothstep(0.45, 1.05, length(vc)));

  // ---------- linhas de profundidade (curvas de nível do MESMO campo) ----------
  float s = f0 * u_lineDensity;   // as linhas são curvas de nível do mesmo campo f
  float fw = max(fwidth(s), 1e-4);
  float pxDist = abs(fract(s - 0.5) - 0.5) / fw;           // distância à linha em px
  float lineA = 1.0 - smoothstep(0.5 * u_lineW, 0.5 * u_lineW + 1.0, pxDist);
  float lineMask = smoothstep(0.30, 0.70, b);
  lineMask = clamp(lineMask * (1.0 + 0.45 * push), 0.0, 1.0);
  vec3 lineCol = mix(vec3(1.0, 0.55, 0.68), vec3(1.0), 0.3);
  col += lineCol * lineA * lineMask * u_lineAlpha * (0.5 + lg);

  // ---------- grão: alta frequência, baixa amplitude, modulado em baixa frequência ----------
  uvec2 px = uvec2(frag);
  uint hh = pcg(px.x + pcg(px.y + pcg(u_seed)));
  uint h2 = pcg(hh ^ 0x9E3779B9u);
  float tri = (float(hh) + float(h2)) * (1.0 / 4294967295.0) - 1.0;   // triangular, média 0
  float gm = mix(1.0, b * 1.6 + 0.2, u_grainMod);
  float gAmp = u_grain * gm * (1.0 + 0.5 * push);
  col += tri * gAmp * vec3(1.0, 0.97, 0.98);

  // ---------- teto de luminância (suave, depois de todas as camadas) ----------
  vec3 lin = pow(max(col, 0.0), vec3(2.2));
  float L = max(lum(lin), 1e-6);
  float Lc = L / pow(1.0 + pow(L / u_cap, 4.0), 0.25);   // → u_cap, sem quina
  lin *= Lc / L;
  outColor = vec4(pow(lin, vec3(1.0 / 2.2)), 1.0);
}`

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)
  if (!sh) throw new Error('createShader falhou')
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh)
    gl.deleteShader(sh)
    throw new Error(`shader: ${log}`)
  }
  return sh
}

const UNIFORMS = [
  'u_res', 'u_t', 'u_mouse', 'u_mInf', 'u_mDir', 'u_mRad', 'u_mStr', 'u_scroll', 'u_light', 'u_cap',
  'u_grain', 'u_grainMod', 'u_seed', 'u_lineDensity', 'u_lineAlpha', 'u_lineW', 'u_oct',
]

export function Backdrop() {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // O WebGL só começa depois do primeiro quadro e quando o navegador está ocioso:
  // o texto aparece primeiro, o shader (compilação + 1º desenho) fica fora do caminho crítico.
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    const arm = () => setArmed(true)
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(arm, { timeout: 900 })
      return () => w.cancelIdleCallback?.(id)
    }
    const id = window.setTimeout(arm, 400)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const root = rootRef.current
    if (!armed || !canvas || !root) return

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    })
    if (!gl) {
      root.dataset.gl = 'off' // fica o gradiente CSS
      return
    }

    const mqMobile = window.matchMedia('(max-width: 767px)')
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const q = cfg.quality
    const dprCap = () => (mqMobile.matches ? q.dprCapMobile : q.dprCapDesktop)
    const targetFps = () => (mqMobile.matches ? q.fpsMobile : q.fpsDesktop)

    let program: WebGLProgram | null = null
    let vs: WebGLShader | null = null
    let fs: WebGLShader | null = null
    let vao: WebGLVertexArrayObject | null = null
    let u: Record<string, WebGLUniformLocation | null> = {}
    let lost = false
    let visible = true
    let ready = false
    let level = mqMobile.matches ? q.mobileStartLevel : 0
    let w = 2
    let h = 2
    let time = 40 // ponto de partida arbitrário do campo; só cresce
    let acc = 0
    let seedT = 0
    let slowCount = 0
    let mInf = 0
    let mx = 0.5
    let my = 0.5
    let mdx = 0
    let mdy = 0
    let scrollMax = 1
    let remeasure = 0

    const build = () => {
      vs = compile(gl, gl.VERTEX_SHADER, VERT)
      fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
      program = gl.createProgram()
      if (!program) throw new Error('createProgram falhou')
      gl.attachShader(program, vs)
      gl.attachShader(program, fs)
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`link: ${gl.getProgramInfoLog(program)}`)
      vao = gl.createVertexArray()
      gl.bindVertexArray(vao)
      gl.useProgram(program)
      u = {}
      for (const n of UNIFORMS) u[n] = gl.getUniformLocation(program, n)
    }

    const destroy = () => {
      if (program) gl.deleteProgram(program)
      if (vs) gl.deleteShader(vs)
      if (fs) gl.deleteShader(fs)
      if (vao) gl.deleteVertexArray(vao)
      program = vs = fs = vao = null
    }

    const resize = () => {
      const cssW = root.clientWidth || window.innerWidth
      const cssH = root.clientHeight || window.innerHeight
      const s = Math.min(window.devicePixelRatio || 1, dprCap()) * q.scales[level]
      w = Math.max(2, Math.round(cssW * s))
      h = Math.max(2, Math.round(cssH * s))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    }

    const scrollP = () => Math.min(1, Math.max(0, window.scrollY / scrollMax))

    const draw = (t: number, scroll: number, seed: number) => {
      if (!program || lost) return
      gl.uniform2f(u.u_res, w, h)
      gl.uniform1f(u.u_t, t)
      gl.uniform2f(u.u_mouse, mx, 1 - my)
      gl.uniform1f(u.u_mInf, mInf)
      gl.uniform2f(u.u_mDir, mdx, -mdy)
      gl.uniform1f(u.u_mRad, cfg.cursor.radius)
      gl.uniform1f(u.u_mStr, cfg.cursor.strength)
      gl.uniform1f(u.u_scroll, scroll)
      gl.uniform2f(u.u_light, 0.7 - scroll * 0.42, 1 - (0.3 + scroll * 0.38))
      gl.uniform1f(u.u_cap, cfg.luminanceCap)
      gl.uniform1f(u.u_grain, cfg.grain.amplitude)
      gl.uniform1f(u.u_grainMod, cfg.grain.modulation)
      gl.uniform1ui(u.u_seed, seed >>> 0)
      gl.uniform1f(u.u_lineDensity, cfg.lines.density)
      gl.uniform1f(u.u_lineAlpha, cfg.lines.alpha)
      gl.uniform1f(u.u_lineW, Math.max(0.9, cfg.lines.widthPx * (w / (root.clientWidth || w))))
      gl.uniform1i(u.u_oct, q.octaves[level])
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!ready) {
        ready = true
        root.dataset.gl = 'on'
      }
    }

    /** Quadro estático (reduced-motion): tempo fixo, sem cursor. */
    const drawStatic = () => {
      mInf = 0
      draw(47, scrollP(), 12345)
    }

    const frame = (dt: number) => {
      if (lost || !program || mqReduced.matches) return
      if (document.hidden || !visible) return

      // cursor: influência = velocidade suavizada (com teto); decai exponencialmente ao parar
      const ptr = getPointer()
      let target = 0
      if (ptr.active && pointerAllowed()) {
        target = Math.min(ptr.speed / cfg.cursor.velocityRef, 1)
        mx = ptr.snx
        my = ptr.sny
        const sp = Math.max(ptr.speed, 1e-4)
        mdx += (Math.max(-1, Math.min(1, ptr.vx / sp)) - mdx) * 0.1
        mdy += (Math.max(-1, Math.min(1, ptr.vy / sp)) - mdy) * 0.1
      }
      const up = 1 - Math.exp(-dt / 0.12)
      const down = 1 - Math.exp(-dt / cfg.cursor.decayTau)
      mInf += (target - mInf) * (target > mInf ? up : down)

      // limita a taxa de desenho; o tempo avança com o dt real (limitado): sem saltos
      acc += dt
      const step = 1 / targetFps()
      if (acc < step - 0.002) return
      const used = Math.min(acc, 0.05)
      const interval = acc
      acc = 0
      time += used * cfg.speed
      seedT += used
      remeasure += used
      if (remeasure > 1) {
        remeasure = 0
        scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      }
      draw(time, scrollP(), Math.floor(seedT * cfg.grain.fps))

      // qualidade adaptativa: intervalo entre desenhos acima do esperado, de forma consistente
      if (interval > step * q.slowFactor) slowCount++
      else slowCount = Math.max(0, slowCount - 2)
      if (slowCount > q.slowFrames && level < q.scales.length - 1) {
        level++
        slowCount = 0
        resize()
      }
    }

    const init = () => {
      try {
        build()
        resize()
        lost = false
        if (mqReduced.matches) drawStatic()
        else draw(time, scrollP(), 1)
      } catch {
        root.dataset.gl = 'off'
        lost = true
        destroy()
      }
    }
    init()

    const onLost = (e: Event) => {
      e.preventDefault()
      lost = true
      ready = false
      root.dataset.gl = 'off'
    }
    const onRestored = () => {
      destroy()
      init()
    }
    const onResize = () => {
      if (lost) return
      resize()
      if (mqReduced.matches) drawStatic()
    }
    const onReducedChange = () => {
      if (!lost && mqReduced.matches) drawStatic()
    }
    const onVisibility = () => {
      acc = 0 // retoma sem salto; o dt também é limitado em frame.ts
    }

    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)
    window.addEventListener('resize', onResize, { passive: true })
    mqReduced.addEventListener('change', onReducedChange)
    mqMobile.addEventListener('change', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      if (visible) acc = 0
    })
    io.observe(canvas)
    const releasePointer = retainPointer()
    const offFrame = onFrame(frame, 20)

    if (import.meta.env.DEV) {
      ;(window as unknown as Record<string, unknown>).__viiDebug = {
        frameSubs: frameSubscriberCount,
        pointerRefs: pointerRefCount,
        info: () => ({ w, h, level, time, mInf, lost, ready, ptr: { ...getPointer() } }),
        // monta/desmonta o fundo várias vezes num nó temporário (teste de vazamento, só em dev)
        leakTest: async (n: number) => {
          const { createRoot } = await import('react-dom/client')
          const before = { subs: frameSubscriberCount(), ptr: pointerRefCount() }
          for (let i = 0; i < n; i++) {
            const host = document.createElement('div')
            document.body.appendChild(host)
            const root = createRoot(host)
            root.render(<Backdrop />)
            await new Promise((r) => setTimeout(r, 150))
            root.unmount()
            host.remove()
          }
          return { before, after: { subs: frameSubscriberCount(), ptr: pointerRefCount() } }
        },
      }
    }

    return () => {
      offFrame()
      releasePointer()
      io.disconnect()
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      window.removeEventListener('resize', onResize)
      mqReduced.removeEventListener('change', onReducedChange)
      mqMobile.removeEventListener('change', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      destroy()
    }
  }, [armed])

  return (
    <div ref={rootRef} aria-hidden="true" translate="no" className="backdrop" data-gl="off">
      <canvas ref={canvasRef} className="backdrop-canvas" />
    </div>
  )
}
