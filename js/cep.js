/*!
 * NanuCarousel 3D Studio — Lightweight Adobe CEP Bridge
 * Copyright (c) 2026 Nanu Panda (@dsurja651-tech). All rights reserved.
 * Official GitHub: https://github.com/dsurja651-tech/NanuCarousel-3D-Studio
 */
window.NRCEP = (function () {
  const hasCEP = typeof window.__adobe_cep__ !== "undefined";
  const hasNode = typeof require === "function" && hasCEP;

  function evalScript(script) {
    return new Promise((resolve) => {
      if (!hasCEP) return resolve(JSON.stringify({ ok: false, msg: "Browser preview mode" }));
      try {
        window.__adobe_cep__.evalScript(script, (res) => resolve(res || ""));
      } catch (e) {
        resolve(JSON.stringify({ ok: false, msg: String(e) }));
      }
    });
  }

  function hostName() {
    if (!hasCEP) return "Browser";
    try {
      const env = JSON.parse(window.__adobe_cep__.getHostEnvironment() || "{}");
      return env.appName === "AEFT" ? "After Effects" : env.appName === "PPRO" ? "Premiere Pro" : env.appName || "Adobe";
    } catch {
      return "Adobe";
    }
  }

  return { hasCEP, hasNode, evalScript, hostName };
})();
