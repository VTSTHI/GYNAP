# Au Pair Questionnaire System

Ein vollständiges Online-Fragebogen-System für die Verwaltung von Au Pair Bewerbungen mit Admin-Panel, Einladungslink-System und mehrsprachiger Unterstützung.

## Features

- ✅ **Fragebogen für Au Pairs** - Umfassender Fragebogen basierend auf typischen Au Pair Profilen
- ✅ **Admin-Panel** - Übersicht aller Au Pairs mit Statistiken und Verwaltung
- ✅ **Einladungslink-System** - Unique Links für neue Au Pair Registrierungen
- ✅ **Änderungsprotokoll** - Vollständige Nachverfolgung aller Änderungen
- ✅ **Mehrsprachigkeit** - Deutsch und Englisch
- ✅ **Responsive Design** - Funktioniert auf Desktop und Mobile
- ✅ **Sichere Authentifizierung** - JWT-basierte Authentifizierung

## Technologie-Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express
- **Datenbank**: PostgreSQL
- **Authentifizierung**: JWT
- **Internationalisierung**: react-i18next

## Installation

### Voraussetzungen

- Node.js 18+
- PostgreSQL 12+
- npm oder yarn

### 1. Repository klonen

```bash
git clone <repository-url>
cd aupair-questionnaire
```

### 2. Dependencies installieren

```bash
npm run install-all
```

### 3. Datenbank einrichten

1. PostgreSQL Datenbank erstellen:
```sql
CREATE DATABASE aupair_db;
```

2. Umgebungsvariablen konfigurieren:
```bash
cd server
cp env.example .env
```

3. `.env` Datei bearbeiten:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/aupair_db
DB_HOST=localhost
DB_PORT=5432
DB_NAME=aupair_db
DB_USER=username
DB_PASSWORD=password
JWT_SECRET=your-super-secret-jwt-key-here
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
CLIENT_URL=http://localhost:3000
```

4. Datenbank-Schema initialisieren:
```bash
cd server
node database/init.js
```

### 4. Anwendung starten

```bash
# Entwicklung (Frontend + Backend)
npm run dev

# Oder separat:
npm run server  # Backend auf Port 5000
npm run client  # Frontend auf Port 3000
```

## Verwendung

### Admin-Zugang

1. Öffnen Sie `http://localhost:3000/admin/login`
2. Standard-Login:
   - Email: `admin@example.com`
   - Passwort: `admin123`

### Einladungslink generieren

1. Im Admin-Panel auf "Einladungslink generieren" klicken
2. Link kopieren und an Au Pair senden
3. Au Pair kann den Link verwenden, um den Fragebogen auszufüllen

### Au Pair Fragebogen

1. Au Pair öffnet den Einladungslink
2. Füllt den mehrseitigen Fragebogen aus
3. Kann jederzeit zurückkehren und Änderungen vornehmen
4. Alle Änderungen werden protokolliert

## API Endpoints

### Authentifizierung
- `POST /api/auth/admin/login` - Admin Login
- `POST /api/auth/aupair/login` - Au Pair Login
- `GET /api/auth/verify` - Token verifizieren

### Fragebogen
- `GET /api/questionnaire/structure` - Fragebogen-Struktur
- `GET /api/questionnaire/responses` - Au Pair Antworten
- `POST /api/questionnaire/responses` - Antworten speichern
- `GET /api/questionnaire/profile` - Au Pair Profil

### Admin
- `GET /api/admin/aupairs` - Alle Au Pairs
- `GET /api/admin/aupairs/:id` - Au Pair Details
- `GET /api/admin/changelogs` - Änderungsprotokoll
- `GET /api/admin/stats` - Statistiken
- `DELETE /api/admin/aupairs/:id` - Au Pair löschen

### Einladungen
- `POST /api/invitation/generate` - Einladungslink generieren
- `GET /api/invitation/:token` - Einladungsdetails
- `POST /api/invitation/:token/initialize` - Au Pair initialisieren
- `GET /api/invitation` - Alle Einladungen
- `DELETE /api/invitation/:token` - Einladung löschen

## Deployment

### Railway (Empfohlen)

1. Repository zu GitHub pushen
2. Railway Account erstellen
3. PostgreSQL Add-on hinzufügen
4. Environment Variables setzen
5. Deploy

### Vercel (Frontend)

1. Vercel Account erstellen
2. GitHub Repository verbinden
3. Build Command: `cd client && npm run build`
4. Output Directory: `client/build`

## Datenbankschema

### Tabellen

- `au_pairs` - Au Pair Grunddaten
- `questionnaire_responses` - Fragebogen-Antworten
- `change_logs` - Änderungsprotokoll
- `admin_users` - Admin-Benutzer
- `invitation_links` - Einladungslinks

### Features

- Automatische Timestamps
- Änderungsprotokollierung
- Unique Constraints
- Indizes für Performance

## Sicherheit

- JWT-basierte Authentifizierung
- Rate Limiting
- CORS-Konfiguration
- Helmet.js für Security Headers
- Input-Validierung
- SQL Injection Schutz

## Entwicklung

### Code-Struktur

```
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # React Komponenten
│   │   ├── contexts/       # React Contexts
│   │   ├── services/       # API Services
│   │   ├── i18n/          # Internationalisierung
│   │   └── ...
├── server/                 # Node.js Backend
│   ├── routes/            # API Routes
│   ├── middleware/        # Express Middleware
│   ├── config/           # Konfiguration
│   ├── database/         # Datenbank Schema
│   └── ...
└── package.json          # Root Package
```

### Scripts

- `npm run dev` - Entwicklung (Frontend + Backend)
- `npm run server` - Nur Backend
- `npm run client` - Nur Frontend
- `npm run build` - Frontend Build
- `npm run install-all` - Alle Dependencies installieren

## Support

Bei Fragen oder Problemen:

1. Überprüfen Sie die Logs
2. Stellen Sie sicher, dass alle Dependencies installiert sind
3. Überprüfen Sie die Datenbankverbindung
4. Überprüfen Sie die Environment Variables

## Lizenz

MIT License

