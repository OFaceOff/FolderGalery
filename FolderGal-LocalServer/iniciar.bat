@echo off
chcp 65001 >nul
title Folder Galery - Acesso pelo celular
cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel%==0 (
    python -B servidor.py %*
    goto :fim
)

where python3 >nul 2>nul
if %errorlevel%==0 (
    python3 -B servidor.py %*
    goto :fim
)

echo.
echo Nao foi possivel encontrar o Python instalado neste computador.
echo Instale o Python em https://www.python.org/downloads/ e tente novamente.
echo (Durante a instalacao, marque a opcao "Add Python to PATH")
echo.
pause
goto :eof

:fim
pause
