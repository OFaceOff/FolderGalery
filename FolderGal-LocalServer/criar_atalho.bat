@echo off
chcp 65001 >nul
title Criar atalho - Folder Galery
cd /d "%~dp0"

powershell -NoProfile -Command ^
  "$d = [Environment]::GetFolderPath('Desktop');" ^
  "$s = (New-Object -COM WScript.Shell).CreateShortcut((Join-Path $d 'Folder Galery (Celular).lnk'));" ^
  "$s.TargetPath = '%~dp0iniciar.bat';" ^
  "$s.WorkingDirectory = '%~dp0';" ^
  "$s.IconLocation = '%~dp0icone.ico';" ^
  "$s.Save()"

echo.
if errorlevel 1 (
    echo Nao foi possivel criar o atalho.
) else (
    echo Atalho criado na Area de Trabalho.
)
echo.
pause
