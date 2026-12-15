import type { ReactNode } from 'react'

const handbook =
  'https://mejoresconductores.conaset.cl/assets/data/pdf/B-ESP/Libro_para_la_conduccion_en_Chile_Clase_B_27-02-2026.pdf'

function Plate({
  title,
  page,
  section,
  children,
  note,
}: {
  title: string
  page: number
  section: string
  children: ReactNode
  note: string
}) {
  return (
    <figure
      aria-label={title}
      className="space-y-3 rounded-2xl border border-outline-variant bg-surface-container p-3 sm:p-5"
    >
      <h3 className="text-base font-semibold">{title}</h3>
      {children}
      <figcaption className="space-y-2 text-sm leading-relaxed text-on-surface-variant">
        <p>{note}</p>
        <a
          href={handbook + '#page=' + page}
          target="_blank"
          rel="noreferrer"
          className="block text-xs underline underline-offset-2"
        >
          CONASET · febrero de 2026 · pág. {page} · {section}
        </a>
      </figcaption>
    </figure>
  )
}

function Sign({ name, shape, children }: { name: string; shape: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-surface p-2 text-center">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="mx-auto size-20 sm:size-24">
        {shape}
      </svg>
      <p className="my-1 font-semibold">{name}</p>
      <p className="text-sm leading-snug text-on-surface-variant">{children}</p>
    </div>
  )
}

function Prohibition({ children }: { children: ReactNode }) {
  return (
    <>
      <circle cx="50" cy="50" r="44" fill="white" stroke="#cf1827" strokeWidth="9" />
      <g stroke="#131c27" strokeWidth="9" fill="none">
        {children}
      </g>
      <path d="M19 19L81 81" stroke="#cf1827" strokeWidth="9" />
    </>
  )
}

function Signs() {
  return (
    <Plate
      title="Reconoce la señal antes de actuar"
      page={150}
      section="Anexo 1 · Señales reglamentarias"
      note="PARE exige detenerse incluso si la vía está despejada. Con Ceda el Paso, reduce la velocidad y detente si es necesario para dar la preferencia."
    >
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <Sign
          name="Pare"
          shape={
            <>
              <path d="M31 4H69L96 31V69L69 96H31L4 69V31Z" fill="#c91526" stroke="white" strokeWidth="3" />
              <text x="50" y="60" textAnchor="middle" fontSize="29" fontWeight="800" fill="white">
                PARE
              </text>
            </>
          }
        >
          Octágono rojo. Detención total.
        </Sign>
        <Sign
          name="Ceda el Paso"
          shape={<path d="M7 13H93L50 88Z" strokeLinejoin="round" stroke="#cf1827" strokeWidth="10" fill="white" />}
        >
          Triángulo invertido. Da la preferencia.
        </Sign>
        <Sign
          name="No entrar"
          shape={
            <Prohibition>
              <path d="M50 82V29M32 41L50 23L68 41" />
            </Prohibition>
          }
        >
          Flecha recta tachada. No ingreses por aquí.
        </Sign>
        <Sign
          name="No virar en U"
          shape={
            <Prohibition>
              <path d="M69 79V42A19 19 0 0 0 31 42V68M17 55L31 70L45 55" />
            </Prohibition>
          }
        >
          Flecha curva tachada. No inviertas el sentido.
        </Sign>
      </div>
    </Plate>
  )
}

function Car({
  x,
  y,
  angle = 0,
  label,
  color,
}: {
  x: number
  y: number
  angle?: number
  label: string
  color: string
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${angle})`}>
        <rect x="-16" y="-26" width="32" height="52" rx="8" fill={color} />
        <path d="M-11 -17Q0 -21 11 -17L13 -10H-13ZM-12 12H12L10 19H-10Z" fill="#213247" />
        <path d="M-11 -22h6M5 -22h6" stroke="white" strokeWidth="3" />
      </g>
      <text y="7" textAnchor="middle" fontWeight="800" fill="#102132" fontSize="17">
        {label}
      </text>
    </g>
  )
}

function MixedLine() {
  return (
    <Plate
      title="Línea mixta · mira tu lado"
      page={82}
      section="Demarcaciones de pistas, de centro y bordes"
      note="A tiene la línea continua a su izquierda y no puede cruzarla. B tiene la segmentada a su izquierda. Solo puede cruzar si la maniobra está permitida, la señaliza y puede hacerla sin riesgo."
    >
      <svg
        viewBox="0 0 320 186"
        role="img"
        aria-label="Vista aérea. B baja por la izquierda junto a la línea segmentada. A sube por la derecha junto a la continua."
        className="mx-auto w-full max-w-md rounded-xl bg-[#314051]"
      >
        <path d="M156 0V186" stroke="white" strokeWidth="4" strokeDasharray="15 10" />
        <path d="M164 0V186M14 0V186M306 0V186" stroke="white" strokeWidth="3" />
        <Car x={83} y={48} angle={180} label="B" color="#ffc965" />
        <Car x={237} y={138} label="A" color="#7de5df" />
        <path
          d="M83 85V136M72 125L83 136L94 125M237 101V50M226 61L237 50L248 61"
          fill="none"
          strokeWidth="4"
          stroke="white"
        />
        <g fill="white" fontSize="16" fontWeight="600" textAnchor="middle">
          <text x="83" y="166">
            Segmentada
          </text>
          <text x="237" y="30">
            Continua
          </text>
        </g>
      </svg>
    </Plate>
  )
}

function Crossing() {
  return (
    <Plate
      title="¿Quién pasa primero?"
      page={84}
      section="La obligación de ceder el paso"
      note="B viene por la derecha de A. A reduce la velocidad y espera para que B pueda cruzar sin cambiar de velocidad ni trayectoria. Antes de avanzar, A comprueba que el cruce esté despejado."
    >
      <p className="text-sm">
        Cruce urbano de calles equivalentes, sin semáforo, señales de prioridad ni personal dirigiendo el tránsito.
        Ambos siguen recto.
      </p>
      <svg
        viewBox="0 0 320 244"
        role="img"
        aria-label="A sube desde abajo. B llega desde la derecha y avanza a la izquierda. B cruza primero y A espera."
        className="mx-auto w-full max-w-md rounded-xl bg-[#a7c5ad]"
      >
        <path d="M160 0V244M0 122H320" stroke="#314051" strokeWidth="108" />
        <path d="M160 0V68M160 176V244M0 122H106M214 122H320" stroke="white" strokeDasharray="10 7" strokeWidth="2" />
        <path d="M235 95H50M62 84L50 95L62 106" stroke="#ffc965" fill="none" strokeWidth="5" />
        <path d="M187 174V129M176 140L187 129L198 140" stroke="#7de5df" fill="none" strokeWidth="5" />
        <Car x={273} y={95} angle={-90} label="B" color="#ffc965" />
        <Car x={187} y={209} label="A" color="#7de5df" />
        <g fontSize="17" fontWeight="700" textAnchor="middle" fill="#102132">
          <text x="266" y="42">
            1 · Pasa
          </text>
          <text x="266" y="214">
            2 · Espera
          </text>
        </g>
      </svg>
    </Plate>
  )
}

function Stopping() {
  return (
    <Plate
      title="Si duplicas la velocidad"
      page={24}
      section="Variación de distancia de detención"
      note="La detención suma reacción y frenado. A igual tiempo de reacción recorres el doble antes de pisar el freno. En las mismas condiciones, el frenado se alarga aproximadamente al cuádruple."
    >
      <svg
        role="img"
        aria-label="Dos escalas relativas independientes. Reacción pasa de una a dos unidades y frenado de una a cuatro. No son metros."
        viewBox="0 0 320 188"
        className="mx-auto w-full max-w-lg rounded-xl bg-[#243649]"
      >
        {['Reacción', 'Frenado'].map((label, i) => (
          <g key={label} transform={`translate(14 ${i * 89 + 22})`} fontSize="16" fill="white">
            <text fontWeight="700">{label}</text>
            {[1, i === 0 ? 2 : 4].map((n, j) => (
              <g key={n} transform={`translate(0 ${j * 27 + 22})`}>
                <text y="5">{j ? 'Doble' : 'Inicial'}</text>
                {Array.from({ length: n }, (_, k) => (
                  <rect
                    key={k}
                    x={70 + 44 * k}
                    y="-12"
                    width="41"
                    height="20"
                    rx="3"
                    fill={i ? '#ffc965' : '#7de5df'}
                  />
                ))}
                <text x="260" y="5">
                  ×{n}
                </text>
              </g>
            ))}
          </g>
        ))}
      </svg>
      <p className="text-xs">
        Cada bloque representa la distancia inicial de esa fase. Compara las filas dentro de cada fase, no entre fases.
      </p>
    </Plate>
  )
}

function Night() {
  return (
    <Plate
      title="¿A qué distancia ves al peatón?"
      page={110}
      section="Distancias de visibilidad"
      note="Con luces bajas, el material reflectante permite distinguir al peatón mucho antes que la ropa oscura. Son ejemplos del manual, no distancias garantizadas."
    >
      <p className="text-sm">Mismas luces bajas, distinta ropa</p>
      <svg
        viewBox="0 0 320 156"
        role="img"
        aria-label="Con luces bajas: ropa oscura a 25 metros, clara a 60 y reflectante a 125."
        className="mx-auto w-full max-w-lg rounded-xl bg-[#18283d]"
      >
        {[25, 60, 125].map((distance, i) => (
          <g key={distance} transform={`translate(12 ${i * 50 + 25})`}>
            <text y="6" fontSize="15" fill="white">
              {['Oscura', 'Clara', 'Reflectante'][i]}
            </text>
            <path d={`M92 -4L${92 + distance * 1.14} -14V14L92 4Z`} fill="#fbe599" opacity=".26" />
            <g
              transform={`translate(${92 + distance * 1.14} 0)`}
              stroke={['#a1afbf', 'white', '#ffdf54'][i]}
              strokeWidth="4"
              strokeLinecap="round"
            >
              <circle cy="-12" r="2" />
              <path fill="none" d="M0 -5V4L-5 13M0 4L5 13M-6 0L0 -5L6 0" />
            </g>
            <text x="296" y="6" textAnchor="end" fontSize="16" fontWeight="600" fill="white">
              {distance} m
            </text>
          </g>
        ))}
      </svg>
    </Plate>
  )
}

export const diagrams = [
  { lesson: 'ch6-l1', heading: 'Señales verticales de tránsito', Figure: Signs },
  { lesson: 'ch6-l2', heading: 'Demarcaciones de pistas, centro y bordes de calzada', Figure: MixedLine },
  { lesson: 'ch6-l3', heading: 'Derecho preferente de paso y obligación de ceder el paso', Figure: Crossing },
  { lesson: 'ch2-l4', heading: 'La distancia de detención', Figure: Stopping },
  { lesson: 'ch7-l1', heading: 'Distancias de visibilidad nocturna según ropa y luces', Figure: Night },
]
