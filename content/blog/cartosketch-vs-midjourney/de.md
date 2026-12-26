---
title: 'Cartosketch vs. Midjourney für Karten- und Routenkunst: Ein ehrlicher Vergleich'
description: Midjourney ist der populärste KI-Bildgenerator — aber kann er das echte
  Layout deiner Stadt oder deine Marathon-Route abbilden? Ein direkter Blick darauf,
  wie beide Tools mit Karten und GPS-Routen umgehen.
category: Vergleich
date: '2026-05-05'
author: Jack Pan
readingTime: 7 Min. Lesezeit
ctaHref: "/dash/maps/new"
---

:::lead
Midjourney ist der KI-Bildgenerator, den man am leichtesten bewundert und am schwersten kontrolliert. Drei Worte und eine Stimmung reichen für eine wunderschön gemalte Stadt — aber bitte ihn, deine echte Nachbarschaft oder den exakten Verlauf deines Marathons zu zeichnen, und die Nähte werden sichtbar. Dieser Beitrag vergleicht Cartosketch und Midjourney bei genau der Sache, die KI-Bildtools selten richtig hinkriegen: echte Geografie.
:::

:::summary title="Kurzfassung"
- Midjourney erzeugt stilvolle Bilder aus Text-Prompts; das Tool kennt keine echte Kartenansicht und keine GPX-Datei.
- Cartosketch startet von einer echten Mapbox-Leinwand (für Orte) oder einer echten GPX-Spur (für Routen) und stilisiert sie um — Straßen, Küsten und Streckenverlauf bleiben präzise.
- Midjourney für erdachte Szenen und Konzeptkunst. Cartosketch, wenn der Ort der echte Ort sein muss.
:::

## Wo Midjourney gewinnt

Midjourneys Stärke ist die offene Vorstellungskraft. Eine fiktive Stadt, eine traumhafte Landschaft, ein stimmungsvolles Konzeptbild für eine Präsentation, ein Albumcover — kaum zu schlagen. Das Modell hat ein ungewöhnlich gutes Gespür für Licht, Komposition und malerische Textur, und die Iteration vom Prompt zum Bild ist schnell. Für alles, was keinen realen Ort auf einer Karte treffen muss, ist diese Flexibilität ein echter Vorteil.

## Wo es bei Karten zerbricht

Sobald der Ort echt sein muss, stößt Midjourney auf ein strukturelles Problem: Es gibt keine Karte. Ein Prompt wie „watercolor map of Central Park, top-down“ liefert etwas, das wie ein Park gelesen wird — Bäume, Wege, ein Teich —, aber das Wegenetz ist erfunden. Die Bethesda Terrace steht nicht dort, wo sie tatsächlich ist. Das Reservoir hat womöglich die falsche Form. Bildreferenzen (--cref / --sref) beeinflussen den Look, nicht das Layout. Es gibt kein Pendant, das Modell an eine echte kartografische Grundlage zu binden.

Cartosketch geht den umgekehrten Weg. Ausgangspunkt ist eine Mapbox-Leinwand, die du selbst einrahmst — Standard oder Satellit, mit Zoom, Ausrichtung und Neigung —, und diese Leinwand wird als geometrische Basis erfasst und an das Modell geschickt. Die KI stilisiert das, was bereits da ist; sie erfindet die Straßen nicht. Der Vergleich unten zeigt die echte Mapbox-Aufnahme neben dem generierten Werk für denselben Ausschnitt des Central Park.

:::compare before="/examples/map/styles/oil-painting-central-park-input.png" after="/examples/map/styles/oil-painting-central-park-sketch.jpg" alt="Central Park, New York im Ölgemälde-Stil" caption="Central Park, New York — die Mapbox-Aufnahme links ist die geometrische Wahrheit; nur der Look ändert sich." beforeLabel="Mapbox"
:::

## Und bei GPS-Routen

Routen sind für prompt-getriebene Tools noch härter. Eine Marathonstrecke ist eine ganz bestimmte Polylinie — jede Kurve, jede Schleife, jeder Out-and-back —, und es gibt keinen Weg, eine GPX-Datei an Midjourney zu übergeben. Bestenfalls beschreibst du sie in Worten („eine Marathonroute durch die Innenstadt von Boston, Vogelperspektive, Comic-Stil“) und akzeptierst, dass das entstehende Gekritzel nichts mit dem Lauf zu tun hat, den du tatsächlich gemacht hast.

Cartosketch verarbeitet die GPX direkt. Der Browser parst sie, zeichnet die echte Spur auf eine Mapbox-Leinwand, und diese Leinwand — mit Route, Distanz und Höhenmetern bereits angelegt — ist es, was die KI restyled. Die Linie an der Wand ist die Linie, die du gelaufen bist.

:::compare before="/examples/route/marathon/input/comic-boston-marathon.png" after="/examples/route/marathon/sketch/comic-boston-marathon.jpg" alt="Boston-Marathon-Route im Comic-Stil" caption="Boston-Marathon — die exakte GPX-Spur, im Comic-Stil neu gezeichnet. Die Routengeometrie ist real, nicht erfunden." beforeLabel="GPX on Mapbox"
:::

## Scorecard: Dimension für Dimension

Die beiden Tools gewinnen auf unterschiedlichen Achsen — Cartosketch bei echter Geografie und Workflow, Midjourney bei offener Bildqualität. Hier die ehrliche Bilanz.

:::matrix left="Cartosketch" right="Midjourney"
## Echte Geografie
- Echtes Straßen- & Küstenlayout bleibt erhalten | yes | no
- GPS-Routen-Import (GPX / FIT) | yes | no
- Routen-Statistik-Overlay (Distanz, Höhe, Zeit) | yes | no
## Bildqualität & Kreativität
- Offener kreativer Spielraum | limited | yes
- Malerischer Fotorealismus & Textur | limited | yes
- Kuratierte, auf Kartenlesbarkeit abgestimmte Stile | yes | limited
## Ausgabe, Druck & Kosten
- 2K-Ausgabeauflösung | yes | yes
- Keine Gebühren pro Bild | yes | yes
- Kommerzielle Nutzung in bezahlten Plänen enthalten | yes | limited
- Flache Lernkurve (kein Prompt-Handwerk) | yes | no
:::

## Wann welches Tool

:::callout title="Eine einfache Regel"
Soll das Bild von einem echten Ort sein — deiner Stadt, deiner Route, einem Hochzeitsort, einer Ziellinie —, dann Cartosketch. Soll das Bild nur einen Ort heraufbeschwören, ohne dass er existieren muss, dann Midjourney. Sie sind keine echten Wettbewerber; sie lösen unterschiedliche Probleme.
:::

## Wie Cartosketch das löst

1. Für einen Ort: Öffne Neue Karte, suche den Ort, rahme ihn in Standard oder Satellit ein.
2. Für eine Route: Öffne Neue Route und ziehe eine GPX- oder FIT-Datei hinein (Strava, Garmin oder offizielle Streckendatei).
3. Wähle einen der kuratierten Stile — Aquarell, Comic, Tuschmalerei, Ligne Claire, Blueprint und mehr.
4. Generieren. Die echte Geografie wird durch die Leinwand-Erfassung fixiert; die KI restyled, was bereits da ist.
5. Bis 2K herunterladen und drucken. Kommerzielle Nutzung ist in jedem bezahlten Plan enthalten.

## Häufige Fragen

:::faq
### Kann Midjourney eine echte Stadtkarte zeichnen, wenn ich präzise prompt?
Es kann ein Bild liefern, das sich wie diese Stadt liest, mit erkennbaren Sehenswürdigkeiten in etwa an der richtigen Stelle. Das tatsächliche Straßennetz reproduziert es nicht — im Modell gibt es keine kartengestützte Konditionierung. Cartosketch fixiert das Layout durch eine echte Mapbox-Aufnahme als Eingabe.

### Kann ich Midjourney eine GPX-Datei geben?
Nein. Midjourney akzeptiert Text-Prompts und Bildreferenzen; GPX oder FIT kennt es nicht. Cartosketch liest beide nativ und zeichnet die echte Spur auf eine Karte, bevor restyled wird.

### Welches Tool eignet sich besser für Wandkunst?
Kommt darauf an, was an die Wand soll. Ein echter Ort — deine Nachbarschaft, dein Rennen, eine Hochzeitsküste — ist die Domäne von Cartosketch. Eine rein imaginäre Szene ist die Domäne von Midjourney.

### Nutzt Cartosketch wirklich ein eigenes Modell?
Cartosketch läuft im Hintergrund auf Gemini, aber der Wert liegt in der Pipeline drumherum: Mapbox-Erfassung, GPX-Rendering, kuratierte Stilbibliothek, Wasserzeichen und druckfähige 2K-Ausgabe. Reiner Modellzugriff allein gibt dir nichts davon.
:::
