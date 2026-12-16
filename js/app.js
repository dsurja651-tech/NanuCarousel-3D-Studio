/*!
 * NanuCarousel 3D Studio — 115 Pro Variants across 20 Real 3D Geometry Engines
 * Copyright (c) 2026 Nanu Panda (@dsurja651-tech). All rights reserved.
 * Official GitHub:  https://github.com/dsurja651-tech/NanuCarousel-3D-Studio
 * Official Channel: https://youtube.com/@NANU-PANDA
 * Unauthorized copying, rebranding, or resale is strictly prohibited.
 */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const host = window.NRCEP;
  const CATALOG = window.NCPresets;
  const PRESET_LIST = CATALOG.LIST;
  const PRO_PLAYLIST = CATALOG.PRO_PLAYLIST || [];
  const CATEGORIES = CATALOG.CATEGORIES;

  const state = {
    preset: PRESET_LIST[0].id,
    cat: "all",
    query: "",
    mode: "orbit",
    count: 6,
    radius: 4.4,
    cardW: 1.85,
    cardH: 2.55,
    pitch: 12,
    roll: 0,
    fov: 46,
    anim: "spin",
    ease: "smooth",
    frame: "neon",
    bg: "transparent",
    duration: 5,
    res: "1080x1920",
    accent: "#8b5cf6",
    playing: true,
    t: 0,
    yawDrag: 0,
    pitchDrag: 0,
    cards: [],
  };

  // Three.js scene
  const vp = $("viewport");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(state.fov, 16 / 9, 0.1, 120);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  vp.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x202030, 1.15));
  const key = new THREE.DirectionalLight(0xffffff, 0.85);
  key.position.set(5, 8, 9);
  scene.add(key);

  const carouselGroup = new THREE.Group();
  scene.add(carouselGroup);
  let cardMeshes = [];

  let toastTimer = null;
  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function makeDemoCard(idx) {
    const palettes = [
      ["#7c3aed", "#ec4899", "HOOK #01", "VIRAL REEL"],
      ["#0284c7", "#06b6d4", "SCENE #02", "CINEMATIC"],
      ["#d97706", "#facc15", "GOLD #03", "3D ORBIT"],
      ["#059669", "#34d399", "CLIP #04", "SMOOTH EASE"],
      ["#dc2626", "#fb7185", "EPIC #05", "HIGHLIGHT"],
      ["#4f46e5", "#818cf8", "DROP #06", "SHOWCASE"],
    ];
    const [c1, c2, top, big] = palettes[idx % palettes.length];
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 700;
    const g = c.getContext("2d");
    const gr = g.createLinearGradient(0, 0, 512, 700);
    gr.addColorStop(0, c1);
    gr.addColorStop(1, c2);
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 700);

    g.fillStyle = "rgba(255,255,255,0.12)";
    g.beginPath();
    g.moveTo(0, 0); g.lineTo(360, 0); g.lineTo(140, 700); g.lineTo(0, 700);
    g.closePath(); g.fill();

    g.fillStyle = "rgba(0,0,0,0.28)";
    g.fillRect(36, 480, 440, 150);

    g.fillStyle = "rgba(255,255,255,0.92)";
    g.font = "900 138px system-ui, sans-serif";
    g.textAlign = "center";
    g.fillText(`0${(idx % 9) + 1}`, 256, 300);

    g.font = "800 30px system-ui, sans-serif";
    g.fillStyle = "rgba(255,255,255,0.88)";
    g.fillText(top, 256, 535);
    g.font = "900 44px system-ui, sans-serif";
    g.fillStyle = "#fff";
    g.fillText(big, 256, 595);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return { name: `Demo ${idx + 1}`, tex, isDemo: true };
  }

  function paintFramedMedia(c, source, srcW, srcH, frameStyle, accentHex) {
    const g = c.getContext("2d");
    const r = frameStyle === "minimal" ? 12 : frameStyle === "cinema" ? 6 : 34;
    const pad = frameStyle === "clean" || frameStyle === "minimal" ? 0 : 14;
    g.clearRect(0, 0, c.width, c.height);
    g.save();
    const x = pad, y = pad, w = c.width - pad * 2, h = c.height - pad * 2;
    const pathRound = () => {
      g.beginPath();
      g.moveTo(x + r, y);
      g.arcTo(x + w, y, x + w, y + h, r);
      g.arcTo(x + w, y + h, x, y + h, r);
      g.arcTo(x, y + h, x, y, r);
      g.arcTo(x, y, x + w, y, r);
      g.closePath();
    };
    pathRound();
    g.clip();
    if (srcW > 0 && srcH > 0) {
      const ir = srcW / srcH;
      const cr = w / h;
      let sx = 0, sy = 0, sw = srcW, sh = srcH;
      if (ir > cr) { sw = srcH * cr; sx = (srcW - sw) / 2; }
      else { sh = srcW / cr; sy = (srcH - sh) / 2; }
      g.drawImage(source, sx, sy, sw, sh, x, y, w, h);
    }
    if (frameStyle === "glass") {
      const shn = g.createLinearGradient(0, 0, w, h);
      shn.addColorStop(0, "rgba(255,255,255,0.22)");
      shn.addColorStop(0.45, "rgba(255,255,255,0.03)");
      shn.addColorStop(1, "rgba(255,255,255,0.12)");
      g.fillStyle = shn;
      g.fillRect(x, y, w, h);
    }
    g.restore();

    if (frameStyle === "neon" || frameStyle === "gold" || frameStyle === "cyber" || frameStyle === "glass" || frameStyle === "cinema") {
      pathRound();
      if (frameStyle === "gold") { g.strokeStyle = "#facc15"; g.lineWidth = 10; }
      else if (frameStyle === "glass") { g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 8; }
      else if (frameStyle === "cinema") { g.strokeStyle = accentHex; g.lineWidth = 6; }
      else if (frameStyle === "cyber") { g.strokeStyle = accentHex; g.lineWidth = 12; g.setLineDash([42, 16]); }
      else { g.strokeStyle = accentHex; g.lineWidth = 10; }
      g.stroke();
      g.setLineDash([]);
    }
  }

  function makeRoundedCardTexture(srcCard, frameStyle, accentHex) {
    const ch = Math.max(256, Math.round(512 * (state.cardH / state.cardW)));
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = ch;
    if (srcCard.isVideo && srcCard.videoEl) {
      const v = srcCard.videoEl;
      if (v.readyState >= 2) {
        paintFramedMedia(c, v, v.videoWidth, v.videoHeight, frameStyle, accentHex);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      return { tex, canvas: c, videoEl: v };
    }
    const img = srcCard.tex?.image;
    if (!img || !img.width) return { tex: srcCard.tex, canvas: null, videoEl: null };
    paintFramedMedia(c, img, img.width, img.height, frameStyle, accentHex);
    const out = new THREE.CanvasTexture(c);
    out.encoding = THREE.sRGBEncoding;
    return { tex: out, canvas: null, videoEl: null };
  }

  function escHtml(s) {
    return String(s || "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function fmtSec(s) {
    return `${Math.max(0, Number(s) || 0).toFixed(1)}s`;
  }

  function getTrimBounds(card) {
    const dur = Math.max(0.1, Number(card?.duration || card?.videoEl?.duration) || 0.1);
    const start = Math.max(0, Math.min(dur - 0.1, Number(card?.trimStart) || 0));
    const rawEnd = card?.trimEnd != null && Number.isFinite(Number(card.trimEnd)) ? Number(card.trimEnd) : dur;
    const end = Math.max(Math.min(dur, start + 0.1), Math.min(dur, rawEnd));
    return { start, end, span: Math.max(0.1, end - start), dur };
  }

  function isCardTrimmed(card) {
    if (!card || !card.isVideo) return false;
    const { start, end, dur } = getTrimBounds(card);
    return start > 0.05 || end < dur - 0.05;
  }

  function refreshVideoTextures() {
    for (const m of cardMeshes) {
      const ud = m.userData;
      const c = ud.card;
      if (ud.videoEl && ud.canvas && ud.videoEl.readyState >= 2) {
        if (state.playing && c && c.isVideo && !ud.videoEl.seeking) {
          const { start, end } = getTrimBounds(c);
          const cur = ud.videoEl.currentTime;
          if (cur < start - 0.04 || cur >= end - 0.04) {
            try { ud.videoEl.currentTime = start; } catch {}
          }
        }
        paintFramedMedia(ud.canvas, ud.videoEl, ud.videoEl.videoWidth, ud.videoEl.videoHeight, state.frame, state.accent);
        m.material.map.needsUpdate = true;
      }
    }
  }

  function syncVideoPlayback(playing) {
    for (const c of state.cards) {
      if (c.isVideo && c.videoEl) {
        if (playing) {
          const { start, end } = getTrimBounds(c);
          if (c.videoEl.currentTime < start - 0.03 || c.videoEl.currentTime >= end - 0.04) {
            try { c.videoEl.currentTime = start; } catch {}
          }
          c.videoEl.play().catch(() => {});
        } else {
          c.videoEl.pause();
        }
      }
    }
  }

  function seekVideosTo(tSec) {
    const jobs = [];
    for (const c of state.cards) {
      if (c.isVideo && c.videoEl && (c.duration > 0 || c.videoEl.duration > 0)) {
        const v = c.videoEl;
        const { start, end, span } = getTrimBounds(c);
        const offset = ((tSec % span) + span) % span;
        const target = Math.max(start, Math.min(Math.max(start, end - 0.02), start + offset));
        if (Math.abs(v.currentTime - target) < 0.015) continue;
        jobs.push(new Promise((resolve) => {
          let done = false;
          const finish = () => { if (!done) { done = true; v.removeEventListener("seeked", finish); resolve(); } };
          v.addEventListener("seeked", finish);
          try { v.currentTime = target; } catch { finish(); }
          setTimeout(finish, 180);
        }));
      }
    }
    return Promise.all(jobs);
  }

  function cleanupCard(card) {
    if (!card) return;
    if (card.videoEl) {
      try { card.videoEl.pause(); card.videoEl.src = ""; } catch {}
    }
    if (card.objectUrl) {
      try { URL.revokeObjectURL(card.objectUrl); } catch {}
    }
  }

  function initDemoCards() {
    state.cards = [];
    for (let i = 0; i < 6; i++) state.cards.push(makeDemoCard(i));
    renderCardChips();
    rebuildCarousel();
  }

  function renderCardChips() {
    const row = $("cardList");
    row.innerHTML = state.cards.map((c, idx) => {
      const shortName = escHtml(c.name.slice(0, 12));
      const trimBadge = c.isVideo && isCardTrimmed(c)
        ? `<span class="chip-trim">${c.trimStart.toFixed(1)}–${c.trimEnd.toFixed(1)}s</span>`
        : "";
      const trimBtn = c.isVideo
        ? `<button data-trim="${idx}" title="Trim video (In / Out)">✂</button>`
        : "";
      return `
      <div class="media-chip">
        <span>${c.isVideo ? "🎬 " : ""}${shortName}</span>
        ${trimBadge}
        ${trimBtn}
        <button data-rm="${idx}" title="Remove">×</button>
      </div>`;
    }).join("");
    row.querySelectorAll("[data-trim]").forEach((btn) => {
      btn.onclick = () => {
        const i = Number(btn.dataset.trim);
        const card = state.cards[i];
        if (card && card.isVideo) openTrimModal({ mode: "edit", card });
      };
    });
    row.querySelectorAll("[data-rm]").forEach((btn) => {
      btn.onclick = () => {
        const i = Number(btn.dataset.rm);
        if (state.cards.length <= 1) return toast("Keep at least 1 card!");
        cleanupCard(state.cards[i]);
        state.cards.splice(i, 1);
        renderCardChips();
        rebuildCarousel();
      };
    });
  }

  function rebuildCarousel() {
    for (const m of cardMeshes) {
      carouselGroup.remove(m);
      m.geometry.dispose();
      if (m.material.map) m.material.map.dispose();
      m.material.dispose();
    }
    cardMeshes = [];

    const n = state.count;
    const geo = new THREE.PlaneGeometry(state.cardW, state.cardH);
    for (let i = 0; i < n; i++) {
      const srcCard = state.cards[i % state.cards.length];
      const built = makeRoundedCardTexture(srcCard, state.frame, state.accent);
      const mat = new THREE.MeshBasicMaterial({ map: built.tex, transparent: true, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(geo.clone(), mat);
      mesh.userData = { index: i, baseAngle: (i / n) * Math.PI * 2, canvas: built.canvas, videoEl: built.videoEl, card: srcCard };
      carouselGroup.add(mesh);
      cardMeshes.push(mesh);
    }
    applyBackground();
    refreshVideoTextures();
    updateCarouselPose();
  }

  function applyBackground() {
    vp.classList.toggle("checker", state.bg === "transparent");
    if (state.bg === "transparent") renderer.setClearColor(0x000000, 0);
    else if (state.bg === "dark") renderer.setClearColor(0x090b12, 1);
    else if (state.bg === "green") renderer.setClearColor(0x00ff00, 1);
    else if (state.bg === "blue") renderer.setClearColor(0x0000ff, 1);
  }

  function easeFn(u, kind) {
    u = Math.max(0, Math.min(1, u));
    if (kind === "linear") return u;
    if (kind === "easeInOut") return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    if (kind === "expo") return u === 1 ? 1 : 1 - Math.pow(2, -10 * u);
    if (kind === "bounce") {
      const c1 = 1.70158, c3 = c1 + 1;
      return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
    }
    if (kind === "elastic") {
      if (u === 0 || u === 1) return u;
      return Math.pow(2, -9 * u) * Math.sin((u * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
    }
    return 1 - Math.pow(1 - u, 3);
  }

  function computeSpinAngle(u) {
    const n = state.count;
    if (state.anim === "pendulum") {
      return Math.sin(u * Math.PI * 2) * (Math.PI * 0.65);
    }
    if (state.anim === "snap") {
      const step = u * n;
      const idx = Math.floor(step);
      const frac = step - idx;
      const move = frac < 0.42 ? 0 : easeFn((frac - 0.42) / 0.58, state.ease);
      return ((idx + move) / n) * Math.PI * 2;
    }
    return easeFn(u, state.ease === "smooth" ? "linear" : state.ease) * Math.PI * 2;
  }

  function updateCarouselPose() {
    const u = (state.t % state.duration) / state.duration;
    const spin = computeSpinAngle(u) + state.yawDrag;
    const n = cardMeshes.length;
    const R = state.radius;

    camera.fov = state.fov;
    camera.updateProjectionMatrix();
    const dist = Math.max(7.2, R * 2.25);
    const pitchRad = ((state.pitch + state.pitchDrag) * Math.PI) / 180;
    camera.position.set(0, Math.sin(pitchRad) * dist, Math.cos(pitchRad) * dist);
    camera.up.set(Math.sin((state.roll * Math.PI) / 180), Math.cos((state.roll * Math.PI) / 180), 0);
    camera.lookAt(0, 0, 0);

    for (let i = 0; i < n; i++) {
      const m = cardMeshes[i];
      const baseA = m.userData.baseAngle;
      const a = baseA + spin;
      const s = ((i / n + u) % 1 + 1) % 1; // 0..1 continuous cycle

      switch (state.mode) {
        case "ferris": {
          m.position.set(0, Math.sin(a) * R, Math.cos(a) * R);
          m.rotation.set(0, 0, 0);
          m.scale.setScalar(0.84 + ((Math.cos(a) + 1) / 2) * 0.28);
          break;
        }
        case "helix": {
          m.position.set(Math.sin(a) * R, Math.sin(a * 2 + u * Math.PI * 2) * 1.25, Math.cos(a) * R);
          m.rotation.set(0, a, 0);
          m.scale.setScalar(1.0);
          break;
        }
        case "tilt": {
          m.position.set(Math.sin(a) * R, Math.sin(a) * 0.72, Math.cos(a) * R);
          m.rotation.set(0, a, -0.11 * Math.cos(a));
          m.scale.setScalar(1.0);
          break;
        }
        case "hero": {
          m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
          m.rotation.set(0, a, 0);
          m.scale.setScalar(0.76 + Math.pow(Math.max(0, Math.cos(a)), 3) * 0.48);
          break;
        }
        case "coverflow": {
          // Apple-style horizontal cover flow deck with angled side cards
          const raw = ((i / n) - u) % 1;
          let slot = raw;
          if (slot > 0.5) slot -= 1;
          if (slot < -0.5) slot += 1;
          const rel = slot * n;
          const x = Math.sign(rel) * (Math.abs(rel) > 0.15 ? 1.45 + Math.abs(rel) * 0.92 : Math.abs(rel) * 9.5);
          const z = Math.abs(rel) < 0.35 ? 1.6 - Math.abs(rel) * 3.0 : -1.2 - Math.abs(rel) * 0.6;
          const ry = Math.max(-1.05, Math.min(1.05, -rel * 0.88));
          m.position.set(x * (R / 4.0), 0, z);
          m.rotation.set(0, ry, 0);
          m.scale.setScalar(Math.max(0.68, 1.15 - Math.abs(rel) * 0.14));
          break;
        }
        case "stack": {
          const ord = ((i - u * n) % n + n) % n;
          const top = ord < 0.9 ? ord : 0;
          const x = ord < 0.9 ? Math.sin(top * Math.PI) * R * 1.1 : (ord - 1) * 0.12;
          const z = -ord * 0.45 + (ord < 0.9 ? Math.sin(top * Math.PI) * 1.4 : 1.0);
          const ry = ord < 0.9 ? -top * 0.65 : -0.04 * ord;
          m.position.set(x, ord * -0.06, z);
          m.rotation.set(0, ry, (ord % 2 === 0 ? 1 : -1) * 0.03);
          m.scale.setScalar(Math.max(0.75, 1.08 - ord * 0.05));
          break;
        }
        case "fan": {
          const spread = ((i / Math.max(1, n - 1)) - 0.5) * 1.45 + Math.sin(u * Math.PI * 2) * 0.25;
          m.position.set(Math.sin(spread) * R * 1.1, Math.cos(spread) * R * 0.55 - R * 0.45, Math.cos(spread) * 1.2 - Math.abs(spread) * 0.4);
          m.rotation.set(0, 0, -spread * 0.72);
          m.scale.setScalar(0.95);
          break;
        }
        case "cylinder": {
          const row = i % 2;
          const colA = (Math.floor(i / 2) / Math.ceil(n / 2)) * Math.PI * 2 + spin;
          m.position.set(Math.sin(colA) * R, (row === 0 ? 1.15 : -1.15), Math.cos(colA) * R);
          m.rotation.set(0, colA, 0);
          m.scale.setScalar(0.92);
          break;
        }
        case "sphere": {
          // Fibonacci sphere distribution orbiting around Y
          const yOff = 1 - (i / Math.max(1, n - 1)) * 2;
          const radAtY = Math.sqrt(Math.max(0, 1 - yOff * yOff));
          const theta = i * 2.3999632 + spin;
          m.position.set(Math.cos(theta) * radAtY * R * 0.9, yOff * R * 0.68, Math.sin(theta) * radAtY * R * 0.9);
          m.lookAt(0, 0, 0);
          m.rotation.y += Math.PI;
          m.scale.setScalar(0.85);
          break;
        }
        case "double_ring": {
          const outer = i % 2 === 0;
          const ang2 = outer ? a : -a + 0.35;
          const rad2 = outer ? R : R * 0.66;
          const y2 = outer ? 0.65 : -0.85;
          m.position.set(Math.sin(ang2) * rad2, y2, Math.cos(ang2) * rad2);
          m.rotation.set(0, ang2, 0);
          m.scale.setScalar(outer ? 0.94 : 0.78);
          break;
        }
        case "cross": {
          if (i % 2 === 0) {
            m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
            m.rotation.set(0, a, 0);
          } else {
            m.position.set(Math.sin(-a) * R * 0.88, Math.cos(-a) * R * 0.88, Math.sin(-a) * R * 0.35);
            m.rotation.set(-a * 0.4, 0, a);
          }
          m.scale.setScalar(0.9);
          break;
        }
        case "tunnel": {
          const z = (s * 18) - 11;
          const ta = baseA * 2 + u * Math.PI * 2;
          m.position.set(Math.cos(ta) * (R * 0.72), Math.sin(ta) * (R * 0.52), z);
          m.rotation.set(0, -Math.cos(ta) * 0.25, ta + Math.PI / 2);
          m.scale.setScalar(0.75 + Math.max(0, (z + 11) / 22) * 0.35);
          break;
        }
        case "v_corridor": {
          const side = i % 2 === 0 ? -1 : 1;
          const z = (s * 16) - 10;
          m.position.set(side * (R * 0.65 + (1 - s) * 0.9), 0, z);
          m.rotation.set(0, side * -0.95, 0);
          m.scale.setScalar(0.85 + s * 0.22);
          break;
        }
        case "staircase": {
          const yStep = ((i / n - 0.5) * 4.4) + Math.sin(u * Math.PI * 2) * 0.4;
          m.position.set(Math.sin(a) * R * 0.92, yStep, Math.cos(a) * R * 0.92);
          m.rotation.set(0, a, 0);
          m.scale.setScalar(0.88);
          break;
        }
        case "ribbon": {
          // Infinity / Figure-8 Lemniscate curve!
          const t8 = a;
          const x = Math.sin(t8) * R * 1.15;
          const y = Math.sin(t8 * 2) * 1.45;
          const z = Math.cos(t8) * R * 0.65;
          m.position.set(x, y, z);
          m.rotation.set(0, t8 * 0.5, Math.cos(t8 * 2) * 0.16);
          m.scale.setScalar(0.86 + (z / (R + 1)) * 0.2);
          break;
        }
        case "pendulum_arc": {
          const angP = ((i / Math.max(1, n - 1)) - 0.5) * 2.2 + Math.sin(u * Math.PI * 2) * 0.45;
          m.position.set(Math.sin(angP) * R, -Math.cos(angP) * R * 0.72 + R * 0.45, Math.cos(angP) * 1.6);
          m.rotation.set(0, 0, angP * 0.4);
          m.scale.setScalar(0.95);
          break;
        }
        case "dome": {
          const phi = Math.PI * 0.22 + (i % 2) * 0.22;
          m.position.set(Math.sin(a) * R * Math.cos(phi), Math.sin(phi) * R * 0.65 - 0.4, Math.cos(a) * R * Math.cos(phi));
          m.lookAt(0, -1.2, 0);
          m.rotation.y += Math.PI;
          m.scale.setScalar(0.9);
          break;
        }
        case "grid_wave": {
          const tW = ((i / Math.max(1, n - 1)) - 0.5) * 2.1;
          const x = tW * R * 1.15;
          const z = -Math.cos(tW * 1.2) * R * 0.35 + R * 0.3;
          const y = Math.sin(tW * 3 + u * Math.PI * 2) * 0.95;
          m.position.set(x, y, z);
          m.rotation.set(0, -tW * 0.5, Math.cos(tW * 3 + u * Math.PI * 2) * 0.08);
          m.scale.setScalar(0.95);
          break;
        }
        case "showcase_depth": {
          // Curved panorama amphitheater (Netflix / IMAX style)
          const tS = ((i / n) - u + 1.5) % 1 - 0.5;
          const angS = tS * Math.PI * 1.15;
          m.position.set(Math.sin(angS) * R * 1.18, 0, Math.cos(angS) * R * 0.75 - 1.2);
          m.rotation.set(0, -angS * 0.8, 0);
          m.scale.setScalar(0.84 + Math.max(0, Math.cos(angS)) * 0.32);
          break;
        }
        default: {
          m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
          m.rotation.set(0, a, 0);
          m.scale.setScalar(1.0);
        }
      }
    }
    $("scrubber").value = u.toFixed(3);
    $("timeLabel").textContent = `${state.t.toFixed(1)}s / ${state.duration}s`;
  }

  function resizeViewport() {
    const r = vp.getBoundingClientRect();
    if (!r.width || !r.height) return;
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resizeViewport);

  let dragging = false, lx = 0, ly = 0;
  vp.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; });
  window.addEventListener("pointerup", () => { dragging = false; });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    state.yawDrag += (e.clientX - lx) * 0.008;
    state.pitchDrag = Math.max(-35, Math.min(45, state.pitchDrag + (e.clientY - ly) * 0.25));
    lx = e.clientX; ly = e.clientY;
    updateCarouselPose();
  });

  let lastT = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    if (state.playing) {
      state.t = (state.t + dt) % state.duration;
      updateCarouselPose();
    }
    refreshVideoTextures();
    renderer.render(scene, camera);
  }

  // ─── Video Trim (In / Out) Modal ───
  const trimState = {
    open: false,
    mode: "add", // "add" | "edit"
    card: null,
    queue: [],
    qIndex: 0,
    qTotal: 0,
    dur: 1,
    inSec: 0,
    outSec: 1,
    wasPlaying: true,
    draggingTrack: false,
  };

  function updateTrimUI() {
    const dur = Math.max(0.1, trimState.dur);
    const inPct = (trimState.inSec / dur) * 100;
    const outPct = (trimState.outSec / dur) * 100;
    $("trimSel").style.left = `${inPct}%`;
    $("trimSel").style.width = `${Math.max(1, outPct - inPct)}%`;
    $("trimStartRange").value = trimState.inSec.toFixed(2);
    $("trimEndRange").value = trimState.outSec.toFixed(2);
    $("trimStartNum").value = trimState.inSec.toFixed(1);
    $("trimEndNum").value = trimState.outSec.toFixed(1);
    $("trimLenLabel").textContent = `Selected: ${fmtSec(trimState.outSec - trimState.inSec)}`;
    $("trimDurLabel").textContent = fmtSec(dur);
    const tv = $("trimVideo");
    const cur = Math.max(0, Math.min(dur, tv.currentTime || 0));
    $("trimPlayhead").style.left = `${(cur / dur) * 100}%`;
    $("trimCurLabel").textContent = fmtSec(cur);
    $("trimPlayBtn").textContent = tv.paused ? "▶" : "⏸";
  }

  function seekTrimPreview(t) {
    const tv = $("trimVideo");
    const clamped = Math.max(0, Math.min(trimState.dur, t));
    try { tv.currentTime = clamped; } catch {}
    updateTrimUI();
  }

  function setTrimIn(val) {
    const minSpan = Math.min(0.1, trimState.dur);
    trimState.inSec = Math.max(0, Math.min(trimState.outSec - minSpan, Number(val) || 0));
    seekTrimPreview(trimState.inSec);
  }

  function setTrimOut(val) {
    const minSpan = Math.min(0.1, trimState.dur);
    trimState.outSec = Math.min(trimState.dur, Math.max(trimState.inSec + minSpan, Number(val) || trimState.dur));
    seekTrimPreview(Math.max(trimState.inSec, trimState.outSec - 0.02));
  }

  function closeTrimModal(restorePlayback) {
    const tv = $("trimVideo");
    trimState.open = false;
    trimState.card = null;
    try { tv.pause(); tv.removeAttribute("src"); tv.load(); } catch {}
    $("trimModal").hidden = true;
    if (restorePlayback) {
      state.playing = trimState.wasPlaying;
      syncVideoPlayback(state.playing);
      $("playBtn").textContent = state.playing ? "⏸" : "▶";
    }
  }

  function openTrimModal(opts) {
    const tv = $("trimVideo");
    if (!trimState.open) {
      trimState.wasPlaying = state.playing;
      state.playing = false;
      syncVideoPlayback(false);
      $("playBtn").textContent = "▶";
    }
    trimState.open = true;
    trimState.mode = opts.mode;
    trimState.card = opts.card;
    const dur = Math.max(0.1, Number(opts.card.duration || opts.card.videoEl?.duration) || 0.1);
    trimState.dur = dur;
    trimState.inSec = opts.mode === "edit" ? getTrimBounds(opts.card).start : 0;
    trimState.outSec = opts.mode === "edit" ? getTrimBounds(opts.card).end : dur;

    $("trimTitle").textContent = opts.mode === "edit" ? "✂ Edit Video Trim" : "✂ Trim Video Before Adding";
    $("trimFileName").textContent = opts.card.name;
    $("trimSaveBtn").textContent = opts.mode === "edit" ? "Save Trim" : "Add to Carousel";
    $("trimCancelBtn").textContent = opts.mode === "edit" ? "Cancel" : (trimState.queue.length > 0 ? "Skip" : "Cancel");
    if (opts.mode === "add" && trimState.qTotal > 1) {
      $("trimQueueBadge").hidden = false;
      $("trimQueueBadge").textContent = `${trimState.qIndex} / ${trimState.qTotal}`;
    } else {
      $("trimQueueBadge").hidden = true;
    }

    const step = dur > 60 ? 0.1 : 0.05;
    ["trimStartRange", "trimEndRange"].forEach((id) => {
      $(id).min = "0";
      $(id).max = dur.toFixed(2);
      $(id).step = String(step);
    });
    ["trimStartNum", "trimEndNum"].forEach((id) => {
      $(id).min = "0";
      $(id).max = dur.toFixed(1);
      $(id).step = "0.1";
    });

    tv.src = opts.card.objectUrl;
    tv.muted = true;
    tv.playsInline = true;
    tv.onloadedmetadata = () => {
      if (!trimState.open) return;
      seekTrimPreview(trimState.inSec);
      tv.play().catch(() => {});
      updateTrimUI();
    };
    $("trimModal").hidden = false;
    updateTrimUI();
    tv.load();
  }

  function advanceTrimQueue(addedCountSoFar) {
    if (trimState.queue.length > 0) {
      const next = trimState.queue.shift();
      trimState.qIndex++;
      openTrimModal({ mode: "add", card: next });
      return;
    }
    closeTrimModal(true);
    if (addedCountSoFar > 0) {
      state.count = Math.min(12, Math.max(3, state.cards.length));
      $("c_count").value = state.count;
      $("v_count").textContent = state.count;
      renderCardChips();
      rebuildCarousel();
      syncVideoPlayback(state.playing);
      toast(`Added ${addedCountSoFar} media item(s) to 3D Carousel!`);
    }
  }

  let trimAddedInBatch = 0;
  function commitPendingVideo(useFull) {
    const card = trimState.card;
    if (!card) return;
    const tIn = useFull ? 0 : trimState.inSec;
    const tOut = useFull ? trimState.dur : trimState.outSec;
    if (trimState.mode === "edit") {
      card.trimStart = tIn;
      card.trimEnd = tOut;
      try { card.videoEl.currentTime = tIn; } catch {}
      closeTrimModal(true);
      refreshVideoTextures();
      renderCardChips();
      toast(`Trim saved: ${fmtSec(tIn)} – ${fmtSec(tOut)}`);
      return;
    }
    if (state.cards.every((c) => c.isDemo)) state.cards = [];
    card.trimStart = tIn;
    card.trimEnd = tOut;
    card.videoEl.loop = true;
    try { card.videoEl.currentTime = tIn; } catch {}
    state.cards.push(card);
    trimAddedInBatch++;
    renderCardChips();
    rebuildCarousel();
    advanceTrimQueue(trimAddedInBatch);
  }

  function skipPendingVideo() {
    if (trimState.mode === "edit") {
      closeTrimModal(true);
      return;
    }
    cleanupCard(trimState.card);
    advanceTrimQueue(trimAddedInBatch);
  }

  // Keep preview looping tightly inside [inSec, outSec] while modal is open
  $("trimVideo").addEventListener("timeupdate", () => {
    if (!trimState.open) return;
    const tv = $("trimVideo");
    if (!tv.paused && !tv.seeking && tv.currentTime >= trimState.outSec - 0.03) {
      try { tv.currentTime = trimState.inSec; } catch {}
    }
    updateTrimUI();
  });
  $("trimVideo").addEventListener("play", updateTrimUI);
  $("trimVideo").addEventListener("pause", updateTrimUI);
  $("trimPlayBtn").onclick = () => {
    const tv = $("trimVideo");
    if (tv.paused) {
      if (tv.currentTime < trimState.inSec || tv.currentTime >= trimState.outSec - 0.05) {
        try { tv.currentTime = trimState.inSec; } catch {}
      }
      tv.play().catch(() => {});
    } else {
      tv.pause();
    }
    updateTrimUI();
  };
  $("trimReplayBtn").onclick = () => {
    const tv = $("trimVideo");
    try { tv.currentTime = trimState.inSec; } catch {}
    tv.play().catch(() => {});
    updateTrimUI();
  };
  $("trimSetInBtn").onclick = () => setTrimIn($("trimVideo").currentTime);
  $("trimSetOutBtn").onclick = () => setTrimOut($("trimVideo").currentTime);
  $("trimStartRange").oninput = (e) => setTrimIn(e.target.value);
  $("trimEndRange").oninput = (e) => setTrimOut(e.target.value);
  $("trimStartNum").onchange = (e) => setTrimIn(e.target.value);
  $("trimEndNum").onchange = (e) => setTrimOut(e.target.value);
  $("trimSaveBtn").onclick = () => commitPendingVideo(false);
  $("trimFullBtn").onclick = () => commitPendingVideo(true);
  $("trimCancelBtn").onclick = skipPendingVideo;
  $("trimCloseBtn").onclick = skipPendingVideo;

  function scrubTrackEvent(e) {
    const rect = $("trimTrack").getBoundingClientRect();
    if (!rect.width) return;
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekTrimPreview(frac * trimState.dur);
  }
  $("trimTrack").addEventListener("pointerdown", (e) => {
    trimState.draggingTrack = true;
    scrubTrackEvent(e);
  });
  window.addEventListener("pointermove", (e) => {
    if (trimState.draggingTrack && trimState.open) scrubTrackEvent(e);
  });
  window.addEventListener("pointerup", () => { trimState.draggingTrack = false; });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && trimState.open) skipPendingVideo();
  });

  function loadFiles(files) {
    const list = Array.from(files || []).filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/") || /\.(mp4|mov|webm|m4v|mkv)$/i.test(f.name));
    if (!list.length) return toast("Select Images (PNG/JPG/WebP) or Videos (MP4/WebM/MOV).");
    const pendingVids = [];
    let addedImgs = 0, settled = 0;

    const finishOne = () => {
      settled++;
      if (settled !== list.length) return;
      if (addedImgs > 0) {
        state.count = Math.min(12, Math.max(3, state.cards.length));
        $("c_count").value = state.count;
        $("v_count").textContent = state.count;
        renderCardChips();
        rebuildCarousel();
        syncVideoPlayback(state.playing);
      }
      if (pendingVids.length > 0) {
        trimAddedInBatch = addedImgs;
        trimState.queue = pendingVids.slice(1);
        trimState.qIndex = 1;
        trimState.qTotal = pendingVids.length;
        openTrimModal({ mode: "add", card: pendingVids[0] });
      } else if (addedImgs > 0) {
        toast(`Added ${addedImgs} image(s) to 3D Carousel!`);
      }
    };

    list.forEach((file) => {
      const isVid = file.type.startsWith("video/") || /\.(mp4|mov|webm|m4v|mkv)$/i.test(file.name);
      const url = URL.createObjectURL(file);
      if (isVid) {
        const video = document.createElement("video");
        video.src = url;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        let resolved = false;
        const ready = () => {
          if (resolved) return;
          resolved = true;
          const dur = Math.max(0.1, Number(video.duration) || 0.1);
          pendingVids.push({
            name: file.name, isVideo: true, videoEl: video, objectUrl: url,
            isDemo: false, duration: dur, trimStart: 0, trimEnd: dur,
          });
          finishOne();
        };
        video.addEventListener("loadeddata", ready, { once: true });
        video.addEventListener("error", () => {
          if (!resolved) {
            resolved = true;
            try { URL.revokeObjectURL(url); } catch {}
            toast(`Could not decode video: ${file.name}`);
            finishOne();
          }
        }, { once: true });
        video.load();
      } else {
        const img = new Image();
        img.onload = () => {
          const tex = new THREE.Texture(img);
          tex.needsUpdate = true;
          tex.encoding = THREE.sRGBEncoding;
          if (state.cards.every((c) => c.isDemo)) state.cards = [];
          state.cards.push({ name: file.name, tex, isVideo: false, objectUrl: url, isDemo: false });
          addedImgs++;
          finishOne();
        };
        img.onerror = () => {
          try { URL.revokeObjectURL(url); } catch {}
          toast(`Could not load image: ${file.name}`);
          finishOne();
        };
        img.src = url;
      }
    });
  }

  async function exportVideo(insertToAdobe) {
    const [rw, rh] = state.res.split("x").map(Number);
    const fps = 30;
    const totalFrames = Math.max(30, Math.round(state.duration * fps));
    const btn = insertToAdobe ? $("insertBtn") : $("exportBtn");
    const oldTxt = btn.textContent;
    btn.disabled = true;
    const wasPlaying = state.playing;
    state.playing = false;
    syncVideoPlayback(false);

    const oldW = renderer.domElement.width, oldH = renderer.domElement.height;
    const oldAspect = camera.aspect;
    try {
      renderer.setSize(rw, rh, false);
      camera.aspect = rw / rh;
      camera.updateProjectionMatrix();

      if (host.hasNode && insertToAdobe) {
        const fs = require("fs");
        const path = require("path");
        const os = require("os");
        const { spawn, execFileSync } = require("child_process");

        function findFfmpeg() {
          const candidates = [
            "ffmpeg",
            "/opt/homebrew/bin/ffmpeg",
            "/usr/local/bin/ffmpeg",
            "/opt/local/bin/ffmpeg",
            path.join(os.homedir(), "homebrew", "bin", "ffmpeg"),
          ];
          try {
            const wgBase = path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Packages");
            if (wgBase && fs.existsSync(wgBase)) {
              for (const d of fs.readdirSync(wgBase)) {
                if (/ffmpeg/i.test(d)) {
                  const sub = path.join(wgBase, d);
                  for (const s of fs.readdirSync(sub)) {
                    const exe = path.join(sub, s, "bin", "ffmpeg.exe");
                    if (fs.existsSync(exe)) candidates.unshift(exe);
                  }
                }
              }
            }
          } catch {}
          for (const c of candidates) {
            try {
              execFileSync(c, ["-version"], { windowsHide: true, stdio: "ignore" });
              return c;
            } catch {}
          }
          return null;
        }

        function hasEncoder(ff, name) {
          try {
            const out = execFileSync(ff, ["-hide_banner", "-encoders"], { windowsHide: true, encoding: "utf8" });
            return out.includes(" " + name + " ");
          } catch {
            return false;
          }
        }

        const ff = findFfmpeg();
        const isMac = process.platform === "darwin";
        if (!ff) {
          throw new Error(isMac ? "FFmpeg not found. Install via Terminal: brew install ffmpeg" : "FFmpeg not found. Install via PowerShell: winget install Gyan.FFmpeg");
        }
        const isAlpha = state.bg === "transparent";
        const ext = isAlpha ? ".mov" : ".mp4";
        const outDir = path.join(os.homedir(), isMac ? "Movies" : "Videos", "NanuCarousel");
        fs.mkdirSync(outDir, { recursive: true });
        const outFile = path.join(outDir, `NanuCarousel_${state.preset}_${Date.now()}${ext}`);

        const x264Args = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-threads", "0"];
        const encCandidates = isAlpha
          ? [["-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le", "-qscale:v", "11", "-alpha_bits", "8", "-threads", "0"]]
          : (isMac && hasEncoder(ff, "h264_videotoolbox"))
            ? [["-c:v", "h264_videotoolbox", "-b:v", "14M", "-pix_fmt", "yuv420p"], x264Args]
            : [x264Args];

        const gl = renderer.getContext();
        const px = new Uint8Array(rw * rh * 4);
        const hasVid = state.cards.some((c) => c.isVideo && c.videoEl);

        const t0 = performance.now();
        let lastErr = null;
        for (let ei = 0; ei < encCandidates.length; ei++) {
          const encArgs = encCandidates[ei];
          const args = [
            "-y", "-v", "error",
            "-f", "rawvideo", "-pix_fmt", "rgba",
            "-s", `${rw}x${rh}`, "-r", String(fps),
            "-i", "pipe:0",
            "-vf", "vflip",
            ...encArgs,
            "-movflags", "+faststart",
            outFile,
          ];
          const proc = spawn(ff, args, { windowsHide: true, stdio: ["pipe", "ignore", "pipe"] });
          let ffErr = "";
          proc.stderr.on("data", (d) => { ffErr += d.toString(); });
          const closed = new Promise((resolve, reject) => {
            proc.on("error", reject);
            proc.on("close", (code) => code === 0 ? resolve() : reject(new Error(ffErr.trim().slice(-300) || `ffmpeg exited ${code}`)));
          });

          try {
            let pipeFailed = false;
            proc.on("error", () => { pipeFailed = true; });
            proc.stdin.on("error", () => { pipeFailed = true; });
            for (let i = 0; i < totalFrames; i++) {
              if (pipeFailed) break;
              state.t = (i / totalFrames) * state.duration;
              if (hasVid) {
                await seekVideosTo(state.t);
                refreshVideoTextures();
              }
              updateCarouselPose();
              renderer.render(scene, camera);
              gl.readPixels(0, 0, rw, rh, gl.RGBA, gl.UNSIGNED_BYTE, px);
              if (!proc.stdin.destroyed && !pipeFailed) {
                if (!proc.stdin.write(Buffer.from(px.buffer, px.byteOffset, px.byteLength))) {
                  await new Promise((r) => proc.stdin.once("drain", r));
                }
              }
              if (i % 6 === 0) {
                btn.textContent = `Turbo ${Math.round(((i + 1) / totalFrames) * 100)}%…`;
                await new Promise((r) => setTimeout(r, 0));
              }
            }
            btn.textContent = ei > 0 ? "Fallback Finalizing…" : "Finalizing…";
            if (!proc.stdin.destroyed) proc.stdin.end();
            await closed;
            lastErr = null;
            break;
          } catch (encErr) {
            lastErr = encErr;
            if (ei + 1 < encCandidates.length) {
              btn.textContent = "Retrying (x264)…";
              continue;
            }
          }
        }
        if (lastErr) throw lastErr;
        const secs = ((performance.now() - t0) / 1000).toFixed(1);

        const resRaw = await host.evalScript(`nc_insertMedia(${JSON.stringify(outFile)})`);
        const res = JSON.parse(resRaw || "{}");
        toast(`${res.msg || "Inserted!"} (${secs}s)`);
      } else {
        const stream = renderer.domElement.captureStream(fps);
        const mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
        const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 12_000_000 });
        const chunks = [];
        rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
        const done = new Promise((resolve) => { rec.onstop = resolve; });
        rec.start();
        for (let i = 0; i < totalFrames; i++) {
          state.t = (i / totalFrames) * state.duration;
          await seekVideosTo(state.t);
          refreshVideoTextures();
          updateCarouselPose();
          renderer.render(scene, camera);
          if (i % 5 === 0) btn.textContent = `Exporting ${Math.round((i / totalFrames) * 100)}%…`;
          await new Promise((r) => setTimeout(r, 1000 / fps));
        }
        rec.stop();
        await done;
        const blob = new Blob(chunks, { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `NanuCarousel3D_${state.preset}_${state.res}.webm`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        toast("3D Carousel video downloaded!");
      }
    } catch (e) {
      toast("Export error: " + (e.message || e));
    } finally {
      renderer.setSize(oldW, oldH, false);
      camera.aspect = oldAspect;
      camera.updateProjectionMatrix();
      resizeViewport();
      state.playing = wasPlaying;
      syncVideoPlayback(wasPlaying);
      btn.disabled = false;
      btn.textContent = oldTxt;
      updateCarouselPose();
    }
  }

  // Category & preset rendering (100 searchable variants!)
  function filteredPresets() {
    const q = state.query.trim().toLowerCase();
    return PRESET_LIST.filter((p) => {
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (!q) return true;
      return `${p.name} ${p.cat} ${p.mode} ${p.anim} ${p.ease} ${p.frame}`.toLowerCase().includes(q);
    });
  }

  function renderCategories() {
    const bar = $("catRow");
    bar.innerHTML = CATEGORIES.map((c) => `<button class="cat-chip ${c.id === state.cat ? "on" : ""}" data-cat="${c.id}">${c.label}</button>`).join("");
    bar.querySelectorAll("[data-cat]").forEach((b) => {
      b.onclick = () => {
        state.cat = b.dataset.cat;
        renderCategories();
        renderPresets();
      };
    });
  }

  function renderPresets() {
    const items = filteredPresets();
    $("presetCount").textContent = `${items.length} / ${PRESET_LIST.length} variants`;
    const grid = $("presetRow");
    if (!items.length) {
      grid.innerHTML = `<div class="empty-note">No presets match "${state.query}".</div>`;
      return;
    }
    grid.innerHTML = items.map((p) => `
      <button class="preset-card ${p.id === state.preset ? "on" : ""}" data-preset="${p.id}">
        <span class="pc-dot" style="background:${p.accent}"></span>
        <span class="pc-txt">
          <b>${p.name}</b>
          <small>${p.mode.replace("_", " ")} · ${p.anim} · ${p.ease}</small>
        </span>
      </button>`).join("");
    grid.querySelectorAll("[data-preset]").forEach((b) => {
      b.onclick = () => applyPreset(b.dataset.preset);
    });
  }

  function syncSliders() {
    [["count", ""], ["radius", ""], ["cardW", ""], ["cardH", ""], ["pitch", "°"], ["roll", "°"], ["fov", "°"], ["duration", "s"]].forEach(([k, suf]) => {
      const inp = $(`c_${k}`);
      if (inp) { inp.value = state[k]; $(`v_${k}`).textContent = state[k] + suf; }
    });
    $("c_anim").value = state.anim;
    $("c_ease").value = state.ease;
    $("c_frame").value = state.frame;
    $("c_bg").value = state.bg;
    $("c_res").value = state.res;
    $("c_accent").value = state.accent;
    document.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("on", b.dataset.preset === state.preset));
  }

  function renderProPlaylist() {
    const row = $("proPlaylistRow");
    if (!row) return;
    row.innerHTML = PRO_PLAYLIST.map((p) => `
      <button class="pro-card ${p.id === state.preset ? "on" : ""}" data-preset="${p.id}">
        <span class="pro-tag" style="color:${p.accent}">● ${p.tag}</span>
        <b>${p.name}</b>
        <small>${p.why}</small>
      </button>`).join("");
    row.querySelectorAll("[data-preset]").forEach((b) => {
      b.onclick = () => applyPreset(b.dataset.preset);
    });
  }

  function applyPreset(id) {
    const p = PRO_PLAYLIST.find((x) => x.id === id) || PRESET_LIST.find((x) => x.id === id);
    if (!p) return;
    Object.assign(state, {
      preset: p.id, mode: p.mode, radius: p.radius, cardW: p.cardW, cardH: p.cardH,
      pitch: p.pitch, roll: p.roll || 0, fov: p.fov, anim: p.anim, ease: p.ease,
      count: p.count, frame: p.frame, accent: p.accent, duration: p.duration,
      yawDrag: 0, pitchDrag: 0,
    });
    syncSliders();
    rebuildCarousel();
    $("activePresetName").textContent = p.name;
  }

  $("presetSearch").oninput = (e) => {
    state.query = e.target.value;
    renderPresets();
  };
  $("randPresetBtn").onclick = () => {
    const pick = PRESET_LIST[Math.floor(Math.random() * PRESET_LIST.length)];
    applyPreset(pick.id);
    toast(`Preset: ${pick.name}`);
  };

  [["count", "", true], ["radius", "", false], ["cardW", "", true], ["cardH", "", true], ["pitch", "°", false], ["roll", "°", false], ["fov", "°", false], ["duration", "s", false]].forEach(([k, suf, rebuild]) => {
    $(`c_${k}`).oninput = (e) => {
      state[k] = Number(e.target.value);
      $(`v_${k}`).textContent = state[k] + suf;
      if (rebuild) rebuildCarousel();
      else updateCarouselPose();
    };
  });
  $("c_anim").onchange = (e) => { state.anim = e.target.value; };
  $("c_ease").onchange = (e) => { state.ease = e.target.value; };
  $("c_frame").onchange = (e) => { state.frame = e.target.value; rebuildCarousel(); };
  $("c_bg").onchange = (e) => { state.bg = e.target.value; applyBackground(); };
  $("c_res").onchange = (e) => { state.res = e.target.value; };
  $("c_accent").oninput = (e) => { state.accent = e.target.value; rebuildCarousel(); };

  $("playBtn").onclick = () => {
    state.playing = !state.playing;
    syncVideoPlayback(state.playing);
    $("playBtn").textContent = state.playing ? "⏸" : "▶";
  };
  $("scrubber").oninput = (e) => {
    state.playing = false;
    syncVideoPlayback(false);
    $("playBtn").textContent = "▶";
    state.t = Number(e.target.value) * state.duration;
    seekVideosTo(state.t).then(() => { refreshVideoTextures(); updateCarouselPose(); });
    updateCarouselPose();
  };
  $("resetCamBtn").onclick = () => { state.yawDrag = 0; state.pitchDrag = 0; state.roll = 0; syncSliders(); updateCarouselPose(); };
  $("addCardsBtn").onclick = () => {
    // Prefer native Adobe CEP file dialog inside Premiere Pro / After Effects (never blocked!)
    if (host.hasNode && window.cep && window.cep.fs && window.cep.fs.showOpenDialogEx) {
      try {
        const res = window.cep.fs.showOpenDialogEx(true, false, "Select Images or Videos", "", ["png", "jpg", "jpeg", "webp", "mp4", "mov", "webm", "m4v"]);
        if (res && res.err === 0 && Array.isArray(res.data) && res.data.length) {
          const fs = require("fs");
          const path = require("path");
          const pseudo = res.data.map((fp) => {
            const buf = fs.readFileSync(fp);
            const ext = path.extname(fp).toLowerCase();
            const isVid = [".mp4", ".mov", ".webm", ".m4v"].includes(ext);
            const mime = isVid ? (ext === ".webm" ? "video/webm" : ext === ".mov" ? "video/quicktime" : "video/mp4") : (ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg");
            return new File([buf], path.basename(fp), { type: mime });
          });
          loadFiles(pseudo);
          return;
        }
        return;
      } catch (e) {
        toast("File picker error, trying fallback…");
      }
    }
    $("cardFiles").click();
  };
  $("cardFiles").onchange = (e) => { loadFiles(e.target.files); e.target.value = ""; };
  $("insertBtn").onclick = () => exportVideo(true);
  $("exportBtn").onclick = () => exportVideo(false);

  vp.addEventListener("dragover", (e) => { e.preventDefault(); });
  vp.addEventListener("drop", (e) => { e.preventDefault(); loadFiles(e.dataTransfer.files); });

  $("hostBadge").textContent = host.hasCEP ? `${host.hostName()} Connected` : "Browser Preview Mode";
  if (!host.hasCEP) $("insertBtn").style.display = "none";

  resizeViewport();
  renderProPlaylist();
  renderCategories();
  renderPresets();
  syncSliders();
  initDemoCards();
  $("activePresetName").textContent = PRESET_LIST[0].name;
  requestAnimationFrame(loop);
})();
