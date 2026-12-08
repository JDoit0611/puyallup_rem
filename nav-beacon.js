// Phones only: when the reader reaches the end of this page, a pulsing beacon (no words) marks the
// menu button, then the next page's tab once the menu is open. Next page = data-next on #explore-end.
// Desktop screens are left alone (they keep their own "Explore Next" arrow).
// On every page: when the menu is open, a tap or click anywhere outside it closes it (no need to press the
// menu button again). That tap only closes the menu; it doesn't also press whatever was underneath.
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("navbarCollapse"), header = document.getElementById("quarto-header");
  if (!menu) return;
  const isOpen = () => menu.classList.contains("show") || menu.classList.contains("collapsing");
  const close = () => {
    if (window.bootstrap && bootstrap.Collapse) bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    else { const t = document.querySelector(".navbar-toggler"); if (t) t.click(); }
  };
  let swallow = false;
  const outside = e => isOpen() && !(header && header.contains(e.target)) && !menu.contains(e.target);
  document.addEventListener("pointerdown", e => { if (outside(e)) { swallow = true; e.preventDefault(); close(); } }, true);
  document.addEventListener("touchstart", e => { if (outside(e)) { swallow = true; close(); } }, { capture: true, passive: true });
  document.addEventListener("click", e => { if (swallow) { swallow = false; e.preventDefault(); e.stopPropagation(); } }, true);
  document.addEventListener("touchend", () => setTimeout(() => { swallow = false; }, 400), true);
});

// Search: once it's open it stays open until Cancel (or Esc) is pressed, so a tap beside the results, or a
// scroll that starts there, doesn't throw them away. The results list scrolls inside the panel.
(() => {
  const style = document.createElement("style");
  style.textContent = `.aa-DetachedContainer { max-height: calc(100dvh - 24px); display: flex; flex-direction: column; }
    .aa-DetachedContainer .aa-Panel { overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
    .aa-DetachedOverlay { overscroll-behavior: contain; touch-action: none; }
    .aa-DetachedContainer { touch-action: pan-y; }`;
  document.head.append(style);
  const beside = e => document.body.classList.contains("aa-Detached") && e.target.closest &&
    e.target.closest(".aa-DetachedOverlay") && !e.target.closest(".aa-DetachedContainer");
  ["pointerdown", "mousedown", "touchstart", "click", "mouseup", "pointerup", "touchend"].forEach(t =>
    document.addEventListener(t, e => { if (beside(e)) { e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); } },
      { capture: true, passive: false }));
})();

document.addEventListener("DOMContentLoaded", () => {
  const end = document.getElementById("explore-end");
  const toggler = document.querySelector(".navbar-toggler");
  const menu = document.getElementById("navbarCollapse");
  if (!end || !toggler || !menu) return;
  const phone = () => matchMedia("(pointer: coarse)").matches && getComputedStyle(toggler).display !== "none";
  const next = end.dataset.next || "Methods";
  const style = document.createElement("style");
  style.textContent = `
    html.phone-nav .nav-arrow { display: none !important; }
    #beacon { position: fixed; z-index: 1200; width: 0; height: 0; pointer-events: none; opacity: 0; transition: opacity .8s ease; }
    #beacon.on { opacity: 1; }
    #beacon i { position: absolute; left: -24px; top: -24px; width: 48px; height: 48px; border-radius: 50%;
      border: 2px solid #86c1d1; box-shadow: 0 0 14px rgba(134, 193, 209, .55); animation: beaconPing 2s ease-out infinite; }
    #beacon i:nth-child(2) { animation-delay: 1s; }
    #beacon b { position: absolute; left: -26px; top: -26px; width: 52px; height: 52px; border-radius: 50%;
      box-shadow: 0 0 0 2px rgba(242, 249, 251, .85), 0 0 18px rgba(134, 193, 209, .7); animation: beaconGlow 2s ease-in-out infinite; }
    #beacon.wide i, #beacon.wide b { left: -70px; width: 140px; border-radius: 999px; }
    @keyframes beaconPing { 0% { transform: scale(.7); opacity: .9; } 100% { transform: scale(1.7); opacity: 0; } }
    @keyframes beaconGlow { 50% { opacity: .45; } }
    @media (prefers-reduced-motion: reduce) { #beacon i { animation: none; opacity: 0; } }`;
  document.head.append(style);
  const beacon = document.createElement("div"); beacon.id = "beacon"; beacon.setAttribute("aria-hidden", "true");
  beacon.innerHTML = "<i></i><i></i><b></b>"; document.body.append(beacon);
  const hdr = document.getElementById("quarto-header");
  let timer = 0, raf = 0, on = false, seen = false;
  const target = () => {
    if (menu.classList.contains("show")) {
      const tab = [...menu.querySelectorAll(".nav-link")].find(a => a.textContent.trim() === next);
      return tab && (tab.querySelector(".menu-text") || tab);
    }
    return toggler;
  };
  const follow = () => {
    if (hdr && hdr.classList.contains("headroom--unpinned")) { hdr.classList.remove("headroom--unpinned"); hdr.classList.add("headroom--pinned"); }
    const t = target(), r = t && t.getBoundingClientRect();
    if (r && r.width) { beacon.style.left = (r.left + r.width / 2) + "px"; beacon.style.top = (r.top + r.height / 2) + "px";
      beacon.classList.toggle("wide", t !== toggler); }
    raf = requestAnimationFrame(follow);
  };
  const show = () => { on = true; follow(); beacon.classList.add("on"); };
  const hide = () => { clearTimeout(timer); timer = 0; on = false; cancelAnimationFrame(raf); beacon.classList.remove("on"); };
  const check = () => document.documentElement.classList.toggle("phone-nav", phone());
  check(); addEventListener("resize", check);
  new IntersectionObserver(es => es.forEach(e => {
    seen = e.isIntersecting;
    if (!phone()) return hide();
    if (seen) { if (!on && !timer) timer = setTimeout(() => { timer = 0; if (seen) show(); }, 2000); }
    else if (menuY == null) hide();
  })).observe(end);
  // opening the menu must not move the page (or the end of the page would slip out of view)
  let menuY = null;
  menu.addEventListener("show.bs.collapse", () => { menuY = scrollY; });
  addEventListener("scroll", () => { if (menuY != null && Math.abs(scrollY - menuY) > 1) scrollTo(0, menuY); });
  menu.addEventListener("hidden.bs.collapse", () => { if (menuY != null) scrollTo(0, menuY); menuY = null; });
  // once the menu closes, the beacon goes away unless the reader is still at the end of the page
  menu.addEventListener("hidden.bs.collapse", () => { if (!seen) hide(); });
});
