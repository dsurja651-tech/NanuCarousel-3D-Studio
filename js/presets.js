/*!
 * NanuCarousel 3D Studio — 100 Pro Variants + 15 World Pro Editors Playlist
 * Copyright (c) 2026 Nanu Panda (@dsurja651-tech). All rights reserved.
 * Official GitHub:  https://github.com/dsurja651-tech/NanuCarousel-3D-Studio
 * Official Channel: https://youtube.com/@NANU-PANDA
 */
window.NCPresets = (function () {
  const CATEGORIES = [
    { id: "all", label: "All (100)" },
    { id: "orbit", label: "Orbit & Rings" },
    { id: "coverflow", label: "Cover Flow" },
    { id: "spotlight", label: "Reels & Hero" },
    { id: "helix", label: "Helix & Spiral" },
    { id: "ferris", label: "Vertical" },
    { id: "sphere", label: "Sphere & Drum" },
    { id: "dual", label: "Dual & Gyro" },
    { id: "tunnel", label: "Tunnel & Depth" },
    { id: "wall", label: "Panorama Wall" },
    { id: "infinity", label: "Infinity & Pro" },
  ];

  function p(id, cat, name, mode, radius, cardW, cardH, pitch, fov, anim, ease, count, frame, accent, duration, roll) {
    return {
      id, cat, name, label: name, mode, radius, cardW, cardH,
      pitch: pitch ?? 10,
      fov: fov ?? 46,
      anim: anim ?? "spin",
      ease: ease ?? "smooth",
      count: count ?? 6,
      frame: frame ?? "neon",
      accent: accent ?? "#8b5cf6",
      duration: duration ?? 5,
      roll: roll ?? 0,
    };
  }

  const LIST = [
    // 1. Orbit & Rings (10)
    p("orb_classic", "orbit", "Classic Orbit Ring", "orbit", 4.4, 1.85, 2.55, 12, 46, "spin", "smooth", 6, "neon", "#8b5cf6", 5, 0),
    p("orb_royal", "orbit", "Royal Gold Halo", "orbit", 4.8, 1.9, 2.6, 15, 44, "spin", "easeInOut", 8, "gold", "#facc15", 7, 0),
    p("orb_wide", "orbit", "Wide Horizon Halo", "orbit", 5.8, 1.8, 2.4, 8, 52, "spin", "linear", 10, "clean", "#38bdf8", 8, 0),
    p("orb_tight", "orbit", "Tight Crown Ring", "orbit", 3.1, 1.65, 2.25, 18, 42, "snap", "smooth", 5, "gold", "#f59e0b", 5, 0),
    p("orb_low", "orbit", "Low Angle Orbit", "orbit", 4.3, 1.9, 2.7, -14, 50, "spin", "linear", 6, "cyber", "#06b6d4", 6, 0),
    p("orb_sky", "orbit", "Bird's-Eye Crown", "orbit", 4.6, 1.8, 2.4, 38, 48, "spin", "smooth", 7, "glass", "#a78bfa", 6, 0),
    p("orb_dutch", "orbit", "Dutch Tilt Orbit", "tilt", 4.5, 1.9, 2.5, 14, 48, "spin", "smooth", 6, "neon", "#ec4899", 5, 10),
    p("orb_cine", "orbit", "Cinematic Tilt", "tilt", 4.6, 1.9, 2.4, 22, 48, "snap", "easeInOut", 6, "gold", "#fbbf24", 6, 6),
    p("orb_vortex", "orbit", "High-Speed Vortex", "orbit", 4.1, 1.65, 2.3, 16, 56, "spin", "expo", 9, "cyber", "#22d3ee", 3, -6),
    p("orb_minimal", "orbit", "Minimal Clean Ring", "orbit", 4.5, 1.8, 2.45, 6, 42, "pendulum", "smooth", 5, "minimal", "#e2e8f0", 6, 0),

    // 2. Cover Flow & Decks (10)
    p("cf_classic", "coverflow", "Apple Cover Flow", "coverflow", 3.6, 2.05, 2.7, 4, 42, "snap", "easeInOut", 7, "clean", "#e5e7eb", 6, 0),
    p("cf_keynote", "coverflow", "Keynote Stage Flow", "coverflow", 4.0, 2.2, 1.45, 8, 40, "snap", "smooth", 6, "glass", "#38bdf8", 7, 0),
    p("cf_cinema", "coverflow", "Cinema Poster Flow", "coverflow", 3.9, 1.85, 2.75, 2, 44, "snap", "easeInOut", 7, "cinema", "#f59e0b", 7, 0),
    p("cf_shuffle", "coverflow", "Fast Card Shuffle", "stack", 2.8, 2.0, 2.8, 6, 44, "snap", "expo", 6, "neon", "#ec4899", 4, 0),
    p("cf_editorial", "coverflow", "Editorial Magazine", "coverflow", 4.2, 1.95, 2.65, 10, 42, "pendulum", "smooth", 5, "minimal", "#f8fafc", 6, 0),
    p("cf_cascade", "coverflow", "Soft Deck Cascade", "stack", 3.1, 1.95, 2.55, 12, 46, "spin", "smooth", 6, "glass", "#a78bfa", 5, 0),
    p("cf_reveal", "coverflow", "Stack Reveal Pro", "stack", 2.6, 2.1, 2.7, 4, 40, "snap", "bounce", 5, "gold", "#eab308", 5, 0),
    p("cf_fan", "coverflow", "Poker Fan Spread", "fan", 4.0, 1.75, 2.5, 4, 44, "pendulum", "easeInOut", 7, "gold", "#f59e0b", 6, 0),
    p("cf_shelf", "coverflow", "Gallery Shelf Deck", "fan", 4.6, 1.8, 2.4, 12, 46, "snap", "smooth", 6, "clean", "#34d399", 6, 0),
    p("cf_folio", "coverflow", "Luxury Lookbook", "fan", 4.3, 1.95, 2.7, 8, 42, "pendulum", "elastic", 5, "gold", "#fde047", 7, 0),

    // 3. Reels & Hero Spotlight (10)
    p("sp_hero", "spotlight", "Hero Spotlight", "hero", 4.2, 2.0, 2.8, 5, 44, "snap", "bounce", 5, "gold", "#facc15", 5, 0),
    p("sp_hook", "spotlight", "Viral Hook Pop", "hero", 3.8, 2.1, 2.9, 8, 46, "snap", "elastic", 4, "neon", "#00ff88", 4, 0),
    p("sp_creator", "spotlight", "Creator Showcase", "hero", 4.4, 1.9, 2.7, 10, 44, "snap", "easeInOut", 6, "neon", "#8b5cf6", 6, 0),
    p("sp_product", "spotlight", "Product Drop 3D", "hero", 4.0, 2.15, 2.15, 12, 40, "snap", "expo", 5, "glass", "#38bdf8", 5, 0),
    p("sp_podcast", "spotlight", "Podcast Guest Spin", "hero", 4.6, 2.1, 1.45, 6, 44, "snap", "smooth", 4, "clean", "#f97316", 6, 0),
    p("sp_watch", "spotlight", "Luxury Watch Turn", "hero", 4.3, 1.95, 2.75, 14, 38, "spin", "easeInOut", 6, "gold", "#fbbf24", 8, 0),
    p("sp_sneaker", "spotlight", "Sneaker Hype Snap", "tilt", 4.0, 2.1, 2.1, 16, 48, "snap", "elastic", 5, "cyber", "#f43f5e", 4, -8),
    p("sp_fashion", "spotlight", "Fashion Lookbook", "hero", 4.5, 1.8, 2.9, 4, 42, "snap", "smooth", 6, "minimal", "#f472b6", 7, 0),
    p("sp_app", "spotlight", "App Store Promo", "coverflow", 3.8, 1.75, 3.0, 6, 44, "snap", "bounce", 5, "cyber", "#06b6d4", 5, 0),
    p("sp_review", "spotlight", "Testimonial Hero", "hero", 4.4, 2.3, 1.6, 6, 42, "snap", "smooth", 5, "clean", "#10b981", 6, 0),

    // 4. Helix & Spiral (10)
    p("hx_wave", "helix", "Wave Helix", "helix", 4.2, 1.75, 2.35, 14, 50, "spin", "linear", 8, "neon", "#8b5cf6", 5, 0),
    p("hx_dna", "helix", "DNA Double Wave", "helix", 4.0, 1.65, 2.2, 10, 52, "spin", "smooth", 10, "cyber", "#22d3ee", 6, 8),
    p("hx_ascend", "helix", "Ascending Stairway", "staircase", 3.9, 1.8, 2.4, 14, 48, "spin", "linear", 8, "gold", "#f59e0b", 6, 0),
    p("hx_tornado", "helix", "Tornado Spiral", "staircase", 3.5, 1.6, 2.2, 20, 54, "spin", "expo", 10, "neon", "#ec4899", 4, -6),
    p("hx_coil", "helix", "Gentle Coil Spin", "helix", 4.5, 1.85, 2.4, 8, 46, "spin", "easeInOut", 7, "glass", "#34d399", 7, 0),
    p("hx_ribbon", "helix", "Vertical Ribbon", "staircase", 4.2, 1.7, 2.5, 6, 46, "pendulum", "smooth", 6, "clean", "#a78bfa", 6, 0),
    p("hx_vortex", "helix", "Golden Ratio Coil", "helix", 4.3, 1.8, 2.55, 16, 48, "spin", "linear", 9, "gold", "#fde047", 6, 4),
    p("hx_cork", "helix", "Corkscrew Fast", "staircase", 3.8, 1.65, 2.15, 18, 52, "spin", "linear", 12, "cyber", "#06b6d4", 4, 10),
    p("hx_sky", "helix", "Skyward Twist", "staircase", 4.4, 1.85, 2.5, -12, 50, "spin", "smooth", 8, "neon", "#818cf8", 6, 0),
    p("hx_bounce", "helix", "Elastic Wave", "helix", 4.0, 1.8, 2.35, 10, 48, "snap", "elastic", 7, "neon", "#fb7185", 5, 0),

    // 5. Ferris & Vertical (10)
    p("fr_classic", "ferris", "Ferris Wheel", "ferris", 3.6, 2.0, 1.4, 6, 50, "spin", "smooth", 6, "clean", "#38bdf8", 5, 0),
    p("fr_tall", "ferris", "Tall Tower Wheel", "ferris", 4.3, 2.1, 1.5, 2, 52, "spin", "linear", 8, "neon", "#8b5cf6", 7, 0),
    p("fr_retro", "ferris", "Retro Reel Roll", "ferris", 3.2, 1.9, 1.55, 10, 48, "snap", "easeInOut", 6, "gold", "#f59e0b", 5, 0),
    p("fr_flipbook", "ferris", "Flipbook Vertical", "ferris", 3.0, 2.15, 1.6, 4, 44, "snap", "expo", 5, "cinema", "#f43f5e", 4, 0),
    p("fr_slot", "ferris", "Slot Machine Spin", "ferris", 2.9, 2.25, 1.45, 0, 42, "snap", "bounce", 7, "gold", "#facc15", 3, 0),
    p("fr_slow", "ferris", "Slow Cinema Roll", "ferris", 3.8, 2.2, 1.4, 8, 46, "spin", "smooth", 6, "minimal", "#e2e8f0", 9, 0),
    p("fr_pend", "ferris", "Vertical Swing", "ferris", 3.5, 2.0, 1.45, 4, 48, "pendulum", "easeInOut", 5, "glass", "#22d3ee", 6, 0),
    p("fr_tilt", "ferris", "Tilted Ferris Pro", "ferris", 3.8, 1.95, 1.4, 14, 52, "spin", "linear", 7, "cyber", "#a855f7", 6, 12),
    p("fr_wide", "ferris", "Wide Story Wheel", "ferris", 4.0, 2.35, 1.35, 6, 48, "snap", "smooth", 6, "clean", "#10b981", 6, 0),
    p("fr_hero", "ferris", "Vertical Spotlight", "ferris", 3.4, 2.1, 1.65, 8, 46, "snap", "elastic", 5, "neon", "#fb923c", 5, 0),

    // 6. Sphere & Drum (10)
    p("sph_globe", "sphere", "3D Globe Sphere", "sphere", 3.9, 1.5, 2.0, 8, 48, "spin", "linear", 10, "glass", "#38bdf8", 7, 0),
    p("sph_planet", "sphere", "Orbital Planet", "sphere", 4.2, 1.4, 1.85, 18, 46, "spin", "smooth", 12, "neon", "#8b5cf6", 8, 8),
    p("sph_matrix", "sphere", "Matrix Cylinder", "cylinder", 4.1, 1.6, 1.9, 6, 48, "spin", "linear", 12, "cyber", "#00ff88", 6, 0),
    p("sph_drum", "sphere", "Broadcast Drum", "cylinder", 4.3, 1.75, 1.7, 12, 46, "snap", "easeInOut", 10, "gold", "#f59e0b", 7, 0),
    p("sph_dome", "sphere", "Planetarium Dome", "dome", 4.4, 1.7, 2.2, -16, 54, "spin", "linear", 9, "glass", "#a78bfa", 7, 0),
    p("sph_sat", "sphere", "Satellite Array", "sphere", 4.6, 1.5, 1.9, 24, 50, "spin", "easeInOut", 8, "cyber", "#06b6d4", 6, -6),
    p("sph_obs", "sphere", "Observatory Hall", "dome", 4.2, 1.8, 2.1, 10, 52, "pendulum", "smooth", 8, "clean", "#e2e8f0", 7, 0),
    p("sph_crystal", "sphere", "Crystal Sphere", "sphere", 3.7, 1.45, 1.95, 12, 44, "spin", "smooth", 12, "gold", "#fde047", 9, 0),
    p("sph_broll", "sphere", "Double Drum Wall", "cylinder", 4.5, 1.65, 1.8, 16, 50, "spin", "linear", 12, "cinema", "#f43f5e", 6, 0),
    p("sph_world", "sphere", "World Gallery", "sphere", 4.0, 1.55, 2.05, 6, 48, "pendulum", "easeInOut", 10, "minimal", "#34d399", 8, 0),

    // 7. Dual & Gyro Rings (10)
    p("du_counter", "dual", "Counter-Spin Dual", "double_ring", 4.3, 1.6, 2.1, 12, 50, "spin", "linear", 10, "neon", "#8b5cf6", 6, 0),
    p("du_atomic", "dual", "Atomic Rings", "cross", 4.0, 1.6, 2.1, 16, 50, "spin", "linear", 8, "cyber", "#22d3ee", 5, 0),
    p("du_gyro", "dual", "3D Gyroscope", "cross", 4.2, 1.65, 2.05, 20, 48, "spin", "smooth", 10, "gold", "#facc15", 6, 12),
    p("du_xcross", "dual", "X-Axis Intersect", "cross", 3.9, 1.7, 2.2, 8, 48, "pendulum", "easeInOut", 8, "neon", "#ec4899", 6, 0),
    p("du_crown", "dual", "Crown + Base Ring", "double_ring", 4.5, 1.55, 1.9, 14, 48, "snap", "smooth", 10, "gold", "#f59e0b", 6, 0),
    p("du_halo", "dual", "Twin Halo Pulse", "double_ring", 4.0, 1.65, 2.15, 6, 46, "spin", "bounce", 8, "glass", "#38bdf8", 5, 0),
    p("du_duo", "dual", "Planetary Duo", "double_ring", 4.8, 1.5, 2.0, 22, 52, "spin", "linear", 12, "clean", "#34d399", 8, -6),
    p("du_cyber", "dual", "Neon Gyro Fast", "cross", 3.8, 1.55, 2.15, 12, 54, "spin", "expo", 10, "cyber", "#00ff88", 4, 8),
    p("du_gold", "dual", "Gold Atom Studio", "cross", 4.1, 1.65, 2.2, 10, 46, "spin", "smooth", 8, "gold", "#fbbf24", 7, 0),
    p("du_chaos", "dual", "Dynamic Dual Spin", "double_ring", 4.2, 1.7, 2.2, 18, 52, "spin", "elastic", 10, "neon", "#fb7185", 5, 10),

    // 8. Tunnel & Depth (10)
    p("tn_inf", "tunnel", "Infinite Tunnel", "tunnel", 3.4, 1.85, 2.45, 4, 58, "spin", "linear", 8, "cyber", "#22d3ee", 5, 0),
    p("tn_hyper", "tunnel", "Hyperspace Fly", "tunnel", 3.2, 1.75, 2.35, 0, 68, "spin", "expo", 10, "neon", "#8b5cf6", 3, 0),
    p("tn_vrun", "tunnel", "V-Runway Corridor", "v_corridor", 3.6, 1.9, 2.5, 8, 52, "pendulum", "smooth", 8, "gold", "#f59e0b", 6, 0),
    p("tn_pull", "tunnel", "Cinema Depth Pull", "tunnel", 3.8, 2.0, 2.6, 10, 50, "snap", "easeInOut", 6, "cinema", "#f43f5e", 6, 0),
    p("tn_gallery", "tunnel", "Gallery Hallway", "v_corridor", 3.9, 1.95, 2.65, 4, 48, "spin", "linear", 8, "clean", "#e2e8f0", 7, 0),
    p("tn_portal", "tunnel", "Portal Zoom In", "tunnel", 3.0, 2.0, 2.55, 6, 62, "spin", "smooth", 7, "glass", "#38bdf8", 4, 12),
    p("tn_warp", "tunnel", "Time Warp Drift", "tunnel", 3.6, 1.8, 2.4, -8, 60, "spin", "elastic", 9, "neon", "#ec4899", 5, -8),
    p("tn_hall", "tunnel", "Perspective Hall", "v_corridor", 4.1, 1.85, 2.55, 12, 54, "snap", "smooth", 7, "minimal", "#a78bfa", 6, 0),
    p("tn_snap", "tunnel", "Corridor Snap", "v_corridor", 3.5, 1.95, 2.6, 6, 50, "snap", "bounce", 6, "cyber", "#00ff88", 5, 0),
    p("tn_space", "tunnel", "Deep Space Glide", "tunnel", 4.2, 1.85, 2.45, 14, 56, "spin", "linear", 10, "glass", "#818cf8", 8, 4),

    // 9. Panorama & Video Wall (10)
    p("wl_curve", "wall", "Curved Video Wall", "grid_wave", 5.2, 1.95, 1.45, 6, 46, "pendulum", "smooth", 8, "clean", "#38bdf8", 6, 0),
    p("wl_netflix", "wall", "Streaming Shelf", "showcase_depth", 5.4, 1.8, 2.55, 4, 42, "snap", "easeInOut", 7, "cinema", "#ef4444", 6, 0),
    p("wl_imax", "wall", "IMAX Arc Screen", "showcase_depth", 6.0, 2.1, 1.5, 8, 48, "pendulum", "smooth", 6, "glass", "#e2e8f0", 7, 0),
    p("wl_amp", "wall", "Wave Amphitheater", "grid_wave", 5.0, 1.8, 2.3, 12, 50, "spin", "linear", 10, "neon", "#8b5cf6", 7, 0),
    p("wl_rib", "wall", "Gallery Ribbon", "showcase_depth", 5.2, 1.75, 2.45, 10, 44, "spin", "smooth", 8, "minimal", "#f8fafc", 8, 0),
    p("wl_jumbo", "wall", "Stadium Jumbotron", "grid_wave", 4.8, 2.05, 1.55, -8, 52, "pendulum", "easeInOut", 8, "gold", "#facc15", 5, 0),
    p("wl_wide", "wall", "Widescreen Curve", "showcase_depth", 5.6, 2.25, 1.4, 6, 44, "snap", "smooth", 6, "cyber", "#06b6d4", 6, 0),
    p("wl_stage", "wall", "Concert Backdrop", "grid_wave", 5.1, 1.85, 2.4, 14, 52, "spin", "bounce", 9, "neon", "#ec4899", 5, 0),
    p("wl_news", "wall", "News Desk Curve", "showcase_depth", 5.5, 2.15, 1.45, 2, 42, "snap", "linear", 5, "glass", "#3b82f6", 7, 0),
    p("wl_studio", "wall", "Studio Panorama", "showcase_depth", 5.3, 1.9, 2.5, 10, 46, "pendulum", "easeInOut", 7, "gold", "#f59e0b", 7, 0),

    // 10. Infinity & Abstract Pro (10)
    p("in_fig8", "infinity", "Figure-8 Infinity", "ribbon", 4.6, 1.75, 2.35, 14, 50, "spin", "linear", 8, "neon", "#8b5cf6", 6, 0),
    p("in_liss", "infinity", "Lissajous Ribbon", "ribbon", 4.8, 1.65, 2.2, 22, 52, "spin", "smooth", 10, "cyber", "#22d3ee", 7, 6),
    p("in_pend", "infinity", "Hanging Pendulum", "pendulum_arc", 4.4, 1.85, 2.5, 6, 46, "pendulum", "easeInOut", 6, "gold", "#f59e0b", 5, 0),
    p("in_stair", "infinity", "Spiral Staircase", "staircase", 4.1, 1.8, 2.45, 16, 50, "spin", "easeInOut", 8, "clean", "#34d399", 6, 0),
    p("in_steps", "infinity", "Floating Steps", "staircase", 4.5, 1.9, 2.15, 10, 48, "snap", "bounce", 7, "glass", "#a78bfa", 6, 0),
    p("in_butter", "infinity", "Butterfly Arc", "ribbon", 4.5, 1.7, 2.3, 8, 50, "spin", "easeInOut", 9, "neon", "#ec4899", 6, -8),
    p("in_lotus", "infinity", "Lotus Bloom", "fan", 4.2, 1.75, 2.6, 20, 48, "pendulum", "elastic", 8, "gold", "#fde047", 6, 0),
    p("in_orb8", "infinity", "Orbital Figure-8", "ribbon", 4.9, 1.8, 2.25, 18, 54, "spin", "linear", 10, "cyber", "#00ff88", 5, 0),
    p("in_swing", "infinity", "Elastic Arc Swing", "pendulum_arc", 4.2, 1.9, 2.55, 12, 48, "pendulum", "elastic", 5, "neon", "#fb923c", 5, 0),
    p("in_pro", "infinity", "Avant-Garde Twist", "ribbon", 4.4, 1.75, 2.45, 24, 52, "spin", "expo", 8, "cinema", "#f43f5e", 5, 14),
  ];

  // Dedicated "World Pro Editors Playlist" — 15 iconic signature setups used globally by pro editors
  const PRO_PLAYLIST = [
    { ...p("pro_keynote", "coverflow", "Apple Keynote Flow", "coverflow", 4.0, 2.2, 1.45, 7, 40, "snap", "easeInOut", 6, "glass", "#38bdf8", 7, 0), tag: "Tech & Launches", why: "Crisp Cover Flow snap" },
    { ...p("pro_doc", "orbit", "Documentary Hook", "tilt", 4.5, 1.9, 2.6, 14, 46, "snap", "smooth", 6, "cinema", "#f59e0b", 6, 5), tag: "YouTube Story", why: "Moody angled cards" },
    { ...p("pro_creator", "spotlight", "Creator Orbit Hook", "hero", 4.3, 1.95, 2.75, 8, 44, "snap", "bounce", 5, "neon", "#8b5cf6", 5, 0), tag: "Reels / Shorts", why: "High-retention pop" },
    { ...p("pro_netflix", "wall", "Streaming Title Wall", "showcase_depth", 5.5, 1.85, 2.6, 5, 42, "snap", "easeInOut", 7, "cinema", "#ef4444", 6, 0), tag: "Recaps & Lists", why: "Curved shelf arc" },
    { ...p("pro_luxury", "spotlight", "Luxury Product Spin", "hero", 4.2, 1.95, 2.7, 13, 38, "spin", "easeInOut", 6, "gold", "#facc15", 8, 0), tag: "Commercial Ads", why: "Slow silk gold orbit" },
    { ...p("pro_hype", "spotlight", "Sneaker Drop Snap", "tilt", 4.0, 2.1, 2.1, 16, 48, "snap", "elastic", 5, "cyber", "#f43f5e", 4, -8), tag: "Hype & Drops", why: "Elastic tilt snap" },
    { ...p("pro_mv", "dual", "Music Video Gyro", "cross", 4.0, 1.6, 2.1, 15, 52, "spin", "linear", 10, "cyber", "#00ff88", 5, 10), tag: "Music / Edits", why: "Dual counter-spin" },
    { ...p("pro_podcast", "orbit", "Podcast Guest Wheel", "orbit", 4.6, 2.1, 1.45, 7, 44, "snap", "smooth", 4, "clean", "#fb923c", 6, 0), tag: "Podcast Clips", why: "Clean speaker focus" },
    { ...p("pro_tunnel", "tunnel", "IMAX Intro Tunnel", "tunnel", 3.3, 1.85, 2.45, 2, 62, "spin", "expo", 8, "neon", "#22d3ee", 4, 0), tag: "High-Energy Intro", why: "Fast depth flythrough" },
    { ...p("pro_fashion", "coverflow", "Lookbook Card Fan", "fan", 4.2, 1.8, 2.65, 6, 43, "pendulum", "easeInOut", 6, "minimal", "#f472b6", 6, 0), tag: "Fashion & Photo", why: "Editorial fan sweep" },
    { ...p("pro_sports", "orbit", "Sports Highlight Vortex", "orbit", 4.1, 1.75, 2.35, 18, 56, "spin", "expo", 8, "cyber", "#38bdf8", 3, -9), tag: "Sports & Gaming", why: "Dutch angle speed" },
    { ...p("pro_sphere", "sphere", "3D Globe Showcase", "sphere", 4.0, 1.5, 1.95, 10, 48, "spin", "smooth", 10, "glass", "#34d399", 7, 0), tag: "Agency Portfolio", why: "Fibonacci 3D sphere" },
    { ...p("pro_app", "coverflow", "App Promo Deck", "coverflow", 3.7, 1.7, 3.0, 6, 44, "snap", "bounce", 5, "clean", "#06b6d4", 5, 0), tag: "SaaS & Mobile", why: "9:16 mockup flow" },
    { ...p("pro_led", "wall", "Concert LED Panorama", "grid_wave", 5.0, 1.85, 2.35, 12, 50, "spin", "linear", 9, "neon", "#ec4899", 6, 0), tag: "Stage / Events", why: "Live wave wall" },
    { ...p("pro_loop", "infinity", "Infinity Brand Loop", "ribbon", 4.6, 1.75, 2.35, 14, 50, "spin", "linear", 8, "gold", "#fde047", 6, 0), tag: "Logo & Outro", why: "Seamless figure-8" },
  ];

  return { CATEGORIES, LIST, PRO_PLAYLIST };
})();
