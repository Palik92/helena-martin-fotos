# 📷 Foto Wedding Upload App

Eine einfache Web-Anwendung, die es ermöglicht, Fotos vom Smartphone über einen QR-Code hochzuladen und diese lokal auf dem PC zu speichern.

## ✨ Features

- 📱 **QR-Code Zugriff**: Einfacher Zugriff über QR-Code vom Handy
- 📷 **Foto Upload**: Mehrere Fotos gleichzeitig hochladen
- 💾 **Lokale Speicherung**: Alle Fotos werden lokal im `uploads` Ordner gespeichert
- 🎨 **Moderne UI**: Responsive Design für alle Geräte
- 📊 **Progress Anzeige**: Upload-Fortschritt wird angezeigt
- 🖼️ **Foto Galerie**: Zuletzt hochgeladene Fotos werden angezeigt

## 🚀 Schnellstart

1. **Abhängigkeiten installieren:**

   ```bash
   npm install
   ```

2. **Server starten:**

   ```bash
   npm start
   ```

3. **QR-Code scannen:**
   - Der QR-Code wird im Terminal angezeigt
   - Mit dem Smartphone scannen und Fotos hochladen

## 📋 Verwendung

1. **Server starten**: Führe `npm start` aus
2. **QR-Code teilen**: Der generierte QR-Code oder Link kann an Gäste weitergegeben werden
3. **Fotos hochladen**: Gäste können über das Handy Fotos hochladen
4. **Fotos finden**: Alle Fotos werden im `uploads` Ordner gespeichert

## 🛠️ Entwicklung

Für die Entwicklung mit automatischem Neustart:

```bash
npm run dev
```

## 📁 Projekt Struktur

```
FotoWedding_V2/
├── server.js           # Haupt-Server Datei
├── package.json        # Projekt Konfiguration
├── public/             # Frontend Dateien
│   └── index.html      # Upload Webseite
├── uploads/            # Hochgeladene Fotos (wird automatisch erstellt)
└── README.md          # Diese Datei
```

## ⚙️ Konfiguration

- **Port**: Standard Port ist 3000, kann über `PORT` Umgebungsvariable geändert werden
- **Upload Limit**: 50MB pro Datei, 20 Dateien gleichzeitig
- **Dateitypen**: Nur Bilddateien (jpg, jpeg, png, gif, webp)

## 🔧 Technologien

- **Backend**: Node.js mit Express
- **File Upload**: Multer
- **QR-Code**: qrcode Library
- **Frontend**: Vanilla HTML/CSS/JavaScript

## 📱 Mobile Optimierung

Die Web-App ist vollständig für mobile Geräte optimiert und bietet:

- Touch-freundliche Bedienung
- Kamera-Integration
- Drag & Drop Support
- Responsive Design

## 🚨 Wichtige Hinweise

- Der Server muss im gleichen Netzwerk erreichbar sein
- Stelle sicher, dass der Port 3000 nicht blockiert ist
- Die App funktioniert nur über HTTP/HTTPS, nicht über file:// URLs
- Fotos werden mit Zeitstempel benannt um Duplikate zu vermeiden

## 💡 Tipps

- Für beste Ergebnisse verwende eine stabile WLAN-Verbindung
- Der QR-Code kann auch als Bild gespeichert und gedruckt werden
- Überwache den `uploads` Ordner um zu sehen wann neue Fotos ankommen
