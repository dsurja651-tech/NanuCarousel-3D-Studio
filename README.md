# NanuCarousel 3D Studio

> **Original 3D Carousel Animator Plugin for Adobe Premiere Pro & After Effects**
> Created & Copyright © 2026 **Nanu Panda (`@dsurja651-tech`)** • [YouTube @NANU-PANDA](https://youtube.com/@NANU-PANDA)

![Platform](https://img.shields.io/badge/Adobe-Premiere%20Pro%20%26%20After%20Effects-8B5CF6)
![OS](https://img.shields.io/badge/OS-Windows%20%7C%20macOS%20(Intel%20%26%20All%20Apple%20Silicon)-06B6D4)
![Presets](https://img.shields.io/badge/Presets-115%20(15%20Pro%20%2B%20100%20Library)-FACC15)
![License](https://img.shields.io/badge/License-All%20Rights%20Reserved-EF4444)

---

## ⬇ Download Ready-to-Install ZIP (Windows & macOS)

| Platform | Direct Download | What's Inside |
| :--- | :--- | :--- |
| **🪟 Windows (10 / 11)** | [![Download Windows ZIP](https://img.shields.io/badge/Download-Windows%20ZIP%20(v1.1.0)-0284C7?style=for-the-badge)](https://github.com/dsurja651-tech/NanuCarousel-3D-Studio/releases/download/v1.1.0/NanuCarousel3D-v1.1.0-Windows.zip) | `com.nanucarousel.ppro/` + `Install-Windows.bat` + `README-WINDOWS.txt` |
| **🍎 macOS / MacBook (All Macs — Intel & M-Series)** | [![Download macOS ZIP](https://img.shields.io/badge/Download-macOS%20ZIP%20(v1.1.0)-10B981?style=for-the-badge)](https://github.com/dsurja651-tech/NanuCarousel-3D-Studio/releases/download/v1.1.0/NanuCarousel3D-v1.1.0-macOS.zip) | `com.nanucarousel.ppro/` + `Install-Mac.command` + `README-MAC.txt` |

### 🪟 Windows — Quick Folder Path
Put **`com.nanucarousel.ppro`** inside:
```text
%APPDATA%\Adobe\CEP\extensions\com.nanucarousel.ppro
```
*(Or simply unzip and double-click **`Install-Windows.bat`** — full steps in `README-WINDOWS.txt` and [INSTALL.md](./INSTALL.md).)*

### 🍎 macOS / MacBook — Quick Folder Path
Put **`com.nanucarousel.ppro`** inside:
```text
~/Library/Application Support/Adobe/CEP/extensions/com.nanucarousel.ppro
```
*(Or unzip and run `bash ./scripts/install-mac.sh` in Terminal — full steps in `README-MAC.txt` and [INSTALL.md](./INSTALL.md).)*

> Browse all releases: **[GitHub Releases (v1.1.0)](https://github.com/dsurja651-tech/NanuCarousel-3D-Studio/releases/tag/v1.1.0)** • Full manual guide: **[INSTALL.md](./INSTALL.md)**

---

## Live 3D Motion Demo (16:9 Long Video + 9:16 Reels / Shorts)

![NanuCarousel 3D Studio Motion Demo](./assets/demo.gif)

> **▶ Watch crisp HD motion demo:** [Download / View `demo.mp4`](./assets/demo.mp4)
> *(Shows both **16:9 YouTube talking-head** and **9:16 Reels/Shorts** simulated composite edits with transparent-alpha NanuCarousel 3D overlays.)*

<details>
<summary><b>📸 View Adobe Premiere Pro / After Effects Panel UI (with Video Trim Badge)</b></summary>

<p align="center">
  <img src="./assets/ui-preview.png" alt="NanuCarousel 3D Studio Panel UI" width="380" />
</p>
</details>

---

## Key Features

- **115 Original 3D Carousel Variants**
  - **World Pro Editors Playlist (15 Signature Styles):** Apple Keynote Flow, Documentary Hook, Creator Orbit Hook, Streaming Title Wall, Luxury Product Spin, Sneaker Drop Snap, Music Video Gyro, Podcast Guest Wheel, IMAX Intro Tunnel, Lookbook Card Fan, Sports Highlight Vortex, 3D Globe Showcase, App Promo Deck, Concert LED Panorama, Infinity Brand Loop.
  - **Pro 3D Presets Library (100 Variants × 10 Categories):** Orbit & Rings, Cover Flow, Reels & Hero, Helix & Spiral, Vertical, Sphere & Drum, Dual & Gyro, Tunnel & Depth, Panorama Wall, Infinity & Pro — with Search bar, Category tabs, and `Random` preset button.
- **20 Real 3D Geometry Engines** — `orbit`, `tilt`, `ferris`, `hero`, `helix`, `coverflow`, `stack`, `fan`, `cylinder`, `sphere`, `double_ring`, `cross`, `tunnel`, `v_corridor`, `staircase`, `ribbon`, `pendulum_arc`, `dome`, `grid_wave`, `showcase_depth`.
- **Live Video & Image Cards + Built-In Video Trimmer (In / Out)** — Drop **PNG, JPG, WebP, MP4, WebM, MOV** directly into the 3D viewport or use the native Adobe CEP file picker. When adding a video, the **Trim Video Modal** automatically opens so you can pick the exact **Start (In)** and **End (Out)** segment with live preview, clickable timeline scrubbing, `Set In` / `Set Out` buttons, and `Use Full` shortcut. Click **`✂`** on any video chip to re-trim anytime — both live 3D playback and final Turbo exports lock cleanly to your selected segment.
- **Turbo Direct Raw-RGBA Export Engine** — Streams `gl.readPixels()` directly into `ffmpeg` stdin (**0 PNG encoding, 0 Base64, 0 temp files**), exporting:
  - **Transparent Alpha ProRes 4444 (`.mov`)** straight onto the active Premiere Pro / After Effects playhead (`1080×1920`, `1920×1080`, `1080×1080`).
  - **H.264 (`.mp4`)** using **Apple VideoToolbox (`h264_videotoolbox`)** on macOS (Intel & all Apple Silicon M-series Macs — Air, Base, Pro, Max, Ultra) with automatic `libx264` fallback on Windows or unsupported encoders.
- **100% Offline** — Three.js is bundled locally inside `vendor/three.min.js`.
- **Full Creative Controls** — Card Count (`3–12`), Radius, Width/Height, Camera Tilt, Camera Roll, Perspective (FOV), Motion (`Continuous Spin` / `Snap-to-Card` / `Pendulum`), 6 Easing Curves (`Smooth`, `Ease In-Out`, `Bounce`, `Elastic`, `Expo Snap`, `Linear`), 7 Frame Styles, Accent Color, Background (`Transparent Alpha` / `Dark` / `Green Screen` / `Blue Screen`), and Duration (`2–15s`).

---

## Installation

### Windows (Premiere Pro & After Effects)
1. Install **FFmpeg** (if not installed): `winget install Gyan.FFmpeg`
2. Run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\install-windows.ps1
   ```
   *(This copies the extension into `%APPDATA%\Adobe\CEP\extensions\com.nanucarousel.ppro` and enables `PlayerDebugMode=1`.)*
3. Restart Premiere Pro / After Effects and open **`Window > Extensions > NanuCarousel 3D Studio`**.

### macOS / MacBook (All Macs — Intel & Apple Silicon M-Series)
1. Install **FFmpeg** via Homebrew: `brew install ffmpeg`
2. Clone the repository and run the installer script:
   ```bash
   git clone https://github.com/dsurja651-tech/NanuCarousel-3D-Studio.git
   cd NanuCarousel-3D-Studio
   chmod +x scripts/install-mac.sh && ./scripts/install-mac.sh
   ```
   *(Copies to `~/Library/Application Support/Adobe/CEP/extensions/com.nanucarousel.ppro` and enables `PlayerDebugMode`.)*
3. Restart Premiere Pro / After Effects and open **`Window > Extensions > NanuCarousel 3D Studio`**.

---

## Easy 1-Command Updates (Windows & MacBook)

Whenever new presets or improvements are pushed to GitHub:
- **MacBook:**
  ```bash
  cd NanuCarousel-3D-Studio && git pull && ./scripts/install-mac.sh
  ```
- **Windows:**
  ```powershell
  cd NanuCarousel-3D-Studio; git pull; powershell -ExecutionPolicy Bypass -File .\scripts\install-windows.ps1
  ```
Then reload the panel inside Premiere Pro.

---

## Browser Preview (No Adobe Needed)

```bash
python -m http.server 8095 --bind 127.0.0.1
```
Open `http://127.0.0.1:8095/` in Chrome/Edge/Safari and use **Export Video** to download `.webm`.

---

## Copyright & Ownership

**Copyright © 2026 Nanu Panda (`@dsurja651-tech`). All Rights Reserved.**

See [LICENSE](./LICENSE) for full terms. Unauthorized copying, rebranding, or resale of this extension is strictly prohibited.
- **Author:** Nanu Panda (`@dsurja651-tech`)
- **GitHub:** https://github.com/dsurja651-tech/NanuCarousel-3D-Studio
- **YouTube:** https://youtube.com/@NANU-PANDA
- **Third-Party Library:** Bundled Three.js (`vendor/three.min.js`) is © Three.js Authors under the MIT License.
