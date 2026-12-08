# Aura Grind – Projektanleitung für Claude

Fitness-Tracker als Abschlussprojekt im Web-Bootcamp. User loggt sich mit GitHub ein, plant seine Trainingswoche,
trägt Übungen mit Sätzen, Wiederholungen und Gewicht ein und sieht den Fortschritt als Diagramm.
Jeder User sieht **nur seine eigenen Daten**.

## Über den User
- Robert ist **Anfänger** im Bootcamp (4 Monate, Projektzeit 3–4 Wochen) und arbeitet langsam und lernt dabei.
- Antworten auf **Deutsch**, einfach und Schritt für Schritt. Fachbegriffe kurz erklären.
- Code **einfach und gut lesbar** halten: `async/await` statt `.then`-Ketten, sprechende Namen, kurze deutsche Kommentare.
- Robert schreibt den Code **selbst**. Wenn er „schreib mir …“ oder „im Chat“ sagt, nur im Chat zeigen und keine Dateien ändern.
  Dateien nur ändern, wenn er es ausdrücklich verlangt.
- Bei Code immer erklären, was er macht und warum (kein Code ohne Erklärung).

## Tech-Stack
- **Frontend** (`client/`): React, TypeScript, Vite, React Router, Recharts
- **Backend** (`server/`): Node.js, Express, TypeScript (ESM, `"type": "module"`), Mongoose
- **Datenbank**: MongoDB Atlas
- **Login**: better-auth (GitHub OAuth, Sessions in MongoDB)

## Ordner und Ports
```
aura-grind/
├── client/   # React-Frontend, http://localhost:5173
└── server/   # Express-Backend, http://localhost:3000
```
- Vite leitet `/api` und `/auth` per Proxy an den Server weiter (`client/vite.config.ts`).
- Server starten: `cd server && npm run dev` (tsx). Client starten: `cd client && npm run dev`.
- Typen prüfen im Server: `npx tsc --noEmit`.
- Geheimnisse nur in `server/.env` (nie committen), Vorlage in `server/.env.example`.

## Konventionen im Server
- Wegen `"module": "NodeNext"` bei eigenen Imports `.js` anhängen: `import { x } from "./db.js"`.
- Jede `/api`-Route (außer `/api/health` und `/api/auth/*`) braucht `requireAuth`.
- Datenbankabfragen **immer** mit `userId: req.user._id` filtern, sonst sieht ein User fremde Daten.
- Bei `fetch` im Client immer `response.ok` prüfen, bevor `response.json()` gelesen wird.

## Datenmodell
- **User**: verwaltet better-auth selbst (Sammlung `user`), kein eigenes Model
- **WeekPlan** (1 pro User): `userId`, `days: [{ weekday 0–6 (0 = Montag), name, isRestDay, exercises: [{ name, sets, reps, weight }] }]`
- **Workout**: `userId`, `date`, `dayName`, `exercises: [{ name, sets, reps, weight }]`

## API
`GET /api/health`, `/api/auth/*` (better-auth: Login, Session, Logout),
`GET /api/weekplan`, `PUT /api/weekplan/days/:weekday`, `GET/POST /api/workouts`, `GET/PUT/DELETE /api/workouts/:id`,
`GET /api/progress?exercise=...`, `GET /api/progress/exercises`.

## Arbeitsweise mit GitHub-Tickets
- Repo: `RobertPeters89/capstone-project`. Planung über **Issues**, **Milestones** (Woche 1–4) und ein **Project Board**
  mit den Spalten **Warteschlange → In Bearbeitung → Erledigt**.
- **Ein Ticket = ein komplettes Feature mit Backend und Frontend**, damit nach jedem Ticket etwas Vorzeigbares da ist.
  Jedes Ticket hat „Fertig wenn …“ und „Das kannst du zeigen“.
- Reihenfolge: #1 → #2 → #3 → #5 → #6 → #7 → #8 → #10 → #13 → #15 → #16 → #18 → #19 → #20 → #21 → #22 → #24–#28.
  Zusammengeführt und geschlossen: #4, #9, #11, #12, #14, #17, #23. #29–#32 sind optional (Nice-to-have).
- Branches heißen `issue/<nr>/<kurzname>`, z. B. `issue/2/server/client`. Pro Ticket ein Pull Request mit `Closes #<nr>`.
- **Die Issues nicht ohne Auftrag ändern.** Die README muss zu den Issues passen (Ordnernamen, Routen, Tech-Stack).

## Git
- Nur committen oder pushen, wenn Robert es ausdrücklich verlangt. Nie direkt auf `main` arbeiten.
- Commit-Nachrichten kurz und auf Deutsch oder Englisch, je nach Gewohnheit im Repo.
