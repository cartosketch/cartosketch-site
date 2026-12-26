---
title: 'Cartosketch vs. Strava Art & Relive: condividere online vs. portare alla parete'
description: Le heatmap di Strava e i flyover di Relive sono fatti per lo scrolling.
  Cartosketch trasforma lo stesso percorso — o qualsiasi vista cartografica — in qualcosa
  di stampabile. Uno sguardo a cosa serve davvero ogni strumento.
category: Confronto
date: '2026-05-22'
author: Jack Pan
readingTime: 6 min di lettura
ctaHref: "/dash/routes/new"
---

:::lead
Strava e Relive fanno già qualcosa con i tuoi percorsi — heatmap, flyover, video annuali. Sono pensati per la condivisione nel feed: piccoli, rapidi, in-app. Cartosketch è pensato per la parete: ad alta risoluzione, stampabile, incorniciato. Questo articolo confronta i tre per chi corre, chi va in bici e chiunque voglia fare con il file GPX più che scorrerlo una volta.
:::

:::summary title="In breve"
- Strava e Relive sono strumenti da feed social — i loro output sono tagliati su misura per il telefono in formato e stile, non per la tipografia di stampa.
- Cartosketch è uno strumento di stampa — pronto al 2K, con stili artistici curati, fatto per la cornice.
- Strava per condividere, Relive per il recap annuale, Cartosketch per il ricordo alla parete.
:::

## Dove vince Strava

Strava possiede il livello social. Kudos, segmenti, classifiche, la heatmap annuale — nulla di tutto ciò ha a che fare con la stampa, ed è proprio questo il punto. Strava è il luogo dove la corsa viene condivisa nel momento. L'anteprima del percorso nel feed ha esattamente la risoluzione giusta per il telefono e lì appare benissimo. Per il lato social dell'allenamento, niente compete.

## Dove vince Relive

Relive trasforma il percorso in una storia. I suoi video flyover — la camera che sfiora lungo la polilinea, con mappe di altitudine e foto — sono eccellenti per mostrare un'escursione. Video first, verticale, tagliato per Instagram. Se vuoi che un amico abbia voglia di rifare l'escursione, Relive è difficile da battere.

## Dove si inserisce Cartosketch

Né Strava né Relive sono costruiti per stampare. Le immagini cartografiche esportabili sono in formato feed e lo stile è quello della piattaforma, non il tuo. Cartosketch prende lo stesso GPX che è già su Strava o Garmin e ne fa, in 22 stili artistici — acquerello, comic, Ghibli, blueprint, inchiostro e altri — un pezzo pronto da incorniciare fino a 2K. La linea alla parete è la linea che hai corso.

:::compare before="/examples/route/marathon/input/ghibli-jungfrau-marathon.png" after="/examples/route/marathon/sketch/ghibli-jungfrau-marathon.jpg" alt="Jungfrau-Marathon-Route im Ghibli-Stil" caption="Maratona della Jungfrau — il tracciato alpino esatto, reso in una pastorale Ghibli. Strava può mostrarlo, Relive può sorvolarlo, Cartosketch lo rende incorniciabile." beforeLabel="GPX on Mapbox"
:::

## E per le mappe senza percorso

Strava e Relive sono strumenti puramente di percorso. Non sono davvero strumenti di arte cartografica — sono strumenti di attività che per caso disegnano una mappa sotto. Cartosketch copre anche il solo luogo: una città, un quartiere, un monumento, una costa. La stessa pipeline cattura-poi-ristilizza vale per entrambi gli input.

:::compare before="/examples/map/landmarks/input/comic-lower-manhattan-input.png" after="/examples/map/landmarks/sketch/comic-lower-manhattan-sketch.jpg" alt="Lower Manhattan im Comic-Stil" caption="Lower Manhattan — un luogo, non un percorso. Lo stesso workflow ristilizza un isolato cittadino per la parete." beforeLabel="Mapbox"
:::

## Dimensione per dimensione

| Dimensione | Strava Art / Heatmap | Relive | Cartosketch |
| --- | --- | --- | --- |
| Output primario | Immagine da feed / heatmap annuale | Video flyover | Arte stampabile (immagine fissa) |
| Supporto percorsi GPS | Nativo (la fonte) | Nativo | Nativo (GPX / FIT) |
| Solo luogo (senza percorso) | No | No | Sì (flusso Nuova mappa) |
| Ampiezza di stili | Branding Strava | Stile flyover Relive | 22 stili artistici curati |
| Risoluzione di stampa | Formato telefono | Frame video | Fino a 2K |
| Overlay statistiche | Nativo nel feed | Nativo nel video | Scheda statistiche integrata sulla stampa |
| Uso commerciale | Privato / social | Privato / social | Incluso in ogni piano a pagamento |

## Quando usare quale strumento

:::callout title="Usali tutti e tre"
Strava registra la corsa, Relive fa il flyover, Cartosketch fa il ricordo alla parete. Pipeline: allenarsi e registrare su Strava → rivivere i momenti salienti in Relive → incorniciare il percorso in Cartosketch. Il file GPX resta lo stesso lungo tutto il percorso.
:::

## Come Cartosketch elabora un percorso

1. Esporta il GPX da Strava (Attività → ⋯ → Esporta GPX) o Garmin Connect, oppure usa il file ufficiale del percorso.
2. Apri Cartosketch → Nuovo percorso e trascina dentro il file. La polilinea esatta viene renderizzata su una tela Mapbox con distanza e dislivello analizzati.
3. Scegli uno stile — Ghibli, acquerello e inchiostro hanno il sapore dei ricordi; comic, blueprint e cyberpunk risultano moderni e audaci.
4. Genera. La forma del percorso viene preservata dalla cattura della tela; cambia solo l'aspetto.
5. Scarica fino a 2K e incornicialo o stampalo. L'uso commerciale è incluso in ogni piano a pagamento.

## Domande frequenti

:::faq
### Non posso semplicemente esportare l'immagine di Strava e stamparla?
Puoi, ma l'esportazione è in formato feed — va bene sul telefono, sfocata nella cornice. Cartosketch genera in risoluzione di stampa e ristilizza il percorso in uno dei 22 stili artistici.

### Cartosketch anima il percorso come Relive?
No — Cartosketch è uno strumento di immagini fisse. I due si completano: Relive per il highlight reel, Cartosketch per il pezzo incorniciato.

### Mi serve un account Strava per usare Cartosketch?
No. Cartosketch accetta qualsiasi file GPX o FIT. Strava è una fonte comune; anche Garmin Connect, i file ufficiali delle gare e i tracciati registrati da te funzionano.

### Posso creare un poster di solo luogo (senza percorso)?
Sì. Usa Nuova mappa per una città, un quartiere o un monumento senza percorso. Nuovo percorso è per i poster basati su GPX/FIT.
:::
