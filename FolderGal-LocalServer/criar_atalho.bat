@echo off
chcp 65001 >nul
title Criar atalho - Folder Galery
cd /d "%~dp0"

set "ATALHO=%USERPROFILE%\Desktop\Folder Galery (Celular).lnk"

powershell -NoProfile -Command ^
  "$s = (New-Object -COM WScript.Shell).CreateShortcut('%ATALHO%');" ^
  "$s.TargetPath = '%~dp0iniciar.bat';" ^
  "$s.WorkingDirectory = '%~dp0';" ^
  "$s.IconLocation = '%~dp0icone.ico';" ^
  "$s.Description = 'Abrir Folder Galery para acessar do celular';" ^
  "$s.Save()"

if exist "%ATALHO%" (
    echo.
    echo Atalho criado na Area de Trabalho: "Folder Galery (Celular)"
) else (
    echo.
    echo Nao foi possivel criar o atalho.
)
echo.
pause
