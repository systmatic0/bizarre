import { useEffect, useRef } from 'react'
import mainBackground from '../assets/main-bg-1.webp'

const VERTEX = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`

const FRAGMENT = `precision highp float;
uniform sampler2D uImage;
uniform vec2 uSize;
uniform vec2 uBlob;
float level(float t){
  vec2 a=t<.28?mix(vec2(255.,1.),vec2(220.,.72),t/.28):t<.72?mix(vec2(220.,.72),vec2(138.,.32),(t-.28)/.44):mix(vec2(138.,.32),vec2(128.,0.),(t-.72)/.28);
  return (a.x*a.y+128.*(1.-a.y))/255.;
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,uSize.y-gl_FragCoord.y);
  float r=length((px-uBlob)/3.2);
  float v=r>240.?128./255.:level(clamp((r-8.)/232.,0.,1.));
  vec2 uv=clamp((px+(v-.5)*560.)/uSize,0.,1.);
  gl_FragColor=vec4(texture2D(uImage,uv).rgb*.9,1.);
}`

function Background() {
  const hostRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false })
    if (!gl) return
    host.appendChild(canvas)

    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, source)
      gl.compileShader(s)
      return s
    }
    const program = gl.createProgram()!
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX))
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT))
    gl.bindAttribLocation(program, 0, 'p')
    gl.linkProgram(program)
    gl.useProgram(program)

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    const uSize = gl.getUniformLocation(program, 'uSize')
    const uBlob = gl.getUniformLocation(program, 'uBlob')

    let width = 0
    let height = 0
    let ready = false
    let frame = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let lastMoveAt = performance.now()
    let lastFrameAt = lastMoveAt
    let idlePhase = 0
    let wasIdle = false
    let anchorX = 0
    let anchorY = 0

    const resize = () => {
      width = canvas.width = host.clientWidth
      height = canvas.height = host.clientHeight
      gl.viewport(0, 0, width, height)
      gl.uniform2f(uSize, width, height)
    }
    resize()
    targetX = currentX = width / 2
    targetY = currentY = height / 2
    const observer = new ResizeObserver(resize)
    observer.observe(host)

    const image = new Image()
    image.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
      ready = true
    }
    image.src = mainBackground

    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return
      lastMoveAt = performance.now()
      targetX = x
      targetY = y
    }
    window.addEventListener('pointermove', onMove)

    const tick = (now: number) => {
      const delta = Math.min((now - lastFrameAt) / (1000 / 60), 4)
      lastFrameAt = now
      if (now - lastMoveAt > 120) {
        if (!wasIdle) {
          idlePhase = 0
          anchorX = currentX
          anchorY = currentY
          wasIdle = true
        }
        idlePhase += delta * 0.01
        targetX = anchorX + (Math.cos(idlePhase) - 1) * Math.min(width * 0.22, 220)
        targetY = anchorY + (Math.cos(idlePhase * 0.78) - 1) * Math.min(height * 0.16, 160)
      } else {
        wasIdle = false
      }
      const easing = 1 - Math.pow(0.86, delta)
      currentX += (targetX - currentX) * easing
      currentY += (targetY - currentY) * easing
      if (ready) {
        gl.uniform2f(uBlob, currentX - 25, currentY)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', onMove)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
    }
  }, [])

  return <div ref={hostRef} className='app-background' aria-hidden='true' />
}

export default Background
