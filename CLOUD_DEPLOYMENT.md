# ☁️ Cloud Deployment Anweisungen

## 🚀 Backend auf Railway deployen

### 1. Railway Account erstellen
1. Gehen Sie zu [railway.app](https://railway.app)
2. Melden Sie sich mit GitHub an (kostenlos)
3. Verifizieren Sie Ihre E-Mail-Adresse

### 2. PostgreSQL Datenbank erstellen
1. Klicken Sie auf "New Project"
2. Wählen Sie "PostgreSQL" aus der Template-Liste
3. Warten Sie, bis die Datenbank bereitgestellt ist
4. Notieren Sie sich die Verbindungsdaten:
   - `DATABASE_URL` (wird automatisch generiert)

### 3. Backend-Service hinzufügen
1. Im gleichen Projekt klicken Sie auf "New Service"
2. Wählen Sie "GitHub Repo" 
3. Verbinden Sie Ihr GitHub Repository
4. Wählen Sie den `server` Ordner als Root Directory
5. Railway erkennt automatisch Node.js und installiert Dependencies

### 4. Umgebungsvariablen setzen
Gehen Sie zu Service > Variables und fügen Sie hinzu:
```
NODE_ENV=production
JWT_SECRET=ihr-super-sicherer-jwt-secret-hier
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
CLIENT_URL=https://ihr-vercel-app.vercel.app
```

Die `DATABASE_URL` wird automatisch von Railway gesetzt.

### 5. Domain notieren
Nach dem Deployment erhalten Sie eine URL wie:
`https://ihr-app-name.railway.app`

## 🌐 Frontend auf Vercel deployen

### 1. Vercel Account erstellen
1. Gehen Sie zu [vercel.com](https://vercel.com)
2. Melden Sie sich mit GitHub an (kostenlos)

### 2. Projekt importieren
1. Klicken Sie auf "New Project"
2. Wählen Sie Ihr GitHub Repository
3. Setzen Sie Root Directory auf `client`
4. Framework wird automatisch als "Create React App" erkannt

### 3. Umgebungsvariablen setzen
Unter "Environment Variables" fügen Sie hinzu:
```
REACT_APP_API_URL=https://ihr-railway-app.railway.app/api
```

### 4. Deployen
1. Klicken Sie auf "Deploy"
2. Warten Sie 2-3 Minuten
3. Ihre App ist verfügbar unter: `https://ihr-app.vercel.app`

## 🔗 System verbinden

### 1. Railway Backend aktualisieren
Gehen Sie zurück zu Railway und aktualisieren Sie:
```
CLIENT_URL=https://ihr-vercel-app.vercel.app
```

### 2. Vercel Frontend aktualisieren
Gehen Sie zu Vercel Settings > Environment Variables und aktualisieren Sie:
```
REACT_APP_API_URL=https://ihr-railway-app.railway.app/api
```

### 3. Redeploy beide Services
- Railway: Automatisch nach Environment-Änderung
- Vercel: Automatisch nach Environment-Änderung

## ✅ Test

1. Öffnen Sie `https://ihr-vercel-app.vercel.app/admin/login`
2. Melden Sie sich mit `admin@example.com` / `admin123` an
3. Generieren Sie einen Einladungslink
4. Testen Sie den Fragebogen

## 🎯 Vorteile der Cloud-Lösung

- ✅ **Kostenlos**: Railway + Vercel kostenlose Tiers
- ✅ **Automatisches Deployment**: Bei Git Push
- ✅ **Skalierung**: Automatisch bei Bedarf
- ✅ **SSL/HTTPS**: Automatisch aktiviert
- ✅ **Keine lokalen Probleme**: Läuft immer
- ✅ **Globale CDN**: Schnell überall verfügbar

## 🔧 Nach dem Deployment

Ihre App ist verfügbar unter:
- **Admin Interface**: `https://ihr-vercel-app.vercel.app/admin/login`
- **API**: `https://ihr-railway-app.railway.app/api`
- **Questionnaire**: Generiert über Admin Interface

## 💡 Tipps

1. **Datenbank-Backup**: Railway bietet automatische Backups
2. **Monitoring**: Railway zeigt Logs und Metriken
3. **Custom Domain**: Können Sie später hinzufügen
4. **Scaling**: Railway skaliert automatisch bei mehr Traffic

## 🆘 Support

Falls Probleme auftreten:
1. Prüfen Sie Railway Logs
2. Prüfen Sie Vercel Function Logs  
3. Testen Sie API-Endpoints direkt
4. Prüfen Sie Environment Variables
