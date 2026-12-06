# Eserciziario interattivo – Matematica 1 (Chimica)

Esercizi interattivi per il corso di Matematica 1 del Corso di Laurea in Chimica,
organizzati secondo i capitoli degli appunti. Sito statico: nessuna installazione,
nessun server, nessun dato inviato (i progressi restano nel browser dello studente).

## Contenuto

- **17 capitoli** (`data/cap01.js` … `data/cap17.js`), ciascuno con domande di teoria elementari
  (vero/falso, scelta multipla) ed esercizi di livello base, intermedio e avanzato, con
  suggerimenti e soluzione passo passo. Ogni esercizio indica il paragrafo degli appunti.
- **Esercizi "tipo esonero"** sul modello delle prove intercorso (filtro dedicato in ogni capitolo).
- **Allenamento**: generatori casuali (disequazioni, limiti, derivate, studio di funzione,
  integrali, determinanti, rango, Rouché–Capelli, sistemi con Gauss) in `js/generators.js`.
- **Simulazioni** della prima e della seconda prova intercorso, sempre diverse, con
  cronometro e correzione alla consegna.

## Risposte verificate automaticamente

Numeri ed espressioni esatte (`sqrt(2)/2`, `e^2`, `+inf`), funzioni (derivate e primitive,
confrontate numericamente), insiemi di soluzioni (`]-inf,1[ U [2,+inf[`), n-uple, scelta
multipla, vero/falso. La pagina *Come rispondere* del sito spiega la sintassi.

## Aggiungere o modificare esercizi

Il formato è descritto in [FORMATO.md](FORMATO.md). Dopo ogni modifica aprire `test.html`
(servendo la cartella, ad esempio con `python3 -m http.server`): la pagina controlla
LaTeX, campi obbligatori e coerenza di tutte le risposte, e prova ogni generatore.

## Pubblicazione

GitHub Pages dal ramo `main`, cartella principale. Le pagine hanno `noindex`.
