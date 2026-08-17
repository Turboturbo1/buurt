@echo off
title Buurtvereniging Wassenaar-Duyndigt - website
cd /d "%~dp0"

echo Bezig met starten van de website...
echo Sluit dit venster om de server te stoppen.
echo.

rem Eigen poortreeks (3100-3199): een eerder gestarte versie wordt gestopt.
for /f %%p in ('powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0..\_launcher\Reserve-AppPort.ps1" -BasePort 3100 -AppName "Buurtvereniging website"') do set PORT=%%p
if not defined PORT (
  echo Geen vrije poort gevonden in 3100-3199.
  pause
  exit /b 1
)

start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 6; Start-Process 'http://localhost:%PORT%'"

call npm run dev -- --port %PORT% --strictPort

echo.
echo De server is gestopt. Druk op een toets om te sluiten.
pause >nul
