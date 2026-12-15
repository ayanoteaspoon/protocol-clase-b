import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'

export interface PointCloudCarProps {
  frameRef: RefObject<HTMLDivElement | null>
  /** Adapts point brightness/tint to dark vs light theme. */
  isDark?: boolean
  className?: string
}

/**
 * Generates a high-density procedural 3D point cloud of a sleek JDM/GT fastback coupe
 * styled after Arknights: Endfield's OMV Dijiang holographic point-cloud render.
 */
function buildCarPointCloud(isDark: boolean): {
  positions: Float32Array
  colors: Float32Array
  count: number
} {
  const pts: number[] = []
  const cols: number[] = []

  // Base luminous palette: crisp white/ice-silver in dark mode, graphite/slate in light mode
  const baseR = isDark ? 0.92 : 0.16
  const baseG = isDark ? 0.95 : 0.19
  const baseB = isDark ? 1.0 : 0.24

  // Signal yellow accent (headlights / calipers / telemetry highlights)
  const yellowR = isDark ? 0.99 : 0.78
  const yellowG = isDark ? 0.88 : 0.62
  const yellowB = isDark ? 0.18 : 0.04

  // Tail-light crimson accent
  const tailR = 0.98
  const tailG = 0.24
  const tailB = 0.22

  // Deterministic PRNG for consistent crisp silhouette
  let seed = 421337
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }

  const push = (x: number, y: number, z: number, r: number, g: number, b: number, intensity = 1) => {
    pts.push(x, y, z)
    cols.push(r * intensity, g * intensity, b * intensity)
  }

  // Car longitudinal profile along X (-2.25 rear .. +2.25 front), Y up (0 = ground), Z width (-0.96 .. +0.96)
  const wheelFrontX = 1.32
  const wheelRearX = -1.32
  const wheelY = 0.34
  const wheelRadius = 0.34
  const archRadius = 0.42

  function topProfileY(x: number): number {
    // Sculpted fastback coupe roofline
    if (x > 2.2) return 0.32
    if (x > 1.85) {
      // Front bumper nose curve
      const t = (x - 1.85) / 0.35
      return 0.64 - 0.32 * t * t
    }
    if (x > 0.72) {
      // Low sculpted hood rising slightly toward windshield base
      const t = (x - 0.72) / 1.13
      return 0.76 - 0.12 * Math.pow(t, 1.3)
    }
    if (x > 0.05) {
      // Raked windshield
      const t = (x - 0.05) / 0.67
      return 1.24 - 0.48 * Math.pow(t, 1.15)
    }
    if (x > -0.78) {
      // Roofline arch
      const t = (x + 0.78) / 0.83
      return 1.21 + 0.04 * Math.sin(t * Math.PI)
    }
    if (x > -1.85) {
      // Sweeping fastback rear glass & decklid
      const t = (x + 1.85) / 1.07
      return 0.84 + 0.37 * Math.pow(t, 1.35)
    }
    // Rear tail & diffuser drop
    const t = Math.max(0, (x + 2.25) / 0.4)
    return 0.44 + 0.4 * Math.pow(t, 0.75)
  }

  function halfWidthAt(x: number, y: number): number {
    // Taper at front nose and rear tail
    let w = 0.94
    if (x > 1.55) {
      const t = (x - 1.55) / 0.7
      w *= 1 - 0.24 * t * t
    } else if (x < -1.65) {
      const t = (-1.65 - x) / 0.6
      w *= 1 - 0.16 * t * t
    }
    // Slight widebody flare around wheel arches
    const dF = Math.abs(x - wheelFrontX)
    const dR = Math.abs(x - wheelRearX)
    if (dF < 0.55) w += 0.055 * Math.cos((dF / 0.55) * (Math.PI / 2))
    if (dR < 0.58) w += 0.075 * Math.cos((dR / 0.58) * (Math.PI / 2))

    // Cabin tumblehome (narrows inward above beltline y > 0.76)
    if (y > 0.76) {
      const t = Math.min(1, (y - 0.76) / 0.52)
      w *= 1 - 0.28 * Math.pow(t, 1.15)
    }
    // Slight tuck near rocker panel
    if (y < 0.24) {
      w *= 0.92 + 0.08 * (y / 0.24)
    }
    return w
  }

  function inWheelWell(x: number, y: number): boolean {
    const df = Math.hypot(x - wheelFrontX, y - wheelY)
    const dr = Math.hypot(x - wheelRearX, y - wheelY)
    return df < archRadius || dr < archRadius
  }

  // 1. Main body shell (top surface + side flanks + structural contour ribs)
  const nx = 148
  const nz = 36
  for (let ix = 0; ix <= nx; ix++) {
    const u = ix / nx
    const x = -2.24 + u * 4.46
    const maxY = topProfileY(x)
    const isContourRib = ix % 6 === 0

    // Top deck / hood / roof / fastback points
    for (let iz = 0; iz <= nz; iz++) {
      const v = (iz / nz) * 2 - 1 // -1..1
      const w = halfWidthAt(x, maxY)
      const z = v * w
      // Crown curvature across Z
      const crown = 0.045 * (1 - v * v)
      const y = maxY + crown
      const edgeFactor = Math.abs(v) > 0.86 ? 1.15 : 0.78 + 0.22 * rand()
      // Skip sparse interior on non-rib rows for authentic point-cloud shimmer
      if (!isContourRib && Math.abs(v) < 0.88 && rand() < 0.42) continue
      const jitter = (rand() - 0.5) * 0.014
      const isGlass = x < 0.72 && x > -1.65 && Math.abs(v) < 0.78 && y > 0.82
      const bright = isGlass ? edgeFactor * 0.52 : edgeFactor
      push(x + jitter, y + jitter * 0.5, z + jitter, baseR, baseG, baseB, bright)
    }

    // Left and right body flanks
    const ny = 18
    for (const side of [-1, 1]) {
      for (let iy = 0; iy <= ny; iy++) {
        const ty = iy / ny
        const y = 0.16 + ty * (maxY - 0.16)
        if (inWheelWell(x, y)) continue
        const w = halfWidthAt(x, y)
        const isBeltline = Math.abs(y - 0.76) < 0.045
        const isRocker = ty < 0.12
        if (!isContourRib && !isBeltline && !isRocker && rand() < 0.45) continue
        const z = side * (w + (rand() - 0.5) * 0.012)
        const bright = isBeltline || isRocker ? 1.05 : 0.65 + 0.3 * rand()
        push(x + (rand() - 0.5) * 0.012, y, z, baseR, baseG, baseB, bright)
      }
    }
  }

  // 2. Front grille, splitter & Rear diffuser / ducktail spoiler
  for (let i = 0; i < 950; i++) {
    const side = rand() * 2 - 1
    // Front splitter & intake
    const xF = 2.16 + rand() * 0.11
    const yF = 0.16 + rand() * 0.32
    const zF = side * halfWidthAt(xF, yF) * 0.94
    push(xF, yF, zF, baseR, baseG, baseB, 0.75 + 0.25 * rand())

    // Rear diffuser & bumper face
    const xR = -2.25 + rand() * 0.08
    const yR = 0.18 + rand() * 0.62
    const zR = side * halfWidthAt(xR, yR) * 0.95
    push(xR, yR, zR, baseR, baseG, baseB, 0.7 + 0.28 * rand())
  }

  // Rear GT wing / ducktail lip
  for (let i = 0; i < 420; i++) {
    const v = rand() * 2 - 1
    const z = v * 0.84
    const x = -2.18 + rand() * 0.16
    const y = 0.96 + 0.02 * (1 - v * v)
    push(x, y, z, baseR, baseG, baseB, 1.05)
  }
  // Wing endplates & uprights
  for (const side of [-1, 1]) {
    for (let i = 0; i < 70; i++) {
      push(-2.06 + rand() * 0.1, 0.82 + rand() * 0.15, side * 0.46, baseR, baseG, baseB, 0.9)
      push(-2.16 + rand() * 0.18, 0.9 + rand() * 0.11, side * 0.84, baseR, baseG, baseB, 1.0)
    }
  }

  // 3. Headlights (crisp Signal Yellow / White LED bars) & Taillights (crimson bar)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 160; i++) {
      // Headlight cluster
      const t = rand()
      const x = 1.98 + t * 0.2
      const z = side * (0.46 + (1 - t) * 0.34)
      const y = 0.52 + (1 - t) * 0.06 + (rand() - 0.5) * 0.03
      push(x, y, z, yellowR, yellowG, yellowB, 1.25)

      // Taillight LED strip
      const tr = rand()
      const xT = -2.24 + (rand() - 0.5) * 0.02
      const zT = side * (0.18 + tr * 0.62)
      const yT = 0.68 + (rand() - 0.5) * 0.045
      push(xT, yT, zT, tailR, tailG, tailB, 1.15)
    }
  }

  // 4. Four detailed wheels (tires + multi-spoke rims + Signal Yellow brake calipers)
  const wheelPositions: Array<[number, number]> = [
    [wheelFrontX, 0.86],
    [wheelFrontX, -0.86],
    [wheelRearX, 0.88],
    [wheelRearX, -0.88],
  ]

  for (const [wx, wz] of wheelPositions) {
    const side = Math.sign(wz)
    const tireWidth = 0.27
    // Tire tread & sidewalls
    for (let i = 0; i < 820; i++) {
      const ang = rand() * Math.PI * 2
      const isSidewall = rand() < 0.45
      const r = isSidewall ? 0.21 + rand() * (wheelRadius - 0.21) : wheelRadius + (rand() - 0.5) * 0.008
      const dz = isSidewall
        ? side * (tireWidth * 0.48) * (rand() < 0.72 ? 1 : -1)
        : (rand() - 0.5) * tireWidth
      const x = wx + Math.cos(ang) * r
      const y = wheelY + Math.sin(ang) * r
      push(x, y, wz + dz, baseR, baseG, baseB, isSidewall ? 0.78 : 0.92)
    }
    // 6-spoke alloy rim
    for (let s = 0; s < 6; s++) {
      const baseAng = (s / 6) * Math.PI * 2
      for (let k = 0; k < 28; k++) {
        const r = 0.04 + (k / 28) * 0.18
        const x = wx + Math.cos(baseAng) * r
        const y = wheelY + Math.sin(baseAng) * r
        push(x, y, wz + side * (tireWidth * 0.42), baseR, baseG, baseB, 1.1)
      }
    }
    // Glowing Signal Yellow brake caliper
    for (let i = 0; i < 45; i++) {
      const ang = (wx > 0 ? Math.PI * 0.78 : Math.PI * 0.15) + (rand() - 0.5) * 0.45
      const r = 0.13 + rand() * 0.055
      push(
        wx + Math.cos(ang) * r,
        wheelY + Math.sin(ang) * r,
        wz + side * (tireWidth * 0.34),
        yellowR,
        yellowG,
        yellowB,
        1.15
      )
    }
  }

  // 5. Subtle holographic ground plane telemetry dots beneath the chassis
  for (let gx = -12; gx <= 12; gx++) {
    for (let gz = -7; gz <= 7; gz++) {
      const x = gx * 0.24
      const z = gz * 0.24
      const dist = Math.hypot(x * 0.7, z * 1.1)
      if (dist > 2.2) continue
      const fade = Math.max(0.08, (1 - dist / 2.2) * 0.34)
      push(x, 0.0, z, baseR, baseG, baseB, fade)
    }
  }

  return {
    positions: new Float32Array(pts),
    colors: new Float32Array(cols),
    count: pts.length / 3,
  }
}

export function PointCloudCar({ frameRef, isDark = true, className }: PointCloudCarProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    const frame = frameRef.current
    if (!container || !frame) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50)
    camera.position.z = 9

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const { positions, colors } = buildCarPointCloud(isDark)
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: isDark ? 0.92 : 0.84,
      sizeAttenuation: true,
      depthWrite: false,
      blending: isDark ? THREE.AdditiveBlending : THREE.NormalBlending,
    })

    const carGroup = new THREE.Group()
    const points = new THREE.Points(geometry, material)
    points.position.y = -0.46
    carGroup.add(points)
    // Start at a dramatic Endfield 3/4 hero angle, centered inside the reticle without cropping
    carGroup.rotation.y = -0.68
    carGroup.rotation.x = 0.27
    scene.add(carGroup)

    // Smooth pointer-drag rotation with momentum + scroll zoom
    let dragging = false
    let lastX = 0
    let lastY = 0
    let targetRotY = -0.68
    let targetRotX = carGroup.rotation.x
    let targetZoom = 1
    let zoom = 1
    let velY = 0

    const onPointerDown = (e: PointerEvent) => {
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
      velY = 0
      renderer.domElement.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      targetRotY += dx * 0.0075
      velY = dx * 0.0035
      targetRotX = Math.max(-0.06, Math.min(0.84, targetRotX + dy * 0.0055))
    }

    const onPointerUp = (e: PointerEvent) => {
      dragging = false
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId)
      }
    }

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || frame.clientWidth === container.clientWidth) return
      e.preventDefault()
      const delta = e.deltaY * (e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1)
      targetZoom = Math.max(0.7, Math.min(1.45, targetZoom * Math.exp(-delta * 0.001)))
    }

    const dom = renderer.domElement
    dom.style.cursor = 'grab'
    dom.addEventListener('pointerdown', onPointerDown)
    dom.addEventListener('pointermove', onPointerMove)
    dom.addEventListener('pointerup', onPointerUp)
    dom.addEventListener('pointercancel', onPointerUp)
    dom.addEventListener('wheel', onWheel, { passive: false })

    let frameWidth = 1
    let frameHeight = 1
    let viewHeight = 1
    const worldHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    function render() {
      // Keep a stable scale through a full turn. Steeper pitch exposes more of the roof.
      const projectedHeight = 1.45 + 4.2 * Math.abs(Math.sin(carGroup.rotation.x))
      const scale = Math.min(frameWidth / 5.65, frameHeight / projectedHeight)
      camera.zoom = (worldHeight * scale * zoom) / viewHeight
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }

    const resize = () => {
      const canvas = container.getBoundingClientRect()
      const area = frame.getBoundingClientRect()
      dom.style.touchAction = frame.clientWidth === container.clientWidth ? 'pan-y pinch-zoom' : 'none'
      const width = Math.max(1, canvas.width)
      viewHeight = Math.max(1, canvas.height)
      frameWidth = Math.max(1, area.width)
      frameHeight = Math.max(1, area.height)
      // Shift the projection instead of moving the camera sideways, which skews the car.
      camera.setViewOffset(
        width,
        viewHeight,
        (width - area.width) / 2 - (area.left - canvas.left),
        (viewHeight - area.height) / 2 - (area.top - canvas.top) + area.height * 0.022,
        width,
        viewHeight
      )
      renderer.setSize(width, viewHeight)
      render()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(container)
    ro.observe(frame)
    resize()

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      if (!dragging) {
        if (!reducedMotion) {
          targetRotY += 0.0022 + velY
          velY *= 0.94
        }
      }
      carGroup.rotation.y += (targetRotY - carGroup.rotation.y) * 0.09
      carGroup.rotation.x += (targetRotX - carGroup.rotation.x) * 0.09
      zoom += (targetZoom - zoom) * 0.08
      render()
    }
    animate()

    return () => {
      window.cancelAnimationFrame(rafId)
      ro.disconnect()
      dom.removeEventListener('pointerdown', onPointerDown)
      dom.removeEventListener('pointermove', onPointerMove)
      dom.removeEventListener('pointerup', onPointerUp)
      dom.removeEventListener('pointercancel', onPointerUp)
      dom.removeEventListener('wheel', onWheel)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (dom.parentNode === container) {
        container.removeChild(dom)
      }
    }
  }, [isDark, frameRef])

  return <div ref={containerRef} className={className} aria-label="Modelo 3D interactivo de automóvil (arrastra para rotar)" />
}
