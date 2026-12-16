@echo off
title NanuCarousel 3D Studio - Windows Installer
echo ======================================================
echo   NanuCarousel 3D Studio - Windows CEP Installer
echo   Copyright (c) 2026 Nanu Panda (@dsurja651-tech)
echo ======================================================
echo.
set "DST=%APPDATA%\Adobe\CEP\extensions\com.nanucarousel.ppro"
if exist "%~dp0com.nanucarousel.ppro\CSXS\manifest.xml" (
  if not exist "%DST%" mkdir "%DST%"
  xcopy /E /I /Y /Q "%~dp0com.nanucarousel.ppro\*" "%DST%\" >nul
  powershell -NoProfile -ExecutionPolicy Bypass -Command "9..15 | ForEach-Object { New-Item -Path ('HKCU:\Software\Adobe\CSXS.' + $_) -Force | Out-Null; Set-ItemProperty -Path ('HKCU:\Software\Adobe\CSXS.' + $_) -Name PlayerDebugMode -Value '1' -Type String }"
  echo [OK] Installed to: %DST%
  echo [OK] Enabled PlayerDebugMode (CSXS 9-15).
) else (
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-windows.ps1"
)
echo.
echo [Tip] For Insert to Timeline export, make sure FFmpeg is installed:
echo       winget install Gyan.FFmpeg
echo.
echo Restart Adobe Premiere Pro / After Effects and open:
echo       Window ^> Extensions ^> NanuCarousel 3D Studio
echo.
pause
