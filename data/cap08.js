// Capitolo 8 - Funzione potenza con esponente reale
var T = String.raw;
capitolo(8, [
  // ---------------- Domande di teoria ----------------
  { id: "8-teo-1", sec: "8.1", level: 1, tag: "teoria", type: "mc",
    text: T`Il dominio della funzione $f(x)=x^{-\pi}$ è:`,
    options: [T`$]0,+\infty[$`, T`$[0,+\infty[$`, T`$\mathbb R$`, T`$\mathbb R\setminus\{0\}$`],
    correct: 0,
    solution: [T`Con esponente reale (non intero) la base deve essere strettamente positiva; inoltre per $\alpha<0$ non si può porre $x=0$, perché $x^{-\pi}=\dfrac1{x^\pi}$. Dominio $]0,+\infty[$.`] },

  { id: "8-teo-2", sec: "8.1", level: 1, tag: "teoria", type: "mc",
    text: T`Sia $\alpha\in\mathbb R$, $\alpha\ne0$. La funzione $x\mapsto x^\alpha$, definita su $]0,+\infty[$, è strettamente decrescente se e solo se:`,
    options: [T`$\alpha<0$`, T`$\alpha>0$`, T`$0<\alpha<1$`, T`$\alpha>1$`],
    correct: 0,
    solution: [T`Per $\alpha>0$ la funzione è strettamente crescente, per $\alpha<0$ è strettamente decrescente (perché $x^\alpha=\frac{1}{x^{-\alpha}}$ con $-\alpha>0$).`] },

  { id: "8-teo-3", sec: "8.1", level: 1, tag: "teoria", type: "tf",
    text: T`Per ogni $\alpha\in\mathbb R$, $\alpha\ne0$, il grafico di $f(x)=x^\alpha$ passa per il punto $(1,1)$.`,
    answer: true,
    solution: [T`$1^\alpha=1$ per ogni $\alpha$ reale.`] },

  { id: "8-teo-4", sec: "8.2", level: 1, tag: "teoria", type: "tf",
    text: T`Siano $\alpha<0$ e $b>0$. Allora $x^\alpha>b\iff x>b^{1/\alpha}$.`,
    answer: false,
    solution: [T`Per $\alpha<0$ la funzione $x^\alpha$ è decrescente: il verso si inverte e, tenendo conto del dominio, $x^\alpha>b\iff 0<x<b^{1/\alpha}$.`] },

  { id: "8-teo-5", sec: "8.1", level: 1, tag: "teoria", type: "mc",
    text: T`Quale delle seguenti funzioni è una <i>potenza</i> (base variabile, esponente fisso) strettamente crescente sul suo dominio?`,
    options: [T`$f(x)=x^{\sqrt3}$`, T`$f(x)=\left(\sqrt3\right)^x$`, T`$f(x)=x^{-\sqrt3}$`, T`$f(x)=\left(\frac{1}{\sqrt3}\right)^x$`],
    correct: 0,
    solution: [T`$\left(\sqrt3\right)^x$ e $\left(\frac1{\sqrt3}\right)^x$ sono esponenziali (base fissa, esponente variabile).`,
               T`Fra le potenze, $x^{\sqrt3}$ ha esponente positivo, quindi è crescente; $x^{-\sqrt3}$ ha esponente negativo ed è decrescente.`] },

  // ---------------- Esercizi ----------------
  { id: "8-1", sec: "8.1", level: 1, type: "num",
    text: T`Calcolare $\left(2^{\sqrt2}\right)^{\sqrt2}$.`,
    answer: "4",
    solution: [T`Potenza di potenza: $\left(2^{\sqrt2}\right)^{\sqrt2}=2^{\sqrt2\cdot\sqrt2}=2^2=4$.`] },

  { id: "8-2", sec: "8.1", level: 2, type: "expr",
    text: T`Semplificare, per $x>0$, l'espressione $\left(x^{\sqrt3}\right)^{\sqrt3}\cdot x^{-1}$.`,
    answer: "x^2", domain: [0.2, 4],
    hints: [T`Usa $(a^r)^s=a^{rs}$ e $a^r\cdot a^s=a^{r+s}$.`],
    solution: [T`$\left(x^{\sqrt3}\right)^{\sqrt3}=x^{\sqrt3\cdot\sqrt3}=x^3$.`, T`$x^3\cdot x^{-1}=x^{3-1}=x^2$.`] },

  { id: "8-3", sec: "8.1", level: 2, type: "mc",
    text: T`Quale delle seguenti disuguaglianze è vera?`,
    options: [T`$(0{,}7)^{\pi}<(0{,}8)^{\pi}$`, T`$(0{,}7)^{-\pi}<(0{,}8)^{-\pi}$`, T`$\pi^{0{,}7}>\pi^{0{,}8}$`, T`$(0{,}7)^{\pi}>(0{,}7)^{3}$`],
    correct: 0,
    hints: [T`Distingui: nelle prime due è fisso l'esponente (funzione potenza), nelle altre è fissa la base (funzione esponenziale).`],
    solution: [T`$x^\pi$ è crescente ($\pi>0$): $0{,}7<0{,}8\Rightarrow(0{,}7)^\pi<(0{,}8)^\pi$. <b>Vera.</b>`,
               T`$x^{-\pi}$ è decrescente: $(0{,}7)^{-\pi}>(0{,}8)^{-\pi}$, quindi la seconda è falsa.`,
               T`$\pi^x$ è crescente (base $\pi>1$): $\pi^{0{,}7}<\pi^{0{,}8}$, falsa.`,
               T`$(0{,}7)^x$ è decrescente (base $<1$) e $\pi>3$: $(0{,}7)^\pi<(0{,}7)^3$, falsa.`] },

  { id: "8-4", sec: "8.1", level: 2, type: "tf",
    text: T`Senza calcolatrice: $\left(\sqrt2\right)^{-\pi}>\left(\sqrt3\right)^{-\pi}$.`,
    answer: true,
    hints: [T`L'esponente $-\pi$ è fisso e negativo: che monotonia ha $x\mapsto x^{-\pi}$?`],
    solution: [T`La funzione $x^{-\pi}$ è strettamente decrescente su $]0,+\infty[$.`, T`Poiché $\sqrt2<\sqrt3$, si ha $\left(\sqrt2\right)^{-\pi}>\left(\sqrt3\right)^{-\pi}$. Vera.`] },

  { id: "8-5", sec: "8.2", level: 1, type: "interval",
    text: T`Risolvere la disequazione $x^{-\sqrt2}+1>0$.`,
    answer: "]0,+inf[",
    solution: [T`Dominio: $x>0$.`, T`$x^{-\sqrt2}>-1$ è sempre vera nel dominio, perché $x^{-\sqrt2}>0$.`, T`Soluzione: $x\in\,]0,+\infty[$.`] },

  { id: "8-6", sec: "8.2", level: 1, type: "interval",
    text: T`Risolvere la disequazione $x^{\pi}>\pi^{\pi}$.`,
    answer: "]pi,+inf[",
    solution: [T`L'esponente $\pi$ è positivo: $x^\pi$ è strettamente crescente.`, T`Elevando alla $\frac1\pi$ il verso si mantiene: $x>\pi$.`, T`Soluzione: $x\in\,]\pi,+\infty[$.`] },

  { id: "8-7", sec: "8.2", level: 2, type: "interval",
    text: T`Risolvere la disequazione $2x^{e}-6>0$.`,
    answer: "]3^(1/e),+inf[",
    hints: [T`Isola $x^e$; l'esponente $e\approx2{,}718$ è positivo.`],
    solution: [T`$x^e>3$.`, T`$e>0$: funzione crescente, elevando alla $\frac1e$ il verso si mantiene: $x>3^{1/e}$.`,
               T`Soluzione: $x\in\left]3^{1/e},+\infty\right[$.`] },

  { id: "8-8", sec: "8.2", level: 2, tag: "esonero", type: "interval",
    text: T`Risolvere la disequazione $x^{-\sqrt2}\ge 4$.`,
    answer: "]0,4^(-1/sqrt(2))]",
    hints: [T`L'esponente è negativo: elevando alla $-\frac1{\sqrt2}$ il verso si inverte.`, T`Ricorda il dominio $x>0$.`],
    solution: [T`Dominio $x>0$; $x^{-\sqrt2}$ è strettamente decrescente.`, T`Elevando alla $-\frac1{\sqrt2}$ (esponente negativo) il verso si inverte: $x\le4^{-1/\sqrt2}$.`,
               T`Soluzione: $0<x\le4^{-1/\sqrt2}=2^{-\sqrt2}$, cioè $x\in\left]0,4^{-1/\sqrt2}\right]$.`] },

  { id: "8-9", sec: "8.2", level: 2, type: "interval",
    text: T`Risolvere la disequazione $\left(\dfrac1x\right)^{\sqrt5}>2$.`,
    answer: "]0,2^(-1/sqrt(5))[",
    hints: [T`$\left(\frac1x\right)^{\sqrt5}=x^{-\sqrt5}$.`],
    solution: [T`Dominio $x>0$. $\left(\frac1x\right)^{\sqrt5}=x^{-\sqrt5}$, funzione decrescente.`, T`$x^{-\sqrt5}>2\iff 0<x<2^{-1/\sqrt5}$ (il verso si inverte).`,
               T`Soluzione: $x\in\left]0,2^{-1/\sqrt5}\right[$.`] },

  { id: "8-10", sec: "8.2", level: 3, type: "interval",
    text: T`Risolvere la disequazione $x^{2\sqrt2}-5x^{\sqrt2}+4<0$.`,
    answer: "]1,2^sqrt(2)[",
    hints: [T`$x^{2\sqrt2}=\left(x^{\sqrt2}\right)^2$: poni $y=x^{\sqrt2}$, con $y>0$.`],
    solution: [T`Con $y=x^{\sqrt2}>0$: $y^2-5y+4<0$, radici $1$ e $4$, valori interni: $1<y<4$.`,
               T`$1<x^{\sqrt2}<4$; la funzione è crescente: elevando alla $\frac1{\sqrt2}$, $1<x<4^{1/\sqrt2}$.`,
               T`$4^{1/\sqrt2}=2^{2/\sqrt2}=2^{\sqrt2}$. Soluzione: $x\in\left]1,2^{\sqrt2}\right[$.`] },

  { id: "8-11", sec: "8.2", level: 3, type: "interval",
    text: T`Risolvere la disequazione $x^{\sqrt2}>x$ (con $x>0$).`,
    answer: "]1,+inf[",
    hints: [T`Dividi per $x>0$ e usa le proprietà delle potenze.`],
    solution: [T`Dividendo per $x>0$: $x^{\sqrt2-1}>1$.`, T`L'esponente $\sqrt2-1$ è positivo: la funzione $x^{\sqrt2-1}$ è crescente e vale $1$ in $x=1$.`,
               T`Quindi $x^{\sqrt2-1}>1\iff x>1$. Soluzione: $x\in\,]1,+\infty[$.`] },
]);
