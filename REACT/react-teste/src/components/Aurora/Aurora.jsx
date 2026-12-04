import { useEffect, useRef } from 'react'
import './Aurora.css'

const DEFAULT_COLORS = ['#ec77b7', '#8b72e8', '#5bc8d4', '#ec77b7']
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function Aurora({
  className = '',
  colors = DEFAULT_COLORS,
  edgeColor = '#101116',
  speed = 0.12,
}) {
  const canvasRef = useRef(null)
  const middleColor = colors[Math.floor(colors.length / 2)]
  const lastColor = colors[colors.length - 1]

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const reducedMotionQuery = window.matchMedia(REDUCED_MOTION_QUERY)
    let frameId = null
    let visible = true
    let elapsed = 0
    let previousFrame = 0
    let width = 0
    let height = 0

    const drawLayer = (time, layer) => {
      const layerOffset = layer * 0.14
      const centerY = height * (0.62 + layerOffset)
      const amplitude = height * (0.1 + layer * 0.025)
      const thickness = height * (0.18 + layer * 0.035)
      const gradient = context.createLinearGradient(0, 0, width, 0)

      colors.forEach((color, index) => {
        gradient.addColorStop(index / (colors.length - 1), color)
      })

      context.beginPath()
      context.moveTo(0, height)

      for (let x = 0; x <= width; x += 12) {
        const wave = Math.sin(x * 0.004 + time + layer) * amplitude
        const ripple = Math.sin(x * 0.009 - time * 0.65 + layer * 2) * amplitude * 0.35
        context.lineTo(x, centerY + wave + ripple)
      }

      for (let x = width; x >= 0; x -= 12) {
        const wave = Math.sin(x * 0.004 + time + layer) * amplitude
        const ripple = Math.sin(x * 0.009 - time * 0.65 + layer * 2) * amplitude * 0.35
        context.lineTo(x, Math.min(height, centerY + wave + ripple + thickness))
      }

      context.closePath()
      context.fillStyle = gradient
      context.globalAlpha = 0.2 - layer * 0.035
      context.fill()
    }

    const render = (timestamp = 0) => {
      frameId = null
      context.clearRect(0, 0, width, height)
      context.save()
      context.filter = `blur(${Math.max(18, height * 0.045)}px)`
      context.globalCompositeOperation = 'screen'

      for (let layer = 0; layer < 3; layer += 1) {
        drawLayer(elapsed, layer)
      }

      context.restore()

      if (reducedMotionQuery.matches || !visible || document.hidden) {
        previousFrame = 0
        return
      }

      const delta = previousFrame ? (timestamp - previousFrame) / 1000 : 0
      previousFrame = timestamp
      elapsed += delta * speed
      frameId = window.requestAnimationFrame(render)
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = bounds.width
      height = bounds.height
      canvas.width = Math.max(1, Math.round(width * pixelRatio))
      canvas.height = Math.max(1, Math.round(height * pixelRatio))
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      if (frameId === null) {
        frameId = window.requestAnimationFrame(render)
      }
    }

    const scheduleRender = () => {
      if (frameId === null && visible && !document.hidden) {
        frameId = window.requestAnimationFrame(render)
      }
    }

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      scheduleRender()
    })
    const resizeObserver = new ResizeObserver(resize)
    intersectionObserver.observe(canvas)
    resizeObserver.observe(canvas)
    document.addEventListener('visibilitychange', scheduleRender)
    reducedMotionQuery.addEventListener('change', scheduleRender)
    resize()

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', scheduleRender)
      reducedMotionQuery.removeEventListener('change', scheduleRender)
    }
  }, [colors, speed])

  return (
    <div
      className={`aurora${className ? ` ${className}` : ''}`}
      style={{
        '--aurora-color-start': colors[0],
        '--aurora-color-middle': middleColor,
        '--aurora-color-end': lastColor,
        '--aurora-edge-color': edgeColor,
      }}
      aria-hidden="true"
    >
      <canvas className="aurora__canvas" ref={canvasRef} />
    </div>
  )
}

export default Aurora
