// Interfaccia dell'eserciziario: navigazione, schede esercizio, progressi, simulazioni.
(function () {
  "use strict";
  const $ = (sel, el) => (el || document).querySelector(sel);
  const h = (tag, attrs, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "html") el.innerHTML = v;
      else if (v !== undefined && v !== null && v !== false) el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false)
      el.append(kid instanceof Node ? kid : document.createTextNode(kid));
    return el;
  };
  const math = (el) => {
    if (window.renderMathInElement) renderMathInElement(el, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false },
        { left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }],
      throwOnError: false });
    return el;
  };
  const tex = (s, display) => { try { return katex.renderToString(s, { throwOnError: true, displayMode: !!display }); } catch (e) { return null; } };

  // ---------------- Progressi (localStorage) ----------------
  const KEY = "m1chim-progressi-v1";
  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { store = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { } };
  const setStatus = (id, st) => { if (!id) return; if (store[id] === "ok" && st !== "ok") return; store[id] = st; save(); };

  // ---------------- Generatore pseudo-casuale ----------------
  function mulberry(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const newSeed = () => Math.floor(Math.random() * 2 ** 31);

  const LEVEL = { 1: "base", 2: "intermedio", 3: "avanzato" };
  const TAGS = { teoria: "teoria", esonero: "tipo esonero", chimica: "chimica" };
  const PLACEHOLDER = {
    num: "es. 3/4,  sqrt(2)/2,  e^2,  +inf",
    expr: "es. 2*x*cos(x^2)",
    interval: "es. ]-inf,1[ U [2,+inf[",
    tuple: "es. 1, -2, 3" };
  const LABEL = { num: "Risultato:", expr: "Risposta:", interval: "Soluzioni:", tuple: "Risposta:" };
  const KEYS = {
    num: ["sqrt(", "pi", "e^", "log(", "/", "^", "+inf"],
    expr: ["sqrt(", "e^(", "log(", "sin(", "cos(", "atan(", "^", "/"],
    interval: ["]", "[", "-inf", "+inf", " U ", "{", "}", "sqrt(", "R", "vuoto"],
    tuple: [", ", "/", "sqrt("] };

  // ---------------- Una parte con risposta ----------------
  // Restituisce { el, verify(showFeedback) -> true|false|null, reveal() }
  function answerPart(p, onResult) {
    const box = h("div", { class: "answer" });
    const fb = h("div", { class: "feedback", "aria-live": "polite" });
    let result = null;
    const done = (r, msg) => {
      result = r.ok;
      fb.className = "feedback " + (r.ok ? "ok" : "ko");
      fb.innerHTML = "";
      fb.append(h("b", {}, r.ok ? "Corretto!" : "Non è corretto."), r.msg || msg ? " " : "", h("span", { html: Checker.safeHTML(r.msg || msg || "") }));
      math(fb);
      if (onResult) onResult();
      return r.ok;
    };
    const error = (e) => { result = null; fb.className = "feedback warn"; fb.innerHTML = ""; fb.append(e.message || String(e)); math(fb); return null; };

    if (p.type === "mc") {
      const order = p.noShuffle ? p.options.map((_, i) => i) : p.options.map((_, i) => i).sort(() => Math.random() - 0.5);
      const name = "mc" + Math.random().toString(36).slice(2);
      const list = h("div", { class: "options" });
      for (const i of order) list.append(h("label", { class: "opt" }, h("input", { type: "radio", name, value: i }), h("span", { html: Checker.safeHTML(p.options[i]) })));
      math(list);
      const btn = h("button", { class: "btn primary", onclick: () => verify(true) }, "Verifica");
      box.append(list, h("div", { class: "row" }, btn), fb);
      function verify(show) {
        const sel = list.querySelector("input:checked");
        if (!sel) { if (show) error(new Error("Scegli una risposta.")); return null; }
        const r = Checker.check(p, +sel.value);
        list.querySelectorAll(".opt").forEach((o) => o.classList.remove("right", "wrong"));
        sel.parentElement.classList.add(r.ok ? "right" : "wrong");
        return done(r);
      }
      return { el: box, verify, get result() { return result; },
        reveal() { list.querySelectorAll("input").forEach((inp) => { if (+inp.value === p.correct) inp.parentElement.classList.add("right"); }); } };
    }
    if (p.type === "tf") {
      let chosen = null;
      const bV = h("button", { class: "btn tf", onclick: () => { chosen = true; verify(true); } }, "Vero");
      const bF = h("button", { class: "btn tf", onclick: () => { chosen = false; verify(true); } }, "Falso");
      box.append(h("div", { class: "row" }, bV, bF), fb);
      function verify() {
        if (chosen === null) return null;
        const r = Checker.check(p, chosen);
        bV.classList.toggle("sel", chosen === true); bF.classList.toggle("sel", chosen === false);
        return done(r);
      }
      return { el: box, verify, get result() { return result; }, reveal() { (p.answer ? bV : bF).classList.add("right"); } };
    }
    if (p.type === "open") {
      return { el: box, verify: () => null, get result() { return null; }, reveal() { } };
    }
    // campi di testo: num, expr, interval, tuple
    const input = h("input", { type: "text", class: "inp", placeholder: PLACEHOLDER[p.type] || "", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    const prev = h("div", { class: "preview" });
    const updatePrev = () => {
      const t = Checker.preview(p, input.value);
      prev.innerHTML = t ? (tex(t) || "") : (input.value.trim() ? "<span class='muted'>…</span>" : "");
    };
    input.addEventListener("input", updatePrev);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") verify(true); });
    const keys = h("div", { class: "keys" }, (KEYS[p.type] || []).map((k) =>
      h("button", { class: "key", type: "button", tabindex: "-1", onclick: () => {
        const s = input.selectionStart ?? input.value.length, e2 = input.selectionEnd ?? s;
        input.value = input.value.slice(0, s) + k + input.value.slice(e2);
        input.focus(); input.selectionStart = input.selectionEnd = s + k.length; updatePrev();
      } }, k.trim())));
    const label = p.label || LABEL[p.type] || "Risposta:";
    box.append(h("div", { class: "row inputrow" }, h("span", { class: "lbl", html: Checker.safeHTML(label) }), input,
      h("button", { class: "btn primary", onclick: () => verify(true) }, "Verifica")), prev, keys, fb);
    math(box.querySelector(".lbl"));
    function verify() {
      if (!input.value.trim()) return null;
      try { return done(Checker.check(p, input.value)); } catch (e) { return error(e); }
    }
    return { el: box, verify, get result() { return result; }, input,
      reveal() {
        let t = p.answerTex;
        if (!t) {
          if (p.type === "interval") t = Checker.setToTex(Checker.parseSet(p.answer));
          else if (p.type === "tuple") t = "\\left(" + p.answer.map((a) => Checker.texOf(String(a))).join(",\\ ") + "\\right)";
          else t = Checker.texOf(String(p.answer)) + (p.upToConst ? "+C" : "");
        }
        fb.className = "feedback info"; fb.innerHTML = "Risposta attesa: " + (tex(t) || p.answer);
      } };
  }

  // ---------------- Scheda esercizio ----------------
  // opts: { number, chapter, trackId (per i progressi), compact }
  function card(ex, opts) {
    opts = opts || {};
    const id = opts.trackId === undefined ? ex.id : opts.trackId;
    const st = id ? store[id] : null;
    const el = h("article", { class: "card type-" + ex.type + (ex.tag ? " tag-" + ex.tag : "") + (st ? " st-" + st : ""), id: id ? "ex-" + id : null });
    const chap = opts.chapter;
    const secTitle = chap && chap.sections[ex.sec];
    const head = h("header", { class: "card-head" },
      h("span", { class: "num" }, opts.number ? "Esercizio " + opts.number : "Esercizio"),
      h("span", { class: "lvl l" + ex.level, title: "livello " + LEVEL[ex.level] }, "●".repeat(ex.level) + "○".repeat(3 - ex.level)),
      ex.tag ? h("span", { class: "tag " + ex.tag }, TAGS[ex.tag] || ex.tag) : null,
      ex.sec ? h("span", { class: "ref", title: secTitle ? "Appunti: " + ex.sec + " " + secTitle.replace(/\$/g, "") : "" }, "Appunti §" + ex.sec) : null,
      h("span", { class: "status" }, st === "ok" ? "✓ risolto" : st === "ko" ? "da rivedere" : ""));
    const body = h("div", { class: "card-body" }, h("div", { class: "text", html: Checker.safeHTML(ex.text) }));
    el.append(head, body);

    const parts = [];
    const refresh = () => {
      if (!parts.length) return;
      const res = parts.map((p) => p.result);
      if (res.every((r) => r === true)) { setStatus(id, "ok"); mark("ok"); }
      else if (res.some((r) => r === false)) { setStatus(id, "ko"); mark("ko"); }
    };
    const mark = (s) => { if (!id && !opts.markAnyway) return; el.classList.remove("st-ok", "st-ko"); el.classList.add("st-" + s); $(".status", el).textContent = s === "ok" ? "✓ risolto" : "da rivedere"; };

    if (ex.type === "multi") {
      ex.parts.forEach((p, i) => {
        const a = answerPart(p, refresh);
        parts.push(a);
        body.append(h("div", { class: "part" }, h("div", { class: "ptext", html: Checker.safeHTML(p.text) }), a.el));
      });
    } else if (ex.type !== "open") {
      const a = answerPart(ex, refresh); parts.push(a); body.append(a.el);
    }

    // suggerimenti e soluzione
    const extra = h("div", { class: "extra" });
    const tools = h("div", { class: "row tools" });
    const hints = ex.hints || [];
    let hi = 0;
    if (hints.length) {
      const hb = h("button", { class: "btn ghost", onclick: () => {
        extra.append(math(h("div", { class: "hint", html: "<b>Suggerimento" + (hints.length > 1 ? " " + (hi + 1) : "") + ".</b> " + Checker.safeHTML(hints[hi]) })));
        hi++; if (hi >= hints.length) hb.disabled = true; else hb.textContent = "Altro suggerimento";
      } }, "Suggerimento");
      tools.append(hb);
    }
    const sol = ex.solution || [];
    let si = 0;
    const solBox = h("div", { class: "solution" });
    const showStep = () => {
      if (si === 0) { solBox.append(h("div", { class: "sol-title" }, "Soluzione")); extra.append(solBox); }
      solBox.append(math(h("div", { class: "step", html: Checker.safeHTML(sol[si]) })));
      si++;
      if (si >= sol.length) { sb.disabled = true; ab.disabled = true; parts.forEach((p) => p.reveal()); if (ex.type === "open") selfAssess(); }
      else sb.textContent = "Passo successivo (" + (si + 1) + "/" + sol.length + ")";
    };
    const sb = h("button", { class: "btn ghost", onclick: () => { if (si === 0) setStatus(id, store[id] || "seen"); showStep(); } }, ex.type === "open" ? "Mostra lo svolgimento" : "Soluzione passo passo");
    const ab = h("button", { class: "btn ghost", onclick: () => { while (si < sol.length) showStep(); } }, "Soluzione completa");
    if (sol.length) tools.append(sb, sol.length > 1 ? ab : null);
    const selfAssess = () => {
      if (!id) return;
      extra.append(h("div", { class: "row self" }, h("span", {}, "Com'è andata?"),
        h("button", { class: "btn ok", onclick: (e) => { setStatus(id, "ok"); mark("ok"); e.target.parentElement.remove(); } }, "L'ho risolto"),
        h("button", { class: "btn ko", onclick: (e) => { setStatus(id, "ko"); mark("ko"); e.target.parentElement.remove(); } }, "Devo rivederlo")));
    };
    if (!opts.hideTools) body.append(tools);
    body.append(extra);
    math(head); math(body.querySelector(".text")); body.querySelectorAll(".ptext").forEach(math);
    el._parts = parts; el._showAll = () => { while (si < sol.length) showStep(); };
    return el;
  }

  // ---------------- Pagine ----------------
  const main = () => $("#main");
  const chapterByNum = (n) => CAPITOLI.find((c) => c.num === n);
  function progress(list) {
    const tot = list.length, ok = list.filter((e) => store[e.id] === "ok").length;
    return { tot, ok, pct: tot ? Math.round(100 * ok / tot) : 0 };
  }
  const bar = (p) => h("div", { class: "bar", title: p.ok + " su " + p.tot + " risolti" }, h("div", { class: "fill", style: "width:" + p.pct + "%" }));

  function pageHome() {
    const m = main(); m.innerHTML = "";
    m.append(h("section", { class: "hero" },
      h("h1", {}, "Eserciziario di Matematica 1"),
      h("p", { class: "sub" }, "Corso di Laurea in Chimica · esercizi interattivi organizzati secondo i capitoli degli appunti"),
      h("p", {}, "Ogni esercizio indica il paragrafo degli appunti a cui si riferisce. Scrivi la risposta, premi ",
        h("b", {}, "Verifica"), " e, se serve, chiedi un suggerimento o guarda la soluzione un passo alla volta. I progressi restano salvati in questo browser."),
      h("p", {}, h("a", { href: "#guida" }, "Come si scrivono le risposte →"))));
    m.append(h("section", { class: "sims" },
      h("a", { class: "sim-card", href: "#simulazione/2" }, h("div", { class: "sim-k" }, "Simulazione"), h("div", { class: "sim-t" }, "Seconda prova intercorso"),
        h("div", { class: "sim-d" }, "Studio di funzione, integrali, determinanti, rango, Rouché–Capelli, sistema 4×4. Sempre diversa.")),
      h("a", { class: "sim-card", href: "#simulazione/1" }, h("div", { class: "sim-k" }, "Simulazione"), h("div", { class: "sim-t" }, "Prima prova intercorso"),
        h("div", { class: "sim-d" }, "10 domande di teoria a risposta multipla, disequazioni e limiti."))));
    const grid = h("section", { class: "chapters" });
    for (const c of CAPITOLI) {
      const list = ESERCIZI[c.num] || [];
      const p = progress(list);
      const gens = GENERATORI.filter((g) => g.chapter === c.num).length;
      const nes = list.filter((e) => e.tag === "esonero").length;
      grid.append(h("a", { class: "chap" + (list.length ? "" : " empty"), href: "#cap/" + c.num },
        h("div", { class: "chap-n" }, "Capitolo " + c.num),
        h("div", { class: "chap-t", html: c.title }),
        h("div", { class: "chap-m" }, list.length ? list.length + " esercizi" + (nes ? " · " + nes + " tipo esonero" : "") + (gens ? " · allenamento" : "") : "in preparazione"),
        list.length ? bar(p) : null));
    }
    m.append(h("h2", {}, "Capitoli"), grid);
    m.append(h("p", { class: "reset" }, h("button", { class: "btn ghost small", onclick: () => {
      if (confirm("Cancellare tutti i progressi salvati in questo browser?")) { store = {}; save(); route(); } } }, "Azzera i progressi")));
    math(m);
  }

  const FILTERS = [["tutti", "Tutti"], ["teoria", "Teoria"], ["esonero", "Tipo esonero"], ["l1", "Livello base"], ["l2", "Intermedio"], ["l3", "Avanzato"], ["todo", "Da fare"]];
  function pageChapter(n, filter) {
    const c = chapterByNum(n); if (!c) return pageHome();
    const list = ESERCIZI[n] || [];
    const m = main(); m.innerHTML = "";
    const prevC = chapterByNum(n - 1), nextC = chapterByNum(n + 1);
    m.append(h("nav", { class: "crumbs" }, h("a", { href: "#" }, "Indice"), " / Capitolo " + n));
    m.append(h("h1", { class: "chap-title" }, h("span", { class: "cn" }, "Capitolo " + n), h("span", { html: c.title })));
    const p = progress(list);
    m.append(h("div", { class: "chap-progress" }, bar(p), h("span", {}, p.ok + " / " + p.tot + " risolti")));
    filter = filter || "tutti";
    const fbar = h("div", { class: "filters" }, FILTERS.map(([k, lab]) =>
      h("a", { class: "chip" + (k === filter ? " on" : ""), href: "#cap/" + n + (k === "tutti" ? "" : "/" + k) }, lab)));
    const gens = GENERATORI.filter((g) => g.chapter === n);
    if (gens.length) fbar.append(h("a", { class: "chip train", href: "#allenamento-" + n, onclick: (e) => { e.preventDefault(); $("#allenamento").scrollIntoView({ behavior: "smooth" }); } }, "↓ Allenamento"));
    m.append(fbar);
    const keep = (e) => filter === "tutti" || (filter === "teoria" && e.tag === "teoria") || (filter === "esonero" && e.tag === "esonero") ||
      (filter === "l1" && e.level === 1) || (filter === "l2" && e.level === 2) || (filter === "l3" && e.level === 3) || (filter === "todo" && store[e.id] !== "ok");
    const shown = list.filter(keep);
    if (!list.length) m.append(h("p", { class: "muted" }, "Gli esercizi di questo capitolo sono in preparazione."));
    else if (!shown.length) m.append(h("p", { class: "muted" }, "Nessun esercizio con questo filtro."));
    // raggruppa per paragrafo, nell'ordine degli appunti
    const secs = Object.keys(c.sections);
    const numbering = new Map(list.map((e, i) => [e.id, i + 1]));
    for (const s of secs) {
      const inSec = shown.filter((e) => e.sec === s);
      if (!inSec.length) continue;
      // teoria prima
      inSec.sort((a, b) => (b.tag === "teoria") - (a.tag === "teoria"));
      m.append(math(h("h2", { class: "sec" }, h("span", { class: "sn" }, "§" + s), h("span", { html: c.sections[s] }))));
      for (const e of inSec) m.append(card(e, { number: n + "." + numbering.get(e.id), chapter: c }));
    }
    const orphans = shown.filter((e) => !c.sections[e.sec]);
    for (const e of orphans) m.append(card(e, { number: n + "." + numbering.get(e.id), chapter: c }));
    if (gens.length) m.append(trainingBox(gens, c));
    m.append(h("nav", { class: "pager" },
      prevC ? h("a", { href: "#cap/" + prevC.num }, "← Cap. " + prevC.num) : h("span"),
      h("a", { href: "#" }, "Indice"),
      nextC ? h("a", { href: "#cap/" + nextC.num }, "Cap. " + nextC.num + " →") : h("span")));
    window.scrollTo(0, 0);
  }

  function trainingBox(gens, c) {
    const box = h("section", { class: "training", id: "allenamento" },
      h("h2", {}, "Allenamento"),
      h("p", { class: "muted" }, "Esercizi generati a caso: ogni volta numeri diversi. Non contano nei progressi del capitolo."));
    const slot = h("div", { class: "gen-slot" });
    const btns = h("div", { class: "row gens" }, gens.map((g) => h("button", { class: "btn gen", onclick: () => {
      slot.innerHTML = "";
      const ex = Object.assign({}, g.make(mulberry(newSeed())));
      ex.sec = ex.sec || g.sec;
      const cd = card(ex, { trackId: null, chapter: c, markAnyway: true });
      $(".num", cd).textContent = g.title;
      slot.append(cd, h("div", { class: "row" }, h("button", { class: "btn ghost", onclick: () => btns.querySelectorAll("button")[gens.indexOf(g)].click() }, "↻ Un altro dello stesso tipo")));
      cd.scrollIntoView({ behavior: "smooth", block: "start" });
      const inp = cd.querySelector("input.inp"); if (inp) inp.focus({ preventScroll: true });
    } }, g.title)));
    box.append(btns, slot);
    return box;
  }

  // ---------------- Simulazioni d'esonero ----------------
  const genByKey = (k) => GENERATORI.find((g) => g.key === k);
  function simExercises(which, rng) {
    const fromGen = (k) => { const g = genByKey(k); const ex = g.make(rng); ex.sec = ex.sec || g.sec; ex._chap = g.chapter; return ex; };
    if (which === 2) {
      return [
        ["1. Studio di funzione", fromGen("studio")],
        ["2(a). Integrali", fromGen("intparti")],
        ["2(b). Integrali", fromGen("intsost")],
        ["3(a). Determinanti", fromGen("det2")],
        ["3(b). Determinanti", fromGen("det3")],
        ["4. Rango", fromGen("rango")],
        ["5. Rouché–Capelli", fromGen("rouche")],
        ["6. Sistema (Gauss)", fromGen("gauss4")]];
    }
    // prima prova: 10 domande di teoria (cap. 1–12) + 6 esercizi
    const pool = [];
    for (let n = 1; n <= 12; n++) for (const e of ESERCIZI[n] || []) if (e.tag === "teoria" && e.type === "mc") pool.push(Object.assign({ _chap: n }, e));
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const theory = pool.slice(0, 10).map((e, i) => ["A" + (i + 1) + ". Teoria", e]);
    const succ = () => { let ex; do { ex = fromGen("succ"); } while (ex.answer === "0" && rng() < 0.7); return ex; };
    return theory.concat([
      ["B1. Disequazione", fromGen("fratta")],
      ["B2. Disequazione", fromGen("assoluto")],
      ["B3. Limite", succ()],
      ["B4. Limite", succ()],
      ["B5. Limite", fromGen("limnot")],
      ["B6. Limite", fromGen("limnot")]]);
  }

  let timer = null;
  function pageSim(which) {
    const m = main(); m.innerHTML = "";
    if (timer) clearInterval(timer);
    const seed = newSeed();
    const items = simExercises(which, mulberry(seed));
    m.append(h("nav", { class: "crumbs" }, h("a", { href: "#" }, "Indice"), " / Simulazione"));
    m.append(h("h1", {}, which === 2 ? "Simulazione: seconda prova intercorso" : "Simulazione: prima prova intercorso"));
    const clock = h("span", { class: "clock" }, "1:30:00");
    let left = 90 * 60;
    m.classList.add("simmode");
    m.append(h("p", {}, "Durata suggerita: 1 ora e 30 minuti, senza appunti né calcolatrice. Svolgi gli esercizi su carta e inserisci i risultati: le risposte vengono corrette solo quando premi ", h("b", {}, "Consegna"), ", in fondo alla pagina."));
    m.append(h("div", { class: "sim-bar" },
      h("div", { class: "row" }, h("span", {}, "Tempo rimasto: "), clock,
        h("button", { class: "btn ghost small", onclick: () => route() }, "↻ Nuova simulazione"))));
    timer = setInterval(() => {
      left = Math.max(0, left - 1);
      clock.textContent = Math.floor(left / 3600) + ":" + String(Math.floor(left / 60) % 60).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
      clock.classList.toggle("late", left < 600);
      if (!left) clearInterval(timer);
    }, 1000);
    const cards = [];
    for (const [title, ex] of items) {
      const c = chapterByNum(ex._chap);
      const cd = card(ex, { trackId: null, chapter: c, hideTools: true, markAnyway: true });
      $(".num", cd).textContent = title;
      cards.push(cd); m.append(cd);
    }
    const out = h("div", { class: "sim-result" });
    m.append(h("div", { class: "row center" }, h("button", { class: "btn primary big", onclick: () => {
      clearInterval(timer);
      if (!m.classList.contains("done")) stat({ path: "esercizi-m1-chimica-consegna-simulazione-" + which, title: STAT_TITLE + "simulazione prova " + which + " consegnata", event: true });
      m.classList.add("done");
      let ok = 0, tot = 0;
      for (const cd of cards) {
        for (const p of cd._parts) { const r = p.verify(false); tot++; if (r === true) ok++; }
        cd._showAll();
        cd.querySelectorAll(".tools").forEach((t) => t.remove());
      }
      out.innerHTML = "";
      out.append(h("h2", {}, "Risultato: " + ok + " risposte corrette su " + tot),
        h("p", {}, "Sotto ogni esercizio trovi ora la soluzione completa. Nella prova vera conta lo svolgimento: controlla anche i passaggi, non solo il risultato."));
      out.scrollIntoView({ behavior: "smooth" });
    } }, "Consegna")), out);
    window.scrollTo(0, 0);
  }

  function pageGuide() {
    const m = main(); m.innerHTML = "";
    m.append(h("nav", { class: "crumbs" }, h("a", { href: "#" }, "Indice"), " / Come si scrivono le risposte"));
    m.append(h("h1", {}, "Come si scrivono le risposte"));
    const rows = [
      ["Frazioni, potenze", "3/4,  x^2,  2^(n+1)", "\\frac34,\\ x^2,\\ 2^{n+1}"],
      ["Radici", "sqrt(2),  sqrt(x+1),  (x)^(1/3)", "\\sqrt2,\\ \\sqrt{x+1},\\ \\sqrt[3]{x}"],
      ["Costanti", "pi,  e,  e^2", "\\pi,\\ e,\\ e^2"],
      ["Logaritmi", "log(x) oppure ln(x) (naturale),  log_2(x)", "\\log x,\\ \\log_2 x"],
      ["Funzioni", "sin(x), cos(x), tan(x), atan(x), asin(x), abs(x)", "\\sin x,\\ \\cos x,\\ \\tan x,\\ \\arctan x,\\ \\arcsin x,\\ |x|"],
      ["Prodotto", "2*x*e^x  (oppure 2x e^x)", "2xe^x"],
      ["Infinito", "+inf,  -inf", "+\\infty,\\ -\\infty"],
      ["Limite che non esiste", "non esiste", "\\nexists"],
      ["Intervalli", "]-inf,1[  [2,3]  ]0,pi/2]", "]-\\infty,1[\\ \\ [2,3]\\ \\ ]0,\\tfrac\\pi2]"],
      ["Unione di intervalli", "]-inf,-1[ U [2,+inf[", "]-\\infty,-1[\\,\\cup\\,[2,+\\infty["],
      ["Punti isolati, tutto R, vuoto", "{3}   R   vuoto", "\\{3\\},\\ \\mathbb R,\\ \\emptyset"],
      ["Più valori (sistemi, vettori)", "1, -2, 3", "(1,-2,3)"]];
    const tb = h("table", { class: "guide" }, h("thead", {}, h("tr", {}, h("th", {}, "Cosa"), h("th", {}, "Si scrive"), h("th", {}, "Si legge"))),
      h("tbody", {}, rows.map(([a, b, c]) => h("tr", {}, h("td", {}, a), h("td", {}, h("code", {}, b)), h("td", { html: tex(c) || c })))));
    m.append(tb,
      h("p", {}, "Mentre scrivi, sotto la casella compare l'anteprima di come il sito interpreta la tua risposta: controllala prima di premere Verifica. I risultati decimali approssimati (es. 0.707) sono accettati, ma è sempre meglio dare il valore esatto."),
      h("p", {}, "Per le primitive non serve scrivere la costante: qualsiasi primitiva corretta va bene. Le parentesi aperte ]a,b[ si possono scrivere anche (a,b)."));
  }

  // ---------------- Statistiche anonime (GoatCounter) ----------------
  // Il sito ha un solo indirizzo: ogni capitolo, la guida e ciascuna simulazione
  // vengono contati come pagine distinte; la consegna di una simulazione come evento.
  const pendingStats = [];
  function stat(o) {
    const gc = window.goatcounter;
    if (gc && typeof gc.count === "function") { try { gc.count(o); } catch (e) {} }
    else if (document.readyState !== "complete") pendingStats.push(o);
  }
  window.addEventListener("load", () => { while (pendingStats.length) stat(pendingStats.shift()); });
  // Stesso contatore della homepage: tutti i percorsi iniziano con /esercizi-m1-chimica.
  const STAT_BASE = "/esercizi-m1-chimica", STAT_TITLE = "Eserciziario M1 Chimica · ";
  function statPage(hsh) {
    let mm, path = "/", title = "Indice";
    if ((mm = hsh.match(/^cap\/(\d+)/))) {
      const c = chapterByNum(+mm[1]);
      path = "/cap/" + mm[1]; title = "Cap. " + mm[1] + (c ? " – " + c.title : "");
    } else if ((mm = hsh.match(/^simulazione\/(\d)/))) { path = "/simulazione/" + mm[1]; title = "Simulazione prova " + mm[1]; }
    else if (hsh === "guida") { path = "/guida"; title = "Come rispondere"; }
    stat({ path: STAT_BASE + path, title: STAT_TITLE + title });
  }

  // ---------------- Router ----------------
  function route() {
    if (timer) { clearInterval(timer); timer = null; }
    main().className = "";
    const hsh = location.hash.replace(/^#\/?/, "");
    let mm;
    if ((mm = hsh.match(/^cap\/(\d+)(?:\/(\w+))?/))) pageChapter(+mm[1], mm[2]);
    else if ((mm = hsh.match(/^simulazione\/(\d)/))) pageSim(+mm[1]);
    else if (hsh === "guida") pageGuide();
    else pageHome();
    document.title = "Eserciziario · Matematica 1 (Chimica)";
    statPage(hsh);
  }
  window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
  window.addEventListener("DOMContentLoaded", route);
  window.App = { card, route };
})();
