// Display scale fix (desktop only).
// Windows laptops often run at 125% or 150% "display scale", which makes the whole site look zoomed in.
// This script works out the Windows scale, then shrinks the page by the same amount so it looks like it does
// at 100%. Ctrl + / Ctrl - browser zoom still works on top of it (it isn't undone), so readers can still
// make things bigger.
//   - Only on Windows, in Chrome / Edge / other Chromium browsers (Firefox mixes browser zoom and display
//     scale together, so it can't tell them apart). Phones, tablets and Macs are left alone.
//   - Never makes the page wider than 2576 px, so big 4K screens at 200% don't get tiny text.
//   - Test it anywhere with ?scale=1.25 (pretend the screen is at 125%), or turn it off with ?scale=off.
(() => {
  if (window.__scaleFix) return;
  window.__scaleFix = { z: 1 };
  let os = 1;
  try {
    const q = (location.search.match(/[?&]scale=([^&]+)/) || [])[1];
    if (q === "off") return;
    const coarse = matchMedia("(pointer: coarse)").matches;
    if (q && !isNaN(+q)) os = +q;
    else {
      const ua = navigator.userAgent, data = navigator.userAgentData;
      const windows = data ? data.platform === "Windows" : /Windows/.test(ua);
      const chromium = !!(data && data.brands && data.brands.some(b => /Chromium/.test(b.brand))) || /Chrome\//.test(ua);
      if (!windows || !chromium || /Firefox\//.test(ua) || coarse) return;
      // devicePixelRatio = display scale x browser zoom. Chrome's window.outerWidth isn't affected by
      // browser zoom but innerWidth is, so outer / inner gives the browser zoom. Snap both to real steps.
      const snap = (v, steps, tol) => { const s = steps.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
        return Math.abs(s - v) <= tol ? s : 0; };
      const zoom = snap(window.outerWidth / window.innerWidth,
        [0.25, 0.33, 0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4, 5], 0.06);
      if (!zoom || !window.outerWidth) return;
      os = snap(window.devicePixelRatio / zoom, [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 3, 3.5], 0.05);
    }
    if (!(os > 1)) return;
  } catch (e) { return; }

  // shrink by the display scale, but don't let the page get wider than 2576 px
  const z = Math.max(1 / os, Math.min(1, window.innerWidth / 2576));
  if (z > 0.97) return;
  const K = 1 / z;
  window.__scaleFix = { z, os };
  const root = document.documentElement;
  root.style.zoom = z;
  root.classList.add("scale-fixed");

  // ---- CSS: under zoom, 100vw / 100vh would only fill part of the screen, so stretch viewport units by 1/z,
  //      and move width/height breakpoints in @media rules so they flip at the same page width as before.
  const UNIT = /(-?\d*\.?\d+)(dvh|svh|lvh|vh|dvw|svw|lvw|vw|vmin|vmax)\b/g;
  const fixUnits = s => s.replace(UNIT, (m, n, u) => (+n * K).toFixed(4).replace(/\.?0+$/, "") + u);
  const MQ = /\(\s*(min|max)-(width|height)\s*:\s*(\d*\.?\d+)px\s*\)/g;
  const fixMedia = s => s.replace(MQ, (m, a, b, n) => `(${a}-${b}: ${(+n * z).toFixed(2)}px)`);
  const fixText = s => fixMedia(fixUnits(s));
  const doneRules = new WeakSet();
  const fixRules = rules => {
    for (const r of rules) {
      if (doneRules.has(r)) continue;
      doneRules.add(r);
      if (r.media && r.media.mediaText && MQ.test((MQ.lastIndex = 0, r.media.mediaText))) {
        MQ.lastIndex = 0; try { r.media.mediaText = fixMedia(r.media.mediaText); } catch (e) {}
      }
      const st = r.style;
      if (st) {
        for (let i = 0; i < st.length; i++) {
          const p = st[i], v = st.getPropertyValue(p);
          UNIT.lastIndex = 0;
          if (UNIT.test(v)) { UNIT.lastIndex = 0; st.setProperty(p, fixUnits(v), st.getPropertyPriority(p)); }
        }
      }
      if (r.cssRules) fixRules(r.cssRules);
    }
  };
  const fixSheet = sheet => { try { if (sheet && sheet.cssRules) fixRules(sheet.cssRules); } catch (e) {} };
  const wrote = new WeakMap();   // style element -> the text this script put in it
  const fixStyleEl = el => {
    const t = el.textContent;
    if (wrote.get(el) === t) return;
    const f = fixText(t);
    wrote.set(el, f);
    if (f !== t) el.textContent = f;
  };
  const fixLink = el => { if (el.sheet) fixSheet(el.sheet); el.addEventListener("load", () => fixSheet(el.sheet)); };
  const visit = n => {
    if (n.nodeType !== 1) return;
    if (n.tagName === "STYLE") fixStyleEl(n);
    else if (n.tagName === "LINK" && /stylesheet/i.test(n.rel)) fixLink(n);
    if (n.firstElementChild) n.querySelectorAll("style, link[rel~=stylesheet]").forEach(visit);
  };
  visit(root);
  new MutationObserver(ms => {
    for (const m of ms) {
      const t = m.type === "characterData" ? m.target.parentNode : m.target;
      if (t && t.tagName === "STYLE") fixStyleEl(t);
      m.addedNodes.forEach(visit);
    }
  }).observe(root, { childList: true, subtree: true, characterData: true });
  const sweep = () => { for (const s of document.styleSheets) if (!s.ownerNode || s.ownerNode.tagName !== "STYLE") fixSheet(s); };
  document.addEventListener("DOMContentLoaded", sweep);
  window.addEventListener("load", sweep);

  // ---- JavaScript: under zoom, Chrome reports window size, scroll, mouse and box positions in screen-sized
  //      pixels but lays the page out in page pixels. Make them all report page pixels, so the story's map
  //      math, pop-ups and scrolling work just like they do at 100%.
  const def = (obj, prop, get, set) => {
    const d = Object.getOwnPropertyDescriptor(obj, prop);
    if (!d || !d.configurable) return null;
    const orig = d.get ? d.get : () => d.value;
    Object.defineProperty(obj, prop, { configurable: true, enumerable: d.enumerable,
      get() { return get(orig.call(this), this); }, set: set || d.set || undefined });
    return orig;
  };
  const div = v => v / z;
  ["innerWidth", "innerHeight", "scrollX", "scrollY", "pageXOffset", "pageYOffset"].forEach(p => def(window, p, div));
  def(window, "devicePixelRatio", v => v * z);
  if (window.VisualViewport) ["width", "height", "offsetLeft", "offsetTop", "pageLeft", "pageTop"]
    .forEach(p => def(VisualViewport.prototype, p, div));

  const scaleArgs = args => {
    if (args.length && typeof args[0] === "object" && args[0]) {
      const o = Object.assign({}, args[0]);
      if (o.top != null) o.top *= z;
      if (o.left != null) o.left *= z;
      return [o];
    }
    return Array.from(args, a => typeof a === "number" ? a * z : a);
  };
  ["scrollTo", "scroll", "scrollBy"].forEach(f => {
    const orig = window[f];
    window[f] = function () { return orig.apply(this, scaleArgs(arguments)); };
  });
  // the page's own scroll position (document.documentElement / body .scrollTop)
  const se = () => document.scrollingElement || root;
  ["scrollTop", "scrollLeft"].forEach(p => {
    const d = Object.getOwnPropertyDescriptor(Element.prototype, p);
    Object.defineProperty(Element.prototype, p, { configurable: true, enumerable: d.enumerable,
      get() { return this === se() || this === document.body ? (p === "scrollTop" ? window.scrollY : window.scrollX)
        : d.get.call(this); },
      set(v) { if (this === se() || this === document.body) { p === "scrollTop" ? window.scrollTo(window.scrollX, v)
        : window.scrollTo(v, window.scrollY); } else d.set.call(this, v); } });
  });
  // the page element's own size is also reported in screen-sized pixels
  ["scrollHeight", "scrollWidth", "clientHeight", "clientWidth"].forEach(p => {
    const d = Object.getOwnPropertyDescriptor(Element.prototype, p);
    Object.defineProperty(Element.prototype, p, { configurable: true, enumerable: d.enumerable,
      get() { const v = d.get.call(this); return this === root ? v / z : v; } });
  });
  // scrollTo on the page element itself
  ["scrollTo", "scroll", "scrollBy"].forEach(f => {
    const orig = Element.prototype[f];
    Element.prototype[f] = function () {
      if (this === se() || this === document.body) return window[f].apply(window, arguments);
      return orig.apply(this, arguments);
    };
  });

  const R = r => new DOMRect(r.x / z, r.y / z, r.width / z, r.height / z);
  const wrapRect = (proto, name) => {
    const orig = proto[name];
    if (orig) proto[name] = function () { return R(orig.call(this)); };
  };
  wrapRect(Element.prototype, "getBoundingClientRect");
  wrapRect(Range.prototype, "getBoundingClientRect");
  const wrapRects = (proto, name) => {
    const orig = proto[name];
    if (orig) proto[name] = function () { return Array.from(orig.call(this), R); };
  };
  wrapRects(Element.prototype, "getClientRects");
  wrapRects(Range.prototype, "getClientRects");

  ["clientX", "clientY", "pageX", "pageY", "x", "y", "offsetX", "offsetY"].forEach(p => def(MouseEvent.prototype, p, div));
  if (window.Touch) ["clientX", "clientY", "pageX", "pageY", "radiusX", "radiusY"].forEach(p => def(Touch.prototype, p, div));

  ["elementFromPoint", "elementsFromPoint", "caretPositionFromPoint", "caretRangeFromPoint"].forEach(f => {
    const orig = Document.prototype[f];
    if (orig) Document.prototype[f] = function (x, y, ...rest) { return orig.call(this, x * z, y * z, ...rest); };
  });

  const mm = window.matchMedia;
  window.matchMedia = function (q) { return mm.call(window, fixMedia(String(q))); };

  // IntersectionObserver (used by the scrolling story): margins in, boxes out
  const IO = window.IntersectionObserver;
  if (IO) {
    const px = s => String(s).replace(/(-?\d*\.?\d+)px/g, (m, n) => (+n * z) + "px");
    const entry = e => ({ target: e.target, time: e.time, isIntersecting: e.isIntersecting,
      intersectionRatio: e.intersectionRatio, isVisible: e.isVisible,
      boundingClientRect: R(e.boundingClientRect), intersectionRect: R(e.intersectionRect),
      rootBounds: e.rootBounds && R(e.rootBounds) });
    window.IntersectionObserver = function (cb, opts) {
      const o = Object.assign({}, opts);
      if (o.rootMargin) o.rootMargin = px(o.rootMargin);
      const io = new IO((es, obs) => cb(es.map(entry), io), o);
      return io;
    };
    window.IntersectionObserver.prototype = IO.prototype;
  }
})();
