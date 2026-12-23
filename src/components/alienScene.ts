// The visualizer from The Unforgettable Sound (its web/visualizer.js), as it
// runs in the app, here on its own: the alien in the Tunnel, its head turning
// toward the cursor. No song plays on the website, so a made-up one does: a
// steady beat with a kick, snare and hi-hats, louder and quieter in turn. The
// app's menus, keys, other icons and the song's own colours are left out.
//
// How it draws (WebGL): the last picture is moved outward a little and faded,
// and the icon is poured in again, so everything it gives off streams away.

type Program = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null>; a: { p: number } }
type Frame = { tex: WebGLTexture; f: WebGLFramebuffer }
type Vec3 = [number, number, number]

const BANDS = 64
// Without the site's colour to go by: the app's own default blue.
const FALLBACK_TINT = '#b1f1cb'
// The made-up song's tempo.
const BPM = 76
// How long after coming into view it starts looking toward the cursor, in ms.
const FOLLOW_AFTER = 1500

// Starts it in the given element, filled by a canvas. Returns how to stop it, or
// null if this browser can't draw it.
export function startAlienVisualizer(root: HTMLElement, iconSrc: string): (() => void) | null {
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const canvas = document.createElement('canvas')
  canvas.className = 'alien-visualizer__canvas'
  let gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }) as WebGL2RenderingContext | null
  if (!gl) return null
  root.append(canvas)

  // ---------------------------------------------------------------- what's heard
  const A = {
    bands: new Float32Array(BANDS), want: new Float32Array(BANDS),
    at: 0, bass: 0, mid: 0, treb: 0, avg: 0.3, slow: 0.3, beat: 0, hit: 0, pos: -1, snare: 0, hat: 0, low: 0,
    pop: new Float32Array(BANDS), ray: new Float32Array(BANDS), energy: 0,
  }
  // What stands out right now. Every band is measured against its own last
  // second or so: `pop` is how far it's above that. A hit (drums, mostly): many
  // bands jump at once, more than they've been jumping lately.
  const N = { mu: new Float32Array(BANDS).fill(0.3), dev: new Float32Array(BANDS).fill(0.05), r: [0, 1, 2].map(() => new Float32Array(BANDS)), k: 0,
    m: 0.05, v: 0.004, armed: true, last: -1e9, hm: 0.05 }
  function hear(dt: number) {
    if (dt > 0.09) { N.k = 0; N.m = 0.08; N.v = 0.004; }      // the sound has just (re)started
    const now = performance.now(), a = Math.min(1, dt / 1.25), R = N.r[N.k % 3], old = N.r[(N.k + 1) % 3];      // old: two frames ago
    let flux = 0, low = 0, high = 0;
    for (let i = 0; i < BANDS; i++) {
      const w = A.want[i], x = (w - N.mu[i]) / (2.2 * N.dev[i] + 0.035);
      R[i] = Math.max(-1, Math.min(2, x));
      N.mu[i] += (w - N.mu[i]) * a;
      N.dev[i] += (Math.abs(w - N.mu[i]) - N.dev[i]) * a;
      const up = N.k > 2 ? Math.max(0, R[i] - old[i]) : 0;
      if (i > 0 && i < 60) flux += up / 59;
      if (i > 0 && i < 14) low += up / 13;
      if (i > 45 && i < 63) high += up / 17;
      const pop = Math.max(0, Math.min(1, x)) * Math.min(1, w * 5);
      if (pop > A.pop[i]) A.pop[i] = pop;
    }
    const thr = N.m + 1.9 * Math.sqrt(N.v) + 0.05;
    if (N.k > 20 && flux > thr && N.armed && now - N.last > 150) {
      N.last = now; N.armed = false;
      A.hit = Math.min(1.3, 0.6 + (flux - thr) / (thr + 0.05));
      A.beat = Math.max(A.beat, A.hit);
      A.snare = low < flux * 0.8 ? A.hit : A.snare;            // not much bass in it: a snare, a clap
    }
    if (flux < thr * 0.6) N.armed = true;
    N.m += (flux - N.m) * Math.min(1, dt / 1.33); N.v += ((flux - N.m) ** 2 - N.v) * Math.min(1, dt / 1.33);
    if (high > N.hm * 2.2 + 0.06) A.hat = 1;
    N.hm += (high - N.hm) * a;
    N.k++;
  }
  function listen(now: number, dt: number) {
    const live = now - A.at < 300;
    for (let i = 0; i < BANDS; i++) {
      const w = live ? A.want[i] : 0, v = A.bands[i];
      A.bands[i] = w > v ? v + (w - v) * Math.min(1, dt * 30) : v + (w - v) * Math.min(1, dt * 8);
    }
    const mean = (a: number, b: number) => { let t = 0; for (let i = a; i < b; i++) t += A.bands[i]; return t / (b - a); };
    const bass = mean(2, 14);
    A.slow += ((live ? mean(0, BANDS) : 0.3) - A.slow) * Math.min(1, dt * 0.25);      // the last few seconds' loudness
    A.mid = mean(18, 40); A.treb = mean(42, 62); A.energy = mean(0, BANDS);
    A.avg += (bass - A.avg) * Math.min(1, dt * 1.2);
    A.bass = bass;
    A.beat *= Math.exp(-dt * 6.5); A.snare *= Math.exp(-dt * 8); A.hat *= Math.exp(-dt * 13);
    let low = 0;
    for (let i = 0; i < BANDS; i++) {
      A.pop[i] *= Math.exp(-dt * 8.5);
      A.ray[i] = Math.min(1, 0.22 * A.bands[i] + 0.95 * A.pop[i]);
      if (i > 0 && i < 14) low += A.pop[i] / 13;
    }
    A.low = low;
    const hit = A.hit;
    A.hit = 0;
    return live ? hit : 0;
  }

  // The made-up song, as the app hears a real one: 64 levels, 60 times a second.
  // Slow and soft, like lo-fi: beats on the quarter notes (the kick), a snare
  // on two and four, swung hi-hats on the eighths; every eight bars it gets
  // quieter for two.
  const beatLength = 60 / BPM
  let songTime = 0
  const seeded = (i: number) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x) }
  function play(dt: number) {
    songTime += dt
    const t = songTime, beat = t / beatLength, i = Math.floor(beat), f = beat - i
    const bar = Math.floor(i / 4), quiet = bar % 8 >= 6 ? 0.55 : 1
    const kick = Math.exp(-f * beatLength * 9) * quiet
    const snare = i % 2 === 1 ? Math.exp(-f * beatLength * 7) * quiet : 0
    // Swung, lazily: the off-beat hat comes late.
    const e = beat % 1 < 0.6 ? (beat % 1) / 0.6 : (beat % 1 - 0.6) / 0.4
    const hat = Math.exp(-e * beatLength * 0.5 * 22) * (0.5 + 0.5 * seeded(Math.floor(beat * 2))) * quiet
    for (let k = 0; k < BANDS; k++) {
      const x = k / (BANDS - 1)
      const body = (0.3 - 0.18 * x) * (0.75 + 0.25 * Math.sin(t * 0.7 + k * 0.4)) * (0.65 + 0.35 * quiet)
      const wobble = 0.05 * (seeded(k * 131 + Math.floor(t * 20)) - 0.5)
      const low = kick * Math.max(0, 1 - x * 4.5) * 0.45
      const mid = snare * Math.exp(-((x - 0.42) ** 2) / 0.04) * 0.3 + snare * 0.06
      const high = hat * Math.max(0, (x - 0.66) * 2.6) * 0.2
      A.want[k] = Math.max(0, Math.min(1, body + wobble + low + mid + high))
    }
    A.pos = t
    hear(Math.min(0.1, dt))
    A.at = performance.now()
  }

  // ---------------------------------------------------------------- colours
  const P = { now: [[0.4, 0.6, 1], [0.7, 0.4, 1], [0.3, 0.9, 0.9]] as Vec3[], to: [] as Vec3[], spread: 1 }
  const hsv = (h: number, s: number, v: number) => [5, 3, 1].map((n) => { const k = (n + h * 6) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)) }) as Vec3
  const toHSV = ([r, g, b]: Vec3): Vec3 => {
    const mx = Math.max(r, g, b), ch = mx - Math.min(r, g, b)
    return [ch < 0.001 ? 0 : ((mx === r ? (g - b) / ch : mx === g ? (b - r) / ch + 2 : (r - g) / ch + 4) / 6 + 1) % 1, mx ? ch / mx : 0, mx]
  }
  // One colour as three close ones: itself, a lighter neighbour, a deeper neighbour.
  function shades(hex: string): Vec3[] {
    const m = hex.trim().match(/^#(..)(..)(..)$/)
    const [h, sat, v] = toHSV((m ? m.slice(1).map((x) => parseInt(x, 16) / 255) : [0, 0.53, 1]) as Vec3)
    return [hsv(h, sat, Math.max(0.9, v)), hsv((h + 0.045) % 1, sat * 0.72, 1), hsv((h + 0.955) % 1, Math.min(1, sat * 1.12), 0.82)]
  }
  // The site's green (--text), as the app's chosen colour: three close shades
  // that only wander a little.
  P.to = shades(getComputedStyle(root).getPropertyValue('--text') || FALLBACK_TINT)
  P.now = P.to.map((c) => [...c] as Vec3)
  P.spread = 0.3

  // ---------------------------------------------------------------- drawing
  let pr = {} as { warp: Program; show: Program; icon: Program; half: boolean; quad: WebGLBuffer }
  let fb: Frame[] = [], size = [0, 0], flip = 0
  const VS = `#version 300 es
    in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
  const WARP = `#version 300 es
    precision highp float; in vec2 v; out vec4 o;
    uniform sampler2D tex; uniform float t, dt, asp, bass, mid, treb, beat, hue, ox, oy, zoom;
    void main(){
      vec2 p = (v-.5)*vec2(asp,1.)/zoom-vec2(ox,oy); float r = length(p)+1e-4; float k = dt*60.;
      // into the distance, turning, with ripples from the middle
      p *= 1. - k*(.006 + .022*bass + .012*beat);
      float a = k*(.0035*sin(t*.21) + .006*mid*sin(t*.13+r*3.));
      p = mat2(cos(a),-sin(a),sin(a),cos(a))*p;
      p += (p/r)*k*.0014*sin(r*26.-t*4.)*(mid+.3*beat);
      vec2 uv = (p+vec2(ox,oy))*zoom/vec2(asp,1.)+.5;
      vec2 e = step(vec2(0.),uv)*step(uv,vec2(1.));
      vec3 c = texture(tex,uv).rgb*e.x*e.y;
      // the colour turns a little as it travels
      float h = hue*k, ch = cos(h), sh = sin(h);
      c = max(c*ch + cross(vec3(.57735),c)*sh + vec3(.57735)*dot(vec3(.57735),c)*(1.-ch), 0.);
      o = vec4(max(c*pow(.955,k)-.0007*k, 0.),1.);
    }`;
  const SHOW = `#version 300 es
    precision highp float; in vec2 v; out vec4 o;
    uniform sampler2D tex; uniform float asp;
    vec3 pic(vec2 at){ return texture(tex, clamp(at,0.,1.)).rgb; }
    vec3 tone(vec3 c){                     // bright parts level off, keeping their colour
      float m = max(max(c.r,c.g),c.b);
      c *= (1.-exp(-2.7*m))/max(m,1e-4);
      c *= 1.-.45*dot(v-.5,v-.5)*2.;
      return pow(c,vec3(.82));
    }
    void main(){
      vec3 c = pic(v);
      // a soft glow
      vec2 px = vec2(1./asp,1.)*.006; vec3 g = vec3(0.);
      for (int i=0;i<8;i++){ float a = float(i)*.785398; g += pic(v+px*vec2(cos(a),sin(a))); }
      c = tone(c+g*.045);
      o = vec4(c,1.);
    }`;
  // The icon as a body of the tunnel's own light. It's poured into the moving picture a little
  // every frame, never drawn on top, so it has no edge: it streams away as it's poured (part 0). Only
  // its eyes are cut out on the screen itself, sharp (part 1); they close as it melts.
  const ICON = `#version 300 es
    precision highp float; in vec2 v; out vec4 o;
    uniform sampler2D field; uniform float t, asp, zoom, rate, melt, size, live, beat, snare, hat; uniform float bands[64]; uniform vec3 ru, rv, rn; uniform vec2 off, gaze; uniform int part; uniform vec3 c0, c1, c2;
    float h(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
    float n(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
      return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                 mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
    vec3 col(float f){ f=fract(f)*3.; return f<1.?mix(c0,c1,f):f<2.?mix(c1,c2,f-1.):mix(c2,c0,f-2.); }
    void main(){
      // the point of the (tilted, shifted) head seen here
      vec3 cam = vec3(0.,0.,1.5), ray = vec3((v-.5)*vec2(asp,1.)/zoom,-1.5), ctr = vec3(off,0.);
      vec3 at3 = cam + ray*(dot(ctr-cam,rn)/min(dot(ray,rn),-.05)) - ctr;
      vec2 p = vec2(dot(at3,ru),dot(at3,rv));
      float S = .50*min(1.,asp)*size, r = length(p)+1e-4;     // the icon is half of S
      // the music around its rim: bass at the bottom, up both sides to the highs on top
      float at = abs(atan(p.x,-p.y))/3.14159265*63.; int bi = int(at);
      float B = mix(bands[min(bi,63)],bands[min(bi+1,63)],fract(at))*live;
      vec2 dir = p/r;
      // threads running outward, like the tunnel's streams (plain liquid in the very middle)
      float a = n(vec3(dir*6., log(r)*1.6-t*.9)), b = n(vec3(dir*15.+3.7, log(r)*2.4-t*1.5));
      float liquid = n(vec3(p*16.,t*.7));
      float thread = mix(liquid, a*.62+b*.38, smoothstep(.05,.20,r));
      // the whole shape sways like something wet
      vec2 sway = vec2(n(vec3(p*7.,t*.5)),n(vec3(p*7.+41.,t*.45)))-.5;
      vec2 q0 = (p + sway*S*(.028*(1.-.75*live)+.20*melt))/S+.5;
      // its rim runs out along the threads (the eyes don't)
      vec2 q = q0 - dir*((.011*(1.-.5*live)+.18*melt)*smoothstep(.35,.85,thread) + .016*B*B*thread);
      vec2 in01 = step(vec2(0.),q)*step(q,vec2(1.))*step(vec2(0.),q0)*step(q0,vec2(1.));
      if (in01.x*in01.y<.5) { o = vec4(0.); return; }
      if (part==1) {
        float e = texture(field,q0-gaze*.016).g + .13*smoothstep(.08,.9,melt)*(1.-.55*live) - live*.011*beat, w = max(fwidth(e)*.75, 1e-5);
        o = vec4(0.,0.,0., 1.-smoothstep(-w,w,e));
        return;
      }
      vec2 F = texture(field,q).rg;
      float soft = .007-.0035*live+.055*melt;
      float body = 1.-smoothstep(-soft,soft,F.r);
      // the colours in folds that well up and flow outward, catching the light like oil
      vec2 fold = vec2(n(vec3(p*5.,t*.34)), n(vec3(p*5.+17.,t*.29)))-.5;
      float wave = n(vec3((p+fold*.32)*6.5, t*.42));
      float turn = wave*1.15 + fold.x*.5 - log(r+.16)*.34 - t*.13 + (thread-.5)*.30*smoothstep(.03,.18,r) + B*.22;
      vec3 c = mix(col(turn), col(turn+.33+wave*.4), smoothstep(.45,.9,thread)*.55);
      float m1 = max(max(c.r,c.g),c.b), g1 = dot(c,vec3(.3333));
      c = max(mix(vec3(g1),c,1.28),0.)*(m1/max(max(max(c.r,c.g),c.b),1e-3));      // a bit more vivid
      vec3 lit = c*(.34+.36*live+(.62-.40*live)*thread*thread+.30*exp(-abs(F.r)*46.)+.35*live*exp(-abs(F.r+.006)*150.)) + vec3(.10)*pow(thread,4.);
      lit *= 1.+live*(.40*beat+.45*B*B*exp(-abs(F.r)*22.)) + .9*dot(p/S,gaze);      // lit from where it looks
      lit += vec3(.20)*snare;                                  // a snare flashes it
      float k = body;
      // right outside, the light thins out quickly, so the shape stays readable while it streams
      float thin = (.34+.58*live)*(1.-melt)*exp(-max(F.r,0.)*(15.-3.*live))*(1.-k);
      // rays shining out of its edge: the spectrum, each as long and bright as its part of the music jumps
      vec2 bx = smoothstep(vec2(0.),vec2(.10),min(q,1.-q));
      float out1 = max(F.r,0.), ray2 = .40+.60*smoothstep(.30,.85,thread);
      float spark = pow(n(vec3(dir*34.,t*5.+log(r)*9.)),5.)*hat*5.;
      vec3 ring = c*live*(1.-k)*bx.x*bx.y*(ray2*(.02+.66*B*B+.07*beat)*exp(-out1*(26.-20.*B)) + spark*exp(-out1*34.)*.6);
      o = vec4(lit*k*rate + ring*rate, (k+thin)*rate);         // premultiplied
    }`;

  function program(vs: string, fs: string): Program {
    const g = gl!
    const p = g.createProgram()
    for (const [type, text] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]] as const) {
      const s = g.createShader(type)!
      g.shaderSource(s, text); g.compileShader(s)
      if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(s) ?? 'shader')
      g.attachShader(p, s)
    }
    g.linkProgram(p)
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p) ?? 'program')
    const u: Program['u'] = {}
    for (let i = g.getProgramParameter(p, g.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = g.getActiveUniform(p, i)!.name; u[n] = g.getUniformLocation(p, n) }
    return { p, u, a: { p: g.getAttribLocation(p, 'p') } }
  }
  function setup() {
    const g = gl!
    const half = g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float')
    const quad = g.createBuffer()
    g.bindBuffer(g.ARRAY_BUFFER, quad)
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW)
    pr = { warp: program(VS, WARP), show: program(VS, SHOW), icon: program(VS, ICON), half: !!half, quad }
    size = [0, 0]; fb = []; I.texF = null
  }
  const lost = (e: Event) => { e.preventDefault(); gl = null }
  canvas.addEventListener('webglcontextlost', lost)
  function fit() {
    const g = gl!
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const w = Math.max(2, Math.round(root.clientWidth * dpr)), h = Math.max(2, Math.round(root.clientHeight * dpr))
    if (w === size[0] && h === size[1]) return
    size = [w, h]
    canvas.width = w; canvas.height = h
    for (const f of fb) { g.deleteTexture(f.tex); g.deleteFramebuffer(f.f) }
    fb = [0, 1].map(() => {
      const tex = g.createTexture(), f = g.createFramebuffer()
      g.bindTexture(g.TEXTURE_2D, tex)
      g.texImage2D(g.TEXTURE_2D, 0, pr.half ? g.RGBA16F : g.RGBA8, w, h, 0, g.RGBA, pr.half ? g.HALF_FLOAT : g.UNSIGNED_BYTE, null)
      for (const k of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, k, g.LINEAR)
      for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE)
      g.bindFramebuffer(g.FRAMEBUFFER, f)
      g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, tex, 0)
      g.clearColor(0, 0, 0, 1); g.clear(g.COLOR_BUFFER_BIT)
      return { tex, f }
    })
  }
  function full(q: Program, tex: WebGLTexture, set: Record<string, number>) {
    const g = gl!
    g.useProgram(q.p)
    g.disable(g.BLEND)
    g.bindBuffer(g.ARRAY_BUFFER, pr.quad)
    g.enableVertexAttribArray(q.a.p)
    g.vertexAttribPointer(q.a.p, 2, g.FLOAT, false, 0, 0)
    g.activeTexture(g.TEXTURE0)
    g.bindTexture(g.TEXTURE_2D, tex)
    for (const [k, v] of Object.entries(set)) {
      if (q.u[k] === undefined) continue
      if (k === 'tex') g.uniform1i(q.u[k], v)
      else g.uniform1f(q.u[k], v)
    }
    g.drawArrays(g.TRIANGLES, 0, 3)
  }
  const I = { field: null as Float32Array | null, texF: null as WebGLTexture | null, live: 0, melt: 0 }
  // The icon's visible part, centred, filling the middle half of a square; and how far every
  // point of that square is from its edge with the holes filled, and from its holes' (eyes)
  // edges (inside: negative), in squares.
  const G = 512
  function putIcon(img: HTMLImageElement) {
    const N = 512, k = N / Math.max(img.naturalWidth || N, img.naturalHeight || N);
    const w = Math.max(1, Math.round((img.naturalWidth || N) * k)), h = Math.max(1, Math.round((img.naturalHeight || N) * k));
    const canv = (a: number, b: number) => { const c = document.createElement('canvas'); c.width = a; c.height = b; return c; };
    const c = canv(w, h), g = c.getContext('2d', { willReadFrequently: true })!;
    g.drawImage(img, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] < 24) continue;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    if (x1 < 0) return;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    const place = (c2: HTMLCanvasElement, size: number) => {                  // the visible part in the middle half
      const m = size / 2 / Math.max(bw, bh), q = c2.getContext('2d', { willReadFrequently: true })!;
      q.imageSmoothingQuality = 'high';
      q.drawImage(c, x0, y0, bw, bh, (size - bw * m) / 2, (size - bh * m) / 2, bw * m, bh * m);
      return q;
    };
    const a = place(canv(G, G), G).getImageData(0, 0, G, G).data;
    // holes: see-through points that can't be reached from the square's border
    const open = new Uint8Array(G * G), todo = [0];
    open[0] = 1;
    while (todo.length) {
      const i = todo.pop()!, x = i % G;
      for (const n of [x > 0 ? i - 1 : -1, x < G - 1 ? i + 1 : -1, i - G, i + G]) {
        if (n >= 0 && n < G * G && !open[n] && a[n * 4 + 3] < 128) { open[n] = 1; todo.push(n); }
      }
    }
    for (let k = 0; k < 3; k++) {                    // with its half-see-through rim
      const was = open.slice();
      for (let i = G; i < G * (G - 1); i++) if (!was[i] && (was[i - 1] || was[i + 1] || was[i - G] || was[i + G])) open[i] = 1;
    }
    const body = edge((i) => (open[i] ? a[i * 4 + 3] / 255 : 1)), hole = edge((i) => (open[i] ? 0 : 1 - a[i * 4 + 3] / 255));
    I.field = new Float32Array(G * G * 2);
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) {
      const i = y * G + x, o = ((G - 1 - y) * G + x) * 2;
      I.field[o] = body[i];
      I.field[o + 1] = hole[i];
    }
    if (gl && I.texF) gl.deleteTexture(I.texF);
    I.texF = null;                                 // to the graphics card at the next frame
  }
  // Distance to a shape's edge, exact to a part of a point (its soft rim tells where the edge runs).
  function edge(cover: (i: number) => number) {
    const o = new Float64Array(G * G), n = new Float64Array(G * G), d = new Float32Array(G * G);
    for (let i = 0; i < G * G; i++) {
      const c = cover(i);
      o[i] = c > 0.99 ? 0 : c < 0.01 ? 1e9 : Math.max(0, 0.5 - c) ** 2;
      n[i] = c > 0.99 ? 1e9 : c < 0.01 ? 0 : Math.max(0, c - 0.5) ** 2;
    }
    distances(o); distances(n);
    for (let i = 0; i < G * G; i++) d[i] = Math.max(-1, Math.min(1, (Math.sqrt(o[i]) - Math.sqrt(n[i])) / G));
    return d;
  }
  // Squared distances, in place (Felzenszwalb & Huttenlocher).
  function distances(f: Float64Array) {
    const line = new Float64Array(G), v = new Int32Array(G), z = new Float64Array(G + 1);
    const pass = (at: number, step: number) => {
      for (let q = 0; q < G; q++) line[q] = f[at + q * step];
      let k = 0;
      v[0] = 0; z[0] = -1e20; z[1] = 1e20;
      for (let q = 1; q < G; q++) {
        let x;
        do { const r = v[k]; x = (line[q] + q * q - line[r] - r * r) / (2 * q - 2 * r); } while (x <= z[k] && --k > -1);
        k++;
        v[k] = q; z[k] = x; z[k + 1] = 1e20;
      }
      k = 0;
      for (let q = 0; q < G; q++) { while (z[k + 1] < q) k++; f[at + q * step] = (q - v[k]) * (q - v[k]) + line[v[k]]; }
    };
    for (let x = 0; x < G; x++) pass(x, G);
    for (let y = 0; y < G; y++) pass(y * G, 1);
  }
  function iconTexture() {
    const gl = glNow();
    I.texF = gl.createTexture();
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, I.texF);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, G, G, 0, gl.RG, gl.FLOAT, I.field);
    for (const x of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, x, gl.LINEAR);
    for (const x of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, x, gl.CLAMP_TO_EDGE);
    gl.activeTexture(gl.TEXTURE0);
  }
  const glNow = () => gl!
  // The three colours, each wandering around its own hue at its own pace (a chosen colour: only a little).
  function drift(t: number) {
    return P.now.map(([r, g, b], i) => {
      const [h, sat, mx] = toHSV([r, g, b])
      if (sat < 0.04) return [r, g, b]
      const w = 0.085 * Math.sin(t * [0.31, 0.23, 0.39][i] + i * 2.1) + 0.04 * Math.sin(t * [0.83, 0.71, 0.97][i] + i)
      return hsv((h + w * P.spread + 1) % 1, Math.min(1, sat * 1.1), mx)
    })
  }
  // The head: it turns toward the cursor (and back to the middle when the mouse rests), and
  // bangs to the song's tempo, toward wherever it's looking.
  const H = { awake: 0, pull: 0, tx: 0, ty: 0, moved: -1e9, gx: 0, gy: 0, b: 0, v: 0, bx: 0, by: -1, r: 0, amp: 0 }
  // Where in the nod it is now: 1 down (exactly on the beat), -0.2 up between two.
  function nod(pos: number) {
    const i = Math.floor(pos / beatLength), f = pos / beatLength - i, ease = (x: number) => x * x * (3 - 2 * x)
    const y = f < 0.58 ? 1 - 1.2 * ease(f / 0.58) : -0.2 + 1.2 * Math.pow((f - 0.58) / 0.42, 1.8)      // back up slowly, down fast
    const s = i % 4 === 0 ? 0.9 : 0.5
    const odd = i % 2 ? -1 : 1
    return { y, s, tilt: odd * (f < 0.5 ? 1 : 0) + -odd * (f >= 0.5 ? 1 : 0) }
  }
  function head(dt: number, live: number, calm: number) {
    // Slower to follow than in the app (7), so it turns after the cursor
    // lazily, and back to the middle after two seconds of stillness rather than six.
    // Coming into view, it looks ahead a moment first.
    // How hard the cursor pulls (H.pull, in look): turning further and quicker the closer it is.
    const now = performance.now(), there = now - H.moved < 2000 && now > H.awake ? H.pull : 0, f = 1 - Math.exp(-dt * 2.2 * (0.4 + H.pull))
    H.gx += (H.tx * there - H.gx) * f
    H.gy += (H.ty * there - H.gy) * f
    const x = H.gx * 0.8, y = -1 + 0.5 * H.gy, l = Math.hypot(x, y)
    H.bx = x / l; H.by = y / l                                // toward wherever it's looking
    const n = nod(A.pos + 0.045)
    if (calm === 1) {
      // as deep as the part of the song is loud, deeper on the stronger beats
      const loud = Math.max(0, Math.min(1.15, (A.energy - 0.08) / 0.38))
      H.amp += ((0.07 + 0.09 * loud * (0.7 + 0.5 * n.s)) * live - H.amp) * (1 - Math.exp(-dt * 4))
      H.b += (H.amp * n.y - H.b) * (1 - Math.exp(-dt * 42))
      H.r += (0.055 * n.tilt * H.amp / 0.27 - H.r) * (1 - Math.exp(-dt * 5))
      H.v = 0
    } else {                                                   // Reduce Motion: only the bass leans on it, gently
      H.amp *= Math.exp(-dt * 4); H.r *= Math.exp(-dt * 4)
      for (let k = 0; k < 2; k++) { H.v += (-120 * (H.b - 0.12 * A.low * live * calm) - 16 * H.v) * dt / 2; H.b += H.v * dt / 2 }
    }
    const yaw = H.gx * 0.62 + H.bx * H.b * 1.0, pitch = H.gy * 0.50 + H.by * H.b * 1.7
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
    const ru = [cy, 0, -sy], rn = [sy * cp, sp, cy * cp]
    const rv = [rn[1] * ru[2] - rn[2] * ru[1], rn[2] * ru[0] - rn[0] * ru[2], rn[0] * ru[1] - rn[1] * ru[0]]
    const cr = Math.cos(H.r), sr = Math.sin(H.r)
    const tu = ru.map((x, i) => x * cr + rv[i] * sr), tv = rv.map((x, i) => x * cr - ru[i] * sr)
    return { ru: tu, rv: tv, rn, off: [H.gx * 0.030 + H.bx * H.b * 0.06, H.gy * 0.026 + H.by * H.b * 0.17],
      gaze: [H.gx + H.bx * H.b * 0.6, H.gy + H.by * H.b * 0.6] }
  }
  type Moment = ReturnType<typeof head> & { live: number; beat: number; zoom: number; dt: number; size: number }
  function iconPass(part: number, t: number, asp: number, rate: number, melt: number, m: Moment) {
    const g = gl!, q = pr.icon
    g.useProgram(q.p)
    g.enable(g.BLEND)
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA)
    g.bindBuffer(g.ARRAY_BUFFER, pr.quad)
    g.enableVertexAttribArray(q.a.p)
    g.vertexAttribPointer(q.a.p, 2, g.FLOAT, false, 0, 0)
    g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, I.texF)
    g.activeTexture(g.TEXTURE0)
    g.uniform1i(q.u.field, 1); g.uniform1i(q.u.part, part)
    for (const [k, x] of Object.entries({ t, asp, zoom: m.zoom, rate, melt, size: m.size, live: m.live, beat: m.beat, snare: A.snare * m.live, hat: A.hat * m.live })) g.uniform1f(q.u[k], x)
    g.uniform1fv(q.u['bands[0]'], A.ray)
    for (const k of ['ru', 'rv', 'rn'] as const) g.uniform3fv(q.u[k], m[k])
    g.uniform2fv(q.u.off, m.off); g.uniform2fv(q.u.gaze, m.gaze)
    const pal = drift(t)
    g.uniform3fv(q.u.c0, pal[0]); g.uniform3fv(q.u.c1, pal[1]); g.uniform3fv(q.u.c2, pal[2])
    g.drawArrays(g.TRIANGLES, 0, 3)
  }

  let idle = 0, raf = 0, prev = 0, failed = false
  function draw(now: number) {
    raf = requestAnimationFrame(draw)
    const dt = Math.min(0.05, Math.max(0.001, (now - prev) / 1000 || 0.016))
    prev = now
    const calm = still.matches ? 0.35 : 1         // Reduce Motion: slower, no beats
    if (!gl) return
    try {
      if (!pr.quad) setup()
      fit()
    } catch {
      failed = true; stop(); root.classList.add('is-failed'); return
    }
    if (!I.field) return
    play(dt)
    listen(now, dt)
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) P.now[i][j] += (P.to[i][j] - P.now[i][j]) * Math.min(1, dt * 1.5)
    if (calm < 1) A.beat = 0

    const [w, h] = size, asp = w / h, src = fb[flip], dst = fb[1 - flip]
    flip = 1 - flip
    gl.viewport(0, 0, w, h)
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f)
    if (!I.texF) iconTexture()
    const ease = (x: number) => x * x * (3 - 2 * x)
    I.live += (1 - I.live) * (1 - Math.exp(-dt * 2.5))      // the sound comes in
    const live = I.live, beat = A.beat * live * (calm < 1 ? 0 : 1)
    // with sound: it keeps its shape (only a breath of looseness in a louder part)
    const want = Math.max(0, Math.min(0.07, (A.energy / (A.slow + 0.04) - 1.1) * 0.25))
    I.melt += (want - I.melt) * (1 - Math.exp(-dt * (want > I.melt ? 15 : 3)))
    const melt = I.melt * live
    idle += dt * calm * (1 + live * (0.2 + 1.2 * A.low + 1.6 * beat))
    // in a small window it's seen from closer: the head fills it
    const side = Math.min(root.clientWidth, root.clientHeight), zoom = 1 + 1.45 * ease(Math.max(0, Math.min(1, (640 - side) / 430)))
    const m: Moment = { live, beat, zoom, dt, size: 1 + live * 0.03 * A.low + 0.045 * beat, ...head(dt, live, calm) }
    full(pr.warp, src.tex, { tex: 0, t: idle * 1.2, dt: dt * calm, asp, zoom, beat: beat * 0.4,
      bass: (0.34 + 0.46 * melt) * (1 - live) + (0.16 + 0.55 * A.low + 0.45 * beat) * live, ox: m.off[0], oy: m.off[1],
      mid: (0.35 + 0.35 * melt) * (1 - live) + (0.15 + 0.9 * A.mid) * live, treb: A.treb,
      hue: (0.010 + 0.012 * melt + 0.016 * A.treb * live) * P.spread })
    iconPass(0, idle, asp, 1 - Math.exp(-dt * calm * (20 + 16 * live - 16.5 * melt)), melt, m)
    gl.disable(gl.BLEND)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    full(pr.show, dst.tex, { tex: 0, asp })
    iconPass(1, idle, asp, 1, melt, m)
  }

  // It looks toward the cursor anywhere on the page, and back ahead a second after it stops.
  const look = (e: PointerEvent) => {
    const r = root.getBoundingClientRect()
    H.tx = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1))
    H.ty = Math.max(-1, Math.min(1, 1 - (e.clientY - r.top) / r.height * 2))
    // Full over the visualizer, about half at its edge, faint from across the page.
    const away = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / Math.hypot(r.width, r.height)
    H.pull = 0.12 + 0.88 / (1 + (away * 2) ** 2)
    H.moved = performance.now()
  }
  addEventListener('pointermove', look, { passive: true })

  // Only drawn while it can be seen.
  let seen = false
  const start = () => { if (!raf && seen && !failed && document.visibilityState === 'visible') { prev = performance.now(); H.awake = prev + FOLLOW_AFTER; raf = requestAnimationFrame(draw) } }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0 }
  const observer = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) start(); else stop() })
  observer.observe(root)
  const visibility = () => (document.visibilityState === 'visible' ? start() : stop())
  document.addEventListener('visibilitychange', visibility)

  const icon = new Image()
  icon.onload = () => putIcon(icon)
  icon.src = iconSrc

  return () => {
    stop()
    observer.disconnect()
    removeEventListener('pointermove', look)
    document.removeEventListener('visibilitychange', visibility)
    canvas.removeEventListener('webglcontextlost', lost)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    canvas.remove()
  }
}
