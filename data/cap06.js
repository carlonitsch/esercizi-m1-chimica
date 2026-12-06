// Capitolo 6 - Funzione radice
var T = String.raw;
capitolo(6, [
  // ---------------- Domande di teoria ----------------
  { id: "6-teo-1", sec: "6.1", level: 1, tag: "teoria", type: "mc",
    text: T`Il dominio della funzione $f(x)=\sqrt[4]{x}$ è:`,
    options: [T`$[0,+\infty[$`, T`$]0,+\infty[$`, T`$\mathbb R$`, T`$]-\infty,0]$`],
    correct: 0,
    solution: [T`L'indice è pari: la radice è definita solo per radicando non negativo, e $\sqrt[4]{0}=0$. Dominio $[0,+\infty[$.`] },

  { id: "6-teo-2", sec: "6.1", level: 1, tag: "teoria", type: "tf",
    text: T`Il dominio della funzione $f(x)=\sqrt[3]{x}$ è $\mathbb R$.`,
    answer: true,
    solution: [T`L'indice è dispari: $\sqrt[3]{x}$ è definita per ogni $x$ reale, ponendo $\sqrt[3]{x}=-\sqrt[3]{-x}$ per $x<0$ (ad esempio $\sqrt[3]{-8}=-2$).`] },

  { id: "6-teo-3", sec: "6.1", level: 1, tag: "teoria", type: "mc",
    text: T`Per ogni $x\in\mathbb R$, l'espressione $\sqrt{x^2}$ è uguale a:`,
    options: [T`$|x|$`, T`$x$`, T`$-x$`, T`$x^2$`],
    correct: 0,
    solution: [T`$\sqrt{x^2}$ è il numero $\ge0$ il cui quadrato è $x^2$, cioè $|x|$. Ad esempio $\sqrt{(-3)^2}=\sqrt9=3=|-3|$, non $-3$.`] },

  { id: "6-teo-4", sec: "6.1", level: 1, tag: "teoria", type: "tf",
    text: T`La funzione $f(x)=\sqrt[5]{x}$ è dispari e strettamente crescente su $\mathbb R$.`,
    answer: true,
    solution: [T`Per indice dispari la radice è l'inversa di $x^5$, che è dispari e strettamente crescente su $\mathbb R$: la radice eredita entrambe le proprietà.`] },

  { id: "6-teo-5", sec: "6.1", level: 1, tag: "teoria", type: "mc",
    text: T`Siano $n$ pari e $a\le0$. La disequazione $\sqrt[n]{x}<a$ è:`,
    options: [T`impossibile`, T`verificata per ogni $x\ge0$`, T`verificata per $0\le x<a^n$`, T`verificata per $x<a^n$`],
    correct: 0,
    solution: [T`Una radice di indice pari è sempre $\ge0$, quindi non può essere minore di un numero $a\le0$.`] },

  // ---------------- Esercizi ----------------
  { id: "6-1", sec: "6.1", level: 1, type: "num",
    text: T`Calcolare $\sqrt[3]{-64}+\sqrt[4]{81}$.`,
    answer: "-1",
    solution: [T`$\sqrt[3]{-64}=-\sqrt[3]{64}=-4$ (indice dispari).`, T`$\sqrt[4]{81}=3$, perché $3^4=81$.`, T`Somma: $-4+3=-1$.`] },

  { id: "6-2", sec: "6.1", level: 1, type: "interval",
    text: T`Risolvere la disequazione $\sqrt[3]{x}>-2$.`,
    answer: "]-8,+inf[",
    solution: [T`Indice dispari: si eleva al cubo mantenendo il verso.`, T`$x>(-2)^3=-8$.`, T`Soluzione: $x\in\,]-8,+\infty[$.`] },

  { id: "6-3", sec: "6.1", level: 1, type: "interval",
    text: T`Risolvere la disequazione $\sqrt{x}<3$.`,
    answer: "[0,9[",
    solution: [T`Condizione di esistenza: $x\ge0$.`, T`Il secondo membro è positivo: elevando al quadrato $x<9$.`, T`Soluzione: $0\le x<9$, cioè $x\in[0,9[$.`] },

  { id: "6-4", sec: "6.1", level: 2, type: "interval",
    text: T`Risolvere la disequazione $\sqrt[4]{x}>-1$.`,
    answer: "[0,+inf[",
    hints: [T`Una radice di indice pari non è mai negativa. Non dimenticare il dominio.`],
    solution: [T`Dominio: $x\ge0$.`, T`$\sqrt[4]{x}\ge0>-1$ per ogni $x$ del dominio.`, T`Soluzione: $x\in[0,+\infty[$.`] },

  { id: "6-5", sec: "6.1", level: 2, type: "interval",
    text: T`Risolvere la disequazione $\sqrt{x-1}\le 2$.`,
    answer: "[1,5]",
    hints: [T`Imponi la condizione di esistenza $x-1\ge0$, poi eleva al quadrato (entrambi i membri sono non negativi).`],
    solution: [T`Dominio: $x-1\ge0\iff x\ge1$.`, T`Elevando al quadrato: $x-1\le4\iff x\le5$.`, T`Soluzione: $1\le x\le5$, cioè $x\in[1,5]$.`] },

  { id: "6-6", sec: "6.1", level: 2, type: "interval",
    text: T`Risolvere la disequazione $\sqrt[3]{x+1}\le 2$.`,
    answer: "]-inf,7]",
    hints: [T`Indice dispari: nessuna condizione di esistenza, e si può elevare al cubo.`],
    solution: [T`Elevando al cubo (funzione crescente): $x+1\le8$.`, T`$x\le7$.`, T`Soluzione: $x\in\,]-\infty,7]$.`] },

  { id: "6-7", sec: "6.1", level: 2, tag: "esonero", type: "interval",
    text: T`Determinare il dominio della funzione $f(x)=\sqrt{x^2-3x-4}$.`,
    answer: "]-inf,-1] U [4,+inf[",
    hints: [T`Il radicando di una radice quadrata deve essere $\ge0$.`],
    solution: [T`Serve $x^2-3x-4\ge0$.`, T`$\Delta=9+16=25$, radici $x=\frac{3\mp5}{2}$, cioè $-1$ e $4$.`,
               T`Valori esterni, estremi inclusi: dominio $]-\infty,-1]\cup[4,+\infty[$.`] },

  { id: "6-8", sec: "6.1", level: 2, type: "interval",
    text: T`Determinare il dominio della funzione $f(x)=\sqrt[4]{4-x^2}+\sqrt[3]{x-5}$.`,
    answer: "[-2,2]",
    hints: [T`Solo la radice di indice pari pone condizioni.`],
    solution: [T`$\sqrt[3]{x-5}$ è definita per ogni $x$ (indice dispari).`, T`$\sqrt[4]{4-x^2}$ richiede $4-x^2\ge0\iff x^2\le4\iff -2\le x\le2$.`,
               T`Dominio: $[-2,2]$.`] },

  { id: "6-9", sec: "6.1", level: 2, type: "num",
    text: T`Calcolare $\sqrt{\left(1-\sqrt2\right)^2}$.`,
    answer: "sqrt(2)-1",
    hints: [T`Ricorda che $\sqrt{a^2}=|a|$. Che segno ha $1-\sqrt2$?`],
    solution: [T`$\sqrt{(1-\sqrt2)^2}=|1-\sqrt2|$.`, T`Poiché $\sqrt2>1$, si ha $1-\sqrt2<0$, dunque $|1-\sqrt2|=\sqrt2-1$.`] },

  { id: "6-10", sec: "6.1", level: 2, type: "interval",
    text: T`Risolvere la disequazione $\sqrt[3]{x^2-1}>2$.`,
    answer: "]-inf,-3[ U ]3,+inf[",
    hints: [T`Indice dispari: eleva al cubo; ottieni una disequazione con una potenza pari.`],
    solution: [T`Elevando al cubo: $x^2-1>8\iff x^2>9$.`, T`Valori esterni: $x<-3$ oppure $x>3$.`, T`Soluzione: $x\in\,]-\infty,-3[\,\cup\,]3,+\infty[$.`] },

  { id: "6-11", sec: "6.1", level: 3, type: "interval",
    text: T`Risolvere la disequazione $x-5\sqrt{x}+6<0$.`,
    answer: "]4,9[",
    hints: [T`Poni $y=\sqrt x$, con $y\ge0$, e osserva che $x=y^2$.`, T`Risolta la disequazione in $y$, torna a $x$ elevando al quadrato.`],
    solution: [T`Dominio $x\ge0$. Con $y=\sqrt x\ge0$: $y^2-5y+6<0$.`, T`Radici $y=2$, $y=3$; valori interni: $2<y<3$.`,
               T`$2<\sqrt x<3$; tutti i membri sono positivi, quindi elevando al quadrato: $4<x<9$.`, T`Soluzione: $x\in\,]4,9[$.`] },

  { id: "6-12", sec: "6.1", level: 3, type: "interval",
    text: T`Risolvere la disequazione $\sqrt{x}-2\sqrt[4]{x}-3\ge 0$.`,
    answer: "[81,+inf[",
    hints: [T`Poni $y=\sqrt[4]{x}\ge0$: allora $\sqrt x=y^2$.`],
    solution: [T`Dominio $x\ge0$. Con $y=\sqrt[4]x\ge0$: $y^2-2y-3\ge0$.`, T`Radici $y=-1$ e $y=3$; valori esterni: $y\le-1$ oppure $y\ge3$.`,
               T`$y\le-1$ è impossibile perché $y\ge0$; resta $\sqrt[4]x\ge3\iff x\ge3^4=81$.`, T`Soluzione: $x\in[81,+\infty[$.`] },
]);
