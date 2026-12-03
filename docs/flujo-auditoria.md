# Cinco controles en cada auditoría

Este flujo de Neural Atlas es de **solo lectura**. El SEO Auditor obtiene el informe de rastreo; Atlas cruza los archivos locales. No entra al administrador del sitio, no corrige páginas, no hace consultas en segundo plano y no conecta cuentas. El mapa editorial de VICS sigue separado de los resultados de cada corrida.

1. Abrí `index.html` y cargá el JSON actual del SEO Auditor o un informe Atlas v1. Los cinco controles se calculan automáticamente al abrir cualquier informe. Para reproducir el caso documentado, usá **Abrir auditoría VICS**.
2. Si tenés un JSON de Lighthouse, adjuntalo en **Rendimiento · Lighthouse local**. El resumen etiqueta laboratorio y campo por separado. Solo se toma una URL del informe que coincida con el reporte de laboratorio.
3. Las métricas por URL de Search Console van en los campos `search` de Atlas JSON v1; no se descargan ni se infieren desde un informe sin métricas. Las observaciones por consulta, como las de Bing, Trends, Katapulta, una revisión puntual de resultados o preguntas anonimizadas, van en un [archivo complementario](../audits/vics-evidence.json), en **Evidencia de otras fuentes**. Pueden incluirse también bajo `architectureEvidence` en el informe Atlas v1 para abrir todo junto. No importes descargas crudas de esos servicios como si fueran informes Atlas. No guardes datos privados en GitHub.
4. Conservá el mismo `site`, `scope` y `auditDate` del informe para adjuntar evidencia. Cada observación trae su propia fecha, fuente, nota y control. `url` opcional es la página observada y tiene que estar dentro del alcance; `reference` opcional puede apuntar a la evidencia pública externa. En modo local, los archivos complementarios deben conservarse o volver a adjuntarse en cada corrida; no se heredan de otro informe.
5. Interpretá **Hallazgos del informe** como reglas positivas reportadas por el motor, **Evidencia adjunta · revisión humana** como contexto separado y **Sin verificar** como ausencia de evidencia suficiente. **No medido** nunca se transforma en cero, problema resuelto ni recomendación automática de crear una página.

Valores admitidos:
- `control`: `contacto`, `idioma`, `servicio`, `faq`, `agenda`.
- `source`: `inspeccion`, `faq`, `serp`, `clientes`, `bing`, `trends`, `katapulta`, `gsc`.
- Fecha ISO `YYYY-MM-DD`; máximo 200 observaciones. El archivo complementario admite hasta 1 MB. Una observación no acredita el alcance del rastreo ni convierte una estimación en una métrica.

## Corrida de VICS · 3 de diciembre de 2026

Se cruzó la muestra guardada y se releyeron páginas públicas. La demo anterior del motor analizó 5 páginas HTML y devolvió 8 hallazgos. La inspección específica de ambas portadas y otros contenidos no amplía la cobertura declarada del motor.

| Control | Resultado de la inspección |
|---|---|
| Contacto | Botones del carrusel de las portadas [ES](https://vicsolutions.us/) y [EN](https://vicsolutions.us/en/) siguen apuntando al sitio de la plantilla. No se enviaron mensajes. |
| Idioma/navegación | La [portada EN](https://vicsolutions.us/en/) todavía contiene texto en español en la sección de agenda. No se revisó toda la navegación del dominio. |
| Guía frente a servicio | La [guía de automatización](https://vicsolutions.us/que-es-la-automatizacion-empresarial/) es informativa. La muestra no alcanza para afirmar que falta una página comercial. |
| FAQ | El [FAQ público](https://vicsolutions.us/preguntas-frecuentes/) cubre implementación, contrato, pago y migración. No determina frecuencia entre clientes. |
| Agenda | Ambas portadas muestran la oferta. Sin evidencia de búsqueda ni consultas de usuarios, la necesidad de una landing separada sigue sin verificar. |

No medidos en esta corrida: datos reales de Search Console, volúmenes de Bing, observaciones de Trends/Katapulta, consultas de clientes, Lighthouse/CrUX reales y conversiones. Los resultados públicos de terceros solo ilustran formatos de contenido; no se atribuyen a VICS. No se cambió ninguna página.

Validación de esta entrega: tres pruebas focalizadas de Node con DOM simulado; no se ejecutó la aceptación de navegador ni la regresión final de la 1.0.
