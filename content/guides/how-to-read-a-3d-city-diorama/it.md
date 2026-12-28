---
title: "Come leggere un diorama urbano 3D"
description: "Trascina quattro cursori per vedere quali dettagli provengono da una mappa e quali l'artista deduce, dallo skyline di Francoforte alle guglie del Duomo di Milano."
category: "Note sul campo"
date: '2026-12-14'
updated: '2026-12-26'
author: Jack Pan
readingTime: "3 min di lettura"
ctaHref: "/dash/dioramas/new"
aiDisclosure: "Questi primi studi Diorama mostrano modelli 3D costruiti con dati OpenStreetMap. AI ha aggiunto il tetto, la facciata e i dettagli della strada."
---

Pronto a farne uno? [Controlla una piazza di Londra, crea un modello e scaricalo](/guides/create-a-3d-city-diorama).

Questi primi render mostrano come leggere il modello. Per la tua scena, prova 256 m per un angolo di strada o 512 m per i blocchi circostanti.

:::lead
Inizia sul prato fuori dal Reichstag a Berlino. Trascina il cursore da un'estremità all'altra e segui un percorso diagonale attraverso l'erba. La giunzione rimane messa mentre i blocchi pallidi alla fine del percorso diventano un edificio con una cupola di vetro. Trascina indietro di nuovo, questa volta guardando solo la cupola.
:::

:::compare before="/content-examples/2026-12/diorama/berlin-base-1.jpg" after="/content-examples/2026-12/diorama/berlin-a-1.jpg" alt="Il prato, i sentieri, le quattro torri d'angolo e la cupola centrale del Reichstag a Berlino" caption="Berlino, una vista ravvicinata di una piazza 512 m. Entrambi i rendering condividono gli stessi volumi di edificio e la posizione della fotocamera." beforeLabel="Modello base" afterLabel="con dettagli"
:::

Abbiamo costruito un modello base per ciascuno dei 12 quartieri e generato i dettagli due volte per ciascuna posizione. I primi tre cursori mostrano cosa aggiungono i dettagli. L'ultimo ti consente di individuare le differenze tra due riprese sulla stessa cattedrale.

## 1. Trova le linee che rimangono messe

In questa ampia vista di Francoforte, trova lo spazio verde in primo piano e la strada che taglia diagonalmente il blocco accanto. Segui gli angoli dell'edificio su entrambi i lati di quella strada. Si allineano ancora quando appaiono le finestre?

:::compare before="/content-examples/2026-12/diorama/frankfurt-base-0.jpg" after="/content-examples/2026-12/diorama/frankfurt-a-0.jpg" alt="Strade diagonali, prati e un gruppo di torri nel distretto bancario di Francoforte" caption="Francoforte, un quadrato 512 m. Osserva gli spazi vuoti tra le torri a destra, quindi confronta le fasce e i tetti delle finestre." beforeLabel="Modello base" afterLabel="con dettagli"
:::

Se entrambe le viste si allineano, il passaggio dei dettagli ha preservato il layout. Il modello di base può ancora contenere errori. Dei 256 volumi di edifici qui, 76 mancavano sia di un'altezza che di un numero di piani. Abbiamo utilizzato un'altezza predefinita di 8 m per quei volumi. Controllare lo skyline con la città reale richiede un riferimento separato.

### Riesci a individuare un'altezza stimata?

:::image src="/content-examples/2026-12/diorama/basel.png" alt="Tetti a falde rosse e due grandi tetti piani lungo le strade di una miniatura di Basilea" caption="Basilea, Svizzera. Il controllo dell'area per questo primo studio 256 m ha stimato 127 su 218 altezze degli edifici, circa il 58%."
:::

Scegli un tetto rosso accanto a uno piatto. Potresti dire quale altezza proveniva dalla mappa? L'anteprima dà entrambi la stessa finitura. La percentuale descrive l'intero quadrato e non può dirti di quale edificio fidarti. Se l'altezza di una torre è importante, controllala con una foto di riferimento prima di [Si stabilizza su una cornice](/guides/choose-a-diorama-area).

## 2. Cerca il dettaglio che regala un punto di riferimento

Nascondi il lato colorato del Pantheon a Roma. Riesci a identificarlo dalla sala rotonda e dal portico rettangolare che sporge davanti? Rivela lentamente il tetto. Quale dettaglio fa scattare l'edificio per te?

:::compare before="/content-examples/2026-12/diorama/rome-base-1.jpg" after="/content-examples/2026-12/diorama/rome-a-1.jpg" alt="La sala circolare del Pantheon a Roma con una cupola grigia e un cerchio scuro alla corona" caption="Roma, una piazza 256 m. Il cerchio scuro segna l'oculo. Questa vista da sola non può dirti se la rete ha un'apertura attraverso il tetto." beforeLabel="Modello base" afterLabel="con dettagli"
:::

Il modello di base utilizza impronte mappate e dati di altezza disponibili. AI utilizza quindi edifici vicini, nomi di luoghi pubblici e dimensioni locali per progettare tetti, facciate e arredi stradali. Una fila di finestre nitida può sembrare convincente. Il conteggio delle finestre e il colore della pietra necessitano ancora di una verifica indipendente.

## 3. Confronta due riprese sullo stesso posto

Per il Duomo di Milano, entrambi i lati del cursore mostrano un modello completamente decorato. Abbiamo utilizzato gli stessi dati della mappa e le stesse istruzioni per due esecuzioni indipendenti. Prova a contare le guglie lungo il tetto, quindi guarda i blocchi accanto.

:::compare before="/content-examples/2026-12/diorama/milan-a-1.jpg" after="/content-examples/2026-12/diorama/milan-b-1.jpg" alt="Due versioni del Duomo di Milano con guglie diverse, dettagli del tetto e colori sui blocchi vicini" caption="Milano, una piazza 512 m. La cattedrale rimane al suo posto mentre il numero e la forma delle guglie cambiano. Nessuna delle due versioni è stata verificata rispetto alle misurazioni in loco." beforeLabel="Prima esecuzione" afterLabel="Seconda corsa"
:::

Quando guardi un'altra miniatura, traccia una strada, identifica un punto di riferimento e scegli un dettaglio di cui vuoi conoscere la fonte. Per un ricordo di viaggio, lo skyline che ricordi dalla piazza potrebbe essere sufficiente. Per una ricostruzione architettonica, controllare le altezze, le aperture e le dimensioni delle singole parti.

Map DATA © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), disponibile sotto ODbL. Vedi [Mapzen TERRENO TIL TIRE CREDITS](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) per le fonti di elevazione. Abbiamo semplificato le aree contenenti acqua su una superficie piana.
