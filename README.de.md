# Active Pedal Profile Manager

Erstelle native SimPro-Profile für Bremse, Gas und Kupplung am **SIMAGIC P-Active**. Die englischsprachige Anwendung läuft lokal im Browser. Du brauchst weder eine Installation noch SimHub oder eine aktive Verbindung zum Pedal.

**[Version 1.0.2 herunterladen](https://github.com/siManthrop/Active-Pedal-Profile-Manager/releases/download/v1.0.2/Active-Pedal-Profile-Manager-v1.0.2.zip)** · [English guide](README.md) · [Prüfumfang](VALIDATION.md)

> [!IMPORTANT]
> **Speichere offene Änderungen in SimPro vor dem Import.** Im Test verwarf SimPro den ungespeicherten Arbeitsstand sogar beim Import einer inaktiven Kopie. Prüfe danach die aktive Pedalrolle. Bremsprofile verwenden die Ausgabe **Kraft**, auch wenn du bisher Position eingestellt hast.

## Erstes Profil erstellen

1. Entpacke die ZIP-Datei und öffne `Active-Pedal-Profile-Manager.html` in einem Desktop-Browser.
2. Wähle **Brake**, **Throttle** oder **Clutch** und anschließend die Fahrzeugklasse oder den Pedaltyp.
3. Prüfe Kraft und Weg für deinen Aufbau. Die Ruheposition X-Min reduziert den verfügbaren Arbeitsweg. Bei 60 mm Gesamthub und 25 % X-Min bleiben 45 mm.
4. Wähle **Export SimPro Profile**. Bei Gas und Kupplung gibt es vorher ein Bestätigungsfeld im Exportbereich. Die native Datei bleibt ohne Dateiendung. JSON und CSV dienen der Datenauswertung und dem Sichern von Einstellungen.
5. Sichere deine bisherigen Einstellungen. Importiere die Datei manuell in SimPro Manager und prüfe Rolle, Ausgangszuordnung, Grenzen, Kurve und Effekte vor der Aktivierung.

## Funktionen

- **Bremse** bietet 41 Klassen, automatische Acht-Punkt-Kurven, Kraftbegrenzung, Wegskalierung, ein optionales Modell zur G-Kompensation und sieben native Effektgruppen.
- **Gas und Kupplung** bieten jeweils vier Modelle. Die native Datei übernimmt die statische Druckkurve. Für die Kupplung lässt sich ein fester Schleifpunkteffekt aktivieren.
- **Effect library** enthält eigenständige Modellrechnungen für Frequenz und Stärke. Diese werden nicht automatisch auf die exportierten Profile übertragen.
- **Evidence & tests** enthält Quellen, Annahmen, zusammengefasste Beobachtungen und eine lokale CSV-Ansicht für Messdaten.

Über **Save / load my settings** kannst du die Eingaben für spätere Sitzungen sichern. Die App steuert das Pedal nicht an und aktiviert keine Profile.

## Prüfstand und Grenzen

Je eine mit dem Entwicklungsstand erzeugte Datei für Bremse, Gas und Kupplung wurde in SimPro 3.2.7.14152 als inaktive Kopie importiert und wieder exportiert. Die Firmware war V1.0.19. Version 1.0.2 reproduziert die drei Rückexporte offline bis auf die von SimPro neu vergebene Profilkennung. 157 weitere Dateitests stimmen bytegenau mit dem Vorgänger überein.

Die Fahrzeugziele enthalten Schätzwerte. Die Softwaregrenzen 180 kgf und 73,67 mm sind keine bestätigten Betriebsgrenzen für deinen Aufbau. Die mechanische Wirkung der Testprofile wurde nicht geprüft.

Bitte entferne persönliche Daten sowie Geräte- und Profilkennungen aus Fehlerberichten. Unabhängiges Community-Projekt von **siManthrop** ohne Verbindung zu SIMAGIC.

## Lizenzen und Quellen

- Für den eigenen Programmcode und die Softwareanleitung gilt die [MIT-Lizenz](LICENSE).
- Für die eigenen Prüfberichte, den Prüfplan und die Zusammenstellung aus sechs Bremsdurchläufen gilt [CC BY-SA 4.0 im beschriebenen Umfang](EVIDENCE-LICENSE.md).
- Weitere eingebettete Daten, digitalisierte Kurven und fremde Inhalte unterliegen eigenen Bedingungen. Die [Quellenhinweise](THIRD-PARTY-NOTICES.md) sind auch unter **Evidence & tests** in der HTML-Datei enthalten.

Ab Version 1.0.2 enthalten die Tabellen-CSV im Evidence-Bereich drei zusätzliche Spalten für Quelle, Urheberangabe und Nutzungsbedingungen. Die Formate für SimPro-Profile, Kurven-CSV und gespeicherte Einstellungen bleiben unverändert.
