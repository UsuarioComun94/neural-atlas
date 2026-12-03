# Neural Atlas · SEO & GEO

Proyecto independiente para convertir resultados de auditorías SEO en un grafo explicable: qué pasó, en qué URL, qué evidencia lo respalda y cómo comprobar la corrección. El grafo no es un modelo neuronal entrenado.

## Cómo abrir la candidata 0.4

Descargá [`index.html`](index.html) y abrilo en un navegador. No requiere dependencias o servidor. El ejemplo inicial es simulado. Probá **Simular corrección** y **Simular corrida parcial** o importá los JSON de [`examples/`](examples/). Los botones **Abrir auditoría VICS** y **Abrir auditoría Portfolio** muestran muestras reales de solo lectura. [Resultados y límites](docs/validacion.md). Ejecutá `node --test tests/atlas.test.mjs` para repetir las comprobaciones. También se puede importar un JSON guardado de la demo del SEO Auditor con su fecha, sin activar conexiones. [Formato Atlas JSON v1](docs/atlas-json-v1.md).

### Controles en cada auditoría

Al abrir un informe se calculan cinco controles de arquitectura. Adjuntá Lighthouse y otras observaciones locales cuando existan; los datos ausentes se registran como no medidos. [Guía del flujo y ejecución VICS](docs/flujo-auditoria.md).

### Arquitectura y contenido

**Abrir auditoría VICS** muestra cinco decisiones editoriales con evidencia, fuentes y cómo comprobarlas. [Mapa de VICS](docs/arquitectura-vics.md). No es un resultado automático del rastreo ni reemplaza datos de búsqueda.

### Rendimiento local

Después de abrir un informe real, agregá un reporte Lighthouse JSON para medir LCP de laboratorio por URL. No pide cuenta ni API. [Cómo ejecutarlo y cargarlo](docs/uso.md#lighthouse-local). El SEO Auditor se conserva como motor de rastreo; Katapulta queda como referencia manual opcional.

### Agrupación y seguimiento

Cada tarjeta reúne hallazgos de la misma regla (o del mismo cruce), con recuento de URL y evidencia desglosada. Las fichas separan lo observado, lo que falta medir y cómo comprobarlo. El seguimiento manual permite guardar estado y nota durante la sesión y exportarlos a JSON por alcance. Para volver a verlos, cargá un informe del mismo alcance e importá el seguimiento. **Cuatro controles específicos de Lighthouse pasaron en Node; la aceptación de navegador y la regresión final siguen pendientes.** [Guía y límites](docs/uso.md).

## Estado inicial

- Roadmap 1.0 aprobado. Prototipo independiente con tres cruces, histórico e importación local. La importación ya se comprobó con una respuesta real del Auditor para VICS. Falta aceptación visual del Atlas y métricas reales de las fuentes no medidas.
- Línea base del motor externo: [263 pruebas aprobadas y 24/24 hallazgos esperados](https://github.com/UsuarioComun94/seo.auditor/actions/runs/47005567360). No acredita una integración con el Atlas.
- El portfolio y el [repositorio original](https://github.com/UsuarioComun94/seo.auditor) quedan fuera del alcance de edición.

## Roadmap 1.0

1. Reproducir el caso de prueba y validar un hallazgo de punta a punta en el Atlas independiente.
2. Cubrir rastreo, indexabilidad, contenido y rendimiento. Cada hallazgo debe incluir URL, regla, evidencia y método de verificación.
3. Implementar tres cruces: sitemap + noindex + indexación; impresiones + CTR + título; rendimiento + páginas con tráfico orgánico. Si falta una fuente, indicar «No medido».
4. Separar GEO técnico, presencia y citas observadas. Cada observación debe identificar fuente, plataforma y fecha; no asignar un puntaje ficticio.
5. Validar con el sitio de prueba y un sitio real autorizado; congelar la 1.0 cuando no queden fallos que impidan auditar o interpretar, muestren datos incorrectos o expongan información privada. Dejar solo tres mejoras prioritarias para 1.1.

Fuentes base: SEO Auditor, Search Console autorizada (inspección solo en URLs prioritarias), Lighthouse local para laboratorio, CrUX para campo cuando exista y JSON local para historial. GA4 y Bing Webmaster Tools son complementos no bloqueantes; Google Trends, Screaming Frog gratuito y validadores de marcado se usan para contraste, no como dependencias.

Prueba de cierre: detectar de forma reproducible un conflicto de sitemap/noindex, corregirlo en un fixture propio y confirmar que desaparece en una corrida completa. Una corrida truncada no puede marcarlo como resuelto. En el sitio autorizado, el informe debe producir acciones justificadas y comprobables. Fuera de alcance: APIs pagas, rankings masivos, backlinks exhaustivos, entrenamiento neuronal y cambios automáticos.

## Integración futura (no activa)

El Atlas será consumidor; no hará crawling ni escribirá en el SEO Auditor. Ya abre un JSON local y admite el formato de la API limitada mediante un adaptador. La conexión directa y el adaptador del Auditor completo siguen pendientes; no se comparten credenciales ni cambios entre repositorios.

- Normalizar cada hallazgo a `rule` (ID de regla), `category`, `severity`, `url`, `evidence` y `recommendation`; guardar origen, cobertura y versión de contrato por corrida.
- Distinguir `observed`, `not_measured` y `not_applicable`. No tratar ausencia de evidencia, errores del proveedor o una auditoría parcial como cero.
- Primer mapeo: `TECH-005` → Sitemap + Noindex. Los datos de indexación o impresiones se anexan solo si existe una fuente autorizada para esa URL.
- Integraciones privadas desactivadas por defecto. No versionar datos reales, tokens ni exportaciones de clientes. El sitio publicado no se modifica.

Referencia de diseño: [Tabla periódica del performance marketing, de Felipe López Miranda](https://flopezmiranda.com/tabla/). Se toma la lógica de fichas y conexiones, no se copian los contenidos.
