---
title: 'Java, Bedrock oder Luanti: Weltformat wählen und importieren'
description: Importiere Java-ZIP, Bedrock-.mcworld oder Luanti-ZIP und beachte die Grenzen
  bei Versionen und Konvertierung.
category: Welt-Guide
date: '2026-07-15'
updated: '2026-10-24'
author: Jack Pan
readingTime: 4 Min. Lesezeit
ctaHref: "/dash/chats"
---

:::lead
Importiere Java-ZIP, Bedrock-.mcworld oder Luanti-ZIP und beachte die Grenzen bei Versionen und Konvertierung.
:::

Der Generierungsmodus ändert den Importweg nicht. Wähle dein Format vor der Generierung im [neuen Chat](/dash/chats).

## Das Format passend zum Spiel wählen

- **Java → `.zip`**: Minecraft: Java Edition auf dem Desktop; Exportziel **Java 1.20.4**.
- **Bedrock → `.mcworld`**: Minecraft Bedrock auf Windows oder Mobilgeräten; Konsolen benötigen einen zusätzlichen Übertragungsweg. Exportziel **Bedrock 1.20.50+**.
- **Luanti → `.zip`**: Luanti mit installiertem **Mineclonia**, nicht der Minecraft-Client. Creative und Survival werden unterstützt, Spectator nicht.

## Download importieren

**Java:** Entpacke das ZIP. Kopiere den Weltordner, der direkt `level.dat` und `region/` enthält, in `saves` deiner aktiven Spielinstallation. Standardpfade sind `%appdata%\.minecraft\saves` unter Windows, `~/Library/Application Support/minecraft/saves` unter macOS und `~/.minecraft/saves` unter Linux. Andere Launcher können eigene Verzeichnisse nutzen. Öffne Singleplayer. Fehlt die Welt, prüfe, ob du versehentlich einen zusätzlichen äußeren Ordner kopiert hast.

**Bedrock:** Öffne die heruntergeladene `.mcworld` unter Windows mit Minecraft. Auf Mobilgeräten nutze, soweit verfügbar, „Öffnen mit“ oder „Teilen“ im Dateimanager. Warte auf die Importbestätigung und prüfe die Weltenliste. Öffnet sich ein Archivprogramm, wähle Minecraft als App. Das Umbenennen eines Java-ZIP konvertiert nichts. Konsolen bieten diesen direkten Dateiimport nicht; eventuell ist ein Transfer über einen Realm nach Import auf einem unterstützten Windows-/Mobilgerät möglich. Konto-, Abo- und Plattformbedingungen gelten weiterhin.

**Luanti:** Installiere Mineclonia und entpacke den Download. Lege den Weltordner mit `world.mt` und `map.sqlite` in `worlds/` im Luanti-Benutzerdatenverzeichnis. Starte neu oder aktualisiere die Weltenliste. Bei Problemen prüfe Ordnerebenen, Datenpfad und die Mineclonia-Installation.

## Versionskompatibilität

Die genannten Exportziele garantieren nicht die Kompatibilität mit jeder Spielversion, jedem Gerät oder Modpack. Sichere die Welt vor dem Öffnen in einer anderen Version. Materialien und Blockzustände können zwischen Formaten angenähert werden; erwarte keine verlustfreie Übernahme von Entitäten, Redstone oder Behältern und keine identischen Ergebnisse aus getrennten Generierungen.

Jede Generierung im aktuellen Bereich von **0.01–1 km²**, bei höchstens **1024 Metern je Seite**, kostet **2 Credits**, unabhängig von Format und Modus.

**Weitere Anleitungen**: [Einen kleinen realen Ort in eine spielbare Minecraft-Welt verwandeln](/de/guides/turn-any-location-into-a-minecraft-world) · [Den passenden Bereich für deine Minecraft-Welt wählen](/de/guides/choose-the-right-area-for-your-minecraft-world)
