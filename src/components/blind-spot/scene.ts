import * as T from 'three'
import { street, cabin, cyclist, eye, mirrorAt, mirrorRotation } from './models'
import type { View } from './view'

export function createScene(canvas: HTMLCanvasElement, fallback: () => void) {
  const context = canvas.getContext('webgl2', { alpha: false, antialias: true })
  if (!context) throw new Error('WebGL 2 unavailable')
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true })
  const scene = new T.Scene()
  scene.background = new T.Color('#96cef1')
  scene.fog = new T.Fog('#daecf7', 14, 90)
  const sun = new T.DirectionalLight('#fff4de', 2.05)
  sun.position.set(5, 9, -4)
  const road = street()
  const rider = cyclist()
  const interior = cabin()
  scene.add(new T.HemisphereLight('#edf7ff', '#f0d6be', 1.94), sun, road, rider, interior)
  const camera = new T.PerspectiveCamera(60, 1, 0.035, 100)
  camera.position.copy(eye)
  camera.rotation.order = 'YXZ'
  // Fixed view from the left mirror, looking back along the adjacent lane.
  // Its limited field (rather than a visibility toggle) excludes a rider alongside.
  const rear = new T.PerspectiveCamera(19, 1.75, 0.08, 100)
  rear.position.copy(mirrorAt)
  rear.lookAt(-2.7, 1, 5.8)
  const target = new T.WebGLRenderTarget(280, 160)
  const face = new T.Mesh(
    new T.PlaneGeometry(0.301, 0.172),
    new T.MeshBasicMaterial({ map: target.texture, fog: false })
  )
  face.quaternion.copy(mirrorRotation)
  face.position.copy(mirrorAt)
  face.translateZ(0.024)
  const uv = face.geometry.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i))
  scene.add(face)
  let frame = 0
  let rearDirty = true
  let ready = false
  let disposed = false
  function draw() {
    frame = 0
    if (disposed) return
    try {
      if (rearDirty) {
        face.visible = interior.visible = false
        renderer.setRenderTarget(target)
        renderer.render(scene, rear)
        renderer.setRenderTarget(null)
        face.visible = interior.visible = true
        rearDirty = false
      }
      renderer.render(scene, camera)
    } catch {
      fallback()
    }
  }
  function request() {
    if (ready && !frame) frame = requestAnimationFrame(draw)
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5, 1152 / w, 768 / h))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.fov = T.MathUtils.radToDeg(2 * Math.atan(Math.tan((39 * Math.PI) / 180) / Math.max(1, camera.aspect)))
    camera.updateProjectionMatrix()
    request()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  return {
    show(view: View, z: number) {
      ready = true
      camera.zoom = view.zoom ?? 1
      camera.updateProjectionMatrix()
      camera.rotation.set(T.MathUtils.degToRad(view.pitch), T.MathUtils.degToRad(view.yaw), 0, 'YXZ')
      if (rider.position.z !== z) {
        rider.position.set(-2.7, 0, z)
        rearDirty = true
      }
      request()
    },
    dispose() {
      disposed = true
      observer.disconnect()
      cancelAnimationFrame(frame)
      for (const mesh of [road, interior, rider, face]) {
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
      target.dispose()
      renderer.dispose()
    },
  }
}
