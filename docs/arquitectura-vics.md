# VICS · Mapa de arquitectura y contenido

**Fecha:** 2026-12-03. **Alcance:** portadas ES/EN, guía, FAQ y muestra pequeña del mini SEO Auditor. Muestra parcial: 5 páginas HTML y 8 hallazgos del mini Auditor, más revisión pública puntual. Sin Search Console, consultas privadas de clientes, volumen, posiciones ni conversiones verificadas.

El orden de trabajo no es un puntaje de ranking. P0 = corregir una ruta de contacto observada; P1 = mejorar arquitectura y contenido; P2 = hipótesis que no justifica crear una URL todavía. No se efectuaron cambios en el sitio.

## 01 · P0: Mejorar ambas portadas: reparar el camino de contacto

- **Intención:** Consultar o pedir presupuesto.
- **Páginas actuales:** [/](https://vicsolutions.us/) · [/en/](https://vicsolutions.us/en/).
- **Evidencia:** Observado en ambas portadas: botones destacados llevan al sitio de la plantilla. La portada inglesa además muestra un teléfono que no coincide con el contacto principal.
- **Qué hacer:** Reemplazar los enlaces de plantilla por el destino de contacto que VICS confirme. Unificar contacto visible, CTA y destinos en ambos idiomas.
- **Cómo comprobarlo:** Desde móvil y escritorio, recorrer los CTA de cada portada; verificar todos los destinos e idioma sin enviar contactos de prueba a terceros.
- **Fuentes:** [Portada ES](https://vicsolutions.us/) · [Portada EN](https://vicsolutions.us/en/) · [Inspección pública de ambas portadas](https://github.com/UsuarioComun94/neural-atlas/blob/main/audits/vics.json).

## 02 · P1: Mejorar la entrada y navegación ES/EN

- **Intención:** Entender qué ofrece VICS.
- **Páginas actuales:** [/](https://vicsolutions.us/) · [/en/](https://vicsolutions.us/en/).
- **Evidencia:** Observado: las portadas listan automatización, IA y otros servicios; en /en/ quedan fragmentos en español. La inspección previa documentó títulos HTML idénticos y canonical/hreflang propios.
- **Qué hacer:** Usar una propuesta principal clara por idioma. Orden sugerido: Inicio → Servicios → Automatización → Preguntas frecuentes → Contacto. Enlazar con destinos reales donde ya existan; no crear páginas por cada tarjeta.
- **Cómo comprobarlo:** Revisar el texto visible, títulos por idioma y enlaces internos, y volver a comprobar los pares canonical/hreflang.
- **Fuentes:** [Portada ES](https://vicsolutions.us/) · [Portada EN](https://vicsolutions.us/en/) · [Inspección pública de ambas portadas](https://github.com/UsuarioComun94/neural-atlas/blob/main/audits/vics.json).

## 03 · P1: Conservar la guía y preparar una página comercial

- **Intención:** Aprender qué es la automatización o contratar su implementación.
- **Páginas actuales:** [/que-es-la-automatizacion-empresarial/](https://vicsolutions.us/que-es-la-automatizacion-empresarial/) · [/](https://vicsolutions.us/).
- **Evidencia:** Observado: la guía explica el tema y la portada ofrece flujos a medida. La muestra externa contiene una guía de IBM y una página de proveedor: dos formatos útiles para intenciones distintas, no un ranking.
- **Qué hacer:** Enlazar desde la guía a una página comercial existente si ya cumple esa función. Si el inventario confirma que falta, proponer /servicios/automatizacion-empresarial/ con procesos que cubre, entregables, implementación, ejemplos comprobables y CTA. La ruta no está publicada ni comprobada como libre.
- **Cómo comprobarlo:** Verificar que guía y servicio resuelvan necesidades distintas. Si hay datos autorizados, controlar consultas y URL de destino tras la indexación, en períodos comparables.
- **Fuentes:** [Guía de automatización de VICS](https://vicsolutions.us/que-es-la-automatizacion-empresarial/) · [Portada ES](https://vicsolutions.us/) · [IBM: automatización empresarial](https://www.ibm.com/es-es/think/topics/business-automation) · [Ejemplo de una página de servicio](https://mbsoluciones.es/automatizacion-de-procesos).

## 04 · P1: Conservar y mejorar la página de preguntas frecuentes

- **Intención:** Resolver dudas antes de contactar.
- **Páginas actuales:** [/preguntas-frecuentes/](https://vicsolutions.us/preguntas-frecuentes/).
- **Evidencia:** Observado: el FAQ público ya responde implementación, contrato, pagos y migración. Son preguntas publicadas por VICS, no evidencia de frecuencia ni un registro de clientes.
- **Qué hacer:** Agrupar por antes de contratar, implementación y continuidad. Enlazar desde la página comercial; incluir un contacto al final. Confirmar que las condiciones estén vigentes antes de reutilizarlas.
- **Cómo comprobarlo:** Comprobar que una persona pueda encontrar qué incluye el servicio y cómo pedir presupuesto sin buscar en varias páginas.
- **Fuentes:** [FAQ de VICS](https://vicsolutions.us/preguntas-frecuentes/) · [Muestra del mini Auditor](https://github.com/UsuarioComun94/neural-atlas/blob/main/audits/vics-auditor-sample.json).

## 05 · P2: Posponer una landing separada de agenda

- **Intención:** Automatizar la agenda o reducir ausencias.
- **Páginas actuales:** [/](https://vicsolutions.us/) · [/en/](https://vicsolutions.us/en/).
- **Evidencia:** Observado: VICS presenta agenda automática en las portadas. Hay un ejemplo sectorial de ese formato, pero no valida demanda, segmento, integración ni país para VICS.
- **Qué hacer:** Mantener agenda como sección de Automatización. Abrir una landing aparte solo si se confirma que es una oferta distinta, hay demanda pertinente y hay casos o integraciones que se pueden demostrar.
- **Cómo comprobarlo:** Contrastar preguntas reales sin datos personales, variantes con Bing/Trends y la consulta por página en Search Console cuando esté autorizada.
- **Fuentes:** [Portada ES](https://vicsolutions.us/) · [Portada EN](https://vicsolutions.us/en/) · [Ejemplo sectorial de agenda](https://automaclinic.es/).

## Fuentes de demanda: cómo completar la evidencia

- **Preguntas de clientes:** el FAQ público sirvió para identificar dudas comerciales. No se consultaron conversaciones, formularios ni registros privados. Si hay un registro autorizado, incorporar frases anonimizadas y su recurrencia sin copiar datos personales.
- **Search Console:** sin exportación autorizada de VICS. Para validar algo más que hipótesis, usar consulta y página con país, dispositivo y dos ventanas completas de 28 días. No equiparar una página rastreable con una página indexada. [Qué mide Search Console](https://support.google.com/webmasters/answer/10268906).
- **Bing Keyword Research y Google Trends:** quedan como fuentes de contraste para el idioma y mercado objetivo, que no se deducen del dominio. No se obtuvo un dato de volumen verificable para VICS. El dato de Bing no equivale a Google; Trends es interés relativo, no volumen. [Bing](https://www.bing.com/webmasters/help/keyword-research-628070b6) · [Trends](https://support.google.com/trends/answer/4365533?hl=es).
- **Resultados públicos:** revisión puntual de ejemplos de formato informacional, comercial y sectorial. No se midió posición, frecuencia ni competencia de VICS en una consulta localizada.
- **Auditor:** ejecutar el motor completo antes de concluir que una URL comercial no existe. Mantener el modo local y conservar catálogo, sitemap y enlaces internos en la comparación. No se modificó el SEO Auditor ni se conectó Katapulta.
