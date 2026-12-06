// Capitolo 17 - Elementi di algebra lineare
var T = String.raw;
capitolo(17, [
  // ---------------- Domande di teoria ----------------
  { id: "17-teo-1", sec: "17.2", level: 1, tag: "teoria", type: "mc",
    text: T`Siano $A$ e $B$ matrici quadrate di ordine $3$ con $\det A=2$ e $\det B=-3$. Quanto vale $\det(AB)$?`,
    options: [T`$-6$`, T`$-1$`, T`$6$`, T`non si può stabilire senza conoscere $A$ e $B$`],
    correct: 0,
    solution: [T`Per il teorema di Binet $\det(AB)=\det A\cdot\det B$.`, T`$\det(AB)=2\cdot(-3)=-6$.`] },

  { id: "17-teo-2", sec: "17.2", level: 1, tag: "teoria", type: "tf",
    text: T`Se una matrice quadrata ha due righe proporzionali (una è multipla dell'altra), il suo determinante è zero.`,
    answer: true,
    solution: [T`Due righe proporzionali sono linearmente dipendenti, e il determinante è nullo se e solo se le righe sono linearmente dipendenti.`,
               T`Esempio: $\det\begin{pmatrix}1&2\\3&6\end{pmatrix}=6-6=0$.`] },

  { id: "17-teo-3", sec: "17.2", level: 1, tag: "teoria", type: "mc",
    text: T`Una matrice quadrata $A$ è invertibile se e solo se:`,
    options: [T`$\det A\ne0$`, T`$\det A=0$`, T`tutti i suoi elementi sono diversi da zero`, T`è una matrice diagonale`],
    correct: 0,
    solution: [T`Teorema: $A$ è invertibile se e solo se $\det A\ne0$; in tal caso $A^{-1}=\frac{1}{\det A}\,(C_{ij})^T$.`,
               T`Ad esempio $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ ha tutti gli elementi non nulli ma determinante $0$, quindi non è invertibile.`] },

  { id: "17-teo-4", sec: "17.3", level: 1, tag: "teoria", type: "mc",
    text: T`Il rango di una matrice $A$ (di tipo $m\times n$) è:`,
    options: [T`il massimo ordine di un minore non nullo di $A$`, T`il numero delle righe di $A$`,
              T`il numero degli elementi non nulli di $A$`, T`il determinante di $A$`],
    correct: 0,
    solution: [T`Per definizione $\operatorname{rk}(A)=k$ se esiste un minore di ordine $k$ non nullo e tutti i minori di ordine maggiore di $k$ sono nulli.`,
               T`Equivalentemente, è il massimo numero di righe (o di colonne) linearmente indipendenti; si ha $\operatorname{rk}(A)\le\min\{m,n\}$.`] },

  { id: "17-teo-5", sec: "17.3", level: 1, tag: "teoria", type: "mc",
    text: T`Per il teorema di Rouché-Capelli, il sistema lineare $A\mathbf{x}=\mathbf{b}$ ammette soluzioni se e solo se:`,
    options: [T`$\operatorname{rk}(A)=\operatorname{rk}(A|\mathbf{b})$`, T`$\operatorname{rk}(A)\ne\operatorname{rk}(A|\mathbf{b})$`,
              T`$\det A\ne0$`, T`il numero delle equazioni è uguale al numero delle incognite`],
    correct: 0,
    solution: [T`Rouché-Capelli: il sistema è compatibile se e solo se la matrice dei coefficienti $A$ e la matrice completa $(A|\mathbf{b})$ hanno lo stesso rango.`,
               T`La condizione $\det A\ne0$ (per sistemi quadrati) garantisce una sola soluzione, ma non è necessaria per avere soluzioni.`] },

  { id: "17-teo-6", sec: "17.3", level: 1, tag: "teoria", type: "mc",
    text: T`Un sistema lineare in $5$ incognite ha $\operatorname{rk}(A)=\operatorname{rk}(A|\mathbf{b})=3$. Allora il sistema:`,
    options: [T`ha $\infty^2$ soluzioni`, T`ha $\infty^3$ soluzioni`, T`ha una sola soluzione`, T`è impossibile`],
    correct: 0,
    solution: [T`I ranghi coincidono, quindi il sistema è compatibile.`,
               T`Il rango $k=3$ è minore del numero di incognite $n=5$: le soluzioni sono infinite e dipendono da $n-k=2$ parametri, cioè $\infty^{2}$.`] },

  { id: "17-teo-7", sec: "17.2", level: 1, tag: "teoria", type: "tf",
    text: T`Per ogni coppia di matrici quadrate $A$, $B$ dello stesso ordine si ha $AB=BA$.`,
    answer: false,
    solution: [T`Il prodotto righe per colonne non è commutativo.`,
               T`Esempio: $\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}1&0\\0&0\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}$, mentre $\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$.`] },

  // ---------------- Vettori ----------------
  { id: "17-1", sec: "17.1", level: 1, type: "num",
    text: T`Calcolare il prodotto scalare $\mathbf{u}\cdot\mathbf{v}$ con $\mathbf{u}=(1,-2,3)$ e $\mathbf{v}=(4,0,-1)$.`,
    answer: "1",
    solution: [T`$\mathbf{u}\cdot\mathbf{v}=u_1v_1+u_2v_2+u_3v_3=1\cdot4+(-2)\cdot0+3\cdot(-1)$.`, T`$=4+0-3=1$.`] },

  { id: "17-2", sec: "17.1", level: 1, type: "num",
    text: T`Calcolare la norma del vettore $\mathbf{v}=(2,-1,2)$.`,
    answer: "3",
    solution: [T`$\|\mathbf{v}\|=\sqrt{2^2+(-1)^2+2^2}=\sqrt{4+1+4}=\sqrt9=3$.`] },

  { id: "17-3", sec: "17.1", level: 2, type: "num",
    text: T`Calcolare l'angolo $\theta\in[0,\pi]$ (in radianti) fra i vettori $\mathbf{u}=(1,1,0)$ e $\mathbf{v}=(-1,0,1)$.`,
    answer: "2*pi/3", answerTex: T`\frac{2\pi}{3}`,
    hints: [T`$\cos\theta=\dfrac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\,\|\mathbf{v}\|}$.`],
    solution: [T`$\mathbf{u}\cdot\mathbf{v}=-1+0+0=-1$; $\|\mathbf{u}\|=\|\mathbf{v}\|=\sqrt2$.`,
               T`$\cos\theta=\frac{-1}{\sqrt2\cdot\sqrt2}=-\frac12$.`,
               T`L'unico $\theta\in[0,\pi]$ con $\cos\theta=-\frac12$ è $\theta=\frac{2\pi}{3}$ (angolo ottuso, coerente con il prodotto scalare negativo).`] },

  { id: "17-4", sec: "17.1", level: 2, type: "num",
    text: T`Determinare il valore di $k\in\mathbb R$ per cui i vettori $\mathbf{a}=(1,k,2)$ e $\mathbf{b}=(3,-1,k)$ sono ortogonali.`,
    answer: "-3",
    hints: [T`Due vettori sono ortogonali se e solo se il loro prodotto scalare è zero.`],
    solution: [T`$\mathbf{a}\cdot\mathbf{b}=1\cdot3+k\cdot(-1)+2\cdot k=3+k$.`, T`$3+k=0\iff k=-3$.`] },

  { id: "17-5", sec: "17.1", level: 2, type: "mc",
    text: T`I vettori $\mathbf{v}_1=(1,0,2)$, $\mathbf{v}_2=(2,1,3)$, $\mathbf{v}_3=(0,1,-1)$ di $\mathbb R^3$ sono:`,
    options: [T`linearmente dipendenti`, T`linearmente indipendenti`,
              T`linearmente dipendenti, perché due di essi sono proporzionali`, T`linearmente indipendenti, perché nessuno è il vettore nullo`],
    correct: 0,
    hints: [T`Tre vettori di $\mathbb R^3$ sono indipendenti se e solo se la matrice che li ha come righe ha determinante diverso da zero.`],
    solution: [T`$\det\begin{pmatrix}1&0&2\\2&1&3\\0&1&-1\end{pmatrix}=1\cdot(-1-3)-0+2\cdot(2-0)=-4+4=0$.`,
               T`Il determinante è nullo: i vettori sono linearmente dipendenti.`,
               T`Infatti $\mathbf{v}_2=2\mathbf{v}_1+\mathbf{v}_3$. Nessuna coppia però è proporzionale, quindi la terza risposta è sbagliata.`] },

  // ---------------- Determinanti ----------------
  { id: "17-6", sec: "17.2", level: 1, tag: "esonero", type: "num",
    text: T`Calcolare $\det\begin{pmatrix}3&-2\\4&5\end{pmatrix}$.`,
    answer: "23",
    solution: [T`$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.`, T`$3\cdot5-(-2)\cdot4=15+8=23$.`] },

  { id: "17-7", sec: "17.2", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\det\begin{pmatrix}2&1&-1\\0&3&2\\1&-2&4\end{pmatrix}$.`,
    answer: "37",
    hints: [T`Regola di Sarrus, oppure sviluppo di Laplace lungo la prima colonna (che contiene uno zero).`],
    solution: [T`Sarrus, diagonali discendenti: $2\cdot3\cdot4+1\cdot2\cdot1+(-1)\cdot0\cdot(-2)=24+2+0=26$.`,
               T`Diagonali ascendenti: $(-1)\cdot3\cdot1+2\cdot2\cdot(-2)+1\cdot0\cdot4=-3-8+0=-11$.`,
               T`$\det=26-(-11)=37$.`,
               T`Controllo con Laplace sulla prima colonna: $2\cdot(12+4)-0+1\cdot(2+3)=32+5=37$.`] },

  { id: "17-8", sec: "17.2", level: 2, tag: "esonero", type: "num",
    text: T`Calcolare $\det\begin{pmatrix}1&3&0\\-2&1&4\\3&0&2\end{pmatrix}$.`,
    answer: "50",
    hints: [T`Sviluppa lungo la prima riga (contiene uno zero), con i segni $+,-,+$.`],
    solution: [T`$\det=1\cdot\det\begin{pmatrix}1&4\\0&2\end{pmatrix}-3\cdot\det\begin{pmatrix}-2&4\\3&2\end{pmatrix}+0$.`,
               T`$=1\cdot(2-0)-3\cdot(-4-12)=2+48=50$.`] },

  { id: "17-9", sec: "17.2", level: 2, tag: "esonero", type: "num",
    text: T`Determinare il valore di $k\in\mathbb R$ per cui la matrice $A=\begin{pmatrix}k&2&1\\1&1&0\\2&0&1\end{pmatrix}$ <b>non</b> è invertibile.`,
    answer: "4",
    hints: [T`$A$ non è invertibile se e solo se $\det A=0$: calcola $\det A$ in funzione di $k$.`],
    solution: [T`Sarrus: $\det A=k\cdot1\cdot1+2\cdot0\cdot2+1\cdot1\cdot0-\big(1\cdot1\cdot2+k\cdot0\cdot0+2\cdot1\cdot1\big)=k-4$.`,
               T`$\det A=0\iff k=4$: per $k=4$ la matrice non è invertibile, per ogni altro $k$ lo è.`] },

  { id: "17-10", sec: "17.2", level: 3, tag: "esonero", type: "num",
    text: T`Calcolare $\det\begin{pmatrix}1&0&2&0\\3&1&0&1\\0&2&1&0\\1&0&0&2\end{pmatrix}$.`,
    answer: "22",
    hints: [T`Sviluppo di Laplace lungo la prima riga: solo due elementi sono non nulli.`,
            T`I determinanti $3\times3$ che ottieni hanno a loro volta una riga con due zeri.`],
    solution: [T`Prima riga $(1,0,2,0)$, segni $(+,-,+,-)$: $\det=1\cdot M_{11}+2\cdot M_{13}$.`,
               T`$M_{11}=\det\begin{pmatrix}1&0&1\\2&1&0\\0&0&2\end{pmatrix}$: sviluppando lungo la terza riga, $=2\cdot\det\begin{pmatrix}1&0\\2&1\end{pmatrix}=2$.`,
               T`$M_{13}=\det\begin{pmatrix}3&1&1\\0&2&0\\1&0&2\end{pmatrix}$ (righe $2,3,4$, colonne $1,2,4$): sviluppando lungo la seconda riga, $=2\cdot\det\begin{pmatrix}3&1\\1&2\end{pmatrix}=2\cdot5=10$.`,
               T`$\det=1\cdot2+2\cdot10=22$.`] },

  { id: "17-11", sec: "17.2", level: 2, type: "num",
    text: T`Calcolare $\det\begin{pmatrix}1&1&1&1\\1&2&1&1\\1&1&3&1\\1&1&1&4\end{pmatrix}$.`,
    answer: "6",
    hints: [T`Sommare a una riga un multiplo di un'altra non cambia il determinante: sottrai la prima riga dalle altre.`],
    solution: [T`Con $R_2\leftarrow R_2-R_1$, $R_3\leftarrow R_3-R_1$, $R_4\leftarrow R_4-R_1$ il determinante non cambia e si ottiene $\begin{pmatrix}1&1&1&1\\0&1&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix}$.`,
               T`La matrice è triangolare: il determinante è il prodotto degli elementi diagonali, $1\cdot1\cdot2\cdot3=6$.`] },

  // ---------------- Prodotto e inversa ----------------
  { id: "17-12", sec: "17.2", level: 1, type: "tuple",
    text: T`Calcolare il prodotto $\begin{pmatrix}1&2\\0&-1\end{pmatrix}\begin{pmatrix}3&1\\2&4\end{pmatrix}$. Scrivere i quattro elementi del risultato per righe ($c_{11},c_{12},c_{21},c_{22}$), separati da virgole.`,
    answer: ["7", "9", "-2", "-4"],
    solution: [T`$c_{ij}$ = (riga $i$ della prima) $\cdot$ (colonna $j$ della seconda).`,
               T`$c_{11}=1\cdot3+2\cdot2=7$, $c_{12}=1\cdot1+2\cdot4=9$, $c_{21}=0\cdot3+(-1)\cdot2=-2$, $c_{22}=0\cdot1+(-1)\cdot4=-4$.`,
               T`Risultato: $\begin{pmatrix}7&9\\-2&-4\end{pmatrix}$.`] },

  { id: "17-13", sec: "17.2", level: 2, type: "tuple",
    text: T`Calcolare l'inversa di $A=\begin{pmatrix}4&2\\3&2\end{pmatrix}$. Scrivere i quattro elementi di $A^{-1}$ per righe, separati da virgole (sono ammesse frazioni, es. <i>-3/2</i>).`,
    answer: ["1", "-1", "-3/2", "2"],
    hints: [T`$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`],
    solution: [T`$\det A=4\cdot2-2\cdot3=2\ne0$, quindi $A$ è invertibile.`,
               T`Si scambiano gli elementi della diagonale principale, si cambia segno agli altri due e si divide per $\det A$: $A^{-1}=\frac12\begin{pmatrix}2&-2\\-3&4\end{pmatrix}=\begin{pmatrix}1&-1\\-\frac32&2\end{pmatrix}$.`,
               T`Verifica: $A A^{-1}=\begin{pmatrix}4-3&-4+4\\3-3&-3+4\end{pmatrix}=I$.`] },

  // ---------------- Rango ----------------
  { id: "17-14", sec: "17.3", level: 1, tag: "esonero", type: "num",
    text: T`Determinare il rango di $A=\begin{pmatrix}1&2&-1\\2&4&-2\\0&1&3\end{pmatrix}$.`,
    answer: "2",
    solution: [T`La seconda riga è il doppio della prima: le righe sono dipendenti e $\det A=0$, quindi $\operatorname{rk}(A)<3$.`,
               T`Il minore formato da righe $1,3$ e colonne $1,2$ vale $\det\begin{pmatrix}1&2\\0&1\end{pmatrix}=1\ne0$.`,
               T`Dunque $\operatorname{rk}(A)=2$.`] },

  { id: "17-15", sec: "17.3", level: 2, tag: "esonero", type: "num",
    text: T`Determinare il rango di $A=\begin{pmatrix}1&2&3\\2&1&0\\3&3&3\end{pmatrix}$.`,
    answer: "2",
    hints: [T`Confronta la terza riga con la somma delle prime due.`],
    solution: [T`$R_3=R_1+R_2$: le righe sono linearmente dipendenti, quindi $\det A=0$ e $\operatorname{rk}(A)<3$.`,
               T`Il minore $\det\begin{pmatrix}1&2\\2&1\end{pmatrix}=1-4=-3\ne0$.`,
               T`Dunque $\operatorname{rk}(A)=2$.`] },

  { id: "17-16", sec: "17.3", level: 2, tag: "esonero", type: "num",
    text: T`Determinare il rango della matrice $3\times4$ $\;A=\begin{pmatrix}1&2&0&1\\2&4&1&3\\3&6&1&4\end{pmatrix}$.`,
    answer: "2",
    hints: [T`Riduci a scala con il metodo di Gauss e conta le righe non nulle.`],
    solution: [T`$R_2\leftarrow R_2-2R_1$, $R_3\leftarrow R_3-3R_1$: $\begin{pmatrix}1&2&0&1\\0&0&1&1\\0&0&1&1\end{pmatrix}$.`,
               T`$R_3\leftarrow R_3-R_2$: $\begin{pmatrix}1&2&0&1\\0&0&1&1\\0&0&0&0\end{pmatrix}$.`,
               T`Due righe non nulle (due pivot): $\operatorname{rk}(A)=2$. Infatti $R_3=R_1+R_2$.`] },

  { id: "17-17", sec: "17.3", level: 3, tag: "esonero", type: "multi",
    text: T`Si consideri, al variare di $k\in\mathbb R$, la matrice $A=\begin{pmatrix}1&1&1\\1&k&1\\1&1&k\end{pmatrix}$.`,
    parts: [
      { text: T`Per quali valori di $k$ si ha $\operatorname{rk}(A)=3$?`, type: "mc",
        options: [T`$k\ne1$`, T`$k\ne0$`, T`$k\ne\pm1$`, T`per ogni $k\in\mathbb R$`], correct: 0 },
      { text: T`Quanto vale $\operatorname{rk}(A)$ per $k=1$?`, type: "num", answer: "1" },
    ],
    hints: [T`$\operatorname{rk}(A)=3$ se e solo se $\det A\ne0$: calcola $\det A$ in funzione di $k$ e fattorizzalo.`],
    solution: [T`$\det A=1\cdot(k^2-1)-1\cdot(k-1)+1\cdot(1-k)=k^2-2k+1=(k-1)^2$.`,
               T`$\det A\ne0\iff k\ne1$: per $k\ne1$ il rango è $3$.`,
               T`Per $k=1$ tutte le righe sono uguali a $(1,1,1)$: tutti i minori di ordine $2$ sono nulli, ma c'è un elemento non nullo, quindi $\operatorname{rk}(A)=1$.`] },

  // ---------------- Rouché-Capelli ----------------
  { id: "17-18", sec: "17.3", level: 2, tag: "esonero", type: "multi",
    text: T`Stabilire compatibilità e numero di soluzioni del sistema
$$\begin{cases}x+2y-z=1\\2x+4y-2z=2\\x-y+z=2\end{cases}$$`,
    parts: [
      { text: T`$\operatorname{rk}(A)=$`, type: "num", answer: "2" },
      { text: T`$\operatorname{rk}(A|\mathbf{b})=$`, type: "num", answer: "2" },
      { text: T`Numero di soluzioni:`, type: "mc", options: [T`nessuna (sistema impossibile)`, T`una sola`, T`infinite, dipendenti da $1$ parametro ($\infty^1$)`, T`infinite, dipendenti da $2$ parametri ($\infty^2$)`], correct: 2 },
    ],
    hints: [T`Confronta la seconda equazione con la prima (termine noto compreso).`],
    solution: [T`La seconda riga della matrice completa, $(2,4,-2\,|\,2)$, è il doppio della prima $(1,2,-1\,|\,1)$: la seconda equazione è superflua.`,
               T`Quindi $\det A=0$ e $\operatorname{rk}(A)\le2$; il minore (righe $1,3$; colonne $1,2$) $\det\begin{pmatrix}1&2\\1&-1\end{pmatrix}=-3\ne0$, dunque $\operatorname{rk}(A)=2$.`,
               T`Anche nella matrice completa la seconda riga è il doppio della prima, quindi $\operatorname{rk}(A|\mathbf{b})=2$.`,
               T`Ranghi uguali: il sistema è compatibile, con $\infty^{n-k}=\infty^{3-2}=\infty^1$ soluzioni.`] },

  { id: "17-19", sec: "17.3", level: 2, tag: "esonero", type: "multi",
    text: T`Stabilire compatibilità e numero di soluzioni del sistema
$$\begin{cases}x+y+z=1\\2x+2y+2z=3\\x-y=0\end{cases}$$`,
    parts: [
      { text: T`$\operatorname{rk}(A)=$`, type: "num", answer: "2" },
      { text: T`$\operatorname{rk}(A|\mathbf{b})=$`, type: "num", answer: "3" },
      { text: T`Numero di soluzioni:`, type: "mc", options: [T`nessuna (sistema impossibile)`, T`una sola`, T`infinite, dipendenti da $1$ parametro ($\infty^1$)`, T`infinite, dipendenti da $2$ parametri ($\infty^2$)`], correct: 0 },
    ],
    hints: [T`Nella matrice dei coefficienti la seconda riga è il doppio della prima; vale lo stesso per i termini noti?`],
    solution: [T`In $A$ la seconda riga $(2,2,2)$ è il doppio della prima: $\det A=0$. Il minore $\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2\ne0$ (righe $1,3$; colonne $1,2$), quindi $\operatorname{rk}(A)=2$.`,
               T`Nella matrice completa, il minore formato dalle colonne di $x$, $y$ e dei termini noti: $\det\begin{pmatrix}1&1&1\\2&2&3\\1&-1&0\end{pmatrix}=2\ne0$, quindi $\operatorname{rk}(A|\mathbf{b})=3$.`,
               T`Ranghi diversi: il sistema è impossibile. Lo si vede anche direttamente: la seconda equazione dà $x+y+z=\frac32$, in contraddizione con la prima.`] },

  { id: "17-20", sec: "17.3", level: 2, tag: "esonero", type: "multi",
    text: T`Stabilire compatibilità e numero di soluzioni del sistema
$$\begin{cases}x-y+2z=1\\2x-2y+4z=2\\-x+y-2z=-1\end{cases}$$`,
    parts: [
      { text: T`$\operatorname{rk}(A)=$`, type: "num", answer: "1" },
      { text: T`$\operatorname{rk}(A|\mathbf{b})=$`, type: "num", answer: "1" },
      { text: T`Numero di soluzioni:`, type: "mc", options: [T`nessuna (sistema impossibile)`, T`una sola`, T`infinite, dipendenti da $1$ parametro ($\infty^1$)`, T`infinite, dipendenti da $2$ parametri ($\infty^2$)`], correct: 3 },
    ],
    hints: [T`Confronta ciascuna riga della matrice completa con la prima.`],
    solution: [T`Nella matrice completa $R_2=2R_1$ e $R_3=-R_1$: tutte le righe sono proporzionali alla prima.`,
               T`Quindi tutti i minori di ordine $2$ sono nulli e $\operatorname{rk}(A)=\operatorname{rk}(A|\mathbf{b})=1$.`,
               T`Il sistema è compatibile con $\infty^{3-1}=\infty^2$ soluzioni: tutte quelle dell'unica equazione $x-y+2z=1$, cioè $(x,y,z)=(1+s-2t,\,s,\,t)$ con $s,t\in\mathbb R$.`] },

  // ---------------- Sistemi con il metodo di Gauss ----------------
  { id: "17-21", sec: "17.3", level: 2, tag: "esonero", type: "tuple",
    text: T`Risolvere con il metodo di Gauss il sistema
$$\begin{cases}x+y-z=1\\2x-y+z=2\\x+2y+z=7\end{cases}$$
Scrivere la soluzione come $x, y, z$.`,
    answer: ["1", "2", "2"],
    hints: [T`Usa il pivot di posto $(1,1)$ per annullare la prima colonna sotto di esso: $R_2\leftarrow R_2-2R_1$, $R_3\leftarrow R_3-R_1$.`],
    solution: [T`Matrice completa: $\left(\begin{array}{ccc|c}1 & 1 & -1 & 1 \\ 2 & -1 & 1 & 2 \\ 1 & 2 & 1 & 7\end{array}\right)$.`,
               T`$R_2\leftarrow R_2-2R_1$, $R_3\leftarrow R_3-R_1$: $\left(\begin{array}{ccc|c}1 & 1 & -1 & 1 \\ 0 & -3 & 3 & 0 \\ 0 & 1 & 2 & 6\end{array}\right)$.`,
               T`$R_3\leftarrow 3R_3+R_2$ (per evitare frazioni): $\left(\begin{array}{ccc|c}1 & 1 & -1 & 1 \\ 0 & -3 & 3 & 0 \\ 0 & 0 & 9 & 18\end{array}\right)$.`,
               T`Tre pivot: una sola soluzione. All'indietro: $9z=18\Rightarrow z=2$; $-3y+3z=0\Rightarrow y=2$; $x=1-y+z=1$.`,
               T`Soluzione: $(x,y,z)=(1,2,2)$. Verifica nella terza equazione: $1+4+2=7$.`] },

  { id: "17-22", sec: "17.3", level: 3, tag: "esonero", type: "tuple",
    text: T`Risolvere con il metodo di Gauss il sistema
$$\begin{cases}x+y+z+w=2\\x-y+z-w=4\\2x+y-z+w=-1\\x+2y+z+3w=1\end{cases}$$
Scrivere la soluzione come $x, y, z, w$.`,
    answer: ["1", "-1", "2", "0"],
    hints: [T`Primo passo: $R_2\leftarrow R_2-R_1$, $R_3\leftarrow R_3-2R_1$, $R_4\leftarrow R_4-R_1$.`,
            T`La nuova seconda riga si può dividere per $-2$, ottenendo un comodo pivot uguale a $1$.`],
    solution: [T`Matrice completa: $\left(\begin{array}{cccc|c}1 & 1 & 1 & 1 & 2 \\ 1 & -1 & 1 & -1 & 4 \\ 2 & 1 & -1 & 1 & -1 \\ 1 & 2 & 1 & 3 & 1\end{array}\right)$.`,
               T`$R_2\leftarrow R_2-R_1$, $R_3\leftarrow R_3-2R_1$, $R_4\leftarrow R_4-R_1$: $\left(\begin{array}{cccc|c}1 & 1 & 1 & 1 & 2 \\ 0 & -2 & 0 & -2 & 2 \\ 0 & -1 & -3 & -1 & -5 \\ 0 & 1 & 0 & 2 & -1\end{array}\right)$.`,
               T`$R_2\leftarrow -\frac12 R_2$: $\left(\begin{array}{cccc|c}1 & 1 & 1 & 1 & 2 \\ 0 & 1 & 0 & 1 & -1 \\ 0 & -1 & -3 & -1 & -5 \\ 0 & 1 & 0 & 2 & -1\end{array}\right)$.`,
               T`$R_3\leftarrow R_3+R_2$, $R_4\leftarrow R_4-R_2$: $\left(\begin{array}{cccc|c}1 & 1 & 1 & 1 & 2 \\ 0 & 1 & 0 & 1 & -1 \\ 0 & 0 & -3 & 0 & -6 \\ 0 & 0 & 0 & 1 & 0\end{array}\right)$: è già a scala, con quattro pivot (una sola soluzione).`,
               T`All'indietro: $w=0$; $-3z=-6\Rightarrow z=2$; $y+w=-1\Rightarrow y=-1$; $x=2-y-z-w=2+1-2-0=1$.`,
               T`Soluzione: $(x,y,z,w)=(1,-1,2,0)$.`] },

  { id: "17-23", sec: "17.3", level: 3, tag: "esonero", type: "tuple",
    text: T`Risolvere con il metodo di Gauss il sistema
$$\begin{cases}x+y+z+w=3\\2x-y+z+w=3\\x+2y-z+w=6\\3x+y+2z-w=4\end{cases}$$
Scrivere la soluzione come $x, y, z, w$.`,
    answer: ["2", "1", "-1", "1"],
    hints: [T`Primo passo: $R_2\leftarrow R_2-2R_1$, $R_3\leftarrow R_3-R_1$, $R_4\leftarrow R_4-3R_1$.`,
            T`Poi conviene scambiare la seconda e la terza riga, per avere come pivot un $1$.`],
    solution: [T`Matrice completa: $\left(\begin{array}{cccc|c}1 & 1 & 1 & 1 & 3 \\ 2 & -1 & 1 & 1 & 3 \\ 1 & 2 & -1 & 1 & 6 \\ 3 & 1 & 2 & -1 & 4\end{array}\right)$.`,
               T`$R_2\leftarrow R_2-2R_1$, $R_3\leftarrow R_3-R_1$, $R_4\leftarrow R_4-3R_1$: $\left(\begin{array}{cccc|c}1 & 1 & 1 & 1 & 3 \\ 0 & -3 & -1 & -1 & -3 \\ 0 & 1 & -2 & 0 & 3 \\ 0 & -2 & -1 & -4 & -5\end{array}\right)$.`,
               T`Scambio $R_2\leftrightarrow R_3$: $\left(\begin{array}{cccc|c}1 & 1 & 1 & 1 & 3 \\ 0 & 1 & -2 & 0 & 3 \\ 0 & -3 & -1 & -1 & -3 \\ 0 & -2 & -1 & -4 & -5\end{array}\right)$.`,
               T`$R_3\leftarrow R_3+3R_2$, $R_4\leftarrow R_4+2R_2$: $\left(\begin{array}{cccc|c}1 & 1 & 1 & 1 & 3 \\ 0 & 1 & -2 & 0 & 3 \\ 0 & 0 & -7 & -1 & 6 \\ 0 & 0 & -5 & -4 & 1\end{array}\right)$.`,
               T`$R_4\leftarrow 7R_4-5R_3$ (senza frazioni): $\left(\begin{array}{cccc|c}1 & 1 & 1 & 1 & 3 \\ 0 & 1 & -2 & 0 & 3 \\ 0 & 0 & -7 & -1 & 6 \\ 0 & 0 & 0 & -23 & -23\end{array}\right)$.`,
               T`All'indietro: $-23w=-23\Rightarrow w=1$; $-7z-w=6\Rightarrow z=-1$; $y-2z=3\Rightarrow y=1$; $x=3-y-z-w=3-1+1-1=2$.`,
               T`Soluzione: $(x,y,z,w)=(2,1,-1,1)$.`] },

  // ---------------- Contesto chimico ----------------
  { id: "17-24", sec: "17.3", level: 2, tag: "chimica", type: "tuple",
    text: T`Bilanciare la combustione del metano
$$x_1\,\mathrm{CH_4}+x_2\,\mathrm{O_2}\longrightarrow x_3\,\mathrm{CO_2}+x_4\,\mathrm{H_2O}$$
impostando un sistema lineare omogeneo. Scrivere i coefficienti interi positivi più piccoli $x_1, x_2, x_3, x_4$.`,
    answer: ["1", "2", "1", "2"],
    hints: [T`Uguaglia il numero di atomi di C, di H e di O a sinistra e a destra: ottieni $3$ equazioni in $4$ incognite.`,
            T`Il sistema ha $\infty^1$ soluzioni: scegli $x_1=t$ come parametro.`],
    solution: [T`Carbonio: $x_1=x_3$. Idrogeno: $4x_1=2x_4$. Ossigeno: $2x_2=2x_3+x_4$.`,
               T`Sistema omogeneo $\begin{cases}x_1-x_3=0\\4x_1-2x_4=0\\2x_2-2x_3-x_4=0\end{cases}$ di rango $3$ in $4$ incognite: $\infty^1$ soluzioni.`,
               T`Con $x_1=t$: $x_3=t$, $x_4=2t$, $x_2=\frac{2t+2t}{2}=2t$, cioè $(x_1,x_2,x_3,x_4)=t\,(1,2,1,2)$.`,
               T`Per $t=1$: $\mathrm{CH_4}+2\,\mathrm{O_2}\longrightarrow\mathrm{CO_2}+2\,\mathrm{H_2O}$.`] },
]);
