// Capitolo 11 — Successioni numeriche
var T = String.raw;
capitolo(11, [
  // ---------------------------------------------------------------- Teoria
  { id: "11-teo-1", sec: "11.2", level: 1, tag: "teoria", type: "mc",
    text: T`Si ha $\displaystyle\lim_{n\to\infty}a_n=\ell\in\mathbb R$ se e solo se:`,
    options: [
      T`per ogni $\varepsilon>0$ esiste $\nu\in\mathbb N$ tale che $|a_n-\ell|<\varepsilon$ per ogni $n>\nu$`,
      T`esiste $\nu\in\mathbb N$ tale che, per ogni $\varepsilon>0$, $|a_n-\ell|<\varepsilon$ per ogni $n>\nu$`,
      T`per ogni $\varepsilon>0$ si ha $|a_n-\ell|<\varepsilon$ per ogni $n$`,
      T`per ogni $\varepsilon>0$ esiste $\nu\in\mathbb N$ tale che $|a_n-\ell|>\varepsilon$ per ogni $n>\nu$`],
    correct: 0,
    solution: [
      T`È la definizione di limite finito: fissata una tolleranza $\varepsilon>0$ arbitraria, <i>da un certo indice in poi</i> (cioè definitivamente) tutti i termini stanno nell'intorno $]\ell-\varepsilon,\ell+\varepsilon[$.`,
      T`L'ordine dei quantificatori è essenziale: prima si fissa $\varepsilon$, poi si trova $\nu$, che in generale dipende da $\varepsilon$. Scambiandoli si otterrebbe una condizione che vale solo per le successioni definitivamente costanti.`] },

  { id: "11-teo-2", sec: "11.3", level: 1, tag: "teoria", type: "tf",
    text: T`Ogni successione limitata è convergente.`,
    answer: false,
    solution: [
      T`Falso. Vale il viceversa: <b>ogni successione convergente è limitata</b>.`,
      T`Controesempio: $a_n=(-1)^n$ è limitata ($|a_n|\le1$) ma oscilla tra $-1$ e $1$ e non ha limite.`] },

  { id: "11-teo-3", sec: "11.5", level: 1, tag: "teoria", type: "tf",
    text: T`Una successione crescente e superiormente limitata è convergente.`,
    answer: true,
    solution: [
      T`Vero, per il teorema di regolarità delle successioni monotone: una successione crescente e superiormente limitata converge al suo estremo superiore $\sup\{a_n:n\ge1\}$.`,
      T`Se invece è crescente ma non superiormente limitata, diverge a $+\infty$. In ogni caso una successione monotona ha sempre limite.`] },

  { id: "11-teo-4", sec: "11.4", level: 1, tag: "teoria", type: "mc",
    text: T`Quale dei seguenti simboli <b>non</b> è una forma indeterminata?`,
    options: [T`$(+\infty)+(+\infty)$`, T`$+\infty-\infty$`, T`$0\cdot\infty$`, T`$1^{\infty}$`],
    correct: 0,
    solution: [
      T`Se $a_n\to+\infty$ e $b_n\to+\infty$, allora $a_n+b_n\to+\infty$: per convenzione $(+\infty)+(+\infty)=+\infty$.`,
      T`Sono invece forme indeterminate $+\infty-\infty$, $0\cdot\infty$, $\frac00$, $\frac\infty\infty$, $1^\infty$, $\infty^0$, $0^0$: conoscere i limiti dei singoli termini non basta a determinare il risultato (ad esempio $n-n\to0$, mentre $n^2-n\to+\infty$).`] },

  { id: "11-teo-5", sec: "11.9", level: 1, tag: "teoria", type: "mc",
    text: T`(Criterio del rapporto) Sia $a_n>0$ per ogni $n$ e sia $\displaystyle\lim_{n\to\infty}\frac{a_{n+1}}{a_n}=\ell$. Allora:`,
    options: [T`se $\ell<1$, allora $a_n\to0$`, T`se $\ell<1$, allora $a_n\to\ell$`,
              T`se $\ell=1$, allora $a_n\to1$`, T`se $\ell>1$, allora $a_n\to0$`],
    correct: 0,
    solution: [
      T`Il criterio del rapporto afferma: se $\ell<1$ la successione è infinitesima; se $\ell>1$ (anche $\ell=+\infty$) diverge a $+\infty$; se $\ell=1$ non si può concludere nulla.`,
      T`Attenzione: $\ell$ è il limite del <i>rapporto</i>, non della successione. Per $\ell=1$ basta pensare a $a_n=n$, $a_n=\frac1n$, $a_n=1$: il rapporto tende a $1$ in tutti e tre i casi, ma i limiti sono diversi.`] },

  { id: "11-teo-6", sec: "11.9", level: 1, tag: "teoria", type: "mc",
    text: T`Quale ordinamento rispetta la gerarchia degli infiniti? (La scrittura $x_n\ll y_n$ significa $\frac{x_n}{y_n}\to0$.)`,
    options: [T`$\ln n\ll n^2\ll 2^n\ll n!\ll n^n$`, T`$n^2\ll\ln n\ll 2^n\ll n!\ll n^n$`,
              T`$\ln n\ll n^2\ll n!\ll 2^n\ll n^n$`, T`$\ln n\ll 2^n\ll n^2\ll n^n\ll n!$`],
    correct: 0,
    solution: [
      T`Per $c>1$, $a>1$, $\alpha>0$ vale $\log_c n\ll n^\alpha\ll a^n\ll n!\ll n^n$.`,
      T`Quindi il logaritmo cresce più lentamente di ogni potenza, ogni potenza più lentamente di ogni esponenziale con base $>1$, e così via.`] },

  { id: "11-teo-7", sec: "11.2", level: 1, tag: "teoria", type: "tf",
    text: T`La successione $a_n=(-1)^n\,n$ è regolare, cioè ammette limite (finito o infinito).`,
    answer: false,
    solution: [
      T`Falso. I termini di indice pari sono positivi e quelli di indice dispari negativi: non è definitivamente $a_n>M$, né definitivamente $a_n<-M$, quindi non diverge.`,
      T`Non converge nemmeno, perché non è limitata ($|a_n|=n$) e ogni successione convergente è limitata. Dunque non è regolare (è oscillante).`] },

  // ---------------------------------------------------------------- Esercizi
  { id: "11-1", sec: "11.4", level: 1, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{3n^2-n+1}{2n^2+5}$.`,
    answer: "3/2",
    solution: [
      T`Numeratore e denominatore divergono: forma indeterminata $\frac\infty\infty$.`,
      T`Raccogliamo la potenza di grado massimo: $\dfrac{n^2\left(3-\frac1n+\frac1{n^2}\right)}{n^2\left(2+\frac5{n^2}\right)}=\dfrac{3-\frac1n+\frac1{n^2}}{2+\frac5{n^2}}$.`,
      T`Poiché $\frac1n\to0$ e $\frac1{n^2}\to0$, per il teorema sul limite del rapporto il limite è $\dfrac{3}{2}$.`] },

  { id: "11-2", sec: "11.4", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{n^3-1}{5n^2+n}$.`,
    answer: "Infinity",
    solution: [
      T`Forma $\frac\infty\infty$. Raccogliamo: $\dfrac{n^3\left(1-\frac1{n^3}\right)}{n^2\left(5+\frac1n\right)}=n\cdot\dfrac{1-\frac1{n^3}}{5+\frac1n}$.`,
      T`La frazione tende a $\frac15>0$ e $n\to+\infty$: per il teorema sul prodotto con limiti infiniti il limite è $+\infty$.`,
      T`In generale, per un rapporto di polinomi in $n$ con coefficienti direttivi positivi: se il grado del numeratore è maggiore, il limite è $+\infty$.`] },

  { id: "11-3", sec: "11.3", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{n+\cos n}{2n-\sin n}$.`,
    answer: "1/2",
    solution: [
      T`Dividiamo numeratore e denominatore per $n$: $\dfrac{1+\frac{\cos n}{n}}{2-\frac{\sin n}{n}}$.`,
      T`Si ha $-\frac1n\le\frac{\cos n}{n}\le\frac1n$: per il teorema del confronto (dei carabinieri) $\frac{\cos n}{n}\to0$, e allo stesso modo $\frac{\sin n}{n}\to0$.`,
      T`Quindi il limite è $\dfrac{1+0}{2-0}=\dfrac12$.`] },

  { id: "11-4", sec: "11.6", level: 1, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\left(1+\frac1n\right)^{3n}$.`,
    answer: "e^3",
    solution: [
      T`È una forma $1^\infty$. Scriviamo $\left(1+\frac1n\right)^{3n}=\left[\left(1+\frac1n\right)^{n}\right]^3$.`,
      T`Per definizione del numero di Nepero, $\left(1+\frac1n\right)^n\to e$; per il teorema sul limite del prodotto il cubo tende a $e^3$.`] },

  { id: "11-5", sec: "11.7", level: 1, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}n\sin\frac2n$.`,
    answer: "2",
    solution: [
      T`È una forma $\infty\cdot0$. Poniamo $x_n=\frac2n$: è una successione a termini positivi e infinitesima, e $n=\frac2{x_n}$.`,
      T`Allora $n\sin\frac2n=2\cdot\dfrac{\sin x_n}{x_n}$.`,
      T`Per il limite notevole trigonometrico $\dfrac{\sin x_n}{x_n}\to1$, quindi il limite è $2\cdot1=2$.`] },

  { id: "11-6", sec: "11.9", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{n^4+3^n}{2\cdot3^n-n^5}$.`,
    answer: "1/2",
    hints: [T`Per la gerarchia degli infiniti, $3^n$ "vince" su ogni potenza di $n$: raccogli $3^n$ sopra e sotto.`],
    solution: [
      T`Forma $\frac\infty\infty$. Raccogliamo il termine dominante $3^n$: $\dfrac{3^n\left(\frac{n^4}{3^n}+1\right)}{3^n\left(2-\frac{n^5}{3^n}\right)}=\dfrac{\frac{n^4}{3^n}+1}{2-\frac{n^5}{3^n}}$.`,
      T`Per la gerarchia degli infiniti ($n^\alpha\ll a^n$ per $a>1$): $\frac{n^4}{3^n}\to0$ e $\frac{n^5}{3^n}\to0$.`,
      T`Il limite è $\dfrac{0+1}{2-0}=\dfrac12$.`] },

  { id: "11-7", sec: "11.9", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{5^n-n^3}{5^{n+1}+2^n}$.`,
    answer: "1/5",
    hints: [T`Ricorda che $5^{n+1}=5\cdot5^n$; raccogli $5^n$ sopra e sotto.`],
    solution: [
      T`Si ha $5^{n+1}=5\cdot5^n$. Raccogliendo $5^n$: $\dfrac{5^n\left(1-\frac{n^3}{5^n}\right)}{5^n\left(5+\left(\frac25\right)^n\right)}=\dfrac{1-\frac{n^3}{5^n}}{5+\left(\frac25\right)^n}$.`,
      T`Per la gerarchia degli infiniti $\frac{n^3}{5^n}\to0$; inoltre $\left(\frac25\right)^n\to0$ perché la base è compresa tra $0$ e $1$.`,
      T`Il limite è $\dfrac{1-0}{5+0}=\dfrac15$.`] },

  { id: "11-8", sec: "11.4", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+5n}-n\right)$.`,
    answer: "5/2",
    hints: [T`È una forma $+\infty-\infty$: moltiplica e dividi per $\sqrt{n^2+5n}+n$.`],
    solution: [
      T`Forma indeterminata $+\infty-\infty$. Razionalizziamo: $\sqrt{n^2+5n}-n=\dfrac{(n^2+5n)-n^2}{\sqrt{n^2+5n}+n}=\dfrac{5n}{\sqrt{n^2+5n}+n}$.`,
      T`Raccogliamo $n$ al denominatore, usando $\sqrt{n^2+5n}=n\sqrt{1+\frac5n}$ (per $n>0$): $\dfrac{5n}{n\left(\sqrt{1+\frac5n}+1\right)}=\dfrac{5}{\sqrt{1+\frac5n}+1}$.`,
      T`Poiché $1+\frac5n\to1$, si ha $\sqrt{1+\frac5n}\to1$ (teorema sul limite della potenza), e il limite è $\dfrac5{1+1}=\dfrac52$.`] },

  { id: "11-9", sec: "11.4", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+2n}-\sqrt{n^2-4n}\right)$ (la successione è definita per $n\ge4$).`,
    answer: "3",
    hints: [T`Moltiplica e dividi per la somma delle due radici.`],
    solution: [
      T`Forma $+\infty-\infty$. Moltiplicando e dividendo per $\sqrt{n^2+2n}+\sqrt{n^2-4n}$: $\dfrac{(n^2+2n)-(n^2-4n)}{\sqrt{n^2+2n}+\sqrt{n^2-4n}}=\dfrac{6n}{\sqrt{n^2+2n}+\sqrt{n^2-4n}}$.`,
      T`Raccogliendo $n$ sotto le radici: $\dfrac{6n}{n\left(\sqrt{1+\frac2n}+\sqrt{1-\frac4n}\right)}=\dfrac{6}{\sqrt{1+\frac2n}+\sqrt{1-\frac4n}}$.`,
      T`Entrambe le radici tendono a $1$, quindi il limite è $\dfrac6{1+1}=3$.`] },

  { id: "11-10", sec: "11.6", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\left(\frac{n}{n+1}\right)^{3n}$.`,
    answer: "e^(-3)", answerTex: T`e^{-3}=\frac1{e^3}`,
    hints: [T`Scrivi $\frac{n}{n+1}$ come reciproco di $1+\frac1n$.`],
    solution: [
      T`Forma $1^\infty$. Si ha $\dfrac{n}{n+1}=\dfrac{1}{\frac{n+1}{n}}=\dfrac1{1+\frac1n}$, quindi $\left(\frac{n}{n+1}\right)^{3n}=\dfrac{1}{\left[\left(1+\frac1n\right)^n\right]^3}$.`,
      T`Poiché $\left(1+\frac1n\right)^n\to e$, il denominatore tende a $e^3\neq0$.`,
      T`Per il teorema sul limite del reciproco il limite è $\dfrac1{e^3}=e^{-3}$.`] },

  { id: "11-11", sec: "11.6", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\left(1+\frac3n\right)^{2n}$.`,
    answer: "e^6",
    hints: [T`Poni $x_n=\frac n3$, così che $\frac3n=\frac1{x_n}$ e $2n=6x_n$.`],
    solution: [
      T`Forma $1^\infty$. Posto $x_n=\frac n3\to+\infty$, si ha $\left(1+\frac3n\right)^{2n}=\left(1+\frac1{x_n}\right)^{6x_n}=\left[\left(1+\frac1{x_n}\right)^{x_n}\right]^6$.`,
      T`Per il limite notevole $\left(1+\frac1x\right)^x\to e$ per $x\to+\infty$ (che, per il teorema ponte, vale lungo ogni successione $x_n\to+\infty$), la parentesi quadra tende a $e$.`,
      T`Quindi il limite è $e^6$. In generale: $\left(1+\frac an\right)^{bn}\to e^{ab}$.`] },

  { id: "11-12", sec: "11.7", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}n^2\left(1-\cos\frac3n\right)$.`,
    answer: "9/2",
    hints: [T`Poni $x_n=\frac3n$ e usa il limite notevole $\frac{1-\cos x_n}{x_n^2}\to\frac12$.`],
    solution: [
      T`Forma $\infty\cdot0$. Posto $x_n=\frac3n$ (positiva e infinitesima), si ha $n=\frac3{x_n}$, cioè $n^2=\frac9{x_n^2}$.`,
      T`Quindi $n^2\left(1-\cos\frac3n\right)=9\cdot\dfrac{1-\cos x_n}{x_n^2}$.`,
      T`Per il limite notevole trigonometrico $\dfrac{1-\cos x_n}{x_n^2}\to\dfrac12$: il limite è $9\cdot\frac12=\dfrac92$.`] },

  { id: "11-13", sec: "11.9", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{3n-(\ln n)^2}{n+5\sqrt n}$.`,
    answer: "3",
    hints: [T`Dividi tutto per $n$. Per stimare $\frac{(\ln n)^2}{n}$ scrivilo come $\left(\frac{\ln n}{\sqrt n}\right)^2$.`],
    solution: [
      T`Forma $\frac\infty\infty$. Dividendo numeratore e denominatore per $n$: $\dfrac{3-\frac{(\ln n)^2}{n}}{1+\frac{5}{\sqrt n}}$.`,
      T`Si ha $\dfrac{(\ln n)^2}{n}=\left(\dfrac{\ln n}{n^{1/2}}\right)^2\to0^2=0$ per la gerarchia degli infiniti ($\ln n\ll n^\alpha$ per ogni $\alpha>0$, qui $\alpha=\frac12$).`,
      T`Inoltre $\frac5{\sqrt n}\to0$. Il limite è $\dfrac{3-0}{1+0}=3$.`] },

  { id: "11-14", sec: "11.9", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{n!+4^n}{2\cdot n!+n^{10}}$.`,
    answer: "1/2",
    hints: [T`Il termine dominante è $n!$: raccoglilo sopra e sotto.`],
    solution: [
      T`Per la gerarchia degli infiniti $n^{10}\ll4^n\ll n!$. Raccogliendo $n!$: $\dfrac{1+\frac{4^n}{n!}}{2+\frac{n^{10}}{n!}}$.`,
      T`Si ha $\frac{4^n}{n!}\to0$ (esponenziale e fattoriale, con il criterio del rapporto: $\frac{4}{n+1}\to0$).`,
      T`Inoltre $\frac{n^{10}}{n!}=\frac{n^{10}}{2^n}\cdot\frac{2^n}{n!}\to0\cdot0=0$.`,
      T`Il limite è $\dfrac{1+0}{2+0}=\dfrac12$.`] },

  { id: "11-15", sec: "11.6", level: 2, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\sqrt[n]{2^n+5^n}$.`,
    answer: "5",
    hints: [T`Raccogli $5^n$ sotto radice.`],
    solution: [
      T`Raccogliamo $5^n$: $\sqrt[n]{2^n+5^n}=\left(5^n\left(1+\left(\tfrac25\right)^n\right)\right)^{1/n}=5\left(1+\left(\tfrac25\right)^n\right)^{1/n}$.`,
      T`Poiché $0<\frac25<1$, $\left(\frac25\right)^n\to0$: la base $1+\left(\frac25\right)^n\to1$ e l'esponente $\frac1n\to0$. Non è una forma indeterminata.`,
      T`Per il teorema sul limite della potenza, $\left(1+\left(\tfrac25\right)^n\right)^{1/n}\to1^0=1$, e il limite è $5$.`] },

  { id: "11-16", sec: "11.8", level: 2, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\sqrt[n]{3n^2+1}$.`,
    answer: "1",
    hints: [T`Ricorda che $\sqrt[n]{n}\to1$ (conseguenza del teorema della media geometrica).`],
    solution: [
      T`Si tratta di una forma $\infty^0$. Raccogliamo $n^2$: $\sqrt[n]{3n^2+1}=\left(n^{1/n}\right)^2\cdot\left(3+\frac1{n^2}\right)^{1/n}$.`,
      T`Per il corollario del teorema della media geometrica $\sqrt[n]n\to1$, quindi $\left(n^{1/n}\right)^2\to1$.`,
      T`La base $3+\frac1{n^2}\to3>0$ e l'esponente $\frac1n\to0$: per il teorema sul limite della potenza $\left(3+\frac1{n^2}\right)^{1/n}\to3^0=1$.`,
      T`Il limite è $1\cdot1=1$.`] },

  { id: "11-17", sec: "11.9", level: 3, tag: "esonero", type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{2^n\,n!}{n^n}$.`,
    answer: "0",
    hints: [T`Usa il criterio del rapporto: calcola $\frac{a_{n+1}}{a_n}$ e semplifica $(n+1)!=(n+1)\,n!$.`,
            T`Ti servirà $\left(\frac{n+1}{n}\right)^n=\left(1+\frac1n\right)^n\to e$.`],
    solution: [
      T`Posto $a_n=\dfrac{2^n\,n!}{n^n}>0$, applichiamo il criterio del rapporto.`,
      T`$\dfrac{a_{n+1}}{a_n}=\dfrac{2^{n+1}(n+1)!}{(n+1)^{n+1}}\cdot\dfrac{n^n}{2^n\,n!}=\dfrac{2(n+1)\,n^n}{(n+1)^{n+1}}=2\left(\dfrac{n}{n+1}\right)^n=\dfrac{2}{\left(1+\frac1n\right)^n}$.`,
      T`Poiché $\left(1+\frac1n\right)^n\to e$, il rapporto tende a $\frac2e<1$ (infatti $e>2$).`,
      T`Per il criterio del rapporto la successione è infinitesima: il limite è $0$.`] },

  { id: "11-18", sec: "11.9", level: 3, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac{3^n\,n!}{n^n}$.`,
    answer: "Infinity",
    hints: [T`Procedi come per $\frac{2^n\,n!}{n^n}$ con il criterio del rapporto: il risultato dipende dal confronto tra $3$ ed $e$.`],
    solution: [
      T`Posto $a_n=\dfrac{3^n\,n!}{n^n}>0$, si ha $\dfrac{a_{n+1}}{a_n}=\dfrac{3^{n+1}(n+1)!}{(n+1)^{n+1}}\cdot\dfrac{n^n}{3^n\,n!}=3\left(\dfrac{n}{n+1}\right)^n=\dfrac{3}{\left(1+\frac1n\right)^n}$.`,
      T`Il rapporto tende a $\frac3e>1$ (infatti $e<3$).`,
      T`Per il criterio del rapporto la successione diverge: il limite è $+\infty$.`,
      T`Confrontando con l'esercizio su $\frac{2^n\,n!}{n^n}$: la "soglia" è proprio la base $e$.`] },

  { id: "11-19", sec: "11.5", level: 3, type: "num",
    text: T`Sia $\{a_n\}$ definita per ricorrenza da $a_1=1$, $a_{n+1}=\sqrt{2+a_n}$. Calcolare $\displaystyle\lim_{n\to\infty}a_n$.`,
    answer: "2",
    hints: [T`Dimostra per induzione che $0<a_n<2$ e che la successione è crescente.`,
            T`Una volta stabilito che il limite $\ell$ esiste, passa al limite nella legge ricorsiva.`],
    solution: [
      T`<i>Limitatezza.</i> Per induzione: $0<a_1=1<2$; se $0<a_n<2$, allora $2<2+a_n<4$ e quindi $\sqrt2<a_{n+1}<2$. Dunque $0<a_n<2$ per ogni $n$.`,
      T`<i>Monotonia.</i> Essendo i termini positivi, $a_{n+1}>a_n\iff 2+a_n>a_n^2\iff a_n^2-a_n-2<0\iff(a_n-2)(a_n+1)<0$, vero perché $0<a_n<2$. La successione è crescente.`,
      T`Per il teorema di regolarità delle successioni monotone, essendo crescente e superiormente limitata, $a_n\to\ell$ finito, con $1\le\ell\le2$.`,
      T`Passando al limite nella legge ricorsiva ($a_{n+1}\to\ell$ e $\sqrt{2+a_n}\to\sqrt{2+\ell}$): $\ell=\sqrt{2+\ell}$, cioè $\ell^2-\ell-2=0$, con soluzioni $\ell=2$ e $\ell=-1$.`,
      T`Poiché $\ell\ge1$, si ha $\ell=2$.`] },

  { id: "11-20", sec: "11.10", level: 3, type: "num",
    text: T`Calcolare $\displaystyle\lim_{n\to\infty}\frac1n\ln\left(3^n+n^2\right)$.`,
    answer: "log(3)", answerTex: T`\ln 3`,
    hints: [T`Raccogli $3^n$ dentro il logaritmo e usa $\ln(ab)=\ln a+\ln b$.`],
    solution: [
      T`Raccogliamo il termine dominante dentro il logaritmo: $\ln\left(3^n+n^2\right)=\ln\left(3^n\left(1+\frac{n^2}{3^n}\right)\right)=n\ln3+\ln\left(1+\frac{n^2}{3^n}\right)$.`,
      T`Dividendo per $n$: $\dfrac1n\ln\left(3^n+n^2\right)=\ln3+\dfrac1n\ln\left(1+\dfrac{n^2}{3^n}\right)$.`,
      T`Per la gerarchia degli infiniti $\frac{n^2}{3^n}\to0$, quindi $\ln\left(1+\frac{n^2}{3^n}\right)\to\ln1=0$ (lemma su esponenziali e logaritmi), e moltiplicato per $\frac1n\to0$ resta infinitesimo.`,
      T`Il limite è $\ln3$.`] },
]);
