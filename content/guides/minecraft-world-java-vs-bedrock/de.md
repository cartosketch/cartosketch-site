---
title: Eine World-ZIP in Minecraft Java Edition importieren
description: World V3 erstellt nur Spielstände für Java Edition 1.20.4. So findest du den Speicherordner, behebst Anzeigeprobleme und öffnest ältere Dateien.
category: Welt-Guide
date: '2026-07-15'
updated: '2026-12-29'
author: Jack Pan
ctaHref: /dash/worlds/new
coverImage: /content-examples/2026-12/world/lucerne.webp
---

## Minecraft Java Edition 1.20.4

Bewahre die ZIP als Sicherung auf. Existiert bereits ein Ordner `Cartosketch`, benenne den neuen um. Teste andere Spielversionen mit einer Kopie.

Entpacke den Ordner Cartosketch aus der ZIP-Datei in deinen saves-Ordner und öffne die Welt in Minecraft Java Edition 1.20.4. Statt des voreingestellten Kreativmodus kannst du vorab den Überlebens- oder Zuschauermodus wählen.

**Java:** Entpacke das ZIP. Kopiere den Weltordner, der direkt `level.dat` und `region/` enthält, in `saves` deiner aktiven Spielinstallation. Standardpfade sind `%appdata%\.minecraft\saves` unter Windows, `~/Library/Application Support/minecraft/saves` unter macOS und `~/.minecraft/saves` unter Linux. Andere Launcher können eigene Verzeichnisse nutzen. Öffne Singleplayer. Fehlt die Welt, prüfe, ob du versehentlich einen zusätzlichen äußeren Ordner kopiert hast.

## Bedrock / Luanti

**Import älterer Spielstände**

Diese Schritte gelten nur für bereits vorhandene Dateien. World V3 bietet diese beiden Exportformate nicht mehr an.

**Bedrock:** Öffne die heruntergeladene `.mcworld` unter Windows mit Minecraft. Auf Mobilgeräten nutze, soweit verfügbar, „Öffnen mit“ oder „Teilen“ im Dateimanager. Warte auf die Importbestätigung und prüfe die Weltenliste. Öffnet sich ein Archivprogramm, wähle Minecraft als App. Das Umbenennen eines Java-ZIP konvertiert nichts. Konsolen bieten diesen direkten Dateiimport nicht; eventuell ist ein Transfer über einen Realm nach Import auf einem unterstützten Windows-/Mobilgerät möglich. Konto-, Abo- und Plattformbedingungen gelten weiterhin.

**Luanti:** Installiere Mineclonia und entpacke den Download. Lege den Weltordner mit `world.mt` und `map.sqlite` in `worlds/` im Luanti-Benutzerdatenverzeichnis. Starte neu oder aktualisiere die Weltenliste. Bei Problemen prüfe Ordnerebenen, Datenpfad und die Mineclonia-Installation.

- [Aus einem realen Ort eine Minecraft-Welt erstellen](/guides/turn-any-location-into-a-minecraft-world)
- [Welche Größe passt zu deiner Minecraft-Welt?](/guides/choose-the-right-area-for-your-minecraft-world)
