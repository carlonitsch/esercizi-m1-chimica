// Capitolo 13 — Teoremi sulle funzioni continue
var T = String.raw;
capitolo(13, [
  // ---------------------------------------------------------------- Teoria
  { id: "13-teo-1", sec: "13.1", level: 1, tag: "teoria", type: "mc",
    text: T`Il teorema degli zeri afferma che esiste $c\in\,]a,b[$ con $f(c)=0$ sotto le ipotesi:`,
    options: [T`$f$ continua in $[a,b]$ e $f(a)\cdot f(b)<0$`, T`$f$ continua in $]a,b[$ e $f(a)\cdot f(b)<0$`,
              T`$f$ continua in $[a,b]$ e $f(a)\cdot f(b)>0$`, T`$f$ strettamente monotona in $[a,b]$ e $f(a)\ne f(b)$`],
    correct: 0,
    solution: [
      T`Teorema degli zeri: se $f$ è continua nell'intervallo chiuso e limitato $[a,b]$ e assume agli estremi valori di segno discorde ($f(a)\cdot f(b)<0$), allora si annulla in almeno un punto interno.`,
      T`Se in più $f$ è strettamente monotona, lo zero è unico.`] },

  { id: "13-teo-2", sec: "13.1", level: 1, tag: "teoria", type: "tf",
    text: T`Se $f:[-1,1]\to\mathbb R$ verifica $f(-1)<0<f(1)$, allora $f$ si annulla in almeno un punto di $]-1,1[$.`,
    answer: false,
    solution: [
      T`Falso: manca l'ipotesi di continuità.`,
      T`Controesempio: $f(x)=-1$ per $x<0$ e $f(x)=1$ per $x\ge0$. Si ha $f(-1)=-1<0<1=f(1)$, ma $f$ non si annulla mai: ha una singolarità a salto in $0$.`] },

  { id: "13-teo-3", sec: "13.2", level: 1, tag: "teoria", type: "tf",
    text: T`Ogni funzione continua sull'intervallo $]0,1[$ ammette massimo e minimo assoluti.`,
    answer: false,
    solution: [
      T`Falso: il teorema di Weierstrass richiede un intervallo <b>chiuso e limitato</b>.`,
      T`Controesempio: $f(x)=x$ su $]0,1[$ è continua e limitata, ma non ha massimo né minimo ($\sup f=1$ e $\inf f=0$ non sono assunti).`,
      T`Un altro esempio: $f(x)=\frac1x$ su $]0,1[$ non è nemmeno superiormente limitata.`] },

  { id: "13-teo-4", sec: "13.2", level: 1, tag: "teoria", type: "tf",
    text: T`Ogni funzione continua su un intervallo chiuso e limitato $[a,b]$ è limitata.`,
    answer: true,
    solution: [
      T`Vero: per il teorema di Weierstrass una funzione continua su $[a,b]$ ammette massimo $M$ e minimo $m$, e quindi $m\le f(x)\le M$ per ogni $x\in[a,b]$.`] },

  { id: "13-teo-5", sec: "13.3", level: 1, tag: "teoria", type: "mc",
    text: T`Sia $f$ continua in $[0,2]$ con $f(0)=1$ e $f(2)=5$. Quale affermazione è <b>sicuramente</b> vera?`,
    options: [T`esiste $c\in[0,2]$ tale che $f(c)=3$`, T`$f$ è crescente in $[0,2]$`,
              T`il massimo di $f$ in $[0,2]$ è $5$`, T`$f(1)=3$`],
    correct: 0,
    solution: [
      T`Per il teorema dei valori intermedi, $f$ assume tutti i valori compresi tra il suo minimo $m\le1$ e il suo massimo $M\ge5$; in particolare assume il valore $3$.`,
      T`Le altre affermazioni possono essere false: $f$ potrebbe salire oltre $5$ e poi tornare a $5$ in $x=2$ (quindi non essere crescente, e avere massimo maggiore di $5$), e nulla obbliga $f(1)$ a valere $3$.`] },

  // ---------------------------------------------------------------- Esercizi
  { id: "13-1", sec: "13.1", level: 1, type: "mc",
    text: T`Sia $f(x)=x^3-3x+1$. In quale dei seguenti intervalli il teorema degli zeri garantisce l'esistenza di uno zero di $f$?`,
    options: [T`$[0,1]$`, T`$[-1,0]$`, T`$\left[1,\frac32\right]$`, T`$[2,3]$`],
    correct: 0,
    solution: [
      T`$f$ è un polinomio, quindi è continua su ogni intervallo: basta controllare il segno agli estremi.`,
      T`$f(0)=1>0$ e $f(1)=1-3+1=-1<0$: segni discordi, quindi esiste uno zero in $]0,1[$.`,
      T`Negli altri casi i segni sono concordi: $f(-1)=3$, $f(0)=1$; $f(1)=-1$, $f\left(\frac32\right)=\frac{27}8-\frac92+1=-\frac18$; $f(2)=3$, $f(3)=19$. Il teorema non permette di concludere nulla.`] },

  { id: "13-2", sec: "13.1", level: 2, type: "num",
    text: T`Quante soluzioni reali ha l'equazione $x^3-3x+1=0$?`,
    answer: "3",
    hints: [T`Calcola $f(x)=x^3-3x+1$ nei punti $x=-2,-1,0,1,2$ e cerca i cambi di segno.`,
            T`Un'equazione polinomiale di terzo grado ha al più $3$ soluzioni reali.`],
    solution: [
      T`Sia $f(x)=x^3-3x+1$, continua su $\mathbb R$. Si ha $f(-2)=-1$, $f(-1)=3$, $f(0)=1$, $f(1)=-1$, $f(2)=3$.`,
      T`Ci sono tre cambi di segno: in $[-2,-1]$, in $[0,1]$ e in $[1,2]$. Per il teorema degli zeri c'è almeno una soluzione in ciascuno degli intervalli aperti $]-2,-1[$, $]0,1[$, $]1,2[$, che sono disgiunti.`,
      T`Quindi ci sono almeno $3$ soluzioni; poiché un polinomio di grado $3$ ha al più $3$ radici, le soluzioni sono esattamente $3$.`] },

  { id: "13-3", sec: "13.1", level: 2, type: "tf",
    text: T`L'equazione $e^x=2-x$ ha una e una sola soluzione reale, e tale soluzione appartiene all'intervallo $]0,1[$.`,
    answer: true,
    hints: [T`Studia $g(x)=e^x+x-2$: calcola $g(0)$, $g(1)$ e osserva la monotonia di $g$.`],
    solution: [
      T`L'equazione equivale a $g(x)=0$ con $g(x)=e^x+x-2$, continua su $\mathbb R$.`,
      T`$g(0)=1-2=-1<0$ e $g(1)=e-1>0$: per il teorema degli zeri esiste una soluzione in $]0,1[$.`,
      T`$g$ è strettamente crescente (somma delle funzioni strettamente crescenti $e^x$ e $x-2$), quindi si annulla al più una volta: la soluzione è unica. L'affermazione è vera.`] },

  { id: "13-4", sec: "13.2", level: 2, type: "mc",
    text: T`A quale delle seguenti funzioni si può applicare il teorema di Weierstrass, concludendo che ha massimo e minimo assoluti?`,
    options: [T`$f(x)=\dfrac1x$ su $[1,3]$`, T`$f(x)=\dfrac1x$ su $]0,1]$`,
              T`$f(x)=x^2$ su $]-1,1[$`, T`$f(x)=\tan x$ su $\left[0,\frac\pi2\right[$`],
    correct: 0,
    hints: [T`Le ipotesi sono due: intervallo chiuso e limitato, funzione continua su di esso.`],
    solution: [
      T`$\frac1x$ è continua su $[1,3]$, che è chiuso e limitato: per Weierstrass ha massimo ($f(1)=1$) e minimo ($f(3)=\frac13$).`,
      T`Negli altri casi l'intervallo non è chiuso e la conclusione infatti fallisce: $\frac1x$ su $]0,1]$ non è limitata superiormente; $x^2$ su $]-1,1[$ non ha massimo ($\sup=1$ non assunto); $\tan x$ su $\left[0,\frac\pi2\right[$ non è limitata superiormente.`] },

  { id: "13-5", sec: "13.3", level: 2, type: "interval",
    text: T`Determinare l'immagine della funzione $f(x)=x^2-2x$ ristretta all'intervallo $[0,3]$.`,
    answer: "[-1,3]",
    hints: [T`Per Weierstrass e per il teorema dei valori intermedi l'immagine è $[m,M]$, con $m$ e $M$ minimo e massimo di $f$ su $[0,3]$.`],
    solution: [
      T`$f$ è continua su $[0,3]$: per il teorema di Weierstrass ha minimo $m$ e massimo $M$, e per il teorema dei valori intermedi l'immagine è l'intervallo $[m,M]$.`,
      T`Il grafico è una parabola con vertice in $x=1$, dove $f(1)=-1$: $f$ è decrescente in $[0,1]$ e crescente in $[1,3]$. Quindi $m=f(1)=-1$.`,
      T`Il massimo si trova in uno degli estremi: $f(0)=0$, $f(3)=9-6=3$, dunque $M=3$.`,
      T`L'immagine è $[-1,3]$.`] },

  { id: "13-6", sec: "13.1", level: 3, type: "open",
    text: T`Dimostrare che l'equazione $\ln x=\dfrac1x$ ha una e una sola soluzione reale, e trovare un intervallo di ampiezza $\frac12$ che la contiene. (Si può usare $\ln2\approx0{,}69$ e $\ln\frac32\approx0{,}41$.)`,
    hints: [T`Studia $g(x)=\ln x-\frac1x$ su $]0,+\infty[$: è monotona?`,
            T`Calcola $g(1)$ e $g(2)$, poi usa il metodo di bisezione.`],
    solution: [
      T`L'equazione equivale a $g(x)=0$, con $g(x)=\ln x-\frac1x$, definita e continua su $]0,+\infty[$.`,
      T`<i>Unicità.</i> $\ln x$ è strettamente crescente e $-\frac1x$ è strettamente crescente su $]0,+\infty[$: la somma $g$ è strettamente crescente, quindi ha al più uno zero.`,
      T`<i>Esistenza.</i> $g(1)=0-1=-1<0$ e $g(2)=\ln2-\frac12\approx0{,}19>0$. Per il teorema degli zeri, applicato su $[1,2]$, esiste $c\in\,]1,2[$ con $g(c)=0$.`,
      T`<i>Bisezione.</i> $g\left(\frac32\right)=\ln\frac32-\frac23\approx0{,}41-0{,}67<0$. Quindi $g$ cambia segno in $\left[\frac32,2\right]$, e la soluzione appartiene a $\left]\frac32,2\right[$, intervallo di ampiezza $\frac12$.`] },
]);
