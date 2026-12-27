@echo off
chcp 65001 >nul
title Remover acesso pelo celular - Folder Galery
cd /d "%~dp0"

echo Isso vai remover a pasta "FolderGal-LocalServer" e todos os arquivos
echo dentro dela (o servidor local e os arquivos deste recurso).
echo.
echo O restante do Folder Galery (site, fotos, etc.) nao sera afetado.
echo.
set /p CONFIRMA="Deseja continuar? (S/N): "
if /i not "%CONFIRMA%"=="S" (
    echo.
    echo Cancelado. Nada foi removido.
    echo.
    pause
    goto :eof
)

set "ATALHO=%USERPROFILE%\Desktop\Folder Galery (Celular).lnk"
if exist "%ATALHO%" del /f /q "%ATALHO%" >nul 2>nul

set "PASTA=%~dp0"
set "PASTA=%PASTA:~0,-1%"

start "" cmd /c "timeout /t 2 >nul & rmdir /s /q "%PASTA%""

echo.
echo Pronto. Esta pasta sera removida em instantes. Voce pode fechar esta janela.
echo.
