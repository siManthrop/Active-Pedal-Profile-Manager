# Active Pedal Profile Manager

Erstelle native SimPro-Profile für Bremse, Gas und Kupplung am **SIMAGIC P-Active**. Die englischsprachige Anwendung läuft lokal im Browser. Du brauchst weder eine Installation noch SimHub oder eine aktive Verbindung zum Pedal. **Check for updates** fragt bei GitHub nach der neuesten Version, auf Klick oder, wenn du es einschaltest, bei jedem Öffnen.

**[Neueste Version herunterladen](https://github.com/siManthrop/Active-Pedal-Profile-Manager/releases/latest)** · [English guide](README.md) · [Prüfumfang](VALIDATION.md)

> [!IMPORTANT]
> **Speichere offene Änderungen in SimPro vor dem Import.** Im Test verwarf SimPro den ungespeicherten Arbeitsstand sogar beim Import einer inaktiven Kopie. Prüfe danach die aktive Pedalrolle. Bremsprofile verwenden die Ausgabe **Kraft**, auch wenn du bisher Position eingestellt hast.

## Erstes Profil erstellen

1. Entpacke die ZIP-Datei und öffne `Active-Pedal-Profile-Manager.html` in einem Desktop-Browser.
2. Wähle **Brake**, **Throttle** oder **Clutch** und anschließend die Fahrzeugklasse oder den Pedaltyp.
3. Gib Gesamthub und **X-Min** in Millimetern ein. Bei 60 mm Hub und 15 mm X-Min bleiben höchstens 45 mm Arbeitsweg. X-Max ergibt sich aus X-Min plus Arbeitsweg. Änderst du den Hub, bleibt X-Min in Millimetern erhalten. Ein leerer, negativer oder zu großer Wert sperrt den Export.
4. Prüfe den Namensvorschlag oder gib einen eigenen Namen ein. Das Datum ist optional. Wähle **Export SimPro Profile** und prüfe Rolle, Kraft, Weg, X-Min, X-Max und Warnhinweise. **Download profile** speichert die geprüfte Datei ohne Endung. **Cancel** oder Escape schließt den Dialog ohne Download.
5. Sichere deine bisherigen Einstellungen. Importiere die Datei manuell in SimPro Manager und prüfe Rolle, Ausgangszuordnung, Grenzen, Kurve und Effekte vor der Aktivierung.

Auf großen Bildschirmen steht das Diagramm links, die Einstellungen stehen rechts. Auf kleinen Bildschirmen folgen die Bereiche untereinander. Siehe [Änderungen](CHANGELOG.md).

## Funktionen

- **Bremse** bietet 41 Klassen, automatische Acht-Punkt-Kurven, Kraftbegrenzung, Wegskalierung, ein optionales Modell zur G-Kompensation und sieben native Effektgruppen.
- **Gas und Kupplung** bieten jeweils vier Modelle. Die native Datei übernimmt die statische Druckkurve. Für die Kupplung lässt sich ein fester Schleifpunkteffekt aktivieren.
- **Effect library** enthält eigenständige Modellrechnungen für Frequenz und Stärke. Diese werden nicht automatisch auf die exportierten Profile übertragen.
- **Evidence & tests** enthält Quellen, Annahmen, einen Prüfplan und eine lokale CSV-Ansicht für Messdaten.

Über **Save / load my settings** kannst du die Eingaben für spätere Sitzungen sichern. Das bisherige JSON-Format speichert X-Min weiterhin in Prozent. Beim Laden rechnet die App den Wert wieder in Millimeter um. Die App steuert das Pedal nicht an und aktiviert keine Profile.

Erscheint bei der G-Kompensation **STOP**, würde die Kraft in einem Teil der Kurve wieder abnehmen. Prüfe unter **Advanced · G-force compensation** Masse und Exponent oder schalte die Kompensation aus. Das kann bei F1 2010-2025 mit den Standardwerten auftreten.

## Hysterese, Dämpfung und Deadzone

> **Umstieg von 1.0.3 oder älter?** Exportiere deine Bremsprofile neu. Ältere Bremsdateien enthalten eine versteckte Deadzone von 15 % von Y-Max.

**Mechanical** enthält auf der Bremsseite Dämpfung, Reibung und Endanschläge, benannt wie in SimPro. Die Prozentwerte gibst du direkt ein. Sie starten beim Klassenwert, und **Reset to …** neben dem Feld stellt ihn wieder her. Der Abschnitt zeigt auch den geschätzten Kraftunterschied zwischen Treten und Lösen. Das Diagramm zeichnet ihn als Schleife. Gib unter **Calculate friction from a target force** eine Zielbreite in kgf ein und wähle **Set friction from target**, um die Friction-Werte zu setzen. **Release only** lässt die Tretkraft auf der exportierten Kurve. Press Friction kommt zu Y-Max hinzu. Die Seite zeigt, um wie viel schwerer das Treten dadurch wird. Mit **Include press friction in Y-Max** wird Y-Max im Export so weit gesenkt, dass der volle Weg die gewünschte Kraft braucht. 100 % Bremsausgabe brauchen dann etwas weniger Kraft. Die Option ist standardmäßig aus.

Die Dämpfung funktioniert genauso: Die Seite zeigt den Widerstand beim Treten und Lösen bei einer wählbaren Pedalgeschwindigkeit. **Set damping from targets** rechnet Zielkräfte in Damping-Werte um. Werte bis etwa 5 fühlen sich an wie 0. Ein Schritt wirkt bei höherem Y-Max stärker. Der Tab **Explanations** erklärt ABS, Friction und Damping mit Beispieldiagrammen.

**Output deadzone** legt fest, ab welcher Kraft die Bremsausgabe beginnt, in kgf. Der Standardwert ist 2,7 kgf. Die Datei speichert ganze Prozent von Y-Max, deshalb zeigt die Seite die gerundete Kraft und den leeren Weg bis zum Beginn der Bremswirkung. Das Diagramm zeichnet Treten und Lösen als eigene Kurven und markiert den Bereich ohne Bremsausgabe.

**Effect influence** ganz oben auf der Bremsseite zeigt, wie stark ABS das Bremssignal schwanken lässt und wie viel Kraft Press Friction hinzufügt. Der ABS-Wert steht dort auch, wenn ABS aus ist. Einzelheiten stehen im Tab **Explanations**. Alle Pedalmessungen liefen mit einer P-Active-Bremse, Firmware **V1.0.19** und SimPro 3.2.7.14152. Andere Firmware-Versionen können sich anders verhalten. 10–15 ist ein guter Startwert.

Ein Friction-Schritt ändert die Kraft um etwa 0,8 % von Y-Max. Das Modell beruht auf Aufnahmen an einem Bremspedal bei 35, 64, 90 und 101 kgf Maximalkraft. Werte außerhalb dieses Bereichs sind hochgerechnet. Gas und Kupplung sind nicht geprüft.

## Prüfstand und Grenzen

Je eine mit dem Entwicklungsstand erzeugte Datei für Bremse, Gas und Kupplung wurde in SimPro 3.2.7.14152 als inaktive Kopie importiert und wieder exportiert. Die Firmware war V1.0.19. Version 1.0.3 reproduzierte die drei Rückexporte offline bis auf die von SimPro neu vergebene Profilkennung. Version 1.1.1 erzeugt in allen 157 Dateitests dieselben Bytes wie 1.0.3, abgesehen von der Ausgangszuordnung der Bremsdateien. Für diese Version wurden der Import eines Bremsprofils in SimPro und das Gefühl am Pedal von Hand geprüft.

Die Fahrzeugziele enthalten Schätzwerte. Die Softwaregrenzen 180 kgf und 73,67 mm sind keine bestätigten Betriebsgrenzen für deinen Aufbau. Die mechanische Wirkung der Testprofile wurde nicht geprüft.

Bitte entferne persönliche Daten sowie Geräte- und Profilkennungen aus Fehlerberichten. Unabhängiges Community-Projekt von **siManthrop** ohne Verbindung zu SIMAGIC.

## Lizenzen und Quellen

- Für den eigenen Programmcode und die Softwareanleitung gilt die [MIT-Lizenz](LICENSE).
- Für den eigenen Prüfbericht, die aufgeführten Prüfhinweise und den Prüfplan gilt [CC BY-SA 4.0 im beschriebenen Umfang](EVIDENCE-LICENSE.md).
- Weitere eingebettete Daten, digitalisierte Kurven und fremde Inhalte unterliegen eigenen Bedingungen. Die [Quellenhinweise](THIRD-PARTY-NOTICES.md) sind auch unter **Evidence & tests** in der HTML-Datei enthalten.

Die Tabellen-CSV im Evidence-Bereich enthalten weiterhin drei zusätzliche Spalten für Quelle, Urheberangabe und Nutzungsbedingungen. Die Formate für SimPro-Profile, Kurven-CSV und gespeicherte Einstellungen bleiben unverändert.
