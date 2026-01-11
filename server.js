const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const QRCode = require('qrcode');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Erstelle uploads Ordner falls nicht vorhanden
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Multer Konfiguration für Datei-Uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        const timestamp = new Date().toISOString().replace(/:/g, '-').replace(/\./g, '-');
        const originalName = Buffer.from(file.originalname, 'latin1').toString('utf8');
        cb(null, `${timestamp}_${originalName}`);
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 2 * 1024 * 1024 * 1024 // 2GB Limit für Videos
    },
    fileFilter: (req, file, cb) => {
        // Bilder und Videos erlauben
        if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
            cb(null, true);
        } else {
            cb(new Error('Nur Bild- und Videodateien sind erlaubt!'), false);
        }
    }
});

// Statische Dateien servieren
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Favicon Route hinzufügen um 404 Fehler zu vermeiden
app.get('/favicon.ico', (req, res) => {
    res.status(204).end();
});

// Hauptseite für Foto- und Video-Upload
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Fotos und Videos hochladen
app.post('/upload', upload.array('photos', 20), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'Keine Dateien hochgeladen' });
        }

        const uploadedFiles = req.files.map(file => ({
            filename: file.filename,
            originalname: file.originalname,
            size: file.size
        }));

        console.log(`${uploadedFiles.length} Datei(en) hochgeladen:`, uploadedFiles.map(f => f.originalname));
        
        res.json({ 
            success: true, 
            message: `${uploadedFiles.length} Datei(en) erfolgreich hochgeladen!`,
            files: uploadedFiles
        });
    } catch (error) {
        console.error('Upload Fehler:', error);
        res.status(500).json({ error: 'Fehler beim Hochladen' });
    }
});

// API Endpoint um hochgeladene Fotos und Videos anzuzeigen
app.get('/api/media', (req, res) => {
    try {
        const files = fs.readdirSync(uploadsDir)
            .filter(file => file.match(/\.(jpg|jpeg|png|gif|webp|mp4|mov|avi|mkv|webm)$/i))
            .map(file => {
                const filePath = path.join(uploadsDir, file);
                const stats = fs.statSync(filePath);
                const isVideo = file.match(/\.(mp4|mov|avi|mkv|webm)$/i);
                return {
                    filename: file,
                    uploadTime: stats.birthtime,
                    size: stats.size,
                    type: isVideo ? 'video' : 'image'
                };
            })
            .sort((a, b) => new Date(b.uploadTime) - new Date(a.uploadTime));

        res.json(files);
    } catch (error) {
        console.error('Fehler beim Laden der Medien:', error);
        res.status(500).json({ error: 'Fehler beim Laden der Medien' });
    }
});

// Allgemeiner Error Handler
app.use((err, req, res, next) => {
    console.error('Server Fehler:', err);
    res.status(500).json({ error: 'Interner Server-Fehler' });
});

// 404 Handler für nicht gefundene Routen
app.use((req, res) => {
    res.status(404).json({ error: 'Route nicht gefunden' });
});

// Server starten
const server = app.listen(PORT, () => {
    console.log(`✅ Server läuft auf Port ${PORT}`);
    
    // Lokale IP-Adresse finden
    const networkInterfaces = os.networkInterfaces();
    let localIP = 'localhost';
    
    for (const interfaceName in networkInterfaces) {
        const iface = networkInterfaces[interfaceName];
        for (const alias of iface) {
            if (alias.family === 'IPv4' && !alias.internal) {
                localIP = alias.address;
                break;
            }
        }
    }
    
    const serverUrl = `http://${localIP}:${PORT}`;
    console.log(`🌐 Zugriff über: ${serverUrl}`);
    console.log('📱 QR-Code wird generiert...');
    
    // QR-Code generieren
    QRCode.toString(serverUrl, { type: 'terminal' }, (err, qrString) => {
        if (!err) {
            console.log('\n📱 QR-Code zum Scannen mit dem Handy:');
            console.log(qrString);
            console.log(`\n💡 Teile diesen Link: ${serverUrl}`);
            console.log('\n📁 Hochgeladene Fotos und Videos werden im "uploads" Ordner gespeichert');
        }
    });
});

server.timeout = 1800000; // 30 minutes timeout for large uploads

module.exports = app;