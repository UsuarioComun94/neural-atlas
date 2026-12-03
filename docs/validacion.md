# Validación de Neural Atlas 0.2

Fecha local del relevamiento: 2026-12-02 (Argentina). Sitios autorizados: [VICS Solutions](https://vicsolutions.us/) y [Portfolio](https://sites.google.com/view/juanponzio/home). Solo lectura. No se publicó ni se modificó ninguno de los sitios.

| Hito | Evidencia | Resultado |
|---|---|---|
| Línea base del motor | [GitHub Actions](https://github.com/UsuarioComun94/seo.auditor/actions/runs/47005567360): 263 pruebas y 24/24 hallazgos esperados. | Aprobado para el motor auditado, no para toda integración. |
| Informe real hasta el Atlas | [Respuesta del mini auditor para VICS](../audits/vics-auditor-sample.json): HTTP 200, 5 páginas HTML, 7 solicitudes, 8 hallazgos, sin errores reportados. La importación real se validó con `node --test`. | Aprobado para muestra VICS. |
| Portadas VICS | [Observaciones públicas](../audits/vics.json): inspección en navegador de / y /en/, HTML y robots.txt. Tres enlaces principales a la plantilla en cada idioma, siete H1 y ausencia de meta descripción en cada portada. Canonical propio y hreflang bilateral observados. | Evidencia por URL. No equivale a auditoría completa. |
| Google Sites | [Observaciones públicas](../audits/portfolio.json): HTML externo de ~1,38 MB y contenido principal visible dentro de un iframe. La API de demostración devolvió 422 `body_too_large` (512 KiB); no se cambió ni se eludió ese límite. | Inspección independiente completada; salida del motor para este sitio no disponible en la demo. |
| Datos incompletos | PageSpeed sin clave respondió 429 para VICS. Search Console, CrUX y conversiones no se midieron; no se cambiaron conexiones ni permisos. | El Atlas no inventa métricas; señala qué falta. |
| GEO | robots.txt observado; no se midieron menciones ni citas generativas de ninguno de los dos sitios. El acceso de los documentos internos del iframe no se infiere del acceso al contenedor. | Acceso técnico, mención y cita separados; no hay puntuación ficticia. |
| Histórico y aceptación | 14 pruebas reproducibles con Node, incluido resultado real del mini auditor, alcance por ruta del portfolio, "resuelto" tras una corrida completa de fixture y "sin verificar" en una parcial. Las interacciones se cubrieron con un DOM simulado; no hubo aceptación visual de la app en el navegador. | Candidata, no versión 1.0. |

No se cambiaron URLs, contenido ni etiquetas en producción. El antes/después usa datos de prueba; no demuestra que se corrigió ninguno de los sitios reales. También se contrastaron el HTML y el sitemap del fixture upstream en el commit e611c2b: la misma comprobación puntual confirmó que el conflicto desaparece al quitar noindex en una copia local. No es una repetición del rastreo completo.

### Revisión editorial adicional en VICS
Los dos artículos enlazados en la portada muestran cabeceras con teléfonos de contacto distintos del contacto principal de la home. Unificar destino de contacto y eliminar texto residual de plantilla es una prioridad de conversión, no un hallazgo de ranking. Fuentes: [artículo de IA](https://vicsolutions.us/elementor-2378/) y [artículo de automatización](https://vicsolutions.us/que-es-la-automatizacion-empresarial/). No se llamó ni se enviaron formularios.

## Cierre pendiente de 1.0
- Aceptación del Atlas en un navegador real: ejemplos, importación y navegación móvil/teclado.
- Confirmar los cruces con métricas reales autorizadas de Search Console y, donde exista cobertura, PageSpeed/CrUX. Si no se consiguen, documentar su alcance explícitamente antes de cerrar.
- Probar el resultado del motor completo para un sitio con contenido incrustado o definir el modo de inspección independiente como alternativa soportada, sin ampliar el límite de la demo pública.

## Tres mejoras reservadas para después del cierre
1. Tendencias por consulta, URL e intención con exportaciones comparables.
2. Importación de observaciones GEO por plataforma y período.
3. Medir impacto de páginas orgánicas con eventos clave de GA4, cuando la fuente sea confiable.
