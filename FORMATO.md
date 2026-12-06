# Formato degli esercizi

Ogni capitolo degli appunti ha un file `data/capNN.js` (NN = numero del capitolo a due cifre).
Il file chiama una sola volta la funzione `capitolo(numero, [esercizi])`.

```js
var T = String.raw;   // permette di scrivere LaTeX senza raddoppiare le barre
capitolo(9, [
  { id: "9-teo-1", sec: "9.1", level: 1, tag: "teoria", type: "tf",
    text: T`Se $D(x)<0$, la disequazione $\frac{N(x)}{D(x)}\ge 0$ equivale a $N(x)\le 0$.`,
    answer: true,
    solution: [T`Moltiplicando per $D(x)<0$ il verso della disuguaglianza si inverte.`] },

  { id: "9-1", sec: "9.1", level: 2, tag: "esonero", type: "interval",
    text: T`Risolvere la disequazione $\dfrac{x-2}{x^2-1}\ge 0$.`,
    answer: "]-1,1[ U [2,+inf[",
    hints: [T`Studia separatamente il segno di $N(x)=x-2$ e di $D(x)=x^2-1$.`],
    solution: [T`$N(x)\ge0 \iff x\ge 2$.`, T`$D(x)>0 \iff x<-1$ oppure $x>1$.`,
               T`Tabella dei segni: la frazione è $\ge0$ per $x\in\,]-1,1[\,\cup[2,+\infty[$.`] },
]);
```

## Campi comuni

| campo | obbligatorio | significato |
|---|---|---|
| `id` | sì | identificativo unico, forma `"N-k"` (es. `"14-7"`), per la teoria `"N-teo-k"` |
| `sec` | sì | paragrafo degli appunti, chiave di `data/chapters.js` (es. `"14.13"`) |
| `level` | sì | 1 = base, 2 = intermedio, 3 = avanzato |
| `tag` | no | `"teoria"` (domanda di teoria), `"esonero"` (esercizio sul modello delle prove intercorso), `"chimica"` (contesto chimico) |
| `type` | sì | `mc`, `tf`, `num`, `expr`, `interval`, `tuple`, `open`, `multi` |
| `text` | sì | testo con LaTeX tra `$...$` o `$$...$$` |
| `hints` | no | lista di suggerimenti, mostrati uno alla volta |
| `solution` | sì | lista di passaggi, mostrati uno alla volta |

Tutto il testo è in italiano; nel LaTeX gli intervalli aperti si scrivono `]a,b[` come negli appunti,
il logaritmo naturale si scrive `\ln` (come nelle prove; negli appunti anche `\log`), l'arcotangente `\arctan`.
Dentro `T\`...\`` non scrivere mai la sequenza `${` (è un'interpolazione JavaScript): usa `$ {` o `${}` → `$\,{}`.
Nel testo, un accapo si ottiene con `<br>`; si possono usare `<b>`, `<i>`.

## Tipi

- **`mc`** scelta multipla: `options: [T\`...\`, ...]` (di solito 4) e `correct: indice` (da 0). Le opzioni vengono mescolate a video.
- **`tf`** vero/falso: `answer: true | false`.
- **`num`** risposta numerica: `answer: "sqrt(2)/2"` (sintassi math.js: `sqrt`, `pi`, `e`, `log` = ln, `^`, `atan`...).
  Per i limiti sono ammessi `"Infinity"`, `"-Infinity"`, `"nonesiste"`. Facoltativi: `answerTex` (come mostrare il valore esatto), `tol`.
  Lo studente può scrivere un'espressione esatta o un decimale (accettato con tolleranza 0,2%, se il valore esatto non è intero).
- **`expr`** espressione nella variabile `var` (default `"x"`): `answer: "2*x*cos(x^2)"`.
  `domain: [a,b]` è l'intervallo in cui confrontare numericamente (default `[-3,3]`; usare ad es. `[0.2,4]` se compaiono `log x` o `sqrt(x)`).
  `upToConst: true` per le primitive (accetta qualsiasi costante additiva).
- **`interval`** insieme delle soluzioni: unione di intervalli `]a,b[`, `[a,b]`, `]a,b]`, `[a,b[`, punti `{a}`, `R`, `vuoto`, separati da `U`.
  Estremi come espressioni (`-inf`, `+inf`, `sqrt(3)`, `1/2`, `pi/6`).
- **`tuple`** lista di numeri (soluzione di un sistema, vettore): `answer: ["1","2","-1"]`; lo studente scrive `1, 2, -1`.
- **`open`** svolgimento libero (dimostrazioni, studi di funzione completi): nessuna verifica automatica; lo studente
  confronta con la soluzione e si autovaluta.
- **`multi`** esercizio a più domande (come gli esoneri): `parts: [ {text, type, answer, ...}, ... ]`,
  ciascuna parte con un tipo fra i precedenti (non `multi`). `hints` e `solution` stanno sull'esercizio.

## Generatori casuali

`js/generators.js` registra generatori di esercizi sempre nuovi (`GENERATORI.push({chapter, sec, title, make(rng)})`),
che restituiscono un oggetto nello stesso formato. Sono usati nella sezione "Allenamento" del capitolo
e nella "Simulazione d'esonero".

## Verifica

Aprire `test.html` nel browser: carica tutti i capitoli, controlla che il LaTeX si componga,
che ogni risposta sia leggibile e che risulti corretta rispetto a se stessa, e prova tutti i generatori.
