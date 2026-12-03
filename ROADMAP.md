# Neural Atlas · Roadmap de cierre 1.0

## Punto de partida

La candidata 0.4 está en `main`, en el repositorio privado independiente. El SEO Auditor externo pasó 263 pruebas y detectó 24 de 24 fallos esperados en su fixture. El Atlas tiene 14 pruebas reproducibles que abarcan, entre otras cosas, los cruces, el histórico y la importación de una salida real de VICS. Se comprobó el portfolio en el navegador de solo lectura, pero esa inspección no prueba el renderizado de la app Atlas. La API limitada respondió HTTP 422 por tamaño para Google Sites. La evidencia y los límites están en [validación](docs/validacion.md).

## Estado revisado

- **Construido en la 0.2:** interfaz local sin servidor; importación del JSON de la demo y del formato Atlas; tres cruces SEO; prioridad con evidencia y recomendación por URL; comparación histórica de dos informes; distinción entre rastreo, mención y cita en GEO; separación por ruta de proyectos de Google Sites.
- **VICS:** hay una respuesta real del mini auditor. Permite revisión parcial y no equivale al rastreo completo. **Portfolio:** hay un informe de inspección pública; no se dispone de una salida del Auditor para esa página desde la demo. El camino de la 1.0 será documentar la inspección independiente como modo soportado para este caso, con alcance y limitaciones explícitos. El adaptador del motor completo puede venir después si se adopta ese modo; no se modifica el portfolio ni se amplía la demo.
- **Fuentes sin medición:** el formato Atlas admite datos normalizados de indexación, búsqueda, rendimiento y GEO, pero no hay conectores activos desde el Atlas ni evidencia suficiente para poblar todas esas métricas en ambos sitios. La 1.0 no depende de nuevas conexiones. Dejar explícito qué quedó no medido y diferenciar una inspección puntual del estado de indexación.
- **Documentación preparada:** los [dos modos de entrada, el flujo de uso, la cobertura y el registro de cambios](docs/uso.md) ya están escritos. Queda actualizar la documentación con resultados finales al congelar la 1.0. El adaptador independiente se conserva; no se activa una conexión en vivo.
- **Diferido por instrucción del dueño:** prueba de aceptación en navegador, reejecución del caso antes/después, contraste con métricas reales y regresión final. No se ejecutó la regresión general ni se cerró la aceptación. La candidata 0.3 incorporó agrupación, fichas y seguimiento local. Falta pasar las pruebas para cerrar la 1.0.

## Bloqueante para 1.0 (cuando se retomen las pruebas)

| Paso | Trabajo restante | Criterio de aceptación |
|---|---|---|
| 1. Aceptación visual y funcional | Ejecutar Chromium real en escritorio y móvil. Revisar carga offline, uso del teclado, foco, los tres cruces, ambas muestras, importación de JSON real, errores y comparación. | Pasan 320, 390 y 1440 px sin desbordes ni errores de JavaScript. Se puede importar y explorar solo con teclado; un JSON inválido no deja el informe anterior visible como si fuera el actual. |
| 2. Cerrar el flujo de la auditoría | En VICS, repetir la entrada real del Auditor y revisar que el Atlas conserve URL, regla, evidencia, recomendación, origen y cobertura. Para el portfolio, validar una salida del Auditor completo con renderizado, o certificar y documentar el modo de inspección pública independiente como alternativa soportada; nunca mezclar proyectos que compartan `sites.google.com`. | Ambas muestras se procesan sin inventar cobertura. VICS devuelve tres acciones distintas y comprobables. El portfolio identifica claramente qué se vio fuera y dentro del iframe, qué mide cada modo y qué no. |
| 3. Probar el antes y el después | Usar el fixture del conflicto sitemap/noindex. Corregir una copia local, repetir la comprobación y comparar las dos corridas. Agregar controles de la segunda corrida parcial y de la regla no reejecutada. | Con el mismo sitio, alcance y regla cubierta: detectado → resuelto; con una corrida parcial: sin verificar. No se cambia ningún sitio en producción. |
| 4. Cerrar calidad y congelar | Revisar privacidad, errores, estados sin datos, documentación de uso y el resultado de los pasos 1–3. Versionar la entrega en el repo privado. | Cero fallos que bloqueen el flujo, falseen datos o expongan datos. Registro final con pruebas, fuentes, alcance y pendientes. No se reabre el alcance por retoques o nuevos conectores. |

## Cobertura a cerrar, con degradación explícita

- **Search Console (SEO):** si hay una fuente ya autorizada para los sitios, usar impresiones, clics y CTR por URL y período. Usar Inspección de URLs solo para páginas prioritarias. Verificar que se cruzan datos de la misma URL y del período correcto. Si no hay acceso, conservar el importador y probar el caso sin datos; consignar que el cruce quedó sin validar con métricas reales. No pedir conexiones nuevas para avanzar.
- **Lighthouse local y CrUX (rendimiento):** la candidata 0.4 ya importa Lighthouse JSON en modo laboratorio, por URL, sin cuenta ni cuotas de API. Se aprobaron cuatro pruebas focalizadas en Node, incluida la entrada simulada de archivo; queda pendiente una medición de un sitio real y la aceptación en navegador. Si hay CrUX, conservar sus datos de campo por separado. Diferenciar prueba de laboratorio de experiencia real; separar URL y origen. Si hay cuota agotada o no hay datos de campo, rotular `No medido`; no sustituir con un ranking inventado. El resultado previo de PageSpeed para VICS fue HTTP 429.
- **GEO:** mantener separados acceso técnico, mención y cita con enlace. Si existe evidencia útil, cargar una muestra identificada por plataforma, fecha y fuente. Una prueba puntual no representa a todos los buscadores y no se extrapola. Si no se puede medir, dejarlo por escrito.
- **GA4, Bing y Sheets:** GA4 y Bing son complementos no bloqueantes. El histórico local por JSON funciona sin Sheets; el Auditor completo puede seguir usando Sheets de su lado. No poner credenciales, exportaciones privadas ni datos de clientes en el repo.

La 1.0 podrá cerrar con fuentes opcionales declaradas como no medidas si se cumplen los casos con y sin datos y quedan documentados sus límites. Eso no certifica integraciones privadas que no se probaron.

## Agregado a la candidata 0.4

- Importación de LCP de Lighthouse como evidencia de laboratorio, con URL final y fecha. No sustituye datos de campo, no añade páginas y no modifica la cobertura.
- El SEO Auditor sigue como motor de rastreo. Katapulta es una referencia manual opcional para contenido, no un conector ni requisito de la 1.0.

## Agregado a la candidata 0.3

- Acciones agrupadas con evidencia por URL.
- Fichas de cruces con datos observados, incertidumbre y forma de comprobarlos.
- Seguimiento manual con notas y JSON local por alcance, independiente del estado calculado por la auditoría.

Cuando se retomen las pruebas, cubrir además agrupación VICS español/inglés, estado manual verificado con nota, exportación/importación sin pérdida y rechazo de un seguimiento de otro alcance. Estos controles no se ejecutaron en la 0.3.

## Fuera de la 1.0

APIs pagas, backlinks exhaustivos, ranking masivo de competidores, entrenamiento neuronal, nuevos nodos de adorno, cambios automáticos en sitios y cualquier edición del portfolio o del repo original del Auditor. No usar Work, Codex ni Copilot.

## Después de la entrega

Hacer una sola revisión y elegir hasta tres mejoras para 1.1: histórico de consultas y URLs, importación de observaciones GEO por plataforma, y conversiones orgánicas con GA4 cuando haya datos confiables. No son requisitos para cerrar 1.0.
