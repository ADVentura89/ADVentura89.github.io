/* LIVE / LSI — presentation-layer i18n (ES default, EN). One product, one logic. */
(function(){
"use strict";
var DICT={
es:{
"nav.product":"LSI · Producto","nav.demo":"Demo","nav.contact":"Contacto","lang.label":"Idioma",
"live.title":"LIVE — Human–Software Synergy Intelligence",
"live.desc":"LIVE conecta inteligencia humana, conocimiento organizativo y tecnología para comprender y diseñar realidades empresariales. LSI es su primer producto.",
"live.h1":"Comprender la realidad de tu organización. Diseñar la siguiente.",
"live.lead":"Las organizaciones no pierden conocimiento de golpe: se fragmenta entre personas, sistemas, documentos y decisiones hasta que nadie puede decir con evidencia qué es verdad hoy. LIVE existe para que eso no ocurra: <strong>nada se pierde, nadie pierde</strong>.",
"live.cta1":"Conocer LSI","live.cta2":"Ver la demostración",
"live.thesis.h":"La tesis",
"live.thesis.p":"El software ya registra casi todo lo que una organización hace. Lo que falta es una representación viva, contextualizada y verificable de cómo funciona: qué se sabe, de dónde viene, a quién pertenece, dónde es válido, qué ha cambiado y qué todavía no puede verificarse.",
"live.c1.h":"Representar","live.c1.p":"Demostrado en el prototipo sintético: comprender la realidad registrada —personas, procesos, tecnología y negocio conectados, con procedencia y evidencia.",
"live.c2.h":"Simular","live.c2.p":"Primera porción demostrada con datos sintéticos: explorar escenarios y consecuencias antes de ejecutar, distinguiendo siempre hechos observados, hipótesis y futuros posibles.",
"live.c3.h":"Transformar","live.c3.p":"Visión futura, aún no demostrada: convertir decisiones humanas en cambio coordinado, trazable y verificable. La decisión seguirá siendo humana.",
"live.problem.h":"El problema",
"live.problem.p":"Cuando cambia una configuración, una versión o una persona, el conocimiento afectado no se actualiza solo. Ventas promete lo que el producto ya no hace para ese cliente; implantación trabaja sobre documentación obsoleta; el conocimiento crítico vive en una sola persona. La fragmentación no es un problema de búsqueda: es un problema de continuidad y de verdad verificable.",
"live.product.h":"El producto: LSI",
"live.product.p1":"<strong>LSI — Live Software Intelligence</strong> es la primera materialización de LIVE: una capa de inteligencia diseñada para conectar y mantener el conocimiento de una organización a través de personas, sistemas, procesos, documentación, decisiones, datos y aplicaciones. No es un chatbot, ni un buscador documental, ni un repositorio de documentos.",
"live.product.p2":"Su primera entrada comercial es <strong>Verified Commercial Claims</strong>: saber qué puede prometer una empresa a cada cliente según su versión y configuración, con evidencia y procedencia. <strong>Verified Change Intelligence</strong> es la capacidad transversal que mantiene actualizado ese conocimiento cuando cambian productos, configuraciones, versiones y fuentes.",
"live.product.link":"Capacidades y arquitectura conceptual de LSI →",
"live.note":"<strong>Estado, sin adornos:</strong> LSI es hoy un prototipo funcional integrado y validado técnicamente con datos sintéticos. La validación de valor en una organización real aún no se ha realizado; no afirmamos clientes, ahorros ni resultados empresariales que aún no se han demostrado.",
"live.contact.h":"Contacto",
"live.contact.p":"Página de presentación del proyecto LIVE / LSI, creado por Ana Ventura. En esta fase no se ofrecen pilotos ni servicios comerciales.",
"live.contact.channel":"Identificación y autoría: ",
"live.footer":"LIVE · Human–Software Synergy Intelligence — LSI · Live Software Intelligence. Demostración con datos sintéticos; no es un entorno de producción.",
"footer.linkedin":"Contactar con Ana Ventura en LinkedIn",
"footer.authorship":"<strong>Creado por Ana Ventura</strong> · © 2026 Ana Ventura · Todos los derechos reservados.",
"footer.rights":"Los textos, el código de esta web y los materiales originales aquí publicados se ofrecen para consulta. No se autoriza su reproducción, redistribución o explotación comercial sin autorización previa y por escrito de su titular, salvo los usos permitidos por la ley.",

"lsi.title":"LSI — Live Software Intelligence",
"lsi.desc":"LSI está diseñado para mantener una representación verificable del conocimiento de tu producto: cambios, impacto, promesas comerciales, continuidad y simulación, con evidencia y procedencia.",
"lsi.h1":"¿Qué ha cambiado en mi organización?",
"lsi.lead":"En la demostración sintética, LSI responde a esa pregunta con evidencia: qué cambió, qué conocimiento afecta, qué promesas quedan en entredicho, qué sigue respaldado y qué necesita revisión humana. Sin inventar relaciones: lo que no consta, se declara.",
"lsi.cta":"Recorrer la demostración",
"lsi.sol.h":"Primera entrada comercial: Verified Commercial Claims",
"lsi.sol.p":"Saber qué puede prometer una empresa a cada cliente según su versión y configuración: antes de que una promesa llegue al cliente, contrastarla con el conocimiento gobernado y la configuración registrada, con ambos lados y su procedencia. Verified Change Intelligence es la capacidad transversal que mantiene actualizado ese conocimiento cuando cambian productos, configuraciones, versiones y fuentes: cada cambio se registra con procedencia, se relaciona solo mediante enlaces explícitos y las contradicciones quedan visibles pendientes de adjudicación humana.",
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
"lsi.demo.p":"El recorrido público usa una organización sintética (Northstar Software, producto Orbit Billing) y reproduce el viaje validado técnicamente: un cambio, su impacto, una promesa comercial contradicha por la configuración de Bluebird Health (cliente ficticio), continuidad ante una salida y simulación sin mutar la realidad.",
"lsi.demo.cta":"Abrir la demo sintética",
"lsi.note":"<strong>Alcance honesto:</strong> prototipo funcional validado técnicamente con datos sintéticos; sin conectores corporativos activos ni validación empresarial todavía. La validación de valor medible en una organización real aún no se ha realizado.",
"lsi.contact.h":"Contacto",
"lsi.contact.p":"Página de presentación del proyecto LIVE / LSI. Autoría e identificación de Ana Ventura: ",
"lsi.footer":"LSI · Live Software Intelligence — producto de LIVE. Demostración con datos sintéticos.",

"demo.title":"LSI — Demostración sintética",
"demo.desc":"Demostración interactiva de LSI con datos sintéticos: cambio, impacto, promesa contradicha, continuidad y simulación.",
"demo.kicker":"Demostración · datos sintéticos",
"demo.h1":"LSI en acción: Northstar Software",
"demo.lead":"Organización ficticia (Northstar Software), producto ficticio Orbit Billing y cliente ficticio Bluebird Health. Este recorrido reproduce en el navegador un viaje funcional validado técnicamente con datos sintéticos. No hay conexión con sistemas reales ni datos de clientes: todo lo que ves es sintético y determinista, sin modelos de IA.",
"demo.s1.h":"1 · ¿Qué ha cambiado?",
"demo.s1.p":"LedgerFlow (sistema ficticio que genera los hechos de la demo) registra un cambio de configuración. En esta demostración, LSI lo ingiere con procedencia y calcula el impacto solo por enlaces explícitos.",
"demo.s1.b":"Registrar cambio de configuración de Bluebird Health (cliente ficticio)",
"demo.s2.h":"2 · Antes de prometer, verificar",
"demo.s2.p":"Ventas quiere prometer: «Bluebird puede exportar con v2». Bluebird Health es un cliente ficticio. En la demo, LSI contrasta la afirmación con el conocimiento gobernado y la configuración registrada de ese cliente ficticio.",
"demo.s2.b1":"Verificar «Bluebird puede exportar con v2»",
"demo.s2.b2":"Verificar «Bluebird puede usar pagos con v2»",
"demo.s2.b3":"Verificar una capacidad sin evidencia",
"demo.s3.h":"3 · Continuidad: una persona se marcha",
"demo.s3.p":"Si Marta Ruiz (sintética) deja el equipo, ¿qué conocimiento queda sin responsable?",
"demo.s3.b":"Simular la salida de Marta Ruiz",
"demo.s4.h":"4 · Simular antes de decidir",
"demo.s4.p":"¿Qué pasaría si se desactivaran los pagos de Bluebird Health (cliente ficticio)? La simulación no modifica la realidad registrada.",
"demo.s4.b":"Simular desactivación de pagos",
"demo.out.initial":"<p><small>Elige un paso del recorrido. Cada resultado muestra evidencia, procedencia y límites: lo que no consta, LSI lo declara en lugar de inventarlo.</small></p>",
"demo.note":"<strong>Qué es y qué no es esta demo:</strong> es una demostración pública controlada del recorrido validado, con datos sintéticos ejecutándose en tu navegador. No es el entorno de producción, no usa conectores reales y no acredita valor empresarial; esa validación, en una organización real, aún no se ha realizado.",
"demo.footer":"LSI · Live Software Intelligence — demostración sintética.",
"demo.r1":"<h3>Cambio registrado con procedencia</h3><p><strong>Hecho:</strong> configuración de exportación de Bluebird Health (cliente ficticio) = <code>disabled</code>.</p><ul><li>Evento con identificador único y fuente: <code>ledgerflow-config:bluebird-health-config-v11</code></li><li>Conocimiento afectado por enlaces explícitos: capacidad <code>invoice-export</code> para Bluebird Health (cliente ficticio).</li><li>Contradicción detectada: el registro comercial afirma <code>available</code> (fuente <code>slack:slack-sales-8841</code>). Queda <span class=\"warn\">pendiente de revisión humana</span>; LSI no elige un ganador.</li><li>Relaciones inferidas presentadas como hechos: <strong>0</strong>.</li></ul>",
"demo.r2":"<h3>Verificación de promesa comercial</h3><p>«Bluebird puede exportar con v2» → <span class=\"verdict bad\">CONTRADICHA</span></p><ul><li>Evidencia comercial: exportación <code>available</code> — <code>slack:slack-sales-8841</code></li><li>Evidencia de configuración: exportación <code>disabled</code> — <code>ledgerflow-config:bluebird-health-config-v11</code></li><li>Veredicto y frescura son estados separados: <strong>Contradicha · Vigente</strong>.</li><li>Contradicción comercial prevenida (PCC) registrada una sola vez, auditable y sin duplicar al repetir la verificación.</li></ul><p><strong>No debe presentarse como disponible para Bluebird</strong> hasta modificar y verificar la configuración o adjudicar con evidencia, y reverificar.</p>",
"demo.r2b":"<h3>Verificación de promesa comercial</h3><p>«Bluebird puede usar pagos con v2» → <span class=\"verdict ok\">RESPALDADA</span></p><ul><li>Configuración registrada de pagos: <code>available</code> — <code>ledgerflow-config:bluebird-health-payments-v1</code></li><li>Aclaración de versiones: «v2» es la versión de la capacidad de pagos prometida; «payments-v1» es la versión del registro de configuración citado como evidencia, no la versión de la capacidad.</li><li>Alcance: respaldada solo para Bluebird Health (cliente ficticio) con esta configuración; no se generaliza a otros clientes ni configuraciones.</li><li>Sin contradicción con el conocimiento gobernado para este cliente y configuración.</li></ul>",
"demo.r2c":"<h3>Verificación de promesa comercial</h3><p>Capacidad sin evidencia registrada → <span class=\"verdict warn\">NO DETERMINABLE</span></p><p>LSI se abstiene: no he encontrado evidencias gobernadas que lo respalden ni lo contradigan, así que no puedo confirmar ni descartar. La abstención correcta es un resultado, no un fallo.</p>",
"demo.r3":"<h3>Simulación de salida — hipótesis, no ha ocurrido</h3><ul><li>Conocimiento documentado de Marta Ruiz: permanece, con procedencia e historial.</li><li>Conocimiento que solo consta por Marta (legacy de facturación): queda como <span class=\"warn\">vacío de responsabilidad identificado</span>, acción propuesta: transferir y documentar.</li><li>Sustituto asignado automáticamente: <strong>ninguno</strong>. La asignación sería una decisión humana registrada con motivo y procedencia.</li><li>Realidad registrada modificada por la simulación: <strong>no</strong>.</li></ul>",
"demo.r4":"<h3>Simulación de desactivación de pagos — hipótesis</h3><ul><li>La promesa «Bluebird puede usar pagos con v2», hoy respaldada, pasaría a <span class=\"bad\">contradicha</span> y necesitaría reverificación.</li><li>PCC hipotético = 1, etiquetado como hipotético: <strong>nunca se suma</strong> al PCC real acumulado.</li><li>Hechos, hipótesis y consecuencias se muestran en planos separados; la realidad registrada queda intacta.</li></ul>"
},
en:{
"nav.product":"LSI · Product","nav.demo":"Demo","nav.contact":"Contact","lang.label":"Language",
"live.title":"LIVE — Human–Software Synergy Intelligence",
"live.desc":"LIVE connects human intelligence, organisational knowledge and technology to understand and design business realities. LSI is its first product.",
"live.h1":"Understand your organisation's reality. Design the next one.",
"live.lead":"Organisations do not lose knowledge all at once: it fragments across people, systems, documents and decisions until no one can say with evidence what is true today. LIVE exists so that does not happen: <strong>nothing is lost, no one loses</strong>.",
"live.cta1":"Discover LSI","live.cta2":"Watch the demonstration",
"live.thesis.h":"The thesis",
"live.thesis.p":"Software already records almost everything an organisation does. What is missing is a living, contextualised and verifiable representation of how it works: what is known, where it came from, whom it belongs to, where it is valid, what has changed and what cannot yet be verified.",
"live.c1.h":"Represent","live.c1.p":"Demonstrated in the synthetic prototype: understanding the recorded reality — people, processes, technology and business connected, with provenance and evidence.",
"live.c2.h":"Simulate","live.c2.p":"First slice demonstrated with synthetic data: exploring scenarios and consequences before acting, always distinguishing observed facts, hypotheses and possible futures.",
"live.c3.h":"Transform","live.c3.p":"Future vision, not yet demonstrated: turning human decisions into coordinated, traceable and verifiable change. The decision will remain human.",
"live.problem.h":"The problem",
"live.problem.p":"When a configuration, a version or a person changes, the affected knowledge does not update itself. Sales promises what the product no longer does for that customer; implementation works from obsolete documentation; critical knowledge lives in a single person. Fragmentation is not a search problem: it is a problem of continuity and verifiable truth.",
"live.product.h":"The product: LSI",
"live.product.p1":"<strong>LSI — Live Software Intelligence</strong> is the first materialisation of LIVE: an intelligence layer designed to connect and maintain an organisation's knowledge across people, systems, processes, documentation, decisions, data and applications. It is not a chatbot, a document search engine or a document repository.",
"live.product.p2":"Its first commercial entry point is <strong>Verified Commercial Claims</strong>: knowing what a company can promise each customer given their version and configuration, with evidence and provenance. <strong>Verified Change Intelligence</strong> is the transversal capability that keeps that knowledge up to date when products, configurations, versions and sources change.",
"live.product.link":"LSI capabilities and conceptual architecture →",
"live.note":"<strong>Status, without embellishment:</strong> LSI is today an integrated functional prototype, technically validated with synthetic data. Validation of its value in a real organisation has not yet been carried out; we do not claim customers, savings or business results that have not yet been demonstrated.",
"live.contact.h":"Contact",
"live.contact.p":"Presentation page for the LIVE / LSI project, created by Ana Ventura. No pilots or commercial services are offered at this stage.",
"live.contact.channel":"Identification and authorship: ",
"live.footer":"LIVE · Human–Software Synergy Intelligence — LSI · Live Software Intelligence. Demonstration with synthetic data; this is not a production environment.",
"footer.linkedin":"Contact Ana Ventura on LinkedIn",
"footer.authorship":"<strong>Created by Ana Ventura</strong> · © 2026 Ana Ventura · All rights reserved.",
"footer.rights":"The texts, the code of this website and the original materials published here are offered for consultation. Their reproduction, redistribution or commercial exploitation is not authorised without the rights holder's prior written authorisation, except for uses permitted by law.",

"lsi.title":"LSI — Live Software Intelligence",
"lsi.desc":"LSI is designed to maintain a verifiable representation of your product knowledge: changes, impact, commercial claims, continuity and simulation, with evidence and provenance.",
"lsi.h1":"What has changed in my organisation?",
"lsi.lead":"In the synthetic demonstration, LSI answers that question with evidence: what changed, what knowledge it affects, which claims are called into question, what remains supported and what needs human review. Without inventing relationships: what is not on record is declared.",
"lsi.cta":"Walk through the demonstration",
"lsi.sol.h":"First commercial entry point: Verified Commercial Claims",
"lsi.sol.p":"Knowing what a company can promise each customer given their version and configuration: before a promise reaches the customer, checking it against governed knowledge and the recorded configuration, with both sides and their provenance. Verified Change Intelligence is the transversal capability that keeps that knowledge up to date when products, configurations, versions and sources change: each change is recorded with provenance, linked only through explicit relationships, and contradictions remain visible pending human adjudication.",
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
"lsi.demo.p":"The public walkthrough uses a synthetic organisation (Northstar Software, Orbit Billing product) and reproduces the technically validated journey: a change, its impact, a commercial claim contradicted by the configuration of Bluebird Health (fictional customer), continuity through a departure, and simulation without mutating reality.",
"lsi.demo.cta":"Open the synthetic demo",
"lsi.note":"<strong>Honest scope:</strong> a functional prototype technically validated with synthetic data; no active corporate connectors and no enterprise validation yet. Validation of measurable value in a real organisation has not yet been carried out.",
"lsi.contact.h":"Contact",
"lsi.contact.p":"Presentation page for the LIVE / LSI project. Authorship and identification of Ana Ventura: ",
"lsi.footer":"LSI · Live Software Intelligence — a LIVE product. Demonstration with synthetic data.",

"demo.title":"LSI — Synthetic demonstration",
"demo.desc":"Interactive LSI demonstration with synthetic data: change, impact, contradicted claim, continuity and simulation.",
"demo.kicker":"Demonstration · synthetic data",
"demo.h1":"LSI in action: Northstar Software",
"demo.lead":"A fictional organisation (Northstar Software), fictional Orbit Billing product and fictional customer Bluebird Health. This walkthrough reproduces in your browser a functional journey technically validated with synthetic data. There is no connection to real systems or customer data: everything you see is synthetic and deterministic, with no AI models.",
"demo.s1.h":"1 · What has changed?",
"demo.s1.p":"LedgerFlow (the fictional system that generates the demo facts) records a configuration change. In this demonstration, LSI ingests it with provenance and computes impact only through explicit links.",
"demo.s1.b":"Record Bluebird Health (fictional customer) configuration change",
"demo.s2.h":"2 · Before promising, verify",
"demo.s2.p":"Sales wants to promise: “Bluebird can export on v2”. Bluebird Health is a fictional customer. In the demo, LSI checks the claim against governed knowledge and that fictional customer's recorded configuration.",
"demo.s2.b1":"Verify “Bluebird can export on v2”",
"demo.s2.b2":"Verify “Bluebird can use payments on v2”",
"demo.s2.b3":"Verify a capability with no evidence",
"demo.s3.h":"3 · Continuity: a person leaves",
"demo.s3.p":"If Marta Ruiz (synthetic) leaves the team, what knowledge is left without an owner?",
"demo.s3.b":"Simulate Marta Ruiz's departure",
"demo.s4.h":"4 · Simulate before deciding",
"demo.s4.p":"What would happen if Bluebird Health's (fictional customer) payments were deactivated? The simulation does not modify the recorded reality.",
"demo.s4.b":"Simulate payments deactivation",
"demo.out.initial":"<p><small>Choose a step in the walkthrough. Each result shows evidence, provenance and limits: what is not on record, LSI declares instead of inventing it.</small></p>",
"demo.note":"<strong>What this demo is and is not:</strong> it is a controlled public demonstration of the validated journey, with synthetic data running in your browser. It is not the production environment, it uses no real connectors and it does not accredit enterprise value; that validation, in a real organisation, has not yet been carried out.",
"demo.footer":"LSI · Live Software Intelligence — synthetic demonstration.",
"demo.r1":"<h3>Change recorded with provenance</h3><p><strong>Fact:</strong> Bluebird Health (fictional customer) export configuration = <code>disabled</code>.</p><ul><li>Event with unique identifier and source: <code>ledgerflow-config:bluebird-health-config-v11</code></li><li>Knowledge affected through explicit links: <code>invoice-export</code> capability for Bluebird Health (fictional customer).</li><li>Contradiction detected: the commercial record states <code>available</code> (source <code>slack:slack-sales-8841</code>). It remains <span class=\"warn\">pending human review</span>; LSI does not pick a winner.</li><li>Inferred relationships presented as facts: <strong>0</strong>.</li></ul>",
"demo.r2":"<h3>Commercial claim verification</h3><p>“Bluebird can export on v2” → <span class=\"verdict bad\">CONTRADICTED</span></p><ul><li>Commercial evidence: export <code>available</code> — <code>slack:slack-sales-8841</code></li><li>Configuration evidence: export <code>disabled</code> — <code>ledgerflow-config:bluebird-health-config-v11</code></li><li>Verdict and freshness are separate states: <strong>Contradicted · Current</strong>.</li><li>Prevented Commercial Contradiction (PCC) recorded once, auditable and not duplicated when the verification is repeated.</li></ul><p><strong>It must not be presented as available for Bluebird</strong> until the configuration is changed and verified, or adjudicated with evidence, and re-verified.</p>",
"demo.r2b":"<h3>Commercial claim verification</h3><p>“Bluebird can use payments on v2” → <span class=\"verdict ok\">SUPPORTED</span></p><ul><li>Recorded payments configuration: <code>available</code> — <code>ledgerflow-config:bluebird-health-payments-v1</code></li><li>Version clarification: “v2” is the version of the promised payments capability; “payments-v1” is the version of the configuration record cited as evidence, not the capability version.</li><li>Scope: supported only for Bluebird Health (fictional customer) with this configuration; it is not generalised to other customers or configurations.</li><li>No contradiction with governed knowledge for this customer and configuration.</li></ul>",
"demo.r2c":"<h3>Commercial claim verification</h3><p>Capability with no recorded evidence → <span class=\"verdict warn\">NOT DETERMINABLE</span></p><p>LSI abstains: I found no governed evidence that supports or contradicts it, so I can neither confirm nor rule it out. Correct abstention is a result, not a failure.</p>",
"demo.r3":"<h3>Departure simulation — hypothesis, it has not happened</h3><ul><li>Marta Ruiz's documented knowledge: remains, with provenance and history.</li><li>Knowledge recorded only through Marta (billing legacy): becomes an <span class=\"warn\">identified responsibility gap</span>; proposed action: transfer and document.</li><li>Automatically assigned substitute: <strong>none</strong>. Assignment would be a recorded human decision with reason and provenance.</li><li>Recorded reality modified by the simulation: <strong>no</strong>.</li></ul>",
"demo.r4":"<h3>Payments deactivation simulation — hypothesis</h3><ul><li>The claim “Bluebird can use payments on v2”, currently supported, would become <span class=\"bad\">contradicted</span> and would need re-verification.</li><li>Hypothetical PCC = 1, labelled as hypothetical: it is <strong>never added</strong> to the real accumulated PCC.</li><li>Facts, hypotheses and consequences are shown on separate planes; the recorded reality remains intact.</li></ul>"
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
document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll("[data-lang-btn]").forEach(function(b){
    b.addEventListener("click",function(){apply(b.dataset.langBtn);});
  });
  apply(initial());
});
})();
