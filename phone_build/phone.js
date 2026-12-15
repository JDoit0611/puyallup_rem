
  // ==== PHONE VERSION ================================================================================
  // camera for each stop on a phone: [u, v, zoom]. u, v = the map spot that sits in the middle of the open
  // map above the card (0-1 across, 0-1 down); zoom = how many screen-heights tall the whole map is.
  // "fit" shows the whole valley.
  const PHONE_CAM = {
    0: "fill",                   // Title: held upright the map fills the open space top to bottom (Jordan); sideways too
    1: [.80, .60, 1.15],         // Height Above The River
    2: [.79, .70, 1.5],          // Reading The REM
    3: [.775, .745, 2.3],        // Between Two Rivers
    4: [.785, .745, 2.0],        // Rivers That Keep Moving
    5: [.785, .745, 2.0],        // How Banks Move
    6: [.785, .745, 2.0],        // How Much Is 1.1 Million m³?
    7: [.74, .60, 1.5],         // Scars Of Old Channels
    8: [.703, .602, 3.1],        // Seeing Through The Trees
    9: [.75, .15, 1.15],         // A River That Changed Direction
    10: [.70, .31, 1.4],         // Where The White River Joins
    11: [.70, .36, 1.6],         // How Much Water Is 97m³ A Second?
    12: [.65, .11, 2.4],         // A Valley Level With Its River
    13: [.46, .31, 1.6],         // A River In A Straight Line
    14: [.13, .10, 1.9],        // Where The Sediment Goes
    15: "fit", 16: "fit",
    17: "drone", 18: "drone",   // In The End, How It Was Made: a slow drone flight down the river (DRONE below)
  };
  // the closing drone flight: zoomed in close, the camera loops along Jordan's drawn route (Dec 8): from below Orting,
  // a turn around Orting, up to Sumner, out along the White River and back, down to the bay and back, then home to Orting
  const DRONE = {
    zoom: 8.4,                   // map height in screen-heights (upright); 2x closer than before (Jordan)
    secs: 255,                   // one full loop; ground speed 1.3x the old flight (Jordan)
    path: [[0.871, 0.853], [0.818, 0.81], [0.792, 0.776], [0.815, 0.737], [0.795, 0.705], [0.766, 0.731], [0.776, 0.68], [0.752, 0.567], [0.733, 0.476], [0.713, 0.419], [0.653, 0.374], [0.68, 0.317], [0.69, 0.187], [0.713, 0.091], [0.785, 0.041], [0.865, 0.048], [0.944, 0.096], [0.987, 0.139], [0.957, 0.142], [0.911, 0.096], [0.845, 0.059], [0.785, 0.062], [0.759, 0.136], [0.733, 0.238], [0.706, 0.317], [0.647, 0.368], [0.528, 0.347], [0.422, 0.306], [0.297, 0.21], [0.165, 0.108], [0.073, 0.04], [0.04, 0.031], [0.063, 0.059], [0.165, 0.142], [0.297, 0.227], [0.429, 0.295], [0.561, 0.357], [0.634, 0.377], [0.71, 0.425], [0.713, 0.51], [0.693, 0.595], [0.69, 0.708], [0.726, 0.771], [0.792, 0.81]],
  };
  // In The End: the "Where This Is" box moves into the card itself, below the text
  // In The End and How It Was Made (Jordan, Dec 8): their info boxes (Where This Is, Credits) go at the bottom of the card
  const IN_CARD = {};
  [17, 18].forEach(k => {
    if (!CALLOUTS[k]) return;
    IN_CARD[k] = CALLOUTS[k].filter(c => c.kind === "stats" && c.html).map(c => c.html);
    CALLOUTS[k] = CALLOUTS[k].filter(c => !(c.kind === "stats" && c.html));
  });
  // where pop-up labels sit on a phone: stop: { pop-up number: [x, y] }. x = across the screen (0 left, 1 right);
  // y = down the open map (0 = just under the dot strip, 1 = just above the card). Pop-ups are numbered from 0 within each stop.
  const PHONE_POS = {
    7: { 0: [.72, .22], 1: [.5, 1] },
    9: { 1: [.27, .12], 2: [.76, .55], 3: [.72, .82], 4: [.27, .3] },   // see PHONE_STEPS below
    10: { 3: [.3, .8], 4: [.5, 0], 5: [.5, 0] },
    11: { 1: [.5, 0] },
    13: { 0: [.3, .45], 1: [.65, .82], 2: [.5, 0] },
    14: { 0: [.68, .2], 1: [.7, .7], 2: [.6, .86], 3: [.32, .04] },
    15: { 1: [.6, .78], 2: [.35, .45], 3: [.45, .06] },
    16: { 0: [.4, .55], 1: [.35, .2] },
    17: { 0: [.5, .5] },
    // 18: Credits now sits in the card
  };
  // held sideways, a few stops need their own spots (same format; the open map is right of the card)
  const PHONE_POS_LAND = {
    14: { 0: [.75, .32], 1: [.72, .68], 2: [.5, .88], 3: [.3, .04] },
    9: { 1: [.25, .28], 2: [.75, .62], 3: [.25, .82], 4: [.2, .5] },
  };
  Object.entries(PHONE_POS).forEach(([i, m]) => Object.entries(m).forEach(([n, xy]) => {
    const c = CALLOUTS[i] && CALLOUTS[i][n]; if (c) c.phone = xy;
  }));
  Object.entries(PHONE_POS_LAND).forEach(([i, m]) => Object.entries(m).forEach(([n, xy]) => {
    const c = CALLOUTS[i] && CALLOUTS[i][n]; if (c) c.phoneLand = xy;
  }));
  // A River That Changed Direction (Jordan, Dec 15): the four timeline pop-ups were stacked over the river and it was hard
  // to tell which pointed where. On a phone they are numbered 1-4 in the order they appear, with shorter wording; the map
  // marker carries the same number, and each new pop-up replaces the last one, so one shows at a time while the
  // numbered markers stay. stop: { pop-up number: { num, ptext, u, v } } (u, v = optional new marker spot)
  const PHONE_STEPS = {
    9: { 1: { num: 1, ptext: "Before 1906 · flowed north to Seattle", v: .012 },   // marker moved onto the drawn route north
         2: { num: 2, ptext: "1906 · flood and logjam at Auburn" },
         3: { num: 3, ptext: "Since 1906 · south to the Puyallup River" },
         4: { num: 4, ptext: "1914 · diversion dam keeps it south", u: .772, v: .052 } },   // left end of the red dam bar, clear of 2
  };
  Object.entries(PHONE_STEPS).forEach(([i, m]) => Object.entries(m).forEach(([n, o]) => {
    const c = CALLOUTS[i] && CALLOUTS[i][n]; if (c) Object.assign(c, o);
  }));
  // How It Was Made: the menu is folded into the ☰ button on a phone, so the arrow points there
  // How It Was Made: no word arrow on a phone; a beacon leads to the menu button, then to the Orting Study tab (see BEACON)
  if (CALLOUTS[18]) CALLOUTS[18] = CALLOUTS[18].filter(c => !c.arrow);
  const BEACON = { stop: 18, delay: 3.5, tab: "Orting Study" };

  // the open map: held upright, it runs from under the dot strip down to the top of the card;
  // held sideways, from the card's right edge to the screen's edge, and from the menu bar down to the dot strip
  const isLand = () => innerWidth > innerHeight;
  const navB = () => { const h = document.getElementById("quarto-header"); return h ? Math.max(h.getBoundingClientRect().bottom, 0) : 56; };
  const activeCard = () => document.querySelector(".cr-section .trigger.is-active .narrative");
  const cardTop = n => n ? innerHeight - 10 - n.offsetHeight : innerHeight;
  const topBar = () => { if (isLand()) return navB() + 4;
    const sb = document.getElementById("scrubber"); return sb ? sb.getBoundingClientRect().bottom : 60; };
  const band = (n = activeCard()) => {
    if (isLand()) {
      const sb = document.getElementById("scrubber");
      return { l: 8 + (n ? n.offsetWidth : innerWidth * .46) + 8, r: innerWidth, t: topBar(), b: sb ? sb.getBoundingClientRect().top - 4 : innerHeight };
    }
    return { l: 0, r: innerWidth, t: topBar(), b: cardTop(n) };
  };
  const bandL = () => band().l, bandR = () => band().r, bandBottom = () => band().b;
  const promptOpen = () => document.documentElement.classList.contains("ask-turn") && !isLand();

  // ---- full screen (Jordan, Dec 8): sideways only, and only where the browser can do it (Android).
  // iPhones can't put a web page in full screen, so nothing happens there.
  document.addEventListener("DOMContentLoaded", () => {
    const de = document.documentElement, req = de.requestFullscreen || de.webkitRequestFullscreen;
    const standalone = matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches || navigator.standalone;
    if (!req || standalone || !(document.fullscreenEnabled || document.webkitFullscreenEnabled)) return;
    const isFS = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
    // the welcome screen is an invisible full screen trigger (Jordan): a tap anywhere on it, card, buttons or the dark
    // backdrop, turns full screen on when sideways, and still does whatever it normally does
    const tourEl = document.getElementById("tour");
    if (tourEl) tourEl.addEventListener("click", () => {
      if (!isLand() || isFS()) return;
      const r = req.call(de, { navigationUI: "hide" }); if (r && r.catch) r.catch(() => {});
    }, true);
  });

  document.addEventListener("DOMContentLoaded", () => {
    const rot = document.getElementById("rotate");
    if (rot) {
      document.body.appendChild(rot);                     // above everything, menu bar included
      // shows first, on every visit while the phone is upright (Jordan). Skip = just this time (it asks again next load);
      // "Don't show me this again" = never again on this phone
      rot.querySelector("#rotate-skip").addEventListener("click", () => {
        document.documentElement.classList.remove("ask-turn");
      });
      const never = rot.querySelector("#rotate-never");
      if (never) never.addEventListener("click", () => {
        document.documentElement.classList.remove("ask-turn");
        try { localStorage.setItem("puyallup-landscape-off", "1"); } catch (e) {}
        welcomeWhenReady();
      });
    }
    // the welcome and guide open on every visit, as soon as the turn-sideways screen is out of the way
    // (Skip pressed, phone turned, or the screen was skipped on an earlier visit)
    let welcomed = new URLSearchParams(location.search).get("intro") === "0";
    const welcomeWhenReady = () => {
      if (welcomed || promptOpen()) return;
      try { if (localStorage.getItem("puyallup-intro-off-phone") === "1") return; } catch (e) {}   // "Don't show me this again"
      welcomed = true;
      const go = () => window.phoneOpenTour ? window.phoneOpenTour() : setTimeout(go, 100);
      setTimeout(go, 700);
    };
    if (rot) rot.querySelector("#rotate-skip").addEventListener("click", welcomeWhenReady);
    window.addEventListener("resize", welcomeWhenReady);
    window.addEventListener("orientationchange", () => setTimeout(welcomeWhenReady, 300));
    welcomeWhenReady();
    // coming back with the browser's Back button (or reopening the tab) restores the old page without
    // loading it again, so open the welcome again then too
    window.addEventListener("pageshow", e => { if (e.persisted && !document.body.classList.contains("tour-open")) { welcomed = false; welcomeWhenReady(); } });
    // the menu bar's height, for the side card when the phone is held sideways
    const setNavH = () => document.documentElement.style.setProperty("--nav-h", navB() + "px");
    setNavH(); window.addEventListener("resize", setNavH);
    const sticky = document.querySelector("#cr-map") && document.querySelector("#cr-map").closest(".sticky");
    const triggers = [...document.querySelectorAll(".cr-section .new-trigger")];
    if (!sticky || !triggers.length) return;
    // the map's size and place before any camera move
    let geo = null;
    const measure = () => {
      const tf = sticky.style.transform, tr = sticky.style.getPropertyValue("transition"), pr = sticky.style.getPropertyPriority("transition");
      sticky.style.setProperty("transition", "none", "important"); sticky.style.transform = "none";
      const r = sticky.getBoundingClientRect(), base = sticky.querySelector("img.base");
      const m = base ? base.getBoundingClientRect() : r;        // the map image itself (the box around it can be wider)
      sticky.style.transform = tf; sticky.getBoundingClientRect();
      if (tr) sticky.style.setProperty("transition", tr, pr); else sticky.style.removeProperty("transition");
      // once the story starts, the map is pinned at the top of the screen (its CSS top), not where it sits now
      const stack = sticky.closest(".sticky-col-stack") || sticky;
      const rTop = (parseFloat(getComputedStyle(stack).top) || 0) + r.top - stack.getBoundingClientRect().top;
      geo = { r, m, mTop: rTop + (m.top - r.top), cx: r.left + r.width / 2, cy: rTop + r.height / 2 };
    };
    // where the open map's middle is, and the zoom, for a card
    const view = n => {
      const bd = band(n), top = bd.t + 6, bottom = bd.b - 6;
      return { X: (bd.l + bd.r) / 2, Y: (top + bottom) / 2, bw: bd.r - bd.l, bh: bottom - top };
    };
    const zoomK = (z, vw) => isLand() ? z * 844 * Math.min(vw.bw / 390, vw.bh / 380) / geo.m.height : z * innerHeight / geo.m.height;
    // the camera that puts map spot (u, v) at screen point (X, Y) with scale k
    const camAt = (u, v, k, X, Y) => {
      const { r, m, mTop, cx, cy } = geo;
      const px = m.left + u * m.width, py = mTop + v * m.height;
      const tx = (X - cx - k * (px - cx)) / r.width * 100, ty = (Y - cy - k * (py - cy)) / r.height * 100;
      return { pan: tx.toFixed(2) + "%," + ty.toFixed(2) + "%", scale: k.toFixed(4) };
    };
    // keep the drone's view inside the map image (plus a margin past its soft edges), so only the LiDAR map shows
    const inside = (u, v, k, vw) => {
      const hu = vw.bw / 2 / (k * geo.m.width) + .03, hv = vw.bh / 2 / (k * geo.m.height) + .03;
      return [Math.min(Math.max(u, hu), 1 - hu), Math.min(Math.max(v, hv), 1 - hv)];
    };
    const setCams = () => {
      measure();
      let active = null;
      triggers.forEach((t, i) => {
        const cam = PHONE_CAM[i]; if (!cam) return;
        const vw = view(t.querySelector(".narrative"));
        let c;
        if (cam === "fit") c = camAt(.5, .5, Math.min((vw.bw - 8) / geo.m.width, vw.bh / geo.m.height), vw.X, vw.Y);
        else if (cam === "fill") c = camAt(.49, .565, Math.min(vw.bh / (.83 * geo.m.height), (vw.bw - 4) / (.97 * geo.m.width)), vw.X, vw.Y);   // frames the valley itself (map v .15 to .98)
        else if (cam === "drone") { const k = zoomK(DRONE.zoom, vw), [u, v] = inside(...droneAt(droneP), k, vw); c = camAt(u, v, k, vw.X, vw.Y); }
        else c = camAt(cam[0], cam[1], zoomK(cam[2], vw), vw.X, vw.Y);
        t.setAttribute("data-pan-to", c.pan);
        t.setAttribute("data-scale-by", c.scale);
        if (t.classList.contains("is-active")) active = t;
      });
      if (active && !droneOn) sticky.style.transform = `translate(${active.dataset.panTo}) scale(${active.dataset.scaleBy})`;
    };

    // ---- the drone flight -------------------------------------------------------------------------
    // a smooth closed curve through DRONE.path, walked at an even speed (a table of distances along it), so the flight never surges or stalls
    const droneCurve = (() => {
      const P = DRONE.path, n = P.length, pt = i => P[((i % n) + n) % n], out = [];
      for (let i = 0; i < n; i++) for (let j = 0; j < 24; j++) {
        const t = j / 24, a = pt(i - 1), b = pt(i), c = pt(i + 1), d = pt(i + 2);
        const cr = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
        out.push([cr(0), cr(1)]);
      }
      out.push(out[0]);
      const len = [0];
      for (let i = 1; i < out.length; i++) len.push(len[i - 1] + Math.hypot((out[i][0] - out[i - 1][0]) * 24, (out[i][1] - out[i - 1][1]) * 28));
      return { out, len, total: len[len.length - 1] };
    })();
    const droneAt = p => {
      const { out, len, total } = droneCurve, d = (((p % 1) + 1) % 1) * total;
      let lo = 0, hi = len.length - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (len[m] <= d) lo = m; else hi = m; }
      const t = (d - len[lo]) / ((len[hi] - len[lo]) || 1);
      return [out[lo][0] + (out[hi][0] - out[lo][0]) * t, out[lo][1] + (out[hi][1] - out[lo][1]) * t];
    };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let droneOn = false, droneP = 0, droneRaf = 0, droneWait = 0, last = 0, curX = null, curY = null;
    const droneFrame = now => {
      const dt = last ? Math.min(now - last, 100) / 1000 : 0; last = now;
      droneP = (droneP + dt / DRONE.secs) % 1;           // loops round and round
      const n = document.querySelector(".cr-section .trigger.is-active .narrative"), vw = view(n);
      // the open map's middle moves when the card changes; glide to it instead of jumping
      curX = curX == null ? vw.X : curX + (vw.X - curX) * .04; curY = curY == null ? vw.Y : curY + (vw.Y - curY) * .04;
      const k = zoomK(DRONE.zoom, vw), [u, v] = inside(...droneAt(droneP), k, vw), c = camAt(u, v, k, curX, curY);
      sticky.style.transform = `translate(${c.pan}) scale(${c.scale})`;
      triggers.forEach((t, i) => { if (PHONE_CAM[i] === "drone") { t.setAttribute("data-pan-to", c.pan); t.setAttribute("data-scale-by", c.scale); } });
      droneRaf = requestAnimationFrame(droneFrame);
    };
    // ---- the fly-by video (figures/flyby, made by the desktop thread): same route, sharp 3m map, perfectly smooth.
    // One file per way the phone is held; it downloads only from stop 16 on. The live flight above is the backup.
    const VID = { land: "figures/flyby/flyby_720.mp4", port: "figures/flyby/flyby_portrait.mp4",
                  zoom: 4.8, landX: .73, start: [.839, .8248], rate: 1.5 };   // played 1.5x faster (Jordan)   // map height = 4.8 frames; first frame centres on this map spot
    const vid = document.createElement("video");
    vid.className = "flyvid"; vid.muted = true; vid.defaultMuted = true; vid.loop = true; vid.playsInline = true;
    vid.setAttribute("muted", ""); vid.setAttribute("playsinline", ""); vid.setAttribute("aria-hidden", "true"); vid.preload = "none";
    (sticky.parentElement || document.body).append(vid);
    let vidBad = false, vidShown = false;
    vid.addEventListener("error", () => { vidBad = true; }, true);
    const vidSrc = () => isLand() ? VID.land : VID.port;
    const warmVid = () => { if (vidBad || vid.getAttribute("src") === vidSrc()) return;
      const t = vid.currentTime || 0, playing = !vid.paused;
      vid.src = vidSrc(); vid.preload = "auto"; vid.load();
      if (t) vid.addEventListener("loadedmetadata", () => { try { vid.currentTime = t; } catch (e) {} vid.playbackRate = VID.rate; if (playing) vid.play().catch(() => {}); }, { once: true }); };
    // upright, the video is stretched taller so the route sits in the open map above the card instead of behind it
    const fitVid = () => {
      if (isLand()) { vid.style.top = "0px"; vid.style.height = "100%"; return; }
      const n = document.querySelector(".cr-section .trigger.is-active .narrative"), y = view(n).Y, H = 2 * Math.max(innerHeight - y, y);
      vid.style.top = (y - H / 2) + "px"; vid.style.height = H + "px";
    };
    // where the video puts the start of the route, and at what zoom: the map underneath is set to match, so the scale bar reads true
    const vidCam = () => {
      const W = vid.clientWidth || innerWidth, H = vid.clientHeight || innerHeight, fw = isLand() ? 1280 : 720, fh = isLand() ? 720 : 1280;
      const sc = Math.max(W / fw, H / fh), top = vid.offsetTop || 0;
      const x = isLand() ? (W - fw * sc) / 2 + VID.landX * fw * sc : W / 2, y = top + H / 2;
      return camAt(VID.start[0], VID.start[1], VID.zoom * fh * sc / geo.m.height, x, y);
    };
    const showVid = () => {
      if (!droneOn || vidShown) return;
      vidShown = true; vid.classList.add("on"); cancelAnimationFrame(droneRaf);
    };
    new MutationObserver(() => {                          // start downloading the video from stop 16
      const i = triggers.findIndex(t => t.classList.contains("is-active"));
      if (i >= 15 && !still) warmVid();
    }).observe(document.querySelector(".cr-section"), { subtree: true, attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", () => { if (vid.getAttribute("src")) { warmVid(); fitVid(); } });
    const droneStart = () => {
      if (droneOn || droneWait || still) return;
      warmVid();
      droneWait = setTimeout(() => {                       // let the camera fly in first
        droneWait = 0; droneOn = true; last = 0; curX = curY = null; vidShown = false;
        const live = () => { if (!droneOn || vidShown) return; vid.pause(); last = 0; curX = curY = null;
          sticky.style.setProperty("transition", "opacity .8s linear", "important"); droneRaf = requestAnimationFrame(droneFrame); };
        if (vidBad) return live();
        // glide down to exactly the video's first frame, then let the video take over
        fitVid(); const c = vidCam();
        sticky.style.setProperty("transition", "transform 2.8s cubic-bezier(.45, 0, .2, 1)", "important");
        sticky.style.transform = `translate(${c.pan}) scale(${c.scale})`;
        triggers.forEach((t, i) => { if (PHONE_CAM[i] === "drone") { t.setAttribute("data-pan-to", c.pan); t.setAttribute("data-scale-by", c.scale); } });
        setTimeout(() => {
          if (!droneOn) return;
          sticky.style.setProperty("transition", "opacity .8s linear", "important");
          try { vid.currentTime = 0; } catch (e) {}
          vid.playbackRate = VID.rate; vid.defaultPlaybackRate = VID.rate;
          const p = vid.play();
          if (p && p.then) p.then(() => { if (vid.readyState >= 2) showVid(); else vid.addEventListener("playing", showVid, { once: true }); }).catch(live);
          else showVid();
          setTimeout(() => { if (droneOn && !vidShown) live(); }, 9000);   // too slow to start: fly live instead
        }, 2800);
      }, 1800);
    };
    const droneStop = () => {
      clearTimeout(droneWait); droneWait = 0;
      if (!droneOn) return;
      vidShown = false;
      if (vid.classList.contains("on")) { vid.classList.remove("on"); setTimeout(() => { if (!droneOn) vid.pause(); }, 1300); } else vid.pause();
      droneOn = false; cancelAnimationFrame(droneRaf);
      sticky.style.removeProperty("transition");
      droneP = 0; setCams();                // next time, start below Orting again
      const t = triggers.find(t => t.classList.contains("is-active"));
      if (t) sticky.style.transform = `translate(${t.dataset.panTo}) scale(${t.dataset.scaleBy})`;
    };
    const watchDrone = () => {
      const i = triggers.findIndex(t => t.classList.contains("is-active"));
      if (PHONE_CAM[i] === "drone") droneStart(); else droneStop();
    };
    // ---- the beacon on the last stop: pulsing rings on the menu button, then on the Orting Study tab once the menu is open
    const beacon = document.createElement("div"); beacon.id = "beacon"; beacon.setAttribute("aria-hidden", "true");
    beacon.innerHTML = "<i></i><i></i><b></b>"; document.body.appendChild(beacon);
    let beaconTimer = 0, beaconRaf = 0, beaconOn = false;
    const beaconTarget = () => {
      const menu = document.getElementById("navbarCollapse");
      if (menu && menu.classList.contains("show")) {
        const tab = [...menu.querySelectorAll(".nav-link")].find(a => a.textContent.trim() === BEACON.tab);
        if (tab) return tab.querySelector(".menu-text") || tab;
      }
      return document.querySelector(".navbar-toggler");
    };
    const beaconFollow = () => {
      const t = beaconTarget(), r = t && t.getBoundingClientRect();
      if (r && r.width) { beacon.style.left = (r.left + r.width / 2) + "px"; beacon.style.top = (r.top + r.height / 2) + "px";
        beacon.classList.toggle("wide", t.classList.contains("menu-text")); }
      beaconRaf = requestAnimationFrame(beaconFollow);
    };
    // opening the menu must not move the story (on a short sideways screen it could skip a stop)
    const menuEl = document.getElementById("navbarCollapse");
    let menuY = null;
    if (menuEl) {
      menuEl.addEventListener("show.bs.collapse", () => { menuY = scrollY; document.body.classList.add("menu-open"); });
      menuEl.addEventListener("hide.bs.collapse", () => document.body.classList.remove("menu-open"));
      menuEl.addEventListener("hidden.bs.collapse", () => { if (menuY != null) scrollTo(0, menuY); menuY = null; });
      window.addEventListener("scroll", () => { if (menuY != null && Math.abs(scrollY - menuY) > 1) scrollTo(0, menuY); });
    }
    const beaconShow = () => { beaconOn = true; beaconFollow(); beacon.classList.add("on"); };
    const beaconHide = () => { clearTimeout(beaconTimer); beaconTimer = 0; beaconOn = false; cancelAnimationFrame(beaconRaf); beacon.classList.remove("on"); };
    const watchBeacon = i => {
      if (i === BEACON.stop) { if (!beaconOn && !beaconTimer) beaconTimer = setTimeout(() => { beaconTimer = 0; beaconShow(); }, BEACON.delay * 1000); }
      else if (beaconOn || beaconTimer) beaconHide();
    };
    new MutationObserver(() => watchBeacon(triggers.findIndex(t => t.classList.contains("is-active"))))
      .observe(document.querySelector(".cr-section"), { subtree: true, attributes: true, attributeFilter: ["class"] });
    new MutationObserver(watchDrone).observe(document.querySelector(".cr-section"), { subtree: true, attributes: true, attributeFilter: ["class"] });

    // In The End, How It Was Made: their info boxes sit at the bottom of the card, above its swipe prompt
    Object.entries(IN_CARD).forEach(([k, list]) => list.forEach(html => {
      const n = triggers[k] && triggers[k].querySelector(".narrative");
      if (!n || n.querySelector(".in-card")?.innerHTML === html) return;
      const box = document.createElement("div");
      box.className = "callout-label stats in-card"; box.innerHTML = html;
      const hint = n.querySelector(".scroll-hint"); hint ? hint.parentNode.insertBefore(box, hint) : n.appendChild(box);
    }));
    setCams();
    // a new definition or info box takes the place of the one before it (there's only room for one)
    const pops = document.getElementById("callouts");
    if (pops) new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
      if (!n.classList || !n.matches(".callout-label.why, .callout-label.stats")) return;
      pops.querySelectorAll(".callout-label.why, .callout-label.stats").forEach(o => { if (o !== n) { o.classList.remove("on"); setTimeout(() => o.remove(), 700); } });
    }))).observe(pops, { childList: true });
    // cards with more to read get a small swipe gesture at the bottom, until they are scrolled to the end
    const CUE = '<svg viewBox="0 0 28 44"><path class="trail" d="M14 36 V8"/><circle class="tip" cx="14" cy="34" r="6"/></svg>';
    const cards = [...document.querySelectorAll(".cr-section .new-trigger .narrative")];
    const checkCue = n => n.classList.toggle("can-scroll",
      n.scrollHeight > n.clientHeight + 4 && n.scrollTop + n.clientHeight < n.scrollHeight - 14);
    cards.forEach(n => {
      const t = document.createElement("div"); t.className = "scroll-cue top"; t.setAttribute("aria-hidden", "true"); t.innerHTML = CUE;
      const d = document.createElement("div"); d.className = "scroll-cue fade"; d.setAttribute("aria-hidden", "true");
      n.prepend(t); n.appendChild(d);                      // gesture in the top-right corner, soft fade along the bottom
      n.addEventListener("scroll", () => checkCue(n), { passive: true });
    });
    const checkAll = () => cards.forEach(checkCue);
    checkAll(); window.addEventListener("resize", checkAll); window.addEventListener("load", checkAll);

    // ---- held upright, a big pop-up box (like the yellow one on stop 12) can run down over the card. Then the
    // card shrinks to start just under the box and scrolls inside, so nothing is covered and the reader can
    // still scroll back up. It grows back when the box goes (or the pop-ups are hidden) ----
    const fitCard = () => {
      const n = activeCard();
      cards.forEach(c => { if (c !== n && c.style.maxHeight) { c.style.maxHeight = ""; c.classList.remove("squeezed"); } });
      if (!n) return;
      let lowest = 0;
      if (!isLand() && !document.body.classList.contains("hide-pops"))
        document.querySelectorAll("#callouts .callout-label.on:is(.why, .stats)").forEach(l => {
          const r = l.getBoundingClientRect(); if (r.height) lowest = Math.max(lowest, r.bottom);
        });
      const bottom = innerHeight - 10;
      const full = n.style.maxHeight ? null : n.offsetHeight;
      if (lowest && lowest + 10 > bottom - (full || n.scrollHeight)) {
        const mh = Math.max(140, bottom - lowest - 10);
        if (n.style.maxHeight !== mh + "px") { n.style.maxHeight = mh + "px"; n.classList.add("squeezed"); setTimeout(() => checkCue(n), 450); }
      } else if (n.style.maxHeight) { n.style.maxHeight = ""; n.classList.remove("squeezed"); setTimeout(() => checkCue(n), 450); }
    };
    if (pops) new MutationObserver(() => setTimeout(fitCard, 60)).observe(pops, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    cards.forEach(c => new MutationObserver(() => setTimeout(fitCard, 60)).observe(c.closest(".trigger") || c, { attributes: true, attributeFilter: ["class"] }));
    window.addEventListener("resize", () => setTimeout(fitCard, 100));

    // ---- hide / show pop-ups: an eye button at the corner of the open map. One press clears the labels and
    // boxes so the map underneath can be seen; the next press brings them back ----
    const eye = document.createElement("button");
    eye.id = "pop-toggle"; eye.type = "button"; eye.setAttribute("aria-label", "Hide pop-ups"); eye.setAttribute("aria-pressed", "false");
    eye.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="slash" d="M4 4l16 16"/></svg>';
    document.body.append(eye);
    eye.addEventListener("click", () => {
      const off = document.body.classList.toggle("hide-pops");
      eye.setAttribute("aria-pressed", off ? "true" : "false");
      eye.setAttribute("aria-label", off ? "Show pop-ups" : "Hide pop-ups");
      setTimeout(fitCard, 60);
    });
    const placeEye = () => {
      const b = band();
      eye.style.left = (b.l + 10) + "px";
      eye.style.top = (b.b - 10 - 38) + "px";
      // shown from stop 4 to the end (Jordan); the tour shows it on its own step
      const i = [...document.querySelectorAll(".cr-section .new-trigger")].findIndex(t => t.classList.contains("is-active"));
      eye.classList.toggle("none", i < 3);
    };
    setInterval(placeEye, 250); window.addEventListener("resize", placeEye);
    // tour step "Hide pop-ups": the eye shows (even on the first stops) and a fingertip taps it, just for show
    const eyeTap = document.createElement("div"); eyeTap.id = "eye-tap"; eyeTap.setAttribute("aria-hidden", "true");
    eyeTap.innerHTML = "<i></i><u></u>"; document.body.append(eyeTap);
    let eyeTimer = 0;
    const eyeStep = () => { const h = document.querySelector("#tour .card h3");
      return document.body.classList.contains("tour-open") && h && h.textContent.trim() === "Hide pop-ups"; };
    const eyeCheck = () => {
      if (eyeStep()) {
        if (!document.body.classList.contains("tour-eye")) document.body.classList.add("tour-eye");
        if (!eyeTimer) {
          const tick = () => {
            if (!eyeStep()) return;
            placeEye(); const r = eye.getBoundingClientRect();
            eyeTap.style.left = (r.left + r.width / 2) + "px"; eyeTap.style.top = (r.top + r.height / 2) + "px";
            eyeTap.className = "on"; setTimeout(() => { eyeTap.className = "on press"; eye.classList.add("demo-press"); }, 500);
            setTimeout(() => { eye.classList.remove("demo-press"); }, 1000);
            setTimeout(() => { eyeTap.className = ""; }, 1500);
          };
          tick(); eyeTimer = setInterval(tick, 2400);
        }
      } else {
        if (document.body.classList.contains("tour-eye")) document.body.classList.remove("tour-eye"); clearInterval(eyeTimer); eyeTimer = 0; eyeTap.className = ""; eye.classList.remove("demo-press");
      }
    };
    const tourBox = document.getElementById("tour");
    if (tourBox) new MutationObserver(eyeCheck).observe(tourBox, { subtree: true, childList: true });
    new MutationObserver(eyeCheck).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    if (document.fonts) document.fonts.ready.then(checkAll);
    // on the findings stops, the card scrolls to the box that lights up
    document.querySelectorAll(".find-item").forEach(b => new MutationObserver(() => {
      if (!/lit-/.test(b.className)) return;
      const n = b.closest(".narrative"); if (n) n.scrollTo({ top: b.offsetTop - 10, behavior: "smooth" });
    }).observe(b, { attributes: true, attributeFilter: ["class"] }));
    // ---- dot strip magnifier: hold a finger on the strip and slide; dots near the finger swell
    // like the Mac dock, a bubble names the stop, and letting go jumps there ----
    const strip = document.getElementById("scrubber");
    if (strip) {
      const bub = document.createElement("div"); bub.id = "scrub-bubble"; document.body.append(bub);
      let sdots = [];
      let pick = -1, centres = [];
      const nameOf = i => (sdots[i].getAttribute("aria-label") || "").replace(/^Stop \d+: /, "");
      const spread = x => {
        let best = 0, bd = 1e9;
        sdots.forEach((d, i) => {
          const dist = Math.abs(x - centres[i]);
          const g = Math.exp(-((dist / 34) ** 2));           // 1 under the finger, fading out over ~2 dots
          d.style.setProperty("--mag", (1 + 2.3 * g).toFixed(3));
          if (dist < bd) { bd = dist; best = i; }
        });
        if (best !== pick) {
          pick = best;
          sdots.forEach((d, i) => d.classList.toggle("pick", i === best));
          bub.innerHTML = `<b>${best + 1}</b>${nameOf(best)}`;
          if (navigator.vibrate) try { navigator.vibrate(6); } catch (e) {}
        }
        const r = strip.getBoundingClientRect(), bw = bub.offsetWidth;
        bub.style.left = Math.max(8, Math.min(innerWidth - bw - 8, centres[best] - bw / 2)) + "px";
        bub.style.top = (isLand() ? r.top - bub.offsetHeight - 30 : r.bottom + 30) + "px";
      };
      const start = e => {
        if (promptOpen() || document.body.classList.contains("tour-open") || e.touches.length > 1) return;
        e.preventDefault(); e.stopPropagation();
        sdots = [...strip.querySelectorAll("button")]; if (!sdots.length) return;
        centres = sdots.map(d => { const b = d.getBoundingClientRect(); return b.left + b.width / 2; });
        pick = -1; strip.classList.add("mag"); bub.classList.add("on");
        spread(e.touches[0].clientX);
      };
      const move = e => { if (!strip.classList.contains("mag")) return; e.preventDefault(); e.stopPropagation(); spread(e.touches[0].clientX); };
      const end = e => {
        if (!strip.classList.contains("mag")) return;
        e.preventDefault(); e.stopPropagation();
        strip.classList.remove("mag"); bub.classList.remove("on");
        sdots.forEach(d => { d.style.removeProperty("--mag"); d.classList.remove("pick"); });
        if (e.type === "touchend" && pick >= 0 && window.phoneJump) window.phoneJump(pick);
        pick = -1;
      };
      // ---- wordless demo during the tour's "Jump to any stop" step: a fingertip presses the strip,
      // slides along it with the dots swelling under it, then lifts ----
      const finger = document.createElement("div"); finger.id = "scrub-finger"; finger.setAttribute("aria-hidden", "true");
      finger.innerHTML = "<i></i>"; document.body.append(finger);
      let demoRaf = 0, demoT0 = 0;
      const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const demoStep = () => {
        const card = document.querySelector("#tour .card h3");
        return document.body.classList.contains("tour-open") && card && card.textContent.trim() === "Jump to any stop";
      };
      const demoClear = () => {
        cancelAnimationFrame(demoRaf); demoRaf = 0; finger.className = "";
        sdots.forEach(d => { d.style.removeProperty("--mag"); d.classList.remove("pick"); });
      };
      const demoFrame = now => {
        if (!demoStep() || strip.classList.contains("mag")) { demoClear(); return; }
        sdots = [...strip.querySelectorAll("button")];
        const n = sdots.length; if (!n) { demoRaf = requestAnimationFrame(demoFrame); return; }
        centres = sdots.map(d => { const b = d.getBoundingClientRect(); return b.left + b.width / 2; });
        const cy = (r => r.top + r.height / 2)(strip.getBoundingClientRect());
        const xAt = k => centres[Math.max(0, Math.min(n - 1, Math.round(k)))];
        // 0-0.5s press at stop 3, slide to stop 14 by 2.3s, back to stop 8 by 3.4s, hold, lift at 4s, rest until 5.2s
        const t = ((now - demoT0) / 1000) % 5.2;
        let x, phase;
        if (t < .5) { x = xAt(2); phase = "down"; }
        else if (t < 2.3) { x = xAt(2) + (xAt(13) - xAt(2)) * ease((t - .5) / 1.8); phase = "slide"; }
        else if (t < 3.4) { x = xAt(13) + (xAt(7) - xAt(13)) * ease((t - 2.3) / 1.1); phase = "slide"; }
        else if (t < 4) { x = xAt(7); phase = "slide"; }
        else { x = xAt(7); phase = t < 4.5 ? "lift" : "rest"; }
        finger.style.left = x + "px"; finger.style.top = cy + "px";
        finger.className = "on " + phase;
        const grow = phase === "down" ? t / .5 : phase === "slide" ? 1 : phase === "lift" ? 1 - (t - 4) / .5 : 0;
        let best = 0, bd = 1e9;
        sdots.forEach((d, i) => {
          const dist = Math.abs(x - centres[i]);
          d.style.setProperty("--mag", (1 + 2.3 * grow * Math.exp(-((dist / 34) ** 2))).toFixed(3));
          if (dist < bd) { bd = dist; best = i; }
        });
        sdots.forEach((d, i) => d.classList.toggle("pick", grow > .5 && i === best));
        demoRaf = requestAnimationFrame(demoFrame);
      };
      const demoCheck = () => {
        if (demoStep() && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          if (!demoRaf) { demoT0 = performance.now(); demoRaf = requestAnimationFrame(demoFrame); }
        } else if (demoRaf) demoClear();
        if (swStep() && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          if (!swRaf) { swT0 = performance.now(); swRaf = requestAnimationFrame(swFrame); }
        } else if (swRaf) swClear();
      };
      // ---- wordless demo during the tour's "Swipe to move" step: a fingertip swipes up twice, then down once,
      // inside the highlighted area ----
      const swiper = document.createElement("div"); swiper.id = "swipe-finger"; swiper.setAttribute("aria-hidden", "true");
      swiper.innerHTML = "<s></s><i></i>"; document.body.append(swiper);
      let swRaf = 0, swT0 = 0;
      const swStep = () => {
        const card = document.querySelector("#tour .card h3");
        return document.body.classList.contains("tour-open") && card && card.textContent.trim() === "Swipe to move";
      };
      const swClear = () => { cancelAnimationFrame(swRaf); swRaf = 0; swiper.className = ""; };
      const swFrame = now => {
        if (!swStep()) { swClear(); return; }
        const sp = document.querySelector("#tour .spot"), r = sp && sp.getBoundingClientRect();
        if (!r || !r.width) { swRaf = requestAnimationFrame(swFrame); return; }
        const span = Math.min(r.height * .55, 170), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        // each swipe: 0.25s press, 0.6s glide, 0.3s lift, 0.45s rest; up, up, down, then a longer pause
        const t = ((now - swT0) / 1000) % 6;
        const k = Math.min(2, Math.floor(t / 1.6)), s = t - k * 1.6, up = k < 2;
        if (t >= 4.8) { swiper.className = ""; swRaf = requestAnimationFrame(swFrame); return; }
        let f, phase;
        if (s < .25) { f = 0; phase = "down"; }
        else if (s < .85) { f = ease((s - .25) / .6); phase = "slide"; }
        else if (s < 1.15) { f = 1; phase = "lift"; }
        else { f = 1; phase = "rest"; }
        const y0 = cy + (up ? 1 : -1) * span / 2, y = y0 - (up ? 1 : -1) * span * f;
        swiper.style.left = cx + "px"; swiper.style.top = y + "px";
        const trail = swiper.querySelector("s");
        trail.style.height = (span * f) + "px"; trail.style.transform = up ? "none" : "translateY(-100%)";
        trail.style.top = up ? "0" : "0";
        swiper.className = "on " + phase + (up ? " up" : " dn");
        swRaf = requestAnimationFrame(swFrame);
      };
      const tourEl = document.getElementById("tour");
      if (tourEl) new MutationObserver(demoCheck).observe(tourEl, { subtree: true, childList: true });
      new MutationObserver(demoCheck).observe(document.body, { attributes: true, attributeFilter: ["class"] });
      strip.addEventListener("touchstart", start, { passive: false });
      strip.addEventListener("touchmove", move, { passive: false });
      strip.addEventListener("touchend", end, { passive: false });
      strip.addEventListener("touchcancel", end, { passive: false });
    }
    // ---- big map layers load only when a nearby stop needs them, and far-away ones are let go, so an
    // iPhone never has to hold all of them in memory at once (too many made Safari reload the page) ----
    const lazy = [...document.querySelectorAll("#cr-map img.layer[data-src]")];
    const trigs = [...document.querySelectorAll(".cr-section .new-trigger")];
    const layerName = img => (img.className.match(/layer-([\w-]+)/) || [])[1];
    const usedAt = i => {
      const s = new Set();
      (CALLOUTS[i] || []).forEach(c => c.layer && s.add(c.layer));
      (KEEP[i] || []).forEach(k => s.add(k));
      if (trigs[i] && trigs[i].dataset.layer) s.add(trigs[i].dataset.layer);
      return s;
    };
    const near = (i, a, b) => { const s = new Set(); for (let k = i - a; k <= i + b; k++) usedAt(k).forEach(n => s.add(n)); return s; };
    const loadLayers = () => {
      const i = Math.max(0, trigs.findIndex(t => t.classList.contains("is-active")));
      const need = near(i, 1, 3), keepIt = near(i, 3, 4);       // three stops ahead, so a layer is ready before its stop
      lazy.forEach(img => {
        const n = layerName(img);
        if (need.has(n)) { if (!img.getAttribute("src")) { img.src = img.dataset.src; if (img.decode) img.decode().catch(() => {}); } }
        else if (!keepIt.has(n) && img.getAttribute("src")) img.removeAttribute("src");
      });
    };
    trigs.forEach(t => new MutationObserver(loadLayers).observe(t, { attributes: true, attributeFilter: ["class"] }));
    loadLayers();
    window.addEventListener("load", setCams);
    window.addEventListener("resize", setCams);
    // turning the phone changes every card's height, so the same scroll spot lands on a different stop.
    // Remember the stop the reader is on, and after the turn put them back on it with the map and pop-ups redrawn.
    (() => {
      const nts = [...document.querySelectorAll(".cr-section .new-trigger")];
      const activeNow = () => nts.findIndex(t => t.classList.contains("is-active") || t.querySelector(".is-active"));
      let keep = Math.max(activeNow(), 0), land = isLand(), turning = 0;
      setInterval(() => { if (!turning && isLand() === land) { const a = activeNow(); if (a >= 0) keep = a; } }, 200);
      const back = last => {
        const t = nts[keep]; if (!t) return;
        const r = t.getBoundingClientRect();
        window.scrollTo({ top: scrollY + r.top + r.height / 2 - innerHeight / 2, behavior: "instant" });
        setCams(); window.dispatchEvent(new Event("scroll"));
        if (last) window.dispatchEvent(new Event("resize"));        // redraws this stop's pop-ups in their new places
      };
      const onTurn = () => {
        if (isLand() === land) return;
        land = isLand(); clearTimeout(turning);
        [60, 300, 700, 1200].forEach(ms => setTimeout(() => back(ms >= 700), ms));   // iPhones finish resizing in steps
        turning = setTimeout(() => { turning = 0; }, 1400);
      };
      window.addEventListener("resize", onTurn);
      if (window.visualViewport) visualViewport.addEventListener("resize", onTurn);
      window.addEventListener("orientationchange", () => setTimeout(onTurn, 50));
    })();
    if (document.fonts) document.fonts.ready.then(setCams);
  });
  // ==== end of phone settings ======================================================================
