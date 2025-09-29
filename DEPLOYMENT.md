# Deployment Guide

Diese Anleitung beschreibt, wie Sie das Au Pair Questionnaire System in der Cloud deployen.

## Empfohlene Hosting-Lösung

**Kosten**: ~$5/Monat
- **Frontend**: Vercel (kostenlos)
- **Backend + Database**: Railway ($5/Monat)

## Schritt-für-Schritt Deployment

### 1. Railway Setup (Backend + Database)

1. **Railway Account erstellen**
   - Gehen Sie zu [railway.app](https://railway.app)
   - Erstellen Sie einen Account

2. **Projekt erstellen**
   - Klicken Sie auf "New Project"
   - Wählen Sie "Deploy from GitHub repo"
   - Verbinden Sie Ihr GitHub Repository

3. **PostgreSQL Database hinzufügen**
   - Klicken Sie auf "+ New"
   - Wählen Sie "Database" → "PostgreSQL"
   - Notieren Sie sich die Connection Details

4. **Environment Variables setzen**
   - Gehen Sie zu Ihrem Service
   - Klicken Sie auf "Variables"
   - Fügen Sie folgende Variablen hinzu:

```env
NODE_ENV=production
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
CLIENT_URL=https://your-vercel-app.vercel.app
```

5. **Database URL setzen**
   - Railway generiert automatisch eine `DATABASE_URL`
   - Diese wird automatisch verwendet

6. **Deploy**
   - Railway deployt automatisch bei jedem Git Push
   - Notieren Sie sich die generierte URL (z.B. `https://your-app.railway.app`)

### 2. Vercel Setup (Frontend)

1. **Vercel Account erstellen**
   - Gehen Sie zu [vercel.com](https://vercel.com)
   - Erstellen Sie einen Account

2. **Projekt importieren**
   - Klicken Sie auf "New Project"
   - Importieren Sie Ihr GitHub Repository

3. **Build Settings konfigurieren**
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `build`

4. **Environment Variables setzen**
   - Fügen Sie folgende Variable hinzu:
   ```
   REACT_APP_API_URL=https://your-railway-app.railway.app/api
   ```

5. **Deploy**
   - Klicken Sie auf "Deploy"
   - Vercel deployt automatisch

### 3. Datenbank initialisieren

1. **Railway Console öffnen**
   - Gehen Sie zu Ihrem Railway Service
   - Klicken Sie auf "Deploy Logs"
   - Öffnen Sie die Console

2. **Schema initialisieren**
   ```bash
   node database/init.js
   ```

### 4. Domain Setup (Optional)

1. **Custom Domain hinzufügen**
   - In Vercel: Settings → Domains
   - In Railway: Settings → Domains
   - Fügen Sie Ihre Domain hinzu

2. **SSL Zertifikate**
   - Werden automatisch von Vercel und Railway bereitgestellt

## Alternative Hosting-Optionen

### Option 1: DigitalOcean App Platform
- **Kosten**: ~$12/Monat
- **Vorteile**: Einfacheres Setup, bessere Performance
- **Nachteile**: Teurer

### Option 2: Heroku
- **Kosten**: ~$7/Monat (mit PostgreSQL)
- **Vorteile**: Bekannte Plattform
- **Nachteile**: Teurer, weniger Features

### Option 3: AWS/GCP/Azure
- **Kosten**: Variabel
- **Vorteile**: Vollständige Kontrolle
- **Nachteile**: Komplexer Setup

## Monitoring und Wartung

### 1. Logs überwachen
- **Railway**: Deploy Logs im Dashboard
- **Vercel**: Function Logs im Dashboard

### 2. Performance überwachen
- **Railway**: Metrics Tab
- **Vercel**: Analytics Tab

### 3. Backups
- **Database**: Railway PostgreSQL hat automatische Backups
- **Code**: GitHub Repository als Backup

### 4. Updates
- Code Updates: Git Push → Automatisches Deploy
- Dependencies: Regelmäßig `npm audit` und Updates

## Troubleshooting

### Häufige Probleme

1. **Database Connection Error**
   - Überprüfen Sie die `DATABASE_URL`
   - Stellen Sie sicher, dass die Database läuft

2. **CORS Errors**
   - Überprüfen Sie die `CLIENT_URL` in Railway
   - Stellen Sie sicher, dass sie mit der Vercel URL übereinstimmt

3. **Build Errors**
   - Überprüfen Sie die Build Logs in Vercel
   - Stellen Sie sicher, dass alle Dependencies installiert sind

4. **Authentication Errors**
   - Überprüfen Sie den `JWT_SECRET`
   - Stellen Sie sicher, dass er in beiden Services identisch ist

### Support

- **Railway**: [docs.railway.app](https://docs.railway.app)
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **GitHub Issues**: Für Code-spezifische Probleme

## Kostenübersicht

### Railway + Vercel (Empfohlen)
- Railway: $5/Monat
- Vercel: Kostenlos
- **Gesamt**: $5/Monat

### DigitalOcean App Platform
- App Platform: $12/Monat
- **Gesamt**: $12/Monat

### Heroku
- Dyno: $7/Monat
- PostgreSQL: $9/Monat
- **Gesamt**: $16/Monat

## Sicherheit

### Production Checklist

- [ ] Starke JWT Secrets verwenden
- [ ] Admin Passwort ändern
- [ ] HTTPS aktiviert (automatisch bei Vercel/Railway)
- [ ] CORS korrekt konfiguriert
- [ ] Rate Limiting aktiviert
- [ ] Environment Variables nicht in Git committet
- [ ] Regelmäßige Backups
- [ ] Monitoring aktiviert

