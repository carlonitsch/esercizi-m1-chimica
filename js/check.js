// Lettura e verifica delle risposte. Dipende da math.js (window.math).
(function () {
  "use strict";
  const TOL = 1e-6;      // tolleranza relativa per risposte esatte
  const TOL_APPROX = 2e-3; // tolleranza relativa per risposte decimali approssimate (0,2%)

  // ---------- Normalizzazione della scrittura dello studente ----------
  function normalize(s) {
    return String(s).trim()
      .replace(/[·×⋅]/g, "*").replace(/[−–]/g, "-").replace(/÷/g, "/")
      .replace(/π/g, "pi").replace(/\*\*/g, "^")
      .replace(/²/g, "^2").replace(/³/g, "^3")
      .replace(/\+?\s*∞/g, (m) => m.includes("+") ? "+Infinity" : "Infinity")
      .replace(/\binf(inito)?\b/gi, "Infinity")
      .replace(/√\s*\(/g, "sqrt(").replace(/√\s*([0-9a-z.]+)/gi, "sqrt($1)")
      .replace(/\barc\s*sen\b|\barcsin\b/g, "asin").replace(/\barccos\b/g, "acos")
      .replace(/\barc\s*tg\b|\barctan\b|\barctg\b/g, "atan")
      .replace(/\bsen\b/g, "sin").replace(/\btg\b/g, "tan").replace(/\bcotg\b/g, "cot")
      .replace(/\bln\b/g, "log")
      .replace(/\blog_?(\d+)\s*\(/g, "logb$1(")           // log_2(x) -> logb2(x)
      .replace(/\be\^\s*x\b/g, "e^x");
  }
  // log in base b scritto come log_b(x)
  function scopeWith(extra) {
    const sc = Object.assign({}, extra || {});
    for (let b = 2; b <= 10; b++) sc["logb" + b] = (v) => Math.log(v) / Math.log(b);
    return sc;
  }

  function toNumber(v) {
    if (typeof v === "number") return v;
    if (v && typeof v === "object" && "re" in v) {          // complesso
      return Math.abs(v.im) < 1e-12 ? v.re : NaN;
    }
    if (v && typeof v.toNumber === "function") return v.toNumber();
    return NaN;
  }

  const NONESISTE = /^(non\s*esiste|n\.?\s*e\.?|∄|nessuno|ne)$/i;

  // Valuta un numero (anche ±∞ o "non esiste"). Restituisce {value, decimal} o lancia errore.
  function evalNumber(str, opts) {
    let s = normalize(str);
    if (!s) throw new Error("Risposta vuota.");
    if (NONESISTE.test(s)) return { value: "nonesiste" };
    if (opts && opts.decimalComma) s = s.replace(/(\d),(\d)/g, "$1.$2");
    const decimal = /\d\.\d/.test(s);
    const v = toNumber(math.evaluate(s, scopeWith()));
    if (Number.isNaN(v)) throw new Error("Non riesco a interpretare il numero (risultato non reale?).");
    return { value: v, decimal };
  }

  function sameNumber(a, b, tol) {
    if (a === "nonesiste" || b === "nonesiste") return a === b;
    if (!Number.isFinite(a) || !Number.isFinite(b)) return a === b;
    return Math.abs(a - b) <= (tol || TOL) * Math.max(1, Math.abs(b));
  }

  function texOf(str) {
    try {
      const s = normalize(str).replace(/(\d),(\d)/g, "$1.$2");
      if (NONESISTE.test(s)) return "\\nexists";
      return math.parse(s).toTex({ parenthesis: "auto", implicit: "hide" })
        .replace(/\\mathrm\{logb(\d+)\}/g, "\\log_{$1}")
        .replace(/\\infty/g, "\\infty").replace(/Infinity/g, "\\infty");
    } catch (e) { return null; }
  }

  // ---------- Insiemi di numeri reali (unioni di intervalli) ----------
  // Sintassi accettata: ]a,b[  [a,b]  (a,b)  {a}  {a,b}  R  vuoto  ∅
  // separati da U, ∪, "oppure".
  function parseEndpoint(s) {
    const r = evalNumber(s);
    if (r.value === "nonesiste") throw new Error("Estremo non valido.");
    return r.value;
  }
  function splitTop(s, sep) {
    const out = []; let depth = 0, cur = "";
    for (const ch of s) {
      if (ch === "(" ) depth++;
      if (ch === ")" ) depth--;
      if (ch === sep && depth <= 0) { out.push(cur); cur = ""; } else cur += ch;
    }
    out.push(cur); return out;
  }
  function parseSet(str) {
    let s = String(str).trim().replace(/[−–]/g, "-");
    if (/^(r|ℝ|tutto\s*r|ogni\s*x|∀\s*x)$/i.test(s)) return [{ a: -Infinity, b: Infinity, ca: false, cb: false }];
    if (/^(∅|vuoto|insieme\s*vuoto|nessuna(\s*soluzione)?|impossibile|\{\s*\})$/i.test(s)) return [];
    const pieces = s.split(/\s*(?:∪|\bU\b|\bu\b|oppure|∨)\s*/).filter((p) => p.trim() !== "");
    if (!pieces.length) throw new Error("Risposta vuota.");
    const ivs = [];
    for (let p of pieces) {
      p = p.trim();
      if (p.startsWith("{")) {
        if (!p.endsWith("}")) throw new Error("Manca la parentesi graffa di chiusura in " + p);
        for (const q of splitTop(p.slice(1, -1), ",")) {
          const v = parseEndpoint(q);
          if (!Number.isFinite(v)) throw new Error("Un punto isolato non può essere infinito.");
          ivs.push({ a: v, b: v, ca: true, cb: true });
        }
        continue;
      }
      const L = p[0], Rb = p[p.length - 1];
      if (!"[](".includes(L) || !"[])".includes(Rb))
        throw new Error("Non riconosco l'intervallo «" + p + "». Usa ad esempio ]-inf,2] oppure [1,3[.");
      const parts = splitTop(p.slice(1, -1), ",");
      if (parts.length !== 2) throw new Error("Un intervallo ha due estremi separati da una virgola: «" + p + "».");
      const a = parseEndpoint(parts[0]), b = parseEndpoint(parts[1]);
      let ca = L === "[", cb = Rb === "]";
      if (a === -Infinity) ca = false; if (b === Infinity) cb = false;
      if (a === Infinity || b === -Infinity) throw new Error("Estremi infiniti nel verso sbagliato in «" + p + "».");
      if (a > b || (a === b && !(ca && cb))) throw new Error("L'intervallo «" + p + "» è vuoto o ha gli estremi invertiti.");
      ivs.push({ a, b, ca, cb });
    }
    return mergeSet(ivs);
  }
  function eq(x, y) { return x === y || (Number.isFinite(x) && Number.isFinite(y) && Math.abs(x - y) <= TOL * Math.max(1, Math.abs(y))); }
  function mergeSet(ivs) {
    ivs = ivs.slice().sort((p, q) => p.a - q.a || (q.ca - p.ca));
    const out = [];
    for (const iv of ivs) {
      const last = out[out.length - 1];
      if (last && (iv.a < last.b && !eq(iv.a, last.b) || (eq(iv.a, last.b) && (last.cb || iv.ca)))) {
        if (iv.b > last.b && !eq(iv.b, last.b)) { last.b = iv.b; last.cb = iv.cb; }
        else if (eq(iv.b, last.b)) last.cb = last.cb || iv.cb;
        if (eq(iv.a, last.a)) last.ca = last.ca || iv.ca;
      } else out.push(Object.assign({}, iv));
    }
    return out;
  }
  function compareSets(A, B) {
    if (A.length !== B.length) return { ok: false, msg: "Il numero di intervalli non torna." };
    let endpointsOk = true, closureOk = true;
    for (let i = 0; i < A.length; i++) {
      if (!eq(A[i].a, B[i].a) || !eq(A[i].b, B[i].b)) endpointsOk = false;
      else if (A[i].ca !== B[i].ca || A[i].cb !== B[i].cb) closureOk = false;
    }
    if (!endpointsOk) return { ok: false, msg: "Gli estremi non sono corretti." };
    if (!closureOk) return { ok: false, msg: "Gli estremi sono giusti, ma controlla quali sono inclusi e quali esclusi." };
    return { ok: true };
  }
  function fmtNum(v) {
    if (v === Infinity) return "+\\infty"; if (v === -Infinity) return "-\\infty";
    const f = math.fraction ? (() => { try { const fr = math.fraction(v); return Math.abs(fr.n) < 1000 && fr.d < 1000 && Math.abs(fr.s * fr.n / fr.d - v) < 1e-12 ? fr : null; } catch (e) { return null; } })() : null;
    if (f && f.d !== 1) return (f.s < 0 ? "-" : "") + "\\frac{" + f.n + "}{" + f.d + "}";
    return String(+v.toFixed(6));
  }
  function setToTex(S) {
    if (!S.length) return "\\emptyset";
    return S.map((iv) => iv.a === iv.b ? "\\{" + fmtNum(iv.a) + "\\}" :
      (iv.a === -Infinity && iv.b === Infinity ? "\\mathbb{R}" :
      (iv.ca ? "[" : "]") + fmtNum(iv.a) + "," + fmtNum(iv.b) + (iv.cb ? "]" : "["))).join("\\cup");
  }
  function setPreviewTex(str) {
    // anteprima: rende gli estremi così come scritti
    try { parseSet(str); } catch (e) { return null; }
    let s = String(str).trim();
    if (/^(r|ℝ)$/i.test(s)) return "\\mathbb{R}";
    if (/^(∅|vuoto|\{\s*\})$/i.test(s)) return "\\emptyset";
    const pieces = s.split(/\s*(?:∪|\bU\b|\bu\b|oppure|∨)\s*/);
    return pieces.map((p) => {
      p = p.trim();
      if (p.startsWith("{")) return "\\{" + splitTop(p.slice(1, -1), ",").map((q) => texOf(q) || q).join(",") + "\\}";
      const parts = splitTop(p.slice(1, -1), ",");
      const L = p[0] === "(" ? "]" : p[0], R = p[p.length - 1] === ")" ? "[" : p[p.length - 1];
      return L + parts.map((q) => (texOf(q) || q).replace(/^\\infty$/, "+\\infty")).join(",") + R;
    }).join("\\cup ");
  }

  // ---------- Espressioni in una variabile ----------
  function compileExpr(str, v) {
    const node = math.parse(normalize(str));
    const known = new Set([v, "e", "pi", "Infinity"]);
    node.traverse((n, path, parent) => {
      if (n.isSymbolNode && !(parent && parent.isFunctionNode && parent.fn === n) && !known.has(n.name) && !(n.name in math))
        throw new Error("Simbolo sconosciuto: «" + n.name + "». La variabile è " + v + ".");
    });
    const code = node.compile();
    return (x) => toNumber(code.evaluate(scopeWith({ [v]: x })));
  }
  function sampleCompare(fStud, fAns, opts) {
    const [lo, hi] = opts.domain || [-3, 3];
    const pts = [];
    for (let i = 0; i < 40 && pts.length < 14; i++) {
      const x = lo + (hi - lo) * ((i * 0.6180339887 + 0.137) % 1);
      const ya = fAns(x);
      if (Number.isFinite(ya)) pts.push([x, ya]);
    }
    if (pts.length < 4) throw new Error("Errore interno: dominio di campionamento non adatto.");
    let c = null, defined = 0;
    for (const [x, ya] of pts) {
      let ys; try { ys = fStud(x); } catch (e) { return { ok: false, msg: "Non riesco a valutare la tua espressione." }; }
      if (!Number.isFinite(ys)) continue;
      defined++;
      const d = ys - ya;
      if (opts.upToConst) {
        if (c === null) c = d;
        else if (Math.abs(d - c) > 1e-5 * Math.max(1, Math.abs(ya))) return { ok: false };
      } else if (Math.abs(d) > 1e-6 * Math.max(1, Math.abs(ya))) return { ok: false };
    }
    if (defined < pts.length * 0.7) return { ok: false, msg: "La tua espressione non è definita dove dovrebbe." };
    return { ok: true };
  }

  // toglie una coppia di parentesi esterne solo se racchiude tutta la lista: "(1, sqrt(2))" -> "1, sqrt(2)"
  function stripOuter(s) {
    s = String(s).trim();
    const pairs = { "(": ")", "[": "]", "{": "}" };
    if (!pairs[s[0]] || s[s.length - 1] !== pairs[s[0]]) return s;
    let depth = 0;
    for (let i = 0; i < s.length; i++) {
      if ("([{".includes(s[i])) depth++;
      else if (")]}".includes(s[i])) { depth--; if (depth === 0 && i < s.length - 1) return s; }
    }
    return s.slice(1, -1);
  }

  // ---------- Verifica di un esercizio (o di una parte) ----------
  // Restituisce { ok: true|false, msg?: string }
  function check(ex, input) {
    switch (ex.type) {
      case "mc": return { ok: input === ex.correct };
      case "tf": return { ok: input === ex.answer };
      case "num": {
        const r = evalNumber(input, { decimalComma: true });
        const ans = evalNumber(String(ex.answer));
        if (sameNumber(r.value, ans.value, ex.tol)) return { ok: true };
        // approssimazione numerica: input con la virgola decimale, oppure un intero quando
        // il valore esatto non è intero (es. 19035 per 19034,6)
        const plainInt = /^\s*[+-]?\d+\s*$/.test(String(input));
        if ((r.decimal || (plainInt && !Number.isInteger(ans.value))) && typeof ans.value === "number" &&
            Number.isFinite(ans.value) && !Number.isInteger(ans.value) && Math.abs(r.value - ans.value) <= TOL_APPROX * Math.abs(ans.value))
          return { ok: true, msg: "Valore approssimato accettato. Il valore esatto è $" + (ex.answerTex || texOf(String(ex.answer))) + "$." };
        if (ans.value === "nonesiste") return { ok: false };
        if (typeof r.value === "number" && Math.abs(r.value) === Infinity && Number.isFinite(ans.value))
          return { ok: false, msg: "Il limite è finito." };
        if (typeof ans.value === "number" && Math.abs(ans.value) === Infinity && r.value === -ans.value)
          return { ok: false, msg: "Controlla il segno dell'infinito." };
        return { ok: false };
      }
      case "expr": {
        const v = ex.var || "x";
        const fs = compileExpr(input, v), fa = compileExpr(ex.answer, v);
        return sampleCompare(fs, fa, { domain: ex.domain, upToConst: ex.upToConst });
      }
      case "interval": return compareSets(parseSet(input), parseSet(ex.answer));
      case "tuple": {
        const xs = splitTop(stripOuter(input).replace(/;/g, ","), ",").map((q) => evalNumber(q).value);
        const ys = (Array.isArray(ex.answer) ? ex.answer : splitTop(stripOuter(ex.answer), ",")).map((q) => evalNumber(String(q)).value);
        if (xs.length !== ys.length) return { ok: false, msg: "Servono " + ys.length + " valori separati da virgole." };
        const wrong = xs.map((x, i) => sameNumber(x, ys[i]) ? 0 : 1).reduce((a, b) => a + b, 0);
        return wrong ? { ok: false, msg: wrong === 1 && ys.length > 2 ? "Un valore è sbagliato." : undefined } : { ok: true };
      }
      default: return { ok: false, msg: "Tipo di esercizio sconosciuto." };
    }
  }

  // Anteprima LaTeX di quanto digitato
  function preview(ex, input) {
    if (!String(input).trim()) return "";
    if (ex.type === "interval") return setPreviewTex(input);
    if (ex.type === "tuple") {
      const t = splitTop(stripOuter(input).replace(/;/g, ","), ",").map(texOf);
      return t.some((q) => q === null) ? null : "\\left(" + t.join(",\\ ") + "\\right)";
    }
    return texOf(input);
  }

  // Prepara un testo (HTML + LaTeX fra $...$) per innerHTML: dentro le formule
  // i caratteri < > & vanno protetti, altrimenti "$a<b$" verrebbe letto come un tag.
  function safeHTML(s) {
    return String(s).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map((part, i) =>
      i % 2 ? part.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") : part).join("");
  }

  window.Checker = { check, preview, parseSet, setToTex, texOf, evalNumber, normalize, safeHTML };
})();
