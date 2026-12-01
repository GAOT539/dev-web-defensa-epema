@echo off
title Presentacion Defensa EP-EMA - UTA
echo Iniciando presentacion web offline de defensa...
where python >nul 2>nul
if %errorlevel%==0 (
    start "" http://localhost:8080
    python -m http.server 8080
    exit /b
)
where npx >nul 2>nul
if %errorlevel%==0 (
    start "" http://localhost:8080
    npx serve -l 8080
    exit /b
)
echo Abriendo directamente en el navegador...
start "" index.html
