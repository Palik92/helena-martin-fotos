@echo off
echo 🚀 Helena & Martin Foto Upload - Online Deployment
echo.

echo 📦 Installiere Ngrok falls nicht vorhanden...
npm list -g ngrok >nul 2>&1
if errorlevel 1 (
    echo Installing ngrok...
    npm install -g ngrok
)

echo.
echo ✅ Starte lokalen Server...
start /B npm start

echo.
echo ⏳ Warte 3 Sekunden bis Server bereit ist...
timeout /t 3 /nobreak >nul

echo.
echo 🌐 Erstelle öffentlichen Tunnel...
echo.
echo ⚠️  WICHTIG: 
echo    - Die angezeigte URL ist öffentlich zugänglich
echo    - Teile sie nur mit Hochzeitsgästen
echo    - Tunnel ist aktiv bis du dieses Fenster schließt
echo.
ngrok http 3000