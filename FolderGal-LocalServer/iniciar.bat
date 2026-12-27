@echo off
chcp 65001 >nul
title Folder Galery - Acesso pelo celular
cd /d "%~dp0"

set "PY="
py -3 --version >nul 2>nul && set "PY=py -3"
if not defined PY python --version >nul 2>nul && set "PY=python"
if not defined PY python3 --version >nul 2>nul && set "PY=python3"

if not defined PY goto :sem_python
%PY% -B servidor.py %*
goto :fim

:sem_python
echo.
echo Nao foi possivel encontrar o Python instalado neste computador.
echo Instale o Python em https://www.python.org/downloads/ e tente novamente.
echo (Durante a instalacao, marque a opcao "Add Python to PATH")
echo.
pause
goto :eof

:fim
pause
