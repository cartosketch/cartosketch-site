---
title: 'Java, Bedrock o Luanti: scegli e importa il tuo mondo'
description: Importa ZIP Java, .mcworld Bedrock o ZIP Luanti e scopri i limiti di versione
  e conversione.
category: Guida ai mondi
date: '2026-07-15'
updated: '2026-10-24'
author: Jack Pan
readingTime: 4 min di lettura
ctaHref: "/dash/chats"
---

:::lead
Importa ZIP Java, .mcworld Bedrock o ZIP Luanti e scopri i limiti di versione e conversione.
:::

La modalità di generazione non cambia il metodo di importazione. Scegli il formato prima di generare in [una nuova chat](/dash/chats).

## Scegli in base al gioco

- **Java → `.zip`**: Minecraft: Java Edition su computer; destinazione di esportazione **Java 1.20.4**.
- **Bedrock → `.mcworld`**: Minecraft Bedrock su Windows o dispositivi mobili; le console richiedono un passaggio aggiuntivo. Destinazione **Bedrock 1.20.50+**.
- **Luanti → `.zip`**: Luanti con **Mineclonia installato**, non il client Minecraft. Supporta Creative e Survival, non Spectator.

## Importa il download

**Java:** estrai lo ZIP. Copia la cartella che contiene direttamente `level.dat` e `region/` nella cartella `saves` dell’installazione attiva. I percorsi predefiniti sono `%appdata%\.minecraft\saves` su Windows, `~/Library/Application Support/minecraft/saves` su macOS e `~/.minecraft/saves` su Linux. Altri launcher possono usare cartelle proprie. Apri Singleplayer; se il mondo manca, verifica di non aver copiato una cartella esterna in più.

**Bedrock:** apri il `.mcworld` scaricato con Minecraft su Windows. Su mobile usa Apri con o Condividi dal gestore file, se disponibile. Attendi la conferma e controlla l’elenco dei mondi. Se parte un programma di archiviazione, seleziona Minecraft. Rinominare uno ZIP Java non lo converte. Le console non offrono lo stesso import diretto; può essere possibile trasferire tramite un Realm dopo l’importazione su Windows o mobile compatibile, secondo i requisiti di account, abbonamento e piattaforma.

**Luanti:** installa Mineclonia, estrai il download e inserisci la cartella con `world.mt` e `map.sqlite` in `worlds/` nella directory dei dati utente di Luanti. Riavvia o aggiorna l’elenco. In caso di problemi, controlla i livelli delle cartelle, il percorso dati e l’installazione di Mineclonia.

## Compatibilità delle versioni

Le destinazioni di esportazione indicate non garantiscono compatibilità con ogni versione, dispositivo o modpack. Crea una copia prima di aprire in un’altra versione. Materiali e stati dei blocchi possono essere approssimati tra formati; non aspettarti una conversione senza perdite di entità, redstone o contenitori, né risultati identici da generazioni separate.

Ogni generazione nell’intervallo attuale di **0.01–1 km²**, con **massimo 1024 metri per lato**, costa **2 crediti**, in qualsiasi formato o modalità.

**Guide correlate**: [Trasforma un piccolo luogo reale in un mondo Minecraft giocabile](/it/guides/turn-any-location-into-a-minecraft-world) · [Scegli l’area adatta al tuo mondo Minecraft](/it/guides/choose-the-right-area-for-your-minecraft-world)
