'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import * as THREE from 'three'

const vert = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const flowFrag = `
precision highp float;
uniform sampler2D tMap;
uniform float uFalloff;
uniform float uAlpha;
uniform float uDissipation;
uniform float uAspect;
uniform vec2 uMouse;
uniform vec2 uVelocity;
varying vec2 vUv;

void main() {
  vec4 color = texture2D(tMap, vUv) * uDissipation;

  vec2 cursor = vUv - uMouse;
  cursor.x *= uAspect;

  vec3 stamp = vec3(
    uVelocity * vec2(1.0, -1.0),
    1.0 - pow(1.0 - min(1.0, length(uVelocity)), 3.0)
  );
  float falloff = smoothstep(uFalloff, 0.0, length(cursor)) * uAlpha;

  color.rgb = mix(color.rgb, stamp, vec3(falloff));
  gl_FragColor = color;
}
`

const displayFrag = `
precision highp float;
uniform sampler2D uTexture;
uniform sampler2D uFlow;
varying vec2 vUv;

void main() {
  vec3 flow = texture2D(uFlow, vUv).rgb;

  vec2 uv1 = clamp(vUv - flow.xy * 0.105, 0.0, 1.0);
  vec2 uv2 = clamp(vUv - flow.xy * 0.0875, 0.0, 1.0);
  vec2 uv3 = clamp(vUv - flow.xy * 0.070, 0.0, 1.0);

  float r = texture2D(uTexture, uv1).r;
  float g = texture2D(uTexture, uv2).g;
  float b = texture2D(uTexture, uv3).b;

  gl_FragColor = vec4(r, g, b, 1.0);
}
`

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1, y: -1 })
  const prevMouseRef = useRef({ x: -1, y: -1 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const w = window.innerWidth
    const h = window.innerHeight

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h)
    renderer.autoClear = false
    renderer.setClearColor(0xF9FBFA, 1) // matches body/section bg

    const rtParams = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
    }
    const rts: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget] = [
      new THREE.WebGLRenderTarget(512, 512, rtParams),
      new THREE.WebGLRenderTarget(512, 512, rtParams),
    ]
    let rtIdx = 0

    const quad = new THREE.PlaneGeometry(2, 2)
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    // Flow simulation pass
    const flowUniforms = {
      tMap: { value: rts[1].texture },
      uFalloff: { value: 0.14 },
      uAlpha: { value: 1.0 },
      uDissipation: { value: 0.93 },
      uAspect: { value: w / h },
      uMouse: { value: new THREE.Vector2(-1, -1) },
      uVelocity: { value: new THREE.Vector2(0, 0) },
    }
    const flowMesh = new THREE.Mesh(quad, new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: flowFrag,
      uniforms: flowUniforms,
    }))
    flowMesh.frustumCulled = false
    const flowScene = new THREE.Scene()
    flowScene.add(flowMesh)

    // Display pass
    const bgTexture = new THREE.TextureLoader().load('/images/image-10.jpg')
    bgTexture.minFilter = THREE.LinearFilter
    bgTexture.magFilter = THREE.LinearFilter

    const displayUniforms = {
      uTexture: { value: bgTexture },
      uFlow: { value: rts[0].texture },
    }
    const displayMesh = new THREE.Mesh(quad, new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: displayFrag,
      uniforms: displayUniforms,
    }))
    displayMesh.frustumCulled = false
    const displayScene = new THREE.Scene()
    displayScene.add(displayMesh)

    // Mouse & velocity
    const vel = { x: 0, y: 0 }

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: 1.0 - e.clientY / window.innerHeight,
      }
    }
    window.addEventListener('mousemove', onMouseMove)

    const onResize = () => {
      const nw = window.innerWidth
      const nh = window.innerHeight
      renderer.setSize(nw, nh)
      flowUniforms.uAspect.value = nw / nh
    }
    window.addEventListener('resize', onResize)

    let frameId: number
    let lastTime = 0

    const animate = (time: number) => {
      frameId = requestAnimationFrame(animate)
      const delta = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time

      // Lerp mouse
      prevMouseRef.current.x += (mouseRef.current.x - prevMouseRef.current.x) * 0.1
      prevMouseRef.current.y += (mouseRef.current.y - prevMouseRef.current.y) * 0.1

      // Velocity from delta mouse
      const vx = (mouseRef.current.x - prevMouseRef.current.x) / Math.max(delta, 0.016) * 0.12
      const vy = (mouseRef.current.y - prevMouseRef.current.y) / Math.max(delta, 0.016) * 0.12
      vel.x += (vx - vel.x) * 0.2
      vel.y += (vy - vel.y) * 0.2
      vel.x *= 0.92
      vel.y *= 0.92

      const current = rts[rtIdx]
      const prev = rts[1 - rtIdx]

      // Simulate flow
      flowUniforms.tMap.value = prev.texture
      flowUniforms.uMouse.value.set(prevMouseRef.current.x, prevMouseRef.current.y)
      flowUniforms.uVelocity.value.set(vel.x, vel.y)
      renderer.setRenderTarget(current)
      renderer.render(flowScene, camera)

      // Display to screen
      displayUniforms.uFlow.value = current.texture
      renderer.setRenderTarget(null)
      renderer.render(displayScene, camera)

      rtIdx = 1 - rtIdx
    }

    animate(0)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      rts[0].dispose()
      rts[1].dispose()
      bgTexture.dispose()
      quad.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <section id="hero" className="relative min-h-[100dvh] overflow-hidden bg-[#F9FBFA]">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ display: 'block' }}
      />


<div className="relative z-20 flex flex-col justify-center items-center min-h-[100dvh] px-8 md:px-16 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="overflow-hidden mb-5">
            <motion.p
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.9 }}
              className="font-sans text-lg md:text-2xl tracking-[0.35em] uppercase text-[#0d1b3e]/50"
            >
              Paris — Cuisine d&apos;auteur
            </motion.p>
          </div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 1.0 }}
              className="font-serif text-[24vw] md:text-[18vw] leading-none tracking-tight text-[#0d1b3e]"
            >
              Obeast
            </motion.h1>
          </div>

          <div className="overflow-hidden mt-8">
            <motion.p
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 1.15 }}
              className="font-sans text-xl md:text-3xl text-[#0d1b3e]/60 max-w-[36ch] leading-relaxed"
            >
              Une table où chaque assiette raconte une histoire.
            </motion.p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 right-8 md:right-16 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-[#0d1b3e]/30"
        />
      </motion.div>
    </section>
  )
}
