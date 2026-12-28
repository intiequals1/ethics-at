# ethics.at

Statische, deutschsprachige Wissenswebsite für Ethik, verantwortungsvolle KI und Digitalen Humanismus. Die Website stellt Grundlagen, eine zugängliche Ethik-Karte, kuratierte Ressourcen, transparente Projektstände und eine nachvollziehbare Versionshistorie bereit.

## Lokale Vorschau

Die Website benötigt keinen Build-Schritt und keine Paketinstallation. Im Projektverzeichnis startet folgende Anweisung eine statische Vorschau auf Port 3000:

```bash
python3 -m http.server 3000 --directory public --bind 0.0.0.0
```

Die Seitenrouten stehen in `public/manus-routes.json`. Der veröffentlichte statische Output ist `public/`.

## Wichtige Inhalte

Die Startseite befindet sich in `public/index.html`. Die Ethik-Karte liegt unter `public/ethik-karte/`; ihre zugängliche Interaktion wird durch `public/assets/site.js` ergänzt, während die wesentlichen Inhalte bereits im HTML vorhanden bleiben. Inhalte zu Quellen, Digitalem Humanismus, Projekten, Ethik-Labor, KI-Transparenz, Historie und Impressum haben jeweils eigene statische Routen.

Suchmaschinen- und KI-Lesesysteme erhalten je indexierbarer Seite eindeutige Titel, Beschreibung, Canonical-URL, Open-Graph- und Twitter-Metadaten sowie JSON-LD. `public/sitemap.xml`, `public/robots.txt` und `public/llms.txt` bilden die öffentliche Inhaltslandkarte. Historische Rohaufnahmen und frühere Weiterleitungen sind absichtlich `noindex,follow`.

## Rechtliche Angaben und Datenschutz

`public/impressum/` bündelt die vorhandenen Angaben zum Diensteanbieter, Medieninhaber, Kontakt, Gewerbe, Firmenbuchstatus, Aufsichtsbehörde, Kammerzugehörigkeit, Rechtsvorschriften und zur Blattlinie. Die verwendeten GISA-Nummern stammen aus den bisherigen öffentlichen Anbieterangaben; GISA ist für nicht im Firmenbuch eingetragene Einzelunternehmen die maßgebliche authentische Quelle für die Gewerbedaten.

`public/datenschutz/` dokumentiert den aktuellen technischen Umfang: keine Kontaktformulare, keine Analytics, keine Drittanbieter-Embeds, keine Cookies und Auslieferung über GitHub Pages (GitHub, Inc., USA). Seit 16.11.2026 zeigt `public/assets/site.js` einen Datenschutzhinweis ohne Einwilligungsabfrage; er vermerkt nur sein Schließen im localStorage (`ethicsat.datenschutzhinweis.v1`). Änderungen und Gründe stehen in `CHANGELOG.md` und auf der Seite `/historie/`.

Bei Änderungen am Betrieb sind diese Angaben durch den Betreiber zu prüfen und in der Datenschutzerklärung nachzuziehen: Hosting-/CDN-Anbieter (derzeit GitHub Pages), Standort und Drittlandübermittlungen, Server-Logdaten sowie den Umsatzsteuerstatus. Bei neuen Analyse-, Karten-, Video-, Social- oder Formularfunktionen ist die Datenschutzprüfung einschließlich einer erforderlichen Einwilligung vor dem Einbau zu wiederholen.

Die Umsetzung ist keine individuelle Rechtsberatung. Maßgebliche Orientierung geben die [WKO-Hinweise zu ECG-Informationspflichten](https://www.wko.at/internetrecht/informationspflichten-nach-dem-e-commerce-gesetz--dem-unte), die [WKO-Übersicht zum Website-Impressum](https://www.wko.at/internetrecht/website-impressum), die [Datenschutzbehörde zu Cookies](https://dsb.gv.at/faqs/datenschutz-cookies), [Artikel 13 DSGVO](https://eur-lex.europa.eu/legal-content/DE-EN-PL/TXT/?uri=CELEX:32016R0679) und das [RIS](https://www.ris.bka.gv.at/).

## Geschützter Bereich (`/intern/`)

Das Repository ist öffentlich und GitHub Pages bietet keine Anmeldung. Der Inhalt wird deshalb lokal verschlüsselt (AES-256-GCM, Schlüssel per PBKDF2 aus der Passphrase) und erst im Browser entschlüsselt. Solange `public/intern/inhalt.json` leer ist, meldet die Seite, dass kein Inhalt hinterlegt ist.

```bash
mkdir -p intern-klartext && cp scripts/vorlagen/intern-inhalt.html intern-klartext/inhalt.html
# Text bearbeiten, dann verschlüsseln (Node.js ab Version 22):
node scripts/geschuetzter_bereich.mjs verschluesseln intern-klartext/inhalt.html
python3 scripts/sync_github_pages_root.py
```

- Passphrase: mindestens 20 Zeichen, am besten sechs zufällige Wörter. Im Passwortmanager aufbewahren, getrennt vom Link weitergeben, nie committen. Ohne sie ist der Inhalt nicht wiederherstellbar.
- `entschluesseln <neue Datei>` holt den Klartext zum Bearbeiten zurück. `intern-klartext/` ist von Git ausgeschlossen.
- Grenzen: Die verschlüsselte Datei kann jeder herunterladen und offline Passphrasen probieren. Eine neue Passphrase sperrt ältere Fassungen in der Git-Historie nicht. Personenbezogene Daten, Zugangsdaten und Geschäftsgeheimnisse gehören nicht hinein.
- Test: `node --test scripts/geschuetzter_bereich.test.mjs`

## Repository und Veröffentlichung

Das kanonische Repository ist `intiequals1/ethics-at`. Die Entwicklungs- und Manus-Auslieferungsquelle bleibt `public/`. GitHub Pages ist derzeit auf `main` mit dem Repository-Wurzelverzeichnis eingestellt; deshalb spiegelt `scripts/sync_github_pages_root.py` ausschließlich die statischen Dateien aus `public/` in die Root-Auslieferung. Das Skript wird nach jeder Änderung unter `public/` ausgeführt und sein Ergebnis gemeinsam committed.

```bash
python3 scripts/sync_github_pages_root.py
```

`.nojekyll` stellt sicher, dass GitHub Pages die statischen Dateien unverändert ausliefert. Die Datei `CNAME` dokumentiert die gewünschte Domain; die Domain selbst bleibt in den GitHub-Pages-Einstellungen hinterlegt. Nach DNS-Änderungen kann die TLS-Ausstellung bis zu 24 Stunden dauern. Änderungen erfolgen auf `main`, werden nach einem statischen Routen- und Metadatencheck committed und auf das Repository gepusht. Der aktuelle Arbeitsbaum sollte vor einer Änderung mit `git pull --ff-only origin main` aktualisiert werden, sofern er sauber ist.
