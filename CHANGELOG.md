# Änderungsprotokoll

Die öffentliche Fassung dieser Einträge steht auf der Seite `/historie/`.

## 2026-12-29 – E-Mail-Anbieter in der Datenschutzerklärung (KI-unterstützt, Claude)

### Was geändert wurde

- `public/datenschutz/`: mailbox.org als Anbieter des E-Mail-Postfachs genannt, Stand 29. Dezember 2026. `sitemap.xml` und Root-Auslieferung nachgezogen.

### Warum

- Die Datenschutz-Grundverordnung verlangt, die Empfänger personenbezogener Daten zu nennen (Art. 13 Abs. 1 lit. e).

## 2026-12-28 – Rechtsangaben nach österreichischem Recht, geschützter Bereich (KI-unterstützt, Claude)

### Was geändert wurde

- `public/impressum/`: Bezug auf § 5 ECG und § 25 MedienG, Unternehmensgegenstand, Umsatzsteuerstatus, grundlegende Richtung, KI-Unterstützung und Links zu anderen Websites. Die Überschrift „Verantwortlich für den Inhalt“ ist entfallen; § 25 MedienG verlangt die Angabe des Medieninhabers, die oben steht.
- `public/datenschutz/`: Abschnitte zu Kontaktaufnahme und geschütztem Bereich, Artikelangabe zu den Betroffenenrechten.
- `public/transparenz/`: Einordnung nach Art. 50 der KI-Verordnung.
- `public/start/`: Impressum und Datenschutz auf den vier Weiterleitungsseiten verlinkt.
- `public/intern/`, `public/assets/intern.mjs`, `scripts/geschuetzter_bereich.mjs` mit Test: geschützter Bereich, Bedienung im README. Noch ohne Inhalt.
- `llms.txt`, `sitemap.xml`, `manus-routes.json`, `/historie/`, `README.md`, `TODO.md` nachgezogen, Root-Auslieferung synchronisiert.

### Warum

- Der Betreiber möchte ethics.at rechtskonform gestalten und Entwürfe getrennt vom öffentlichen Teil bereitstellen.
- GitHub Pages kennt keine Anmeldung und das Repository ist öffentlich. Deshalb wird der Inhalt vor dem Veröffentlichen verschlüsselt, statt ihn nur hinter einer Eingabemaske zu verstecken.
- Keine Rechtsberatung.

## 2026-11-16 – Hinweis „im Aufbau“

### Was geändert wurde

- Alle Seiten unter `public/` (Weiterleitungsseiten ausgenommen), Root-Auslieferung synchronisiert: Unter der Kopfzeile steht auf jeder Seite der Hinweis „Diese Website ist noch im Aufbau. Inhalte und Funktionen werden laufend ergänzt und verbessert.“, gleichlautend mit dangulea.at. Stile in `public/assets/site.css`.

### Warum

- Auf Wunsch des Betreibers tragen alle eigenen Websites denselben Hinweis zum Entwicklungsstand. Das macht sichtbar, dass Inhalte und Funktionen sich noch ändern.

## 2026-11-16 – Datenschutzerklärung an den Live-Betrieb angepasst, Datenschutzhinweis

### Was geändert wurde

- `public/datenschutz/`:
  - „Technische Auslieferung und Serverprotokolle“ nennt jetzt GitHub Pages (GitHub, Inc., USA), die Rechtsgrundlage, die Übermittlung in die USA auf Grundlage des EU-US Data Privacy Framework und einen Link zur Datenschutzerklärung von GitHub. Die Formulierung, Hoster und Löschfristen müssten „vor der produktiven Domainumschaltung“ ergänzt werden und die Erklärung sei ein „Entwicklungsstand“, wurde entfernt.
  - „Cookies, Tracking und externe Einbindungen“ beschreibt den geprüften Live-Zustand: keine Cookies, kein Tracking, keine Drittinhalte, keine externen Schriftarten. Der Satz „kein Cookie-Banner vorgesehen“ ist entfallen, weil es jetzt einen Hinweis gibt.
  - Neuer Abschnitt „Datenschutzhinweis“: Zweck, Schlüssel, Speicherdauer, Rechtsgrundlage § 165 Abs. 3 TKG 2021.
  - Stand 16. November 2026, `dateModified` im JSON-LD angepasst.
- `public/impressum/`: überholter Satz zum späteren Abgleich der Hosting-Angaben entfernt, Stand 16. November 2026.
- `public/assets/site.js`, `public/assets/site.css`: Datenschutzhinweis am unteren Rand, ohne Einwilligungsabfrage. „Verstanden“ speichert im localStorage `ethicsat.datenschutzhinweis.v1` = `geschlossen`.
- `public/historie/`: öffentlicher Eintrag zum 16.11.2026.
- Root-Auslieferung mit `scripts/sync_github_pages_root.py` synchronisiert.
- `README.md`, `TODO.md`: Stand nachgetragen.

### Warum

- Am 16.11.2026 wurden alle eigenen Websites live geprüft (Cookies, Browser-Speicher, angefragte Hosts). Anlass war, dass dangulea.at Schriftarten bis dahin von Google-Servern geladen hatte.
- Technisch war ethics.at sauber: nur Anfragen an ethics.at, keine Cookies, kein Browser-Speicher, keine Drittinhalte.
- Die Datenschutzerklärung bezeichnete sich aber selbst als Entwicklungsstand und ließ den Hosting-Anbieter offen, obwohl die Seite öffentlich über GitHub Pages ausgeliefert wird (Antwort-Header `server: GitHub.com`). Art. 13 DSGVO verlangt, Empfänger und Drittlandübermittlungen zu nennen. Eine Erklärung, die sich selbst für unvollständig erklärt, erfüllt das im laufenden Betrieb nicht.
- Der Datenschutzhinweis wurde auf Wunsch des Betreibers für alle eigenen Seiten einheitlich eingeführt. Eine Einwilligung wird bewusst nicht abgefragt, weil die Seite nichts einsetzt, das eine erfordert. Das Merken des Schließens ist in der Datenschutzerklärung offengelegt.
- Die Historie-Seite sagt zu, Funktionsänderungen dort mit Datum zu ergänzen; deshalb steht die Änderung auch öffentlich unter `/historie/`.

## 2026-11-16 – Verweis auf die ePrivacy-Richtlinie

### Was geändert wurde

- Datenschutzerklärung, Abschnitt „Datenschutzhinweis“: Neben § 165 Abs. 3 TKG 2021 steht jetzt auch die zugrunde liegende EU-Norm, Art. 5 Abs. 3 der ePrivacy-Richtlinie 2002/58/EG.

### Warum

- Auf Hinweis des Betreibers. § 165 Abs. 3 TKG 2021 setzt die Vorgabe der ePrivacy-Richtlinie für das Speichern von Informationen im Endgerät in österreichisches Recht um. Der Doppelverweis macht für Leserinnen und Leser außerhalb Österreichs nachvollziehbar, auf welcher Regel die einwilligungsfreie Speicherung beruht.
