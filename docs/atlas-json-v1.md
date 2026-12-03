# Formato de intercambio Atlas JSON v1

El prototipo abre un archivo local. No hace solicitudes ni persiste datos. Los ejemplos son simulados; no son exportaciones del Auditor.

- Informe: `version: 1`, `date` (YYYY-MM-DD), `site` (origen HTTP/HTTPS), `pages`, `issues` y `geo` opcional. `complete: true` solo se declara si se conoce la cobertura total pertinente.
- Página: `url` exacta y sin fragmento, del mismo sitio; `checked` enumera solo reglas verificadas en esa página. Opcionales: `title`; `search` contiene `source`, `from`, `to`, `impressions`, `clicks`; `speed` contiene `source`, `kind` (field/lab), `lcp_ms`, `date`; `index` contiene `source`, `status` (indexed/excluded/unknown), `date`.
- Hallazgo: `rule`, `category`, `severity`, `url`, `source`, `evidence` y `recommendation`. Cada pareja URL/regla aparece una vez: un adaptador debería consolidar evidencias múltiples sin descartarlas. `rule` representa el identificador lógico de la regla.
- GEO: `signal` (access/mention/citation), `status` (observed/not_observed/not_measured), `platform`, `source`, `date`, `evidence`; una cita observada exige `link` hacia el sitio. No observado en esta muestra no equivale a no aparecer nunca.
- Comparación: dos fechas distintas, el mismo sitio. Una regla ausente solo se marca resuelta si la corrida nueva fue completa y reejecutó esa regla en esa URL. El prototipo no infiere cobertura a partir de la lista de hallazgos.

Próximo hito: crear y comprobar un adaptador contra una salida real de `seo.auditor`, sin editar ese repositorio. No inventar `checked`, `complete` ni datos de fuentes ausentes.
