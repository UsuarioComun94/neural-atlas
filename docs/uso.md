# Uso y alcance de Neural Atlas 0.2

El Atlas interpreta informes; no rastrea sitios ni escribe en el Auditor o en el portfolio. Abrí `index.html` desde una copia local del repositorio. Los informes se leen en el navegador; la app no los envía ni conserva entre sesiones.

## Dos modos de entrada

| Origen | Qué se puede analizar | Qué no implica |
|---|---|---|
| **JSON del mini SEO Auditor** | Guardá una respuesta de `/api/v1/audit`, cargala como informe actual e indicá la fecha. El Atlas conserva el objetivo, alcance, versión de motor, URL, reglas, recomendaciones y datos de cobertura disponibles. [Ejemplo VICS](../audits/vics-auditor-sample.json). | La demo siempre es una muestra parcial. No acredita que un hallazgo ausente esté resuelto, ni aporta métricas privadas. |
| **Informe de inspección en Atlas JSON v1** | Importá un JSON que cumpla el [contrato Atlas](atlas-json-v1.md). Sirve para adjuntar observaciones de solo lectura con fuente y alcance, incluidas las páginas de Google Sites. [Ejemplo Portfolio](../audits/portfolio.json). | El informe del portfolio no salió del motor SEO: documenta por separado el contenedor y el contenido visible del iframe. No prueba el estado de indexación ni el acceso de cada buscador al iframe. |

Los botones VICS y Portfolio cargan las respectivas muestras registradas; no disparan auditorías nuevas. Para una comparación, agregá un informe anterior del mismo sitio y alcance. Un hallazgo se considera resuelto solo si la nueva corrida declara cobertura completa, incluye la URL y registra que esa regla se volvió a comprobar. Conservá los archivos de cada corrida si querés mantener el histórico.

## Lectura de fuentes

- **Rastreo y contenido:** interpretá los hallazgos solo para las páginas cubiertas, con su fuente y fecha.
- **Search Console e inspección:** el formato admite métricas normalizadas por URL y período. No hay una conexión activa a un proveedor desde el Atlas. Sin datos, no atribuyas rendimiento o indexación.
- **Rendimiento:** distinguí laboratorio de datos de campo. No uses una medición de laboratorio como sustituto de CrUX.
- **GEO:** acceso técnico, mención y cita con enlace son observaciones distintas. No extrapoles una muestra ni declares presencia cuando faltan mediciones.
- **Privacidad:** para datos de propiedades privadas, usá archivos locales autorizados. No subas a GitHub credenciales ni datos de clientes.

## Registro de cambios de la candidata

- **0.1:** tres cruces, priorización básica, comparación e importación local.
- **0.2:** muestras de VICS y Portfolio; cobertura del mini auditor visible; aislamiento por ruta del historial en Google Sites; pruebas reproducibles preparadas.
- **1.0:** no publicada. Las verificaciones finales siguen aplazadas. Consultá el [roadmap](../ROADMAP.md) y el [registro de validación](validacion.md).
