var T = String.raw;
capitolo(15, [
  // ===================== Domande di teoria =====================
  { id: "15-teo-1", sec: "15.1", level: 1, tag: "teoria", type: "mc",
    text: T`Sia $I$ un intervallo. La funzione $f: I\to\mathbb{R}$ è convessa in $I$ se, per ogni $x_1,x_2\in I$ e ogni $t\in[0,1]$:`,
    options: [
      T`$f(tx_1+(1-t)x_2)\le t f(x_1)+(1-t)f(x_2)$`,
      T`$f(tx_1+(1-t)x_2)\ge t f(x_1)+(1-t)f(x_2)$`,
      T`$f(tx_1+(1-t)x_2)= t f(x_1)+(1-t)f(x_2)$`,
      T`$f(x_1+x_2)\le f(x_1)+f(x_2)$`],
    correct: 0,
    solution: [T`Convessa: il valore di $f$ in un punto fra $x_1$ e $x_2$ è minore o uguale all'ordinata del punto corrispondente sulla corda. Il grafico sta sotto la corda.`,
               T`La disuguaglianza con $\ge$ definisce le funzioni concave; l'uguaglianza vale per tutte le $t$ solo per le funzioni affini.`] },

  { id: "15-teo-2", sec: "15.2", level: 1, tag: "teoria", type: "tf",
    text: T`Sia $f$ derivabile due volte in $]a,b[$. Allora $f$ è convessa in $]a,b[$ se e solo se $f''(x)\ge0$ per ogni $x\in]a,b[$.`,
    answer: true,
    solution: [T`Vero. $f$ è convessa se e solo se $f'$ è crescente, e (criterio di monotonia applicato a $f'$) ciò accade se e solo se $f''\ge0$.`,
               T`Analogamente $f$ è concava in $]a,b[$ se e solo se $f''\le0$; se $f''>0$ la funzione è strettamente convessa.`] },

  { id: "15-teo-3", sec: "15.3", level: 1, tag: "teoria", type: "mc",
    text: T`Un punto $x_0$ interno al dominio di $f$ è un punto di flesso quando:`,
    options: [
      T`$f$ cambia concavità in $x_0$ (convessa da un lato, concava dall'altro)`,
      T`$f'(x_0)=0$`,
      T`$f$ cambia monotonia in $x_0$ (crescente da un lato, decrescente dall'altro)`,
      T`$f$ non è derivabile in $x_0$`],
    correct: 0,
    solution: [T`Per definizione, in un punto di flesso $f$ passa da convessa a concava (o viceversa).`,
               T`Il cambio di <i>monotonia</i> caratterizza invece i massimi e minimi relativi.`] },

  { id: "15-teo-4", sec: "15.3", level: 1, tag: "teoria", type: "tf",
    text: T`Se $f''(x_0)=0$, allora $x_0$ è un punto di flesso per $f$.`,
    answer: false,
    solution: [T`Falso. Per $f(x)=x^4$ si ha $f''(x)=12x^2$, quindi $f''(0)=0$; ma $f''\ge0$ ovunque, $f$ è convessa su $\mathbb{R}$ e $0$ non è un flesso (è un minimo).`,
               T`Per avere un flesso serve che $f''$ <b>cambi segno</b> attraversando $x_0$.`] },

  { id: "15-teo-5", sec: "15.4", level: 1, tag: "teoria", type: "tf",
    text: T`Sia $f$ derivabile due volte in $]a,b[$ e $x_0\in]a,b[$. Se $f'(x_0)=0$ e $f''(x_0)>0$, allora $x_0$ è un punto di minimo relativo.`,
    answer: true,
    solution: [T`Vero: è la condizione sufficiente del secondo ordine. Se $f''(x_0)>0$, $f'$ passa da negativa a positiva attraversando $x_0$, quindi $f$ decresce a sinistra e cresce a destra.`,
               T`Se invece $f''(x_0)<0$ si ha un massimo relativo; se $f''(x_0)=0$ il criterio non conclude nulla.`] },

  // ===================== Esercizi =====================
  { id: "15-1", sec: "15.3", level: 1, type: "multi",
    text: T`Si consideri $f(x)=x^4-6x^2$.`,
    parts: [
      { text: T`(a) Derivata seconda $f''(x)$.`, type: "expr", answer: "12*x^2-12" },
      { text: T`(b) Insieme dei punti in cui $f''(x)>0$.`, type: "interval", answer: "]-inf,-1[ U ]1,+inf[" },
      { text: T`(c) Punti di flesso, in ordine crescente.`, type: "tuple", answer: ["-1", "1"] }
    ],
    solution: [T`$f'(x)=4x^3-12x$, $f''(x)=12x^2-12=12(x^2-1)$.`,
               T`$f''(x)>0\iff x^2>1\iff x<-1$ oppure $x>1$; $f''<0$ in $]-1,1[$.`,
               T`$f$ è convessa in $]-\infty,-1]$ e in $[1,+\infty[$, concava in $[-1,1]$.`,
               T`$f''$ cambia segno in $x=\pm1$: sono punti di flesso, con $f(\pm1)=1-6=-5$.`] },

  { id: "15-2", sec: "15.2", level: 1, type: "mc",
    text: T`Si consideri $f(x)=x\ln x$ per $x>0$. Quale affermazione è vera?`,
    options: [
      T`$f$ è strettamente convessa in $]0,+\infty[$ e non ha punti di flesso`,
      T`$f$ è strettamente concava in $]0,+\infty[$ e non ha punti di flesso`,
      T`$f$ ha un punto di flesso in $x=\frac1e$`,
      T`$f$ ha un punto di flesso in $x=1$`],
    correct: 0,
    solution: [T`$f'(x)=\ln x+1$, $f''(x)=\frac1x$.`,
               T`Per $x>0$ si ha $f''(x)>0$: $f$ è strettamente convessa in tutto il dominio e $f''$ non cambia mai segno, quindi non ci sono flessi.`,
               T`(In $x=\frac1e$ si annulla $f'$: è il punto di minimo, non un flesso.)`] },

  { id: "15-3", sec: "15.3", level: 2, type: "multi",
    text: T`Si consideri $f(x)=x\,e^x$.`,
    parts: [
      { text: T`(a) Derivata seconda $f''(x)$.`, type: "expr", answer: "(x+2)*exp(x)" },
      { text: T`(b) Insieme dei punti in cui $f''(x)>0$.`, type: "interval", answer: "]-2,+inf[" },
      { text: T`(c) Ascissa del punto di flesso.`, type: "num", answer: "-2" }
    ],
    hints: [T`$f'(x)=(x+1)e^x$; deriva ancora con la regola del prodotto.`],
    solution: [T`$f'(x)=e^x+xe^x=(x+1)e^x$.`,
               T`$f''(x)=e^x+(x+1)e^x=(x+2)e^x$.`,
               T`Poiché $e^x>0$, $f''(x)>0\iff x>-2$: $f$ è concava in $]-\infty,-2]$ e convessa in $[-2,+\infty[$.`,
               T`$x=-2$ è punto di flesso, con $f(-2)=-\frac{2}{e^2}$.`] },

  { id: "15-4", sec: "15.3", level: 2, type: "tuple",
    text: T`Determinare i punti di flesso di $f(x)=\dfrac{1}{1+x^2}$. Inserire le ascisse in ordine crescente.`,
    answer: ["-1/sqrt(3)", "1/sqrt(3)"],
    hints: [T`$f'(x)=-\frac{2x}{(1+x^2)^2}$. Nel derivare ancora, raccogli $(1+x^2)$ al numeratore e semplifica.`],
    solution: [T`$f'(x)=-\frac{2x}{(1+x^2)^2}$.`,
               T`$f''(x)=\frac{-2(1+x^2)^2+2x\cdot2(1+x^2)\cdot2x}{(1+x^2)^4}=\frac{-2(1+x^2)+8x^2}{(1+x^2)^3}=\frac{6x^2-2}{(1+x^2)^3}$.`,
               T`$f''(x)>0\iff x^2>\frac13$: $f$ è convessa per $|x|\ge\frac1{\sqrt3}$ e concava in $\left[-\frac1{\sqrt3},\frac1{\sqrt3}\right]$.`,
               T`Flessi in $x=\pm\frac{1}{\sqrt3}$ (dove $f=\frac34$).`] },

  { id: "15-5", sec: "15.4", level: 2, type: "mc",
    text: T`Sia $f:\mathbb{R}\to\mathbb{R}$ derivabile due volte, con $f''(x)>0$ per ogni $x$ e $f'(2)=0$. Quale affermazione è vera?`,
    options: [
      T`$x=2$ è punto di minimo assoluto di $f$`,
      T`$x=2$ è punto di massimo relativo di $f$`,
      T`$x=2$ è un punto di flesso di $f$`,
      T`$f$ è crescente su tutto $\mathbb{R}$`],
    correct: 0,
    hints: [T`Che segno ha $f'$ a sinistra e a destra di $2$, sapendo che $f'$ è strettamente crescente?`],
    solution: [T`$f''>0$ implica che $f'$ è strettamente crescente su $\mathbb{R}$.`,
               T`Poiché $f'(2)=0$: $f'(x)<0$ per $x<2$ e $f'(x)>0$ per $x>2$.`,
               T`Quindi $f$ decresce in $]-\infty,2]$ e cresce in $[2,+\infty[$: $f(x)\ge f(2)$ per ogni $x$, cioè $x=2$ è minimo <b>assoluto</b>.`,
               T`(Una funzione strettamente convessa non ha massimi relativi interni, e non ha flessi perché $f''$ non cambia segno.)`] },

  { id: "15-6", sec: "15.3", level: 2, tag: "esonero", type: "multi",
    text: T`<b>Studio di funzione (convessità).</b> Si consideri $f(x)=\ln(1+x^2)-\arctan x$, per cui $f'(x)=\dfrac{2x-1}{1+x^2}$.`,
    parts: [
      { text: T`(a) Derivata seconda $f''(x)$.`, type: "expr", answer: "(2+2*x-2*x^2)/(1+x^2)^2" },
      { text: T`(b) Insieme dei punti in cui $f''(x)>0$.`, type: "interval",
        answer: "](1-sqrt(5))/2,(1+sqrt(5))/2[" },
      { text: T`(c) Punti di flesso, in ordine crescente.`, type: "tuple", answer: ["(1-sqrt(5))/2", "(1+sqrt(5))/2"] }
    ],
    hints: [T`Regola del quoziente su $\frac{2x-1}{1+x^2}$: $f''(x)=\frac{2(1+x^2)-(2x-1)\cdot2x}{(1+x^2)^2}$.`,
            T`Il segno di $f''$ è quello del numeratore $-2x^2+2x+2=-2(x^2-x-1)$.`],
    solution: [T`$f''(x)=\frac{2(1+x^2)-(2x-1)2x}{(1+x^2)^2}=\frac{2+2x^2-4x^2+2x}{(1+x^2)^2}=\frac{-2x^2+2x+2}{(1+x^2)^2}$.`,
               T`Il denominatore è positivo; $-2(x^2-x-1)>0\iff x^2-x-1<0$.`,
               T`Le radici di $x^2-x-1=0$ sono $x=\frac{1\pm\sqrt5}{2}$; il trinomio è negativo tra le radici.`,
               T`$f$ è convessa in $\left[\frac{1-\sqrt5}2,\frac{1+\sqrt5}2\right]$ e concava in $\left]-\infty,\frac{1-\sqrt5}2\right]$ e in $\left[\frac{1+\sqrt5}2,+\infty\right[$.`,
               T`$f''$ cambia segno nelle due radici: flessi in $x=\frac{1-\sqrt5}{2}\approx-0{,}62$ e $x=\frac{1+\sqrt5}{2}\approx1{,}62$. Il minimo $x=\frac12$ cade, come deve, nella zona di convessità.`] },

  { id: "15-7", sec: "15.3", level: 2, tag: "esonero", type: "multi",
    text: T`<b>Studio di funzione (convessità).</b> Si consideri $f(x)=x\,e^{-x}$, per cui $f'(x)=(1-x)e^{-x}$.`,
    parts: [
      { text: T`(a) Derivata seconda $f''(x)$.`, type: "expr", answer: "(x-2)*exp(-x)" },
      { text: T`(b) Insieme dei punti in cui $f''(x)>0$.`, type: "interval", answer: "]2,+inf[" },
      { text: T`(c) Ascissa del punto di flesso.`, type: "num", answer: "2" },
      { text: T`(d) Ordinata del punto di flesso.`, type: "num", answer: "2*exp(-2)", answerTex: T`\frac{2}{e^2}` }
    ],
    hints: [T`Deriva $(1-x)e^{-x}$ con la regola del prodotto, ricordando $D(e^{-x})=-e^{-x}$.`],
    solution: [T`$f''(x)=-e^{-x}+(1-x)(-e^{-x})=e^{-x}(-1-1+x)=(x-2)e^{-x}$.`,
               T`Poiché $e^{-x}>0$: $f''(x)>0\iff x>2$.`,
               T`$f$ è concava in $]-\infty,2]$ (dove si trova il massimo $x=1$) e convessa in $[2,+\infty[$.`,
               T`Flesso in $x=2$, con $f(2)=2e^{-2}=\frac{2}{e^2}$.`] },

  { id: "15-8", sec: "15.3", level: 3, tag: "esonero", type: "multi",
    text: T`<b>Studio di funzione (convessità).</b> Si consideri $f(x)=\dfrac{\ln x}{x}$, per cui $f'(x)=\dfrac{1-\ln x}{x^2}$.`,
    parts: [
      { text: T`(a) Derivata seconda $f''(x)$.`, type: "expr", answer: "(2*log(x)-3)/x^3", domain: [0.3, 4] },
      { text: T`(b) Insieme dei punti in cui $f''(x)>0$.`, type: "interval", answer: "]exp(3/2),+inf[" },
      { text: T`(c) Ascissa del punto di flesso.`, type: "num", answer: "exp(3/2)", answerTex: T`e^{3/2}` }
    ],
    hints: [T`Regola del quoziente: $f''(x)=\frac{-\frac1x\cdot x^2-(1-\ln x)\cdot2x}{x^4}$; poi semplifica per $x$.`,
            T`Per $x>0$ il segno di $f''$ è quello di $2\ln x-3$.`],
    solution: [T`$f''(x)=\frac{-\frac1x\cdot x^2-(1-\ln x)2x}{x^4}=\frac{-x-2x+2x\ln x}{x^4}=\frac{2\ln x-3}{x^3}$.`,
               T`Per $x>0$ si ha $x^3>0$, quindi $f''(x)>0\iff\ln x>\frac32\iff x>e^{3/2}$.`,
               T`$f$ è concava in $]0,e^{3/2}]$ (dove si trova il massimo $x=e$) e convessa in $[e^{3/2},+\infty[$.`,
               T`Flesso in $x=e^{3/2}\approx4{,}48$, con $f(e^{3/2})=\frac{3}{2}e^{-3/2}$.`] },
]);
