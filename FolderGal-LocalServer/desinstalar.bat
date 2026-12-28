@echo off
chcp 65001 >nul
title Remover acesso pelo celular - Folder Galery
cd /d "%~dp0"

set "PY="
py -3 --version >nul 2>nul && set "PY=py -3"
if not defined PY python --version >nul 2>nul && set "PY=python"
if not defined PY python3 --version >nul 2>nul && set "PY=python3"

echo Feche antes a janela do servidor, se estiver aberta.
echo.
echo Isso vai apagar o atalho da Area de Trabalho e os arquivos do Folder Galery
echo baixados para acessar pelo celular.
echo Suas fotos e videos nao serao afetados.
echo.
set /p CONFIRMA="Deseja continuar? (S/N): "
if /i not "%CONFIRMA%"=="S" (
    echo.
    echo Cancelado. Nada foi removido.
    echo.
    pause
    goto :eof
)

powershell -NoProfile -Command "Remove-Item -LiteralPath (Join-Path ([Environment]::GetFolderPath('Desktop')) 'Folder Galery (Celular).lnk') -ErrorAction SilentlyContinue"

if not defined PY goto :sem_python

set "REMOVER=%~dp0remover.py"
cd /d "%TEMP%"
start "Remover Folder Galery" %PY% -B "%REMOVER%"
exit /b

:sem_python
echo.
echo O Python nao foi encontrado. Apague manualmente a pasta do Folder Galery.
echo.
pause
