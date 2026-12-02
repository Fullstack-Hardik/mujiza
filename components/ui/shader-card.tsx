'use client'

import React, { useEffect, useRef } from 'react'

export interface ShaderCardProps {
  width?: number | string
  height?: number | string
  speed?: number
  positionY?: number
  scale?: number
  effectBoost?: number
  edgeMin?: number
  noiseScale?: number
  verticalExtent?: number
  horizontalExtent?: number
  title?: string
  description?: string
  tag?: string
  icon?: React.ReactNode
  children?: React.ReactNode
  className?: string
}

const VERTEX_SRC = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`

const FRAGMENT_SRC = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uPositionY;
uniform float uScale;
uniform float uEffectBoost;
uniform float uEdgeMin;
uniform float uNoiseScale;
uniform float uVerticalExtent;
uniform float uHorizontalExtent;
out vec4 outColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (uv - vec2(0.5, uPositionY)) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  p.x /= max(uHorizontalExtent, 0.1);
  p.y /= max(uVerticalExtent, 0.1);

  float n = fbm(p * uScale * uNoiseScale - vec2(0.0, uTime * 2.4));
  float n2 = fbm(p * uScale * 1.4 - vec2(uTime * 0.4, uTime * 3.1));
  float flame = smoothstep(uEdgeMin, 0.95, (1.0 - length(p * vec2(1.1, 0.65))) + (n * 0.55 + n2 * 0.35) - 0.35);
  flame *= smoothstep(0.0, 0.25, uv.y) * (1.0 - smoothstep(0.55, 1.0, uv.y));
  flame *= uEffectBoost;

  vec3 col = mix(vec3(0.06, 0.07, 0.1), vec3(0.82, 0.29, 0.24), clamp(flame * 1.15, 0.0, 1.0));
  col = mix(col, vec3(1.0, 0.68, 0.32), clamp(pow(flame, 1.8) * 1.3, 0.0, 1.0));
  outColor = vec4(col, 1.0);
}`

export function ShaderCard({
  width = 410,
  height = 320,
  speed = 0.1,
  positionY = 0.03,
  scale = 6,
  effectBoost = 0.73,
  edgeMin = 0.075,
  noiseScale = 1.15,
  verticalExtent = 1.6,
  horizontalExtent = 0.9,
  title,
  description,
  tag,
  icon,
  children,
  className = '',
}: ShaderCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl2', { antialias: false, depth: false })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)
      if (!sh) return null
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      return sh
    }

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SRC)
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SRC)
    const prog = gl.createProgram()
    if (!vs || !fs || !prog) return
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.deleteShader(vs)
    gl.deleteShader(fs)

    const vao = gl.createVertexArray()
    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uTime = gl.getUniformLocation(prog, 'uTime')
    const uPositionY = gl.getUniformLocation(prog, 'uPositionY')
    const uScale = gl.getUniformLocation(prog, 'uScale')
    const uEffectBoost = gl.getUniformLocation(prog, 'uEffectBoost')
    const uEdgeMin = gl.getUniformLocation(prog, 'uEdgeMin')
    const uNoiseScale = gl.getUniformLocation(prog, 'uNoiseScale')
    const uVerticalExtent = gl.getUniformLocation(prog, 'uVerticalExtent')
    const uHorizontalExtent = gl.getUniformLocation(prog, 'uHorizontalExtent')

    let raf = 0
    const start = performance.now()
    const render = (now: number) => {
      const w = Math.max(1, canvas.clientWidth)
      const h = Math.max(1, canvas.clientHeight)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      gl.useProgram(prog)
      gl.bindVertexArray(vao)
      gl.uniform2f(uRes, w, h)
      gl.uniform1f(uTime, ((now - start) / 1000) * speed * 10)
      gl.uniform1f(uPositionY, positionY)
      gl.uniform1f(uScale, scale)
      gl.uniform1f(uEffectBoost, effectBoost)
      gl.uniform1f(uEdgeMin, edgeMin)
      gl.uniform1f(uNoiseScale, noiseScale)
      gl.uniform1f(uVerticalExtent, verticalExtent)
      gl.uniform1f(uHorizontalExtent, horizontalExtent)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(prog)
    }
  }, [speed, positionY, scale, effectBoost, edgeMin, noiseScale, verticalExtent, horizontalExtent])

  return (
    <div
      style={{ maxWidth: typeof width === 'number' ? `${width}px` : width, minHeight: typeof height === 'number' ? `${height}px` : height }}
      className={`group relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0f1118] p-6 text-white shadow-xl transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <canvas ref={canvasRef} aria-hidden='true' className='pointer-events-none absolute inset-0 h-full w-full' />
      <div className='relative z-10 flex h-full flex-col justify-between gap-4'>
        {children ?? (
          <>
            <div className='flex items-center justify-between gap-3'>
              {icon ? (
                <div className='flex size-10 items-center justify-center rounded-xl border border-white/15 bg-black/30 text-[#ff9a62] backdrop-blur-sm'>
                  {icon}
                </div>
              ) : null}
              {tag ? (
                <span className='rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-white/80 uppercase backdrop-blur-sm'>
                  {tag}
                </span>
              ) : null}
            </div>
            <div className='mt-auto'>
              <h3 className='text-lg font-bold tracking-tight text-white'>{title}</h3>
              <p className='mt-1.5 text-sm leading-relaxed text-white/75'>{description}</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default ShaderCard
