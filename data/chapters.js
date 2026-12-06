// Elenco dei capitoli degli appunti, con la numerazione dei paragrafi del PDF.
// Se l'ordine dei capitoli negli appunti cambia, basta aggiornare i numeri qui
// e nel campo `sec` degli esercizi.
window.CAPITOLI = [
  { num: 1, file: "cap01", title: "I numeri reali e i loro assiomi", sections: {
    "1.1": "Assiomi algebrici: la struttura di campo",
    "1.2": "Assiomi di ordinamento",
    "1.3": "L'incompletezza dei razionali",
    "1.4": "Assioma di completezza",
    "1.5": "Il principio di induzione" } },
  { num: 2, file: "cap02", title: "La retta reale e il piano cartesiano", sections: {
    "2.1": "Il valore assoluto",
    "2.2": "La retta reale (intervalli, intorni)",
    "2.3": "Il piano cartesiano" } },
  { num: 3, file: "cap03", title: "Nozioni di base sulle funzioni", sections: {
    "3.1": "Definizione di funzione",
    "3.2": "Iniettività, suriettività, biunivocità",
    "3.3": "Operazioni sulle funzioni",
    "3.4": "Il grafico di una funzione",
    "3.5": "Simmetrie e periodicità",
    "3.6": "Funzioni limitate, massimi e minimi",
    "3.7": "Monotonia" } },
  { num: 4, file: "cap04", title: "Disequazioni algebriche: un ripasso", sections: {
    "4.1": "Disequazioni di primo grado",
    "4.2": "Disequazioni di secondo grado" } },
  { num: 5, file: "cap05", title: "Funzione potenza", sections: {
    "5.1": "Definizioni fondamentali",
    "5.2": "Analisi della funzione potenza $x^n$" } },
  { num: 6, file: "cap06", title: "Funzione radice", sections: {
    "6.1": "La funzione radice: l'inversa della potenza" } },
  { num: 7, file: "cap07", title: "Funzioni esponenziale e logaritmo", sections: {
    "7.1": "Le funzioni esponenziale e logaritmo",
    "7.2": "Proprietà delle potenze e dei logaritmi" } },
  { num: 8, file: "cap08", title: "Funzione potenza con esponente reale", sections: {
    "8.1": "La funzione $x^\\alpha$",
    "8.2": "Disequazioni con esponente reale" } },
  { num: 9, file: "cap09", title: "Disequazioni varie", sections: {
    "9.1": "Disequazioni razionali fratte",
    "9.2": "Disequazioni con valore assoluto",
    "9.3": "Disequazioni irrazionali" } },
  { num: 10, file: "cap10", title: "Le funzioni trigonometriche", sections: {
    "10.1": "Seno e coseno",
    "10.2": "La funzione tangente",
    "10.3": "Una disuguaglianza fondamentale",
    "10.4": "Funzioni trigonometriche inverse",
    "10.5": "Disequazioni trigonometriche" } },
  { num: 11, file: "cap11", title: "Successioni numeriche", sections: {
    "11.1": "Definizione di successione",
    "11.2": "Limite di una successione",
    "11.3": "Primi teoremi sui limiti",
    "11.4": "Operazioni con i limiti",
    "11.5": "Successioni monotone e il numero $e$",
    "11.6": "Successioni ed esponenziali, logaritmi, potenze",
    "11.7": "Limiti notevoli trigonometrici",
    "11.8": "Medie aritmetiche e geometriche",
    "11.9": "Criterio del rapporto e gerarchia degli infiniti",
    "11.10": "Esercizi svolti" } },
  { num: 12, file: "cap12", title: "Limiti di funzione e continuità", sections: {
    "12.1": "Punti di accumulazione",
    "12.2": "Definizione di limite",
    "12.3": "Il teorema ponte",
    "12.4": "Operazioni sui limiti",
    "12.5": "Funzioni continue",
    "12.6": "Monotonia e continuità delle funzioni elementari",
    "12.7": "Limiti notevoli",
    "12.8": "Punti di singolarità" } },
  { num: 13, file: "cap13", title: "Teoremi sulle funzioni continue", sections: {
    "13.1": "Il teorema degli zeri",
    "13.2": "Il teorema di Weierstrass",
    "13.3": "Il teorema dei valori intermedi" } },
  { num: 14, file: "cap14", title: "Derivate", sections: {
    "14.1": "Definizione di derivata",
    "14.2": "Derivabilità e continuità",
    "14.3": "Derivate elementari",
    "14.4": "Significato geometrico e retta tangente",
    "14.5": "Algebra delle derivate",
    "14.6": "Derivata della funzione composta",
    "14.7": "Derivata della funzione inversa",
    "14.8": "Estremi relativi e teorema di Fermat",
    "14.9": "Teoremi di Rolle e Lagrange",
    "14.10": "Conseguenze del teorema di Lagrange",
    "14.11": "Segno della derivata intorno agli estremi",
    "14.12": "Asintoti",
    "14.13": "Esempi di studio di funzione",
    "14.14": "Teoremi di De L'Hôpital",
    "14.15": "Condizioni del secondo ordine" } },
  { num: 15, file: "cap15", title: "Convessità e concavità", sections: {
    "15.1": "Definizione di funzione convessa",
    "15.2": "Proprietà delle funzioni convesse",
    "15.3": "Punti di flesso",
    "15.4": "Massimi relativi e convessità" } },
  { num: 16, file: "cap16", title: "Integrazione di Riemann", sections: {
    "16.1": "Costruzione dell'integrale",
    "16.2": "Classi di funzioni integrabili",
    "16.3": "Proprietà dell'integrale",
    "16.4": "Teoremi della media integrale",
    "16.5": "Il teorema fondamentale del calcolo integrale",
    "16.6": "Primitive e calcolo degli integrali",
    "16.7": "Metodi di integrazione",
    "16.8": "Integrazione delle funzioni razionali" } },
  { num: 17, file: "cap17", title: "Elementi di algebra lineare", sections: {
    "17.1": "Vettori e geometria euclidea",
    "17.2": "Matrici e determinanti",
    "17.3": "Sistemi lineari" } }
];
window.ESERCIZI = {};   // riempito dai file data/capNN.js
window.GENERATORI = []; // riempito da js/generators.js
function capitolo(num, esercizi) { window.ESERCIZI[num] = esercizi; }
