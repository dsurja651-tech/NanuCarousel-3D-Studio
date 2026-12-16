# NanuCarousel 3D Studio — Windows Installer
# Copyright (c) 2026 Nanu Panda (@dsurja651-tech). All rights reserved.
$ErrorActionPreference = "Stop"

$src = Split-Path -Parent $PSScriptRoot
$dst = Join-Path $env:APPDATA "Adobe\CEP\extensions\com.nanucarousel.ppro"

New-Item -ItemType Directory -Force -Path $dst | Out-Null
Remove-Item "$dst\*" -Recurse -Force -ErrorAction SilentlyContinue
foreach ($item in @("CSXS", "js", "jsx", "vendor", "index.html", "styles.css", "LICENSE", "README.md")) {
    Copy-Item (Join-Path $src $item) $dst -Recurse -Force
}

foreach ($v in 9, 10, 11, 12, 13) {
    $key = "HKCU:\Software\Adobe\CSXS.$v"
    if (-not (Test-Path $key)) { New-Item -Path $key -Force | Out-Null }
    Set-ItemProperty -Path $key -Name "PlayerDebugMode" -Value "1" -Type String
}

Write-Host "✅ Installed NanuCarousel 3D Studio to: $dst"
Write-Host "👉 Restart Adobe Premiere Pro / After Effects and open: Window > Extensions > NanuCarousel 3D Studio"
