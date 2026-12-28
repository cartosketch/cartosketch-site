---
title: "Ein 3D-Stadtmodell richtig lesen"
description: "Ziehen Sie vier Schieberegler, um zu sehen, welche Details von einer Karte stammen und welche der Künstler von der Skyline von Frankfurt bis zu den Türmen des Mailänder Doms ableitet."
category: "Beobachtungen"
date: '2026-12-14'
updated: '2026-12-26'
author: Jack Pan
readingTime: "3 Min. Lesezeit"
ctaHref: "/dash/dioramas/new"
aiDisclosure: "Diese frühen Diorama-Studien zeigen 3D-Modelle, die aus OpenStreetMap-Daten stammen. Ai fügte Dach-, Fassaden- und Straßendetails hinzu."
---

Bereit, einen zu machen? [Überprüfen Sie einen London Square, erstellen Sie ein Modell und laden Sie es herunter](/guides/create-a-3d-city-diorama).

Diese frühen Renderings zeigen, wie man das Modell liest. Versuchen Sie für Ihre eigene Szene 256 m für eine Straßenecke oder 512 m für die umgebenden Blöcke.

:::lead
Starten Sie auf dem Rasen außerhalb des Reichstags in Berlin. Ziehen Sie den Schieberegler von einem Ende zum anderen und folgen Sie einem diagonalen Pfad über das Gras. Die Verbindung bleibt, als die blassen Blöcke am Ende des Weges zu einem Gebäude mit einer Glaskuppel werden. Ziehen Sie sich diesmal wieder zurück und schauen Sie sich nur die Kuppel an.
:::

:::compare before="/content-examples/2026-12/diorama/berlin-base-1.jpg" after="/content-examples/2026-12/diorama/berlin-a-1.jpg" alt="Der Rasen, Wege, vier Ecktürme und zentraler Reichstag in Berlin" caption="Berlin, eine Nahansicht eines 512 m-Platzes. Beide Renderings teilen sich das gleiche Gebäudevolumen und die gleiche Kameraposition." beforeLabel="Basismodell" afterLabel="Mit Details"
:::

Wir haben ein Basismodell für jede von 12 Nachbarschaften erstellt und die Details für jeden Standort zweimal generiert. Die ersten drei Schieberegler zeigen, was die Details hinzufügen. Mit dem letzten können Sie die Unterschiede zwischen zwei Aufnahmen in derselben Kathedrale erkennen.

## 1. Finden Sie die Linien, die bleiben

In diesem weiten Blick auf Frankfurt finden Sie die Grünfläche im Vordergrund und die Straße, die sich schräg über den Block daneben schneidet. Folgen Sie den Gebäudeecken auf beiden Seiten dieser Straße. Stimmen sie immer noch, wenn die Fenster erscheinen?

:::compare before="/content-examples/2026-12/diorama/frankfurt-base-0.jpg" after="/content-examples/2026-12/diorama/frankfurt-a-0.jpg" alt="Diagonale Straßen, Rasen und Türme im Bankenviertel Frankfurt" caption="Frankfurt, ein 512 m-Platz. Beobachten Sie die Lücken zwischen den Türmen rechts und vergleichen Sie dann die Fensterbänder und die Dächer." beforeLabel="Basismodell" afterLabel="Mit Details"
:::

Wenn beide Ansichten übereinstimmen, hat der Detaillierungsschritt das Layout beibehalten. Das Basismodell kann immer noch Fehler enthalten. Von den 256 Bauvolumen fehlten 76 sowohl eine Höhe als auch eine Bodenzahl. Wir haben eine Standardhöhe von 8 m für diese Volumes verwendet. Das Überprüfen der Skyline gegen die reale Stadt erfordert eine separate Referenz.

### Können Sie eine geschätzte Höhe erkennen?

:::image src="/content-examples/2026-12/diorama/basel.png" alt="Rote Schrägdächer und zwei große Flachdächer entlang der Straßen einer Basel-Miniatur" caption="Basel, Schweiz. Die Gebietsprüfung für diese frühe 256 m-Studie schätzte 127 von 218 Gebäudehöhen, etwa 58%."
:::

Suchen Sie ein rotes Dach neben einem Flachdach. Welche Höhe stammt aus der Karte? Die Vorschau stellt beide gleich dar. Der Prozentsatz gilt für den gesamten Ausschnitt und sagt nichts über ein einzelnes Gebäude aus. Wenn die Höhe eines Turms wichtig ist, vergleichen Sie sie mit einem Foto, bevor Sie [den Ausschnitt festlegen](/guides/choose-a-diorama-area).

## 2. Suchen Sie nach den Details, die ein Wahrzeichen weggeben

Verstecke die farbige Seite des Pantheons in Rom. Können Sie es aus der runden Halle und der rechteckigen Veranda identifizieren, die vorsteht? Zeige langsam das Dach. Welches Detail lässt das Gebäude für Sie einrasten?

:::compare before="/content-examples/2026-12/diorama/rome-base-1.jpg" after="/content-examples/2026-12/diorama/rome-a-1.jpg" alt="Die kreisförmige Halle des Pantheons in Rom mit einer grauen Kuppel und einem dunklen Kreis an der Krone" caption="Rom, ein 256 m-Platz. Der dunkle Kreis markiert den Oculus. Diese Ansicht allein kann Ihnen nicht sagen, ob das Netz eine Öffnung durch das Dach hat." beforeLabel="Basismodell" afterLabel="Mit Details"
:::

Das Basismodell verwendet zugeordnete Fußabdrücke und verfügbare Höhendaten. AI nutzt dann nahe Gebäude, öffentliche Ortsnamen und lokale Dimensionen, um Dächer, Fassaden und Stadtmöbel zu entwerfen. Eine knackige Reihe von Fenstern kann überzeugend aussehen. Die Anzahl der Fenster und die Farbe des Steins müssen noch unabhängig überprüft werden.

## 3. Vergleichen Sie zwei Takes am selben Ort

Für den Mailänder Dom zeigen beide Seiten des Sliders ein vollständig dekoriertes Modell. Wir haben die gleichen Kartendaten und dieselben Anweisungen für zwei unabhängige Läufe verwendet. Versuchen Sie, die Türme entlang des Daches zu zählen, und schauen Sie sich die Blöcke nebenan an.

:::compare before="/content-examples/2026-12/diorama/milan-a-1.jpg" after="/content-examples/2026-12/diorama/milan-b-1.jpg" alt="Zwei Versionen des Mailänder Doms mit unterschiedlichen Turmspitzen, Dachdetails und Farben auf benachbarten Blöcken" caption="Mailand, ein 512 m-Platz. Die Kathedrale bleibt bestehen, während sich die Anzahl und Form der Türme ändern. Keine der beiden Versionen wurde gegen Messungen vor Ort überprüft." beforeLabel="Erster Lauf" afterLabel="Zweiter Lauf"
:::

Wenn Sie sich eine andere Miniatur ansehen, verfolgen Sie eine Straße, identifizieren Sie ein Wahrzeichen und wählen Sie ein Detail aus, dessen Quelle Sie wissen möchten. Für ein Reiseandenken kann die Skyline, an die Sie sich vom Platz erinnern, ausreichen. Überprüfen Sie für eine architektonische Rekonstruktion Höhen, Öffnungen und die Abmessungen einzelner Teile.

Map-Daten © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), verfügbar unter dem ODbL. Siehe [Mapzen Terrain Tile Credits](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) für Höhenquellen. Wir haben Bereiche mit Wasser auf einer ebenen Oberfläche vereinfacht.
