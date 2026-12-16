# NanuCarousel 3D Studio — Complete Installation Guide (Windows & All Macs)

> **Copyright © 2026 Nanu Panda (`@dsurja651-tech`). All Rights Reserved.**
> Official GitHub: https://github.com/dsurja651-tech/NanuCarousel-3D-Studio
> YouTube: https://youtube.com/@NANU-PANDA

Works with **Adobe Premiere Pro** and **Adobe After Effects** (2020–2026+) on **Windows 10/11** and **all Macs (Intel & every Apple Silicon M-series Mac — Air, Base, Pro, Max, Ultra)**.

---

## 📦 What Is Inside Each Download ZIP?

Choose the ZIP for your computer from **[GitHub Releases (v1.1.0)](https://github.com/dsurja651-tech/NanuCarousel-3D-Studio/releases/tag/v1.1.0)**:

**Windows (`NanuCarousel3D-v1.1.0-Windows.zip`):**
```text
NanuCarousel3D-v1.1.0-Windows/
├── com.nanucarousel.ppro/      ← Complete plugin folder (copy into Adobe CEP)
├── Install-Windows.bat         ← 1-click automatic installer for Windows
├── README-WINDOWS.txt          ← Offline Windows step-by-step instructions
├── LICENSE                     ← Copyright & usage terms
└── scripts/install-windows.ps1
```

**macOS / MacBook (`NanuCarousel3D-v1.1.0-macOS.zip`):**
```text
NanuCarousel3D-v1.1.0-macOS/
├── com.nanucarousel.ppro/      ← Complete plugin folder (copy into Adobe CEP)
├── Install-Mac.command         ← 1-click automatic installer for macOS
├── README-MAC.txt              ← Offline macOS step-by-step instructions
├── LICENSE                     ← Copyright & usage terms
└── scripts/install-mac.sh
```

---

## 🪟 Windows Installation (Windows 10 / 11)

### Option A — 1-Click Automatic Install (Recommended)
1. **Unzip** the downloaded ZIP file completely (do **not** run from inside the ZIP preview).
2. Double-click **`Install-Windows.bat`**.
   - It automatically copies `com.nanucarousel.ppro` to the right Adobe CEP folder and turns on `PlayerDebugMode = 1` for CSXS 9–15.
3. Install **FFmpeg** (one-time, required for **`Insert to Timeline`** Turbo Alpha/MP4 export):
   ```powershell
   winget install Gyan.FFmpeg
   ```
4. **Restart** Adobe Premiere Pro / After Effects.
5. Open: **`Window > Extensions > NanuCarousel 3D Studio`**.

### Option B — Manual Copy-Paste (Exact Folder)
1. Press **`Win + R`**, paste this path, and press **Enter**:
   ```text
   %APPDATA%\Adobe\CEP\extensions
   ```
   *(Full path example: `C:\Users\YourName\AppData\Roaming\Adobe\CEP\extensions` — create the `CEP\extensions` folder if it does not exist.)*
2. Copy the **`com.nanucarousel.ppro`** folder into it so the final path is:
   ```text
   %APPDATA%\Adobe\CEP\extensions\com.nanucarousel.ppro
   ```
3. Enable unsigned extensions (**PowerShell**):
   ```powershell
   9..15 | ForEach-Object { New-Item -Path "HKCU:\Software\Adobe\CSXS.$_" -Force | Out-Null; Set-ItemProperty -Path "HKCU:\Software\Adobe\CSXS.$_" -Name PlayerDebugMode -Value "1" -Type String }
   ```
4. Install FFmpeg once (`winget install Gyan.FFmpeg`), restart Premiere Pro / After Effects, and open **`Window > Extensions > NanuCarousel 3D Studio`**.

---

## 🍎 macOS / MacBook Installation (Intel & All Apple Silicon M-Series)

### Option A — 1-Click Terminal Script (Recommended)
1. **Unzip** `NanuCarousel3D-v1.1.0-macOS.zip`.
2. Open **Terminal** and run:
   ```bash
   cd ~/Downloads/NanuCarousel3D-v1.1.0-macOS
   bash ./scripts/install-mac.sh
   ```
   *(Or run `chmod +x Install-Mac.command && ./Install-Mac.command`.)*
3. Install **FFmpeg** via Homebrew (one-time, required for **`Insert to Timeline`** export):
   ```bash
   brew install ffmpeg
   ```
4. **Restart** Adobe Premiere Pro / After Effects.
5. Open: **`Window > Extensions > NanuCarousel 3D Studio`**.

### Option B — Manual Copy-Paste (Exact Folder)
1. Open **Finder** → top menu **`Go > Go to Folder…`** (shortcut **`Cmd + Shift + G`**).
2. Paste this path and press **Enter**:
   ```text
   ~/Library/Application Support/Adobe/CEP/extensions
   ```
   *(Create the `CEP` or `extensions` folder if it does not exist. For system-wide install, you may also use `/Library/Application Support/Adobe/CEP/extensions`.)*
3. Copy the **`com.nanucarousel.ppro`** folder into it so the final path is:
   ```text
   ~/Library/Application Support/Adobe/CEP/extensions/com.nanucarousel.ppro
   ```
4. Enable unsigned extensions (**Terminal**):
   ```bash
   for v in 9 10 11 12 13 14 15; do defaults write "com.adobe.CSXS.$v" PlayerDebugMode 1; done
   ```
5. Install FFmpeg once (`brew install ffmpeg`), restart Premiere Pro / After Effects, and open **`Window > Extensions > NanuCarousel 3D Studio`**.

---

## 🩺 Quick Troubleshooting

- **Panel does not appear under `Window > Extensions`?**
  - Double-check the folder contains `CSXS\manifest.xml` directly inside `...\extensions\com.nanucarousel.ppro\CSXS\manifest.xml` (do not nest an extra parent folder!).
  - Re-run the `PlayerDebugMode` command above and fully quit + reopen Premiere Pro / After Effects.
- **"`FFmpeg not found`" error on `Insert to Timeline`?**
  - **Windows:** `winget install Gyan.FFmpeg` then restart Premiere Pro.
  - **macOS:** `brew install ffmpeg` then restart Premiere Pro.
- **Want to use Video Trim (In / Out)?**
  - Click **`+ Add Images / Videos`** (or drag & drop an MP4/WebM/MOV into the viewport) → the **Trim Video Modal** opens automatically so you can pick the exact Start (`In`) and End (`Out`) seconds. Click **`✂`** on any video chip anytime to re-trim.
