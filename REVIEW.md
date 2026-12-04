# Review vor dem Push

Diese Anleitung gilt für jede Review vor einem Push. Sie prüft den Code des aktuellen Branches, vergleicht ihn mit dem zugehörigen GitHub-Issue und achtet besonders auf die Akzeptanzkriterien.

Aufruf zum Beispiel: "Mach die Review nach REVIEW.md."

## Grundregeln

- **Nur lesen und melden.** Während der Review keine Dateien ändern, nichts committen, nichts pushen. Änderungen erst nach ausdrücklichem Wunsch von Robert. (Regel aus `CLAUDE.md`)
- **Sensible Daten nicht lesen.**
  - `server/.env` und alle anderen `.env*`-Dateien nicht öffnen. Ausnahme: `server/.env.example`, sie enthält nur Platzhalter.
  - Nie `cat`, `Read`, `grep` oder ähnliches auf `.env` anwenden, auch nicht für "nur die Namen".
  - Tauchen Zugangsdaten im Diff auf (Token, Passwort, Verbindungs-URL mit Benutzer und Passwort, `Client Secret`), als **Fund melden**, aber den Wert **nicht** in die Ausgabe schreiben.
- **Nichts behaupten, was nicht geprüft wurde.** Jede Aussage braucht einen Beleg: Datei und Zeile, Befehlsausgabe oder ein Issue-Text. Was nur im Browser zu sehen ist, als "nicht prüfbar" markieren.
- **Antworten auf Deutsch, einfach, mit kurzer Erklärung** (siehe `CLAUDE.md`).

## Ablauf

### 1. Branch und Issue bestimmen

```bash
git branch --show-current          # z. B. issue/5/github-login
git status --short
git log --oneline main..HEAD       # Commits dieses Branches
git diff --stat main...HEAD        # geänderte Dateien
```

- Die Issue-Nummer steht im Branch-Namen: `issue/<nr>/<kurzname>`.
- Hat der Branch kein solches Muster, nachfragen, welches Issue gemeint ist.
- Nicht committete Änderungen separat erwähnen (`git status`). Sie gehen sonst nicht in den Push.

### 2. Issue lesen

```bash
gh issue view <nr> --json number,title,state,body
```

Aus dem Text herausziehen:

- **Akzeptanzkriterien** (Checkboxen unter "Akzeptanzkriterien")
- **Aufgaben** (Backend, Frontend, Einrichtung)
- **"Das kannst du zeigen"**

Das Issue nicht ändern. Auch Häkchen nicht setzen. (Regel aus `CLAUDE.md`)

### 3. Code lesen

- Den Diff des Branches lesen: `git diff main...HEAD`.
- Geänderte Dateien **vollständig** lesen, nicht nur den Diff, damit der Zusammenhang klar ist.
- Platzhalter-Dateien (nur ein Kommentar) erwähnen, wenn das Issue sie verlangt, sie aber noch leer sind.

### 4. Akzeptanzkriterien einzeln prüfen

Für **jedes** Kriterium und jede Aufgabe im Issue ein Urteil mit Beleg abgeben:

| Urteil | Bedeutung |
|---|---|
| ✅ Erfüllt | Im Code belegt (Datei und Zeile nennen). |
| ⚠️ Teilweise | Zum Teil umgesetzt. Genau sagen, was fehlt. |
| ❌ Fehlt | Nicht im Code gefunden. |
| 👁️ Nur manuell prüfbar | Zeigt sich erst im Browser, zum Beispiel "Name und Avatar erscheinen". Robert soll es testen. Dazu den Testschritt nennen. |

Hinweise:

- Ein Kriterium ist nur ✅, wenn der Code es **wirklich** erfüllt, nicht wenn eine Datei nur vorhanden ist.
- Prüfe Randfälle der Kriterien: Was passiert, wenn man nicht eingeloggt ist, wenn die Liste leer ist, wenn die ID ungültig ist, wenn der Server einen Fehler liefert?
- Prüfe auch den Punkt **"Das kannst du zeigen"**: Könnte Robert das mit dem aktuellen Stand wirklich vorführen?
- Prüfe, ob etwas gebaut wurde, das **nicht** im Issue steht (Umfang größer als das Ticket).

### 5. Projektregeln prüfen

Aus `CLAUDE.md`. Jeder Verstoß ist ein Fund:

**Server**
- Eigene Imports enden auf `.js` (wegen `NodeNext`).
- Jede `/api`-Route außer `/api/health` benutzt `requireAuth`.
- Jede Datenbankabfrage filtert mit `userId: req.user._id`. Besonders bei `GET /:id`, `PUT /:id` und `DELETE /:id`: erst prüfen, ob der Datensatz dem User gehört, sonst 404.
- Keine Geheimnisse im Code. Konfiguration über `process.env`.

**Client**
- Bei jedem `fetch` wird `response.ok` geprüft, bevor `response.json()` gelesen wird.
- `async/await` statt `.then`-Ketten.
- Lade-, Fehler- und Leerzustand sind behandelt.

**Allgemein**
- Sprechende Namen, einfacher Code, kurze deutsche Kommentare.
- Eine Aussage der **README** (Routen, Ordnernamen, Tech-Stack, Umgebungsvariablen) passt noch zum Code. Geändert wird sie nur auf Wunsch.
- Neue Umgebungsvariablen stehen in `server/.env.example`, **ohne** Werte.
- Neue Pakete stehen in der richtigen `package.json`.

### 6. Qualität und Sicherheit

- **Fehler und Randfälle:** nicht abgefangene Fehler in `async`-Funktionen, fehlende `await`, unbenutzter Code, Endlosschleifen in `useEffect` (fehlendes Dependency-Array).
- **Eingaben prüfen:** Werte aus `req.body`, `req.params`, `req.query` werden nicht ungeprüft in Abfragen oder Datenbank geschrieben. Zahlen sind Zahlen, ungültige IDs führen zu 400 oder 404 statt 500.
- **Datenschutz:** Ein User kann nie Daten eines anderen lesen, ändern oder löschen.
- **Session und Login** (ab Ticket #5): Cookie mit `httpOnly` und `sameSite`, in Produktion `secure`, Session-Secret aus der Umgebung, Weiterleitung nach dem Login über `CLIENT_URL`.
- **Antworten:** Fehler enthalten keine Stacktraces. Statuscodes passen (400, 401, 404, 500).
- **Abhängigkeiten:** Neue Pakete sind nötig und nicht doppelt.
- **Duplikate:** Gleicher Code an mehreren Stellen, der besser in eine Funktion gehört.

### 7. Automatische Prüfungen ausführen

Aus dem Projektordner, jeweils den Exit-Code und die Ausgabe melden:

```bash
cd client && npx tsc -b && npm run lint
cd ../server && npx tsc --noEmit
```

- Schlägt etwas fehl, die genaue Meldung angeben.
- Gibt es Tests (`npm test`), sie ausführen. Sonst vermerken: "Keine Tests vorhanden."
- Die Server-App **nicht** starten, wenn dafür die echte `.env` nötig ist. Den Browser-Test macht Robert.

### 8. SonarQube und Coverage

- Sind die Ergebnisse von SonarCloud für den Pull Request abrufbar, die fehlgeschlagenen Bedingungen und Meldungen nennen.
- Vor dem ersten Push gibt es für den neuen Branch noch kein Ergebnis. Dann nur vermerken, welche Meldungen wahrscheinlich kommen, zum Beispiel Express ohne `app.disable("x-powered-by")`, und dass die Coverage ohne Tests bei 0 % liegt.

## Ausgabeformat

Die Review wird im Chat ausgegeben, nicht als Datei, außer Robert verlangt es.

```
# Review: <Branch> (Issue #<nr> – <Titel>)

## Urteil
<Bereit zum Push / Bereit nach Korrekturen / Nicht bereit> – ein Satz Begründung.

## Akzeptanzkriterien
| # | Kriterium | Urteil | Beleg |
|---|-----------|--------|-------|

## Aufgaben aus dem Issue
(gleiche Tabelle für Backend, Frontend und Einrichtung)

## Funde
### Muss vor dem Push behoben werden
1. `datei:zeile` – Problem, Folge, Lösungsvorschlag mit kurzem Codebeispiel.
### Sollte behoben werden
### Kleinigkeiten

## Automatische Prüfungen
| Prüfung | Ergebnis |

## Das musst du selbst im Browser testen
1. Schritt für Schritt, was Robert klicken soll und was er sehen muss.

## Nicht geprüft
- Was nicht gelesen oder ausgeführt wurde, und warum.
```

Reihenfolge der Funde: **zuerst Fehler und Sicherheitslücken, dann Abweichungen vom Issue, dann Stil.** Pro Fund eine klare Aussage, kein Fachchinesisch ohne Erklärung. Gibt es nichts zu beanstanden, das offen sagen, statt Funde zu erfinden.

## Danach

- Nach der Review wartet Claude auf Roberts Entscheidung, welche Funde behoben werden sollen.
- Behoben wird nur, was Robert ausdrücklich freigibt.
- Nach den Korrekturen läuft Schritt 7 erneut.
- Commit und Push macht Robert selbst oder sagt es ausdrücklich an.
