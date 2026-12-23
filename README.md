# LIVE / LSI — presencia pública

Web corporativa de LIVE (Human–Software Synergy Intelligence), página de
producto de LSI (Live Software Intelligence) y demostración pública
controlada con datos sintéticos.

**Creación y autoría de esta presencia pública: Ana Ventura.**

© 2026 Ana Ventura. Todos los derechos reservados sobre los textos, el
código de esta web y los materiales originales publicados en este sitio.
No se autoriza su reproducción, redistribución o explotación comercial sin
autorización previa y por escrito de su titular, salvo los usos permitidos
por la ley. Este aviso no pretende monopolizar ideas, métodos o conceptos
abstractos ni sustituye la protección que corresponda a cada activo.

Este repositorio contiene **solo** la presencia pública estática. El código
de LSI, su arquitectura y su desarrollo viven en un repositorio separado con
acceso controlado; publicar esta web no publica la tecnología.

- `/` — LIVE: visión, tesis y propuesta de valor.
- `/lsi/` — LSI: problema, capacidades y arquitectura conceptual. Primera
  entrada comercial: Verified Commercial Claims; Verified Change
  Intelligence es una capacidad transversal. La orquestación de modelos,
  APIs, conectores y agentes está diseñada para el producto; la demo pública
  no usa modelos ni conectores reales.
- `/demo/` — recorrido guiado sintético de 9 pasos más un ciclo ejecutable
  en el navegador: contradicción con evidencias, decisión humana que
  gobierna las operaciones posteriores (no prometer / prometer asumiendo el
  riesgo / escalar), cambio de configuración sintético, reverificación
  explícita e historial. Northstar Software, Orbit Billing y Bluebird
  Health son ficticios. No es un entorno de producción, no usa datos
  reales y no acredita validación empresarial, clientes ni ahorros.

Estado honesto: prototipo y escaparate público bilingüe ES/EN. En esta
fase no se ofrecen pilotos ni servicios comerciales.

Sobre el historial de la demo: es append-only **en la lógica de la
aplicación** —la interfaz añade eventos y no reescribe los anteriores—,
pero se persiste en `localStorage` del navegador, que cualquier persona
con acceso a ese navegador puede editar o borrar. No es un registro
centralizado ni una persistencia empresarial; el reinicio explícito borra
el estado guardado.

Verificación: `tools/check_public_site.py` comprueba las rutas públicas,
los textos clave ES/EN, la ausencia de textos obsoletos (incluido este
README) y, con copia local, la igualdad de bytes servidos y del
repositorio. No hay CI automático web publicado; sus resultados son
evidencia de quien lo ejecuta, no verificación independiente.

Transparencia y privacidad: las cuatro rutas declaran en ES/EN que
LIVE / LSI es un proyecto personal e independiente de Ana Ventura, fuera de
su actividad laboral y con medios propios, sin servicios comerciales en esta
fase ni representación de ninguna organización o empleador. También informan
de la medición agregada de visitas con Cloudflare Web Analytics (sin cookies
según Cloudflare; la IP llega a Cloudflare, EE. UU.), su finalidad, base
jurídica, conservación y derechos ante la AEPD.
