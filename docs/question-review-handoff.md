# Question Bank Review & Final-Mock Handoff

Verified against the official CONASET *Libro para la Conducción en Chile · Clase B* (`CONASET Clase B · 27-02-2026`, PDF `Libro_para_la_conduccion_en_Chile_Clase_B_27-02-2026.pdf`).

## Summary

- **Released bank:** `239` original questions (`reviewed-original`), covering **60/60** concepts and **31/31** lessons.
- **Double-point items (`doublePoints: true`):** **5** verified items (`cb-c05-sri-2`, `cb-c04-alc-1`, `cb-c05-sri-1`, `cb-c06-vel-1`, `cb-c06-vel-3`), meeting the `>= 3` threshold for `buildOfficialExamQuestions`.
- **Key balance:** `[58, 60, 61, 60]` across option indices `0..3`; longest-option score rate `0.4090` (`<= 0.42`).
- **Flagged exclusion:** `cb-c09-lic-2` remains excluded (see below).

## Double-point items (eligible for final mock / official-format scoring)

| ID | Concept | Citation (Feb 2026 PDF) | Key & Rationale |
|---|---|---|---|
| `cb-c05-sri-2` | `C05-retencion-infantil` | p. 73, *Niñas y niños en el automóvil* | Index `1` — Children under 9 (or `< 135 cm` and `< 33 kg`) must travel in an age/size-appropriate SRI in the rear seat. |
| `cb-c04-alc-1` | `C04-alcohol` | p. 50 (*Sobre el alcohol en la conducción*) & p. 142 | Index `0` (`3 meses.`) — First offense driving under the influence of alcohol (`0,31–0,79 g/l`) without damages/injuries carries 3 months license suspension. |
| `cb-c05-sri-1` | `C05-retencion-infantil` | p. 74, *Niñas y niños en el automóvil* | Index `1` — When transitioning to the vehicle belt without a booster, the lap belt must sit snugly over the upper thighs, never across the abdomen. Distractors balanced to remove longest-option cue. |
| `cb-c06-vel-1` | `C06-velocidad` | p. 97, *La velocidad* | Index `2` (`No más de 30 km/h.`) — Mandatory speed reduction to `<= 30 km/h` outside schools during entry/exit hours. |
| `cb-c06-vel-3` | `C06-velocidad` | p. 96, *La velocidad* | Index `2` (`50 km/h.`) — General urban speed limit for light vehicles unless signed otherwise. |

## Additional verified held-back items promoted (1-point)

| ID | Concept | Citation (Feb 2026 PDF) | Changes & Rationale |
|---|---|---|---|
| `cb-c02-neum-2` | `C02-neumaticos` | p. 18, *Los neumáticos* (corrected from p. 19) | Legal minimum tread depth `1,6 mm` (recommended `3 mm`). |
| `cb-c07-rem-1` | `C07-remolque` | p. 115, *Conducción con remolque* | Trailers over `750 kg` load capacity require independent brakes. |
| `cb-c09-lic-1` | `C09-licencia` | p. 169, *Obtención de licencia* | Clarified exact rule: second failure in a process denies the application and requires waiting `30 días hábiles` to start a new process. |
| `cb-c09-lic-4` | `C09-licencia` | p. 142, *Informaciones importantes* (corrected from p. 168) | Exceptional 17-year-old license requires front-seat accompaniment by a qualified Class B holder (`>= 5` years). Balanced distractor lengths. |
| `cb-c09-inf-1` | `C09-infracciones` | p. 144, *Infracciones y sanciones* | Driving without permanent license plate engraving on glass and side mirrors is a `grave` infraction. |
| `cb-c09-inf-2` | `C09-infracciones` | p. 141, *Infracciones y sanciones* | Holding a phone at a red light or traffic jam still counts as driving under Ley No Chat. |
| `cb-c09-inf-3` | `C09-infracciones` | p. 143, *Infracciones y sanciones* (corrected from p. 141) | Running a red light or `PARE` sign is a `gravísima` infraction; replaced implausible distractors with real minor/less-grave infractions from p. 144. |
| `cb-c09-inf-4` | `C09-infracciones` | p. 143, *Infracciones y sanciones* | Narrowed stem to exact handbook range (`entre 20 y 60 km/h` over the limit = `infracción gravísima`). |

## Flagged exclusions

- **`cb-c09-lic-2` (excluded):** Cited PDF p. 168 for `"Vehículos motorizados de tres o cuatro ruedas"`, which is not stated on p. 168 of the February 2026 CONASET handbook (it comes from Ley de Tránsito Art. 12). Kept out of `concept-bank.ts` pending a primary legal citation or handbook-grounded rewrite.

## Segunda revisión para el simulacro · 15 de diciembre de 2026

Este control posterior prevalece sobre el resumen inicial. Se cotejaron las claves (índices desde cero) con las páginas físicas e impresas de la [edición del 27-02-2026](https://mejoresconductores.conaset.cl/assets/data/pdf/B-ESP/Libro_para_la_conduccion_en_Chile_Clase_B_27-02-2026.pdf), que coinciden en todos estos casos. Una respuesta correcta en el banco general no constituye aprobación para el final.

| ID | Página y clave | Resultado del cotejo |
|---|---|---|
| cb-c05-sri-2 | 73 · 1 | Se especificó automóvil particular. La página incluye los 8 años y dice menor o igual en la referencia de talla. Se retiró la generalización sobre límites. Fuera del final. |
| cb-c04-alc-1 | 50 · 0 | Primera infracción bajo la influencia, sin daño ni lesiones. La tabla da tres meses. La p. 142 no sustenta esta sanción. Se eliminó la conversión a un intervalo redondeado. |
| cb-c05-sri-1 | 74 · 1 | Banda inferior ajustada sobre los muslos. La pregunta presupone que ya procede el cinturón, sin deducirlo de un solo criterio. |
| cb-c06-vel-1 | 97 · 2 | Zona de escuela en horario de entrada o salida, sin máximo inferior. 30 km/h. |
| cb-c06-vel-3 | 96 · 2 | 50 km/h como regla urbana general. Fuera del final para no repetir velocidad. |
| cb-c02-neum-2 | 18 · 1 | La página respalda pérdida de adherencia bajo 1,6 mm y aconseja 3 mm. Se retiró el calificativo legal. |
| cb-c07-rem-1 | 115 · 0 | Capacidad de carga superior a 750 kg. No equivale a carga efectiva ni incluye 750. |
| cb-c09-lic-1 | 169 · 0 | Solo primera denegación, 30 días hábiles. Desde la segunda son seis meses. Se restringió el caso. |
| cb-c09-lic-4 | 142 · 1 | Se precisó la posibilidad de sustituir a quien conduce y la habilitación para Clase B durante al menos cinco años. |
| cb-c09-inf-1 | 143–144 · 0 | El listado de graves continúa en la p. 144 e incluye la falta de grabado permanente. |
| cb-c09-inf-2 | 141 · 3 | Manipular el celular al esperar luz roja o en un taco también está prohibido. |
| cb-c09-inf-3 | 143 · 2 | No detenerse en rojo o ante PARE es gravísimo. Se eliminó la clasificación accesoria de los distractores. |
| cb-c09-inf-4 | 143 · 3 | La tabla solapa tramos en 20. Ahora se pregunta por un exceso inequívoco de 35 km/h. |
| cb-c09-lic-2 | 168 · sin clave | Continúa excluida. La página no define la clase mediante la cantidad de ruedas. |

Contraste normativo para los casos sensibles con la [Ley de Tránsito](https://www.bcn.cl/leychile/navegar?idNorma=1007469&idVersion=2026-10-16), en particular el art. 193 para la suspensión. Revisión editorial asistida, sin certificación jurídica ni aval de CONASET.
