# Uso y alcance de Neural Atlas 0.4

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

## Lighthouse local

1. Abrí en Chrome una URL de prueba autorizada y ejecutá Lighthouse en DevTools. Guardá el reporte como JSON. Alternativamente, con Node y Chrome disponibles: `npx lighthouse https://sitio.example/pagina --only-categories=performance --output=json --output-path=./lighthouse.json`.
2. En el Atlas abrí primero la auditoría actual real. En **Rendimiento · Lighthouse local**, cargá el JSON original de Lighthouse (hasta 5 MB, no una respuesta de la API de PageSpeed).
3. El Atlas usa el LCP en milisegundos y muestra URL final, fecha UTC, perfil y versión. Exige que la URL final coincida con una del informe actual (incluye parámetros; ignora el fragmento). No añade páginas ni cambia la cobertura, la fecha de auditoría o el histórico.
4. La última medición queda en la sesión para cada URL. Volvé a adjuntarla después de cargar otro informe o cerrar el Atlas. Si esa página ya trae datos de campo, el cruce usa esos datos y muestra Lighthouse por separado. Sin clics orgánicos no se infiere un cruce con tráfico. Para comparar mediciones de laboratorio, usá el mismo perfil y condiciones comparables.

El SEO Auditor sigue siendo el rastreador. Katapulta puede aportar una segunda opinión manual sobre palabras clave y contenido; no hay conector, API, cuenta compartida ni dependencia. No mezcles sus sugerencias con métricas reales de Search Console.

## Seguimiento de acciones

1. Cargá un informe. Las tarjetas agrupan hallazgos de una misma regla o de un mismo cruce. **Ver evidencia por URL** despliega cada observación.
2. Elegí **Pendiente**, **Corregida · falta verificar** o **Verificada manualmente**. Para la última, anotá qué comprobaste. El estado manual no marca un hallazgo como resuelto en el histórico de auditoría.
3. Usá **Guardar seguimiento** por tarjeta y luego **Exportar seguimiento JSON**. El archivo no incluye el informe de auditoría. Guardalo fuera del repositorio si tiene notas privadas. El navegador no lo conserva al cerrar si no lo exportás.
4. Para recuperar el seguimiento, abrí un informe del mismo sitio y alcance e importá el JSON. La importación no reemplaza notas ya guardadas ni borradores de esa sesión. Puedes ver acciones sin hallazgos en los informes cargados dentro de la sección de seguimientos.

En cada cruce, **Qué observamos** indica evidencia, **Qué sigue sin saberse** separa límites e hipótesis, y **Cómo comprobarlo** muestra el siguiente paso.

## Registro de cambios de la candidata

- **0.1:** tres cruces, priorización básica, comparación e importación local.
- **0.2:** muestras de VICS y Portfolio; cobertura del mini auditor visible; aislamiento por ruta del historial en Google Sites; pruebas reproducibles preparadas.
- **0.3:** agrupación, fichas explicativas y seguimiento local implementados. Sin pruebas nuevas ejecutadas.
- **0.4:** importación local de Lighthouse; cuatro pruebas dirigidas en Node aprobadas. No se hizo una corrida de Lighthouse sobre los sitios reales ni aceptación en navegador.
- **1.0:** no publicada. Las verificaciones finales siguen aplazadas. Consultá el [roadmap](../ROADMAP.md) y el [registro de validación](validacion.md).
