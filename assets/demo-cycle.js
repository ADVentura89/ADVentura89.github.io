/* LIVE / LSI — executable synthetic cycle: contradiction -> human decision
   -> configuration change -> needs re-verification -> re-verification.
   State persists in localStorage; explicit reset clears it. Synthetic only. */
(function () {
  "use strict";
  var KEY = "lsi-demo-cycle-v2";
  var EVIDENCE = ["slack:slack-sales-8841", "ledgerflow-config:bluebird-health-config-v11"];

  function initialState(now) {
    return {
      configVersion: 11, configValue: "disabled",
      verdict: "contradicted", freshness: "current", pcc: 1,
      decision: null, riskAssumed: false, incidents: 0,
      history: [{ type: "contradiction", ts: now, evidence: EVIDENCE.slice() }]
    };
  }
  var OPTIONS = ["no-promise", "promise-anyway", "escalate"];
  function adjudicate(state, input, now) {
    if (!input || OPTIONS.indexOf(input.option) < 0 || !input.responsible || !input.justification) {
      return { ok: false, error: "missing-fields" };
    }
    if (state.verdict === "supported" && state.freshness === "current") {
      return { ok: false, error: "cycle-closed" };
    }
    var previous = state.decision ? state.decision.option : null;
    state.decision = {
      option: input.option, responsible: input.responsible,
      justification: input.justification, ts: now, evidence: EVIDENCE.slice()
    };
    state.riskAssumed = input.option === "promise-anyway";
    /* Append-only: changing the decision adds history, never rewrites it. */
    state.history.push({ type: "decision", ts: now, option: input.option,
      previousOption: previous, responsible: input.responsible,
      justification: input.justification, evidence: EVIDENCE.slice(),
      escalationResolution: previous === "escalate" });
    if (input.option === "promise-anyway") {
      /* Promising against evidence is recorded as an incident; it does not
         whiten the claim: verdict stays contradicted, PCC unchanged. */
      state.incidents = (state.incidents || 0) + 1;
      state.verdict = "contradicted";
      state.history.push({ type: "incident", ts: now, option: input.option,
        responsible: input.responsible, evidence: EVIDENCE.slice() });
    }
    return { ok: true };
  }
  function applyConfigChange(state, now) {
    if (!state.decision) return { ok: false, error: "decision-required" };
    /* The decision governs: only "no-promise" may proceed to fix + re-verify. */
    if (state.decision.option === "promise-anyway") return { ok: false, error: "risk-assumed-blocks-change" };
    if (state.decision.option === "escalate") return { ok: false, error: "escalated-blocks-change" };
    if (state.configVersion !== 11) return { ok: false, error: "already-applied" };
    state.configVersion = 12; state.configValue = "enabled";
    /* Freshness changes; verdict does NOT become supported automatically. */
    state.freshness = "needs-reverification";
    state.history.push({ type: "config-change", ts: now,
      evidence: ["ledgerflow-config:bluebird-health-config-v12"] });
    return { ok: true };
  }
  function reverify(state, now) {
    if (state.freshness !== "needs-reverification") {
      return { ok: false, error: "not-needed" };
    }
    if (!state.decision || state.decision.option !== "no-promise") {
      return { ok: false, error: "decision-blocks-reverification" };
    }
    state.verdict = state.configValue === "enabled" ? "supported" : "contradicted";
    state.freshness = "current";
    state.history.push({ type: "reverification", ts: now, verdict: state.verdict,
      evidence: ["ledgerflow-config:bluebird-health-config-v" + state.configVersion] });
    return { ok: true };
  }

  /* Single source of truth for which controls render enabled. */
  function uiState(state) {
    var decided = !!state.decision;
    var changed = state.configVersion === 12;
    var done = state.freshness === "current" && state.verdict === "supported";
    return {
      decided: decided, changed: changed, done: done,
      canChange: decided && state.decision.option === "no-promise" && !changed,
      canReverify: state.freshness === "needs-reverification" && decided &&
        state.decision.option === "no-promise",
      /* Justification stays editable while changing a decision; only a
         closed cycle disables the form. */
      formDisabled: done
    };
  }
  /* Selecting a different decision must not inherit the previous
     justification: clear it so a fresh rationale is required. The
     append-only history keeps the justification already recorded. */
  function draftForOption(draft, option) {
    var changed = !!draft.option && draft.option !== option;
    return { option: option, responsible: draft.responsible,
      justification: changed ? "" : draft.justification };
  }
  var api = { KEY: KEY, EVIDENCE: EVIDENCE, initialState: initialState,
    adjudicate: adjudicate, applyConfigChange: applyConfigChange,
    reverify: reverify, uiState: uiState, draftForOption: draftForOption };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  if (typeof document === "undefined") return;

  function t(k) { return window.LSI_I18N ? window.LSI_I18N.t(k) : k; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && s.history) return { state: s, restored: true };
      }
    } catch (e) {}
    return { state: initialState(new Date().toISOString()), restored: false };
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  /* A returning visitor must be told a saved cycle exists; a first visit
     shows no notice and stores nothing until the first recorded action. */
  var loaded = load();
  var state = loaded.state, restored = loaded.restored;
  var root = document.getElementById("exec-cycle");
  if (!root) return;
  var draft = { option: "", responsible: "", justification: "" };
  var errorKey = "";

  function verdictLabel() {
    var v = t("exec.verdict." + state.verdict);
    var f = t("exec.freshness." + state.freshness);
    var cls = state.verdict === "supported" ? "ok" : "bad";
    if (state.freshness === "needs-reverification") cls = "warn";
    return "<span class='verdict " + cls + "'>" + esc(v) + " · " + esc(f) + "</span>";
  }
  function historyHtml() {
    return "<ol class='exec-history'>" + state.history.map(function (h) {
      var when = new Date(h.ts).toLocaleString(
        window.LSI_I18N && window.LSI_I18N.lang === "en" ? "en-GB" : "es-ES");
      var extra = "";
      if (h.type === "decision") {
        extra = " — " + esc(t("exec.option." + h.option)) + " · " +
          esc(h.responsible) + ": «" + esc(h.justification) + "»";
      }
      if (h.type === "incident") extra = " — " + esc(h.responsible || "");
      if (h.type === "decision" && h.previousOption) extra += " (" + esc(t("exec.supersedes")) + " " + esc(t("exec.option." + h.previousOption)) + ")";
      if (h.type === "reverification") extra = " → " + esc(t("exec.verdict." + h.verdict));
      var label = h.type === "decision" && h.escalationResolution ?
        t("exec.event.escalation-resolution") : t("exec.event." + h.type);
      return "<li><strong>" + esc(label) + "</strong> · " +
        esc(when) + extra + "<br><small>" + esc((h.evidence || []).join(" · ")) +
        "</small></li>";
    }).join("") + "</ol>";
  }
  function render() {
    var ui = uiState(state);
    var decided = ui.decided, changed = ui.changed, done = ui.done;
    var canChange = ui.canChange, canReverify = ui.canReverify;
    var opts = ["no-promise", "promise-anyway", "escalate"].map(function (o) {
      return "<label class='exec-opt'><input type='radio' name='exec-option' value='" + o + "'" +
        (draft.option === o ? " checked" : "") + (done ? " disabled" : "") +
        "> " + esc(t("exec.option." + o)) + "</label>";
    }).join("");
    var restoredHtml = "";
    if (restored) {
      var last = state.history[state.history.length - 1];
      var when = last && last.ts ? new Date(last.ts).toLocaleString(
        window.LSI_I18N && window.LSI_I18N.lang === "en" ? "en-GB" : "es-ES") : "";
      restoredHtml = "<div class='note' role='status'><p>" + esc(t("exec.restored")
        .replace("{status}", t(done ? "exec.restored.done" : "exec.restored.in-progress"))
        .replace("{date}", when)) + "</p><button type='button' class='btn' id='exec-reset-top'>" +
        esc(t("exec.reset")) + "</button></div>";
    }
    root.innerHTML =
      "<h2>" + esc(t("exec.h")) + "</h2>" + restoredHtml +
      "<p>" + t("exec.intro") + "</p>" +
      "<p>" + esc(t("exec.claim")) + " → " + verdictLabel() + "</p>" +
      "<ul><li>" + esc(t("exec.ev.commercial")) +
        " <code>available</code> — <code>slack:slack-sales-8841</code></li>" +
      "<li>" + esc(t("exec.ev.config")) + " <code>" + esc(state.configValue) +
        "</code> — <code>ledgerflow-config:bluebird-health-config-v" +
        state.configVersion + "</code></li>" +
      "<li>PCC = " + state.pcc + " · " + esc(t("exec.scope")) + "</li></ul>" +
      "<fieldset class='exec-form'><legend>" + esc(t("exec.decision.h")) + "</legend>" +
      opts +
      "<label>" + esc(t("exec.responsible")) +
      " <input type='text' id='exec-responsible' value='" + esc(draft.responsible) + "'" +
      (done ? " disabled" : "") + "></label>" +
      "<label>" + esc(t("exec.justification")) +
      " <textarea id='exec-justification' rows='2'" + (done ? " disabled" : "") +
      ">" + esc(draft.justification) + "</textarea></label>" +
      (errorKey ? "<p class='warn' role='alert'>" + esc(t(errorKey)) + "</p>" : "") +
      "<button type='button' class='btn' id='exec-adjudicate'" +
      (done ? " disabled" : "") + ">" + esc(t(decided ? "exec.change-decision" : "exec.adjudicate")) + "</button></fieldset>" +
      "<div class='exec-actions'>" +
      "<button type='button' class='choice' id='exec-change'" +
      (!canChange ? " disabled" : "") + ">" + esc(t("exec.change")) + "</button>" +
      "<button type='button' class='choice' id='exec-reverify'" +
      (!canReverify ? " disabled" : "") + ">" +
      esc(t("exec.reverify")) + "</button>" +
      "<button type='button' class='choice' id='exec-reset'>" +
      esc(t("exec.reset")) + "</button></div>" +
      (state.riskAssumed ? "<p class='warn' role='alert'>" + esc(t("exec.risk-note")) + "</p>" : "") +
      (decided && state.decision.option === "escalate" ? "<p class='warn'>" + esc(t("exec.escalate-note")) + "</p>" : "") +
      (changed && !done ? "<p class='warn'>" + esc(t("exec.needs-note")) + "</p>" : "") +
      (done ? "<p class='ok'>" + esc(t("exec.done-note")) + "</p>" : "") +
      "<h3>" + esc(t("exec.history.h")) + "</h3>" + historyHtml() +
      "<p><small>" + esc(t("exec.persist-note")) + "</small></p>";
    bind();
  }
  function readDraft() {
    var r = root.querySelector("input[name='exec-option']:checked");
    if (r) draft.option = r.value;
    var resp = document.getElementById("exec-responsible");
    var just = document.getElementById("exec-justification");
    if (resp) draft.responsible = resp.value.trim();
    if (just) draft.justification = just.value.trim();
  }
  function bind() {
    if (root.querySelectorAll) {
      root.querySelectorAll("input[name='exec-option']").forEach(function (radio) {
        radio.addEventListener("change", function () {
          var resp = document.getElementById("exec-responsible");
          var just = document.getElementById("exec-justification");
          if (resp) draft.responsible = resp.value.trim();
          if (just) draft.justification = just.value.trim();
          draft = draftForOption(draft, radio.value);
          if (just) just.value = draft.justification;
        });
      });
    }
    var adj = document.getElementById("exec-adjudicate");
    if (adj) adj.addEventListener("click", function () {
      readDraft();
      var res = adjudicate(state, draft, new Date().toISOString());
      errorKey = res.ok ? "" : "exec.error.missing";
      if (res.ok) save(state);
      render();
    });
    var ch = document.getElementById("exec-change");
    if (ch) ch.addEventListener("click", function () {
      readDraft();
      if (applyConfigChange(state, new Date().toISOString()).ok) save(state);
      render();
    });
    var rv = document.getElementById("exec-reverify");
    if (rv) rv.addEventListener("click", function () {
      readDraft();
      if (reverify(state, new Date().toISOString()).ok) save(state);
      render();
    });
    var doReset = function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      state = initialState(new Date().toISOString()); restored = false;
      draft = { option: "", responsible: "", justification: "" }; errorKey = "";
      render();
    };
    var rs = document.getElementById("exec-reset");
    if (rs) rs.addEventListener("click", doReset);
    var rsTop = document.getElementById("exec-reset-top");
    if (rsTop) rsTop.addEventListener("click", doReset);
  }
  document.addEventListener("lsi:langchange", function () { readDraft(); render(); });
  render();
})();
