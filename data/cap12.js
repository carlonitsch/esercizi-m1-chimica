// Capitolo 12 — Limiti di funzione e continuità
var T = String.raw;
capitolo(12, [
  // ---------------------------------------------------------------- Teoria
  { id: "12-teo-1", sec: "12.2", level: 1, tag: "teoria", type: "mc",
    text: T`Sia $x_0$ un punto di accumulazione del dominio $A$ di $f$. Si ha $\displaystyle\lim_{x\to x_0}f(x)=\ell\in\mathbb R$ se e solo se:`,
    options: [
      T`$\forall\varepsilon>0\ \exists\delta>0$ tale che $|f(x)-\ell|<\varepsilon$ per ogni $x\in A$ con $0<|x-x_0|<\delta$`,
      T`$\exists\delta>0$ tale che $\forall\varepsilon>0$ si ha $|f(x)-\ell|<\varepsilon$ per ogni $x\in A$ con $0<|x-x_0|<\delta$`,
      T`$\forall\delta>0\ \exists\varepsilon>0$ tale che $|f(x)-\ell|<\varepsilon$ per ogni $x\in A$ con $0<|x-x_0|<\delta$`,
      T`$f(x_0)=\ell$`],
    correct: 0,
    solution: [
      T`È la definizione di limite: fissata una tolleranza $\varepsilon$ sul valore, si trova una tolleranza $\delta$ sulla variabile tale che, per $x$ vicino a $x_0$ (ma diverso da $x_0$), $f(x)$ dista da $\ell$ meno di $\varepsilon$.`,
      T`Il valore $f(x_0)$, se esiste, non interviene nella definizione di limite.`] },

  { id: "12-teo-2", sec: "12.2", level: 1, tag: "teoria", type: "tf",
    text: T`Se $x_0$ appartiene al dominio di $f$ e $\displaystyle\lim_{x\to x_0}f(x)=\ell$, allora necessariamente $f(x_0)=\ell$.`,
    answer: false,
    solution: [
      T`Falso: nella definizione di limite si considerano solo i punti $x\ne x_0$, quindi il valore $f(x_0)$ non conta.`,
      T`Controesempio: $f(x)=1$ per $x\ne0$ e $f(0)=0$. Si ha $\lim_{x\to0}f(x)=1\ne f(0)$.`,
      T`L'uguaglianza $\lim_{x\to x_0}f(x)=f(x_0)$ è proprio la condizione di <b>continuità</b> in $x_0$.`] },

  { id: "12-teo-3", sec: "12.2", level: 1, tag: "teoria", type: "tf",
    text: T`Se in $x_0$ esistono il limite destro e il limite sinistro di $f$ e sono entrambi uguali a $\ell$, allora $\displaystyle\lim_{x\to x_0}f(x)=\ell$.`,
    answer: true,
    solution: [
      T`Vero: il limite esiste se e solo se esistono i due limiti laterali e sono uguali.`,
      T`Se invece i limiti laterali sono diversi (come per la funzione segno in $0$), il limite non esiste.`] },

  { id: "12-teo-4", sec: "12.5", level: 1, tag: "teoria", type: "mc",
    text: T`Sia $x_0\in A$ un punto di accumulazione del dominio $A$ di $f$. La funzione $f$ è continua in $x_0$ se e solo se:`,
    options: [T`$\displaystyle\lim_{x\to x_0}f(x)=f(x_0)$`, T`$f$ è definita in $x_0$`,
              T`esiste finito $\displaystyle\lim_{x\to x_0}f(x)$`, T`$f$ è limitata in un intorno di $x_0$`],
    correct: 0,
    solution: [
      T`Nei punti di accumulazione del dominio, $f$ è continua in $x_0$ se e solo se il limite esiste, è finito ed è uguale al valore $f(x_0)$.`,
      T`Le altre condizioni non bastano: ad esempio $f(x)=1$ per $x\ne0$, $f(0)=0$ è definita in $0$, limitata e ha limite finito in $0$, ma non è continua in $0$.`] },

  { id: "12-teo-5", sec: "12.7", level: 1, tag: "teoria", type: "mc",
    text: T`Quale dei seguenti limiti notevoli è corretto?`,
    options: [T`$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$`, T`$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=1$`,
              T`$\displaystyle\lim_{x\to0}\frac{e^x-1}{x}=e$`, T`$\displaystyle\lim_{x\to0}\frac{\ln(1+x)}{x}=0$`],
    correct: 0,
    solution: [
      T`I limiti notevoli da ricordare sono: $\dfrac{\sin x}{x}\to1$, $\dfrac{\tan x}{x}\to1$, $\dfrac{1-\cos x}{x^2}\to\dfrac12$, $\dfrac{\ln(1+x)}{x}\to1$, $\dfrac{e^x-1}{x}\to1$ (per $x\to0$), e $\left(1+\frac1x\right)^x\to e$ (per $x\to\pm\infty$).`] },

  { id: "12-teo-6", sec: "12.8", level: 1, tag: "teoria", type: "mc",
    text: T`In un punto $x_0$ i limiti destro e sinistro di $f$ esistono finiti ma sono diversi. Il punto $x_0$ è:`,
    options: [T`una singolarità a salto (di prima specie)`, T`una singolarità eliminabile`,
              T`una singolarità di seconda specie`, T`un punto di continuità di $f$`],
    correct: 0,
    solution: [
      T`Per definizione, si ha una singolarità <b>a salto</b> quando i limiti laterali esistono finiti ma sono diversi; la loro differenza è il salto.`,
      T`È <b>eliminabile</b> se il limite esiste finito ma $f$ non è definita in $x_0$ o $f(x_0)$ è diverso dal limite; è di <b>seconda specie</b> se almeno un limite laterale non esiste o è infinito.`] },

  // ---------------------------------------------------------------- Esercizi
  { id: "12-1", sec: "12.7", level: 1, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{\sin(5x)}{2x}$.`,
    answer: "5/2",
    solution: [
      T`Forma $\frac00$. Scriviamo $\dfrac{\sin(5x)}{2x}=\dfrac52\cdot\dfrac{\sin(5x)}{5x}$.`,
      T`Con il cambio di variabile $y=5x\to0$, per il limite notevole $\dfrac{\sin y}{y}\to1$.`,
      T`Il limite è $\dfrac52\cdot1=\dfrac52$.`] },

  { id: "12-2", sec: "12.7", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{\tan(5x)}$.`,
    answer: "2/5",
    hints: [T`Moltiplica e dividi per $2x$ e per $5x$, così da far comparire $\frac{e^{2x}-1}{2x}$ e $\frac{\tan(5x)}{5x}$.`],
    solution: [
      T`Forma $\frac00$. Scriviamo $\dfrac{e^{2x}-1}{\tan(5x)}=\dfrac{e^{2x}-1}{2x}\cdot\dfrac{5x}{\tan(5x)}\cdot\dfrac{2x}{5x}$.`,
      T`Per i limiti notevoli $\dfrac{e^{y}-1}{y}\to1$ (con $y=2x$) e $\dfrac{\tan z}{z}\to1$ (con $z=5x$), i primi due fattori tendono a $1$.`,
      T`Il terzo fattore vale $\dfrac25$: il limite è $\dfrac25$.`] },

  { id: "12-3", sec: "12.7", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{\ln(1+3x)}{\sin(2x)}$.`,
    answer: "3/2",
    hints: [T`Fai comparire $\frac{\ln(1+3x)}{3x}$ e $\frac{\sin(2x)}{2x}$.`],
    solution: [
      T`Forma $\frac00$. Scriviamo $\dfrac{\ln(1+3x)}{\sin(2x)}=\dfrac{\ln(1+3x)}{3x}\cdot\dfrac{2x}{\sin(2x)}\cdot\dfrac{3x}{2x}$.`,
      T`Per i limiti notevoli $\dfrac{\ln(1+y)}{y}\to1$ (con $y=3x\to0$) e $\dfrac{\sin z}{z}\to1$ (con $z=2x\to0$).`,
      T`Il limite è $1\cdot1\cdot\dfrac32=\dfrac32$.`] },

  { id: "12-4", sec: "12.7", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{1-\cos(2x)}{x^2}$.`,
    answer: "2",
    hints: [T`Moltiplica e dividi per $(2x)^2=4x^2$.`],
    solution: [
      T`Forma $\frac00$. Scriviamo $\dfrac{1-\cos(2x)}{x^2}=4\cdot\dfrac{1-\cos(2x)}{(2x)^2}$.`,
      T`Con $y=2x\to0$, per il limite notevole $\dfrac{1-\cos y}{y^2}\to\dfrac12$.`,
      T`Il limite è $4\cdot\dfrac12=2$.`] },

  { id: "12-5", sec: "12.7", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{1-\cos(3x)}{x\sin x}$.`,
    answer: "9/2",
    hints: [T`Dividi numeratore e denominatore per $x^2$.`],
    solution: [
      T`Forma $\frac00$. Dividendo numeratore e denominatore per $x^2$: $\dfrac{1-\cos(3x)}{x\sin x}=\dfrac{\dfrac{1-\cos(3x)}{x^2}}{\dfrac{\sin x}{x}}$.`,
      T`Al numeratore: $\dfrac{1-\cos(3x)}{x^2}=9\cdot\dfrac{1-\cos(3x)}{(3x)^2}\to9\cdot\dfrac12=\dfrac92$ (limite notevole con $y=3x$).`,
      T`Al denominatore: $\dfrac{\sin x}{x}\to1$. Il limite è $\dfrac92$.`] },

  { id: "12-6", sec: "12.7", level: 1, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to+\infty}\left(1+\frac4x\right)^x$.`,
    answer: "e^4",
    solution: [
      T`Forma $1^\infty$. Poniamo $y=\frac x4$, così che $y\to+\infty$ e $\frac4x=\frac1y$, $x=4y$.`,
      T`Allora $\left(1+\frac4x\right)^x=\left[\left(1+\frac1y\right)^y\right]^4$.`,
      T`Per il limite notevole $\left(1+\frac1y\right)^y\to e$, il limite è $e^4$.`] },

  { id: "12-7", sec: "12.7", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to+\infty}\left(1-\frac3x\right)^{2x}$.`,
    answer: "e^(-6)", answerTex: T`e^{-6}=\frac1{e^6}`,
    hints: [T`Poni $y=-\frac x3$: allora $y\to-\infty$ e il limite notevole $\left(1+\frac1y\right)^y\to e$ vale anche per $y\to-\infty$.`],
    solution: [
      T`Forma $1^\infty$. Poniamo $y=-\frac x3$: $y\to-\infty$, $-\frac3x=\frac1y$ e $2x=-6y$.`,
      T`Allora $\left(1-\frac3x\right)^{2x}=\left(1+\frac1y\right)^{-6y}=\left[\left(1+\frac1y\right)^y\right]^{-6}$.`,
      T`Per il limite notevole $\left(1+\frac1y\right)^y\to e$ anche per $y\to-\infty$, il limite è $e^{-6}$.`] },

  { id: "12-8", sec: "12.7", level: 3, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to+\infty}\left(\frac{x+2}{x-1}\right)^x$.`,
    answer: "e^3",
    hints: [T`Scrivi $\frac{x+2}{x-1}=1+\frac{3}{x-1}$.`,
            T`Poni $t=x-1$ e separa la potenza come $\left(1+\frac3t\right)^t\cdot\left(1+\frac3t\right)$.`],
    solution: [
      T`La base tende a $1$ e l'esponente a $+\infty$: forma $1^\infty$.`,
      T`Si ha $\dfrac{x+2}{x-1}=\dfrac{(x-1)+3}{x-1}=1+\dfrac3{x-1}$. Posto $t=x-1\to+\infty$, risulta $x=t+1$ e $\left(1+\frac3t\right)^{t+1}=\left(1+\frac3t\right)^t\cdot\left(1+\frac3t\right)$.`,
      T`Come nell'esercizio su $\left(1+\frac4x\right)^x$, $\left(1+\frac3t\right)^t\to e^3$; inoltre $1+\frac3t\to1$.`,
      T`Il limite è $e^3\cdot1=e^3$.`] },

  { id: "12-9", sec: "12.4", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to2}\frac{x^2-4}{x^2-3x+2}$.`,
    answer: "4",
    solution: [
      T`Sostituendo $x=2$ si ottiene la forma $\frac00$: numeratore e denominatore si annullano in $2$, quindi sono divisibili per $x-2$.`,
      T`Scomponiamo: $x^2-4=(x-2)(x+2)$ e $x^2-3x+2=(x-2)(x-1)$. Per $x\ne2$: $\dfrac{x^2-4}{x^2-3x+2}=\dfrac{x+2}{x-1}$.`,
      T`La funzione razionale $\frac{x+2}{x-1}$ è continua in $2$: il limite è $\dfrac{2+2}{2-1}=4$.`] },

  { id: "12-10", sec: "12.4", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+x}-x\right)$.`,
    answer: "1/2",
    hints: [T`Forma $+\infty-\infty$: moltiplica e dividi per $\sqrt{x^2+x}+x$.`],
    solution: [
      T`Razionalizziamo: $\sqrt{x^2+x}-x=\dfrac{(x^2+x)-x^2}{\sqrt{x^2+x}+x}=\dfrac{x}{\sqrt{x^2+x}+x}$.`,
      T`Per $x>0$ si ha $\sqrt{x^2+x}=x\sqrt{1+\frac1x}$, quindi l'espressione vale $\dfrac{x}{x\left(\sqrt{1+\frac1x}+1\right)}=\dfrac1{\sqrt{1+\frac1x}+1}$.`,
      T`Poiché $\frac1x\to0$ e la radice è continua, il limite è $\dfrac1{1+1}=\dfrac12$.`] },

  { id: "12-11", sec: "12.2", level: 2, type: "num",
    text: T`Calcolare $\displaystyle\lim_{x\to0}\frac{|x|}{x^2+x}$ (se il limite non esiste, scrivere <i>non esiste</i>).`,
    answer: "nonesiste",
    hints: [T`Il valore assoluto si comporta diversamente a destra e a sinistra di $0$: calcola i due limiti laterali.`],
    solution: [
      T`Per $x>0$: $|x|=x$ e $\dfrac{x}{x(x+1)}=\dfrac1{x+1}\to1$ per $x\to0^+$.`,
      T`Per $x<0$ (vicino a $0$): $|x|=-x$ e $\dfrac{-x}{x(x+1)}=-\dfrac1{x+1}\to-1$ per $x\to0^-$.`,
      T`I limiti laterali sono diversi ($1\ne-1$), quindi il limite per $x\to0$ <b>non esiste</b>.`] },

  { id: "12-12", sec: "12.8", level: 2, type: "mc",
    text: T`La funzione $f(x)=\dfrac{x^2+x}{|x|}$ non è definita in $x_0=0$. Che tipo di singolarità presenta in $0$?`,
    options: [T`a salto, con salto di ampiezza $2$`, T`eliminabile`, T`di seconda specie`, T`a salto, con salto di ampiezza $1$`],
    correct: 0,
    hints: [T`Calcola separatamente $\lim_{x\to0^+}f(x)$ e $\lim_{x\to0^-}f(x)$.`],
    solution: [
      T`Si ha $f(x)=\dfrac{x(x+1)}{|x|}$. Per $x>0$: $f(x)=x+1\to1$. Per $x<0$: $f(x)=-(x+1)\to-1$.`,
      T`I limiti laterali esistono finiti ma sono diversi: singolarità <b>a salto</b> (di prima specie), con salto $1-(-1)=2$.`] },

  { id: "12-13", sec: "12.8", level: 2, type: "mc",
    text: T`Che tipo di singolarità presenta la funzione $f(x)=e^{1/x}$ nel punto $x_0=0$?`,
    options: [T`di seconda specie`, T`a salto`, T`eliminabile`, T`nessuna: $f$ è continua in $0$`],
    correct: 0,
    hints: [T`Studia separatamente $\frac1x$ per $x\to0^+$ e per $x\to0^-$.`],
    solution: [
      T`Per $x\to0^+$, $\frac1x\to+\infty$ e quindi $e^{1/x}\to+\infty$.`,
      T`Per $x\to0^-$, $\frac1x\to-\infty$ e quindi $e^{1/x}\to0$.`,
      T`Poiché il limite destro è infinito, la singolarità è <b>di seconda specie</b> (anche se il limite sinistro è finito).`] },

  { id: "12-14", sec: "12.8", level: 2, type: "mc",
    text: T`Sia $f(x)=\dfrac{\ln(1+2x)}{x}$ per $x>-\frac12$, $x\ne0$, e $f(0)=1$. Nel punto $x_0=0$ la funzione $f$:`,
    options: [T`ha una singolarità eliminabile`, T`è continua`, T`ha una singolarità a salto`, T`ha una singolarità di seconda specie`],
    correct: 0,
    hints: [T`Calcola $\lim_{x\to0}f(x)$ con un limite notevole e confrontalo con $f(0)$.`],
    solution: [
      T`Per $x\ne0$: $\dfrac{\ln(1+2x)}{x}=2\cdot\dfrac{\ln(1+2x)}{2x}\to2\cdot1=2$ (limite notevole con $y=2x$).`,
      T`Il limite esiste finito ed è $2$, ma $f(0)=1\ne2$: $f$ non è continua in $0$ e la singolarità è <b>eliminabile</b>.`,
      T`Ridefinendo $f(0)=2$ si ottiene il prolungamento per continuità.`] },

  { id: "12-15", sec: "12.6", level: 2, tag: "esonero", type: "num",
    text: T`Determinare il valore di $k\in\mathbb R$ per cui la funzione
$$f(x)=\begin{cases}\dfrac{\sin(3x)}{x} & \text{se } x<0\\[4pt] 2x+k & \text{se } x\ge0\end{cases}$$
è continua in $\mathbb R$.`,
    answer: "3",
    hints: [T`Per $x\ne0$ la funzione è continua (composizione e quoziente di funzioni continue). In $0$ confronta il limite sinistro con $f(0)$.`],
    solution: [
      T`Per $x<0$ e per $x>0$ la funzione coincide con funzioni continue, quindi è continua. Resta il punto $x=0$.`,
      T`Limite sinistro: $\displaystyle\lim_{x\to0^-}\frac{\sin(3x)}{x}=\lim_{x\to0^-}3\cdot\frac{\sin(3x)}{3x}=3$ (limite notevole).`,
      T`Limite destro e valore: $\displaystyle\lim_{x\to0^+}(2x+k)=k=f(0)$.`,
      T`La funzione è continua in $0$ se e solo se $k=3$.`] },

  { id: "12-16", sec: "12.6", level: 2, type: "num",
    text: T`Sia $a\in\mathbb R$ e sia $f(x)=\dfrac{e^{ax}-1}{x}$ per $x\ne0$, $f(0)=6$. Per quale valore di $a$ la funzione $f$ è continua in $\mathbb R$?`,
    answer: "6",
    hints: [T`Calcola $\lim_{x\to0}\frac{e^{ax}-1}{x}$ con il limite notevole $\frac{e^y-1}{y}\to1$ (distingui il caso $a=0$).`],
    solution: [
      T`Per $x\ne0$ la funzione è continua. In $0$ serve $\lim_{x\to0}f(x)=f(0)=6$.`,
      T`Se $a\ne0$: $\dfrac{e^{ax}-1}{x}=a\cdot\dfrac{e^{ax}-1}{ax}\to a\cdot1=a$ (limite notevole con $y=ax$).`,
      T`Se $a=0$ la funzione vale $0$ per $x\ne0$ e il limite è $0\ne6$.`,
      T`Quindi $f$ è continua se e solo se $a=6$.`] },
]);
