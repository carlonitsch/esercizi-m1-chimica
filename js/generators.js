// Generatori di esercizi casuali (stesso formato dei file data/capNN.js).
// Ogni generatore: { key, chapter, sec, title, make(rng) } dove rng() ∈ [0,1).
(function () {
  "use strict";
  const G = window.GENERATORI;
  const T = String.raw;

  // ---------------- utilità ----------------
  const ri = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
  const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
  const nz = (rng, a, b) => { let v; do { v = ri(rng, a, b); } while (v === 0); return v; };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
  // Frazioni esatte
  function F(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; }
  const fadd = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
  const fsub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
  const fmul = (a, b) => F(a.n * b.n, a.d * b.d);
  const fdiv = (a, b) => F(a.n * b.d, a.d * b.n);
  const fval = (a) => a.n / a.d;
  const ftex = (a) => a.d === 1 ? String(a.n) : (a.n < 0 ? "-" : "") + "\\frac{" + Math.abs(a.n) + "}{" + a.d + "}";
  const fjs = (a) => a.d === 1 ? String(a.n) : "(" + a.n + "/" + a.d + ")";
  const fend = (a) => a.d === 1 ? String(a.n) : a.n + "/" + a.d;           // estremo d'intervallo
  // coefficiente davanti a una espressione: 1 → "", -1 → "-"
  const coef = (c) => c === 1 ? "" : c === -1 ? "-" : String(c);
  const sgn = (c) => (c < 0 ? "-" : "+") + " " + (Math.abs(c) === 1 ? "" : Math.abs(c));
  const lin = (a, b) => { // tex di a x + b
    let s = a === 0 ? "" : coef(a) + "x";
    if (b !== 0) s += s ? " " + (b < 0 ? "- " : "+ ") + Math.abs(b) : String(b);
    return s || "0";
  };
  const pmat = (M, ftexFn) => "\\begin{pmatrix}" + M.map((r) => r.map(ftexFn || String).join(" & ")).join(T`\\`) + "\\end{pmatrix}";
  const dmat = (M) => "\\begin{vmatrix}" + M.map((r) => r.join(" & ")).join(T`\\`) + "\\end{vmatrix}";

  // Eliminazione di Gauss con frazioni. Restituisce {R (forma a scala), rank, steps}
  function gauss(Min, ncolsA) {
    const M = Min.map((r) => r.map((v) => (typeof v === "object" ? v : F(v))));
    const m = M.length, n = M[0].length, ncol = ncolsA || n;
    const steps = []; let row = 0;
    for (let c = 0; c < ncol && row < m; c++) {
      let p = row; while (p < m && M[p][c].n === 0) p++;
      if (p === m) continue;
      if (p !== row) { [M[p], M[row]] = [M[row], M[p]]; steps.push(T`R_{${row + 1}} \leftrightarrow R_{${p + 1}}`); }
      for (let i = row + 1; i < m; i++) {
        if (M[i][c].n === 0) continue;
        const k = fdiv(M[i][c], M[row][c]);
        for (let j = c; j < n; j++) M[i][j] = fsub(M[i][j], fmul(k, M[row][j]));
        const kt = ftex(k);
        steps.push(T`R_{${i + 1}} \to R_{${i + 1}} ${k.n < 0 ? "+" : "-"} ${kt.replace("-", "") === "1" ? "" : kt.replace("-", "")}R_{${row + 1}}`);
      }
      row++;
    }
    let rank = 0; for (const r of M) if (r.slice(0, ncol).some((v) => v.n !== 0)) rank++;
    return { R: M, rank, steps };
  }
  function rankOf(M) { return gauss(M).rank; }
  function det(M) {
    const n = M.length; if (n === 1) return M[0][0];
    if (n === 2) return M[0][0] * M[1][1] - M[0][1] * M[1][0];
    let s = 0; for (let j = 0; j < n; j++) { const minor = M.slice(1).map((r) => r.filter((_, k) => k !== j)); s += (j % 2 ? -1 : 1) * M[0][j] * det(minor); }
    return s;
  }
  const augTex = (R, ncolA) => "\\left(\\begin{array}{" + "c".repeat(ncolA) + "|c}" +
    R.map((r) => r.map(ftex).join(" & ")).join(T`\\`) + "\\end{array}\\right)";

  // Segno di una funzione razionale k·Π(x-num_i)/Π(x-den_j): insieme in cui è >0, >=0, <0, <=0
  function solveRational(k, numRoots, denRoots, rel) {
    const pts = [...new Set([...numRoots, ...denRoots].map(fval))].sort((a, b) => a - b);
    const asF = (v) => [...numRoots, ...denRoots].find((r) => Math.abs(fval(r) - v) < 1e-12);
    const sign = (x) => { let s = k; for (const r of numRoots) s *= x - fval(r); for (const r of denRoots) s /= x - fval(r); return s; };
    const want = (s) => rel === ">" ? s > 0 : rel === ">=" ? s > 0 : rel === "<" ? s < 0 : s < 0;
    const bounds = [-Infinity, ...pts, Infinity];
    const pieces = [];
    for (let i = 0; i + 1 < bounds.length; i++) {
      const a = bounds[i], b = bounds[i + 1];
      const mid = a === -Infinity ? b - 1 : b === Infinity ? a + 1 : (a + b) / 2;
      if (want(sign(mid))) pieces.push({ a, b });
    }
    const closedOK = (v) => (rel === ">=" || rel === "<=") && numRoots.some((r) => Math.abs(fval(r) - v) < 1e-12) && !denRoots.some((r) => Math.abs(fval(r) - v) < 1e-12);
    // unisci pezzi adiacenti attraverso zeri del numeratore inclusi
    const out = [];
    for (const p of pieces) {
      const last = out[out.length - 1];
      if (last && last.b === p.a && closedOK(p.a)) { last.b = p.b; continue; }
      out.push({ ...p });
    }
    // zeri isolati del numeratore (se >= o <=) che non sono già dentro
    const isolated = [];
    if (rel === ">=" || rel === "<=") for (const r of numRoots) {
      const v = fval(r);
      if (denRoots.some((d) => Math.abs(fval(d) - v) < 1e-12)) continue;
      if (!out.some((p) => p.a <= v && v <= p.b)) isolated.push(v);
    }
    const end = (v) => v === -Infinity ? "-inf" : v === Infinity ? "+inf" : fend(asF(v));
    const parts = out.map((p) => {
      const L = p.a !== -Infinity && closedOK(p.a) ? "[" : "]";
      const R = p.b !== Infinity && closedOK(p.b) ? "]" : "[";
      return L + end(p.a) + "," + end(p.b) + R;
    });
    for (const v of isolated) parts.push("{" + end(v) + "}");
    return parts.length ? parts.join(" U ") : "vuoto";
  }
  const relTex = { ">": ">", ">=": "\\ge", "<": "<", "<=": "\\le" };
  const setTexFromAnswer = (ans) => Checker.setToTex(Checker.parseSet(ans));

  // =====================================================================
  // Cap. 4 — Disequazioni di secondo grado
  G.push({ key: "diseq2", chapter: 4, sec: "4.2", title: "Disequazione di secondo grado", make(rng) {
    let r1 = F(nz(rng, -5, 5)), r2 = F(ri(rng, -5, 5), pick(rng, [1, 1, 2]));
    const a = pick(rng, [1, 1, 2, -1]);
    // a(x-r1)(x-r2) con coefficienti interi
    const A = a * r2.d, B = -a * (r1.n * r2.d + r2.n), C = a * r1.n * r2.n;
    const rel = pick(rng, [">", ">=", "<", "<="]);
    const same = fval(r1) === fval(r2);
    const ans = solveRational(a, [r1, r2], [], rel);
    const poly = (A === 1 ? "" : A === -1 ? "-" : A) + "x^2 " + (B ? sgn(B) + "x " : "") + (C ? (C < 0 ? "- " : "+ ") + Math.abs(C) : "");
    return { level: 1, type: "interval",
      text: T`Risolvere la disequazione $${poly} ${relTex[rel]} 0$.`, answer: ans,
      hints: [T`Trova le radici dell'equazione associata e usa il metodo della parabola (segno di $a$).`],
      solution: [
        same ? T`Il discriminante è nullo: radice doppia $x=${ftex(r1)}$.` : T`Radici dell'equazione associata: $x_1=${ftex(fval(r1) < fval(r2) ? r1 : r2)}$, $x_2=${ftex(fval(r1) < fval(r2) ? r2 : r1)}$.`,
        T`Il coefficiente di $x^2$ è ${A > 0 ? "positivo: la parabola è rivolta verso l'alto, negativa tra le radici e positiva all'esterno" : "negativo: la parabola è rivolta verso il basso, positiva tra le radici e negativa all'esterno"}.`,
        T`Soluzioni: $${setTexFromAnswer(ans)}$.`] };
  } });

  // =====================================================================
  // Cap. 7 — Disequazioni esponenziali e logaritmiche
  G.push({ key: "explog", chapter: 7, sec: "7.1", title: "Disequazione logaritmica o esponenziale", make(rng) {
    const base = pick(rng, [2, 3]), b = ri(rng, 1, 3), a = ri(rng, -3, 3);
    const pw = Math.pow(base, b);
    if (rng() < 0.5) {
      const rel = pick(rng, ["<", ">"]);
      const ans = rel === "<" ? T`]${a},${a + pw}[` : T`]${a + pw},+inf[`;
      return { level: 2, type: "interval",
        text: T`Risolvere la disequazione $\log_{${base}}(${lin(1, -a)}) ${relTex[rel]} ${b}$.`, answer: ans,
        hints: [T`Prima la condizione di esistenza dell'argomento; poi usa la monotonia di $\log_{${base}}$ (base $>1$).`],
        solution: [T`Condizione di esistenza: $${lin(1, -a)}>0$, cioè $x>${a}$.`,
          T`Poiché $${b}=\log_{${base}} ${pw}$ e $\log_{${base}}$ è strettamente crescente: $${lin(1, -a)} ${relTex[rel]} ${pw}$, cioè $x ${relTex[rel]} ${a + pw}$.`,
          T`Intersecando con la condizione di esistenza: $${setTexFromAnswer(ans)}$.`] };
    }
    // (1/base)^(x-a) > base^b  ⇔  -(x-a) > b ⇔ x < a-b
    const rel = pick(rng, [">", "<", ">=", "<="]);
    const flip = { ">": "<", "<": ">", ">=": "<=", "<=": ">=" }[rel];
    const v = a - b;
    const ans = (flip === "<" ? T`]-inf,${v}[` : flip === "<=" ? T`]-inf,${v}]` : flip === ">" ? T`]${v},+inf[` : T`[${v},+inf[`);
    return { level: 2, type: "interval",
      text: T`Risolvere la disequazione $\left(\frac{1}{${base}}\right)^{${lin(1, -a)}} ${relTex[rel]} ${pw}$.`, answer: ans,
      hints: [T`Scrivi entrambi i membri come potenze di $${base}$; attenzione: $\left(\frac1{${base}}\right)^t=${base}^{-t}$.`],
      solution: [T`$\left(\frac{1}{${base}}\right)^{${lin(1, -a)}} = ${base}^{${lin(-1, a)}}$ e $${pw}=${base}^{${b}}$.`,
        T`La funzione $${base}^t$ è strettamente crescente, quindi $${lin(-1, a)} ${relTex[rel]} ${b}$, cioè $x ${relTex[flip]} ${v}$.`,
        T`Soluzioni: $${setTexFromAnswer(ans)}$.`] };
  } });

  // =====================================================================
  // Cap. 9 — Disequazioni fratte e con valore assoluto (come la 1ª prova)
  G.push({ key: "fratta", chapter: 9, sec: "9.1", title: "Disequazione razionale fratta", make(rng) {
    let a, b; do { a = nz(rng, -4, 4); b = ri(rng, 1, 3); } while (Math.abs(a) === b);
    const rel = pick(rng, [">=", "<=", ">", "<"]);
    const variant = rng() < 0.5;
    let text, ans, num, den, numRoots, denRoots;
    if (variant) { // (x-a)/(x^2-b^2)
      num = lin(1, -a); den = T`x^2-${b * b}`; numRoots = [F(a)]; denRoots = [F(-b), F(b)];
    } else {       // (x^2-b^2)/(x-a)
      num = T`x^2-${b * b}`; den = lin(1, -a); numRoots = [F(-b), F(b)]; denRoots = [F(a)];
    }
    ans = solveRational(1, numRoots, denRoots, rel);
    text = T`Risolvere la disequazione $\dfrac{${num}}{${den}} ${relTex[rel]} 0$.`;
    const z = (rs) => rs.map((r) => "x=" + ftex(r)).join(T`,\ `);
    return { level: 2, tag: "esonero", type: "interval", text, answer: ans,
      hints: [T`Studia separatamente il segno di numeratore e denominatore e costruisci la tabella dei segni.`,
        T`I punti in cui si annulla il denominatore vanno sempre esclusi.`],
      solution: [T`Numeratore: $${num}$ si annulla in $${z(numRoots)}$; denominatore: $${den}$ si annulla in $${z(denRoots)}$ (punti esclusi).`,
        T`Tabella dei segni: la frazione è positiva dove numeratore e denominatore hanno segno concorde.`,
        T`Soluzioni: $${setTexFromAnswer(ans)}$.`] };
  } });

  G.push({ key: "assoluto", chapter: 9, sec: "9.2", title: "Disequazione con valore assoluto", make(rng) {
    const p = ri(rng, 2, 4), q = ri(rng, 1, 7);
    const lo = F(q, p + 1), hi = F(q, p - 1);
    if (rng() < 0.6) {
      const ans = T`]${fend(lo)},${fend(hi)}[`;
      return { level: 2, tag: "esonero", type: "interval",
        text: T`Risolvere la disequazione $|${lin(p, -q)}| < x$.`, answer: ans,
        hints: [T`$|A|<B$ equivale a $-B<A<B$ (che richiede automaticamente $B>0$).`],
        solution: [T`$|${lin(p, -q)}|<x \iff -x < ${lin(p, -q)} < x$.`,
          T`$-x<${lin(p, -q)} \iff ${p + 1}x>${q} \iff x>${ftex(lo)}$; $\ ${lin(p, -q)}<x ${p - 1 === 1 ? "" : T`\iff ${p - 1}x<${q} `}\iff x<${ftex(hi)}$.`,
          T`Soluzioni: $${setTexFromAnswer(ans)}$.`] };
    }
    const ans = T`]-inf,${fend(lo)}[ U ]${fend(hi)},+inf[`;
    return { level: 2, tag: "esonero", type: "interval",
      text: T`Risolvere la disequazione $|${lin(p, -q)}| > x$.`, answer: ans,
      hints: [T`$|A|>B$ equivale a $A<-B$ oppure $A>B$.`],
      solution: [T`$|${lin(p, -q)}|>x \iff ${lin(p, -q)}<-x \ \text{ oppure }\ ${lin(p, -q)}>x$.`,
        T`Prima: $${p + 1}x<${q}$, cioè $x<${ftex(lo)}$. Seconda: $${p - 1 === 1 ? "" : p - 1}x>${q}$, cioè $x>${ftex(hi)}$.`,
        T`Soluzioni: $${setTexFromAnswer(ans)}$.`] };
  } });

  // =====================================================================
  // Cap. 10 — Valori notevoli
  const NOTE = { 0: ["0", "1", "0"], 30: ["1/2", "sqrt(3)/2", "sqrt(3)/3"], 45: ["sqrt(2)/2", "sqrt(2)/2", "1"], 60: ["sqrt(3)/2", "1/2", "sqrt(3)"], 90: ["1", "0", null] };
  G.push({ key: "valnot", chapter: 10, sec: "10.1", title: "Valori notevoli", make(rng) {
    const deg = pick(rng, [30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330]);
    const fn = pick(rng, deg % 180 === 90 ? [0, 1] : [0, 1, 2]);
    const red = deg % 180 <= 90 ? deg % 180 : 180 - deg % 180;
    let s = Math.sin(deg * Math.PI / 180), c = Math.cos(deg * Math.PI / 180), v = [s, c, s / c][fn];
    let base = NOTE[red][fn];
    const ans = Math.abs(v) < 1e-12 ? "0" : (v < 0 ? "-" : "") + base;
    const g = gcd(deg, 180), angTex = T`\frac{${deg / g === 1 ? "" : deg / g}\pi}{${180 / g}}`.replace(T`\frac{\pi}{1}`, T`\pi`).replace(/\\frac\{(\d+)\\pi\}\{1\}/, "$1\\pi");
    const name = [T`\sin`, T`\cos`, T`\tan`][fn];
    return { level: 1, type: "num", text: T`Calcolare $${name}\left(${angTex}\right)$.`, answer: ans,
      solution: [T`L'angolo $${angTex}$ corrisponde a $${deg}^\circ$; l'angolo di riferimento nel primo quadrante è $${red}^\circ$.`,
        T`Con il segno dato dal quadrante: $${name}\left(${angTex}\right)=${Checker.texOf(ans)}$.`] };
  } });

  // =====================================================================
  // Cap. 11 — Limiti di successioni (come la 1ª prova)
  G.push({ key: "succ", chapter: 11, sec: "11.9", title: "Limite di successione", make(rng) {
    const kind = ri(rng, 0, 3);
    if (kind === 0) {
      const c = ri(rng, 2, 5), base = pick(rng, [2, 3]), k = ri(rng, 2, 4), h = ri(rng, 1, 3);
      return { level: 2, tag: "esonero", type: "num", answer: T`1/${c}`,
        text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{n^{${k}}+${base}^n}{${c}\cdot ${base}^n-n^{${h}}}$.`,
        hints: [T`Per la gerarchia degli infiniti, l'esponenziale domina ogni potenza: raccogli $${base}^n$.`],
        solution: [T`Raccogliendo $${base}^n$: $\dfrac{${base}^n\left(\frac{n^{${k}}}{${base}^n}+1\right)}{${base}^n\left(${c}-\frac{n^{${h}}}{${base}^n}\right)}$.`,
          T`Poiché $\frac{n^\alpha}{${base}^n}\to0$, il limite è $\frac{1}{${c}}$.`] };
    }
    if (kind === 1) {
      const a = nz(rng, -6, 6), b = ri(rng, 0, 5);
      const inside = T`n^2${a < 0 ? "-" : "+"}${Math.abs(a) === 1 ? "" : Math.abs(a)}n${b ? "+" + b : ""}`;
      return { level: 2, tag: "esonero", type: "num", answer: fjs(F(a, 2)), answerTex: ftex(F(a, 2)),
        text: T`Calcolare $\displaystyle\lim_{n\to\infty}\left(\sqrt{${inside}}-n\right)$.`,
        hints: [T`Forma $\infty-\infty$: moltiplica e dividi per $\sqrt{${inside}}+n$.`],
        solution: [T`$\sqrt{${inside}}-n=\dfrac{${inside}-n^2}{\sqrt{${inside}}+n}=\dfrac{${coef(a)}n${b ? "+" + b : ""}}{\sqrt{${inside}}+n}$.`,
          T`Dividendo numeratore e denominatore per $n$: $\dfrac{${a}${b ? "+" + b + "/n" : ""}}{\sqrt{1${a < 0 ? "" : "+"}${a}/n${b ? "+" + b + "/n^2" : ""}}+1}\to\dfrac{${a}}{2}$.`] };
    }
    if (kind === 2) {
      const a = nz(rng, -3, 4), b = ri(rng, 1, 3);
      const ab = a * b;
      return { level: 2, tag: "esonero", type: "num", answer: T`e^(${ab})`, answerTex: T`e^{${ab}}`,
        text: T`Calcolare $\displaystyle\lim_{n\to\infty}\left(1${a < 0 ? "-" : "+"}\frac{${Math.abs(a)}}{n}\right)^{${b === 1 ? "" : b}n}$.`,
        hints: [T`Ricorda che $\left(1+\frac{a}{n}\right)^n\to e^a$.`],
        solution: [T`$\left(1${a < 0 ? "-" : "+"}\frac{${Math.abs(a)}}{n}\right)^{${b === 1 ? "" : b}n}=\left[\left(1${a < 0 ? "-" : "+"}\frac{${Math.abs(a)}}{n}\right)^{n}\right]^{${b}}$.`,
          T`La base tende a $e^{${a}}$, quindi il limite è $e^{${ab}}$.`] };
    }
    const p = ri(rng, 1, 5), r = ri(rng, 1, 5), dn = ri(rng, 1, 3), dd = ri(rng, 2, 3), q = ri(rng, -4, 4), s = nz(rng, -4, 4);
    const ans = dn > dd ? "Infinity" : dn < dd ? "0" : fjs(F(p, r));
    const np = (d) => d === 1 ? "n" : T`n^{${d}}`;
    return { level: 1, tag: "esonero", type: "num", answer: ans, answerTex: dn > dd ? "+\\infty" : dn < dd ? "0" : ftex(F(p, r)),
      text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{${coef(p)}${np(dn)}${q ? (q < 0 ? "-" : "+") + Math.abs(q) : ""}}{${coef(r)}${np(dd)}${s < 0 ? "-" : "+"}${Math.abs(s) === 1 ? "" : Math.abs(s)}n}$.`,
      hints: [T`Raccogli la potenza di grado massimo a numeratore e a denominatore.`],
      solution: [T`Il numeratore si comporta come $${coef(p)}${np(dn)}$, il denominatore come $${coef(r)}${np(dd)}$.`,
        dn > dd ? T`Il grado del numeratore è maggiore: il limite è $+\infty$.` : dn < dd ? T`Il grado del denominatore è maggiore: il limite è $0$.` : T`Stesso grado: il limite è il rapporto dei coefficienti direttivi, $${ftex(F(p, r))}$.`] };
  } });

  // =====================================================================
  // Cap. 12 — Limiti notevoli
  G.push({ key: "limnot", chapter: 12, sec: "12.7", title: "Limite notevole", make(rng) {
    const kind = ri(rng, 0, 3), a = ri(rng, 2, 5), b = ri(rng, 2, 6);
    if (kind === 0) return { level: 2, tag: "esonero", type: "num", answer: fjs(F(a, b)), answerTex: ftex(F(a, b)),
      text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{\ln(1+${a}x)}{\sin(${b}x)}$.`,
      hints: [T`Usa $\frac{\ln(1+t)}{t}\to1$ e $\frac{\sin t}{t}\to1$ per $t\to0$.`],
      solution: [T`$\dfrac{\ln(1+${a}x)}{\sin(${b}x)}=\dfrac{\ln(1+${a}x)}{${a}x}\cdot\dfrac{${b}x}{\sin(${b}x)}\cdot\dfrac{${a}x}{${b}x}$.`,
        T`I primi due fattori tendono a $1$, il terzo vale $\frac{${a}}{${b}}$: il limite è $${ftex(F(a, b))}$.`] };
    if (kind === 1) return { level: 2, tag: "esonero", type: "num", answer: T`e^(${a})`, answerTex: T`e^{${a}}`,
      text: T`Calcolare $\displaystyle\lim_{x\to+\infty}\left(1+\frac{${a}}{x}\right)^x$.`,
      hints: [T`Scrivi la potenza come $e^{x\ln(1+${a}/x)}$.`],
      solution: [T`$\left(1+\frac{${a}}{x}\right)^x=e^{x\ln\left(1+\frac{${a}}{x}\right)}$.`,
        T`Posto $t=\frac{${a}}{x}\to0^+$: $x\ln(1+\frac{${a}}{x})=${a}\,\frac{\ln(1+t)}{t}\to${a}$.`, T`Il limite è $e^{${a}}$.`] };
    if (kind === 2) return { level: 2, type: "num", answer: fjs(F(a, b)), answerTex: ftex(F(a, b)),
      text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{e^{${a}x}-1}{${b}x}$.`,
      hints: [T`Usa $\frac{e^t-1}{t}\to1$ per $t\to0$.`],
      solution: [T`$\dfrac{e^{${a}x}-1}{${b}x}=\dfrac{e^{${a}x}-1}{${a}x}\cdot\dfrac{${a}}{${b}}\to\dfrac{${a}}{${b}}$.`] };
    return { level: 2, type: "num", answer: fjs(F(a * a, 2)), answerTex: ftex(F(a * a, 2)),
      text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{1-\cos(${a}x)}{x^2}$.`,
      hints: [T`Usa $\frac{1-\cos t}{t^2}\to\frac12$ per $t\to0$.`],
      solution: [T`$\dfrac{1-\cos(${a}x)}{x^2}=${a * a}\cdot\dfrac{1-\cos(${a}x)}{(${a}x)^2}\to ${a * a}\cdot\frac12=${ftex(F(a * a, 2))}$.`] };
  } });

  // =====================================================================
  // Cap. 14 — Derivate
  const INNER = [
    { t: "x^2+1", j: "(x^2+1)", dt: "2x", dj: "2*x" }, { t: "3x-1", j: "(3*x-1)", dt: "3", dj: "3" },
    { t: "x^3", j: "(x^3)", dt: "3x^2", dj: "3*x^2" }, { t: "x^2+x", j: "(x^2+x)", dt: "(2x+1)", dj: "(2*x+1)" },
    { t: "2x", j: "(2*x)", dt: "2", dj: "2" }];
  const OUTER = [
    { t: (u) => T`\sin(${u})`, j: (u) => `sin(${u})`, dt: (u) => T`\cos(${u})`, dj: (u) => `cos(${u})` },
    { t: (u) => T`\cos(${u})`, j: (u) => `cos(${u})`, dt: (u) => T`-\sin(${u})`, dj: (u) => `-sin(${u})` },
    { t: (u) => T`e^{${u}}`, j: (u) => `e^(${u})`, dt: (u) => T`e^{${u}}`, dj: (u) => `e^(${u})` },
    { t: (u) => T`\ln(${u})`, j: (u) => `log(${u})`, dt: (u) => T`\frac{1}{${u}}`, dj: (u) => `1/(${u})` },
    { t: (u) => T`\sqrt{${u}}`, j: (u) => `sqrt(${u})`, dt: (u) => T`\frac{1}{2\sqrt{${u}}}`, dj: (u) => `1/(2*sqrt(${u}))` },
    { t: (u) => T`\arctan(${u})`, j: (u) => `atan(${u})`, dt: (u) => T`\frac{1}{1+(${u})^2}`, dj: (u) => `1/(1+(${u})^2)` },
    { t: (u) => T`(${u})^3`, j: (u) => `(${u})^3`, dt: (u) => T`3(${u})^2`, dj: (u) => `3*(${u})^2` }];
  G.push({ key: "derivata", chapter: 14, sec: "14.6", title: "Derivata (composta e prodotto)", make(rng) {
    const g = pick(rng, INNER), h = pick(rng, OUTER);
    const ft = h.t(g.t), fj = h.j(g.j), dft = T`${h.dt(g.t)}\cdot ${g.dt}`, dfj = `${h.dj(g.j)}*${g.dj}`;
    if (rng() < 0.5) return { level: 1, type: "expr", domain: [0.5, 2.5], label: "f'(x) =",
      text: T`Calcolare la derivata di $f(x)=${ft}$.`, answer: dfj,
      hints: [T`Regola della catena: $(h(g(x)))'=h'(g(x))\,g'(x)$ con $g(x)=${g.t}$.`],
      solution: [T`Funzione esterna $h$ e interna $g(x)=${g.t}$, con $g'(x)=${g.dt}$.`, T`$f'(x)=${dft}$.`] };
    const k = ri(rng, 1, 3), xk = k === 1 ? "x" : `x^{${k}}`, xkj = `x^${k}`;
    const dxk = k === 1 ? "1" : k === 2 ? "2x" : `${k}x^{${k - 1}}`, dxkj = `${k}*x^${k - 1}`;
    return { level: 2, type: "expr", domain: [0.5, 2.5], label: "f'(x) =",
      text: T`Calcolare la derivata di $f(x)=${xk}\,${ft}$.`, answer: `${dxkj}*${fj}+${xkj}*${dfj}`,
      hints: [T`Regola del prodotto, poi regola della catena per il secondo fattore.`],
      solution: [T`$(uv)'=u'v+uv'$ con $u=${xk}$, $v=${ft}$.`, T`$v'=${dft}$.`,
        T`$f'(x)=${dxk}\,${ft}+${xk}\,${dft}$.`] };
  } });

  // Studio di funzione sul modello della 2ª prova: f(x)=log(1+x^2) - a·arctan x
  const AVALS = [F(1), F(2), F(1, 2), F(3, 2), F(2, 3), F(4, 3), F(3), F(1, 3), F(5, 2), F(4, 5)];
  G.push({ key: "studio", chapter: 14, sec: "14.13", title: "Studio di funzione (tipo esonero)", make(rng) {
    if (rng() < 0.7) {
      const a = pick(rng, AVALS), c = F(a.n, 2 * a.d); // punto critico a/2
      const at = a.n === 1 && a.d === 1 ? "" : a.d === 1 ? String(a.n) : ftex(a);
      const fT = T`\ln(1+x^2)-${at}\arctan x`;
      const ct = ftex(c), cj = fjs(c);
      const fmin = T`\ln\left(1+${c.d === 1 ? c.n * c.n : T`\frac{${c.n * c.n}}{${c.d * c.d}}`}\right)-${at}\arctan ${c.d === 1 ? c.n : T`\frac{${c.n}}{${c.d}}`}`;
      return { level: 3, tag: "esonero", type: "multi",
        text: T`Studio di funzione. Considerare $f(x)=${fT}$.`,
        parts: [
          { text: "(a) Insieme di definizione.", type: "interval", answer: "R" },
          { text: "(b) Derivata prima.", type: "expr", label: "f'(x) =", answer: `(2*x-${fjs(a)})/(1+x^2)` },
          { text: "(c) Ascissa dell'unico punto critico.", type: "num", answer: cj, answerTex: ct },
          { text: "(d) Natura del punto critico ed estremi assoluti.", type: "mc", correct: 0, options: [
            T`minimo relativo e assoluto; $f$ non ha massimo assoluto`,
            T`massimo relativo e assoluto; $f$ non ha minimo assoluto`,
            T`minimo relativo ma non assoluto`,
            T`punto di flesso a tangente orizzontale`] },
          { text: "(e) Asintoti.", type: "mc", correct: 0, options: [
            T`nessun asintoto`, T`asintoto orizzontale $y=0$ per $x\to\pm\infty$`,
            T`asintoto obliquo $y=2x$`, T`asintoti orizzontali $y=\pm${at}\frac{\pi}{2}$`] }],
        hints: [T`Ricorda $(\ln(1+x^2))'=\frac{2x}{1+x^2}$ e $(\arctan x)'=\frac{1}{1+x^2}$.`,
          T`Per gli estremi assoluti guarda i limiti a $\pm\infty$: $\ln(1+x^2)\to+\infty$ mentre $\arctan x$ è limitata.`],
        solution: [
          T`<b>Dominio.</b> $1+x^2>0$ per ogni $x$ e $\arctan$ è definita su $\mathbb R$: $\operatorname{dom} f=\mathbb R$.`,
          T`<b>Derivata.</b> $f'(x)=\dfrac{2x}{1+x^2}-\dfrac{${at || 1}}{1+x^2}=\dfrac{2x-${at || 1}}{1+x^2}$.`,
          T`<b>Segno.</b> Il denominatore è positivo: $f'(x)>0 \iff x>${ct}$. Dunque $f$ decresce su $]-\infty,${ct}]$ e cresce su $[${ct},+\infty[$: $x=${ct}$ è punto di minimo relativo.`,
          T`<b>Limiti.</b> Per $x\to\pm\infty$: $\ln(1+x^2)\to+\infty$ e $\arctan x\to\pm\frac\pi2$, quindi $f(x)\to+\infty$. Il minimo relativo è anche assoluto, $f(${ct})=${fmin}$; non c'è massimo assoluto.`,
          T`<b>Asintoti.</b> Nessun asintoto verticale (continua su $\mathbb R$), nessuno orizzontale ($f\to+\infty$); obliquo: $\frac{f(x)}{x}\to0$ ma $f(x)-0\cdot x\to+\infty$, quindi nessuno.`] };
    }
    // Variante: f(x) = log(1+x^2) - a x, con 0<a<1 (due punti critici)
    const choice = pick(rng, [[F(4, 5), F(1, 2), F(2)], [F(3, 5), F(1, 3), F(3)], [F(12, 13), F(2, 3), F(3, 2)]]);
    const [a, x1, x2] = choice;
    return { level: 3, tag: "esonero", type: "multi",
      text: T`Studio di funzione. Considerare $f(x)=\ln(1+x^2)-${ftex(a)}\,x$.`,
      parts: [
        { text: "(a) Insieme di definizione.", type: "interval", answer: "R" },
        { text: "(b) Derivata prima.", type: "expr", label: "f'(x) =", answer: `2*x/(1+x^2)-${fjs(a)}` },
        { text: "(c) Punti critici (in ordine crescente, separati da virgola).", type: "tuple", answer: [fjs(x1), fjs(x2)] },
        { text: T`(d) Il punto critico $x=${ftex(x1)}$ è:`, type: "mc", correct: 0, options: [
          "punto di minimo relativo", "punto di massimo relativo", "punto di minimo assoluto", "né massimo né minimo"] },
        { text: "(e) Estremi assoluti.", type: "mc", correct: 0, options: [
          T`$f$ non ha né massimo né minimo assoluto`, T`$f$ ha minimo assoluto in $x=${ftex(x1)}$`,
          T`$f$ ha massimo assoluto in $x=${ftex(x2)}$`, T`$f$ ha sia massimo sia minimo assoluto`] }],
      hints: [T`Riduci $f'(x)$ a un'unica frazione: il segno dipende da un polinomio di secondo grado.`,
        T`Per $x\to+\infty$ il termine lineare domina il logaritmo.`],
      solution: [
        T`<b>Dominio.</b> $\mathbb R$.`,
        T`<b>Derivata.</b> $f'(x)=\dfrac{2x}{1+x^2}-${ftex(a)}=\dfrac{-${ftex(a)}x^2+2x-${ftex(a)}}{1+x^2}$.`,
        T`<b>Punti critici.</b> $${ftex(a)}x^2-2x+${ftex(a)}=0$ ha soluzioni $x=${ftex(x1)}$ e $x=${ftex(x2)}$.`,
        T`<b>Segno.</b> $f'>0$ tra le radici, $f'<0$ all'esterno: $x=${ftex(x1)}$ è minimo relativo, $x=${ftex(x2)}$ massimo relativo.`,
        T`<b>Limiti.</b> $f(x)\to+\infty$ per $x\to-\infty$ e $f(x)\to-\infty$ per $x\to+\infty$ (il termine $-${ftex(a)}x$ domina $\ln(1+x^2)$): nessun estremo assoluto.`,
        T`<b>Asintoti.</b> Nessuno: $\frac{f(x)}{x}\to-${ftex(a)}$ ma $f(x)+${ftex(a)}x=\ln(1+x^2)\to+\infty$.`] };
  } });

  // =====================================================================
  // Cap. 16 — Integrali (come la 2ª prova)
  const DEF_PARTS = [
    { f: T`(\ln x)^2`, prim: T`x\left((\ln x)^2-2\ln x+2\right)`, a: "1", b: "e", at: "1", bt: "e", ans: "e-2", tex: "e-2" },
    { f: T`(\ln x)^2`, prim: T`x\left((\ln x)^2-2\ln x+2\right)`, a: "1", b: "e^2", at: "1", bt: "e^2", ans: "2*e^2-2", tex: "2e^2-2" },
    { f: T`(\ln x)^2`, prim: T`x\left((\ln x)^2-2\ln x+2\right)`, a: "e", b: "e^2", at: "e", bt: "e^2", ans: "2*e^2-e", tex: "2e^2-e" },
    { f: T`(\ln x)^2`, prim: T`x\left((\ln x)^2-2\ln x+2\right)`, a: "1/e", b: "1", at: "1/e", bt: "1", ans: "2-5/e", tex: T`2-\frac{5}{e}` },
    { f: T`(\ln x)^2`, prim: T`x\left((\ln x)^2-2\ln x+2\right)`, a: "1", b: "2", at: "1", bt: "2", ans: "2*log(2)^2-4*log(2)+2", tex: T`2(\ln 2)^2-4\ln 2+2` },
    { f: T`x\ln x`, prim: T`\frac{x^2}{2}\ln x-\frac{x^2}{4}`, a: "1", b: "e", at: "1", bt: "e", ans: "(e^2+1)/4", tex: T`\frac{e^2+1}{4}` },
    { f: T`x^2\ln x`, prim: T`\frac{x^3}{3}\ln x-\frac{x^3}{9}`, a: "1", b: "e", at: "1", bt: "e", ans: "(2*e^3+1)/9", tex: T`\frac{2e^3+1}{9}` },
    { f: T`\ln x`, prim: T`x\ln x-x`, a: "1", b: "e^2", at: "1", bt: "e^2", ans: "e^2+1", tex: "e^2+1" },
    { f: T`x e^{x}`, prim: T`(x-1)e^{x}`, a: "0", b: "1", at: "0", bt: "1", ans: "1", tex: "1" },
    { f: T`x e^{2x}`, prim: T`\left(\frac{x}{2}-\frac14\right)e^{2x}`, a: "0", b: "1", at: "0", bt: "1", ans: "(e^2+1)/4", tex: T`\frac{e^2+1}{4}` },
    { f: T`x\sin x`, prim: T`\sin x-x\cos x`, a: "0", b: "pi", at: "0", bt: T`\pi`, ans: "pi", tex: T`\pi` },
    { f: T`x\cos x`, prim: T`x\sin x+\cos x`, a: "0", b: "pi/2", at: "0", bt: T`\frac{\pi}{2}`, ans: "pi/2-1", tex: T`\frac{\pi}{2}-1` }];
  G.push({ key: "intparti", chapter: 16, sec: "16.7", title: "Integrale definito per parti", make(rng) {
    const d = pick(rng, DEF_PARTS);
    const isLog = d.f.includes("log");
    return { level: 2, tag: "esonero", type: "num", answer: d.ans, answerTex: d.tex,
      text: T`Calcolare $\displaystyle\int_{${d.at}}^{${d.bt}} ${d.f}\,dx$.`,
      hints: [isLog ? T`Integra per parti prendendo come fattore finito il logaritmo (o la sua potenza) e come fattore differenziale ${d.f.startsWith("x") ? T`la potenza di $x$` : T`$1$`}.` : T`Integra per parti derivando il polinomio.`],
      solution: [T`Per parti si trova una primitiva: $F(x)=${d.prim}$ (verifica derivando).`,
        T`$\displaystyle\int_{${d.at}}^{${d.bt}} ${d.f}\,dx=F(${d.bt})-F(${d.at})=${d.tex}$.`] };
  } });

  G.push({ key: "intsost", chapter: 16, sec: "16.7", title: "Integrale per sostituzione (arcotangente)", make(rng) {
    const k = pick(rng, [F(1), F(2), F(3), F(1, 2)]), c = pick(rng, [F(1), F(2), k, F(3)]);
    const ek = (m) => { const e = fmul(k, F(m)); return e.d === 1 ? (e.n === 1 ? "x" : e.n + "x") : T`\frac{${e.n === 1 ? "" : e.n}x}{${e.d}}`; };
    const coeff = fdiv(c, k);
    const ct = c.n === 1 && c.d === 1 ? "" : ftex(c);
    const rt = coeff.n === 1 && coeff.d === 1 ? "" : ftex(coeff);
    const order = rng() < 0.5;
    const den = order ? T`e^{${ek(2)}}+1` : T`1+e^{${ek(2)}}`;
    return { level: 2, tag: "esonero", type: "expr", upToConst: true, domain: [-2, 2], label: "primitiva:",
      text: T`Calcolare $\displaystyle\int\frac{${ct}e^{${ek(1)}}}{${den}}\,dx$.`,
      answer: `${fjs(coeff)}*atan(e^(${fjs(k)}*x))`,
      hints: [T`Poni $t=e^{${ek(1)}}$: allora $e^{${ek(2)}}=t^2$ e $dt=${ftex(k) === "1" ? "" : ftex(k)}e^{${ek(1)}}dx$.`],
      solution: [T`Con $t=e^{${ek(1)}}$ si ha $dt=${ftex(k) === "1" ? "" : ftex(k)}\,e^{${ek(1)}}\,dx$, quindi $${ct}e^{${ek(1)}}dx=${rt || "1"}\,dt$.`,
        T`$\displaystyle\int\frac{${rt}\,dt}{1+t^2}=${rt}\arctan t+C$.`,
        T`Risultato: $${rt}\arctan\left(e^{${ek(1)}}\right)+C$.`] };
  } });

  // =====================================================================
  // Cap. 17 — Algebra lineare (come la 2ª prova)
  G.push({ key: "det2", chapter: 17, sec: "17.2", title: "Determinante 2×2", make(rng) {
    const M = [[nz(rng, -5, 5), ri(rng, -5, 5)], [ri(rng, -5, 5), nz(rng, -5, 5)]];
    const d = det(M);
    const p = (v) => v < 0 ? `(${v})` : v;
    return { level: 1, tag: "esonero", type: "num", answer: String(d),
      text: T`Calcolare $\det${pmat(M)}$.`,
      solution: [T`$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.`,
        T`$${p(M[0][0])}\cdot${p(M[1][1])}-${p(M[0][1])}\cdot${p(M[1][0])}=${M[0][0] * M[1][1]}-${p(M[0][1] * M[1][0])}=${d}$.`] };
  } });

  G.push({ key: "det3", chapter: 17, sec: "17.2", title: "Determinante 3×3", make(rng) {
    let M; do { M = [0, 1, 2].map(() => [0, 1, 2].map(() => ri(rng, -2, 4))); } while (det(M) === 0 || M.flat().filter((v) => v === 0).length > 3);
    const d = det(M);
    const minor = (j) => M.slice(1).map((r) => r.filter((_, k) => k !== j));
    const terms = [0, 1, 2].map((j) => T`${j === 0 ? "" : j === 1 ? "-" : "+"}(${M[0][j]})\cdot${dmat(minor(j))}`).join("");
    const vals = [0, 1, 2].map((j) => T`${j === 0 ? "" : j === 1 ? "-" : "+"}(${M[0][j]})(${det(minor(j))})`).join("");
    return { level: 2, tag: "esonero", type: "num", answer: String(d),
      text: T`Calcolare $\det${pmat(M)}$.`,
      hints: [T`Sviluppa secondo la prima riga (Laplace) oppure usa la regola di Sarrus.`],
      solution: [T`Sviluppo di Laplace secondo la prima riga: $${terms}$`, T`$=${vals}=${d}$.`] };
  } });

  G.push({ key: "rango", chapter: 17, sec: "17.3", title: "Rango di una matrice 3×3", make(rng) {
    let M, r;
    do {
      const r1 = [0, 1, 2].map(() => ri(rng, -2, 3)), t = pick(rng, [2, -1, 3, -2]);
      const r3 = [0, 1, 2].map(() => ri(rng, -2, 3));
      const rows = rng() < 0.85 ? [r1, r1.map((v) => t * v), r3] : [r1, r1.map((v) => t * v), r1.map((v) => -v)];
      const order = pick(rng, [[0, 1, 2], [0, 2, 1], [2, 0, 1]]);
      M = order.map((i) => rows[i]); r = rankOf(M);
    } while (M.some((row) => row.every((v) => v === 0)) || r === 0);
    return { level: 1, tag: "esonero", type: "num", answer: String(r),
      text: T`Determinare il rango di $A=${pmat(M)}$.`,
      hints: [T`Due righe proporzionali rendono nullo il determinante; cerca poi un minore $2\times2$ non nullo.`],
      solution: [T`$\det A=${det(M)}$, quindi ${det(M) === 0 ? T`$\operatorname{rk}A<3$` : T`$\operatorname{rk}A=3$`}.`,
        r === 2 ? T`Due righe sono proporzionali, ma le restanti due sono linearmente indipendenti (c'è un minore $2\times2$ non nullo): $\operatorname{rk}A=2$.` :
        r === 1 ? T`Tutte le righe sono multiple di una stessa riga non nulla: $\operatorname{rk}A=1$.` : T`$\operatorname{rk}A=3$.`] };
  } });

  const RC_OPTS = ["incompatibile (nessuna soluzione)", "una sola soluzione", "infinite soluzioni, dipendenti da 1 parametro", "infinite soluzioni, dipendenti da 2 parametri"];
  const sysTex = (A, b, vars) => T`\begin{cases}` + A.map((row, i) => {
    let s = ""; row.forEach((c, j) => { if (!c) return; const t = Math.abs(c) === 1 ? vars[j] : Math.abs(c) + vars[j]; s += s ? (c < 0 ? " - " : " + ") + t : (c < 0 ? "-" : "") + t; });
    return (s || "0") + " = " + b[i];
  }).join(T`\\`) + T`\end{cases}`;
  G.push({ key: "rouche", chapter: 17, sec: "17.3", title: "Rouché–Capelli", make(rng) {
    let A, b, rA, rAb;
    do {
      const e1 = [0, 1, 2].map(() => ri(rng, -1, 2)), e3 = [0, 1, 2].map(() => ri(rng, -1, 2));
      const t = pick(rng, [2, 3, -1]), b1 = ri(rng, -2, 3), b3 = ri(rng, -2, 3);
      const incompat = rng() < 0.3;
      A = [e1, e1.map((v) => t * v), e3]; b = [b1, t * b1 + (incompat ? pick(rng, [1, -1, 2]) : 0), b3];
      rA = rankOf(A); rAb = rankOf(A.map((r, i) => [...r, b[i]]));
    } while (A.some((r) => r.filter((v) => v).length < 2) || rA < 2);
    const nsol = rA !== rAb ? 0 : rA === 3 ? 1 : 3 - rA + 1;
    return { level: 2, tag: "esonero", type: "multi",
      text: T`Stabilire compatibilità e numero di soluzioni del sistema $${sysTex(A, b, ["x", "y", "z"])}$`,
      parts: [
        { text: T`Rango della matrice dei coefficienti $A$.`, type: "num", answer: String(rA) },
        { text: T`Rango della matrice completa $(A|b)$.`, type: "num", answer: String(rAb) },
        { text: "Il sistema è:", type: "mc", correct: nsol, options: RC_OPTS, noShuffle: true }],
      hints: [T`Confronta la seconda equazione con la prima.`, T`Teorema di Rouché–Capelli: compatibile $\iff \operatorname{rk}A=\operatorname{rk}(A|b)$; in tal caso le soluzioni dipendono da $n-\operatorname{rk}A$ parametri.`],
      solution: [
        T`I coefficienti della seconda equazione sono multipli di quelli della prima: $\operatorname{rk}A=${rA}$.`,
        rA === rAb ? T`Anche i termini noti rispettano la stessa proporzione: la seconda equazione è conseguenza della prima, $\operatorname{rk}(A|b)=${rAb}$.` :
          T`I termini noti non rispettano la stessa proporzione: le due equazioni sono incompatibili, $\operatorname{rk}(A|b)=${rAb}$.`,
        rA === rAb ? T`Per Rouché–Capelli il sistema è compatibile con $\infty^{${3 - rA}}$ soluzioni (${3 - rA} parametro).` : T`Per Rouché–Capelli il sistema è incompatibile.`] };
  } });

  function makeGauss(rng, n) {
    const vars = n === 4 ? ["x", "y", "z", "w"] : ["x", "y", "z"];
    // A = L·U con L unitriangolare inferiore e U triangolare superiore a coefficienti interi:
    // l'eliminazione di Gauss (senza scambi) procede con moltiplicatori interi, come nelle prove.
    let A, s;
    do {
      const U = vars.map((_, i) => vars.map((_, j) => i === 0 ? 1 : j < i ? 0 : j === i ? pick(rng, [1, -1, 1, -1, 2, -2, 3, -3]) : ri(rng, -2, 2)));
      const L = vars.map((_, i) => vars.map((_, j) => j === i ? 1 : j < i ? pick(rng, [-1, 0, 1, 1, 2, -1, 3, 2]) : 0));
      A = L.map((row) => vars.map((_, j) => row.reduce((acc, l, k) => acc + l * U[k][j], 0)));
      s = vars.map(() => ri(rng, -2, 2));
    } while (det(A) === 0 || A.some((r) => r.filter((v) => v).length < 3 || r.some((v) => Math.abs(v) > 5)) ||
             A.some((r, i) => A.some((q, k) => k !== i && r.every((v, j) => v === q[j]))) || s.every((v) => v === 0));
    const b = A.map((r) => r.reduce((acc, v, j) => acc + v * s[j], 0));
    const g = gauss(A.map((r, i) => [...r, b[i]]), n);
    return { level: n === 4 ? 3 : 2, tag: "esonero", type: "tuple", label: "(" + vars.join(", ") + ") =",
      text: T`Risolvere con il metodo di Gauss il sistema $${sysTex(A, b, vars)}$<br>Scrivere la soluzione come $${vars.join(", ")}$ separati da virgole.`,
      answer: s.map(String),
      hints: [T`Usa la prima equazione per eliminare $x$ dalle altre, poi procedi colonna per colonna fino a una forma triangolare.`],
      solution: [T`Matrice completa: $${augTex(A.map((r, i) => [...r, b[i]].map((v) => F(v))), n)}$`,
        T`Operazioni elementari: $${g.steps.join(T`;\ `)}$.`,
        T`Forma a scala: $${augTex(g.R, n)}$`,
        T`Risolvendo dal basso (sostituzione all'indietro): $(${vars.join(",")})=(${s.join(",")})$.`] };
  }
  G.push({ key: "gauss3", chapter: 17, sec: "17.3", title: "Sistema 3×3 (Gauss)", make: (rng) => makeGauss(rng, 3) });
  G.push({ key: "gauss4", chapter: 17, sec: "17.3", title: "Sistema 4×4 (Gauss)", make: (rng) => makeGauss(rng, 4) });

  // Esposti per i test
  window.GenUtil = { solveRational, F, gauss, det };
})();
