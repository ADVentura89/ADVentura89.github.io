/* Node + fake-DOM tests for assets/demo-cycle.js render enable/disable logic. */
"use strict";
const assert = require("assert");
const fs = require("fs");
const vm = require("vm");
const api = require("../assets/demo-cycle.js");
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log("PASS", m); };

// Logic: uiState across the cycle
let s = api.initialState("2026-12-22T00:00:00Z");
ok(!api.uiState(s).canChange && !api.uiState(s).formDisabled, "initial: change disabled, form enabled");
api.adjudicate(s, { option: "no-promise", responsible: "Ana", justification: "evidencia" }, "2026-12-22T00:01:00Z");
ok(api.uiState(s).canChange, "after no-promise: change enabled");
ok(!api.uiState(s).formDisabled, "after decision: justification still editable to change decision");
api.applyConfigChange(s, "2026-12-22T00:02:00Z");
ok(!api.uiState(s).canChange, "after v12: change button disabled");
ok(api.uiState(s).canReverify, "after v12: reverify enabled");
ok(!api.uiState(s).formDisabled, "after v12: justification still editable");
api.reverify(s, "2026-12-22T00:03:00Z");
ok(api.uiState(s).done && api.uiState(s).formDisabled, "closed cycle: form disabled");
ok(!api.uiState(s).canChange && !api.uiState(s).canReverify, "closed cycle: actions disabled");

// Fake DOM: run the browser IIFE and inspect rendered disabled attributes
function fakeDom(saved) {
  const els = {};
  const mk = id => els[id] || (els[id] = { id, value: "", listeners: {},
    addEventListener(ev, fn) { this.listeners[ev] = fn; } });
  const root = { innerHTML: "", querySelector: () => null };
  const store = saved ? { "lsi-demo-cycle-v2": JSON.stringify(saved) } : {};
  const sandbox = {
    console, module: undefined,
    localStorage: { getItem: k => store[k] || null, setItem: (k, v) => store[k] = v,
      removeItem: k => delete store[k] },
    window: { LSI_I18N: { lang: "es", t: k => k } },
    document: { getElementById: id => id === "exec-cycle" ? root : mk(id),
      addEventListener: () => {} },
  };
  sandbox.window.localStorage = sandbox.localStorage;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(__dirname + "/../assets/demo-cycle.js", "utf8"), sandbox);
  return { root, els, store };
}
const btn = (html, id) => new RegExp("id='" + id + "'( disabled)?>").exec(html);

// State after v12, before reverify: change disabled, justification enabled
let s2 = api.initialState("2026-12-22T00:00:00Z");
api.adjudicate(s2, { option: "no-promise", responsible: "Ana", justification: "evidencia" }, "2026-12-22T00:01:00Z");
api.applyConfigChange(s2, "2026-12-22T00:02:00Z");
let d = fakeDom(s2);
ok(btn(d.root.innerHTML, "exec-change")[1] === " disabled", "DOM after v12: change button rendered disabled");
ok(!btn(d.root.innerHTML, "exec-reverify")[1], "DOM after v12: reverify rendered enabled");
ok(/id='exec-justification' rows='2'>/.test(d.root.innerHTML), "DOM after v12: justification rendered enabled");

// State decided, before change: justification enabled for changing decision
let s3 = api.initialState("2026-12-22T00:00:00Z");
api.adjudicate(s3, { option: "escalate", responsible: "Ana", justification: "duda" }, "2026-12-22T00:01:00Z");
d = fakeDom(s3);
ok(/id='exec-justification' rows='2'>/.test(d.root.innerHTML), "DOM after escalate: justification enabled to change decision");
ok(btn(d.root.innerHTML, "exec-change")[1] === " disabled", "DOM after escalate: change disabled");

console.log(n + "/" + n + " PASS");
