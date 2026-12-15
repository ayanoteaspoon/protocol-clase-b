import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

type Point = [number, number, number]
const up = new T.Vector3(0, 1, 0)
const vec = (p: Point) => new T.Vector3(...p)

// Bake rigid parts into a single flat-shaded mesh per independently placed object.
class Model {
  parts: T.BufferGeometry[] = []
  add(shape: T.BufferGeometry, color: string, at: Point) {
    const g = shape.index ? shape.toNonIndexed() : shape
    g.deleteAttribute('uv')
    g.computeVertexNormals()
    g.translate(...at)
    const colors = new T.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)
    const c = new T.Color(color)
    for (let i = 0; i < colors.count; i++) colors.setXYZ(i, c.r, c.g, c.b)
    g.setAttribute('color', colors)
    this.parts.push(g)
  }
  box(c: string, at: Point, size: Point, angle = 0) {
    this.add(new T.BoxGeometry(...size).rotateX(angle), c, at)
  }
  rod(c: string, a: Point, b: Point, r: number, end = r, n = 8) {
    const dir = vec(b).sub(vec(a))
    const shape = new T.CylinderGeometry(end, r, dir.length(), n)
    shape.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, dir.normalize()))
    this.add(shape, c, vec(a).lerp(vec(b), 0.5).toArray())
  }
  oval(c: string, at: Point, size: Point, detail = 0) {
    this.add(new T.IcosahedronGeometry(1, detail).scale(...size), c, at)
  }
  mesh() {
    return new T.Mesh(mergeGeometries(this.parts), new T.MeshLambertMaterial({ vertexColors: true }))
  }
}

export function street() {
  const m = new Model()
  m.box('#82aa86', [0, -0.16, 0], [160, 0.25, 160])
  m.box('#535f6b', [-1.2, -0.06, 0], [7.6, 0.12, 144])
  for (let z = -65; z < 68; z += 6) m.box('#fffbea', [-1.28, 0.006, z], [0.12, 0.01, 2.9])
  for (const side of [-1, 1]) {
    const x = -1.2 + side * 3.8
    m.box('#e5e0c9', [x - side * 0.25, 0.006, 0], [0.09, 0.01, 144])
    m.box('#c7c3b6', [x + side * 1.45, 0.045, 0], [2.9, 0.15, 144])
    m.box('#f0e9d3', [x + side * 0.09, 0.08, 0], [0.18, 0.16, 144])
    for (let i = -7; i <= 7; i++) {
      const z = i * 8 + 3
      const h = 3.6 + Math.abs(i % 3) * 1.3
      const bx = x + side * 6
      m.box(['#f6d0a2', '#e8ebde', '#dfa989', '#9ebbb9'][Math.abs(i + side) % 4], [bx, h / 2, z], [5.5, h, 7.5])
      m.box('#785450', [bx, h, z], [5.9, 0.24, 7.8])
      for (let j = -1; j <= 1; j++) {
        m.box('#426071', [bx - side * 2.77, 1.7, z + j * 2.35], [0.1, 1.6, 1.55])
        m.box('#f5ebce', [bx - side * 2.88, 2.54, z + j * 2.35], [0.35, 0.12, 1.8])
        if (h > 4) m.box('#50697b', [bx - side * 2.77, 3.85, z + j * 2.35], [0.1, 1.15, 1.45])
      }
      m.box('#6e6154', [bx - side * 2.86, 1.24, z - 1.23], [0.12, 2.29, 0.86])
      m.box('#d4e5dd', [bx - side * 2.94, 1.78, z - 1.23], [0.04, 0.69, 0.58])
      m.box('#d1cbbf', [x + side * 2.19, 0.24, z + 0.88], [0.36, 0.3, 3.9])
      m.box('#50936e', [x + side * 2.19, 0.54, z + 0.88], [0.41, 0.44, 3.84])
      const tx = x + side * 1.1
      m.rod('#72594b', [tx, 0.1, z], [tx, 3.4, z], 0.14, 0.09)
      m.oval('#487e65', [tx, 3.55, z], [1.55, 1.8, 1.65])
      m.oval('#82ae58', [tx + 0.5, 4.1, z + 0.4], [1.42, 1.46, 1.23])
      m.oval('#a5be60', [tx - 0.55, 3.3, z - 0.55], [1.05, 1.26, 1.2])
      m.oval('#989f92', [tx, 0.125, z], [1.18, 0.01, 1.85])
      if (i % 3 === 0) {
        m.rod('#536779', [tx, 0.1, z - 3], [tx, 5.8, z - 3], 0.065, 0.04)
        m.rod('#536779', [tx, 5.8, z - 3], [tx - side * 2, 6.25, z - 3], 0.05)
        m.box('#354758', [tx - side * 2, 6.22, z - 3], [0.87, 0.14, 0.3])
      }
    }
    for (let i = -4; i <= 4; i++) {
      const h = 8 + Math.abs((i * 13 + side * 4) % 11)
      m.rod('#849ab4', [i * 15, -1, side * 74], [i * 15, h, side * 74], 19, 0, 6)
      m.rod('#f6fafc', [i * 15, h * 0.73, side * 74], [i * 15, h + 0.1, side * 74], 5.1, 0, 6)
    }
  }
  return m.mesh()
}

const dark = '#172333',
  trim = '#394958',
  metal = '#9badb7'
export const eye = new T.Vector3(0, 1.24, 0)
export const mirrorAt = new T.Vector3(-0.71, 1.065, -0.56)
export const mirrorRotation = new T.Quaternion().setFromUnitVectors(
  new T.Vector3(0, 0, 1),
  eye.clone().sub(mirrorAt).normalize()
)

export function cabin() {
  const m = new Model()
  // Door waist, sloped windscreen frame, window seals and headliner.
  for (const x of [-0.49, 1.25]) {
    m.box(dark, [x, 0.5, 0.25], [0.095, 0.79, 2.9])
    m.box(trim, [x, 0.88, 0.25], [0.115, 0.058, 2.9])
    m.box(metal, [x, 0.815, 0.25], [0.12, 0.014, 2.9])
    m.rod(dark, [x, 0.84, -1.05], [x, 1.59, -0.29], 0.074, 0.054)
    m.rod(trim, [x, 0.9, -1.08], [x, 1.6, -0.32], 0.037)
    m.box(dark, [x, 1.575, 0.5], [0.13, 0.1, 1.75])
    m.box(dark, [x, 1.24, 0.53], [0.1, 0.73, 0.13])
    m.box(trim, [x, 1.24, 0.53], [0.113, 0.74, 0.073])
    m.box(dark, [x, 1.24, 1.25], [0.13, 0.74, 0.2])
  }
  m.box('#485465', [0.38, 1.66, 0.55], [1.85, 0.2, 1.86])
  m.box(dark, [0.38, 1.57, -0.34], [1.79, 0.095, 0.11])
  m.box(dark, [0.38, 0.63, 1.36], [1.78, 0.68, 0.16])
  m.box(trim, [0.38, 1.52, 1.36], [1.78, 0.14, 0.16])
  for (const x of [0, 0.77]) {
    m.box(dark, [x, 0.95, 1.24], [0.46, 0.19, 0.18])
    m.box(trim, [x, 1.106, 1.23], [0.285, 0.19, 0.155])
  }
  m.box(dark, [0.38, 0.605, -0.82], [1.78, 0.575, 0.71])
  m.box(trim, [0.38, 0.88, -0.83], [1.78, 0.055, 0.68], 0.035)
  m.box('#111d29', [0.38, 0.753, -0.45], [1.72, 0.19, 0.1])
  m.box(metal, [0.38, 0.824, -0.397], [1.72, 0.012, 0.012])
  m.oval(dark, [0, 0.928, -0.68], [0.285, 0.112, 0.23], 1)
  m.box('#0b1522', [0, 0.918, -0.497], [0.42, 0.184, 0.04])
  for (const x of [-0.09, 0.09]) {
    m.add(new T.TorusGeometry(0.058, 0.004, 4, 28), metal, [x, 0.939, -0.473])
    for (let j = 0; j < 11; j++) {
      const a = -0.6 + j * 0.43
      const pos = (r: number): Point => [x + r * Math.cos(a), 0.939 + r * Math.sin(a), -0.468]
      m.rod('#b0e4e2', pos(0.043), pos(0.05), 0.0016)
    }
    m.rod('#ff7444', [x, 0.939, -0.46], [x - 0.028, 0.961, -0.46], 0.003)
  }
  m.add(new T.TorusGeometry(0.18, 0.021, 8, 36).rotateX(-0.34), trim, [0, 0.881, -0.366])
  m.oval(trim, [0, 0.881, -0.366], [0.083, 0.072, 0.04], 1)
  for (const x of [-1, 1]) m.rod(trim, [0, 0.88, -0.366], [x * 0.174, 0.899, -0.37], 0.035, 0.017)
  m.rod(trim, [0, 0.88, -0.366], [0, 0.715, -0.31], 0.032, 0.015)
  m.box(dark, [0.46, 0.86, -0.56], [0.34, 0.225, 0.045], -0.19)
  m.box('#345469', [0.46, 0.86, -0.533], [0.31, 0.19, 0.015], -0.19)
  m.rod(dark, [-0.5, 0.884, -0.63], [-0.71, 0.997, -0.59], 0.038, 0.025)
  m.add(new T.BoxGeometry(0.326, 0.198, 0.045).applyQuaternion(mirrorRotation), dark, mirrorAt.toArray())
  return m.mesh()
}

// Bicycle faces -Z. Both wheels touch the road and the rider's feet meet opposite pedals.
export function cyclist() {
  const m = new Model()
  const orange = '#ff640d',
    blue = '#172646',
    skin = '#bc7151',
    teal = '#16c4be'
  const rear: Point = [0, 0.34, 0.54],
    front: Point = [0, 0.34, -0.54],
    hub: Point = [0, 0.32, 0.08],
    seat: Point = [0, 0.93, 0.22],
    head: Point = [0, 0.89, -0.39]
  m.oval('#374351', [0, 0.011, 0], [0.31, 0.009, 1.13], 1)
  for (const axle of [rear, front]) {
    m.add(new T.TorusGeometry(0.319, 0.021, 6, 32).rotateY(Math.PI / 2), dark, axle)
    m.add(new T.TorusGeometry(0.295, 0.008, 4, 32).rotateY(Math.PI / 2), metal, axle)
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5
      m.rod(metal, axle, [0, 0.34 + 0.295 * Math.cos(a), axle[2] + 0.295 * Math.sin(a)], 0.003, 0.003, 4)
    }
  }
  for (const [a, b] of [
    [rear, hub],
    [rear, seat],
    [seat, hub],
    [seat, head],
    [hub, head],
    [head, front],
  ])
    m.rod(teal, a, b, 0.019)
  m.rod(dark, head, [0, 1.04, -0.46], 0.016)
  m.rod(dark, [-0.3, 1.04, -0.46], [0.3, 1.04, -0.46], 0.015)
  m.oval(dark, seat, [0.095, 0.04, 0.15], 1)
  m.oval(blue, [0, 1.02, 0.19], [0.175, 0.13, 0.16], 1)
  m.rod(orange, [0, 1.04, 0.195], [0, 1.432, -0.035], 0.15, 0.193, 9)
  m.rod('#ffe499', [0, 1.205, 0.098], [0, 1.249, 0.073], 0.172, 0.177, 9)
  m.rod(skin, [0, 1.44, -0.05], [0, 1.58, -0.115], 0.07)
  m.oval(skin, [0, 1.635, -0.124], [0.106, 0.139, 0.119], 1)
  m.oval('#382e35', [0, 1.645, -0.04], [0.114, 0.125, 0.088], 1)
  m.oval('#ffefe0', [0, 1.728, -0.13], [0.145, 0.095, 0.166], 1)
  m.oval(teal, [0, 1.72, -0.216], [0.129, 0.044, 0.119], 1)
  m.oval(dark, [0, 1.66, -0.202], [0.112, 0.038, 0.059], 1)
  for (const side of [-1, 1]) {
    const hand: Point = [side * 0.255, 1.04, -0.46],
      elbow: Point = [side * 0.233, 1.16, -0.195]
    m.rod(orange, [side * 0.137, 1.41, -0.032], elbow, 0.074, 0.046)
    m.rod(skin, elbow, hand, 0.047, 0.035)
    m.oval(blue, hand, [0.048, 0.045, 0.064])
    const pedal: Point = [side * 0.14, 0.32 + 0.146 * side, 0.08 - 0.065 * side]
    const knee: Point = [side * 0.15, 0.61 + 0.142 * side, -0.154 - 0.085 * side]
    m.rod(blue, [side * 0.093, 1.015, 0.198], knee, 0.093, 0.058)
    m.rod('#2f4566', knee, pedal, 0.062, 0.036)
    m.rod(metal, hub, pedal, 0.013)
    m.oval('#f6f4da', pedal, [0.063, 0.049, 0.13], 1)
  }
  return m.mesh()
}
