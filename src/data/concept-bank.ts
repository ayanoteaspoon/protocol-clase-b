import type { Question, TopicSlug, VisualKind } from '@/types/exam'

export type LearningTaskType = 'recall' | 'misconception' | 'predict' | 'scenario' | 'compare'

export interface ReviewedConceptItem extends Question {
  conceptId: string
  lessonId: string
  taskType: LearningTaskType
  commonError: string
  section: string
  edition: string
  reviewStatus: 'reviewed-original' | 'needs-human-legal-check'
}

const RAW_CONCEPT_BANK: Array<Omit<ReviewedConceptItem, 'source' | 'multiSelect' | 'optionExplanations' | 'manualExcerpt'>> = [
  {
    "id": "cb-c01-prev-1",
    "conceptId": "C01-prevenibles",
    "lessonId": "ch1-l1",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "misconception",
    "prompt": "¿Por qué el manual reemplaza el término «accidente» por «siniestro de tránsito»?",
    "options": [
      "Porque la mayoría ocurre por errores humanos evitables.",
      "Porque los hechos viales son inevitables y dependen del azar.",
      "Porque solo aplica cuando intervienen vehículos pesados.",
      "Porque la ley prohíbe usar esa palabra en partes policiales."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Llamarlos siniestros destaca que tienen causas conocidas y prevenibles, no son obra del azar.",
    "commonError": "Creer que un choque es mala suerte inevitable.",
    "manualPage": 6,
    "section": "Los siniestros de tránsito",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-prev-2",
    "conceptId": "C01-prevenibles",
    "lessonId": "ch1-l1",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "recall",
    "prompt": "Según el manual, ¿cuál es el factor principal detrás de la mayoría de los siniestros de tránsito?",
    "options": [
      "Fallas mecánicas de fábrica.",
      "Errores humanos en la conducción.",
      "Condiciones climáticas extremas.",
      "Falta de señalización en autopistas."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El factor humano (distracción, velocidad, alcohol, imprudencia) explica la gran mayoría de los siniestros.",
    "commonError": "Atribuir la causa principal al clima o al vehículo.",
    "manualPage": 6,
    "section": "Los siniestros de tránsito",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-prev-3",
    "conceptId": "C01-prevenibles",
    "lessonId": "ch1-l1",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "predict",
    "prompt": "Si una persona conductora asume que los siniestros ocurren por «mala suerte», ¿qué consecuencia práctica suele producirse?",
    "options": [
      "Aumenta su distancia de seguridad en lluvia.",
      "Revisa con mayor frecuencia la presión de sus neumáticos.",
      "Subestima la prevención y mantiene conductas de riesgo.",
      "Reduce su velocidad al acercarse a cruces escolares."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Ver el siniestro como azar lleva a no corregir errores evitables como distraerse o exceder la velocidad.",
    "commonError": "Pensar que la actitud del conductor no influye en el riesgo.",
    "manualPage": 6,
    "section": "Los siniestros de tránsito",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-prev-4",
    "conceptId": "C01-prevenibles",
    "lessonId": "ch1-l1",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "scenario",
    "prompt": "En un cruce urbano con buena visibilidad, dos autos colisionan porque uno no respetó el disco PARE. ¿Qué demuestra este caso según el Capítulo 1?",
    "options": [
      "Que el diseño urbano impide evitar choques.",
      "Que fue un hecho fortuito imposible de anticipar.",
      "Que solo los siniestros en carretera son prevenibles.",
      "Que el siniestro era evitable cumpliendo la norma."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Un siniestro causado por incumplir una señal refleja una conducta humana evitable.",
    "commonError": "Confundir infracción evitable con hecho fortuito.",
    "manualPage": 6,
    "section": "Los siniestros de tránsito",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-cost-1",
    "conceptId": "C01-costos",
    "lessonId": "ch1-l1",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "recall",
    "prompt": "En la clasificación del manual, ¿a qué categoría pertenecen las horas de trabajo perdidas tras un siniestro?",
    "options": [
      "Costos humanos.",
      "Costos sanitarios.",
      "Costos administrativos.",
      "Costos materiales."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Los costos humanos incluyen la pérdida de capacidad productiva, sufrimiento físico y daño psicológico.",
    "commonError": "Clasificar las horas de trabajo perdidas como costo material.",
    "manualPage": 7,
    "section": "Costos de los siniestros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-cost-2",
    "conceptId": "C01-costos",
    "lessonId": "ch1-l1",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "scenario",
    "prompt": "Tras un choque, se debe pagar la reparación de un poste eléctrico y el servicio de grúa. ¿Qué tipo de costo representan?",
    "options": [
      "Costos administrativos.",
      "Costos materiales.",
      "Costos sanitarios.",
      "Costos humanos."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Daños a vehículos, infraestructura pública y traslado en grúa corresponden a costos materiales.",
    "commonError": "Confundir reparación de infraestructura con costo administrativo.",
    "manualPage": 7,
    "section": "Costos de los siniestros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-cost-3",
    "conceptId": "C01-costos",
    "lessonId": "ch1-l1",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "compare",
    "prompt": "¿Qué diferencia un costo sanitario de un costo administrativo tras un siniestro?",
    "options": [
      "El sanitario solo aplica en autopistas; el administrativo, en ciudad.",
      "El sanitario cubre grúas; el administrativo, daños al pavimento.",
      "El sanitario cubre ambulancia y rehabilitación.",
      "No existe diferencia: ambos se agrupan bajo costos materiales."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Los costos sanitarios abarcan atención médica y rehabilitación; los administrativos, gestión policial, judicial y seguros.",
    "commonError": "Mezclar gastos médicos con trámites policiales o de seguros.",
    "manualPage": 7,
    "section": "Costos de los siniestros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-cost-4",
    "conceptId": "C01-costos",
    "lessonId": "ch1-l1",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "recall",
    "prompt": "Según los estudios citados en el manual, ¿cuántas personas cercanas se ven afectadas en promedio por cada fallecido en el tránsito?",
    "options": [
      "Alrededor de 10 personas.",
      "Alrededor de 30 personas.",
      "Alrededor de 300 personas.",
      "Alrededor de 100 personas."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El manual cita que cerca de 100 personas cercanas (familiares y amigos) sufren impacto directo por cada víctima fatal.",
    "commonError": "Subestimar el alcance social de una muerte vial.",
    "manualPage": 7,
    "section": "Costos de los siniestros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-dat-1",
    "conceptId": "C01-interpretar-datos",
    "lessonId": "ch1-l2",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "recall",
    "prompt": "Según los datos del manual (período quinquenal hasta 2022, registro a 48 horas), ¿dónde se concentra la mayor cantidad de siniestros?",
    "options": [
      "En zonas urbanas.",
      "En autopistas concesionadas.",
      "En zonas rurales.",
      "En cruces ferroviarios."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La mayoría de los siniestros ocurre en zonas urbanas por mayor densidad de tránsito, aunque los fallecidos son más frecuentes en vías interurbanas.",
    "commonError": "Confundir dónde hay más siniestros con dónde hay más fallecidos.",
    "manualPage": 8,
    "section": "Estadísticas de siniestros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-dat-2",
    "conceptId": "C01-interpretar-datos",
    "lessonId": "ch1-l2",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "compare",
    "prompt": "Al comparar vías urbanas e interurbanas en los datos del manual, ¿qué patrón describe mejor la gravedad?",
    "options": [
      "Más siniestros y más fallecidos en ciudad.",
      "Más siniestros en ciudad.",
      "Igual cantidad de siniestros y fallecidos en ambas.",
      "Más siniestros en carreteras y más fallecidos en pasajes."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "En ciudad ocurren más choques por congestión, pero en carreteras la mayor velocidad eleva la letalidad.",
    "commonError": "Suponer que la ciudad concentra también la mayoría de las muertes.",
    "manualPage": 8,
    "section": "Estadísticas de siniestros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-dat-3",
    "conceptId": "C01-interpretar-datos",
    "lessonId": "ch1-l2",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "predict",
    "prompt": "Si un peatón es atropellado a 50 km/h en vez de 30 km/h, ¿cómo cambia la probabilidad de que muera según el manual?",
    "options": [
      "Aumenta cerca de 2 veces.",
      "Aumenta cerca de 4 veces.",
      "Aumenta cerca de 8 veces.",
      "Permanece casi igual."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El manual indica que pasar de 30 a 50 km/h multiplica aproximadamente por 8 la probabilidad de muerte del peatón.",
    "commonError": "Creer que subir 20 km/h solo duplica el riesgo.",
    "manualPage": 8,
    "section": "Estadísticas de siniestros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-dat-4",
    "conceptId": "C01-interpretar-datos",
    "lessonId": "ch1-l2",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "misconception",
    "prompt": "Al leer la cifra del manual de ~27% de conductores fallecidos entre 18 y 29 años, ¿qué interpretación es correcta?",
    "options": [
      "El 27% de todos los jóvenes del país muere conduciendo.",
      "Incluye únicamente a pasajeros menores de edad.",
      "Es una proyección estimada para la próxima década sin base histórica.",
      "Corresponde al porcentaje sobre el total de conductores fallecidos en el período citado."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El porcentaje mide la proporción dentro de los conductores fallecidos en la serie histórica citada en el manual.",
    "commonError": "Confundir el denominador de la tasa.",
    "manualPage": 8,
    "section": "Estadísticas de siniestros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-sis-1",
    "conceptId": "C01-sistema-seguro",
    "lessonId": "ch1-l2",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "recall",
    "prompt": "¿Cuál es la premisa central del enfoque «Sistema Seguro» presentado en el manual?",
    "options": [
      "Asumir que las personas cometen errores.",
      "Eliminar todos los vehículos particulares del centro.",
      "Sancionar únicamente al peatón cuando cruza fuera de esquina.",
      "Reemplazar la educación vial por conducción autónoma."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El Sistema Seguro acepta la falibilidad humana y combina vías, velocidades y vehículos seguros para evitar muertes.",
    "commonError": "Pensar que basta con castigar al conductor sin mejorar el entorno.",
    "manualPage": 9,
    "section": "Sistema Seguro",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-sis-2",
    "conceptId": "C01-sistema-seguro",
    "lessonId": "ch1-l2",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "scenario",
    "prompt": "En una calle con frecuente cruce de escolares, la municipalidad instala resaltos y reduce la velocidad máxima a 30 km/h. ¿Qué principio del Sistema Seguro aplica?",
    "options": [
      "Trasladar toda la responsabilidad al menor.",
      "Adecuar la velocidad e infraestructura a la tolerancia del cuerpo humano.",
      "Aumentar el flujo vehicular para despejar rápido la cuadra.",
      "Exigir casco obligatorio a todos los peatones."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Reducir velocidades y adaptar la vía protege a usuarios vulnerables ante un eventual error humano.",
    "commonError": "Creer que las medidas físicas solo buscan entorpecer el tráfico.",
    "manualPage": 9,
    "section": "Sistema Seguro",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-sis-3",
    "conceptId": "C01-sistema-seguro",
    "lessonId": "ch1-l2",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "compare",
    "prompt": "¿En qué se diferencia el enfoque tradicional del enfoque Sistema Seguro?",
    "options": [
      "El tradicional exige licencia; el Sistema Seguro la elimina.",
      "El tradicional prohíbe las carreteras; el Sistema Seguro prohíbe las rotondas.",
      "El tradicional culpa solo al usuario.",
      "No tienen diferencias operativas en el diseño vial."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El Sistema Seguro integra responsabilidad compartida de infraestructura, vehículos, velocidades y usuarios.",
    "commonError": "Reducir la seguridad vial únicamente a multas individuales.",
    "manualPage": 9,
    "section": "Sistema Seguro",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c01-sis-4",
    "conceptId": "C01-sistema-seguro",
    "lessonId": "ch1-l2",
    "chapter": 1,
    "topic": "siniestros-transito",
    "taskType": "predict",
    "prompt": "Cuando un vehículo moderno cuenta con zonas de deformación programada y la vía tiene barreras que absorben impactos, ¿qué busca el Sistema Seguro?",
    "options": [
      "Evitar que cualquier vehículo supere los 20 km/h.",
      "Eliminar la necesidad de usar cinturón de seguridad.",
      "Impedir que se activen los airbags en choques frontales.",
      "Disipar energía para que un error humano no termine en muerte o lesión grave."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La combinación de vehículo seguro y vía tolerante reduce la energía transferida a los ocupantes.",
    "commonError": "Creer que los elementos pasivos reemplazan el cinturón.",
    "manualPage": 9,
    "section": "Sistema Seguro",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-test-1",
    "conceptId": "C02-testigos",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "recall",
    "prompt": "En el esquema del tablero de instrumentos, ¿qué elemento registra la distancia total o parcial recorrida (odómetro)?",
    "options": [
      "Elemento C (contador digital central).",
      "Elemento A (dial izquierdo 0–8).",
      "Elemento B (dial derecho 0–200).",
      "Elemento D (medidor inferior C–H)."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El contador digital central (C) corresponde al odómetro, que registra los kilómetros recorridos; A es el tacómetro, B el velocímetro y D la temperatura.",
    "commonError": "Confundir el odómetro (distancia) con el tacómetro (RPM) o velocímetro (km/h).",
    "manualPage": 11,
    "section": "Panel de instrumentos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-21.svg",
    "imageAlt": "Esquema simplificado de tablero sin etiquetas de nombre: A es un dial izquierdo graduado de 0 a 8, B es un dial derecho graduado de 0 a 200, C es un contador numérico digital central y D es un indicador inferior marcado C a H.",
    "visualKind": "diagram"
  },
  {
    "id": "cb-c02-test-2",
    "conceptId": "C02-testigos",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "scenario",
    "prompt": "Mientras conduces, se enciende en el tablero una luz testigo roja de presión de aceite. ¿Qué debes hacer?",
    "options": [
      "Seguir hasta tu destino porque es solo un recordatorio de mantención.",
      "Detenerte en un lugar seguro y apagar el motor de inmediato.",
      "Acelerar para que la bomba de aceite trabaje más rápido.",
      "Cambiar a luz alta para comprobar el sistema eléctrico."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Los testigos rojos indican fallas graves; seguir circulando con baja presión de aceite puede fundir el motor.",
    "commonError": "Tratar un testigo rojo de aceite como un aviso menor.",
    "manualPage": 12,
    "section": "Luces de advertencia",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-test-3",
    "conceptId": "C02-testigos",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "predict",
    "prompt": "Si al activar el intermitente su luz testigo en el tablero parpadea mucho más rápido de lo normal, ¿qué falla es más probable?",
    "options": [
      "Falta de líquido de frenos.",
      "Sobrecalentamiento del motor.",
      "Una ampolleta quemada o falla en el circuito de ese lado.",
      "Desgaste de las pastillas delanteras."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El parpadeo acelerado suele avisar que una luz intermitente exterior está quemada o desconectada.",
    "commonError": "Ignorar el cambio de ritmo del testigo.",
    "manualPage": 12,
    "section": "Luces de advertencia",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-test-4",
    "conceptId": "C02-testigos",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "compare",
    "prompt": "¿Qué diferencia general existe entre un testigo luminoso rojo y uno amarillo/ámbar en el tablero?",
    "options": [
      "Ambos significan exactamente lo mismo según el fabricante.",
      "El rojo indica luces altas; el amarillo indica combustible lleno.",
      "El rojo es solo para vehículos diésel; el amarillo, para bencineros.",
      "El rojo exige detención inmediata o revisión urgente."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El código de colores distingue alerta crítica (rojo) de advertencia preventiva (amarillo/ámbar).",
    "commonError": "No distinguir urgencia entre testigos rojos y amarillos.",
    "manualPage": 12,
    "section": "Luces de advertencia",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-sist-1",
    "conceptId": "C02-sistemas",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "recall",
    "prompt": "¿Cuál es la función principal del sistema de lubricación en el motor?",
    "options": [
      "Reducir el roce y desgaste entre piezas móviles metálicas.",
      "Enfriar exclusivamente los discos de freno.",
      "Aumentar la presión de los neumáticos en carretera.",
      "Regular el voltaje de las luces bajas."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El aceite forma una película entre piezas móviles para disminuir fricción, desgaste y calor.",
    "commonError": "Creer que el aceite solo sirve para enfriar el radiador.",
    "manualPage": 13,
    "section": "El motor y sus sistemas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-sist-2",
    "conceptId": "C02-sistemas",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "predict",
    "prompt": "Si el nivel de líquido refrigerante baja demasiado o falla el electroventilador, ¿qué ocurre en el motor?",
    "options": [
      "Disminuye el consumo de combustible.",
      "Se sobrecalienta y puede sufrir daños graves.",
      "Mejora la respuesta del freno de servicio.",
      "Se bloquea automáticamente la dirección hidráulica."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El sistema de refrigeración mantiene la temperatura de trabajo; sin él el motor se sobrecalienta.",
    "commonError": "Subestimar una fuga de refrigerante.",
    "manualPage": 13,
    "section": "El motor y sus sistemas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-sist-3",
    "conceptId": "C02-sistemas",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "scenario",
    "prompt": "El vehículo presenta dificultad para arrancar en frío y las luces bajan de intensidad con el motor apagado. ¿Qué sistema conviene revisar primero?",
    "options": [
      "Sistema de escape.",
      "Suspensión trasera.",
      "Batería y sistema eléctrico de carga.",
      "Filtro de aire de cabina."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Una batería descargada o con bornes sulfatados reduce la energía de arranque e iluminación.",
    "commonError": "Atribuir fallas eléctricas de arranque al sistema de escape.",
    "manualPage": 14,
    "section": "Sistema eléctrico",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-sist-4",
    "conceptId": "C02-sistemas",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "misconception",
    "prompt": "¿Por qué es peligroso un tubo de escape roto o con fugas bajo la cabina?",
    "options": [
      "Porque solo aumenta levemente el ruido exterior sin otros riesgos.",
      "Porque desinfla los neumáticos traseros.",
      "Porque impide el funcionamiento del limpiaparabrisas.",
      "Porque puede ingresar monóxido de carbono tóxico e inodoro al habitáculo."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El monóxido de carbono es inodoro y puede causar somnolencia grave o intoxicación dentro del vehículo.",
    "commonError": "Creer que una fuga de escape es solo un problema acústico.",
    "manualPage": 14,
    "section": "Sistema de escape",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-trans-1",
    "conceptId": "C02-transmision",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "recall",
    "prompt": "En un vehículo con caja manual, ¿qué función cumple el pedal de embrague?",
    "options": [
      "Acoplar y desacoplar el motor de la caja de cambios.",
      "Aumentar la presión del líquido de frenos.",
      "Bloquear las ruedas traseras al estacionar.",
      "Cambiar la intensidad de las luces de posición."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Al presionar el embrague se desconecta la transmisión del motor para pasar marchas suavemente.",
    "commonError": "Confundir la función del embrague con el freno motor.",
    "manualPage": 15,
    "section": "Sistema de transmisión",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-trans-2",
    "conceptId": "C02-transmision",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "misconception",
    "prompt": "Al bajar una pendiente larga y pronunciada, ¿qué error común debe evitarse?",
    "options": [
      "Usar una marcha baja para aprovechar el freno del motor.",
      "Bajar con el pedal del embrague presionado o en neutro.",
      "Mantener distancia con el vehículo que va adelante.",
      "Observar la señalización de pendiente."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Ir en neutro o desembragado elimina la retención del motor y sobrecarga los frenos hasta recalentarlos.",
    "commonError": "Creer que bajar en neutro ahorra combustible sin riesgo.",
    "manualPage": 15,
    "section": "Sistema de transmisión",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-trans-3",
    "conceptId": "C02-transmision",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "compare",
    "prompt": "¿Qué diferencia hay entre circular en una marcha baja (1ª o 2ª) y una marcha alta (4ª o 5ª)?",
    "options": [
      "Las marchas altas sirven solo para retroceder.",
      "Las marchas bajas consumen menos combustible en autopista.",
      "Las marchas bajas entregan más fuerza.",
      "No hay diferencia en la fuerza transmitida a las ruedas."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Las marchas bajas multiplican la fuerza para partir o subir pendientes; las altas reducen revoluciones en velocidad crucero.",
    "commonError": "Intentar subir pendientes pronunciadas en marchas muy altas.",
    "manualPage": 15,
    "section": "Sistema de transmisión",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-trans-4",
    "conceptId": "C02-transmision",
    "lessonId": "ch2-l1",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "predict",
    "prompt": "Si mantienes el pie apoyado levemente sobre el pedal del embrague mientras conduces normalmente, ¿qué sucede?",
    "options": [
      "Aumenta la vida útil del motor.",
      "Se desactiva el sistema ABS.",
      "Mejora la estabilidad en curvas cerradas.",
      "Se produce desgaste prematuro del disco de embrague."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Mantener el pie sobre el embrague provoca roce parcial continuo y desgasta el disco.",
    "commonError": "Usar el pedal de embrague como descansapiés.",
    "manualPage": 15,
    "section": "Sistema de transmisión",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-fren-1",
    "conceptId": "C02-frenos",
    "lessonId": "ch2-l2",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "recall",
    "prompt": "¿Cuál es la función principal del sistema antibloqueo de frenos (ABS) en una frenada de emergencia?",
    "options": [
      "Evitar que las ruedas se bloqueen.",
      "Acortar siempre a la mitad la distancia en hielo.",
      "Activar automáticamente el freno de estacionamiento.",
      "Aumentar la velocidad de giro del motor."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El ABS evita el bloqueo de ruedas y permite seguir dirigiendo el vehículo mientras se frena a fondo.",
    "commonError": "Creer que el ABS permite ignorar la distancia de seguridad.",
    "manualPage": 17,
    "section": "Los frenos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-fren-2",
    "conceptId": "C02-frenos",
    "lessonId": "ch2-l2",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "scenario",
    "prompt": "Al pisar el freno notas el pedal esponjoso o que desciende más de lo habitual. ¿Qué debes hacer?",
    "options": [
      "Bombear rápido y seguir viaje hasta el próximo mes.",
      "Hacer revisar el sistema de frenos de inmediato por posible fuga o aire.",
      "Usar solo el freno de mano en carretera.",
      "Bajar la presión de los neumáticos delanteros."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Un pedal esponjoso o largo advierte pérdida de líquido o aire en el circuito hidráulico.",
    "commonError": "Postergar la revisión de un síntoma crítico de frenado.",
    "manualPage": 17,
    "section": "Los frenos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-fren-3",
    "conceptId": "C02-frenos",
    "lessonId": "ch2-l2",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "compare",
    "prompt": "¿Qué diferencia al freno de servicio del freno de estacionamiento?",
    "options": [
      "El de estacionamiento se usa para frenar en autopista.",
      "El de servicio es mecánico y el de estacionamiento es siempre hidráulico.",
      "El de servicio actúa sobre todas las ruedas en marcha.",
      "Ambos cumplen exactamente la misma función en curvas."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El freno de servicio detiene el vehículo en circulación; el de estacionamiento (generalmente sobre ruedas traseras) lo mantiene inmóvil.",
    "commonError": "Usar el freno de mano como freno habitual en marcha.",
    "manualPage": 16,
    "section": "Los frenos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-fren-4",
    "conceptId": "C02-frenos",
    "lessonId": "ch2-l2",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "predict",
    "prompt": "Con el motor apagado, un vehículo con servofreno puede sentirse con el pedal muy duro. ¿Por qué ocurre?",
    "options": [
      "Porque el freno de mano quedó desconectado.",
      "Porque se congeló el líquido de frenos.",
      "Porque las pastillas están nuevas.",
      "Porque el servofreno necesita el motor encendido para generar asistencia."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El servofreno amplifica la fuerza del pie usando vacío o asistencia del motor en marcha.",
    "commonError": "Asumir que la dureza con motor apagado significa frenos trabados.",
    "manualPage": 16,
    "section": "Los frenos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-neum-1",
    "conceptId": "C02-neumaticos",
    "lessonId": "ch2-l2",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "recall",
    "prompt": "El diagrama muestra un neumático con la banda central lisa y los bordes aún con dibujo. ¿Cuál es la causa más probable?",
    "options": [
      "Exceso de presión de aire.",
      "Presión de aire insuficiente.",
      "Falla de amortiguadores traseros.",
      "Desbalanceo en las llantas."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La sobrepresión abomba el centro de la banda de rodamiento y concentra allí el desgaste prematuro.",
    "commonError": "Confundir sobrepresión (desgaste central) con baja presión (desgaste en bordes).",
    "manualPage": 19,
    "section": "Los neumáticos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-16.svg",
    "imageAlt": "Esquema transversal de un neumático donde la zona central de la banda de rodamiento está desgastada y ambos bordes laterales conservan profundidad.",
    "visualKind": "diagram"
  },
  {
    "id": "cb-c02-neum-3",
    "conceptId": "C02-neumaticos",
    "lessonId": "ch2-l2",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "predict",
    "prompt": "Si circulas con neumáticos con presión muy inferior a la recomendada por el fabricante, ¿qué ocurre?",
    "options": [
      "Disminuye la temperatura del neumático en carretera.",
      "Se reduce la distancia de frenado en pavimento mojado.",
      "Se desgastan más por los bordes laterales.",
      "Se desgastan únicamente en la franja central."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La baja presión deforma los flancos, aumenta la resistencia al rodamiento y eleva el riesgo de reventón.",
    "commonError": "Creer que desinflar los neumáticos mejora la seguridad en asfalto.",
    "manualPage": 19,
    "section": "Los neumáticos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-neum-4",
    "conceptId": "C02-neumaticos",
    "lessonId": "ch2-l2",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "compare",
    "prompt": "¿Cuándo debe medirse la presión de inflado de los neumáticos para obtener una lectura correcta?",
    "options": [
      "Inmediatamente después de un viaje largo en autopista.",
      "Únicamente con el vehículo cargado al máximo.",
      "Solo cuando se cambia el aceite del motor.",
      "En frío, antes de haber recorrido largas distancias."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El rodamiento calienta el aire interno y eleva la presión; medir en frío entrega el valor real indicado por el fabricante.",
    "commonError": "Medir la presión con los neumáticos calientes.",
    "manualPage": 18,
    "section": "Los neumáticos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-luc-1",
    "conceptId": "C02-luces",
    "lessonId": "ch2-l3",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "recall",
    "prompt": "En la parte trasera del vehículo, ¿de qué color son las luces que se encienden al pisar el pedal de freno?",
    "options": [
      "Rojas.",
      "Ámbar o amarillas.",
      "Blancas.",
      "Azules."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Las luces de freno traseras son rojas e intensas para advertir desaceleración; las de retroceso son blancas.",
    "commonError": "Confundir luces de freno (rojas) con retroceso (blancas).",
    "manualPage": 21,
    "section": "Las luces",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-luc-2",
    "conceptId": "C02-luces",
    "lessonId": "ch2-l3",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "compare",
    "prompt": "¿Qué diferencia funcional existe entre las luces bajas y las luces altas?",
    "options": [
      "Las bajas son para carretera y las altas para estacionamientos.",
      "Las bajas iluminan sin encandilar al tránsito cercano.",
      "Las bajas son amarillas y las altas son siempre rojas.",
      "No hay diferencia en el ángulo del haz luminoso."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Las luces bajas apuntan hacia abajo para evitar deslumbramiento; las altas proyectan lejos en vías oscuras sin tránsito de frente.",
    "commonError": "Usar luces altas detrás de otro vehículo o en zona urbana iluminada.",
    "manualPage": 20,
    "section": "Las luces",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-luc-3",
    "conceptId": "C02-luces",
    "lessonId": "ch2-l3",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "scenario",
    "prompt": "Ves que el vehículo delante de ti enciende dos luces blancas en la parte trasera. ¿Qué maniobra indica?",
    "options": [
      "Que está frenando de emergencia.",
      "Que activó las luces de estacionamiento.",
      "Que engranó la marcha atrás.",
      "Que va a virar a la derecha."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Las luces blancas traseras indican marcha atrás; las rojas indican freno y las amarillas intermitentes indican viraje.",
    "commonError": "Confundir luz de retroceso con luz de freno.",
    "manualPage": 21,
    "section": "Las luces",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-luc-4",
    "conceptId": "C02-luces",
    "lessonId": "ch2-l3",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "misconception",
    "prompt": "¿Para qué sirven las luces de advertencia de peligro (doble intermitente)?",
    "options": [
      "Para estacionar en doble fila frente a un colegio.",
      "Para circular más rápido en zonas con neblina.",
      "Para tener prioridad al cruzar una intersección sin semáforo.",
      "Para advertir detención por emergencia o peligro en la vía."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Las luces de emergencia advierten una situación de peligro o avería, no autorizan a estacionar en lugares prohibidos.",
    "commonError": "Usar las luces de emergencia como permiso para mal estacionar.",
    "manualPage": 21,
    "section": "Las luces",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-dist-1",
    "conceptId": "C02-distancia-detencion",
    "lessonId": "ch2-l4",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "recall",
    "prompt": "¿Qué dos distancias componen la distancia total de detención de un vehículo?",
    "options": [
      "Distancia de reacción y distancia de frenado.",
      "Distancia de adelantamiento y distancia de giro.",
      "Distancia entre ejes y ancho de la calzada.",
      "Distancia de visibilidad y ancho de berma."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La distancia de detención suma lo recorrido mientras reaccionas más lo recorrido mientras el vehículo frena.",
    "commonError": "Olvidar que el auto avanza durante el tiempo de reacción.",
    "manualPage": 23,
    "section": "Distancia de detención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-dist-2",
    "conceptId": "C02-distancia-detencion",
    "lessonId": "ch2-l4",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "predict",
    "prompt": "Observa el diagrama al duplicar la velocidad (de V a 2V). ¿Qué representa el Tramo B que crece cuatro veces?",
    "options": [
      "La distancia de reacción.",
      "La distancia de frenado.",
      "El tiempo de reacción humana.",
      "La longitud total del vehículo."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Al duplicar la velocidad, la distancia de reacción se duplica (×2) y la distancia de frenado se cuadruplica (×4).",
    "commonError": "Creer que la distancia de frenado crece de forma lineal con la velocidad.",
    "manualPage": 24,
    "section": "Distancia de detención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-17.svg",
    "imageAlt": "Dos barras horizontales comparando velocidad V y 2V: el primer segmento (tramo A) pasa de longitud 1 a 2, y el segundo segmento (tramo B) pasa de longitud 1 a 4.",
    "visualKind": "diagram"
  },
  {
    "id": "cb-c02-dist-3",
    "conceptId": "C02-distancia-detencion",
    "lessonId": "ch2-l4",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "compare",
    "prompt": "¿Qué factores aumentan principalmente la distancia de reacción versus la distancia de frenado?",
    "options": [
      "Ambas dependen exclusivamente del peso del maletero.",
      "La lluvia aumenta la de reacción; la distracción aumenta solo la de frenado.",
      "Fatiga o distracción aumentan la de reacción.",
      "Ninguna cambia con el estado de quien conduce."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El estado psicofísico del conductor afecta el tiempo de reacción; el estado de vía, frenos y neumáticos afecta el frenado.",
    "commonError": "Mezclar factores humanos (reacción) con factores físicos de adherencia (frenado).",
    "manualPage": 23,
    "section": "Distancia de detención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-dist-4",
    "conceptId": "C02-distancia-detencion",
    "lessonId": "ch2-l4",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "scenario",
    "prompt": "Conduces cansado bajo lluvia intensa. ¿Cómo se ve afectada tu distancia total de detención?",
    "options": [
      "Solo aumenta la distancia de reacción.",
      "Solo aumenta la distancia de frenado.",
      "No cambia si el vehículo tiene frenos ABS.",
      "Aumentan tanto la distancia de reacción como la de frenado."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El cansancio retrasa la reacción y la lluvia reduce la adherencia, alargando ambos tramos.",
    "commonError": "Confiar en que el ABS compensa el cansancio y la lluvia.",
    "manualPage": 24,
    "section": "Distancia de detención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-curv-1",
    "conceptId": "C02-fisica-curva",
    "lessonId": "ch2-l4",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "predict",
    "prompt": "¿Qué ocurre con la fuerza centrífuga si entras a una curva al doble de velocidad?",
    "options": [
      "Aumenta cuatro veces.",
      "Aumenta al doble.",
      "Disminuye a la mitad.",
      "No cambia si el volante gira suave."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La fuerza centrífuga crece con el cuadrado de la velocidad, empujando el vehículo hacia el exterior de la curva.",
    "commonError": "Subestimar cuánto crece la fuerza lateral en curva.",
    "manualPage": 25,
    "section": "Fuerzas en la conducción",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-curv-2",
    "conceptId": "C02-fisica-curva",
    "lessonId": "ch2-l4",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "scenario",
    "prompt": "Al aproximarte a una curva cerrada en carretera, ¿cuál es la secuencia más segura?",
    "options": [
      "Frenar bruscamente dentro de la curva.",
      "Reducir la velocidad antes de entrar.",
      "Poner neutro antes de girar el volante.",
      "Invadir la pista contraria para enderezar la trayectoria."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Frenar antes de la curva mantiene la adherencia disponible para el giro; acelerar suave al salir estabiliza.",
    "commonError": "Frenar tarde ya dentro de la curva.",
    "manualPage": 25,
    "section": "Fuerzas en la conducción",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-curv-3",
    "conceptId": "C02-fisica-curva",
    "lessonId": "ch2-l4",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "recall",
    "prompt": "Al tomar la curva hacia la izquierda mostrada en el diagrama, ¿qué flecha indica la dirección de la fuerza centrífuga?",
    "options": [
      "Ninguna; la fuerza apunta hacia atrás.",
      "Flecha 2, hacia el borde interior izquierdo.",
      "Flecha 1, hacia el borde exterior derecho.",
      "Ambas flechas con igual intensidad."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La inercia tiende a seguir recto y empuja el vehículo hacia el borde exterior de la curva (flecha 1).",
    "commonError": "Confundir la fuerza centrífuga hacia el exterior con el giro hacia el interior.",
    "manualPage": 25,
    "section": "Fuerzas en la conducción",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-20.svg",
    "imageAlt": "Vista superior de un vehículo tomando una curva hacia la izquierda, con la flecha 1 apuntando hacia el borde exterior derecho y la flecha 2 hacia el borde interior izquierdo.",
    "visualKind": "diagram"
  },
  {
    "id": "cb-c02-curv-4",
    "conceptId": "C02-fisica-curva",
    "lessonId": "ch2-l4",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "compare",
    "prompt": "¿Qué efecto tiene el radio de la curva sobre la fuerza centrífuga a igual velocidad?",
    "options": [
      "Solo influye en vehículos con remolque.",
      "Mientras más cerrada la curva, menor es la fuerza centrífuga.",
      "El radio de la curva no influye en la estabilidad.",
      "Mientras más cerrada la curva, mayor es la fuerza centrífuga."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "A igual velocidad, una curva más cerrada exige mayor agarre lateral porque la fuerza centrífuga aumenta.",
    "commonError": "Mantener la misma velocidad de curvas amplias en curvas cerradas.",
    "manualPage": 25,
    "section": "Fuerzas en la conducción",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-prot-1",
    "conceptId": "C02-protecciones",
    "lessonId": "ch2-l5",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "recall",
    "prompt": "¿Cómo debe regularse correctamente el apoyacabezas?",
    "options": [
      "Con el borde superior a la altura de la parte alta de la cabeza y lo más cerca posible.",
      "Por debajo de los hombros y lejos de la nuca.",
      "Inclinado hacia atrás para mayor comodidad.",
      "Retirado si el asiento cuenta con airbag lateral."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Un apoyacabezas bien alineado y cercano a la cabeza reduce el efecto latigazo en choques por alcance.",
    "commonError": "Dejar el apoyacabezas bajo, a la altura del cuello.",
    "manualPage": 31,
    "section": "Elementos de seguridad pasiva",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-prot-2",
    "conceptId": "C02-protecciones",
    "lessonId": "ch2-l5",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "misconception",
    "prompt": "Si un vehículo cuenta con airbags frontales, ¿es necesario usar el cinturón de seguridad?",
    "options": [
      "No, en ciudad el airbag reemplaza al cinturón.",
      "Sí, el airbag es un complemento diseñado.",
      "Solo en los asientos traseros.",
      "Únicamente a velocidades sobre 80 km/h."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Sin cinturón, el cuerpo puede impactar contra el airbag mientras se despliega con gran fuerza.",
    "commonError": "Pensar que el airbag sustituye al cinturón.",
    "manualPage": 29,
    "section": "Elementos de seguridad pasiva",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-prot-3",
    "conceptId": "C02-protecciones",
    "lessonId": "ch2-l5",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "scenario",
    "prompt": "En el esquema para una persona embarazada, ¿qué ubicación de la banda inferior del cinturón es correcta?",
    "options": [
      "Cualquiera de las dos si usa airbag.",
      "Posición A, cruzando por el centro del abdomen.",
      "Posición B, bajo el abdomen sobre la pelvis.",
      "Ninguna; debe viajar sin banda inferior."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La banda inferior debe apoyarse bajo el abdomen, sobre los huesos pélvicos, para proteger a la madre y al feto.",
    "commonError": "Pasar la banda inferior por encima del vientre.",
    "manualPage": 27,
    "section": "El cinturón de seguridad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-19.svg",
    "imageAlt": "Perfil lateral de una persona embarazada sentada con dos posibles trayectorias para la banda inferior del cinturón: A pasa sobre el abdomen y B pasa por debajo sobre la pelvis.",
    "visualKind": "diagram"
  },
  {
    "id": "cb-c02-prot-4",
    "conceptId": "C02-protecciones",
    "lessonId": "ch2-l5",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "predict",
    "prompt": "¿Qué es el «efecto submarino» y cómo se previene principalmente?",
    "options": [
      "Deslumbramiento nocturno; se previene bajando las luces.",
      "Entrada de agua al motor; se previene frenando suave.",
      "Pérdida de frenos en lluvia; se previene usando marchas bajas.",
      "Deslizarse por debajo de la banda abdominal."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El efecto submarino ocurre cuando el cuerpo se desliza bajo el cinturón mal ajustado o sobre un respaldo muy reclinado.",
    "commonError": "Usar cinturón holgado o sentarse muy reclinado.",
    "manualPage": 28,
    "section": "El cinturón de seguridad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-conf-1",
    "conceptId": "C03-confianza",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "recall",
    "prompt": "¿Qué describe el principio de confianza en el tránsito según el manual?",
    "options": [
      "Esperar que las demás personas cumplan las normas mientras mantienes alerta preventiva.",
      "Confiar en que nadie cometerá errores y cruzar sin mirar.",
      "Ceder el paso solo cuando hay fiscalización policial.",
      "Circular más rápido cuando la vía está despejada."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El principio de confianza permite circular esperando cumplimiento mutuo, sin abandonar la precaución.",
    "commonError": "Confundir principio de confianza con confianza ciega.",
    "manualPage": 34,
    "section": "Sobre el Entorno Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-conf-2",
    "conceptId": "C03-confianza",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "predict",
    "prompt": "Cuando una persona conductora se pasa una luz roja aunque no haya Carabineros cerca, ¿qué efecto principal señala el manual?",
    "options": [
      "Mejora la fluidez del cruce.",
      "Debilita el principio de confianza en que se apoya la convivencia vial.",
      "Demuestra dominio técnico del vehículo.",
      "Solo afecta si produce un choque inmediato."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Incumplir normas básicas deteriora la previsibilidad y confianza mutua entre quienes usan la vía.",
    "commonError": "Pensar que una infracción sin choque no daña al sistema.",
    "manualPage": 34,
    "section": "Sobre el Entorno Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-conf-3",
    "conceptId": "C03-confianza",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "scenario",
    "prompt": "Tienes luz verde en un cruce, pero notas que un auto en la vía perpendicular no reduce la velocidad. ¿Cómo aplicas la precaución sin abandonar el principio de confianza?",
    "options": [
      "Aceleras para pasar antes porque tienes preferencia.",
      "Tocas la bocina sin mirar hacia los lados.",
      "Mantienes alerta, sueltas el acelerador.",
      "Cierras los ojos confiando en la luz verde."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La conducción defensiva admite que otras personas pueden equivocarse y prioriza evitar el choque.",
    "commonError": "Exigir la preferencia a costa de un siniestro.",
    "manualPage": 35,
    "section": "La Convivencia Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-conf-4",
    "conceptId": "C03-confianza",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "misconception",
    "prompt": "¿Por qué el manual afirma que sin el principio de confianza no se podría circular?",
    "options": [
      "Porque garantiza que nunca habrá fallas mecánicas.",
      "Porque reemplaza la necesidad de tener licencia.",
      "Porque elimina todas las señales de tránsito.",
      "Porque sin esperar respeto básico de sentidos."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La circulación ordenada depende de esperar que la mayoría respete las reglas básicas.",
    "commonError": "Creer que el principio de confianza es una norma opcional.",
    "manualPage": 34,
    "section": "Sobre el Entorno Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-coop-1",
    "conceptId": "C03-cooperacion",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "recall",
    "prompt": "Según el manual, ¿cuál es la mejor virtud que se puede tener al conducir en el Entorno Vial?",
    "options": [
      "La solidaridad.",
      "La rapidez para cambiar de pista.",
      "La competitividad.",
      "La indiferencia ante errores ajenos."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El manual señala que la solidaridad permite un entorno armónico mediante acciones como ceder el paso y dar espacio.",
    "commonError": "Confundir conducción ágil con conducta agresiva.",
    "manualPage": 35,
    "section": "La Convivencia Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-coop-2",
    "conceptId": "C03-cooperacion",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "scenario",
    "prompt": "Un vehículo detrás de ti en carretera señala claramente su intención de adelantarte en un tramo recto y seguro. ¿Qué acción cooperativa corresponde?",
    "options": [
      "Acelerar para que no pueda rebasarte.",
      "Mantener tu velocidad o facilitar el espacio.",
      "Frenar bruscamente sin aviso.",
      "Desplazarte hacia el eje central para bloquear la vista."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Dejar espacio suficiente y no acelerar facilita una maniobra segura para ambos.",
    "commonError": "Competir cuando otro vehículo intenta adelantar.",
    "manualPage": 35,
    "section": "La Convivencia Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-coop-3",
    "conceptId": "C03-cooperacion",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "compare",
    "prompt": "¿Qué diferencia una conducta cooperativa de una conducta defensiva aislada?",
    "options": [
      "La defensiva prohíbe usar señalizadores.",
      "La cooperativa obliga a detenerse en cada esquina verde.",
      "La cooperativa facilita activamente la fluidez.",
      "Son opuestas entre sí."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Cooperar y conducir a la defensiva buscan reducir conflictos y proteger especialmente a usuarios vulnerables.",
    "commonError": "Ver la cortesía vial como debilidad.",
    "manualPage": 35,
    "section": "La Convivencia Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-coop-4",
    "conceptId": "C03-cooperacion",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "misconception",
    "prompt": "Al circular por la ciudad, ¿qué regla de «ver y ser visible» recuerda el manual?",
    "options": [
      "Si tú ves al otro conductor, él ya te vio.",
      "Solo las motocicletas necesitan hacerse visibles.",
      "Basta con usar la bocina antes de cada esquina.",
      "No des por hecho que los demás notaron tu presencia."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Ver a otro vehículo no garantiza que su conductor te haya percibido.",
    "commonError": "Asumir contacto visual cuando no lo hay.",
    "manualPage": 35,
    "section": "Claves para la convivencia vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-riesg-1",
    "conceptId": "C03-factores-riesgo",
    "lessonId": "ch3-l1",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "recall",
    "prompt": "Según el capítulo de Convivencia Vial, ¿en qué proporción de los siniestros con víctimas está presente la velocidad inadecuada?",
    "options": [
      "En alrededor de la cuarta parte.",
      "En alrededor de la décima parte.",
      "En menos del uno por ciento.",
      "Únicamente en autopistas."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El manual indica que la velocidad inadecuada está presente en la cuarta parte de los siniestros con víctimas.",
    "commonError": "Subestimar la presencia de la velocidad en siniestros con víctimas.",
    "manualPage": 34,
    "section": "Principales factores de riesgo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-riesg-2",
    "conceptId": "C03-factores-riesgo",
    "lessonId": "ch3-l1",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "recall",
    "prompt": "¿Cuál de los siguientes grupos reúne factores de riesgo humanos señalados en el Capítulo 3?",
    "options": [
      "Color del vehículo, radio y tapiz.",
      "Distracciones, alcohol/drogas, fatiga.",
      "Número de puertas y tamaño del maletero.",
      "Antigüedad de la patente y marca de neumáticos."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Distracciones, alcohol/drogas, fatiga/estrés y velocidad inadecuada disminuyen la capacidad de control.",
    "commonError": "Confundir características estéticas con factores de riesgo.",
    "manualPage": 34,
    "section": "Principales factores de riesgo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-riesg-3",
    "conceptId": "C03-factores-riesgo",
    "lessonId": "ch3-l1",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "predict",
    "prompt": "Si combinas cansancio moderado con una distracción breve al mirar el teléfono en ciudad, ¿qué consecuencia advierte el manual?",
    "options": [
      "Los riesgos se compensan si vas bajo 50 km/h.",
      "Solo afecta si conduces de noche.",
      "Se suman factores que pueden causar la pérdida de control.",
      "No representa riesgo en calles rectas."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Cualquiera de estos factores —y más aún combinados— puede provocar pérdida de control.",
    "commonError": "Creer que la baja velocidad neutraliza la distracción.",
    "manualPage": 34,
    "section": "Principales factores de riesgo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-riesg-4",
    "conceptId": "C03-factores-riesgo",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "scenario",
    "prompt": "Debes conducir bajo lluvia intensa y estás molesto por un retraso. ¿Qué clave del Capítulo 3 corresponde aplicar?",
    "options": [
      "Recuperar el tiempo perdido acelerando en rectas.",
      "Conducir muy pegado al auto delantero para guiarte.",
      "Usar la berma para evitar semáforos.",
      "No transformar la conducción en un momento de angustia y adaptar la velocidad al clima."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La prisa y la angustia deterioran las decisiones; debes darte tiempo y adaptar la conducción al clima.",
    "commonError": "Permitir que la prisa dicte la velocidad.",
    "manualPage": 35,
    "section": "Claves para la convivencia vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-norm-1",
    "conceptId": "C03-normas-valores",
    "lessonId": "ch3-l1",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "recall",
    "prompt": "Según el capítulo de Convivencia Vial, ¿cuáles son los tres pilares que componen la Educación Vial?",
    "options": [
      "Conocimientos, hábitos.",
      "Velocidad, potencia y economía.",
      "Multas, cámaras y licencias.",
      "Señales, semáforos y rotondas."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La Educación Vial busca adquirir valores, hábitos y actitudes junto con el conocimiento de las normas.",
    "commonError": "Reducir la educación vial solo a memorizar multas.",
    "manualPage": 33,
    "section": "Convivencia Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-norm-2",
    "conceptId": "C03-normas-valores",
    "lessonId": "ch3-l1",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "compare",
    "prompt": "¿Qué diferencia existe entre cumplir una norma por temor a una multa y hacerlo por convicción vial?",
    "options": [
      "Solo la norma escrita protege a los peatones.",
      "Quien cumple por convicción mantiene la precaución aun sin fiscalización.",
      "No hay diferencia en el comportamiento en cruces sin cámaras.",
      "La convicción vial permite ignorar los semáforos de noche."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El manual recalca que la fiscalización no está en todas partes; la prevención depende de la responsabilidad personal.",
    "commonError": "Respetar las reglas solo cuando hay presencia policial.",
    "manualPage": 34,
    "section": "Principales factores de riesgo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-norm-3",
    "conceptId": "C03-normas-valores",
    "lessonId": "ch3-l2",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "scenario",
    "prompt": "En una calle angosta de barrio, un peatón mayor comienza a cruzar lentamente por un paso demarcado. ¿Cómo se unen norma y valor vial?",
    "options": [
      "Le haces señas para que corra.",
      "Pasas rápido antes de que llegue al centro de la calzada.",
      "Cumples la prioridad legal.",
      "Te detienes solo si hay un inspector cerca."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Respetar la prioridad legal con paciencia y amabilidad expresa tanto la regla como la solidaridad vial.",
    "commonError": "Presionar a peatones en pasos habilitados.",
    "manualPage": 35,
    "section": "La Convivencia Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c03-norm-4",
    "conceptId": "C03-normas-valores",
    "lessonId": "ch3-l1",
    "chapter": 3,
    "topic": "convivencia-vial",
    "taskType": "misconception",
    "prompt": "¿A quiénes incluye el «Entorno Vial» según el manual?",
    "options": [
      "Únicamente a quienes conducen automóviles particulares.",
      "Exclusivamente a vehículos de transporte público.",
      "Solo a carreteras interurbanas concesionadas.",
      "A todas las personas: conductores."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Las personas en sus distintos roles (peatón, ciclista, pasajero, conductor) conforman el tránsito y el Entorno Vial.",
    "commonError": "Pensar que la vía pertenece solo a los automóviles.",
    "manualPage": 34,
    "section": "Sobre el Entorno Vial",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-aten-1",
    "conceptId": "C04-atencion",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "recall",
    "prompt": "Al usar el teléfono celular mientras conduces, ¿qué aspecto del desempeño se ve afectado según el manual?",
    "options": [
      "Se deteriora la atención.",
      "Aumenta la agudeza de la visión nocturna.",
      "Mejora la coordinación entre embrague y freno.",
      "Solo afecta si el vehículo circula a más de 100 km/h."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La distracción desvía la atención visual y cognitiva, retrasando la detección de peligros.",
    "commonError": "Creer que mirar el celular un segundo en ciudad es inofensivo.",
    "manualPage": 47,
    "section": "La atención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-aten-2",
    "conceptId": "C04-atencion",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "misconception",
    "prompt": "¿Por qué hablar por manos libres tampoco elimina el riesgo de distracción al conducir?",
    "options": [
      "Porque bloquea físicamente el volante.",
      "Porque la conversación demanda atención mental.",
      "Porque apaga las luces del tablero.",
      "Porque está prohibido incluso con el vehículo estacionado."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El procesamiento mental de una llamada compite con la atención necesaria para anticipar el tránsito.",
    "commonError": "Suponer que tener ambas manos en el volante garantiza atención plena.",
    "manualPage": 47,
    "section": "La atención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-aten-3",
    "conceptId": "C04-atencion",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "scenario",
    "prompt": "Necesitas programar una dirección en el GPS antes de salir. ¿Qué decisión es segura?",
    "options": [
      "Ingresarla mientras esperas que cambie el semáforo en rojo.",
      "Pedirle al conductor de al lado que te guíe.",
      "Hacerlo con el vehículo detenido.",
      "Escribirla mientras avanzas lento en primera."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Configurar rutas o dispositivos debe hacerse antes de partir o detenido fuera de la circulación.",
    "commonError": "Manipular pantallas durante detenciones en semáforo.",
    "manualPage": 47,
    "section": "La atención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-aten-4",
    "conceptId": "C04-atencion",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "predict",
    "prompt": "Si apartas la vista de la calzada durante 2 segundos circulando a 60 km/h, ¿qué ocurre?",
    "options": [
      "El auto avanza cerca de 3 metros.",
      "La visión periférica compensa totalmente el desvío.",
      "El vehículo se detiene suavemente solo.",
      "Recorres más de 33 metros prácticamente a ciegas."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "A 60 km/h (~16,7 m/s), dos segundos equivalen a más de 33 metros sin observar el frente.",
    "commonError": "Subestimar la distancia recorrida en un par de segundos.",
    "manualPage": 47,
    "section": "La atención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-vis-1",
    "conceptId": "C04-vision",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "recall",
    "prompt": "El esquema muestra el cruce nocturno de dos vehículos con luces bajas y una zona oscura intermedia. ¿Qué fenómeno ilustra?",
    "options": [
      "Sobrecubrimiento que puede ocultar peatones en la vía.",
      "Efecto visión de túnel por exceso de velocidad.",
      "Reflejo normal del tablero en el parabrisas.",
      "Deslumbramiento por luz de freno trasera."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El sobrecubrimiento ocurre cuando el contraste lumínico entre ambos haces oculta peatones u obstáculos en la zona intermedia.",
    "commonError": "No reducir la velocidad al cruzarse de noche con otro vehículo.",
    "manualPage": 37,
    "section": "La visión",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-18.svg",
    "imageAlt": "Vista superior nocturna de dos vehículos enfrentados con conos de luz amarilla y una zona oscura entre ambos donde apenas se distingue una silueta peatonal.",
    "visualKind": "diagram"
  },
  {
    "id": "cb-c04-vis-2",
    "conceptId": "C04-vision",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "compare",
    "prompt": "Durante la conducción, ¿cómo se complementan la visión periférica y la visión directa?",
    "options": [
      "La periférica solo funciona de día y la directa solo de noche.",
      "La periférica detecta movimiento y objetos amplios.",
      "La directa abarca 180 grados y la periférica solo 10 grados.",
      "Ambas tienen exactamente el mismo campo y nitidez."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "La visión periférica alerta sobre movimientos laterales y la visión directa identifica señales y distancias.",
    "commonError": "Fijar la vista en un punto sin explorar con la mirada.",
    "manualPage": 43,
    "section": "La visión",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-vis-3",
    "conceptId": "C04-vision",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "predict",
    "prompt": "A medida que aumenta la velocidad del vehículo, ¿qué sucede con el campo visual útil de quien conduce?",
    "options": [
      "Se amplía hacia los costados.",
      "Permanece constante sin importar la velocidad.",
      "Se estrecha, dificultando ver peligros laterales.",
      "Mejora la percepción de profundidad lateral."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "A mayor velocidad, el cerebro restringe el campo visual útil hacia el frente (visión de túnel).",
    "commonError": "Creer que a alta velocidad se percibe igual el entorno lateral.",
    "manualPage": 43,
    "section": "La visión",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-vis-4",
    "conceptId": "C04-vision",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "scenario",
    "prompt": "Al salir de un túnel muy oscuro hacia plena luz del día, ¿qué precaución debes tomar?",
    "options": [
      "Acelerar para adaptarte rápido.",
      "Mirar fijamente el sol para ajustar la pupila.",
      "Apagar todas las luces antes de llegar a la salida.",
      "Reducir levemente la velocidad."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El ojo tarda segundos en adaptarse a cambios bruscos de luminosidad (encandilamiento temporal).",
    "commonError": "Mantener velocidad alta durante el deslumbramiento de salida.",
    "manualPage": 42,
    "section": "La visión",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-emo-1",
    "conceptId": "C04-emociones",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "recall",
    "prompt": "Entre las conductas riesgosas descritas en el manual, ¿qué caracteriza a la «formación de reacción»?",
    "options": [
      "Ocultar inseguridad o miedo mediante una actitud agresiva o temeraria.",
      "Conducir con sueño tras dormir poco.",
      "Frenar con suavidad ante un semáforo amarillo.",
      "Planificar la ruta con anticipación."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Quien experimenta formación de reacción sobreactúa con audacia o agresividad para disimular su temor o inseguridad.",
    "commonError": "Confundir timidez con formación de reacción.",
    "manualPage": 49,
    "section": "Conducta y emociones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-emo-2",
    "conceptId": "C04-emociones",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "scenario",
    "prompt": "Otro conductor te toca la bocina y hace gestos hostiles tras una maniobra lenta. ¿Cuál es la respuesta más segura?",
    "options": [
      "Acelerar y cerrarle el paso para darle una lección.",
      "Mantener la calma, no responder a la provocación.",
      "Detenerte en medio de la pista para discutir.",
      "Seguirlo tocando la bocina."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Responder a provocaciones escala el conflicto y desvía la atención de los riesgos viales.",
    "commonError": "Dejar que la rabia dicte maniobras impulsivas.",
    "manualPage": 49,
    "section": "Conducta y emociones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-emo-3",
    "conceptId": "C04-emociones",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "predict",
    "prompt": "¿Cómo influye el estrés intenso o una discusión reciente antes de tomar el volante?",
    "options": [
      "Mejora los reflejos al mantenerte alerta.",
      "No afecta si el trayecto es conocido.",
      "Reduce la tolerancia.",
      "Disminuye la distancia de frenado."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Las emociones intensas alteran la atención y favorecen decisiones apresuradas o agresivas.",
    "commonError": "Subestimar el impacto emocional al conducir.",
    "manualPage": 49,
    "section": "Conducta y emociones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-emo-4",
    "conceptId": "C04-emociones",
    "lessonId": "ch4-l1",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "compare",
    "prompt": "¿Qué diferencia a un conductor maduro y equilibrado de uno impulsivo según el Capítulo 4?",
    "options": [
      "No hay diferencia en el riesgo de siniestro.",
      "El equilibrado conduce siempre al límite máximo permitido.",
      "El impulsivo revisa más sus espejos retrovisores.",
      "El equilibrado anticipa errores ajenos y no compite."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La madurez vial implica autocontrol emocional y prudencia ante situaciones imprevistas.",
    "commonError": "Asociar agresividad al volante con habilidad.",
    "manualPage": 48,
    "section": "Conducta y emociones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-alc-2",
    "conceptId": "C04-alcohol",
    "lessonId": "ch4-l2",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "recall",
    "prompt": "Después de ingerir alcohol, ¿cuándo alcanza en promedio su nivel máximo en la sangre según el manual?",
    "options": [
      "De inmediato al primer sorbo.",
      "Cerca de una hora después.",
      "A las cinco horas.",
      "Solo al día siguiente."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "En promedio, la alcoholemia alcanza su punto máximo aproximadamente 1 hora después de ingerir alcohol.",
    "commonError": "Creer que justo al terminar de beber el nivel ya empezó a bajar.",
    "manualPage": 52,
    "section": "Efectos del alcohol",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-alc-3",
    "conceptId": "C04-alcohol",
    "lessonId": "ch4-l2",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "predict",
    "prompt": "¿Qué efecto produce mezclar bebidas alcohólicas con bebidas carbonatadas (gaseosas) según el manual?",
    "options": [
      "Anula la absorción del alcohol.",
      "Aumenta la rapidez con que el hígado lo elimina.",
      "Acelera la absorción del alcohol hacia la sangre.",
      "Impide que afecte el tiempo de reacción."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El gas carbónico acelera el paso del alcohol al torrente sanguíneo, intensificando sus efectos más rápido.",
    "commonError": "Creer que mezclar con bebida diluye o neutraliza el alcohol.",
    "manualPage": 53,
    "section": "Efectos del alcohol",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-alc-4",
    "conceptId": "C04-alcohol",
    "lessonId": "ch4-l2",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "misconception",
    "prompt": "Tomar café cargado o darse una ducha fría después de beber alcohol, ¿permite recuperar la capacidad para conducir?",
    "options": [
      "Sí, en 15 minutos elimina el alcohol.",
      "Sí, siempre que no se sienta mareo.",
      "Sí, si se acompaña con comida liviana.",
      "No, solo el paso del tiempo permite que el organismo metabolice el alcohol."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El café o la ducha no reducen la alcoholemia ni restauran la coordinación ni el juicio.",
    "commonError": "Confiar en remedios caseros para «despejarse».",
    "manualPage": 53,
    "section": "Efectos del alcohol",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-drog-1",
    "conceptId": "C04-drogas",
    "lessonId": "ch4-l3",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "recall",
    "prompt": "¿Qué efectos sobre la conducción produce el consumo de cannabis (marihuana) según el manual?",
    "options": [
      "Altera la percepción del tiempo y espacio.",
      "Mejora la estimación de distancias.",
      "Aumenta la precisión en curvas nocturnas.",
      "Elimina la somnolencia de forma segura."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El cannabis distorsiona tiempo y espacio, reduce la concentración y retrasa la reacción.",
    "commonError": "Creer que la sensación de calma mejora el control del vehículo.",
    "manualPage": 55,
    "section": "Drogas y conducción",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-drog-2",
    "conceptId": "C04-drogas",
    "lessonId": "ch4-l3",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "compare",
    "prompt": "¿En qué se diferencian los efectos de drogas estimulantes (como cocaína) frente a depresoras al conducir?",
    "options": [
      "Los estimulantes mejoran la percepción de riesgos.",
      "Los estimulantes generan falsa seguridad e impulsividad.",
      "Las depresoras no afectan los reflejos.",
      "Ninguna afecta la capacidad de frenado."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Los estimulantes sobrevaloran las propias capacidades y fomentan maniobras temerarias; además al caer su efecto aparece fatiga.",
    "commonError": "Pensar que estar «muy despierto» por un estimulante es seguro.",
    "manualPage": 55,
    "section": "Drogas y conducción",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-drog-3",
    "conceptId": "C04-drogas",
    "lessonId": "ch4-l3",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "predict",
    "prompt": "Si una persona consume alcohol junto con drogas estupefacientes antes de conducir, ¿qué sucede?",
    "options": [
      "Sus efectos se anulan entre sí.",
      "Solo predomina el efecto de la sustancia más reciente.",
      "Se potencian los efectos.",
      "No cambia el tiempo de reacción."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La combinación de alcohol y drogas multiplica el deterioro psicomotor y de juicio.",
    "commonError": "Asumir que combinar sustancias tiene un efecto menor o neutro.",
    "manualPage": 55,
    "section": "Drogas y conducción",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-drog-4",
    "conceptId": "C04-drogas",
    "lessonId": "ch4-l3",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "misconception",
    "prompt": "¿Cuándo desaparece el riesgo de las drogas sobre la conducción?",
    "options": [
      "En cuanto pasa la sensación subjetiva más intensa.",
      "Inmediatamente al abrir la ventana del vehículo.",
      "Después de beber abundante agua.",
      "Solo cuando el organismo ha eliminado sus efectos residuales sobre atención y percepción."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Efectos residuales como somnolencia, alteración visual o impulsividad persisten aunque la persona crea sentirse normal.",
    "commonError": "Guiarse por la percepción subjetiva tras consumir.",
    "manualPage": 55,
    "section": "Drogas y conducción",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-sal-1",
    "conceptId": "C04-salud-medicamentos",
    "lessonId": "ch4-l3",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "scenario",
    "prompt": "Comienzas un tratamiento con antihistamínicos para la alergia y notas somnolencia. ¿Qué corresponde hacer?",
    "options": [
      "Evitar conducir y consultar al médico o leer las advertencias del fármaco.",
      "Conducir igual porque son medicamentos de venta común.",
      "Tomar una bebida energética y salir a carretera.",
      "Conducir solo de noche cuando hay menos tránsito."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Muchos fármacos comunes (antihistamínicos, ansiolíticos, analgésicos) causan sueño o lentitud de reacción.",
    "commonError": "Asumir que un medicamento sin receta no afecta la conducción.",
    "manualPage": 58,
    "section": "Medicamentos y salud",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-sal-2",
    "conceptId": "C04-salud-medicamentos",
    "lessonId": "ch4-l3",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "recall",
    "prompt": "¿Qué recomienda el manual frente a enfermedades o cambios de tratamiento médico?",
    "options": [
      "Suspender el medicamento justo antes de manejar.",
      "Consultar con el médico si la condición o el fármaco permiten conducir con seguridad.",
      "Duplicar la dosis antes de viajes largos.",
      "Conducir acompañado sin importar los síntomas."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Algunas patologías y fármacos pueden provocar mareos, visión borrosa o somnolencia; requiere evaluación médica.",
    "commonError": "Modificar o suspender tratamientos por cuenta propia para manejar.",
    "manualPage": 57,
    "section": "Medicamentos y salud",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-sal-3",
    "conceptId": "C04-salud-medicamentos",
    "lessonId": "ch4-l3",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "predict",
    "prompt": "Si conduces con fiebre alta o un resfriado intenso tratado con antigripales sedantes, ¿qué ocurre?",
    "options": [
      "Solo afecta en caminos de tierra.",
      "Aumenta tu campo visual periférico.",
      "Tu capacidad de atención.",
      "No hay cambio si usas aire acondicionado."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El malestar físico sumado a antihistamínicos o sedantes deteriora la concentración y velocidad de respuesta.",
    "commonError": "Subestimar un cuadro gripal fuerte al volante.",
    "manualPage": 58,
    "section": "Medicamentos y salud",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-sal-4",
    "conceptId": "C04-salud-medicamentos",
    "lessonId": "ch4-l3",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "compare",
    "prompt": "¿En qué caso es más riesgoso conducir según el apartado de salud y medicamentos?",
    "options": [
      "Cuando se viaja por una avenida iluminada.",
      "Cuando el médico ya autorizó la conducción estable.",
      "Cuando el vehículo tiene revisión técnica al día.",
      "Cuando se inicia un nuevo fármaco cuyos efectos sobre tu alerta aún no conoces."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Los primeros días de un tratamiento o un cambio de dosis presentan mayor riesgo de efectos secundarios imprevistos.",
    "commonError": "Conducir inmediatamente tras iniciar un fármaco sedante.",
    "manualPage": 58,
    "section": "Medicamentos y salud",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-fat-1",
    "conceptId": "C04-fatiga",
    "lessonId": "ch4-l4",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "recall",
    "prompt": "Incluso habiendo dormido lo suficiente, ¿qué horarios del día son especialmente propensos a la somnolencia según el manual?",
    "options": [
      "Entre las 3:00 y 5:00 de la madrugada, y entre las 14:00 y 16:00 horas.",
      "Entre las 10:00 y las 12:00 horas.",
      "Entre las 18:00 y las 20:00 horas.",
      "Únicamente a la medianoche."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El ritmo biológico genera mayor tendencia al sueño en la madrugada (3–5 h) y después de almuerzo (14–16 h).",
    "commonError": "Ignorar los valles circadianos de alerta.",
    "manualPage": 63,
    "section": "Sueño y fatiga",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-fat-2",
    "conceptId": "C04-fatiga",
    "lessonId": "ch4-l4",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "scenario",
    "prompt": "Durante un viaje largo empiezas a bostezar seguido y sientes los párpados pesados. ¿Qué medida es realmente efectiva?",
    "options": [
      "Subir el volumen de la radio y abrir la ventana.",
      "Detenerte en un lugar seguro.",
      "Acelerar para llegar antes a destino.",
      "Tomar solo agua fría sin detenerte."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "La única solución efectiva contra el sueño es detenerse en un sitio seguro y descansar.",
    "commonError": "Confiar en abrir la ventana o subir la música.",
    "manualPage": 64,
    "section": "Sueño y fatiga",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-fat-3",
    "conceptId": "C04-fatiga",
    "lessonId": "ch4-l4",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "predict",
    "prompt": "¿Qué riesgo grave representan los «microsueños» cuando conduces fatigado?",
    "options": [
      "Hacen que el vehículo gaste más aceite.",
      "Mejoran temporalmente la visión periférica.",
      "Provocan segundos de desconexión total en los que avanzas decenas de metros sin control.",
      "Solo ocurren con el auto detenido en semáforos."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Un microsueño de 2 o 3 segundos en carretera implica recorrer muchos metros sin percibir curvas ni vehículos.",
    "commonError": "Creer que puedes «resistir» el sueño hasta llegar.",
    "manualPage": 63,
    "section": "Sueño y fatiga",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-fat-4",
    "conceptId": "C04-fatiga",
    "lessonId": "ch4-l4",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "recall",
    "prompt": "En viajes extensos, ¿cada cuánto tiempo o distancia recomienda el manual hacer pausas de descanso?",
    "options": [
      "Cada 6 horas de conducción continua.",
      "Una vez al llegar al destino final.",
      "Solo cuando se acaba el combustible.",
      "Cada 2 horas o cerca de cada 200 kilómetros."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Hacer pausas cada 2 horas o 200 km ayuda a prevenir la fatiga física y mental.",
    "commonError": "Conducir tramos largos sin detenciones.",
    "manualPage": 64,
    "section": "Sueño y fatiga",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-peat-1",
    "conceptId": "C05-peatones",
    "lessonId": "ch5-l1",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "Según el manual, ¿qué proporción aproximada de las víctimas mortales por siniestros de tránsito corresponde a usuarios vulnerables?",
    "options": [
      "Cerca de la mitad.",
      "Cerca del 15%.",
      "Menos del 5%.",
      "Más del 90%."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Peatones, ciclistas y motociclistas concentran aproximadamente la mitad de las muertes en el tránsito.",
    "commonError": "Subestimar la vulnerabilidad de quienes no llevan carrocería.",
    "manualPage": 68,
    "section": "Las y los usuarios vulnerables",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-peat-2",
    "conceptId": "C05-peatones",
    "lessonId": "ch5-l1",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "scenario",
    "prompt": "Un bus de transporte público está detenido en un paradero sin pista exclusiva y ves pies bajo el bus por el lado delantero. ¿Qué debes hacer?",
    "options": [
      "Adelantar rápido por el costado izquierdo antes de que baje alguien.",
      "Reducir la velocidad.",
      "Tocar la bocina para que el bus avance.",
      "Mantener tu velocidad porque el paso de cebra está más atrás."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Los vehículos detenidos ocultan peatones que pueden cruzar sorpresivamente por delante o detrás.",
    "commonError": "Adelantar un bus detenido sin prever peatones ocultos.",
    "manualPage": 68,
    "section": "Comportamiento con peatones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-peat-3",
    "conceptId": "C05-peatones",
    "lessonId": "ch5-l1",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "predict",
    "prompt": "¿Por qué es especialmente riesgoso cuando un peatón cruza entre vehículos estacionados de noche?",
    "options": [
      "Porque las luces bajas no funcionan cerca de la acera.",
      "Porque el pavimento tiene menos fricción junto a la solera.",
      "Porque los vehículos estacionados bloquean la visibilidad mutua hasta el último instante.",
      "Porque los peatones caminan más rápido de noche."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Entre vehículos estacionados, ni el conductor ve al peatón ni el peatón percibe la distancia real del auto.",
    "commonError": "Conducir muy cerca de autos estacionados sin margen.",
    "manualPage": 68,
    "section": "Comportamiento con peatones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-peat-4",
    "conceptId": "C05-peatones",
    "lessonId": "ch5-l1",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "misconception",
    "prompt": "Al entrar o salir de un garaje o estacionamiento cruzando la acera, ¿quién tiene la preferencia?",
    "options": [
      "El vehículo que sale de retroceso.",
      "El vehículo si lleva las luces intermitentes.",
      "El primero que toque la bocina.",
      "Siempre el peatón que circula por la acera."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Al cruzar una acera, la prioridad pertenece a los peatones; debes detenerte si es necesario.",
    "commonError": "Salir de un estacionamiento invadiendo la acera sin ceder.",
    "manualPage": 68,
    "section": "Comportamiento con peatones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-edad-1",
    "conceptId": "C05-edad",
    "lessonId": "ch5-l1",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "Según el manual, al cruzar una calle de 16 metros de ancho, ¿cuánto tiempo adicional puede necesitar una persona mayor frente a una joven?",
    "options": [
      "Alrededor de 4 segundos más.",
      "Alrededor de 1 segundo más.",
      "Alrededor de 15 segundos más.",
      "Exactamente el mismo tiempo."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Una persona mayor puede tardar unos 4 segundos adicionales en cruzar 16 metros; requiere paciencia y no presionarla.",
    "commonError": "Apurar a personas mayores tocando la bocina en el cruce.",
    "manualPage": 69,
    "section": "Personas mayores",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-edad-2",
    "conceptId": "C05-edad",
    "lessonId": "ch5-l1",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "Respecto a las personas mayores que conducen, ¿en qué tipo de situaciones suelen presentar mayor dificultad?",
    "options": [
      "En rectas despejadas de día.",
      "En situaciones de tránsito complejo que exigen decisiones rápidas.",
      "Al estacionar en sitios vacíos.",
      "Al encender las luces bajas."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Con la edad puede disminuir la rapidez para procesar múltiples estímulos en cruces complejos o rotondas.",
    "commonError": "Confundir menor velocidad de reacción con falta de experiencia.",
    "manualPage": 70,
    "section": "Personas mayores",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-edad-3",
    "conceptId": "C05-edad",
    "lessonId": "ch5-l3",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "Según el manual, ¿hasta qué edad aproximada no se desarrolla completamente la visión y percepción del peligro en niñas y niños?",
    "options": [
      "Hasta los 4 años.",
      "Hasta los 8 años.",
      "Hasta los 12 años.",
      "Hasta los 16 años."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Hasta cerca de los 12 años la visión periférica y la capacidad de calcular velocidades/distancias aún están en desarrollo.",
    "commonError": "Suponer que un niño evalúa la velocidad de un auto como un adulto.",
    "manualPage": 70,
    "section": "Niñas y niños",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-edad-4",
    "conceptId": "C05-edad",
    "lessonId": "ch5-l3",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "predict",
    "prompt": "¿Qué advierte la señal mostrada en la imagen y qué resguardo exige?",
    "options": [
      "Área peatonal cerrada a todo vehículo.",
      "Paso exclusivo de ciclistas deportivos.",
      "Parque nacional con cruce de fauna.",
      "Zona de escuela; extremar precaución por presencia de escolares."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La señal PO-11 advierte proximidad de un establecimiento escolar; exige moderar la marcha y vigilar cruces imprevistos.",
    "commonError": "No reducir la velocidad en zonas escolares advertidas.",
    "manualPage": 70,
    "section": "Señales preventivas (PO-11)",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-06.svg",
    "imageAlt": "Señal amarilla pentagonal con borde negro y siluetas negras de dos estudiantes caminando.",
    "visualKind": "sign"
  },
  {
    "id": "cb-c05-cic-1",
    "conceptId": "C05-ciclistas",
    "lessonId": "ch5-l2",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "scenario",
    "prompt": "Circulas detrás de un ciclista y necesitas adelantarlo en una calle urbana. ¿Qué resguardo debes tomar?",
    "options": [
      "Dejar una distancia lateral segura.",
      "Pasar muy cerca para no invadir la pista vecina.",
      "Tocar la bocina justo al pasar junto a él.",
      "Acelerar fuerte y volver de inmediato frente a su rueda."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Una separación lateral amplia evita que un desvío del ciclista o el viento del auto provoquen una caída.",
    "commonError": "Adelantar ciclistas rozando su manubrio.",
    "manualPage": 72,
    "section": "Ciclistas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-cic-2",
    "conceptId": "C05-ciclistas",
    "lessonId": "ch5-l2",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "predict",
    "prompt": "Antes de abrir la puerta de tu vehículo estacionado hacia el lado de la calzada, ¿por qué debes mirar por el espejo y girar la vista?",
    "options": [
      "Para comprobar si las luces de freno están encendidas.",
      "Para verificar que no se acerque un ciclista o vehículo que pueda chocar con la puerta.",
      "Para revisar la presión del neumático trasero.",
      "Para activar el cierre centralizado."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Abrir la puerta sin mirar causa graves siniestros contra ciclistas que circulan junto a la fila estacionada.",
    "commonError": "Abrir la puerta de golpe sin revisar el punto ciego.",
    "manualPage": 72,
    "section": "Ciclistas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-cic-3",
    "conceptId": "C05-ciclistas",
    "lessonId": "ch5-l2",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "misconception",
    "prompt": "El automóvil azul pretende virar a la derecha mientras el ciclista avanza recto por el borde derecho. ¿Qué debe hacer quien conduce el auto?",
    "options": [
      "Tocar la bocina para que el ciclista frene.",
      "Acelerar para doblar delante del ciclista.",
      "Ceder el paso al ciclista antes de cruzar su trayectoria.",
      "Cerrar la pista derecha con el vehículo."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Quien vira debe verificar su punto ciego derecho y respetar la prioridad de quienes siguen recto.",
    "commonError": "Virar a la derecha cruzando delante de un ciclista.",
    "manualPage": 72,
    "section": "Ciclistas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-12.svg",
    "imageAlt": "Esquina urbana: un automóvil azul con intermitente derecho encendido se prepara para doblar a la derecha junto a un ciclista que sigue recto por el borde derecho.",
    "visualKind": "scene"
  },
  {
    "id": "cb-c05-cic-4",
    "conceptId": "C05-ciclistas",
    "lessonId": "ch5-l2",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "De noche o en condiciones de baja visibilidad, ¿qué elementos ayudan a que un ciclista sea percibido a tiempo?",
    "options": [
      "Apagar las luces para no encandilar.",
      "Únicamente el timbre de la bicicleta.",
      "Circular en sentido contrario al tránsito.",
      "Ropa reflectante y luces delantera blanca y trasera roja."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Las luces reglamentarias y elementos reflectantes permiten distinguir al ciclista a distancia.",
    "commonError": "No esperar ciclistas sin iluminación en tramos oscuros.",
    "manualPage": 71,
    "section": "Ciclistas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-sbraz-1",
    "conceptId": "C05-senal-brazo",
    "lessonId": "ch5-l2",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "Si un ciclista o conductor extiende el brazo izquierdo horizontalmente hacia afuera, ¿qué maniobra indica?",
    "options": [
      "Viraje a la izquierda.",
      "Viraje a la derecha.",
      "Detención o reducción de velocidad.",
      "Circular en línea recta."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El brazo izquierdo extendido horizontalmente indica viraje hacia la izquierda.",
    "commonError": "Confundir brazo horizontal con detención.",
    "manualPage": 72,
    "section": "Señales manuales",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-sbraz-2",
    "conceptId": "C05-senal-brazo",
    "lessonId": "ch5-l2",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "¿Qué maniobra indica la persona ciclista de la imagen con su brazo izquierdo?",
    "options": [
      "Viraje a la izquierda.",
      "Viraje a la derecha.",
      "Detención inmediata.",
      "Avería mecánica."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El brazo izquierdo extendido y doblado en ángulo recto hacia arriba indica viraje a la derecha.",
    "commonError": "Confundir el ángulo hacia arriba con señal de detención.",
    "manualPage": 72,
    "section": "Señales manuales",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-15.svg",
    "imageAlt": "Vista trasera de una persona en bicicleta con el brazo izquierdo extendido hacia afuera y doblado en ángulo recto hacia arriba.",
    "visualKind": "scene"
  },
  {
    "id": "cb-c05-sbraz-3",
    "conceptId": "C05-senal-brazo",
    "lessonId": "ch5-l2",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "¿Qué indica el brazo izquierdo extendido hacia abajo con la palma hacia atrás?",
    "options": [
      "Viraje a la izquierda.",
      "Viraje a la derecha.",
      "Disminución de velocidad o detención.",
      "Solicitud de adelantamiento."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El brazo extendido hacia abajo advierte que el vehículo o ciclo va a frenar o detenerse.",
    "commonError": "Interpretar la señal hacia abajo como giro a la izquierda.",
    "manualPage": 72,
    "section": "Señales manuales",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-sbraz-4",
    "conceptId": "C05-senal-brazo",
    "lessonId": "ch5-l2",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "scenario",
    "prompt": "Circulas detrás de un ciclista que dobla su brazo izquierdo hacia abajo antes de una esquina. ¿Qué debes esperar?",
    "options": [
      "Que acelere para cruzar rápido.",
      "Que ceda su bicicleta al peatón.",
      "Que vire bruscamente a la izquierda.",
      "Que reduzca su velocidad o se detenga."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La señal manual hacia abajo anticipa desaceleración o detención.",
    "commonError": "Intentar sobrepasar justo cuando el ciclista frena.",
    "manualPage": 72,
    "section": "Señales manuales",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-sri-2",
    "conceptId": "C05-retencion-infantil",
    "lessonId": "ch5-l3",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "En un automóvil particular trasladas en el asiento trasero a una niña de 8 años que mide 128 cm y pesa 29 kg. ¿Cómo debe viajar?",
    "options": [
      "Sentada con cinturón de tres puntas sin alzador.",
      "En sistema de retención infantil adecuado a talla y peso.",
      "En el asiento delantero usando banda abdominal.",
      "En brazos de un adulto con cinturón puesto."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": true,
    "explanation": "A los 8 años aún corresponde usar un sistema de retención infantil adecuado en el asiento trasero del auto particular.",
    "commonError": "Sustituir el sistema de retención por el cinturón del auto antes de tiempo.",
    "manualPage": 73,
    "section": "Niñas y niños en el automóvil",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-sri-3",
    "conceptId": "C05-retencion-infantil",
    "lessonId": "ch5-l3",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "misconception",
    "prompt": "¿Es seguro trasladar a un bebé o niño pequeño en brazos de un adulto en el asiento trasero?",
    "options": [
      "Sí, en trayectos urbanos cortos a baja velocidad.",
      "Sí, si el adulto lleva puesto su cinturón.",
      "No, en una colisión el peso aparente se multiplica y es imposible retenerlo con los brazos.",
      "Solo si viaja mirando hacia atrás."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Incluso a 50 km/h las fuerzas del impacto impiden sostener al niño; siempre debe ir en su SRI.",
    "commonError": "Creer que los brazos protegen igual que un SRI.",
    "manualPage": 73,
    "section": "Niñas y niños en el automóvil",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-sri-4",
    "conceptId": "C05-retencion-infantil",
    "lessonId": "ch5-l3",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "scenario",
    "prompt": "Instalas una silla infantil mirando hacia atrás para un lactante. ¿Qué precaución es obligatoria respecto al airbag?",
    "options": [
      "Colocarla en el asiento delantero sin desactivar el airbag.",
      "Activar el airbag al máximo para acolchar la silla.",
      "Usar solo el cinturón abdominal del asiento delantero.",
      "Nunca ubicarla frente a un airbag frontal activo."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El despliegue de un airbag frontal contra una silla mirando hacia atrás puede causar lesiones fatales.",
    "commonError": "Instalar silla a contramarcha frente a airbag activo.",
    "manualPage": 75,
    "section": "Niñas y niños en el automóvil",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-aut-1",
    "conceptId": "C06-autoridad",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "En un cruce regulado por un Carabinero, ¿qué indica cuando tiene el brazo en alto verticalmente?",
    "options": [
      "Advertencia: quienes venían circulando deben detenerse y nadie puede iniciar la marcha.",
      "Acelerar para despejar el cruce.",
      "Virar obligatoriamente a la derecha.",
      "Fin de la restricción vehicular."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El brazo en alto advierte cambio de fase y ordena detenerse antes de la intersección.",
    "commonError": "Confundir brazo en alto con autorización para cruzar.",
    "manualPage": 77,
    "section": "Señales de Carabineros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-aut-2",
    "conceptId": "C06-autoridad",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "Un semáforo está en luz verde, pero un Carabinero en la intersección te hace señal manual de detenerte. ¿Qué debes obedecer?",
    "options": [
      "La luz verde del semáforo.",
      "Las indicaciones de Carabinero prevalecen sobre semáforos y señales.",
      "Tocar la bocina y avanzar lento.",
      "Seguir al auto que va adelante."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Las órdenes de Carabineros prevalecen sobre cualquier señal luminosa o vertical.",
    "commonError": "Obedecer el semáforo ignorando al personal que dirige el tránsito.",
    "manualPage": 77,
    "section": "Señales de Carabineros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-aut-3",
    "conceptId": "C06-autoridad",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "Si un Carabinero está de frente o de espaldas hacia tu sentido de circulación con los brazos extendidos horizontalmente o abajo, ¿qué significa?",
    "options": [
      "Puedes avanzar con precaución.",
      "Debes virar en U.",
      "Tienes el paso cerrado.",
      "Solo pueden pasar buses."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "De frente o de espaldas significa paso detenido; de perfil (costado) indica vía libre en ese sentido.",
    "commonError": "Confundir la posición de frente/espaldas con la de costado.",
    "manualPage": 77,
    "section": "Señales de Carabineros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-aut-4",
    "conceptId": "C06-autoridad",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "compare",
    "prompt": "¿Qué significa cuando un Carabinero se ubica de costado (perfil) respecto a tu pista de circulación?",
    "options": [
      "Cruce ferroviario cerrado.",
      "Detención obligatoria inmediata.",
      "Prohibición de virar a la derecha.",
      "Paso libre para avanzar según sus indicaciones."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Ubicado de perfil respecto al flujo, el tránsito en esa dirección tiene autorización para avanzar.",
    "commonError": "Detenerse innecesariamente cuando el agente da paso de perfil.",
    "manualPage": 77,
    "section": "Señales de Carabineros",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-sem-1",
    "conceptId": "C06-semaforo",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "¿Qué significa una luz roja intermitente en un semáforo?",
    "options": [
      "Detención obligatoria equivalente a un disco PARE.",
      "Avanzar sin detenerse si no hay peatones.",
      "Prohibición de virar a la derecha únicamente.",
      "Semáforo fuera de servicio sin reglas."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La luz roja intermitente exige detención total (como PARE) antes de reanudar la marcha con seguridad.",
    "commonError": "Tratar la roja intermitente como amarilla intermitente.",
    "manualPage": 78,
    "section": "Semáforos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-sem-2",
    "conceptId": "C06-semaforo",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "compare",
    "prompt": "¿En qué se diferencia una luz amarilla fija de una luz amarilla intermitente?",
    "options": [
      "La amarilla fija obliga a acelerar; la intermitente prohíbe el paso.",
      "La amarilla fija anuncia cambio a rojo.",
      "Ambas obligan a detenerse totalmente.",
      "La intermitente da preferencia absoluta."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Amarilla fija anticipa roja (detenerse salvo que sea inseguro frenar); amarilla intermitente pide precaución al cruzar.",
    "commonError": "Acelerar sistemáticamente ante luz amarilla fija.",
    "manualPage": 78,
    "section": "Semáforos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-sem-3",
    "conceptId": "C06-semaforo",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "Tienes luz verde frente a ti, pero la cuadra siguiente está completamente congestionada y quedarías detenido dentro del cruce. ¿Qué debes hacer?",
    "options": [
      "Avanzar igual porque tienes luz verde.",
      "Tocar la bocina para que avancen los demás.",
      "No ingresar al cruce hasta tener espacio libre al otro lado.",
      "Quedarte sobre el paso de cebra."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Está prohibido ingresar a una intersección si la congestión impide despejarla antes de cambiar la luz.",
    "commonError": "Bloquear el cruce transversal por avanzar con verde.",
    "manualPage": 78,
    "section": "Semáforos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-sem-4",
    "conceptId": "C06-semaforo",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "predict",
    "prompt": "Si un semáforo muestra luz roja junto con una flecha verde apuntando a la derecha, ¿quién puede avanzar?",
    "options": [
      "Todos los vehículos que siguen de frente.",
      "Solo vehículos de emergencia.",
      "Ningún vehículo puede moverse.",
      "Solo quienes viran a la derecha."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La flecha verde habilita exclusivamente el movimiento en esa dirección, cediendo a peatones que crucen.",
    "commonError": "Seguir de frente guiándose por la flecha verde.",
    "manualPage": 78,
    "section": "Semáforos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-svert-1",
    "conceptId": "C06-senales-verticales",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "¿Qué condición en la calzada advierte la señal preventiva de la imagen?",
    "options": [
      "Resalto o lomo de toro próximo.",
      "Baden profundo con agua acumulada.",
      "Inicio de autopista sin peaje.",
      "Puente angosto de una sola pista."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La señal PO-1 (rombo amarillo con elevación central) advierte un resalto físico que exige reducir la velocidad.",
    "commonError": "No moderar la velocidad antes de un resalto advertido.",
    "manualPage": 80,
    "section": "Señales preventivas (PO-1)",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-04.svg",
    "imageAlt": "Rombo amarillo con borde negro que muestra una línea horizontal negra con una elevación curva en el centro.",
    "visualKind": "sign"
  },
  {
    "id": "cb-c06-svert-2",
    "conceptId": "C06-senales-verticales",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "compare",
    "prompt": "¿Qué distingue a una señal reglamentaria de una señal informativa?",
    "options": [
      "La reglamentaria es siempre verde y la informativa roja.",
      "La reglamentaria impone obligaciones o prohibiciones cuyo incumplimiento es infracción.",
      "La informativa es obligatoria solo en autopistas.",
      "No hay diferencia en su carácter legal."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Las reglamentarias (prioridad, prohibición, restricción, obligación) fijan reglas; las informativas guían al usuario.",
    "commonError": "Ignorar señales reglamentarias de fondo blanco y borde rojo.",
    "manualPage": 79,
    "section": "Señales verticales",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-svert-3",
    "conceptId": "C06-senales-verticales",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "Al observar la señal amarilla de la imagen en carretera, ¿qué debes anticipar?",
    "options": [
      "Incorporación de pista lateral derecha.",
      "Desvío obligatorio hacia la izquierda.",
      "Curva pronunciada hacia la derecha.",
      "Fin de zona urbana iluminada."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La señal PG-1c advierte una curva cerrada o pronunciada hacia la derecha, requiriendo bajar la velocidad antes de entrar.",
    "commonError": "Entrar a una curva pronunciada sin reducir velocidad previa.",
    "manualPage": 80,
    "section": "Señales preventivas (PG-1c)",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-05.svg",
    "imageAlt": "Rombo amarillo con borde negro y una flecha negra gruesa que dobla en ángulo pronunciado hacia la derecha.",
    "visualKind": "sign"
  },
  {
    "id": "cb-c06-svert-4",
    "conceptId": "C06-senales-verticales",
    "lessonId": "ch6-l1",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "misconception",
    "prompt": "¿Cuál es la forma característica de la señal reglamentaria PARE para que pueda reconocerse incluso cubierta o de espaldas?",
    "options": [
      "Triángulo invertido.",
      "Rombo.",
      "Círculo perfecto.",
      "Octágono (ocho lados)."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Su forma octogonal única permite identificarla desde cualquier ángulo en una intersección.",
    "commonError": "Confundir octágono (PARE) con triángulo invertido (CEDA EL PASO).",
    "manualPage": 79,
    "section": "Señales verticales",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-dem-1",
    "conceptId": "C06-demarcaciones",
    "lessonId": "ch6-l2",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "Según la demarcación del eje central frente al automóvil azul (pista derecha), ¿puede iniciar un adelantamiento?",
    "options": [
      "No, porque la línea continua está de su lado.",
      "Sí, porque existe línea discontinua al otro lado.",
      "Sí, tocando la bocina previamente.",
      "Solo si el vehículo delantero va lento."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "En eje con línea mixta rige la línea más cercana a tu pista: si es continua de tu lado, está prohibido traspasarla.",
    "commonError": "Fijarse en la línea discontinua del sentido contrario para adelantar.",
    "manualPage": 82,
    "section": "Demarcaciones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-09.svg",
    "imageAlt": "Calzada de dos pistas con línea mixta al centro: continua junto a la pista derecha donde circula un auto azul, y discontinua en la pista izquierda.",
    "visualKind": "scene"
  },
  {
    "id": "cb-c06-dem-2",
    "conceptId": "C06-demarcaciones",
    "lessonId": "ch6-l2",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "En un paso de cebra donde la línea de detención no está pintada, ¿a qué distancia mínima antes del paso peatonal se entiende ubicada la línea imaginaria?",
    "options": [
      "A 2 metros antes.",
      "A 1 metro antes.",
      "A 5 metros antes.",
      "Justo sobre el borde del paso de cebra."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El manual indica que, si no está demarcada, la línea de detención se entiende 1 metro antes del paso de cebra.",
    "commonError": "Detenerse invadiendo el paso de cebra.",
    "manualPage": 83,
    "section": "Demarcaciones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-dem-3",
    "conceptId": "C06-demarcaciones",
    "lessonId": "ch6-l2",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "Al llegar a una intersección ves pintada una cuadrícula amarilla («no bloquear cruce») en el centro de la calzada. ¿Qué indica?",
    "options": [
      "Zona exclusiva para estacionar motos.",
      "Paso exclusivo de ambulancias.",
      "Prohibición de quedar detenido dentro de esa área si no puedes despejarla.",
      "Obligación de virar a la izquierda."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La demarcación amarilla refuerza la prohibición de quedar detenido bloqueando el cruce transversal.",
    "commonError": "Ingresar a la zona achurada sin espacio de salida.",
    "manualPage": 83,
    "section": "Demarcaciones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-dem-4",
    "conceptId": "C06-demarcaciones",
    "lessonId": "ch6-l2",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "compare",
    "prompt": "¿Qué diferencia una línea longitudinal continua blanca de una discontinua entre pistas del mismo sentido?",
    "options": [
      "No existe diferencia normativa.",
      "La continua separa sentidos opuestos siempre; la discontinua es solo para ciclistas.",
      "La discontinua prohíbe virar.",
      "La continua prohíbe cambiar de pista."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Las líneas continuas restringen el cruce o cambio de pista; las segmentadas lo permiten cuando es seguro.",
    "commonError": "Cambiar de pista cruzando líneas continuas.",
    "manualPage": 82,
    "section": "Demarcaciones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-prio-1",
    "conceptId": "C06-prioridad",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "compare",
    "prompt": "Al enfrentar la señal vertical mostrada en la imagen al llegar a un cruce, ¿qué conducta debes adoptar?",
    "options": [
      "Reducir la velocidad y ceder el paso al tránsito transversal.",
      "Detenerte siempre cinco segundos aunque esté despejado.",
      "Acelerar para cruzar antes del flujo lateral.",
      "Virar obligatoriamente hacia la derecha."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La señal RPI-2 (Ceda el Paso) exige disminuir la velocidad y detenerte solo si se aproxima tránsito con preferencia.",
    "commonError": "Confundir el triángulo invertido (Ceda el Paso) con detención total obligatoria.",
    "manualPage": 84,
    "section": "Señales de prioridad (RPI-2)",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-01.svg",
    "imageAlt": "Señal vertical triangular invertida con borde rojo grueso y centro blanco, sin texto ni símbolos.",
    "visualKind": "sign"
  },
  {
    "id": "cb-c06-prio-2",
    "conceptId": "C06-prioridad",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "En este cruce sin semáforos ni señales de prioridad, ambos vehículos llegan al mismo tiempo. ¿Quién tiene preferencia?",
    "options": [
      "El vehículo azul, por circular en línea recta vertical.",
      "El vehículo amarillo, por aproximarse desde la derecha.",
      "El vehículo más cercano al eje central.",
      "Quien toque la bocina primero."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "En cruces no regulados tiene derecho preferente de paso el vehículo que se aproxima por la derecha.",
    "commonError": "Asumir preferencia sin ceder al vehículo que viene por la derecha.",
    "manualPage": 85,
    "section": "Derecho preferente de paso",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-10.svg",
    "imageAlt": "Intersección de cuatro esquinas sin señales: el auto azul avanza desde abajo hacia arriba y el auto amarillo se aproxima desde su derecha.",
    "visualKind": "scene"
  },
  {
    "id": "cb-c06-prio-3",
    "conceptId": "C06-prioridad",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "En la situación de la imagen, ¿qué vehículo tiene la preferencia de paso?",
    "options": [
      "Ambos deben detenerse en el anillo.",
      "El vehículo azul, que ingresa desde abajo.",
      "El vehículo amarillo, que ya circula dentro de la rotonda.",
      "Quien circule a mayor velocidad."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Quien se aproxima a una rotonda debe ceder el paso a los vehículos que ya circulan por su interior.",
    "commonError": "Ingresar a la rotonda cortando el paso al flujo interior.",
    "manualPage": 85,
    "section": "Derecho preferente de paso",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-11.svg",
    "imageAlt": "Rotonda circular con un auto amarillo circulando dentro del anillo y un auto azul aproximándose por la vía de ingreso.",
    "visualKind": "scene"
  },
  {
    "id": "cb-c06-prio-4",
    "conceptId": "C06-prioridad",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "misconception",
    "prompt": "Cuando escuchas sirenas y ves balizas de una ambulancia o carro de Bomberos en servicio de urgencia, ¿qué debes hacer?",
    "options": [
      "Acelerar delante de ellos para despejar.",
      "Seguirlos de cerca aprovechando el paso.",
      "Frenar en seco en medio de la pista sin mirar.",
      "Ceder el paso, orillarte segura."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Los vehículos de emergencia con señales audibles y visibles tienen preferencia; debes facilitarles el paso con seguridad.",
    "commonError": "Aprovechar la estela de una ambulancia para avanzar.",
    "manualPage": 86,
    "section": "Derecho preferente de paso",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-com-1",
    "conceptId": "C06-comunicacion",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "Según el manual, ¿con cuánta anticipación mínima debes encender el intermitente antes de iniciar un viraje?",
    "options": [
      "Al menos 30 metros antes.",
      "Al menos 5 metros antes.",
      "Justo al girar el volante.",
      "Solo si hay vehículos detrás."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Señalizar con al menos 30 metros de anticipación da tiempo a los demás para reaccionar.",
    "commonError": "Encender el intermitente recién cuando se empieza a doblar.",
    "manualPage": 91,
    "section": "Comunicación de maniobras",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-com-2",
    "conceptId": "C06-comunicacion",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "misconception",
    "prompt": "¿Para qué debe utilizarse la bocina del vehículo según la normativa?",
    "options": [
      "Para saludar o apurar a quien va lento.",
      "Exclusivamente para advertir un peligro de siniestro cuando no haya otro medio.",
      "Para avisar llegada a un domicilio.",
      "Para exigir paso en un cruce con CEDA EL PASO."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El uso injustificado de la bocina está prohibido; solo se emplea para prevenir un siniestro.",
    "commonError": "Usar la bocina como descarga de frustración.",
    "manualPage": 91,
    "section": "Comunicación de maniobras",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-com-3",
    "conceptId": "C06-comunicacion",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "Necesitas cambiarte de pista en una avenida con flujo moderado. ¿Cuál es el orden correcto?",
    "options": [
      "Girar rápido y luego encender el intermitente.",
      "Solo mirar el espejo interior.",
      "Mirar espejos y punto ciego.",
      "Acelerar sin señalizar para sorprender."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El intermitente advierte intención, no otorga prioridad automática; primero verifica espacio y punto ciego.",
    "commonError": "Creer que poner el intermitente obliga al otro a frenar de golpe.",
    "manualPage": 90,
    "section": "Comunicación de maniobras",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-com-4",
    "conceptId": "C06-comunicacion",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "predict",
    "prompt": "Si olvidas apagar el intermitente después de terminar un cambio de pista o viraje, ¿qué riesgo creas?",
    "options": [
      "Desgastas las pastillas de freno.",
      "Se bloquea la dirección.",
      "Consumes el doble de combustible.",
      "Induces a error a otros conductores y peatones que creen que vas a girar o detenerte."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Un intermitente encendido sin intención de maniobrar confunde sobre tu trayectoria real.",
    "commonError": "Dejar el señalizador activo tras completar el giro.",
    "manualPage": 91,
    "section": "Comunicación de maniobras",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-pist-1",
    "conceptId": "C06-eleccion-pista",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "En una calzada con dos o más pistas por sentido sin señalización especial, ¿por qué pista debes circular normalmente?",
    "options": [
      "Por la pista derecha.",
      "Por la pista izquierda para ir más cómodo.",
      "Por el centro pisando la línea.",
      "Por la berma si está pavimentada."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La regla general exige circular por la derecha y dejar la pista izquierda libre para sobrepasos o virajes.",
    "commonError": "Permanecer innecesariamente en la pista izquierda.",
    "manualPage": 87,
    "section": "Ubicación en la calzada",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-pist-2",
    "conceptId": "C06-eleccion-pista",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "Vas por la pista izquierda de una avenida de tres pistas y necesitas salir hacia la derecha en 150 metros. ¿Qué debes hacer?",
    "options": [
      "Cruzar las tres pistas de golpe en los últimos 10 metros.",
      "Cambiar de pista gradualmente.",
      "Frenar en la pista izquierda hasta que te dejen cruzar.",
      "Virar a la derecha directamente desde la pista izquierda."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Los cambios de pista deben planificarse con anticipación y ejecutarse de una pista a la vez.",
    "commonError": "Dejar el cambio de pista para el último metro.",
    "manualPage": 90,
    "section": "Ubicación en la calzada",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-pist-3",
    "conceptId": "C06-eleccion-pista",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "misconception",
    "prompt": "Si una pista está demarcada como «Solo Buses» en horario operativo, ¿puedes usarla con tu automóvil particular?",
    "options": [
      "Sí, cuando no haya buses a la vista.",
      "Sí, los fines de semana siempre.",
      "No, salvo para virar en la esquina inmediata o ingresar/salir de un inmueble cuando corresponda.",
      "Sí, si circulas con luces intermitentes."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Las pistas exclusivas restringen su uso a los vehículos autorizados; solo se cruzan brevemente según señalización para virar o acceder.",
    "commonError": "Circular por pistas exclusivas de transporte público.",
    "manualPage": 87,
    "section": "Ubicación en la calzada",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-pist-4",
    "conceptId": "C06-eleccion-pista",
    "lessonId": "ch6-l3",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "predict",
    "prompt": "¿Qué peligro ocurre si realizas un cambio de pista sin girar brevemente la cabeza para revisar el punto ciego?",
    "options": [
      "Se apagan las luces bajas.",
      "El espejo central se desajusta solo.",
      "Aumenta la presión del embrague.",
      "Puedes colisionar con un vehículo o motocicleta que circula justo en tu costado trasero."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Los espejos laterales no cubren la zona diagonal inmediata al vehículo (punto ciego).",
    "commonError": "Confiar 100% en los espejos al cambiar de pista.",
    "manualPage": 90,
    "section": "Ubicación en la calzada",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-vir-1",
    "conceptId": "C06-viraje",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "Cuando circulas dentro de una rotonda, ¿en qué momento debes encender el intermitente derecho?",
    "options": [
      "Al pasar la salida anterior a la que vas a tomar.",
      "Antes de entrar a la rotonda.",
      "Después de haber salido completamente.",
      "Solo si hay un semáforo dentro."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Señalizar a la derecha justo tras superar la salida previa avisa claramente que abandonarás la rotonda en la siguiente.",
    "commonError": "No señalizar la salida de la rotonda.",
    "manualPage": 94,
    "section": "Virajes y rotondas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-vir-2",
    "conceptId": "C06-viraje",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "¿Qué maniobra prohíbe específicamente la señal reglamentaria mostrada en la imagen?",
    "options": [
      "Virar a la derecha con luz verde.",
      "Virar en U (giro en 180 grados).",
      "Adelantar en pista discontinua.",
      "Estacionar en horario diurno."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "La señal RPO-14 prohíbe realizar viraje en U en el tramo o intersección donde se instala.",
    "commonError": "Confundir la prohibición de virar en U con giro a la izquierda.",
    "manualPage": 94,
    "section": "Señales reglamentarias (RPO-14)",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-02.svg",
    "imageAlt": "Señal circular blanca con borde rojo y barra diagonal roja sobre una flecha negra que gira 180 grados.",
    "visualKind": "sign"
  },
  {
    "id": "cb-c06-vir-3",
    "conceptId": "C06-viraje",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "Mientras esperas detenido en la posición mostrada para virar a la izquierda con tránsito en contra, ¿cómo debes mantener las ruedas delanteras?",
    "options": [
      "Giradas hacia la derecha junto al eje.",
      "Giradas hacia la izquierda para salir rápido.",
      "Rectas, apuntando hacia adelante hasta iniciar el giro.",
      "Es indiferente mientras tengas freno pisado."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Mantener las ruedas rectas evita que un choque por alcance te empuje hacia la pista de sentido contrario.",
    "commonError": "Anticipar el giro del volante mientras esperas detenido.",
    "manualPage": 92,
    "section": "Virajes y rotondas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-13.svg",
    "imageAlt": "Automóvil detenido junto al eje central esperando virar a la izquierda frente a tránsito en sentido contrario.",
    "visualKind": "scene"
  },
  {
    "id": "cb-c06-vir-4",
    "conceptId": "C06-viraje",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "compare",
    "prompt": "Al virar a la izquierda desde una calle de doble sentido hacia otra de doble sentido, ¿desde qué posición debes hacerlo?",
    "options": [
      "Desde el borde derecho de la calzada.",
      "Desde la berma izquierda.",
      "Invadiendo la pista contraria 50 metros antes.",
      "Desde la parte derecha del eje central."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El viraje a la izquierda se inicia junto al eje central (sin invadir el sentido contrario) cediendo al tránsito opuesto.",
    "commonError": "Abrirse hacia la derecha antes de virar a la izquierda.",
    "manualPage": 92,
    "section": "Virajes y rotondas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-vel-2",
    "conceptId": "C06-velocidad",
    "lessonId": "ch6-l4",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "misconception",
    "prompt": "En una calle urbana con límite máximo de 50 km/h, llueve fuerte y hay poca visibilidad. ¿Es correcto circular a 50 km/h?",
    "options": [
      "Sí, mientras no excedas el límite de la señal.",
      "No, debes conducir a una velocidad razonable.",
      "Sí, si tienes neumáticos nuevos.",
      "Sí, porque ir más lento está prohibido."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El límite legal es un máximo en condiciones ideales; la velocidad prudente exige bajarla cuando hay lluvia, neblina o tráfico.",
    "commonError": "Confundir límite máximo legal con velocidad segura en cualquier clima.",
    "manualPage": 96,
    "section": "La velocidad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-vel-4",
    "conceptId": "C06-velocidad",
    "lessonId": "ch6-l4",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "predict",
    "prompt": "Cuando circulas por una calle arbolada en un día soleado con alternancia rápida de luz y sombra, ¿qué dificultad produce?",
    "options": [
      "Mejora la percepción de profundidad.",
      "Elimina los puntos ciegos.",
      "Aumenta la adherencia del pavimento.",
      "Dificulta percibir a otros usuarios."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El contraste brusco de luz y sombra oculta peatones o ciclistas; el manual recomienda bajar la velocidad.",
    "commonError": "Mantener velocidad alta en calles con sombras cambiantes.",
    "manualPage": 97,
    "section": "La velocidad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-adel-1",
    "conceptId": "C06-adelantamiento",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "compare",
    "prompt": "¿Qué diferencia normativa existe entre «adelantar» y «sobrepasar»?",
    "options": [
      "Adelantar implica pasar a otro vehículo invadiendo la pista de sentido contrario.",
      "Adelantar es solo en ciudad y sobrepasar solo en carretera.",
      "Sobrepasar está siempre prohibido por la derecha.",
      "Son exactamente la misma maniobra."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Adelantar cruza al eje contrario (mayor riesgo frontal); sobrepasar ocurre entre pistas del mismo sentido.",
    "commonError": "Confundir las reglas de adelantamiento con las de sobrepaso.",
    "manualPage": 99,
    "section": "Adelantamiento y sobrepaso",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-adel-2",
    "conceptId": "C06-adelantamiento",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "¿En qué caso está prohibido iniciar un adelantamiento invadiendo la pista contraria?",
    "options": [
      "En una recta plana con línea discontinua y visibilidad despejada.",
      "Al aproximarte a la cima de una cuesta o a una curva sin visibilidad.",
      "Cuando el vehículo delante va a 40 km/h en zona de 100 km/h.",
      "Cuando tienes más de 500 metros libres."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Nunca debes adelantar si no ves suficientemente lejos (cimas, curvas, pasos peatonales, cruces ferroviarios o línea continua).",
    "commonError": "Adelantar confiando en que no viene nadie tras una curva o loma.",
    "manualPage": 100,
    "section": "Adelantamiento y sobrepaso",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-adel-3",
    "conceptId": "C06-adelantamiento",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "¿Cuándo se permite sobrepasar por la derecha a otro vehículo?",
    "options": [
      "Siempre que tengas apuro en autopista.",
      "Por la berma cuando hay congestión.",
      "Cuando el vehículo de adelante va a virar a la izquierda o en vías urbanas con tres o más pistas por sentido.",
      "En cualquier calle de una pista por sentido."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Está permitido sobrepasar por la derecha cuando el delantero señaliza viraje a la izquierda o en vías de tres o más pistas en el mismo sentido.",
    "commonError": "Usar la berma para sobrepasar por la derecha.",
    "manualPage": 101,
    "section": "Adelantamiento y sobrepaso",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-adel-4",
    "conceptId": "C06-adelantamiento",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "predict",
    "prompt": "Si otro vehículo comienza a adelantarte y notas que viene tránsito de frente, ¿qué debes hacer?",
    "options": [
      "Acelerar para cerrarle el paso.",
      "Frenar en seco sin mirar atrás.",
      "Mantener velocidad y tocar la bocina.",
      "Facilitar que complete o aborte la maniobra reduciendo velocidad y orillándote si es seguro."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Facilitar el reingreso del vehículo que adelanta puede evitar una colisión frontal grave.",
    "commonError": "Impedir que quien adelanta vuelva a su pista.",
    "manualPage": 100,
    "section": "Adelantamiento y sobrepaso",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-det-1",
    "conceptId": "C06-detencion",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "compare",
    "prompt": "¿Cuál es la diferencia legal entre «detenerse» y «estacionar»?",
    "options": [
      "Detenerse es parar brevemente.",
      "Detenerse es solo con motor apagado.",
      "Estacionar permite bloquear grifos si dejas las luces intermitentes.",
      "No existe diferencia legal."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La detención es breve (emergencia, tránsito o carga/descarga rápida de pasajeros); estacionar implica dejar el vehículo inmovilizado.",
    "commonError": "Estacionar en zonas donde solo se permite detención breve.",
    "manualPage": 105,
    "section": "Estacionamiento y detención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-det-2",
    "conceptId": "C06-detencion",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "¿Qué restricción indica la señal reglamentaria mostrada en la imagen?",
    "options": [
      "Prohibido estacionar solo de noche.",
      "Prohibido estacionar y detenerse.",
      "Zona exclusiva de carga y descarga.",
      "Estacionamiento reservado para residentes."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "La señal RPO-16 con doble barra cruzada en X prohíbe tanto estacionar como detener el vehículo.",
    "commonError": "Creer que las dos barras cruzadas permiten detenerse brevemente.",
    "manualPage": 105,
    "section": "Señales reglamentarias (RPO-16)",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-03.svg",
    "imageAlt": "Señal circular blanca con borde rojo y dos barras rojas cruzadas en X sobre la letra E.",
    "visualKind": "sign"
  },
  {
    "id": "cb-c06-det-3",
    "conceptId": "C06-detencion",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "¿En qué situación excepcional se permite circular o maniobrar marcha atrás (retroceso)?",
    "options": [
      "Para devolver una cuadra completa en calle de un sentido.",
      "En autopistas si te pasaste de la salida.",
      "Solo para mantener libre la circulación.",
      "En cualquier intersección con luz verde."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Retroceder está prohibido como norma general, salvo maniobras breves e indispensables para estacionar o despejar.",
    "commonError": "Retroceder en autopistas o cruces tras pasarse una salida.",
    "manualPage": 105,
    "section": "Estacionamiento y detención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-det-4",
    "conceptId": "C06-detencion",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "Debes estacionar en una calle con pendiente pronunciada hacia abajo. Además de aplicar el freno de mano, ¿qué debes hacer?",
    "options": [
      "Solo apagar el motor sin freno de mano.",
      "Dejar las ruedas rectas y en neutro.",
      "Girar las ruedas hacia el centro de la calzada.",
      "Dejar las ruedas delanteras giradas hacia la solera y enganchar marcha atrás."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Girar las ruedas hacia la solera en bajada y dejar marcha atrás (o primera en subida) impide que el auto ruede hacia la vía.",
    "commonError": "Dejar el vehículo en neutro en una pendiente.",
    "manualPage": 106,
    "section": "Estacionamiento y detención",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-ferr-1",
    "conceptId": "C06-ferrocarril",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "scenario",
    "prompt": "Te aproximas a un cruce ferroviario sin barreras y no escuchas la bocina del tren. ¿Qué debes hacer?",
    "options": [
      "Detenerte antes del cruce.",
      "Cruzar rápido sin detenerte.",
      "Bajar la marcha solo si ves luces rojas.",
      "Cruzar pegado al auto delantero."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Los trenes tienen preferencia absoluta y necesitan cientos de metros para frenar; debes detenerte, mirar y escuchar.",
    "commonError": "Confiar en que escucharás el tren con las ventanas cerradas.",
    "manualPage": 104,
    "section": "Cruces ferroviarios",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-ferr-2",
    "conceptId": "C06-ferrocarril",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "misconception",
    "prompt": "Si las barreras de un cruce ferroviario comienzan a levantarse después de pasar un tren, ¿puedes cruzar de inmediato?",
    "options": [
      "Sí, apenas empieza a subir la barrera.",
      "No, espera a que suban totalmente.",
      "Sí, si el auto de adelante ya pasó.",
      "Sí, tocando la bocina."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "En vías dobles puede venir otro tren en dirección opuesta justo detrás del primero.",
    "commonError": "Cruzar sin esperar apertura total ni mirar ambas direcciones.",
    "manualPage": 104,
    "section": "Cruces ferroviarios",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-ferr-3",
    "conceptId": "C06-ferrocarril",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "predict",
    "prompt": "¿Por qué es peligroso cambiar de marcha justo cuando estás cruzando sobre las vías férreas?",
    "options": [
      "Porque activa las barreras automáticas.",
      "Porque daña los neumáticos traseros.",
      "Porque puedes fallar el cambio.",
      "Porque apaga las luces bajas."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Cruzar en una marcha adecuada sin hacer cambios evita que el motor se detenga sobre los rieles.",
    "commonError": "Entrar al cruce ferroviario sin espacio libre al otro lado.",
    "manualPage": 104,
    "section": "Cruces ferroviarios",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-ferr-4",
    "conceptId": "C06-ferrocarril",
    "lessonId": "ch6-l5",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "La señal en forma de aspa de la imagen advierte un cruce ferroviario. ¿Qué debes hacer al enfrentarla?",
    "options": [
      "Detenerte solo si hay barreras bajadas.",
      "Acelerar para cruzar rápido sin mirar.",
      "Tocar la bocina y avanzar en primera.",
      "Detenerte antes de las vías, mirar y escuchar en ambos sentidos."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La Cruz de San Andrés (PF-1) advierte cruce ferroviario a nivel; el tren tiene preferencia absoluta.",
    "commonError": "Cruzar sin detenerse ni verificar ambos sentidos de la vía férrea.",
    "manualPage": 104,
    "section": "Cruces ferroviarios (PF-1)",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-07.svg",
    "imageAlt": "Señal en forma de aspa blanca en X con borde rojo.",
    "visualKind": "sign"
  },
  {
    "id": "cb-c07-noch-1",
    "conceptId": "C07-noche",
    "lessonId": "ch7-l1",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "recall",
    "prompt": "Al circular de noche, ¿qué indican las luces amarillas frontales ubicadas en la parte superior de ciertos vehículos de gran tamaño?",
    "options": [
      "Las dimensiones máximas.",
      "Que transportan carga peligrosa.",
      "Que está en panne en la berma.",
      "Que circula en sentido contrario."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Las luces de gálibo advierten la altura y anchura de camiones o buses en oscuridad.",
    "commonError": "No distinguir el porte real de un vehículo pesado de noche.",
    "manualPage": 112,
    "section": "Conducción nocturna",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-noch-2",
    "conceptId": "C07-noche",
    "lessonId": "ch7-l1",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "En una carretera oscura sin iluminación te cruzas con otro vehículo que viene de frente con luces altas y no las baja. ¿Hacia dónde debes dirigir la mirada?",
    "options": [
      "Directamente a sus focos para hacerle señas.",
      "Hacia el borde derecho de la calzada.",
      "Hacia el espejo retrovisor interior.",
      "Hacia la línea central del eje."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Mirar el borde derecho evita el encandilamiento directo y ayuda a mantener la trayectoria.",
    "commonError": "Mirar de frente los focos contrarios y quedar cegado.",
    "manualPage": 111,
    "section": "Conducción nocturna",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-noch-3",
    "conceptId": "C07-noche",
    "lessonId": "ch7-l1",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "compare",
    "prompt": "Al seguir de noche a otro vehículo a corta distancia, ¿qué luces debes llevar encendidas?",
    "options": [
      "Luces altas para ver más allá del auto de adelante.",
      "Solo luces de estacionamiento.",
      "Luces bajas para no encandilar al conductor de adelante por sus espejos.",
      "Neblineros traseros."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Las luces altas detrás de otro vehículo lo encandilan por los espejos retrovisores.",
    "commonError": "Mantener luces altas al circular detrás de otro automóvil.",
    "manualPage": 111,
    "section": "Conducción nocturna",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-noch-4",
    "conceptId": "C07-noche",
    "lessonId": "ch7-l1",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "predict",
    "prompt": "¿Por qué un peatón con ropa oscura resulta mucho más difícil de ver de noche con luces bajas?",
    "options": [
      "Porque el asfalto refleja toda la luz.",
      "Porque las luces bajas apuntan hacia el cielo.",
      "Porque de noche aumenta el campo visual periférico.",
      "Porque la ropa oscura absorbe gran parte de la luz."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Con ropa oscura el peatón puede aparecer dentro de la distancia de detención cuando ya es tarde para frenar.",
    "commonError": "Confiar en que verás a cualquier peatón a tiempo con luces bajas.",
    "manualPage": 110,
    "section": "Conducción nocturna",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-carg-1",
    "conceptId": "C07-carga",
    "lessonId": "ch7-l4",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "predict",
    "prompt": "Si cargas demasiado peso en la parte trasera del vehículo sin compensar ni ajustar, ¿qué efecto se produce?",
    "options": [
      "Se levanta el eje delantero.",
      "Mejora la precisión de la dirección.",
      "Se acorta la distancia de frenado.",
      "Aumenta el agarre de las ruedas delanteras."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El sobrepeso trasero descarga el eje delantero, reduce el control direccional y puede encandilar a otros.",
    "commonError": "Cargar el maletero al límite sin prever pérdida de dirección ni alcance de luces.",
    "manualPage": 115,
    "section": "Conducción con carga",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-carg-2",
    "conceptId": "C07-carga",
    "lessonId": "ch7-l4",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "recall",
    "prompt": "¿Cómo afecta llevar carga pesada en el portaequipajes del techo a la estabilidad del vehículo?",
    "options": [
      "Baja el centro de gravedad y mejora la estabilidad.",
      "Eleva el centro de gravedad.",
      "No tiene efecto en curvas si está amarrada.",
      "Reduce la resistencia aerodinámica."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El peso en altura vuelve al vehículo más inestable frente a curvas y ráfagas de viento lateral.",
    "commonError": "Subir objetos pesados al techo en vez de ubicarlos abajo.",
    "manualPage": 113,
    "section": "Conducción con carga",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-carg-3",
    "conceptId": "C07-carga",
    "lessonId": "ch7-l4",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "Transportas cajas sueltas sobre el asiento trasero sin sujetarlas. ¿Qué riesgo existe en una frenada brusca?",
    "options": [
      "Ninguno si viajas bajo 60 km/h.",
      "Solo rayan el tapiz.",
      "Las cajas pueden salir proyectadas hacia adelante con gran fuerza y lesionar a los ocupantes.",
      "Mejoran el reparto de peso al frenar."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La inercia multiplica la fuerza de objetos sueltos en frenadas o choques; deben ir asegurados o en el maletero.",
    "commonError": "Dejar objetos pesados sueltos en la cabina.",
    "manualPage": 113,
    "section": "Conducción con carga",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-carg-4",
    "conceptId": "C07-carga",
    "lessonId": "ch7-l4",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "misconception",
    "prompt": "¿Qué debe cumplirse respecto a la visibilidad y señalización cuando llevas carga en el vehículo?",
    "options": [
      "Puede tapar la patente si es un viaje corto.",
      "Solo importa que quepa en el techo.",
      "Puede sobresalir libremente por los costados.",
      "No debe ocultar luces."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La carga bien estibada nunca debe tapar luces reglamentarias, patente ni impedir la visibilidad del conductor.",
    "commonError": "Obstruir la luneta o las luces traseras con bultos.",
    "manualPage": 113,
    "section": "Conducción con carga",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-rem-2",
    "conceptId": "C07-remolque",
    "lessonId": "ch7-l4",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "predict",
    "prompt": "Si un remolque comienza a oscilar lateralmente (efecto tijera o coleo) en carretera, ¿qué acción corresponde?",
    "options": [
      "Acelerar a fondo para estirarlo.",
      "Soltar suavemente el acelerador sin frenar bruscamente ni dar volantazos.",
      "Frenar a fondo de inmediato dentro de la curva.",
      "Girar bruscamente el volante hacia el lado contrario."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Desacelerar gradualmente sin frenadas ni giros bruscos permite recuperar la alineación del conjunto.",
    "commonError": "Frenar de golpe o dar volantazos cuando el remolque oscila.",
    "manualPage": 115,
    "section": "Conducción con remolque",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-rem-3",
    "conceptId": "C07-remolque",
    "lessonId": "ch7-l4",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "compare",
    "prompt": "¿Cómo cambia la conducción al arrastrar un remolque en comparación con circular sin él?",
    "options": [
      "Los espejos laterales dejan de ser necesarios.",
      "Disminuye la distancia de frenado por mayor peso.",
      "Aumenta la distancia de frenado.",
      "Se puede adelantar en menor distancia."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "El peso y largo adicionales exigen anticipar frenadas, abrir más los giros y calcular más espacio al adelantar.",
    "commonError": "Calcular adelantamientos y giros como si el auto fuera solo.",
    "manualPage": 114,
    "section": "Conducción con remolque",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-rem-4",
    "conceptId": "C07-remolque",
    "lessonId": "ch7-l4",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "Vas a circular con un remolque que supera el ancho de tu automóvil. ¿Qué adaptación es indispensable?",
    "options": [
      "Circular siempre con luces altas.",
      "Desinflar las ruedas del remolque.",
      "Quitar el espejo interior.",
      "Instalar espejos retrovisores laterales extensibles que permitan ver detrás del remolque."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Los espejos extensibles garantizan visibilidad hacia atrás por ambos costados del remolque.",
    "commonError": "Conducir con remolque ancho sin visibilidad lateral trasera.",
    "manualPage": 114,
    "section": "Conducción con remolque",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-auto-1",
    "conceptId": "C07-autopista",
    "lessonId": "ch7-l3",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "recall",
    "prompt": "En autopista, observas las tres balizas sucesivas mostradas antes de una pista de salida. ¿A qué distancias previas se ubican?",
    "options": [
      "300 m, 200 m y 100 m antes de la salida.",
      "150 m, 100 m y 50 m antes de la salida.",
      "600 m, 400 m y 200 m antes de la salida.",
      "450 m, 300 m y 150 m antes de la salida."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Las balizas de cuenta regresiva en autopista marcan 300, 200 y 100 metros antes del inicio de la pista de desaceleración.",
    "commonError": "Frenar dentro de la autopista en lugar de anticipar la pista de salida.",
    "manualPage": 118,
    "section": "Conducción en autopistas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-14.svg",
    "imageAlt": "Tres señales rectangulares verticales en secuencia antes de un enlace de autopista, con tres, dos y una franja diagonal respectivamente.",
    "visualKind": "scene"
  },
  {
    "id": "cb-c07-auto-2",
    "conceptId": "C07-autopista",
    "lessonId": "ch7-l3",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "Ingresas a una autopista por la pista de aceleración. ¿Cómo debes realizar la incorporación?",
    "options": [
      "Detenerte al principio de la pista y esperar sin acelerar.",
      "Acelerar en la pista de ingreso.",
      "Entrar de inmediato cruzando la línea continua a 30 km/h.",
      "Exigir el paso encendiendo el intermitente sin mirar."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "La pista de aceleración permite alcanzar una velocidad compatible con la autopista antes de incorporarse.",
    "commonError": "Incorporarse demasiado lento obligando a frenar al flujo de la autopista.",
    "manualPage": 117,
    "section": "Conducción en autopistas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-auto-3",
    "conceptId": "C07-autopista",
    "lessonId": "ch7-l3",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "misconception",
    "prompt": "Si te pasas de la salida que debías tomar en una autopista, ¿qué debes hacer?",
    "options": [
      "Detenerte en la berma y retroceder hasta el enlace.",
      "Virar en U por el paso de emergencia.",
      "Continuar hasta la próxima salida habilitada.",
      "Cruzar el bandejón central."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Retroceder o virar en U en autopista es extremadamente peligroso y está prohibido; sigue hasta la salida siguiente.",
    "commonError": "Retroceder por la berma tras pasarse una salida.",
    "manualPage": 118,
    "section": "Conducción en autopistas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-auto-4",
    "conceptId": "C07-autopista",
    "lessonId": "ch7-l3",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "Tu vehículo sufre una falla mecánica en autopista y logras orillarte en la berma. ¿Qué medidas debes tomar?",
    "options": [
      "Quedarte sentado dentro mirando el teléfono sin señalizar.",
      "Abrir el capó y pararte frente al tránsito.",
      "Caminar por la pista derecha pidiendo ayuda.",
      "Encender luces de emergencia."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Debes hacerte visible con luces y chaleco reflectante, señalizar con triángulos y resguardar a los ocupantes fuera de la calzada.",
    "commonError": "Bajar de noche en autopista sin chaleco reflectante.",
    "manualPage": 118,
    "section": "Conducción en autopistas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-tun-1",
    "conceptId": "C07-tunel",
    "lessonId": "ch7-l3",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "Se produce congestión y tu vehículo queda detenido dentro de un túnel. ¿Qué precaución debes tomar?",
    "options": [
      "Mantener distancia con el auto delantero, encender luces de emergencia y apagar el motor si la detención se prolonga.",
      "Apagar las luces para ahorrar batería.",
      "Dar la vuelta dentro del túnel.",
      "Bajar a caminar por la pista contraria."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Dejar espacio permite maniobrar ante emergencias y apagar el motor reduce gases tóxicos en espacio cerrado.",
    "commonError": "Pegarse al vehículo delantero y dejar el motor andando en detención larga.",
    "manualPage": 119,
    "section": "Conducción en túneles",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-tun-2",
    "conceptId": "C07-tunel",
    "lessonId": "ch7-l3",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "recall",
    "prompt": "Al ingresar a un túnel, incluso en pleno día soleado, ¿qué luces debes encender?",
    "options": [
      "Solo luces de estacionamiento.",
      "Luces bajas.",
      "Luces altas aunque venga tránsito de frente.",
      "Ninguna si el túnel tiene iluminación interior."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Es obligatorio encender las luces bajas al entrar en túneles para ver y ser visto durante el cambio de luz.",
    "commonError": "Entrar a un túnel de día sin encender luces bajas.",
    "manualPage": 119,
    "section": "Conducción en túneles",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-tun-3",
    "conceptId": "C07-tunel",
    "lessonId": "ch7-l3",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "predict",
    "prompt": "Si se declara un incendio dentro de un túnel y no puedes avanzar, ¿qué debes hacer?",
    "options": [
      "Encerrarte dentro del auto con el aire acondicionado puesto.",
      "Intentar retroceder contra el tránsito a alta velocidad.",
      "Detenerte a la derecha.",
      "Esperar dentro hasta que llegue la grúa."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "En incendio en túnel hay que evacuar a pie hacia la salida de emergencia sin bloquear el paso con llaves ausentes.",
    "commonError": "Permanecer dentro del vehículo ante humo en un túnel.",
    "manualPage": 119,
    "section": "Conducción en túneles",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-tun-4",
    "conceptId": "C07-tunel",
    "lessonId": "ch7-l3",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "misconception",
    "prompt": "Dentro de un túnel bidireccional, ¿está permitido adelantar o retroceder?",
    "options": [
      "Sí, si el túnel es recto.",
      "Sí, tocando la bocina.",
      "Solo de noche cuando hay poco flujo.",
      "No, está prohibido adelantar, virar en U y retroceder."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Los túneles tienen visibilidad y escape limitados; adelantar o retroceder crea riesgo extremo.",
    "commonError": "Intentar adelantar dentro de un túnel.",
    "manualPage": 119,
    "section": "Conducción en túneles",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-lluv-1",
    "conceptId": "C07-lluvia",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "recall",
    "prompt": "¿Qué condición de riesgo advierte la señal preventiva mostrada en la imagen?",
    "options": [
      "Calzada o pavimento resbaladizo.",
      "Curvas sucesivas en bajada.",
      "Estrechamiento bilateral de pistas.",
      "Prohibición de circular con lluvia."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La señal PG-8 advierte pérdida probable de adherencia por agua, aceite o gravilla; exige bajar velocidad y evitar maniobras bruscas.",
    "commonError": "Mantener velocidad habitual al ver la señal de pavimento resbaladizo.",
    "manualPage": 121,
    "section": "Señales preventivas (PG-8)",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": "/visuals/v-08.svg",
    "imageAlt": "Rombo amarillo con borde negro que muestra la silueta de un automóvil sobre dos líneas curvas entrecruzadas.",
    "visualKind": "sign"
  },
  {
    "id": "cb-c07-lluv-2",
    "conceptId": "C07-lluvia",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "Sientes que el vehículo empieza a flotar sobre agua acumulada en la calzada (aquaplaning). ¿Qué debes hacer?",
    "options": [
      "Frenar a fondo y girar fuerte el volante.",
      "Soltar suavemente el acelerador.",
      "Acelerar para atravesar rápido el charco.",
      "Aplicar el freno de mano."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Soltar el acelerador permite que las ruedas recuperen contacto gradual con el asfalto sin desestabilizar el auto.",
    "commonError": "Frenar de golpe o dar un volantazo durante el hidroplaneo.",
    "manualPage": 121,
    "section": "Lluvia y calzada mojada",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-lluv-3",
    "conceptId": "C07-lluvia",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "predict",
    "prompt": "¿Por qué el pavimento suele estar especialmente resbaladizo con las primeras gotas de lluvia tras días secos?",
    "options": [
      "Porque los neumáticos se endurecen con la primera gota.",
      "Porque el asfalto se congela al instante.",
      "Porque el agua se mezcla con aceite.",
      "Porque la lluvia fuerte limpia menos que la llovizna."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Al inicio de la lluvia la suciedad acumulada aún no se lava y vuelve muy resbaladiza la superficie.",
    "commonError": "Confiar en la adherencia cuando apenas comienza a lloviznar.",
    "manualPage": 121,
    "section": "Lluvia y calzada mojada",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-lluv-4",
    "conceptId": "C07-lluvia",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "Después de atravesar inevitablemente un tramo con agua acumulada que mojó los frenos, ¿qué debes comprobar?",
    "options": [
      "Acelerar al máximo para evaporar el agua.",
      "Usar solo el freno de mano por el resto del viaje.",
      "Apagar el motor mientras avanzas.",
      "Probar suavemente los frenos a baja velocidad."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Los frenos mojados pierden eficacia temporalmente; conviene verificarlos y secarlos con presiones suaves.",
    "commonError": "Seguir a alta velocidad tras pasar un charco sin probar frenos.",
    "manualPage": 122,
    "section": "Lluvia y calzada mojada",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-niev-1",
    "conceptId": "C07-nieve-hielo",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "recall",
    "prompt": "En días fríos y húmedos, ¿qué sectores de la vía tienden a congelarse primero y descongelarse más tarde?",
    "options": [
      "Sectores sombreados.",
      "Avenidas céntricas con mucho tránsito.",
      "Estacionamientos al sol.",
      "Rotondas urbanas iluminadas."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Las zonas sin sol y puentes pierden calor más rápido y mantienen placas de hielo ocultas.",
    "commonError": "Asumir que todo el camino está despejado porque los tramos al sol están secos.",
    "manualPage": 124,
    "section": "Hielo y nieve",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-niev-2",
    "conceptId": "C07-nieve-hielo",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "compare",
    "prompt": "¿Cómo debes conducir sobre nieve o hielo en comparación con pavimento seco respecto a las marchas y movimientos?",
    "options": [
      "Usar siempre 1ª a altas revoluciones y frenar de golpe.",
      "Usar la marcha más alta posible sin forzar el motor.",
      "Aumentar la velocidad para cruzar rápido.",
      "Bajar la presión a la mitad en autopista."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Una marcha más alta reduce el torque brusco en las ruedas motrices y evita que patinen.",
    "commonError": "Acelerar o frenar bruscamente sobre nieve o hielo.",
    "manualPage": 123,
    "section": "Hielo y nieve",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-niev-3",
    "conceptId": "C07-nieve-hielo",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "predict",
    "prompt": "¿Qué señal del vehículo puede advertir que estás circulando sobre «hielo negro» en una ruta fría?",
    "options": [
      "Las luces bajas cambian a color amarillo.",
      "El motor sube de temperatura al máximo.",
      "La dirección se siente repentinamente muy liviana y disminuye el ruido de rodadura de los neumáticos.",
      "Aumenta el ruido del escape."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Sobre hielo la fricción cae de golpe, haciendo sentir el volante anormalmente suelto y silencioso.",
    "commonError": "No reconocer la pérdida súbita de resistencia en el volante.",
    "manualPage": 124,
    "section": "Hielo y nieve",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-niev-4",
    "conceptId": "C07-nieve-hielo",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "En camino con hielo las ruedas traseras comienzan a patinar hacia la derecha (derrape). ¿Qué debes hacer?",
    "options": [
      "Frenar a fondo sin soltar el pedal.",
      "Tirar del freno de mano.",
      "Girar rápido hacia el lado contrario.",
      "Dejar de acelerar y girar suavemente el volante hacia el mismo lado al que patina la cola."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Contravolantear suavemente hacia el lado del derrape sin frenazos ayuda a realinear la trayectoria.",
    "commonError": "Frenar bruscamente cuando el vehículo empieza a patinar.",
    "manualPage": 124,
    "section": "Hielo y nieve",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-nieb-1",
    "conceptId": "C07-niebla",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "misconception",
    "prompt": "Al entrar en un banco de niebla densa, ¿por qué debes usar luces bajas (y neblineros si tienes) en vez de luces altas?",
    "options": [
      "Porque las luces altas rebotan en las gotitas de niebla.",
      "Porque las luces altas están prohibidas en carreteras.",
      "Porque las luces bajas tienen mayor alcance en despejado.",
      "Porque las luces altas derriten la niebla."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Las gotas suspendidas reflejan el haz alto hacia tus ojos, empeorando aún más la visibilidad.",
    "commonError": "Encender luces altas creyendo que alumbran más lejos en niebla.",
    "manualPage": 125,
    "section": "Conducción con neblina",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-nieb-2",
    "conceptId": "C07-niebla",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "scenario",
    "prompt": "Conduces con neblina espesa y apenas ves las líneas del pavimento. ¿Qué estrategia es segura?",
    "options": [
      "Aumentar la velocidad para salir pronto del banco de niebla.",
      "Reducir la velocidad.",
      "Pegarte a las luces traseras del auto que va adelante.",
      "Apagar las luces para ver mejor."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Bajar la velocidad te permite detenerte dentro de tu campo visible; pegarte al auto delantero provoca choques en cadena.",
    "commonError": "Usar al vehículo delantero como guía a corta distancia.",
    "manualPage": 125,
    "section": "Conducción con neblina",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-nieb-3",
    "conceptId": "C07-niebla",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "compare",
    "prompt": "¿Qué diferencia clave existe entre conducir de noche despejada y conducir con niebla densa?",
    "options": [
      "Con niebla puedes ir a velocidad máxima de autopista.",
      "De noche nunca se usan luces bajas; con niebla sí.",
      "De noche despejada las luces altas ayudan sin tránsito de frente.",
      "No existe diferencia en el uso de luces."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "En oscuridad limpia la luz alta amplía alcance; en niebla el reflejo de las partículas obliga a usar luz baja.",
    "commonError": "Aplicar la misma estrategia lumínica de noche despejada en niebla.",
    "manualPage": 125,
    "section": "Conducción con neblina",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-nieb-4",
    "conceptId": "C07-niebla",
    "lessonId": "ch7-l2",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "predict",
    "prompt": "Si la visibilidad por niebla cae casi a cero y debes detenerte por completo, ¿qué debes evitar?",
    "options": [
      "Esperar a que mejore la visibilidad.",
      "Orillarte lo más lejos posible fuera de la calzada con luces de emergencia.",
      "Mantener encendidas las luces de posición y emergencia.",
      "Detenerte sobre la calzada de circulación."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Quedar detenido sobre la calzada en niebla densa expone gravemente a colisiones por alcance.",
    "commonError": "Detenerse en la pista de circulación en medio de la niebla.",
    "manualPage": 125,
    "section": "Conducción con neblina",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-prep-1",
    "conceptId": "C08-preparacion",
    "lessonId": "ch8-l2",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "recall",
    "prompt": "Según el manual de conducción eficiente, ¿en cuánto puede incrementarse el consumo de combustible en carretera por llevar un portaequipajes o bultos en el techo?",
    "options": [
      "Por sobre un 20%.",
      "Alrededor de un 2%.",
      "Menos de un 1%.",
      "Solo cuando llueve."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La resistencia aerodinámica extra de bultos en el techo puede elevar el consumo sobre un 20% en carretera.",
    "commonError": "Dejar barras o portaequipajes instalados sin usarlos.",
    "manualPage": 129,
    "section": "Conducción eficiente",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-prep-2",
    "conceptId": "C08-preparacion",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "scenario",
    "prompt": "Vas a realizar un viaje urbano por un sector que no conoces bien. ¿Qué medida previa favorece la conducción eficiente?",
    "options": [
      "Salir sin revisar el recorrido y dar vueltas buscando.",
      "Planificar la ruta con anticipación.",
      "Cargar el maletero con objetos innecesarios.",
      "Calentar el motor detenido 15 minutos antes de salir."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Planificar la ruta evita desvíos, frenadas repetidas y kilómetros innecesarios.",
    "commonError": "Dar rodeos improvisados o dejar carga inútil en el maletero.",
    "manualPage": 128,
    "section": "Planificación del viaje",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-prep-3",
    "conceptId": "C08-preparacion",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "misconception",
    "prompt": "Al encender un vehículo moderno con inyección electrónica, ¿qué recomienda la conducción eficiente?",
    "options": [
      "Dejarlo regulando 10 minutos detenido antes de avanzar.",
      "Acelerar a fondo en neutro para calentar el escape.",
      "Iniciar la marcha suavemente poco después de encender.",
      "Encender el aire acondicionado al máximo al instante."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Los motores modernos alcanzan temperatura óptima circulando suave, no regulando largos minutos detenidos.",
    "commonError": "Calentar el motor detenido por costumbre antigua.",
    "manualPage": 130,
    "section": "Encendido del motor",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-prep-4",
    "conceptId": "C08-preparacion",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "compare",
    "prompt": "En carretera a alta velocidad, ¿qué opción suele generar menor resistencia aerodinámica y menor consumo?",
    "options": [
      "Circular con todas las ventanas completamente abiertas.",
      "Llevar bultos amarrados al capó.",
      "Abrir el techo corredizo y las cuatro ventanas.",
      "Circular con ventanas cerradas y ventilación moderada."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "A alta velocidad, las ventanas abiertas aumentan notablemente el arrastre aerodinámico del vehículo.",
    "commonError": "Bajar todas las ventanas en autopista pensando que siempre ahorra más.",
    "manualPage": 129,
    "section": "Aerodinámica",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-mant-1",
    "conceptId": "C08-mantenimiento",
    "lessonId": "ch8-l2",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "recall",
    "prompt": "¿En cuánto se estima que puede aumentar el consumo de combustible cuando los neumáticos circulan con 5 PSI menos de la presión recomendada?",
    "options": [
      "Aproximadamente un 3%.",
      "Aproximadamente un 25%.",
      "No afecta al consumo.",
      "Disminuye un 5%."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Circular con baja presión incrementa la resistencia al rodamiento y eleva el consumo alrededor de un 3%.",
    "commonError": "Descuidar revisiones periódicas de presión.",
    "manualPage": 129,
    "section": "Mantenimiento preventivo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-mant-2",
    "conceptId": "C08-mantenimiento",
    "lessonId": "ch8-l2",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "recall",
    "prompt": "Además de antes de iniciar un viaje largo, ¿con qué frecuencia mínima recomienda el manual revisar la presión de los neumáticos?",
    "options": [
      "Una vez cada seis meses.",
      "Cada dos semanas.",
      "Solo en la revisión técnica anual.",
      "Cada 20.000 kilómetros."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El manual sugiere controlar la presión cada dos semanas (y antes de viajes largos), siempre con neumáticos en frío.",
    "commonError": "Esperar a notar el neumático visualmente desinflado.",
    "manualPage": 129,
    "section": "Mantenimiento preventivo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-mant-3",
    "conceptId": "C08-mantenimiento",
    "lessonId": "ch8-l2",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "predict",
    "prompt": "¿Qué consecuencia tiene circular con el filtro de aire del motor muy sucio u obstruido?",
    "options": [
      "Reduce las emisiones contaminantes.",
      "Mejora la potencia en subidas.",
      "Aumenta el consumo de combustible al dificultar la mezcla adecuada de aire.",
      "Alarga la duración de las bujías."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Un filtro tapado restringe el ingreso de aire limpio y deteriora la eficiencia de la combustión.",
    "commonError": "Postergar el cambio de filtro de aire y aceite.",
    "manualPage": 130,
    "section": "Mantenimiento preventivo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-mant-4",
    "conceptId": "C08-mantenimiento",
    "lessonId": "ch8-l2",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "compare",
    "prompt": "¿Qué beneficio doble entrega cumplir las pautas de mantenimiento preventivo (aceite, filtros, alineación, neumáticos)?",
    "options": [
      "Elimina la necesidad de usar frenos.",
      "Solo mejora el brillo de la carrocería.",
      "Permite ignorar los límites de velocidad.",
      "Reduce el consumo/emisiones."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El mantenimiento oportuno cuida el bolsillo, el medioambiente y la seguridad mecánica.",
    "commonError": "Ver la mantención solo como gasto estético.",
    "manualPage": 130,
    "section": "Mantenimiento preventivo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-suav-1",
    "conceptId": "C08-suavidad",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "scenario",
    "prompt": "Ves que el semáforo a 150 metros acaba de cambiar a rojo. ¿Qué práctica de conducción eficiente corresponde?",
    "options": [
      "Soltar el acelerador.",
      "Seguir acelerando hasta llegar a 20 metros y frenar fuerte.",
      "Poner neutro de inmediato y acelerar suave.",
      "Cambiar a luz alta."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "En vehículos con inyección, desacelerar con marcha engranada corta el paso de combustible y aprovecha el freno motor.",
    "commonError": "Acelerar hasta el último metro antes de un semáforo en rojo.",
    "manualPage": 132,
    "section": "Técnicas de conducción eficiente",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-suav-2",
    "conceptId": "C08-suavidad",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "predict",
    "prompt": "Mantener una distancia amplia con el vehículo de adelante en ciudad, ¿cómo contribuye a ahorrar combustible?",
    "options": [
      "Obliga a usar marchas más bajas todo el tiempo.",
      "Permite anticipar frenadas sin acelerar.",
      "Desactiva el sistema de refrigeración.",
      "No influye en el consumo urbano."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "La anticipación evita detenciones y aceleraciones innecesarias, que son las que más combustible gastan.",
    "commonError": "Conducir pegado al auto delantero frenando constantemente.",
    "manualPage": 132,
    "section": "Técnicas de conducción eficiente",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-suav-3",
    "conceptId": "C08-suavidad",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "recall",
    "prompt": "Si vas a permanecer detenido por más de un minuto en un lugar seguro fuera de la congestión activa (como esperar a alguien), ¿qué conviene hacer?",
    "options": [
      "Mantener el motor encendido acelerando suavemente.",
      "Encender las luces altas.",
      "Apagar el motor para evitar consumo.",
      "Pisar el embrague todo el tiempo."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Apagar el motor en esperas prolongadas ahorra combustible y reduce contaminación.",
    "commonError": "Dejar el motor en ralentí durante esperas largas.",
    "manualPage": 133,
    "section": "Técnicas de conducción eficiente",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-suav-4",
    "conceptId": "C08-suavidad",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "compare",
    "prompt": "¿Qué diferencia hay entre acelerar suave y progresivamente versus acelerar a fondo al partir?",
    "options": [
      "Acelerar suave daña la caja de cambios.",
      "Acelerar a fondo ahorra más combustible.",
      "No hay diferencia en consumo si el destino es cercano.",
      "Acelerar progresivo reduce el consumo."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Los acelerones bruscos disparan el consumo instantáneo y desgastan transmisión y neumáticos.",
    "commonError": "Confundir eficiencia con arranques bruscos.",
    "manualPage": 131,
    "section": "Técnicas de conducción eficiente",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-marc-1",
    "conceptId": "C08-marchas",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "recall",
    "prompt": "En conducción eficiente con caja manual, ¿cuál es el principio general para pasar a marchas más altas?",
    "options": [
      "Pasar a marchas altas temprano evitando forzar el motor.",
      "Llevar siempre el motor al límite rojo de revoluciones.",
      "Circular siempre en segunda marcha en ciudad.",
      "Saltarse todas las marchas y partir en quinta."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Pasar a marchas más altas oportunamente mantiene bajas las revoluciones y reduce el consumo.",
    "commonError": "Mantener marchas bajas innecesariamente a velocidad constante.",
    "manualPage": 131,
    "section": "Uso de las marchas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-marc-2",
    "conceptId": "C08-marchas",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "misconception",
    "prompt": "En una situación donde ahorrar combustible entra en conflicto con una maniobra de seguridad (como adelantar rápido o retener en bajada), ¿qué prevalece?",
    "options": [
      "Siempre la eficiencia de combustible.",
      "Siempre la seguridad sobre el ahorro.",
      "Depende del precio de la bencina.",
      "Ir en neutro para equilibrar ambos."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El manual destaca que los principios de seguridad siempre tienen prioridad por sobre la conducción eficiente.",
    "commonError": "Sacrificar retención de motor o visibilidad por ahorrar combustible.",
    "manualPage": 133,
    "section": "Seguridad y eficiencia",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-marc-3",
    "conceptId": "C08-marchas",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "scenario",
    "prompt": "Subes una cuesta empinada con el vehículo cargado. ¿Qué criterio de marchas aplica correctamente?",
    "options": [
      "Mantener quinta marcha aunque el motor tiemble y pierda fuerza.",
      "Poner neutro en la mitad de la subida.",
      "Reducir a una marcha más baja.",
      "Apagar el motor unos segundos."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Forzar el motor en marcha muy alta en subida aumenta el esfuerzo mecánico y el consumo; bajar una marcha da control.",
    "commonError": "Forzar marchas altas en pendientes pronunciadas.",
    "manualPage": 131,
    "section": "Uso de las marchas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c08-marc-4",
    "conceptId": "C08-marchas",
    "lessonId": "ch8-l1",
    "chapter": 8,
    "topic": "conduccion-eficiente",
    "taskType": "predict",
    "prompt": "En un vehículo con caja automática, ¿qué ocurre si pisas el acelerador bruscamente hasta el fondo?",
    "options": [
      "La caja mantiene la marcha más alta y ahorra combustible.",
      "Se activa el modo estacionamiento.",
      "El motor se apaga por seguridad.",
      "La transmisión reduce a una marcha inferior."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La presión brusca activa el rebaje de marcha (kick-down), aumentando consumo; acelerar suave permite cambios tempranos.",
    "commonError": "Pisar el acelerador de golpe en caja automática.",
    "manualPage": 131,
    "section": "Uso de las marchas",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-sin-1",
    "conceptId": "C09-siniestro",
    "lessonId": "ch9-l1",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "recall",
    "prompt": "En la secuencia de atención XABCDE ante un siniestro con lesionados, ¿qué significa la letra «X» al inicio?",
    "options": [
      "Control de hemorragias graves o exanguinantes.",
      "Evaluación neurológica.",
      "Apertura de vía aérea.",
      "Traslado inmediato en auto particular."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La «X» prioriza detener hemorragias severas que amenazan la vida de inmediato.",
    "commonError": "Confundir el orden inicial de XABCDE.",
    "manualPage": 137,
    "section": "Comportamiento en caso de siniestro",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-sin-2",
    "conceptId": "C09-siniestro",
    "lessonId": "ch9-l1",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "scenario",
    "prompt": "Presencias un choque con personas heridas en carretera. ¿Cuál es el primer paso antes de acercarte a ayudar?",
    "options": [
      "Correr sin mirar a la pista contraria.",
      "Proteger la escena: estacionar seguro.",
      "Retirar de inmediato el casco a un motociclista.",
      "Dar agua a los heridos."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "La regla Proteger–Avisar–Socorrer exige asegurar primero la escena para evitar nuevos atropellos o colisiones.",
    "commonError": "Intentar ayudar sin señalizar el lugar ni usar chaleco reflectante.",
    "manualPage": 136,
    "section": "Comportamiento en caso de siniestro",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-sin-3",
    "conceptId": "C09-siniestro",
    "lessonId": "ch9-l1",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "misconception",
    "prompt": "Si un motociclista cayó en un siniestro y está consciente o inconsciente, ¿debes quitarle el casco?",
    "options": [
      "Sí, siempre de inmediato.",
      "Sí, para darle líquido.",
      "No, salvo que sea estrictamente necesario por riesgo vital y con técnica especializada.",
      "Solo si hace calor."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Retirar el casco sin técnica puede causar daños irreversibles en la columna cervical.",
    "commonError": "Quitar el casco por reflejo a un accidentado.",
    "manualPage": 137,
    "section": "Comportamiento en caso de siniestro",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-sin-4",
    "conceptId": "C09-siniestro",
    "lessonId": "ch9-l1",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "scenario",
    "prompt": "Si participas en un siniestro donde hay personas lesionadas o fallecidas, ¿qué obligación legal tienes?",
    "options": [
      "Irte rápido si tu auto aún funciona.",
      "Solo dejar tu teléfono en un papel.",
      "Mover los vehículos antes de avisar aunque haya heridos.",
      "Detener la marcha, prestar ayuda posible."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La ley exige detenerse, prestar ayuda y avisar a la autoridad; huir del lugar constituye un delito grave.",
    "commonError": "Abandonar el lugar tras un siniestro con lesionados.",
    "manualPage": 138,
    "section": "Comportamiento en caso de siniestro",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-doc-1",
    "conceptId": "C09-documentos",
    "lessonId": "ch9-l2",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "recall",
    "prompt": "En el caso de vehículos nuevos, ¿qué acredita el Certificado de Homologación Individual?",
    "options": [
      "Que el modelo cumple las normas técnicas.",
      "Que el conductor aprobó su examen práctico.",
      "El pago del seguro obligatorio SOAP.",
      "El permiso de circulación municipal."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "La homologación certifica el cumplimiento técnico y ambiental de fábrica para modelos nuevos.",
    "commonError": "Confundir homologación con permiso de circulación o SOAP.",
    "manualPage": 140,
    "section": "Documentación del vehículo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-doc-2",
    "conceptId": "C09-documentos",
    "lessonId": "ch9-l2",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "compare",
    "prompt": "¿Qué cubre específicamente el Seguro Obligatorio de Accidentes Personales (SOAP) frente a un seguro automotriz voluntario?",
    "options": [
      "El SOAP cubre únicamente rayaduras y choques de latas.",
      "El SOAP cubre muerte.",
      "El SOAP reemplaza al permiso de circulación.",
      "Ambos cubren exactamente los mismos daños materiales."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El SOAP protege a las personas (conductor, pasajeros y terceros lesionados); los daños materiales requieren seguro voluntario.",
    "commonError": "Creer que el SOAP paga el arreglo del vehículo.",
    "manualPage": 140,
    "section": "Documentación del vehículo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-doc-3",
    "conceptId": "C09-documentos",
    "lessonId": "ch9-l2",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "recall",
    "prompt": "¿Qué documentos obligatorios debes portar o mantener vigentes para circular legalmente en un automóvil?",
    "options": [
      "Únicamente el manual del fabricante.",
      "Solo licencia y cédula de identidad.",
      "Licencia vigente, padrón/inscripción, permiso de circulación, revisión técnica y SOAP.",
      "Solo el certificado de lavado."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La fiscalización exige licencia vigente y los documentos al día del vehículo (inscripción, permiso, revisión técnica y SOAP).",
    "commonError": "Circular sin alguno de los documentos obligatorios.",
    "manualPage": 139,
    "section": "Documentación del vehículo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-doc-4",
    "conceptId": "C09-documentos",
    "lessonId": "ch9-l2",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "predict",
    "prompt": "¿Qué verifica periódicamente la Revisión Técnica de un vehículo?",
    "options": [
      "La vigencia del carné de identidad.",
      "La antigüedad de la licencia del dueño.",
      "El historial de multas impagas en autopistas.",
      "Las condiciones mecánicas de seguridad."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La revisión técnica inspecciona frenos, dirección, luces, neumáticos, estructura y gases contaminantes.",
    "commonError": "Confundir revisión técnica con permiso de circulación.",
    "manualPage": 140,
    "section": "Documentación del vehículo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-lic-3",
    "conceptId": "C09-licencia",
    "lessonId": "ch9-l2",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "scenario",
    "prompt": "Tu licencia indica restricción obligatoria de usar lentes ópticos al conducir. ¿Qué ocurre si manejas sin ellos?",
    "options": [
      "No pasa nada si ves bien de lejos.",
      "Solo aplica en viajes nocturnos.",
      "Cometes una infracción por incumplir una restricción médica de tu licencia.",
      "Puedes reemplazarlos por lentes de sol sin aumento."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Las restricciones anotadas en la licencia son obligatorias mientras conduces.",
    "commonError": "Ignorar la restricción de lentes anotada en la licencia.",
    "manualPage": 168,
    "section": "Obtención de licencia",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-fall-1",
    "conceptId": "C09-falla-vehiculo",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "scenario",
    "prompt": "Mientras desciendes una cuesta notas que el pedal de freno se va al fondo sin frenar (vehículo sin ABS o falla hidráulica). ¿Qué acción te ayuda a detenerte?",
    "options": [
      "Bombear el pedal, reducir a marchas bajas.",
      "Apagar el motor de inmediato sacando la llave.",
      "Poner neutro y acelerar.",
      "Abrir la puerta para frenar con el pie."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Reducir marchas gradualmente aprovecha la retención del motor; el freno de mano debe dosificarse para no bloquear ruedas.",
    "commonError": "Apagar el motor y bloquear la dirección.",
    "manualPage": 145,
    "section": "Fallas del vehículo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-fall-2",
    "conceptId": "C09-falla-vehiculo",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "scenario",
    "prompt": "Sufres un reventón repentino de un neumático mientras circulas por carretera. ¿Qué debes hacer?",
    "options": [
      "Frenar a fondo de inmediato y girar rápido hacia la berma.",
      "Sujetar firme el volante en línea recta.",
      "Poner marcha atrás.",
      "Acelerar para compensar el desvío."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Frenar bruscamente tras un reventón hace perder el control; mantener firme el volante y desacelerar suave estabiliza el auto.",
    "commonError": "Clavar los frenos tras un reventón.",
    "manualPage": 145,
    "section": "Fallas del vehículo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-fall-3",
    "conceptId": "C09-falla-vehiculo",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "predict",
    "prompt": "Si se levanta sorpresivamente la tapa del capó mientras avanzas y te bloquea la visión frontal, ¿qué debes hacer?",
    "options": [
      "Frenar de golpe en medio de la pista sin mirar.",
      "Acelerar para que el viento la baje.",
      "Encender luces de emergencia.",
      "Soltar el volante para intentar cerrarla desde dentro."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Mantener la calma, señalizar y mirar por los costados permite detenerse en la berma sin provocar choque por alcance.",
    "commonError": "Frenar bruscamente sin señalizar cuando se abre el capó.",
    "manualPage": 145,
    "section": "Fallas del vehículo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-fall-4",
    "conceptId": "C09-falla-vehiculo",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "misconception",
    "prompt": "¿Por qué nunca debes girar la llave para apagar el motor y sacarla mientras el vehículo aún rueda?",
    "options": [
      "Porque se encienden los neblineros.",
      "Porque se borra el odómetro.",
      "Porque sube la presión de los neumáticos.",
      "Porque puede trabarse el bloqueo del volante y perderías asistencia de dirección y frenos."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Apagar y sacar la llave traba el volante y deja sin asistencia al servofreno y dirección.",
    "commonError": "Cortar el contacto en movimiento ante una emergencia.",
    "manualPage": 145,
    "section": "Fallas del vehículo",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-med-1",
    "conceptId": "C09-medioambiente",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "recall",
    "prompt": "¿Qué componente del sistema de escape reduce gases nocivos como monóxido de carbono, hidrocarburos y óxidos de nitrógeno?",
    "options": [
      "El convertidor catalítico.",
      "El silenciador trasero.",
      "El radiador.",
      "El alternador."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "El convertidor catalítico transforma gases tóxicos de la combustión en compuestos menos nocivos.",
    "commonError": "Confundir silenciador (ruido) con convertidor catalítico (emisiones).",
    "manualPage": 146,
    "section": "Medioambiente",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-med-2",
    "conceptId": "C09-medioambiente",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "predict",
    "prompt": "Si por el tubo de escape sale humo negro espeso de forma continua, ¿qué indica generalmente?",
    "options": [
      "Vapor de agua normal en mañana fría.",
      "Combustión incompleta o exceso de combustible.",
      "Batería nueva.",
      "Neumáticos con exceso de aire."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "El humo negro revela exceso de combustible no quemado; el humo azulado suele indicar quema de aceite.",
    "commonError": "Confundir vapor blanco frío con humo negro de mala combustión.",
    "manualPage": 146,
    "section": "Medioambiente",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-med-3",
    "conceptId": "C09-medioambiente",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "scenario",
    "prompt": "¿Qué hábito cotidiano reduce directamente la contaminación acústica y atmosférica en ciudad?",
    "options": [
      "Acelerar en vacío antes de apagar el motor.",
      "Retirar el convertidor catalítico.",
      "Conducir con suavidad.",
      "Usar bocina en congestiones."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La conducción eficiente y el buen estado mecánico disminuyen emisiones y ruido urbano.",
    "commonError": "Acelerar en vacío o usar innecesariamente la bocina.",
    "manualPage": 146,
    "section": "Medioambiente",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-med-4",
    "conceptId": "C09-medioambiente",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "compare",
    "prompt": "¿Qué diferencia existe entre el humo blanco leve al encender en mañana fría y el humo azul constante?",
    "options": [
      "No existe diferencia.",
      "Ambos indican falta de combustible.",
      "El azul es vapor normal y el blanco es falla grave siempre.",
      "El blanco leve suele ser vapor de agua al calentar."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El vapor matinal desaparece al calentar; el humo azulado constante advierte desgaste interno con consumo de aceite.",
    "commonError": "Ignorar humo azul continuo del escape.",
    "manualPage": 146,
    "section": "Medioambiente",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-elec-1",
    "conceptId": "C09-electromovilidad",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "recall",
    "prompt": "En un vehículo eléctrico, ¿qué función cumple el «frenado regenerativo»?",
    "options": [
      "Recupera energía cinética al desacelerar.",
      "Desactiva los frenos hidráulicos por completo.",
      "Aumenta la temperatura del escape.",
      "Consume más energía en bajadas."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Al soltar el acelerador o frenar suave, el motor eléctrico actúa como generador y devuelve energía a la batería.",
    "commonError": "Creer que el frenado regenerativo gasta batería.",
    "manualPage": 148,
    "section": "Electromovilidad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-elec-2",
    "conceptId": "C09-electromovilidad",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "predict",
    "prompt": "Debido al funcionamiento silencioso de los vehículos eléctricos a baja velocidad, ¿qué riesgo específico debes anticipar en ciudad?",
    "options": [
      "Tienen menor respuesta al acelerar desde cero.",
      "Peatones y ciclistas pueden no escuchar que el vehículo se acerca.",
      "No pueden usar luces bajas de día.",
      "Generan más humo en túneles."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "A baja velocidad no emiten ruido de motor térmico, por lo que peatones y personas con discapacidad visual pueden no percibirlos.",
    "commonError": "Asumir que los peatones te escuchan acercarte en un auto eléctrico.",
    "manualPage": 148,
    "section": "Electromovilidad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-elec-3",
    "conceptId": "C09-electromovilidad",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "compare",
    "prompt": "¿Qué diferencia principal existe en las emisiones de tubo de escape entre un vehículo 100% eléctrico y uno híbrido convencional?",
    "options": [
      "El híbrido no tiene batería.",
      "Ambos queman gasolina continuamente.",
      "El 100% eléctrico no tiene emisiones directas por tubo de escape.",
      "El eléctrico requiere cambios de aceite de motor térmico."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "Los vehículos 100% eléctricos funcionan solo con energía eléctrica almacenada, sin combustión ni tubo de escape.",
    "commonError": "Confundir vehículo híbrido con 100% eléctrico.",
    "manualPage": 148,
    "section": "Electromovilidad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-elec-4",
    "conceptId": "C09-electromovilidad",
    "lessonId": "ch9-l4",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "scenario",
    "prompt": "Al conducir un vehículo eléctrico en pendiente descendente prolongada, ¿qué ventaja aporta la regeneración?",
    "options": [
      "Impide frenar con el pedal.",
      "Obliga a apagar el tablero.",
      "Desconecta la dirección.",
      "Ayuda a retener el vehículo reduciendo el desgaste de pastillas de freno mientras recarga energía."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "La retención regenerativa asiste en descensos suaves y preserva los frenos convencionales.",
    "commonError": "Desconocer cómo actúa la retención al soltar el acelerador.",
    "manualPage": 148,
    "section": "Electromovilidad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c02-neum-2",
    "conceptId": "C02-neumaticos",
    "lessonId": "ch2-l2",
    "chapter": 2,
    "topic": "principios-conduccion",
    "taskType": "scenario",
    "prompt": "Según el manual, ¿por debajo de qué profundidad de los surcos empeora la fricción del neumático con el pavimento mojado?",
    "options": [
      "1,0 mm",
      "1,6 mm",
      "2,5 mm",
      "3,0 mm"
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Bajo 1,6 mm empeora la fricción sobre pavimento mojado. La profundidad mínima aconsejada por el manual es de 3 mm.",
    "commonError": "Confundir el umbral de deterioro descrito con la profundidad aconsejada.",
    "manualPage": 18,
    "section": "Los neumáticos",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c04-alc-1",
    "conceptId": "C04-alcohol",
    "lessonId": "ch4-l2",
    "chapter": 4,
    "topic": "persona-transito",
    "taskType": "recall",
    "prompt": "Según la Ley Tolerancia Cero citada en el manual, ¿cuál es la suspensión de licencia en una primera infracción bajo la influencia del alcohol sin causar daños ni lesiones?",
    "options": [
      "3 meses.",
      "1 mes.",
      "6 meses.",
      "2 años."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": true,
    "explanation": "En la primera infracción bajo la influencia del alcohol, sin daños ni lesiones, la suspensión es de tres meses. La tabla distingue este caso del estado de ebriedad.",
    "commonError": "Confundir los 3 meses (sin daños) con 6 meses o penas de estado de ebriedad.",
    "manualPage": 50,
    "section": "Sobre el alcohol en la conducción",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c05-sri-1",
    "conceptId": "C05-retencion-infantil",
    "lessonId": "ch5-l3",
    "chapter": 5,
    "topic": "usuarios-vulnerables",
    "taskType": "recall",
    "prompt": "Una niña ya cumple los requisitos para usar el cinturón del vehículo sin alzador. ¿Dónde debe quedar la banda inferior?",
    "options": [
      "Cruzando horizontalmente por la mitad del abdomen.",
      "Bien ajustada sobre la parte superior de los muslos.",
      "Apoyada en la zona baja del pecho, bajo las costillas.",
      "Por detrás de la espalda si el asiento es muy alto."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": true,
    "explanation": "La banda inferior debe quedar bien ajustada sobre la parte superior de los muslos y nunca sobre el abdomen, para evitar lesiones internas.",
    "commonError": "Permitir que la banda pélvica quede sobre el abdomen.",
    "manualPage": 74,
    "section": "Niñas y niños en el automóvil",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-vel-1",
    "conceptId": "C06-velocidad",
    "lessonId": "ch6-l4",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "En una zona de escuela durante la entrada o salida de clases, sin otra restricción más baja, ¿cuál es el máximo permitido?",
    "options": [
      "No más de 20 km/h.",
      "No más de 40 km/h.",
      "No más de 30 km/h.",
      "No más de 50 km/h."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": true,
    "explanation": "El manual indica reducir a no más de 30 km/h frente a establecimientos educacionales en horarios de entrada y salida.",
    "commonError": "Circular a 50 km/h en zona escolar activa.",
    "manualPage": 97,
    "section": "La velocidad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c06-vel-3",
    "conceptId": "C06-velocidad",
    "lessonId": "ch6-l4",
    "chapter": 6,
    "topic": "normas-circulacion",
    "taskType": "recall",
    "prompt": "Según la norma general vigente indicada en el manual, ¿cuál es el límite máximo de velocidad en zonas urbanas para vehículos livianos si no hay otra señal?",
    "options": [
      "40 km/h.",
      "60 km/h.",
      "50 km/h.",
      "70 km/h."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": true,
    "explanation": "El límite máximo general urbano para vehículos livianos es de 50 km/h.",
    "commonError": "Aplicar el antiguo límite de 60 km/h.",
    "manualPage": 96,
    "section": "La velocidad",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c07-rem-1",
    "conceptId": "C07-remolque",
    "lessonId": "ch7-l4",
    "chapter": 7,
    "topic": "circunstancias-especiales",
    "taskType": "recall",
    "prompt": "Según el manual, ¿a partir de qué capacidad de carga es obligatorio que un remolque cuente con frenos propios?",
    "options": [
      "Sobre 750 kg.",
      "Sobre 500 kg.",
      "Desde 350 kg.",
      "Desde 1.500 kg."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Los remolques con capacidad de carga superior a 750 kg deben poseer frenos propios.",
    "commonError": "Llevar remolques sobre 750 kg sin frenos independientes.",
    "manualPage": 115,
    "section": "Conducción con remolque",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-lic-1",
    "conceptId": "C09-licencia",
    "lessonId": "ch9-l2",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "recall",
    "prompt": "En tu primer proceso de obtención de licencia repruebas dos veces el mismo examen. Tras esta primera denegación, ¿qué ocurre?",
    "options": [
      "Se deniega la licencia y debes esperar 30 días hábiles para iniciar un nuevo proceso.",
      "Puedes repetir el mismo examen al día siguiente sin iniciar un nuevo trámite.",
      "Quedas inhabilitado de forma permanente para volver a postular a Clase B.",
      "Obtienes una licencia provisoria mientras esperas la tercera oportunidad."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Tras la primera denegación debes esperar 30 días hábiles para iniciar otro proceso. Desde la segunda denegación, la espera es de seis meses.",
    "commonError": "Confundir el plazo de repetición (25 días hábiles) con el de espera tras la primera denegación (30 días hábiles).",
    "manualPage": 169,
    "section": "Obtención de licencia",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-lic-4",
    "conceptId": "C09-licencia",
    "lessonId": "ch9-l2",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "misconception",
    "prompt": "Si obtienes licencia Clase B a los 17 años de forma excepcional, ¿qué condición rige hasta cumplir 18 años?",
    "options": [
      "Solo puedes circular de día por vías urbanas locales.",
      "Ir con alguien adelante que pueda reemplazarte y tenga licencia habilitante para Clase B desde hace al menos 5 años.",
      "No necesitas autorización de padres ni aprobar curso en escuela.",
      "Puedes trabajar en transporte remunerado de pasajeros si llevas acompañante."
    ],
    "correctIndices": [
      1
    ],
    "doublePoints": false,
    "explanation": "Hasta cumplir 18 años debes conducir acompañado en el asiento delantero por una persona en condiciones de sustituirte, con licencia que habilite Clase B de al menos 5 años de antigüedad.",
    "commonError": "Conducir solo teniendo licencia excepcional de 17 años.",
    "manualPage": 142,
    "section": "Informaciones importantes",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-inf-1",
    "conceptId": "C09-infracciones",
    "lessonId": "ch9-l3",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "recall",
    "prompt": "Según la Ley de Tránsito citada en el manual, ¿cómo se clasifica conducir un vehículo sin la placa patente única grabada en sus vidrios y espejos laterales?",
    "options": [
      "Infracción grave.",
      "Infracción menos grave.",
      "Infracción leve.",
      "Infracción gravísima."
    ],
    "correctIndices": [
      0
    ],
    "doublePoints": false,
    "explanation": "Conducir sin la placa patente única grabada de forma permanente en vidrios y espejos laterales está clasificado como infracción grave.",
    "commonError": "Confundir la falta de grabado con circular sin placa patente física (infracción gravísima).",
    "manualPage": 144,
    "section": "Infracciones y sanciones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-inf-2",
    "conceptId": "C09-infracciones",
    "lessonId": "ch9-l3",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "scenario",
    "prompt": "Estás detenido en un taco o esperando luz roja y tomas el celular con la mano para responder un mensaje. ¿Cometes infracción?",
    "options": [
      "No, porque el vehículo no está en movimiento.",
      "Solo si hay un carabinero fiscalizando cerca.",
      "No, si el mensaje dura menos de cinco segundos.",
      "Sí, porque esperar en luz roja o taco sigue siendo conducción."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "Según la Ley No Chat citada en el manual, está prohibido manipular un celular con la mano incluso al esperar en una luz roja, un taco o una señal PARE.",
    "commonError": "Creer que en luz roja se puede usar el celular sin manos libres.",
    "manualPage": 141,
    "section": "Infracciones y sanciones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-inf-3",
    "conceptId": "C09-infracciones",
    "lessonId": "ch9-l3",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "recall",
    "prompt": "¿Cuál de las siguientes conductas constituye una infracción gravísima en la Ley de Tránsito?",
    "options": [
      "No señalizar antes de efectuar un viraje.",
      "Estacionar en un lugar prohibido fuera de cruce.",
      "No respetar la luz roja de un semáforo o una señal PARE.",
      "Conducir marcha atrás en un tramo permitido."
    ],
    "correctIndices": [
      2
    ],
    "doublePoints": false,
    "explanation": "La lista de infracciones gravísimas incluye no detenerse ante una luz roja o una señal PARE.",
    "commonError": "Subestimar la gravedad de pasar una luz roja o PARE frente a faltas menos graves.",
    "manualPage": 143,
    "section": "Infracciones y sanciones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  },
  {
    "id": "cb-c09-inf-4",
    "conceptId": "C09-infracciones",
    "lessonId": "ch9-l3",
    "chapter": 9,
    "topic": "informaciones-importantes",
    "taskType": "compare",
    "prompt": "Si superas en 35 km/h el límite máximo permitido, ¿cómo se clasifica esa infracción según el manual?",
    "options": [
      "Infracción menos grave.",
      "Infracción grave.",
      "Infracción leve.",
      "Infracción gravísima."
    ],
    "correctIndices": [
      3
    ],
    "doublePoints": false,
    "explanation": "El exceso de 35 km/h está dentro del tramo gravísimo de la tabla del manual.",
    "commonError": "Confundir la velocidad del auto con el exceso sobre el máximo permitido.",
    "manualPage": 143,
    "section": "Infracciones y sanciones",
    "edition": "CONASET Clase B · 27-02-2026",
    "reviewStatus": "reviewed-original",
    "image": null,
    "imageAlt": null,
    "visualKind": null
  }
]

export const CONCEPT_BANK: ReviewedConceptItem[] = RAW_CONCEPT_BANK.map((item) => ({
  ...item,
  source: 'generated',
  multiSelect: false,
  visualKind: (item.visualKind ?? null) as VisualKind | null,
  optionExplanations: null,
  manualExcerpt: null,
}))

export const CONCEPT_COUNTS_BY_TOPIC: Record<TopicSlug, number> = CONCEPT_BANK.reduce(
  (acc, item) => {
    acc[item.topic] = (acc[item.topic] ?? 0) + 1
    return acc
  },
  {
    'siniestros-transito': 0,
    'principios-conduccion': 0,
    'convivencia-vial': 0,
    'persona-transito': 0,
    'usuarios-vulnerables': 0,
    'normas-circulacion': 0,
    'circunstancias-especiales': 0,
    'conduccion-eficiente': 0,
    'informaciones-importantes': 0,
  } as Record<TopicSlug, number>
)
