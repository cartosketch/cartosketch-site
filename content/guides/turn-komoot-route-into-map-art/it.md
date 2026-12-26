---
title: Trasforma un percorso Komoot in arte cartografica IA
description: Esporta un Tour o percorso pianificato da Komoot come GPX, caricalo su Cartosketch e crea un poster stampabile dalla linea esatta di bici, trekking o corsa.
category: Guida percorso
date: '2026-06-29'
updated: '2026-10-24'
author: Jack Pan
readingTime: 6 min di lettura
ctaHref: "/dash/chats"
---

:::lead
Komoot è eccellente per pianificare dove pedalare, camminare o correre. Cartosketch serve a ciò che viene dopo: trasformare quella rotta in un’opera da stampare, incorniciare o regalare.
:::

:::summary title="Workflow rapido"
- Apri la rotta o il Tour Komoot sul web.
- Esportalo come file GPX.
- Descrivi l’opera nella [chat di Cartosketch](/dash/chats), carica il GPX e verifica la proposta. Affina i dettagli nell’editor, conferma la generazione e scarica.
:::

## 1. Esporta il GPX da Komoot

Apri la rotta o il Tour completato nella web app di Komoot e usa il menu di esportazione o altre opzioni per scaricare il file GPX. Le parole possono cambiare tra percorsi pianificati e Tour completati, ma l’obiettivo è lo stesso: salvare un file `.gpx` con la geometria del percorso.

Se stai creando un poster per un’avventura pianificata, esporta il percorso pianificato. Se vuoi un ricordo dopo il viaggio, esporta il Tour completato, così il poster riflette ciò che è successo davvero.

## 2. Una rotta pulita batte una rotta complicata

Prima del caricamento, controlla se ci sono loop duplicati, punti di partenza sbagliati o deviazioni che non vuoi nell’opera finale. Cartosketch conserva la forma del percorso, quindi vale la pena esportare la versione pulita.

## 3. Carica il GPX su Cartosketch

1. Apri la [chat di Cartosketch](/dash/chats), descrivi il poster e allega il file GPX o FIT. Il tracciato proviene dal file: un nome di luogo o un prompt da soli non forniscono la rotta.
2. Controlla anteprima, stile, proporzioni, risoluzione e costo in crediti. Usa «Edit all settings» per modificare la proposta. Watercolor e Vintage Map sono adatti ai ricordi; Comic e Blueprint danno un risultato più deciso.
3. Apri l’editor del percorso collegato per regolare inquadratura, stile della mappa, illuminazione ed etichette e verificare le statistiche importate. Tempo e dislivello dipendono dai dati del file. Poi conferma la generazione nella chat o genera dall’editor.
4. Controlla il risultato e scaricalo dall’editor. Puoi anche chiedere una modifica visiva nella chat e confermare la relativa scheda prima di generare una nuova versione.

Cartosketch disegna il percorso dalle coordinate GPX o FIT come livello separato e deterministico sulla mappa artistica generata dall’IA. L’IA non ridisegna né inventa la linea. Gli errori GPS della fonte restano rilevanti; strade, terreno e coste dello sfondo artistico possono differire dalla realtà. Il risultato non è una mappa di navigazione.

:::compare before="/examples/route/marathon/input/vintage-map-lisbon-half-marathon.png" after="/examples/route/marathon/sketch/vintage-map-lisbon-half-marathon.jpg" alt="Traccia GPX in stile mappa vintage" caption="La linea GPX resta il soggetto; l’IA cambia la finitura della mappa intorno." beforeLabel="GPX on Mapbox"
:::

## Migliori stili per le rotte Komoot

- Vintage Map per touring, gravel e viaggi di più giorni.
- Watercolor per escursioni sceniche e ricordi di viaggio.
- Topographic quando altitudine e terreno fanno parte della storia.
- Blueprint per giri urbani e anelli cittadini.

## Stampa o condividi la rotta finita

Usa il formato quadrato per i social, verticale per arte da parete incorniciata e orizzontale per lunghe rotte punto-punto.

Gli account gratuiti possono generare in 1K per 1 credito e scegliere tutte le dieci proporzioni standard. Un abbonamento Plus/Pro attivo o un saldo positivo di crediti pack sblocca il modello di immagini di qualità superiore e 1K/2K per rispettivamente 1/2 crediti. Ogni livello offre le stesse dieci proporzioni: 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9 e 21:9.

I download gratuiti sono JPEG con filigrana. Con il diritto al download senza filigrana puoi scaricare il PNG originale pulito. Una versione già sbloccata con crediti pack mantiene tale diritto anche dopo l’esaurimento del saldo.

Calcola il formato di stampa dai pixel effettivi del file e dai PPI richiesti dalla tipografia: pixel ÷ PPI × 2,54 dà i centimetri di ciascun lato. Ad esempio, 2048 pixel a 300 PPI sono circa 17,3 cm. «2K» non garantisce una stampa A3: considera ritaglio, margini e distanza di osservazione e controlla una prova.

## Domande frequenti

:::faq
### Posso usare un percorso Komoot pianificato?
Sì. Esporta il percorso pianificato come GPX e caricalo su Cartosketch. Per un poster ricordo, un Tour completato è spesso migliore perché riflette la rotta che hai davvero fatto.

### Cartosketch ha bisogno del mio account Komoot?
No. Cartosketch ha bisogno solo del file GPX esportato. Non colleghi il tuo account Komoot.

### E se la rotta è molto lunga?
Le rotte lunghe funzionano, ma scegli un formato orizzontale o verticale alto per dare spazio all’intera linea. Se ha molti piccoli detour, puliscila prima dell’esportazione.
:::
