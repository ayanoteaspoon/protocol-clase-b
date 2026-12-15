export const steps = [
  {
    title: 'En el espejo',
    description: 'La ciclista viene por la izquierda. Busca su chaqueta naranja en el espejo lateral.',
    z: 5.8,
    yaw: 35,
    pitch: -11,
  },
  {
    title: 'Punto ciego',
    description: 'Ahora está más cerca. Ya no aparece en el espejo ni se ve por el parabrisas. ¿Está libre la pista?',
    z: 1.1,
    yaw: 35,
    pitch: -11,
  },
  {
    title: 'Por la ventana',
    description: 'Al mirar sobre el hombro izquierdo ves a la ciclista. Sigue en el mismo lugar que en el paso 2.',
    z: 1.1,
    yaw: 112,
    pitch: -5,
  },
] as const

export interface View {
  yaw: number
  pitch: number
  zoom?: number
}

export function turn(view: View, dx: number, dy: number): View {
  return {
    yaw: Math.max(-135, Math.min(155, view.yaw + dx)),
    pitch: Math.max(-32, Math.min(25, view.pitch + dy)),
  }
}

export function lookFromPointer(base: View, nx: number, ny: number): View {
  return turn(base, -nx * 180, -ny * 45)
}

export const directions = {
  ArrowLeft: { label: 'Mirar a la izquierda', symbol: '←', dx: 20, dy: 0 },
  ArrowUp: { label: 'Mirar arriba', symbol: '↑', dx: 0, dy: 10 },
  ArrowDown: { label: 'Mirar abajo', symbol: '↓', dx: 0, dy: -10 },
  ArrowRight: { label: 'Mirar a la derecha', symbol: '→', dx: -20, dy: 0 },
}
