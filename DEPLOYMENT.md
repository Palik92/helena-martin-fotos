# 🚀 Helena & Martin Foto Upload - Deployment Guide

## 📦 Option 1: Heroku (Empfohlen - Kostenlos)

### Schritt 1: Vorbereitung

1. Erstelle einen kostenlosen Account auf [heroku.com](https://heroku.com)
2. Installiere Heroku CLI: `npm install -g heroku`
3. Login: `heroku login`

### Schritt 2: Git Repository erstellen

```bash
git init
git add .
git commit -m "Initial commit - Helena & Martin Foto Upload"
```

### Schritt 3: Heroku App erstellen

```bash
heroku create helena-martin-fotos
git push heroku main
```

### Schritt 4: App öffnen

```bash
heroku open
```

**Deine App ist dann verfügbar unter:** `https://helena-martin-fotos.herokuapp.com`

---

## 🌩️ Option 2: Netlify + Backend Service

### Frontend (Netlify)

1. Zippe den `public` Ordner
2. Gehe zu [netlify.com](https://netlify.com) → "Sites" → Drag & Drop
3. Kostenlose Domain: `https://helena-martin-fotos.netlify.app`

### Backend (Railway/Render)

Für File-Upload brauchst du einen separaten Backend-Service.

---

## 🔧 Option 3: VPS/Cloud Server (Erweitert)

### DigitalOcean/Hetzner/AWS

```bash
# Server Setup (Ubuntu)
sudo apt update
sudo apt install nodejs npm nginx

# Upload Code
git clone [dein-repository]
cd FotoWedding_V2
npm install

# PM2 für Prozess-Management
npm install -g pm2
pm2 start server.js --name "foto-upload"

# Nginx Reverse Proxy
sudo nano /etc/nginx/sites-available/foto-upload
```

**Nginx Konfiguration:**

```nginx
server {
    listen 80;
    server_name deine-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## 🏠 Option 4: Port-Forwarding (Sofort verfügbar)

### Router-Konfiguration:

1. Öffne Router-Admin (meist `192.168.1.1`)
2. Gehe zu "Port-Forwarding" / "Portweiterleitung"
3. Erstelle Regel:

   - **Protokoll:** TCP
   - **Externer Port:** 3000
   - **Interne IP:** 192.168.178.20
   - **Interner Port:** 3000

4. Finde deine öffentliche IP: `curl ifconfig.me`
5. App verfügbar unter: `http://[deine-öffentliche-IP]:3000`

⚠️ **Sicherheitshinweis:** Nur temporär nutzen, da keine HTTPS/Sicherheit!

---

## 📱 Option 5: Ngrok (Temporär/Test)

### Sofort online ohne Setup:

```bash
# Ngrok installieren
npm install -g ngrok

# Tunnel erstellen
ngrok http 3000
```

**Ergebnis:** Temporäre URL wie `https://abc123.ngrok.io`

---

## 🏆 **Empfehlung für Helena & Martin:**

**Für die Hochzeit:**

- **Heroku** (kostenlos, einfach, professionell)
- Oder **Ngrok** (sofort verfügbar, für einen Tag)

**Langfristig:**

- **VPS** mit eigener Domain wie `fotos.helena-martin.de`

## 🔐 Sicherheits-Features hinzufügen

Möchten Sie Passwort-Schutz oder andere Sicherheitsfeatures?
