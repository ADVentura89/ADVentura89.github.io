/* LIVE / LSI — presentation-layer i18n (ES default, EN). One product, one logic. */
(function(){
"use strict";
var DICT={
es:{
"nav.product":"LSI · Iniciativa","nav.demo":"Demo","nav.contact":"Autoría","lang.label":"Idioma",
"live.title":"LIVE — Human–Software Synergy Intelligence",
"live.desc":"LIVE aspira a conectar inteligencia humana, conocimiento organizativo y tecnología para comprender y diseñar realidades empresariales. LSI es su primera materialización: una iniciativa tecnológica y un prototipo en desarrollo.",
"live.h1":"Comprender la realidad de tu organización. Diseñar la siguiente.",
"live.lead":"El conocimiento de una organización no debería perderse entre sus personas, herramientas y sistemas. Cada día se genera conocimiento sobre productos, clientes, procesos y decisiones, pero queda disperso, cambia y pierde contexto. LIVE / LSI busca conectar esas piezas para que la organización pueda comprender su propia realidad, verificar lo que sabe y actuar con conocimiento compartido: <strong>nada se pierde, nadie pierde</strong>.",
"live.cta1":"Conocer LSI","live.cta2":"Ver la demostración","live.cta3":"LIVE Experience · Explorar",
"live.thesis.h":"La tesis",
"live.thesis.p":"El software ya registra casi todo lo que una organización hace. Lo que falta es una representación viva, contextualizada y verificable de cómo funciona: qué se sabe, de dónde viene, a quién pertenece, dónde es válido, qué ha cambiado y qué todavía no puede verificarse.",
"live.c1.h":"Representar","live.c1.p":"Demostrado en el prototipo sintético: comprender la realidad registrada —personas, procesos, tecnología y negocio conectados, con procedencia y evidencia.",
"live.c2.h":"Simular","live.c2.p":"Primera porción demostrada con datos sintéticos: explorar escenarios y consecuencias antes de ejecutar, distinguiendo siempre hechos observados, hipótesis y futuros posibles.",
"live.c3.h":"Transformar","live.c3.p":"Visión futura, aún no demostrada: convertir decisiones humanas en cambio coordinado, trazable y verificable. La decisión seguirá siendo humana.",
"live.problem.h":"1 · El problema: conocimiento fragmentado",
"live.problem.p":"La información está repartida entre personas, documentos, aplicaciones, datos y procesos, y las relaciones y el contexto se pierden. Cuando cambia una configuración, una versión o una persona, el conocimiento afectado no se actualiza solo: ventas promete lo que el producto ya no hace para ese cliente, implantación trabaja sobre documentación obsoleta y el conocimiento crítico vive en una sola persona. La fragmentación no es un problema de búsqueda: es un problema de continuidad y de verdad verificable.",
"live.proposal.h":"2 · La propuesta: conectar la realidad",
"live.proposal.p":"LIVE construye una representación conectada de cómo funciona y evoluciona una organización —personas, procesos, tecnología y negocio—, con procedencia y evidencia. No se trata de almacenar más información. Se trata de comprender mejor lo que una organización sabe, cómo funciona y cómo cambia.",
"live.result.h":"3 · El resultado: inteligencia contextual y verificable",
"live.result.p":"LSI conecta conocimiento, contexto, evidencias, cambios y decisiones para que personas y agentes puedan trabajar con una comprensión más fiable: qué se sabe, de dónde viene, a quién pertenece, dónde es válido, qué ha cambiado y qué todavía no puede verificarse.",
"live.live.h":"LIVE · La visión","live.live.p":"Comprender la realidad organizativa y la relación entre personas y tecnología.",
"live.lsi.h":"LSI · La inteligencia que la materializa","live.lsi.p":"La capa de inteligencia del software: conectar, contextualizar y verificar conocimiento.",
"live.product.h":"LSI: primera materialización de LIVE",
"live.product.p1":"<strong>LSI — Live Software Intelligence</strong> es la primera materialización de LIVE: una capa de inteligencia en desarrollo, diseñada para conectar y mantener el conocimiento de una organización a través de personas, sistemas, procesos, documentación, decisiones, datos y aplicaciones. No es un chatbot, ni un buscador documental, ni un repositorio de documentos.",
"live.product.p2":"Su primera aplicación es <strong>Verified Commercial Claims</strong>, demostrada en sintético y sin validar en una organización real: saber qué puede prometer una empresa a cada cliente según su versión y configuración, con evidencia y procedencia. <strong>Verified Change Intelligence</strong> es la capacidad transversal, también demostrada en sintético, para mantener actualizado ese conocimiento cuando cambian productos, configuraciones, versiones y fuentes.",
"live.product.link":"Capacidades y arquitectura conceptual de LSI →",
"live.note":"<strong>Estado, sin adornos:</strong> LSI es hoy un prototipo funcional integrado y validado técnicamente con datos sintéticos. La validación de valor en una organización real aún no se ha realizado; no afirmamos clientes, ahorros ni resultados empresariales que aún no se han demostrado.",
"live.contact.h":"Autoría y propiedad intelectual",
"live.contact.p1":"LIVE / LSI (Human–Software Synergy Intelligence / Live Software Intelligence) es una iniciativa original concebida y desarrollada por Ana Ventura.",
"live.contact.p2":"La visión, planteamiento conceptual, arquitectura original, documentación, diseños y materiales propios del proyecto están protegidos por los derechos de propiedad intelectual que correspondan.",
"live.contact.p3":"Su publicación tiene fines de presentación, documentación y consulta. El acceso público al proyecto no implica cesión de derechos ni autorización para reproducir, distribuir, modificar, reutilizar o explotar comercialmente sus elementos originales sin autorización previa y expresa de su titular, salvo los usos permitidos por la legislación aplicable.",
"live.contact.p4":"Los componentes de terceros permanecen sujetos a sus respectivas licencias.",
"live.contact.p5":"En esta fase no se ofrecen pilotos ni servicios comerciales.",
"live.footer":"LIVE · Human–Software Synergy Intelligence — LSI · Live Software Intelligence. Demostración con datos sintéticos; no es un entorno de producción.",
"footer.authorship":"<strong>Creado por Ana Ventura</strong> · © 2026 Ana Ventura · Todos los derechos reservados. · <a href=\"https://www.linkedin.com/in/anadeliaventura/\">LinkedIn</a>",
"footer.rights":"Publicación para presentación, documentación y consulta; sin cesión de derechos ni autorización de reutilización o explotación sin autorización previa y expresa de Ana Ventura, salvo la legislación aplicable.",
"about.h":"Sobre el proyecto","about.p1":"LIVE / LSI es un proyecto personal e independiente, concebido y desarrollado por Ana Ventura fuera de su actividad laboral, con medios y recursos propios.","about.p2":"Es una iniciativa de investigación y desarrollo tecnológico cuya publicación tiene fines de documentación, experimentación y demostración. En esta fase no ofrece servicios comerciales ni representa a ninguna organización o empleador.","privacy.h":"Privacidad y medición de visitas","privacy.p1":"Responsable: Ana Ventura. Este sitio mide visitas de forma agregada con Cloudflare Web Analytics (Cloudflare, Inc., EE. UU.) para conocer las páginas visitadas, la procedencia, el país, el tipo de dispositivo y los tiempos de carga, y mejorar la presentación del proyecto. Base jurídica: interés legítimo en medir la audiencia y el rendimiento (art. 6.1.f del RGPD).","privacy.p2":"Según Cloudflare, la medición no usa cookies ni almacenamiento local ni crea huellas de dispositivo, y no sigue a las personas entre sitios. Como en cualquier petición web, tu dirección IP y los datos técnicos de tu navegador llegan a Cloudflare al cargar el script de medición; solo se consultan estadísticas agregadas, sin identificar visitantes. Cloudflare declara estar adherida al marco de privacidad de datos UE–EE. UU. Conserva los datos de medición sin muestrear durante 7 días y después una muestra agregada reducida; el panel permite consultar los últimos seis meses. El alojamiento lo presta GitHub Pages (GitHub, Inc., EE. UU.), que también recibe los datos técnicos necesarios para servir las páginas.","privacy.p3":"Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad contactando con Ana Ventura a través de su perfil de LinkedIn enlazado en esta página, y reclamar ante la Agencia Española de Protección de Datos (AEPD) si consideras que el tratamiento no se ajusta a la normativa.","footer.about":"<strong>Sobre el proyecto.</strong> LIVE / LSI es un proyecto personal e independiente, concebido y desarrollado por Ana Ventura fuera de su actividad laboral, con medios y recursos propios. Es una iniciativa de investigación y desarrollo tecnológico cuya publicación tiene fines de documentación, experimentación y demostración. En esta fase no ofrece servicios comerciales ni representa a ninguna organización o empleador.","footer.privacy":"<strong>Privacidad y medición de visitas.</strong> Responsable: Ana Ventura. Este sitio mide visitas de forma agregada con Cloudflare Web Analytics (Cloudflare, Inc., EE. UU.) para conocer las páginas visitadas, la procedencia, el país, el tipo de dispositivo y los tiempos de carga, y mejorar la presentación del proyecto. Base jurídica: interés legítimo en medir la audiencia y el rendimiento (art. 6.1.f del RGPD). Según Cloudflare, la medición no usa cookies ni almacenamiento local ni crea huellas de dispositivo, y no sigue a las personas entre sitios. Como en cualquier petición web, tu dirección IP y los datos técnicos de tu navegador llegan a Cloudflare al cargar el script de medición; solo se consultan estadísticas agregadas, sin identificar visitantes. Cloudflare declara estar adherida al marco de privacidad de datos UE–EE. UU. Conserva los datos de medición sin muestrear durante 7 días y después una muestra agregada reducida; el panel permite consultar los últimos seis meses. El alojamiento lo presta GitHub Pages (GitHub, Inc., EE. UU.), que también recibe los datos técnicos necesarios para servir las páginas. Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad contactando con Ana Ventura a través de su perfil de LinkedIn enlazado en esta página, y reclamar ante la Agencia Española de Protección de Datos (AEPD) si consideras que el tratamiento no se ajusta a la normativa.",

"lsi.title":"LSI — Live Software Intelligence",
"lsi.desc":"LSI es una iniciativa en desarrollo cuyo propósito es mantener una representación verificable del conocimiento de un producto: cambios, impacto, promesas comerciales, continuidad y simulación, con evidencia y procedencia.",
"lsi.h1":"¿Qué ha cambiado en mi organización?",
"lsi.lead":"En la demostración sintética, LSI responde a esa pregunta con evidencia: qué cambió, qué conocimiento afecta, qué promesas quedan en entredicho, qué sigue respaldado y qué necesita revisión humana. Sin inventar relaciones: lo que no consta, se declara.",
"lsi.cta":"Recorrer la demostración","lsi.experience.cta":"Probar LIVE Experience",
"lsi.sol.h":"Primera aplicación: Verified Commercial Claims — demostrada en sintético, sin validar en una organización real",
"lsi.sol.p":"Saber qué puede prometer una empresa a cada cliente según su versión y configuración: antes de que una promesa llegue al cliente, contrastarla con el conocimiento gobernado y la configuración registrada, con ambos lados y su procedencia. Verified Change Intelligence es la capacidad transversal, también demostrada en sintético, para mantener actualizado ese conocimiento cuando cambian productos, configuraciones, versiones y fuentes: cada cambio se registra con procedencia, se relaciona solo mediante enlaces explícitos y las contradicciones quedan visibles pendientes de adjudicación humana. En esta fase no es una oferta comercial.",
"lsi.cap.h":"Capacidades demostradas en el prototipo sintético",
"lsi.c1.h":"Conocimiento gobernado","lsi.c1.p":"Un único núcleo de conocimiento: identidad, alcance, evidencia, procedencia e historial. Hechos, inferencias y desconocidos siempre separados.",
"lsi.c2.h":"Verified Commercial Claims","lsi.c2.p":"Antes de prometer, verificar: ¿puede prometerse esta capacidad a este cliente, con esta versión y su configuración actual? Respaldada, condicionada, contradicha o no determinable — con ambos lados y su procedencia.",
"lsi.c3.h":"Ciclo de vida de promesas","lsi.c3.p":"Las promesas verificadas persisten; si cambia la configuración, la versión o la evidencia, LSI marca las afectadas para reverificación sin declararlas válidas ni falsas.",
"lsi.c4.h":"Knowledge Atlas","lsi.c4.p":"Mapa organizativo de entidades, responsabilidades y relaciones explícitas: conocimiento huérfano y vacíos de responsabilidad visibles.",
"lsi.c5.h":"Continuidad del conocimiento","lsi.c5.p":"Si una persona se marcha, su conocimiento permanece con su historial; los vacíos se exponen, nunca se inventa un sustituto. La nueva asignación es una decisión humana registrada.",
"lsi.c6.h":"Simulación de realidades","lsi.c6.p":"Simular una salida, un cambio de responsable o una desactivación antes de ejecutarlos: consecuencias por ámbito, sin modificar la realidad registrada.",
"lsi.arch.h":"Arquitectura conceptual",
"lsi.arch.t1":"Fuentes y cambios","lsi.arch.t2":"Ingesta con procedencia","lsi.arch.t3":"Knowledge Core","lsi.arch.t4":"Atlas organizativo","lsi.arch.t5":"Verificación y simulación","lsi.arch.t6":"Adjudicación humana",
"lsi.arch.p":"LSI no inventa las piezas: descubre la combinación. Está diseñado para orquestar modelos, APIs, conectores y agentes existentes sobre un núcleo de conocimiento gobernado, con aislamiento por cliente y decisiones humanas registradas. Esa orquestación es diseño y futuro: la demostración pública es determinista y no usa modelos ni conectores reales. La diferenciación no está en resumir documentación con IA, sino en mantener una representación verificable de la realidad funcional y organizativa.",
"lsi.demo.h":"Demostración",
"lsi.demo.p":"El recorrido público usa una organización sintética (Northstar Software, producto Orbit Billing) y reproduce el recorrido del prototipo, validado técnicamente con datos sintéticos: un cambio, su impacto, una promesa comercial contradicha por la configuración de Bluebird Health (cliente ficticio), continuidad ante una salida y simulación sin mutar la realidad.",
"lsi.demo.cta":"Abrir la demo sintética",
"lsi.note":"<strong>Alcance honesto:</strong> prototipo funcional validado técnicamente con datos sintéticos; sin conectores corporativos activos ni validación empresarial todavía. La validación de valor medible en una organización real aún no se ha realizado.",
"lsi.contact.h":"Autoría y propiedad intelectual",
"lsi.contact.p1":"LIVE / LSI (Human–Software Synergy Intelligence / Live Software Intelligence) es una iniciativa original concebida y desarrollada por Ana Ventura.",
"lsi.contact.p2":"La visión, planteamiento conceptual, arquitectura original, documentación, diseños y materiales propios del proyecto están protegidos por los derechos de propiedad intelectual que correspondan.",
"lsi.contact.p3":"Su publicación tiene fines de presentación, documentación y consulta. El acceso público al proyecto no implica cesión de derechos ni autorización para reproducir, distribuir, modificar, reutilizar o explotar comercialmente sus elementos originales sin autorización previa y expresa de su titular, salvo los usos permitidos por la legislación aplicable.",
"lsi.contact.p4":"Los componentes de terceros permanecen sujetos a sus respectivas licencias.",
"lsi.contact.p5":"En esta fase no se ofrecen pilotos ni servicios comerciales.",
"lsi.footer":"LSI · Live Software Intelligence — primera materialización de LIVE, en desarrollo. Demostración con datos sintéticos.",

"demo.title":"LSI — Recorrido sintético completo",
"demo.desc":"Recorrido guiado de LSI con datos sintéticos: fragmentación, cambio, comprensión, consecuencias, decisión, verificación, continuidad, simulación y abstención.",
"demo.kicker":"Demostración guiada · datos sintéticos","demo.journey.aria":"Recorrido",
"demo.h1":"De la fragmentación a la inteligencia conectada. Una transformación demostrada en sintético",
"demo.lead":"Organización ficticia <strong>Northstar Software</strong>, producto ficticio <strong>Orbit Billing</strong> y cliente ficticio <strong>Bluebird Health</strong>. Nueve pasos muestran el recorrido completo: la fragmentación, el cambio, la comprensión, las consecuencias, la decisión humana, la verificación posterior, la continuidad, la simulación y la abstención.",
"demo.scope":"<strong>Alcance exacto:</strong> este recorrido demuestra el mecanismo de principio a fin con datos sintéticos y deterministas en tu navegador, sin modelos de IA ni sistemas reales. No demuestra esa transformación en una organización real: esa validación empresarial aún no se ha realizado.",
"demo.nav1":"Fragmentación",
"demo.nav2":"Cambio",
"demo.nav3":"Comprensión",
"demo.nav4":"Consecuencias",
"demo.nav5":"Decisión",
"demo.nav6":"Verificación",
"demo.nav7":"Continuidad",
"demo.nav8":"Simulación",
"demo.nav9":"Abstención",
"demo.progress":"Paso {n} de {total}",
"demo.prev":"← Anterior",
"demo.next":"Siguiente paso →",
"demo.restart":"Volver a empezar",
"demo.note":"<strong>Qué es y qué no es esta demo:</strong> una demostración pública controlada del recorrido completo con datos sintéticos. No es producción, no usa conectores reales, no ofrece pilotos ni servicios comerciales y no acredita clientes, ahorros ni valor empresarial.",
"demo.footer":"LSI · Live Software Intelligence — demostración sintética.","demo.experience.cta":"Entrar en LIVE Experience · Explorar Northstar",
"exec.h":"Ciclo ejecutable: decisión y reverificación",
"exec.intro":"Esto ya no es solo el relato: <strong>ejecuta el ciclo</strong> con datos sintéticos. Adjudica, cambia la configuración y reverifica. El estado se guarda en tu navegador y sobrevive a la recarga.",
"exec.claim":"«Bluebird puede exportar con v2» (cliente ficticio Bluebird Health)",
"exec.ev.commercial":"Comercial:",
"exec.ev.config":"Configuración:",
"exec.scope":"alcance: solo Bluebird Health, no todos los clientes",
"exec.decision.h":"1 · Adjudicación humana explícita",
"exec.option.no-promise":"No prometer hasta corregir la configuración",
"exec.option.promise-anyway":"Prometer igualmente, asumiendo el riesgo",
"exec.option.escalate":"Escalar a Product antes de prometer",
"exec.responsible":"Responsable de la decisión",
"exec.justification":"Justificación",
"exec.adjudicate":"Registrar decisión",
"exec.change":"2 · Aplicar cambio de configuración v11 → v12 (enabled)",
"exec.reverify":"3 · Reverificar contra la nueva configuración",
"exec.reset":"Reiniciar ciclo (borra el estado guardado)",
"exec.error.missing":"Completa opción, responsable y justificación: una decisión sin responsable ni motivo no se registra.",
"exec.verdict.contradicted":"CONTRADICHA",
"exec.verdict.supported":"RESPALDADA",
"exec.freshness.current":"Vigente",
"exec.freshness.needs-reverification":"Necesita reverificación",
"exec.needs-note":"La configuración cambió, pero la promesa NO pasa a respaldada automáticamente: necesita reverificación.",
"exec.done-note":"Ciclo cerrado: respaldada solo para Bluebird Health con la configuración v12, tras reverificar. El PCC histórico permanece.",
"exec.history.h":"Historial completo (antes y después)",
"exec.event.contradiction":"Contradicción detectada",
"exec.event.decision":"Decisión humana registrada",
"exec.event.config-change":"Cambio de configuración v11 → v12",
"exec.event.reverification":"Reverificación",
"exec.change-decision":"Cambiar decisión (queda en el historial)",
"exec.risk-note":"Riesgo asumido: promesa registrada contra la evidencia. Sigue CONTRADICHA; el cambio de configuración y la reverificación quedan bloqueados hasta una nueva decisión. Incidente registrado; PCC no se blanquea.",
"exec.escalate-note":"Escalado a Product: cambio de configuración y reverificación bloqueados hasta registrar la resolución como nueva decisión.",
"exec.supersedes":"sustituye a",
"exec.event.incident":"Incidente: promesa contra la evidencia",
"exec.event.escalation-resolution":"Resolución del escalado registrada",
"exec.restored":"Hay un ciclo guardado en este navegador ({status}; último registro: {date}). No se ha borrado: puedes continuar donde quedó o pulsar «Reiniciar ciclo (borra el estado guardado)» para probarlo desde cero.",
"exec.restored.done":"ciclo completado",
"exec.restored.in-progress":"ciclo en curso",
"exec.persist-note":"Persistencia local en tu navegador (localStorage), con fecha y evidencias. Recarga la página: la decisión y el historial siguen. El reinicio explícito los borra. Datos sintéticos; no acredita valor empresarial.",
"demo.step1":"<h2>1 · La fragmentación</h2><p>Ventas cree que Bluebird Health (cliente ficticio) puede exportar con v2. La configuración registrada dice lo contrario. Y el conocimiento crítico de facturación vive sobre todo en una persona, Marta Ruiz.</p><ul><li>Lo que la organización <em>dice</em> ≠ lo que su configuración <em>permite</em>.</li><li>Lo que una persona <em>sabe</em> ≠ lo que la organización <em>conserva</em>.</li></ul><div class='proof'><p><strong>Qué demuestra:</strong> el problema estructural que LSI ataca, no un fallo de búsqueda.</p><p><strong>Qué no demuestra:</strong> que una empresa real tenga este problema con esta forma o coste.</p></div>",
"demo.step2":"<h2>2 · Cambio registrado con procedencia</h2><p>LedgerFlow (sistema ficticio) registra: exportación de Bluebird Health (cliente ficticio) = <code>disabled</code>.</p><ul><li>Fuente y revisión: <code>ledgerflow-config:bluebird-health-config-v11</code></li><li>Versión anterior conservada; historial reconstruible.</li><li>Impacto calculado solo por enlaces explícitos. Relaciones inferidas como hechos: <strong>0</strong>.</li></ul><div class='proof'><p><strong>Qué demuestra:</strong> un hecho entra con origen, alcance e historial, no como texto suelto.</p><p><strong>Qué no demuestra:</strong> ingesta desde sistemas corporativos reales.</p></div>",
"demo.step3":"<h2>3 · Comprensión: qué está conectado</h2><ul><li><strong>Promesa:</strong> «Bluebird puede exportar con v2».</li><li><strong>Cliente:</strong> Bluebird Health (cliente ficticio), no todos los clientes.</li><li><strong>Capacidad y versión:</strong> <code>invoice-export</code>, v2.</li><li><strong>Configuración:</strong> exportación <code>disabled</code> en la revisión v11.</li><li><strong>Responsable del conocimiento:</strong> Marta Ruiz, con hueco potencial si se marcha.</li></ul><p>LSI no ve documentos aislados: ve la relación entre promesa, cliente, versión, configuración y responsabilidad.</p><div class='proof'><p><strong>Qué demuestra:</strong> contexto y relaciones explícitas en un mismo núcleo.</p><p><strong>Qué no demuestra:</strong> comprensión semántica general de cualquier organización.</p></div>",
"demo.step4":"<h2>4 · Consecuencias antes de prometer</h2><p>«Bluebird puede exportar con v2» → <span class='verdict bad'>CONTRADICHA · Vigente</span></p><ul><li>Comercial: <code>available</code> — <code>slack:slack-sales-8841</code></li><li>Configuración: <code>disabled</code> — <code>ledgerflow-config:bluebird-health-config-v11</code></li><li><strong>PCC</strong> (contradicción comercial prevenida): una promesa incompatible detectada antes de llegar al cliente. Se registra una vez, auditable, sin duplicar al repetir.</li></ul><div class='proof'><p><strong>Qué demuestra:</strong> la contradicción se detecta antes de producir consecuencias, con ambos lados.</p><p><strong>Qué no demuestra:</strong> ahorro económico: PCC cuenta contradicciones, no euros.</p></div>",
"demo.step5":"<h2>5 · Decisión humana registrada</h2><p>Una persona adjudica: <strong>no prometer la exportación</strong> hasta corregir la configuración. LSI registra quién decidió, por qué y con qué evidencia.</p><ul><li>LSI no elige un ganador ni reescribe la realidad.</li><li>La promesa queda contradicha; su frescura, separada del veredicto.</li><li>Ningún responsable se autoasigna.</li></ul><div class='proof'><p><strong>Qué demuestra:</strong> la tecnología propone y evidencia; la persona decide.</p><p><strong>Qué no demuestra:</strong> coordinación automática de acciones en sistemas reales.</p></div>",
"demo.step6":"<h2>6 · Verificación posterior</h2><p>La configuración se corrige en el escenario sintético (revisión v12: exportación <code>enabled</code>). La promesa pasa primero a <strong>necesita reverificación</strong> —no se declara válida sola— y, tras reverificar, a <span class='verdict ok'>RESPALDADA · Vigente</span> solo para Bluebird Health (cliente ficticio) con esa configuración.</p><ul><li>Historial completo: contradicha → decisión → cambio → reverificación.</li><li>El PCC anterior permanece como hecho histórico; no se borra ni se duplica.</li></ul><div class='proof'><p><strong>Qué demuestra:</strong> el ciclo se cierra comprobando el resultado, no suponiéndolo.</p><p><strong>Qué no demuestra:</strong> que el cambio ocurriera en un sistema real de un cliente.</p></div>",
"demo.step7":"<h2>7 · Continuidad: Marta Ruiz se marcha</h2><ul><li>Su conocimiento documentado permanece, con procedencia e historial.</li><li>El conocimiento que solo constaba por ella queda como <span class='warn'>vacío de responsabilidad visible</span>.</li><li>Sustituto inventado o autoasignado: <strong>ninguno</strong>. La nueva asignación sería otra decisión humana registrada.</li></ul><p>Nada se pierde en silencio; nadie pierde su criterio sustituido por una inferencia.</p><div class='proof'><p><strong>Qué demuestra:</strong> continuidad del conocimiento a través del cambio de personas.</p><p><strong>Qué no demuestra:</strong> continuidad sostenida durante meses en una organización real.</p></div>",
"demo.step8":"<h2>8 · Simulación separada de la realidad</h2><p>¿Y si se desactivaran los pagos de Bluebird Health (cliente ficticio)? La promesa de pagos v2, hoy respaldada, pasaría a contradicha y necesitaría reverificación.</p><ul><li>PCC hipotético = 1, etiquetado: <strong>nunca se suma</strong> al PCC real.</li><li>Hechos, hipótesis y consecuencias en planos separados.</li><li>Realidad registrada modificada: <strong>no</strong>.</li></ul><div class='proof'><p><strong>Qué demuestra:</strong> explorar consecuencias antes de intervenir.</p><p><strong>Qué no demuestra:</strong> predecir el futuro: simular no es que haya ocurrido.</p></div>",
"demo.step9":"<h2>9 · Abstención: lo que no consta</h2><p>Ante una capacidad sin evidencia gobernada: <span class='verdict warn'>NO DETERMINABLE</span>.</p><p>LSI se abstiene: no confirma ni descarta lo que no puede evidenciar. La abstención correcta es un resultado, no un fallo.</p><p><strong>Recorrido completo:</strong> fragmentación → cambio → comprensión → consecuencias → decisión → verificación → continuidad → simulación → abstención. Eso es la transformación demostrada en sintético; en una organización real, aún por demostrar.</p><div class='proof'><p><strong>Qué demuestra:</strong> confianza con límites explícitos: evidencia, inferencia y desconocido separados.</p><p><strong>Qué no demuestra:</strong> validación empresarial, clientes, ahorros ni ventaja frente a IA convencional.</p></div>"
},
en:{
"nav.product":"LSI · Initiative","nav.demo":"Demo","nav.contact":"Authorship","lang.label":"Language",
"live.title":"LIVE — Human–Software Synergy Intelligence",
"live.desc":"LIVE aims to connect human intelligence, organisational knowledge and technology to understand and design business realities. LSI is its first materialisation: a technology initiative and prototype in development.",
"live.h1":"Understand your organisation's reality. Design the next one.",
"live.lead":"An organisation's knowledge should not be lost between its people, tools and systems. Every day, knowledge about products, customers, processes and decisions is generated, but it ends up scattered, changes and loses context. LIVE / LSI aims to connect those pieces so the organisation can understand its own reality, verify what it knows and act on shared knowledge: <strong>nothing is lost, no one loses</strong>.",
"live.cta1":"Discover LSI","live.cta2":"Watch the demonstration","live.cta3":"LIVE Experience · Explore",
"live.thesis.h":"The thesis",
"live.thesis.p":"Software already records almost everything an organisation does. What is missing is a living, contextualised and verifiable representation of how it works: what is known, where it came from, whom it belongs to, where it is valid, what has changed and what cannot yet be verified.",
"live.c1.h":"Represent","live.c1.p":"Demonstrated in the synthetic prototype: understanding the recorded reality — people, processes, technology and business connected, with provenance and evidence.",
"live.c2.h":"Simulate","live.c2.p":"First slice demonstrated with synthetic data: exploring scenarios and consequences before acting, always distinguishing observed facts, hypotheses and possible futures.",
"live.c3.h":"Transform","live.c3.p":"Future vision, not yet demonstrated: turning human decisions into coordinated, traceable and verifiable change. The decision will remain human.",
"live.problem.h":"1 · The problem: fragmented knowledge",
"live.problem.p":"Information is scattered across people, documents, applications, data and processes, and relationships and context are lost. When a configuration, a version or a person changes, the affected knowledge does not update itself: sales promises what the product no longer does for that customer, implementation works from obsolete documentation and critical knowledge lives in a single person. Fragmentation is not a search problem: it is a problem of continuity and verifiable truth.",
"live.proposal.h":"2 · The proposal: connecting reality",
"live.proposal.p":"LIVE builds a connected representation of how an organisation works and evolves — people, processes, technology and business — with provenance and evidence. It is not about storing more information. It is about better understanding what an organisation knows, how it works and how it changes.",
"live.result.h":"3 · The result: contextual, verifiable intelligence",
"live.result.p":"LSI connects knowledge, context, evidence, changes and decisions so people and agents can work with a more reliable understanding: what is known, where it came from, whom it belongs to, where it is valid, what has changed and what cannot yet be verified.",
"live.live.h":"LIVE · The vision","live.live.p":"Understanding organisational reality and the relationship between people and technology.",
"live.lsi.h":"LSI · The intelligence that materialises it","live.lsi.p":"The software intelligence layer: connecting, contextualising and verifying knowledge.",
"live.product.h":"LSI: first materialisation of LIVE",
"live.product.p1":"<strong>LSI — Live Software Intelligence</strong> is the first materialisation of LIVE: an intelligence layer in development, designed to connect and maintain an organisation's knowledge across people, systems, processes, documentation, decisions, data and applications. It is not a chatbot, a document search engine or a document repository.",
"live.product.p2":"Its first application is <strong>Verified Commercial Claims</strong>, demonstrated synthetically and not validated in a real organisation: knowing what a company can promise each customer given their version and configuration, with evidence and provenance. <strong>Verified Change Intelligence</strong> is the transversal capability, also demonstrated synthetically, to keep that knowledge up to date when products, configurations, versions and sources change.",
"live.product.link":"LSI capabilities and conceptual architecture →",
"live.note":"<strong>Status, without embellishment:</strong> LSI is today an integrated functional prototype, technically validated with synthetic data. Validation of its value in a real organisation has not yet been carried out; we do not claim customers, savings or business results that have not yet been demonstrated.",
"live.contact.h":"Authorship and intellectual property",
"live.contact.p1":"LIVE / LSI (Human–Software Synergy Intelligence / Live Software Intelligence) is an original initiative conceived and developed by Ana Ventura.",
"live.contact.p2":"The vision, conceptual approach, original architecture, documentation, designs and the project’s own materials are protected by the applicable intellectual property rights.",
"live.contact.p3":"It is published for presentation, documentation and consultation purposes. Public access to the project does not imply any transfer of rights or authorisation to reproduce, distribute, modify, reuse or commercially exploit its original elements without the rights holder’s prior express authorisation, except for uses permitted by applicable law.",
"live.contact.p4":"Third-party components remain subject to their respective licences.",
"live.contact.p5":"No pilots or commercial services are offered at this stage.",
"live.footer":"LIVE · Human–Software Synergy Intelligence — LSI · Live Software Intelligence. Demonstration with synthetic data; this is not a production environment.",
"footer.authorship":"<strong>Created by Ana Ventura</strong> · © 2026 Ana Ventura · All rights reserved. · <a href=\"https://www.linkedin.com/in/anadeliaventura/\">LinkedIn</a>",
"footer.rights":"Published for presentation, documentation and consultation; no transfer of rights or authorisation to reuse or exploit without Ana Ventura’s prior express authorisation, except as permitted by applicable law.",
"about.h":"About the project","about.p1":"LIVE / LSI is a personal, independent project, conceived and developed by Ana Ventura outside her employment, with her own means and resources.","about.p2":"It is a technological research and development initiative published for documentation, experimentation and demonstration purposes. At this stage it offers no commercial services and does not represent any organisation or employer.","privacy.h":"Privacy and visit measurement","privacy.p1":"Controller: Ana Ventura. This site measures visits in aggregate with Cloudflare Web Analytics (Cloudflare, Inc., USA) to understand pages visited, referrers, country, device type and loading times, and to improve how the project is presented. Legal basis: legitimate interest in measuring audience and performance (Art. 6.1.f GDPR).","privacy.p2":"According to Cloudflare, the measurement does not use cookies or local storage and does not fingerprint devices, and it does not track people across sites. As with any web request, your IP address and your browser technical data reach Cloudflare when the measurement script loads; only aggregate statistics are consulted, without identifying visitors. Cloudflare states that it adheres to the EU–U.S. Data Privacy Framework. It keeps unsampled measurement data for 7 days and then a reduced aggregate sample; the dashboard shows the last six months. Hosting is provided by GitHub Pages (GitHub, Inc., USA), which also receives the technical data needed to serve the pages.","privacy.p3":"You may exercise your rights of access, rectification, erasure, objection, restriction and portability by contacting Ana Ventura through her LinkedIn profile linked on this page, and lodge a complaint with the Agencia Española de Protección de Datos (AEPD) if you consider the processing does not comply with the applicable rules.","footer.about":"<strong>About the project.</strong> LIVE / LSI is a personal, independent project, conceived and developed by Ana Ventura outside her employment, with her own means and resources. It is a technological research and development initiative published for documentation, experimentation and demonstration purposes. At this stage it offers no commercial services and does not represent any organisation or employer.","footer.privacy":"<strong>Privacy and visit measurement.</strong> Controller: Ana Ventura. This site measures visits in aggregate with Cloudflare Web Analytics (Cloudflare, Inc., USA) to understand pages visited, referrers, country, device type and loading times, and to improve how the project is presented. Legal basis: legitimate interest in measuring audience and performance (Art. 6.1.f GDPR). According to Cloudflare, the measurement does not use cookies or local storage and does not fingerprint devices, and it does not track people across sites. As with any web request, your IP address and your browser technical data reach Cloudflare when the measurement script loads; only aggregate statistics are consulted, without identifying visitors. Cloudflare states that it adheres to the EU–U.S. Data Privacy Framework. It keeps unsampled measurement data for 7 days and then a reduced aggregate sample; the dashboard shows the last six months. Hosting is provided by GitHub Pages (GitHub, Inc., USA), which also receives the technical data needed to serve the pages. You may exercise your rights of access, rectification, erasure, objection, restriction and portability by contacting Ana Ventura through her LinkedIn profile linked on this page, and lodge a complaint with the Agencia Española de Protección de Datos (AEPD) if you consider the processing does not comply with the applicable rules.",

"lsi.title":"LSI — Live Software Intelligence",
"lsi.desc":"LSI is an initiative in development whose purpose is to maintain a verifiable representation of product knowledge: changes, impact, commercial claims, continuity and simulation, with evidence and provenance.",
"lsi.h1":"What has changed in my organisation?",
"lsi.lead":"In the synthetic demonstration, LSI answers that question with evidence: what changed, what knowledge it affects, which claims are called into question, what remains supported and what needs human review. Without inventing relationships: what is not on record is declared.",
"lsi.cta":"Walk through the demonstration","lsi.experience.cta":"Try LIVE Experience",
"lsi.sol.h":"First application: Verified Commercial Claims — demonstrated synthetically, not validated in a real organisation",
"lsi.sol.p":"Knowing what a company can promise each customer given their version and configuration: before a promise reaches the customer, checking it against governed knowledge and the recorded configuration, with both sides and their provenance. Verified Change Intelligence is the transversal capability, also demonstrated synthetically, to keep that knowledge up to date when products, configurations, versions and sources change: each change is recorded with provenance, linked only through explicit relationships, and contradictions remain visible pending human adjudication. At this stage it is not a commercial offer.",
"lsi.cap.h":"Capabilities demonstrated in the synthetic prototype",
"lsi.c1.h":"Governed knowledge","lsi.c1.p":"A single knowledge core: identity, scope, evidence, provenance and history. Facts, inferences and unknowns always kept separate.",
"lsi.c2.h":"Verified Commercial Claims","lsi.c2.p":"Before promising, verify: can this capability be promised to this customer, with this version and their current configuration? Supported, conditional, contradicted or not determinable — with both sides and their provenance.",
"lsi.c3.h":"Claims lifecycle","lsi.c3.p":"Verified claims persist; if the configuration, version or evidence changes, LSI flags the affected claims for re-verification without declaring them valid or false.",
"lsi.c4.h":"Knowledge Atlas","lsi.c4.p":"An organisational map of entities, responsibilities and explicit relationships: orphan knowledge and responsibility gaps made visible.",
"lsi.c5.h":"Knowledge continuity","lsi.c5.p":"If a person leaves, their knowledge remains with its history; gaps are exposed, a substitute is never invented. A new assignment is a recorded human decision.",
"lsi.c6.h":"Reality simulation","lsi.c6.p":"Simulate a departure, an ownership change or a deactivation before carrying them out: consequences by scope, without modifying the recorded reality.",
"lsi.arch.h":"Conceptual architecture",
"lsi.arch.t1":"Sources and changes","lsi.arch.t2":"Ingestion with provenance","lsi.arch.t3":"Knowledge Core","lsi.arch.t4":"Organisational Atlas","lsi.arch.t5":"Verification and simulation","lsi.arch.t6":"Human adjudication",
"lsi.arch.p":"LSI does not invent the pieces: it discovers the combination. It is designed to orchestrate existing models, APIs, connectors and agents over a governed knowledge core, with per-customer isolation and recorded human decisions. That orchestration is design and future work: the public demonstration is deterministic and uses no models or real connectors. The differentiation is not summarising documentation with AI, but maintaining a verifiable representation of functional and organisational reality.",
"lsi.demo.h":"Demonstration",
"lsi.demo.p":"The public walkthrough uses a synthetic organisation (Northstar Software, Orbit Billing product) and reproduces the prototype journey, technically validated with synthetic data: a change, its impact, a commercial claim contradicted by the configuration of Bluebird Health (fictional customer), continuity through a departure, and simulation without mutating reality.",
"lsi.demo.cta":"Open the synthetic demo",
"lsi.note":"<strong>Honest scope:</strong> a functional prototype technically validated with synthetic data; no active corporate connectors and no enterprise validation yet. Validation of measurable value in a real organisation has not yet been carried out.",
"lsi.contact.h":"Authorship and intellectual property",
"lsi.contact.p1":"LIVE / LSI (Human–Software Synergy Intelligence / Live Software Intelligence) is an original initiative conceived and developed by Ana Ventura.",
"lsi.contact.p2":"The vision, conceptual approach, original architecture, documentation, designs and the project’s own materials are protected by the applicable intellectual property rights.",
"lsi.contact.p3":"It is published for presentation, documentation and consultation purposes. Public access to the project does not imply any transfer of rights or authorisation to reproduce, distribute, modify, reuse or commercially exploit its original elements without the rights holder’s prior express authorisation, except for uses permitted by applicable law.",
"lsi.contact.p4":"Third-party components remain subject to their respective licences.",
"lsi.contact.p5":"No pilots or commercial services are offered at this stage.",
"lsi.footer":"LSI · Live Software Intelligence — first materialisation of LIVE, in development. Demonstration with synthetic data.",

"demo.title":"LSI — Complete synthetic walkthrough",
"demo.desc":"Guided LSI walkthrough with synthetic data: fragmentation, change, understanding, consequences, decision, verification, continuity, simulation and abstention.",
"demo.kicker":"Guided demonstration · synthetic data","demo.journey.aria":"Walkthrough",
"demo.h1":"From fragmentation to connected intelligence. A transformation demonstrated in synthetic form",
"demo.lead":"Fictional organisation <strong>Northstar Software</strong>, fictional <strong>Orbit Billing</strong> product and fictional customer <strong>Bluebird Health</strong>. Nine steps show the complete journey: fragmentation, change, understanding, consequences, the human decision, subsequent verification, continuity, simulation and abstention.",
"demo.scope":"<strong>Exact scope:</strong> this walkthrough demonstrates the mechanism end to end with synthetic, deterministic data in your browser, with no AI models or real systems. It does not demonstrate that transformation in a real organisation; enterprise validation has not yet been carried out.",
"demo.nav1":"Fragmentation",
"demo.nav2":"Change",
"demo.nav3":"Understanding",
"demo.nav4":"Consequences",
"demo.nav5":"Decision",
"demo.nav6":"Verification",
"demo.nav7":"Continuity",
"demo.nav8":"Simulation",
"demo.nav9":"Abstention",
"demo.progress":"Step {n} of {total}",
"demo.prev":"← Previous",
"demo.next":"Next step →",
"demo.restart":"Start again",
"demo.note":"<strong>What this demo is and is not:</strong> a controlled public demonstration of the complete journey with synthetic data. It is not production, uses no real connectors, offers no pilots or commercial services and does not accredit customers, savings or enterprise value.",
"demo.footer":"LSI · Live Software Intelligence — synthetic demonstration.","demo.experience.cta":"Enter LIVE Experience · Explore Northstar",
"exec.h":"Executable cycle: decision and re-verification",
"exec.intro":"This is no longer just the story: <strong>run the cycle</strong> on synthetic data. Adjudicate, change the configuration and re-verify. State is stored in your browser and survives reload.",
"exec.claim":"“Bluebird can export on v2” (fictional customer Bluebird Health)",
"exec.ev.commercial":"Commercial:",
"exec.ev.config":"Configuration:",
"exec.scope":"scope: Bluebird Health only, not every customer",
"exec.decision.h":"1 · Explicit human adjudication",
"exec.option.no-promise":"Do not promise until the configuration is corrected",
"exec.option.promise-anyway":"Promise anyway, accepting the risk",
"exec.option.escalate":"Escalate to Product before promising",
"exec.responsible":"Decision owner",
"exec.justification":"Justification",
"exec.adjudicate":"Record decision",
"exec.change":"2 · Apply configuration change v11 → v12 (enabled)",
"exec.reverify":"3 · Re-verify against the new configuration",
"exec.reset":"Reset cycle (clears stored state)",
"exec.error.missing":"Complete option, owner and justification: a decision with no owner or reason is not recorded.",
"exec.verdict.contradicted":"CONTRADICTED",
"exec.verdict.supported":"SUPPORTED",
"exec.freshness.current":"Current",
"exec.freshness.needs-reverification":"Needs re-verification",
"exec.needs-note":"The configuration changed, but the claim does NOT become supported automatically: it needs re-verification.",
"exec.done-note":"Cycle closed: supported only for Bluebird Health on configuration v12, after re-verification. The historical PCC remains.",
"exec.history.h":"Full history (before and after)",
"exec.event.contradiction":"Contradiction detected",
"exec.event.decision":"Human decision recorded",
"exec.event.config-change":"Configuration change v11 → v12",
"exec.event.reverification":"Re-verification",
"exec.change-decision":"Change decision (kept in history)",
"exec.risk-note":"Risk assumed: promise recorded against the evidence. It stays CONTRADICTED; configuration change and re-verification are blocked until a new decision. Incident recorded; PCC is not whitened.",
"exec.escalate-note":"Escalated to Product: configuration change and re-verification are blocked until the resolution is recorded as a new decision.",
"exec.supersedes":"supersedes",
"exec.event.incident":"Incident: promise against the evidence",
"exec.event.escalation-resolution":"Escalation resolution recorded",
"exec.restored":"A saved cycle was found in this browser ({status}; last recorded: {date}). It has not been cleared: you can continue where it left off or press \u201cReset cycle (clears stored state)\u201d to try it from scratch.",
"exec.restored.done":"completed cycle",
"exec.restored.in-progress":"cycle in progress",
"exec.persist-note":"Stored locally in your browser (localStorage), with date and evidence. Reload the page: the decision and history remain. Explicit reset clears them. Synthetic data; it does not accredit enterprise value.",
"demo.step1":"<h2>1 · Fragmentation</h2><p>Sales believes Bluebird Health (fictional customer) can export on v2. The recorded configuration says otherwise. And critical billing knowledge lives mostly with one person, Marta Ruiz.</p><ul><li>What the organisation <em>says</em> ≠ what its configuration <em>allows</em>.</li><li>What one person <em>knows</em> ≠ what the organisation <em>retains</em>.</li></ul><div class='proof'><p><strong>What it demonstrates:</strong> the structural problem LSI attacks, not a search failure.</p><p><strong>What it does not demonstrate:</strong> that a real company has this problem in this form or at this cost.</p></div>",
"demo.step2":"<h2>2 · Change recorded with provenance</h2><p>LedgerFlow (fictional system) records: Bluebird Health (fictional customer) export = <code>disabled</code>.</p><ul><li>Source and revision: <code>ledgerflow-config:bluebird-health-config-v11</code></li><li>Previous version retained; history reconstructible.</li><li>Impact computed only through explicit links. Inferred relationships presented as facts: <strong>0</strong>.</li></ul><div class='proof'><p><strong>What it demonstrates:</strong> a fact enters with origin, scope and history, not as loose text.</p><p><strong>What it does not demonstrate:</strong> ingestion from real corporate systems.</p></div>",
"demo.step3":"<h2>3 · Understanding: what is connected</h2><ul><li><strong>Claim:</strong> “Bluebird can export on v2”.</li><li><strong>Customer:</strong> Bluebird Health (fictional customer), not every customer.</li><li><strong>Capability and version:</strong> <code>invoice-export</code>, v2.</li><li><strong>Configuration:</strong> export <code>disabled</code> in revision v11.</li><li><strong>Knowledge owner:</strong> Marta Ruiz, with a potential gap if she leaves.</li></ul><p>LSI does not see isolated documents: it sees the relationship between claim, customer, version, configuration and responsibility.</p><div class='proof'><p><strong>What it demonstrates:</strong> context and explicit relationships in one core.</p><p><strong>What it does not demonstrate:</strong> general semantic understanding of any organisation.</p></div>",
"demo.step4":"<h2>4 · Consequences before promising</h2><p>“Bluebird can export on v2” → <span class='verdict bad'>CONTRADICTED · Current</span></p><ul><li>Commercial: <code>available</code> — <code>slack:slack-sales-8841</code></li><li>Configuration: <code>disabled</code> — <code>ledgerflow-config:bluebird-health-config-v11</code></li><li><strong>PCC</strong> (Prevented Commercial Contradiction): an incompatible claim detected before it reaches the customer. Recorded once, auditable, not duplicated on repeat.</li></ul><div class='proof'><p><strong>What it demonstrates:</strong> the contradiction is caught before it produces consequences, with both sides.</p><p><strong>What it does not demonstrate:</strong> economic savings: PCC counts contradictions, not euros.</p></div>",
"demo.step5":"<h2>5 · Human decision recorded</h2><p>A person adjudicates: <strong>do not promise export</strong> until the configuration is corrected. LSI records who decided, why and on what evidence.</p><ul><li>LSI does not pick a winner or rewrite reality.</li><li>The claim remains contradicted; its freshness stays separate from the verdict.</li><li>No owner is auto-assigned.</li></ul><div class='proof'><p><strong>What it demonstrates:</strong> technology proposes and evidences; the person decides.</p><p><strong>What it does not demonstrate:</strong> automatic coordination of actions in real systems.</p></div>",
"demo.step6":"<h2>6 · Subsequent verification</h2><p>The configuration is corrected in the synthetic scenario (revision v12: export <code>enabled</code>). The claim first becomes <strong>needs re-verification</strong> — it is not declared valid by itself — and after re-verification, <span class='verdict ok'>SUPPORTED · Current</span> only for Bluebird Health (fictional customer) with that configuration.</p><ul><li>Full history: contradicted → decision → change → re-verification.</li><li>The earlier PCC remains a historical fact; it is neither erased nor duplicated.</li></ul><div class='proof'><p><strong>What it demonstrates:</strong> the loop closes by checking the outcome, not assuming it.</p><p><strong>What it does not demonstrate:</strong> that the change happened in a real customer system.</p></div>",
"demo.step7":"<h2>7 · Continuity: Marta Ruiz leaves</h2><ul><li>Her documented knowledge remains, with provenance and history.</li><li>Knowledge recorded only through her becomes a <span class='warn'>visible responsibility gap</span>.</li><li>Invented or auto-assigned substitute: <strong>none</strong>. A new assignment would be another recorded human decision.</li></ul><p>Nothing is lost in silence; no one's judgement is replaced by an inference.</p><div class='proof'><p><strong>What it demonstrates:</strong> knowledge continuity through people change.</p><p><strong>What it does not demonstrate:</strong> continuity sustained over months in a real organisation.</p></div>",
"demo.step8":"<h2>8 · Simulation kept separate from reality</h2><p>What if Bluebird Health's (fictional customer) payments were deactivated? The payments v2 claim, currently supported, would become contradicted and need re-verification.</p><ul><li>Hypothetical PCC = 1, labelled: <strong>never added</strong> to real PCC.</li><li>Facts, hypotheses and consequences on separate planes.</li><li>Recorded reality modified: <strong>no</strong>.</li></ul><div class='proof'><p><strong>What it demonstrates:</strong> exploring consequences before intervening.</p><p><strong>What it does not demonstrate:</strong> predicting the future: simulating is not it having happened.</p></div>",
"demo.step9":"<h2>9 · Abstention: what is not on record</h2><p>Faced with a capability with no governed evidence: <span class='verdict warn'>NOT DETERMINABLE</span>.</p><p>LSI abstains: it neither confirms nor rules out what it cannot evidence. Correct abstention is a result, not a failure.</p><p><strong>Complete journey:</strong> fragmentation → change → understanding → consequences → decision → verification → continuity → simulation → abstention. That is the transformation demonstrated in synthetic form; in a real organisation, still to be demonstrated.</p><div class='proof'><p><strong>What it demonstrates:</strong> trust with explicit limits: evidence, inference and unknown kept separate.</p><p><strong>What it does not demonstrate:</strong> enterprise validation, customers, savings or advantage over conventional AI.</p></div>"
}};
var current="es";
function t(k){return (DICT[current]&&DICT[current][k])||DICT.es[k]||k;}
function valid(l){return l==="en"||l==="es";}
function initial(){
  var q=new URLSearchParams(location.search).get("lang");
  if(valid(q))return q;
  try{var s=localStorage.getItem("lsi-lang");if(valid(s))return s;}catch(e){}
  return "es";
}
function rewriteLinks(){
  document.querySelectorAll("a[href]").forEach(function(a){
    if(!a.dataset.href0)a.dataset.href0=a.getAttribute("href");
    var h=a.dataset.href0;
    if(/^(https?:|mailto:)/i.test(h)||h.charAt(0)==="#")return;
    var hash="",i=h.indexOf("#");
    if(i>=0){hash=h.slice(i);h=h.slice(0,i);}
    a.setAttribute("href",h+"?lang="+current+hash);
  });
}
function apply(lang,updateUrl){
  current=valid(lang)?lang:"es";
  document.documentElement.lang=current;
  try{localStorage.setItem("lsi-lang",current);}catch(e){}
  if(updateUrl!==false){
    var u=new URL(location.href);u.searchParams.set("lang",current);
    history.replaceState(null,"",u.pathname+u.search+u.hash);
  }
  var tk=document.body&&document.body.dataset.titleKey,dk=document.body&&document.body.dataset.descKey;
  if(tk)document.title=t(tk);
  if(dk){var m=document.querySelector('meta[name="description"]');if(m)m.setAttribute("content",t(dk));}
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll("[data-i18n-aria]").forEach(function(el){el.setAttribute("aria-label",t(el.dataset.i18nAria));});
  document.querySelectorAll("[data-i18n-html]").forEach(function(el){el.innerHTML=t(el.dataset.i18nHtml);});
  document.querySelectorAll("[data-lang-btn]").forEach(function(b){
    var on=b.dataset.langBtn===current;
    b.setAttribute("aria-pressed",on?"true":"false");
    b.classList.toggle("active",on);
  });
  var sw=document.querySelector(".lang-switch");
  if(sw)sw.setAttribute("aria-label",t("lang.label"));
  rewriteLinks();
  document.dispatchEvent(new CustomEvent("lsi:langchange",{detail:{lang:current}}));
}
window.LSI_I18N={t:t,apply:apply,get lang(){return current;}};
function init(){
  document.querySelectorAll("[data-lang-btn]").forEach(function(b){
    if(!b.dataset.langBound){b.dataset.langBound="1";b.addEventListener("click",function(){apply(b.dataset.langBtn);});}
  });
  apply(initial());
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
init();
})();
