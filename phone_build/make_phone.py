# Builds phone.qmd (the phone version of the story) from index.qmd.
# Usage: python make_phone.py index.qmd phone.qmd
# The story text, diagrams, map layers and pop-ups all come from index.qmd; this script only adds the
# phone layout (bottom card panels, phone camera per stop, dot strip, small north arrow) and the
# turn-to-portrait prompt. Rebuild phone.qmd whenever index.qmd changes.
import sys, re

src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding="utf-8").read()

def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        sys.exit(f"expected {count} of {old[:70]!r}, found {n}")
    s = s.replace(old, new)

# ---- front matter ---------------------------------------------------------------------------------
# the phone check from index.qmd is left out here (it would send phones back to this page forever)
s, n = re.subn(r"    include-in-header:.*?\n        </script>\n", "", s, count=1, flags=re.S)
if n != 1: sys.exit("phone check not found in index.qmd front matter")
rep('aliases:\n  - story.html          # old links to the story still work\n',
    'search: false          # the phone copy of The Story stays out of site search\n')
rep('      narrative-font-size: "clamp(1.15rem, 0.5rem + 0.95vw, 2rem)"',
    '      narrative-font-size: "1rem"')
# a computer that opens this page goes back to the full version
rep('---\n\n```{=html}\n<style>',
    '---\n\n```{=html}\n<script>\n  if (!matchMedia("(pointer: coarse)").matches && matchMedia("(hover: hover)").matches && innerWidth > 800) location.replace("index.html");\n  try { if (localStorage.getItem("puyallup-landscape-off") !== "1") document.documentElement.classList.add("ask-turn"); } catch (e) { document.documentElement.classList.add("ask-turn"); }\n</script>\n<style>', 1)

# ---- story text -----------------------------------------------------------------------------------
rep('Scroll ↓', 'Swipe Up ↑', s.count('Scroll ↓'))
rep('[Download the full 4K poster](figures/valley_rem_4k.png){.made-button}',
    '[Download the full 4K poster](figures/valley_rem_4k.png){.made-button}\n\n[View the full version](index.html?full=1){.made-button .full-link}')

# ---- phone styles and the turn-to-portrait screen --------------------------------------------------
PHONE_CSS = open(__file__.replace("make_phone.py", "phone.css"), encoding="utf-8").read()
rep('</style>\n\n<div id="callouts">',
    '</style>\n<style>\n' + PHONE_CSS + '</style>\n\n'
    '<div id="rotate" role="dialog" aria-label="Turn your phone sideways"><div>\n'
    '  <svg class="phone" viewBox="0 0 120 120" aria-hidden="true"><g class="ph"><rect x="38" y="26" width="44" height="68" rx="7" fill="none" stroke="#86c1d1" stroke-width="3"/>'
    '<circle cx="60" cy="86" r="2.6" fill="#86c1d1"/></g></svg>\n'
    '  <div class="rh">Turn Your Phone Sideways</div>\n'
    '  <p>This story map is optimized for landscape mode, and we recommend it for the best experience. If you wish to view it in portrait mode, feel free to press Skip.</p>\n'
    '  <svg class="skip-arrow" viewBox="0 0 70 64" aria-hidden="true"><path d="M14 4 C 4 24, 18 46, 36 56"/><path d="M26 56 L37 57 L33 46"/></svg>\n'
    '  <button type="button" id="rotate-skip">Skip</button>\n'
    '  <button type="button" id="rotate-never">Don\'t show me this again</button>\n'
    '</div></div>\n\n<div id="callouts">')

# ---- script changes -------------------------------------------------------------------------------
PHONE_JS = open(__file__.replace("make_phone.py", "phone.js"), encoding="utf-8").read()
# phone settings go right after the desktop pop-up settings, so they can adjust them
rep('  const KEEP = { 11: ["confl"] };', '  const KEEP = { 11: ["confl"] };\n' + PHONE_JS)
rep('  const HUD = { 8: "card" };', '  const HUD = {};   // phone: the north arrow always sits in the top-right corner')
# the Pacific text box stays inside its card on a phone
rep('cards.forEach((c, i) => c.querySelectorAll(".float").forEach(f => {',
    'if (false) cards.forEach((c, i) => c.querySelectorAll(".float").forEach(f => {')
# cards are bottom panels: never scaled
rep('bottom0 = innerHeight - EDGE, phone = innerWidth <= 800;', 'bottom0 = innerHeight - EDGE, phone = true;')
# phone spots for pop-ups (PHONE_POS in phone.js)
rep('      const lab = document.createElement("div");\n      lab.className = "callout-label "',
    '      const pp = (isLand() && c.phoneLand) || c.phone;\n      if (pp) { lx = bandL() + pp[0] * (bandR() - bandL()); ly = topBar() + pp[1] * (bandBottom() - topBar()); }\n      const lab = document.createElement("div");\n      lab.className = "callout-label "')
# numbered timeline pop-ups (PHONE_STEPS in phone.js): a shorter phone wording, a number badge in the label and the
# same number on its map marker; each new one sends the last one's label and line away, so one shows at a time
# while the numbered markers stay on the map
rep('      } else lab.textContent = c.text;',
    '      } else lab.textContent = c.ptext || c.text;\n'
    '      if (c.num) {\n'
    '        layer.querySelectorAll(".callout-label.numbered:not(.past)").forEach(o => {\n'
    '          o.classList.add("past"); o.classList.remove("on"); if (o._g) o._g.classList.add("past"); setTimeout(() => o.remove(), 500); });\n'
    '        const b = document.createElement("b"); b.className = "pnum"; b.textContent = c.num;\n'
    '        lab.prepend(b); lab.classList.add("numbered");\n'
    '      }')
rep('const obs = [...layer.querySelectorAll(".callout-label")].filter(e => e !== lab && !e.classList.contains("river") && e.isConnected)',
    'const obs = [...layer.querySelectorAll(".callout-label")].filter(e => e !== lab && !e.classList.contains("river") && !e.classList.contains("past") && e.isConnected)')
rep('svg.querySelectorAll("line.line").forEach(l => {', 'svg.querySelectorAll("g:not(.past) line.line").forEach(l => {')
rep('        g.append(ring, dot);',
    '        g.append(ring, dot);\n'
    '        if (c.num) {                                   // a numbered marker instead of a plain dot\n'
    '          dot.setAttribute("r", 9); dot.classList.add("numdot");\n'
    '          const tx = document.createElementNS(NS, "text"); tx.setAttribute("class", "numtx");\n'
    '          tx.setAttribute("x", px); tx.setAttribute("y", py); tx.textContent = c.num;\n'
    '          tx.style.transitionDelay = dot.style.transitionDelay; g.append(tx);\n'
    '        }')
rep('      svg.append(g);', '      svg.append(g); if (c.num) lab._g = g;')
# pop-ups stay in the open map between the dot strip and the card
rep('if (!c.from) lx = Math.min(Math.max(lx, w + 10), innerWidth - w - Math.max(10, edgeR()));',
    'if (!c.from) lx = Math.min(Math.max(lx, bandL() + w + 8), bandR() - w - 8);')
rep('if (!c.from && c.sy == null) ly = Math.min(Math.max(ly, navBottom() + h + 14), innerHeight - h - 14);',
    'if (!c.from) ly = Math.max(Math.min(ly, bandBottom() - h - 6), topBar() + h + 4);')
# small north arrow: just under the dot strip
rep('hud.style.top = (Math.max(navBottom(), 0) + 20) + "px"; }); };',
    'hud.style.top = (topBar() + 8) + "px"; }); };')
rep('x = innerWidth - w - Math.max(28, edgeR()); y = Math.max(navBottom(), 0) + 20;',
    'x = innerWidth - w - 10; y = topBar() + 8;')
rep('x = Math.min(Math.max(x, 60), innerWidth - w - Math.max(16, edgeR())); y = Math.min(Math.max(y, 20), innerHeight - h - 70);',
    '')
rep('const m = nice.find(n => n * pxPerM >= 70) || 10000;', 'const m = nice.find(n => n * pxPerM >= 44) || 10000;')
# swipe: a card with more to read scrolls first, then the next swipe moves on
rep('''    let y0 = null;
    window.addEventListener("touchstart", e => { y0 = e.touches[0].clientY; }, { passive: true });
    window.addEventListener("touchmove", e => {
      if (tourOpen()) { e.preventDefault(); return; }
      if (y0 !== null && handles((y0 - e.touches[0].clientY) > 0 ? 1 : -1)) e.preventDefault();
    }, { passive: false });
    window.addEventListener("touchend", e => {
      if (y0 === null) return;
      const dy = y0 - e.changedTouches[0].clientY; y0 = null;
      if (Math.abs(dy) > 30 && roomIn(dy > 0 ? 1 : -1)) { setPage(roomIn(dy > 0 ? 1 : -1), dy > 0 ? 1 : 0); return; }
      if (Math.abs(dy) > 30 && !busy && handles(dy > 0 ? 1 : -1)) go(dy > 0 ? 1 : -1);
    });''',
'''    let y0 = null, sc = null, sc0 = 0, room = {};
    const scrollerOf = el => { const n = el && el.closest ? el.closest(".narrative, #tour .card") : null;
      return n && n.scrollHeight > n.clientHeight + 2 ? n : null; };
    window.addEventListener("touchstart", e => {
      y0 = promptOpen() ? null : e.touches[0].clientY; sc = scrollerOf(e.target); sc0 = sc ? sc.scrollTop : 0;
      room = sc ? { 1: sc.scrollTop + sc.clientHeight < sc.scrollHeight - 2, "-1": sc.scrollTop > 2 } : {};
    }, { passive: true });
    window.addEventListener("touchmove", e => {
      if (y0 === null) return;
      const dir = (y0 - e.touches[0].clientY) > 0 ? 1 : -1;
      if (sc && room[dir]) return;                          // let the card scroll on its own
      if (tourOpen()) { e.preventDefault(); return; }
      if (handles(dir)) e.preventDefault();
    }, { passive: false });
    window.addEventListener("touchend", e => {
      if (y0 === null) return;
      const dy = y0 - e.changedTouches[0].clientY; y0 = null;
      const dir = dy > 0 ? 1 : -1;
      if (sc && (room[dir] || Math.abs(sc.scrollTop - sc0) > 2)) return;   // that swipe was for reading the card
      if (tourOpen()) return;
      if (Math.abs(dy) > 30 && !busy && handles(dir)) go(dir);
    });''')
# the scrubber: a strip of dots under the menu bar, tap to jump
rep('b.innerHTML = `<span class="tick"></span><span class="tip"><b>${i + 1}</b>${stopName(c, i)}</span>`;',
    'b.innerHTML = `<span class="tick"></span>`;')
# map layers load only near the stops that use them (phone.js), so a phone never holds every big image in memory at once
import re as _re
_n = len(_re.findall(r'<img (?:decoding="async" )?class="layer [^"]*" src="figures/', s))
assert _n >= 10, _n
s = _re.sub(r'(<img (?:decoding="async" )?class="layer [^"]*") src="(figures/[^"]+)"', r'\1 data-src="\2"', s)
# lighter copies of the biggest pictures for phones (figures/phone/): the full-size ones take ~350MB of memory once decoded
for _f in ["valley_story_edge.jpg", "story_skirt.jpg", "pacific_outline.webp", "oxbow_detail.webp"]:
    _k = s.count('src="figures/' + _f + '"'); assert _k >= 1, _f
    s = s.replace('src="figures/' + _f + '"', 'src="figures/phone/' + _f + '"')
# phone tour: the "Hide pop-ups" step says tap instead of click
rep('{ title: "Hide pop-ups", text: "Click the eye to clear the labels and boxes and see the map underneath. Click it again to bring them back.",',
    '{ title: "Hide pop-ups", text: "Tap the eye to clear the labels and boxes and see the map underneath. Tap it again to bring them back.",')
# phone.js drives the press-and-slide magnifier on the dot strip
rep('    markDot(Math.max(activeIndex, 0));', '    window.phoneJump = jumpTo;\n    markDot(Math.max(activeIndex, 0));')
# the phone keeps its own "seen the welcome" note, so the tutorial still opens on a phone
rep('"puyallup-intro-seen"', '"puyallup-intro-seen-phone"', 2)
# "Don't show me this again" on the phone has its own note, so turning it off on one device type doesn't affect the other
# Home Screen web-app mode: opened from the Home Screen, the story fills the whole screen (no browser bars)
rep("    remove-header-space: true\n", """    remove-header-space: true
    include-in-header:
      text: |
        <meta name="apple-mobile-web-app-capable" content="yes">
        <meta name="mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-status-bar-style" content="black">
        <meta name="apple-mobile-web-app-title" content="Puyallup LiDAR">
""")
rep('"puyallup-intro-off"', '"puyallup-intro-off-phone"', 2)
# the welcome opens on every visit, once the turn-sideways screen is gone (phone.js decides when)
rep('if (!off && new URLSearchParams(location.search).get("intro") !== "0") setTimeout(openTour, 600);',
    'window.phoneOpenTour = openTour;')
# guided tour, phone wording
rep('''      { title: "Jump to any stop", text: "Each node is one stop in the story. Hover your cursor over the nodes to browse slides.",''',
    '''      { title: "Jump to any stop", text: "Each node in this strip is one stop in the story. Tap a node to fly straight there, or hold your finger on the strip and slide it. The nodes grow as you pass and show each stop's name. Let go to jump there.",''')
rep('''      { title: "Move one stop at a time", text: "Scroll, press the ↑ ↓ arrow keys, or your space bar to progress through the map's story.",''',
    '''      { title: "Swipe to move", text: "Swipe up for the next stop and down to go back. The map flies to the next place and a new card slides in. If a card has more to read, scroll it first.",''')
rep('''        target: () => ({ left: innerWidth * .46, top: innerHeight * .16, width: innerWidth * .44, height: innerHeight * .66 }) },''',
    '''        target: () => ({ left: bandL() + 8, top: topBar() + 8, width: bandR() - bandL() - 16, height: Math.max(80, bandBottom() - topBar() - 20) }) },''')
rep('''      { title: "Four pages", text: "<b>The Story</b> is this tour of the valley.''',
    '''      { title: "Four pages", text: "Tap the menu for the other pages. <b>The Story</b> is this tour of the valley.''')
rep('''target: () => rectOf(document.querySelector(".navbar .navbar-nav")) || rectOf(document.querySelector(".navbar-toggler")) },''',
    '''target: () => rectOf(document.querySelector(".navbar-toggler")) || rectOf(document.querySelector(".navbar .navbar-nav")) },''')
rep('''{ title: "Need this again?", text: "Click <b>?</b> any time to replay this guide."''',
    '''{ title: "Need this again?", text: "Tap <b>?</b> any time to replay this guide."''')
rep('const pad = 10, cw = tcard.offsetWidth, ch = tcard.offsetHeight, gap = 100;',
    'const pad = 8, cw = tcard.offsetWidth, ch = tcard.offsetHeight, gap = 34;')
rep('''<p class="meta">${cards.length} stops · about 5 minutes</p>''',
    '''<p class="meta">${cards.length} stops · about 5 minutes · <a href="index.html?full=1">Full version</a></p>''')
rep('<button class="link" data-a="close" style="margin-right: 50px">Skip</button>',
    '<button class="link" data-a="close" style="margin-right: 12px">Skip</button>')

open(dst, "w", encoding="utf-8", newline="\n").write(s)
print("wrote", dst)
