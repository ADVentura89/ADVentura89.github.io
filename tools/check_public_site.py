#!/usr/bin/env python3
"""Verify the public LIVE/LSI site independently of whoever deployed it.

Downloads the three public routes plus assets/i18n.js with cache-busting,
checks HTTP status, key factual claims (ES/EN), forbidden stale claims,
the ES/EN selector and authorship signature, and — when a local checkout
of the expected commit is available — that the served bytes match the
repository files exactly (sha256). Exit code is non-zero on any failure.

Usage:
  python3 tools/check_public_site.py --expected-commit <sha> [--local-root .]
  python3 tools/check_public_site.py --base-url http://127.0.0.1:8000 --local-root .
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROUTES = {
    "home": ("", "index.html"),
    "lsi": ("lsi/", "lsi/index.html"),
    "demo": ("demo/", "demo/index.html"),
    "i18n": ("assets/i18n.js", "assets/i18n.js"),
    "cycle": ("assets/demo-cycle.js", "assets/demo-cycle.js"),
    "readme": ("README.md", "README.md"),
    "experience": ("experience/", "experience/index.html"),
}

# (criterion, route-or-'all', kind, needle)  kind: present | absent
CHECKS = [
    ("selector ES present", "home", "present", 'data-lang-btn="es"'),
    ("selector EN present", "home", "present", 'data-lang-btn="en"'),
    ("selector ES present", "lsi", "present", 'data-lang-btn="es"'),
    ("selector EN present", "lsi", "present", 'data-lang-btn="en"'),
    ("selector ES present", "demo", "present", 'data-lang-btn="es"'),
    ("selector EN present", "demo", "present", 'data-lang-btn="en"'),
    ("authorship signature ES", "home", "present", "© 2026 Ana Ventura"),
    ("authorship signature ES", "lsi", "present", "© 2026 Ana Ventura"),
    ("authorship signature ES", "demo", "present", "© 2026 Ana Ventura"),
    ("authorship signature EN", "i18n", "present", "All rights reserved"),
    ("Verified Commercial Claims first entry ES", "home", "present",
     "primera aplicación es <strong>Verified Commercial Claims</strong>, demostrada en sintético y sin validar en una organización real"),
    ("Verified Commercial Claims first entry EN", "i18n", "present",
     "first application is <strong>Verified Commercial Claims</strong>, demonstrated synthetically and not validated in a real organisation"),
    ("Verified Change Intelligence transversal ES", "home", "present",
     "capacidad transversal"),
    ("no pilots offered ES", "home", "present", "no se ofrecen pilotos"),
    ("no pilots offered EN", "i18n", "present", "No pilots or commercial services"),
    ("LSI first entry heading ES", "lsi", "present",
     "Primera aplicación: Verified Commercial Claims — demostrada en sintético, sin validar en una organización real"),
    ("LSI first entry heading EN", "i18n", "present",
     "First application: Verified Commercial Claims — demonstrated synthetically, not validated in a real organisation"),
    ("VCC not a commercial offer ES", "lsi", "present",
     "En esta fase no es una oferta comercial"),
    ("VCC not a commercial offer EN", "i18n", "present",
     "At this stage it is not a commercial offer"),
    ("no VCC conceptual-planned contradiction ES home", "home", "absent",
     "aplicación conceptual prevista"),
    ("no VCC conceptual-planned contradiction ES lsi", "lsi", "absent",
     "aplicación conceptual prevista"),
    ("no VCC conceptual-planned contradiction ES/EN i18n", "i18n", "absent",
     "planned conceptual application"),
    ("no VCI planned-only wording ES lsi", "lsi", "absent",
     "capacidad transversal prevista"),
    ("no VCI planned-only wording EN i18n", "i18n", "absent",
     "planned transversal capability"),
    ("experience mobile shell single column", "experience", "present",
     "@media(max-width:760px){.experience-shell{grid-template-columns:minmax(0,1fr)}"),
    ("experience mobile stats single column", "experience", "present",
     ".stats{grid-template-columns:minmax(0,1fr)}"),
    ("experience mobile stat row layout", "experience", "present",
     ".stat{display:flex;align-items:center;gap:.75rem}"),
    ("experience no mobile stats 3col overflow", "experience", "absent",
     ".stats{grid-template-columns:repeat(3,1fr)}}"),
    ("designed to orchestrate ES", "lsi", "present", "diseñado para orquestar"),
    ("designed to orchestrate EN", "i18n", "present", "designed to orchestrate"),
    ("fictional customer labelled ES (LSI)", "lsi", "present", "cliente ficticio"),
    ("fictional customer labelled ES (demo)", "demo", "present", "cliente ficticio"),
    ("fictional customer labelled EN", "i18n", "present", "fictional customer"),
    ("guided journey cure synthetic ES", "demo", "present", "De la fragmentación a la inteligencia conectada"),
    ("guided journey steps ES", "i18n", "present", "1 · La fragmentación"),
    ("guided journey steps EN", "i18n", "present", "1 · Fragmentation"),
    ("guided journey decision ES", "i18n", "present", "Decisión humana registrada"),
    ("guided journey verification EN", "i18n", "present", "Subsequent verification"),
    ("PCC defined ES", "i18n", "present", "contradicción comercial prevenida"),
    ("PCC defined EN", "i18n", "present", "Prevented Commercial Contradiction"),
    ("demonstrates/not ES", "i18n", "present", "Qué no demuestra:"),
    ("demonstrates/not EN", "i18n", "present", "What it does not demonstrate:"),
    ("no enterprise validation claim ES", "i18n", "present", "validación empresarial aún no se ha realizado"),
    ("executable cycle panel", "demo", "present", 'id="exec-cycle"'),
    ("executable cycle script", "demo", "present", "demo-cycle.js"),
    ("versioned cycle asset (anti-cache)", "demo", "present", "demo-cycle.js?v="),
    ("versioned i18n asset (anti-cache)", "demo", "present", "i18n.js?v="),
    ("uiState render logic", "cycle", "present", "function uiState"),
    ("executable cycle ES", "i18n", "present", "Ciclo ejecutable: decisión y reverificación"),
    ("executable cycle EN", "i18n", "present", "Executable cycle: decision and re-verification"),
    ("needs re-verification ES", "i18n", "present", "Necesita reverificación"),
    ("needs re-verification EN", "i18n", "present", "Needs re-verification"),
    ("localStorage persistence", "cycle", "present", "lsi-demo-cycle-v2"),
    ("decision governs change", "cycle", "present", "risk-assumed-blocks-change"),
    ("escalation blocks change", "cycle", "present", "escalated-blocks-change"),
    ("risk note ES", "i18n", "present", "Riesgo asumido"),
    ("risk note EN", "i18n", "present", "Risk assumed"),
    ("no auto-supported guard", "cycle", "present", "needs-reverification"),
    ("change button disabled after v12 (uiState)", "cycle", "present",
     'canChange: decided && state.decision.option === "no-promise" && !changed'),
    ("justification editable on change", "cycle", "absent",
     '(decided ? " disabled" : "")'),
    ("escalation resolution recorded", "cycle", "present", "escalationResolution"),
    ("escalation resolution ES", "i18n", "present", "Resolución del escalado registrada"),
    ("escalation resolution EN", "i18n", "present", "Escalation resolution recorded"),
    ("saved-cycle notice ES", "i18n", "present",
     "Hay un ciclo guardado en este navegador"),
    ("saved-cycle notice EN", "i18n", "present",
     "A saved cycle was found in this browser"),
    ("saved-cycle notice accessible status", "cycle", "present",
     "role='status'"),
    ("saved-cycle notice only when restored", "cycle", "present",
     "restored: true"),
    ("justification cleared on decision change", "cycle", "present",
     'justification: changed ? "" : draft.justification'),
    ("README current demo described", "readme", "present", "ciclo ejecutable"),
    ("README fictional labelled", "readme", "present", "Bluebird"),
    ("README no pilots", "readme", "present", "no se ofrecen pilotos"),
    ("README append-only scoped to app logic", "readme", "present",
     "append-only **en la lógica de la"),
    ("README localStorage editable disclosed", "readme", "present",
     "puede editar o borrar"),
    ("README no CI disclosed", "readme", "present", "No hay CI automático web"),
    ("LinkedIn contact home", "home", "present", "https://www.linkedin.com/in/anadeliaventura/"),
    ("LinkedIn contact lsi", "lsi", "present", "https://www.linkedin.com/in/anadeliaventura/"),
    ("LinkedIn contact demo", "demo", "present", "https://www.linkedin.com/in/anadeliaventura/"),
    ("LinkedIn contact experience", "experience", "present", "https://www.linkedin.com/in/anadeliaventura/"),
    ("LinkedIn creator framing ES", "i18n", "present", "Creado por Ana Ventura"),
    ("LinkedIn creator framing EN", "i18n", "present", "Created by Ana Ventura"),
    ("authorship signature experience", "experience", "present", "© 2026 Ana Ventura"),
    ("IP section heading ES home", "home", "present", "Autoría y propiedad intelectual"),
    ("IP section heading ES lsi", "lsi", "present", "Autoría y propiedad intelectual"),
    ("IP section heading EN", "i18n", "present", "Authorship and intellectual property"),
    ("IP original initiative ES", "home", "present", "iniciativa original concebida y desarrollada por Ana Ventura"),
    ("IP original initiative EN", "i18n", "present", "original initiative conceived and developed by Ana Ventura"),
    ("IP no rights transfer ES", "lsi", "present", "no implica cesión de derechos"),
    ("IP no rights transfer EN", "i18n", "present", "does not imply any transfer of rights"),
    ("IP third-party licences ES", "home", "present", "componentes de terceros permanecen sujetos"),
    ("IP third-party licences EN", "i18n", "present", "Third-party components remain subject"),
    ("IP footer brief demo", "demo", "present", "sin cesión de derechos ni autorización de reutilización"),
    ("IP footer brief experience", "experience", "present", "sin cesión de derechos ni autorización de reutilización"),
    ("IP footer brief EN", "i18n", "present", "no transfer of rights or authorisation to reuse or exploit"),
    ("no wrong LinkedIn variant martin", "all", "absent", "ana-ventura-martin"),
    ("no wrong LinkedIn variant fernandez", "all", "absent", "ana-ventura-fernandez"),
    ("CTA experience home i18n", "home", "present", 'data-i18n="live.cta3"'),
    ("CTA experience home EN", "i18n", "present", "LIVE Experience · Explore"),
    ("home 10s idea ES", "home", "present", "El conocimiento de una organización no debería perderse"),
    ("home 10s idea EN", "i18n", "present", "knowledge should not be lost between its people, tools and systems"),
    ("home problem heading ES", "home", "present", "1 · El problema: conocimiento fragmentado"),
    ("home problem heading EN", "i18n", "present", "1 · The problem: fragmented knowledge"),
    ("home proposal heading ES", "home", "present", "2 · La propuesta: conectar la realidad"),
    ("home proposal heading EN", "i18n", "present", "2 · The proposal: connecting reality"),
    ("home result heading ES", "home", "present", "3 · El resultado: inteligencia contextual y verificable"),
    ("home result heading EN", "i18n", "present", "3 · The result: contextual, verifiable intelligence"),
    ("home thread phrase ES", "home", "present", "No se trata de almacenar más información"),
    ("home thread phrase EN", "i18n", "present", "It is not about storing more information"),
    ("home LIVE vision card ES", "home", "present", "LIVE · La visión"),
    ("home LSI materialises card EN", "i18n", "present", "LSI · The intelligence that materialises it"),
    ("CTA experience lsi i18n", "lsi", "present", 'data-i18n="lsi.experience.cta"'),
    ("CTA experience lsi EN", "i18n", "present", "Try LIVE Experience"),
    ("CTA experience demo i18n", "demo", "present", 'data-i18n="demo.experience.cta"'),
    ("CTA experience demo EN", "i18n", "present", '"demo.experience.cta":"Enter LIVE Experience'),
    ("demo journey aria i18n", "demo", "present", 'data-i18n-aria="demo.journey.aria"'),
    ("demo journey aria EN", "i18n", "present", '"demo.journey.aria":"Walkthrough"'),
    ("CTA experience demo EN", "i18n", "present", "Enter LIVE Experience · Explore Northstar"),
    ("experience lang query", "experience", "present", 'new URLSearchParams(location.search).get("lang")'),
    ("experience title EN", "experience", "present", "LIVE Experience — Step inside an organization"),
    ("experience language label EN", "experience", "present", 'data-en="Language"'),
    ("experience export label EN", "experience", "present", 't("Exportación","Export")'),
    ("experience footer EN", "experience", "present", 'data-en="All rights reserved."'),
    ("experience timeline bilingual", "experience", "present", "function drawLog()"),
    ("experience step3 ask EN contradiction", "experience", "present",
     "The salesperson checks the status: export should not be promised"),
    ("experience step3 ask EN no contradiction", "experience", "present",
     "The salesperson checks what is and is not recorded"),
    ("experience step3 ask ES contradiction", "experience", "present",
     "La comercial consulta el estado: no debe prometerse"),
    ("experience step3 no single-arg add (undefined EN)", "experience", "absent",
     "add(s.contradiction?t("),
    ("assets version m experience", "experience", "present", "style.css?v=20261222m"),
    ("demo journey aria ES", "i18n", "present", '"demo.journey.aria":"Recorrido"'),
    ("assets version 20261224a home", "home", "present", "assets/i18n.js?v=20261224a"),
    ("assets version 20261224a demo", "demo", "present", "assets/i18n.js?v=20261224a"),
    ("assets version 20261224a lsi", "lsi", "present", "../assets/i18n.js?v=20261224a"),
    ("saved-cycle reset visible in notice", "cycle", "present", "exec-reset-top"),
    ("IP footer not redundant long notice", "all", "absent", "elementos originales sin autorización previa y expresa de Ana Ventura, salvo los usos permitidos"),
    # Forbidden stale / over-claiming text, checked on every route incl. README.
    ("no internal commit reference", "all", "absent", "85a8c3e"),
    ("no GitHub profile shown", "all", "absent", "github.com/Ana-Ventura"),
    ("no value-test invitation ES", "all", "absent", "prueba de valor"),
    ("no value-test invitation EN", "all", "absent", "value test, contact"),
    ("no present-tense orchestration ES", "all", "absent", "Orquesta modelos"),
    ("no present-tense orchestration EN", "all", "absent", "orchestrates existing"),
    ("no stale commercial hierarchy ES", "all", "absent",
     "primera solución comercial es Verified Change Intelligence"),
    ("no stale commercial hierarchy EN", "all", "absent",
     "first commercial solution is Verified Change Intelligence"),
    ("Cloudflare beacon home", "home", "present", "static.cloudflareinsights.com/beacon.min.js"),
    ("Cloudflare beacon lsi", "lsi", "present", "static.cloudflareinsights.com/beacon.min.js"),
    ("Cloudflare beacon demo", "demo", "present", "static.cloudflareinsights.com/beacon.min.js"),
    ("Cloudflare beacon experience", "experience", "present", "static.cloudflareinsights.com/beacon.min.js"),
    ("Cloudflare token home", "home", "present", "dfa38004ec384f8cbf4a931156e8f282"),
    ("Cloudflare token lsi", "lsi", "present", "dfa38004ec384f8cbf4a931156e8f282"),
    ("Cloudflare token demo", "demo", "present", "dfa38004ec384f8cbf4a931156e8f282"),
    ("Cloudflare token experience", "experience", "present", "dfa38004ec384f8cbf4a931156e8f282"),
    ("no Cloudflare placeholder", "all", "absent", "REPLACE_WITH_CLOUDFLARE_TOKEN"),
    ("no Google Analytics home", "home", "absent", "googletagmanager.com"),

    # Transparency (Sobre el proyecto) + privacy notice, all four routes ES/EN.
    ("about heading ES home", "home", "present", "Sobre el proyecto"),
    ("about heading ES lsi", "lsi", "present", "Sobre el proyecto"),
    ("about heading ES demo", "demo", "present", "Sobre el proyecto"),
    ("about heading ES experience", "experience", "present", "Sobre el proyecto"),
    ("about heading EN i18n", "i18n", "present", "About the project"),
    ("about heading EN experience", "experience", "present", "About the project"),
    ("about personal independent ES home", "home", "present", "proyecto personal e independiente"),
    ("about personal independent ES lsi", "lsi", "present", "proyecto personal e independiente"),
    ("about personal independent ES demo", "demo", "present", "proyecto personal e independiente"),
    ("about personal independent ES experience", "experience", "present", "proyecto personal e independiente"),
    ("about personal independent EN i18n", "i18n", "present", "personal, independent project"),
    ("about personal independent EN experience", "experience", "present", "personal, independent project"),
    ("about outside employment ES home", "home", "present", "fuera de su actividad laboral, con medios y recursos propios"),
    ("about outside employment ES demo", "demo", "present", "fuera de su actividad laboral, con medios y recursos propios"),
    ("about outside employment ES experience", "experience", "present", "fuera de su actividad laboral, con medios y recursos propios"),
    ("about outside employment EN i18n", "i18n", "present", "outside her employment, with her own means and resources"),
    ("about outside employment EN experience", "experience", "present", "outside her employment, with her own means and resources"),
    ("about no employer represented ES home", "home", "present", "ni representa a ninguna organización o empleador"),
    ("about no employer represented ES lsi", "lsi", "present", "ni representa a ninguna organización o empleador"),
    ("about no employer represented ES demo", "demo", "present", "ni representa a ninguna organización o empleador"),
    ("about no employer represented ES experience", "experience", "present", "ni representa a ninguna organización o empleador"),
    ("about no employer represented EN i18n", "i18n", "present", "does not represent any organisation or employer"),
    ("about no employer represented EN experience", "experience", "present", "does not represent any organisation or employer"),
    ("privacy heading ES home", "home", "present", "Privacidad y medición de visitas"),
    ("privacy heading ES lsi", "lsi", "present", "Privacidad y medición de visitas"),
    ("privacy heading ES demo", "demo", "present", "Privacidad y medición de visitas"),
    ("privacy heading ES experience", "experience", "present", "Privacidad y medición de visitas"),
    ("privacy heading EN i18n", "i18n", "present", "Privacy and visit measurement"),
    ("privacy heading EN experience", "experience", "present", "Privacy and visit measurement"),
    ("privacy controller ES home", "home", "present", "Responsable: Ana Ventura"),
    ("privacy controller ES demo", "demo", "present", "Responsable: Ana Ventura"),
    ("privacy controller ES experience", "experience", "present", "Responsable: Ana Ventura"),
    ("privacy controller EN i18n", "i18n", "present", "Controller: Ana Ventura"),
    ("privacy controller EN experience", "experience", "present", "Controller: Ana Ventura"),
    ("privacy Cloudflare Inc ES home", "home", "present", "Cloudflare Web Analytics (Cloudflare, Inc., EE. UU.)"),
    ("privacy Cloudflare Inc ES demo", "demo", "present", "Cloudflare Web Analytics (Cloudflare, Inc., EE. UU.)"),
    ("privacy Cloudflare Inc ES experience", "experience", "present", "Cloudflare Web Analytics (Cloudflare, Inc., EE. UU.)"),
    ("privacy Cloudflare Inc EN i18n", "i18n", "present", "Cloudflare Web Analytics (Cloudflare, Inc., USA)"),
    ("privacy Cloudflare Inc EN experience", "experience", "present", "Cloudflare Web Analytics (Cloudflare, Inc., USA)"),
    ("privacy legitimate interest ES home", "home", "present", "interés legítimo en medir la audiencia"),
    ("privacy legitimate interest ES demo", "demo", "present", "interés legítimo en medir la audiencia"),
    ("privacy legitimate interest ES experience", "experience", "present", "interés legítimo en medir la audiencia"),
    ("privacy legitimate interest EN i18n", "i18n", "present", "legitimate interest in measuring audience"),
    ("privacy legitimate interest EN experience", "experience", "present", "legitimate interest in measuring audience"),
    ("privacy no cookies ES home", "home", "present", "no usa cookies ni almacenamiento local"),
    ("privacy no cookies ES demo", "demo", "present", "no usa cookies ni almacenamiento local"),
    ("privacy no cookies ES experience", "experience", "present", "no usa cookies ni almacenamiento local"),
    ("privacy no cookies EN i18n", "i18n", "present", "does not use cookies or local storage"),
    ("privacy no cookies EN experience", "experience", "present", "does not use cookies or local storage"),
    ("privacy IP disclosed ES home", "home", "present", "tu dirección IP"),
    ("privacy IP disclosed ES demo", "demo", "present", "tu dirección IP"),
    ("privacy IP disclosed ES experience", "experience", "present", "tu dirección IP"),
    ("privacy IP disclosed EN i18n", "i18n", "present", "your IP address"),
    ("privacy IP disclosed EN experience", "experience", "present", "your IP address"),
    ("privacy DPF ES home", "home", "present", "marco de privacidad de datos UE–EE. UU."),
    ("privacy DPF ES demo", "demo", "present", "marco de privacidad de datos UE–EE. UU."),
    ("privacy DPF ES experience", "experience", "present", "marco de privacidad de datos UE–EE. UU."),
    ("privacy DPF EN i18n", "i18n", "present", "EU–U.S. Data Privacy Framework"),
    ("privacy DPF EN experience", "experience", "present", "EU–U.S. Data Privacy Framework"),
    ("privacy retention ES home", "home", "present", "durante 7 días"),
    ("privacy retention ES demo", "demo", "present", "durante 7 días"),
    ("privacy retention ES experience", "experience", "present", "durante 7 días"),
    ("privacy retention EN i18n", "i18n", "present", "for 7 days"),
    ("privacy retention EN experience", "experience", "present", "for 7 days"),
    ("privacy six months ES home", "home", "present", "últimos seis meses"),
    ("privacy six months ES experience", "experience", "present", "últimos seis meses"),
    ("privacy six months EN i18n", "i18n", "present", "last six months"),
    ("privacy six months EN experience", "experience", "present", "last six months"),
    ("privacy rights ES home", "home", "present", "derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad"),
    ("privacy rights ES demo", "demo", "present", "derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad"),
    ("privacy rights ES experience", "experience", "present", "derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad"),
    ("privacy rights EN i18n", "i18n", "present", "rights of access, rectification, erasure, objection, restriction and portability"),
    ("privacy rights EN experience", "experience", "present", "rights of access, rectification, erasure, objection, restriction and portability"),
    ("privacy AEPD ES home", "home", "present", "Agencia Española de Protección de Datos (AEPD)"),
    ("privacy AEPD ES demo", "demo", "present", "Agencia Española de Protección de Datos (AEPD)"),
    ("privacy AEPD ES experience", "experience", "present", "Agencia Española de Protección de Datos (AEPD)"),
    ("privacy AEPD EN i18n", "i18n", "present", "Agencia Española de Protección de Datos (AEPD)"),
    ("privacy AEPD EN experience", "experience", "present", "Agencia Española de Protección de Datos (AEPD)"),
    ("privacy GitHub Pages hosting ES home", "home", "present", "GitHub Pages (GitHub, Inc., EE. UU.)"),
    ("privacy GitHub Pages hosting EN i18n", "i18n", "present", "GitHub Pages (GitHub, Inc., USA)"),

]


# (criterion, route, earlier needle, later needle): home comprehension order
# problema -> propuesta -> resultado -> tesis/tecnología -> producto LSI.
ORDER_CHECKS = [
    ("home order problem before proposal", "home",
     "1 · El problema: conocimiento fragmentado", "2 · La propuesta: conectar la realidad"),
    ("home order proposal before result", "home",
     "2 · La propuesta: conectar la realidad", "3 · El resultado: inteligencia contextual y verificable"),
    ("home order result before thesis", "home",
     "3 · El resultado: inteligencia contextual y verificable", 'data-i18n="live.thesis.h"'),
    ("home order thesis before LSI product", "home",
     'data-i18n="live.thesis.h"', 'data-i18n="live.product.h"'),
    ("home order EN problem before proposal", "i18n",
     "1 · The problem: fragmented knowledge", "2 · The proposal: connecting reality"),
    ("home order EN proposal before result", "i18n",
     "2 · The proposal: connecting reality", "3 · The result: contextual, verifiable intelligence"),
]


def fetch(url: str, timeout: float = 20.0) -> tuple[int, bytes]:
    req = urllib.request.Request(url, headers={
        "Cache-Control": "no-cache", "Pragma": "no-cache",
        "User-Agent": "live-lsi-public-site-check/1.0",
    })
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, resp.read()
    except urllib.error.HTTPError as exc:
        return exc.code, exc.read()
    except Exception as exc:  # network error: report as status 0
        return 0, str(exc).encode()


def run_once(base: str, commit: str, local_root: Path | None) -> list[dict]:
    stamp = commit or str(int(time.time()))
    results: list[dict] = []
    bodies: dict[str, bytes] = {}
    for name, (route, local_rel) in ROUTES.items():
        sep = "&" if "?" in route else "?"
        url = f"{base}/{route}{sep}v={stamp}"
        status, body = fetch(url)
        bodies[name] = body
        results.append({"criterion": f"HTTP 200 {name} ({url})",
                        "pass": status == 200, "detail": f"status={status}"})
        if local_root is not None:
            local = local_root / local_rel
            if local.is_file():
                expected = hashlib.sha256(local.read_bytes()).hexdigest()
                served = hashlib.sha256(body).hexdigest()
                results.append({
                    "criterion": f"served bytes match repository file {local_rel}",
                    "pass": served == expected,
                    "detail": f"served sha256={served[:12]} repo sha256={expected[:12]}",
                })
            else:
                results.append({"criterion": f"repository file exists {local_rel}",
                                "pass": False, "detail": "missing in checkout"})
    texts = {k: v.decode("utf-8", "replace") for k, v in bodies.items()}
    for criterion, route, kind, needle in CHECKS:
        targets = texts if route == "all" else {route: texts.get(route, "")}
        for name, text in targets.items():
            found = needle in text
            ok = found if kind == "present" else not found
            results.append({"criterion": f"{criterion} [{name}]", "pass": ok,
                            "detail": f"{kind}: {needle!r}"})
    for criterion, route, earlier, later in ORDER_CHECKS:
        text = texts.get(route, "")
        i, j = text.find(earlier), text.find(later)
        results.append({"criterion": f"{criterion} [{route}]",
                        "pass": i != -1 and j != -1 and i < j,
                        "detail": f"positions {i} < {j}"})
    return results


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--base-url", default="https://ana-ventura.github.io")
    ap.add_argument("--expected-commit", default="")
    ap.add_argument("--local-root", default=None,
                    help="checkout of the expected commit for byte comparison")
    ap.add_argument("--retries", type=int, default=1,
                    help="attempts while waiting for Pages propagation")
    ap.add_argument("--retry-delay", type=float, default=30.0)
    ap.add_argument("--summary-file", default=None,
                    help="append a Markdown summary (e.g. $GITHUB_STEP_SUMMARY)")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    base = args.base_url.rstrip("/")
    local_root = Path(args.local_root) if args.local_root else None
    results: list[dict] = []
    for attempt in range(1, max(1, args.retries) + 1):
        results = run_once(base, args.expected_commit, local_root)
        if all(r["pass"] for r in results) or attempt == args.retries:
            break
        print(f"attempt {attempt}: not yet passing; waiting "
              f"{args.retry_delay:.0f}s for propagation…", flush=True)
        time.sleep(args.retry_delay)

    passed = sum(r["pass"] for r in results)
    lines = [f"## Public site verification — {passed}/{len(results)} PASS",
             f"Base: {base} · Expected commit: {args.expected_commit or '(none)'}", ""]
    for r in results:
        lines.append(f"- {'PASS' if r['pass'] else 'FAIL'} — {r['criterion']} ({r['detail']})")
    report = "\n".join(lines)
    if args.json:
        print(json.dumps({"passed": passed, "total": len(results),
                          "results": results}, ensure_ascii=False, indent=2))
    else:
        print(report)
    if args.summary_file:
        with open(args.summary_file, "a", encoding="utf-8") as fh:
            fh.write(report + "\n")
    return 0 if passed == len(results) else 1


if __name__ == "__main__":
    sys.exit(main())
