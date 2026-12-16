# 💪 Aura Grind

Ein persönlicher Fitness-Tracker. Man loggt sich mit GitHub ein, plant seine Trainingswoche, trägt seine Übungen mit Sätzen, Wiederholungen und Gewicht ein und sieht den eigenen Fortschritt als Diagramm.

> Abschlussprojekt aus dem Web-Development-Bootcamp.

🔗 **Live-Demo:** _folgt nach dem Deployment_

## 📸 Screenshots

_folgen, sobald die Seiten fertig sind_

## ✨ Funktionen

- **Login mit GitHub:** keine Passwörter, die Registrierung passiert automatisch beim ersten Login
- **Eigene Daten:** jeder User sieht nur sein eigenes Training
- **Wochenplan:** z. B. Mo Push, Di Ruhetag, Mi Pull, Do Ruhetag, Fr Arme, Sa Beine, So Ruhetag
- **Training speichern:** pro Tag Datum und Übungen mit Sätzen, Wiederholungen und Gewicht, erneutes Speichern überschreibt das Training des Tages
- **Ändern und löschen:** Übungen im Wochenplan lassen sich jederzeit ändern, gespeicherte Trainings lassen sich löschen
- **Fortschritt als Diagramm:** Gewichtsentwicklung pro Übung

## 🛠️ Tech-Stack

| Bereich        | Technologie                                 |
| -------------- | ------------------------------------------- |
| Frontend       | React, TypeScript, Vite, React Router, Recharts |
| Backend        | Node.js, Express, TypeScript                |
| Datenbank      | MongoDB (Atlas), Mongoose                   |
| Login          | better-auth (GitHub OAuth)                  |
| Projektplanung | GitHub Issues, Milestones und Project Board |

## 📁 Projektstruktur

```
capstone-project/
├── client/   # React-Frontend
└── server/   # Express-Backend
```

## 🚀 Lokal starten

### Voraussetzungen

- Node.js (Version 20.19 oder neuer)
- Ein kostenloser MongoDB-Atlas-Cluster
- Eine GitHub OAuth App (GitHub → Settings → Developer settings → OAuth Apps)
  - Homepage URL: `http://localhost:5173`
  - Callback URL: `http://localhost:5173/api/auth/callback/github`

### Installation

```bash
# Repository klonen
git clone git@github.com:RobertPeters89/capstone-project.git
cd capstone-project

# Backend
cd server
npm install
cp .env.example .env   # danach die Werte in .env eintragen
npm run dev

# Frontend (in einem zweiten Terminal)
cd client
npm install
npm run dev
```

Das Frontend läuft dann auf http://localhost:5173 und das Backend auf http://localhost:3000.

### Umgebungsvariablen (`server/.env`)

```
PORT=3000
MONGODB_URI=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:5173
CLIENT_URL=http://localhost:5173
```

### Deployment auf Render

Das Frontend läuft als **Static Site**, das Backend als **Web Service**.

**Rewrite-Regeln** beim Frontend (Reiter *Redirects/Rewrites*, die Reihenfolge ist wichtig):

| Source    | Destination                                | Action  |
| --------- | ------------------------------------------ | ------- |
| `/api/*`  | `https://<backend>.onrender.com/api/*`     | Rewrite |
| `/*`      | `/index.html`                              | Rewrite |

Dadurch spricht der Browser nur mit der Frontend-Domain, ganz wie lokal mit dem Vite-Proxy. CORS und Cross-Site-Cookies sind nicht nötig.

**Umgebungsvariablen beim Backend:**

```
MONGODB_URI=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=https://<frontend>.onrender.com
CLIENT_URL=https://<frontend>.onrender.com
```

`BETTER_AUTH_URL` und `CLIENT_URL` sind die URL des **Frontends**, nicht die des Backends.

**GitHub OAuth App:** Die *Authorization callback URL* ist `https://<frontend>.onrender.com/api/auth/callback/github`. Für die Produktion empfiehlt sich eine eigene OAuth App neben der lokalen.

Hinweis: Der kostenlose Render-Server schläft nach Inaktivität ein, die erste Anfrage dauert dann bis zu einer Minute.

## 🗂️ Projektplanung

Das Projekt ist in kleine Features aufgeteilt. Jedes Ticket enthält Backend und Frontend und endet mit etwas, das man im Browser vorführen kann. Alle Issues findest du im Reiter [Issues](../../issues), sortiert nach vier Wochen (Milestones):

1. **Woche 1:** Setup und Durchstich (Frontend ↔ Backend ↔ Datenbank)
2. **Woche 2:** Login mit GitHub
3. **Woche 3:** Wochenplan und Training (anlegen, bearbeiten, löschen)
4. **Woche 4:** Fortschritts-Diagramm und Feinschliff

Der Fortschritt steht im Project Board mit den Spalten **Warteschlange → In Bearbeitung → Erledigt**.

## 🔌 API-Übersicht

| Methode            | Route                        | Beschreibung                                   |
| ------------------ | ---------------------------- | ---------------------------------------------- |
| GET                | `/api/health`                | Serverstatus und Datenbankverbindung           |
| GET / POST         | `/api/auth/*`                | Login mit GitHub, Session und Logout (better-auth) |
| GET                | `/api/weekplan`              | Wochenplan abrufen                             |
| PUT                | `/api/weekplan/days/:weekday` | Übungen eines Tages speichern                 |
| PUT                | `/api/weekplan/days/:weekday/type` | Art eines Tages wählen (z. B. Push Day)  |
| GET / POST         | `/api/workouts`              | Trainings abrufen, Training eines Tages speichern oder überschreiben |
| DELETE             | `/api/workouts/:id`          | Einzelnes Training löschen                     |
| GET                | `/api/progress?exercise=...` | Gewichtsverlauf einer Übung                    |
| GET                | `/api/progress/exercises`    | Alle Übungsnamen des Users (für das Dropdown)  |

Alle `/api`-Routen (außer `/api/health` und `/api/auth/*`) sind nur für eingeloggte User erreichbar und liefern ausschließlich deren eigene Daten.

## 👤 Autor

Robert Peters ([@RobertPeters89](https://github.com/RobertPeters89))
