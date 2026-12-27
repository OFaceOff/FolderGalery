@echo off
chcp 65001 >nul
title Remover acesso pelo celular - Folder Galery
cd /d "%~dp0"

echo Feche antes a janela do servidor, se estiver aberta.
echo.
echo Isso vai remover a pasta "FolderGal-LocalServer" e o atalho da Area de Trabalho.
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

set "PASTA=%~dp0"
set "PASTA=%PASTA:~0,-1%"

echo.
echo A pasta sera removida ao fechar esta janela.
pause
cd /d "%TEMP%"
start "" /min cmd /c "ping -n 3 127.0.0.1 >nul & rmdir /s /q "%PASTA%"" & exit
