/* ============================================================
   Milan Kalita — Case Study interactions
   reveals · sticky bar · progress · lightbox · param titles
   ============================================================ */
(function () {
  "use strict";

  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- per-project content from ?p= ---------- */
  var ORDER = window.CS_ORDER || ["smileo", "reme", "uxui", "other"];
  var CONTENT = window.CS_CONTENT || {};
  var pq = new URLSearchParams(location.search).get("p");
  var pkey = (pq && CONTENT[pq]) ? pq : "smileo";
  var data = CONTENT[pkey] || {};
  document.body.classList.add("proj-" + pkey);

  // fill every [data-cs] slot
  document.querySelectorAll("[data-cs]").forEach(function (el) {
    var key = el.getAttribute("data-cs");
    if (data[key] != null) el.innerHTML = data[key];
  });

  // chips
  var chipWrap = document.querySelector("[data-cs-chips]");
  if (chipWrap && data.heroChips && data.heroChips.length) {
    chipWrap.innerHTML = data.heroChips.map(function (c) {
      return '<span class="chip">' + c + "</span>";
    }).join("");
  }

  // bar title + document title
  var bar = document.getElementById("barTitle");
  if (bar && data.title) bar.textContent = data.title;
  if (data.title) document.title = data.title + " — Case Study · Milan Kalita";

  // dynamic prev / next footer nav (cyclic, follows project order)
  (function footNav() {
    var idx = ORDER.indexOf(pkey);
    if (idx < 0) return;
    var prevKey = ORDER[(idx - 1 + ORDER.length) % ORDER.length];
    var nextKey = ORDER[(idx + 1) % ORDER.length];
    function setLink(id, key) {
      var a = document.getElementById(id);
      if (!a || !CONTENT[key]) return;
      // "other" routes to the Selected Works gallery, not a deep case study
      a.href = (key === "other") ? "Other Projects.html" : "case-study.html?p=" + key;
      var v = a.querySelector(".v");
      if (v) v.textContent = CONTENT[key].title;
    }
    setLink("footPrev", prevKey);
    setLink("footNext", nextKey);
  })();

  /* ---------- smooth anchor scroll ---------- */
  document.querySelectorAll('a[href*="#"]').forEach(function (a) {
    var href = a.getAttribute("href");
    if (href.charAt(0) !== "#") return; // only in-page anchors
    a.addEventListener("click", function (e) {
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 70, behavior: "smooth" });
    });
  });

  /* ---------- scroll reveal (rect-based: deterministic everywhere) ---------- */
  function revealCheck() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var i, els = document.querySelectorAll(".reveal:not(.in)");
    for (i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) els[i].classList.add("in");
    }
    var tls = document.querySelectorAll(".tl:not(.in)");
    for (i = 0; i < tls.length; i++) {
      var rt = tls[i].getBoundingClientRect();
      if (rt.top < vh * 0.78 && rt.bottom > 0) tls[i].classList.add("in");
    }
  }
  var revTick = false;
  window.addEventListener("scroll", function () {
    if (!revTick) { requestAnimationFrame(function () { revealCheck(); revTick = false; }); revTick = true; }
  }, { passive: true });
  window.addEventListener("resize", revealCheck);
  window.addEventListener("load", revealCheck);
  revealCheck();
  setTimeout(revealCheck, 200);
  // hard failsafe: if an in-view element's opacity transition stalls, force its
  // end-state inline so a section can never stay invisible. Viewport-aware so
  // below-fold scroll reveals still animate normally.
  function forceVisibleInView() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll(".reveal, .tl").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0 && getComputedStyle(el).opacity !== "1") {
        el.classList.add("in");
        el.style.transition = "none";
        el.style.opacity = "1";
        el.style.transform = "none";
      }
    });
  }
  setTimeout(forceVisibleInView, 1600);
  var forceTick = false;
  window.addEventListener("scroll", function () {
    if (!forceTick) { forceTick = true; setTimeout(function () { forceVisibleInView(); forceTick = false; }, 1100); }
  }, { passive: true });

  /* ---------- sticky bar + scroll progress ---------- */
  var bar = document.getElementById("topbar");
  var progress = document.getElementById("progress");
  function onScroll() {
    var y = window.pageYOffset;
    if (bar) bar.classList.toggle("is-stuck", y > 12);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- subtle parallax on big media ---------- */
  var paraEls = document.querySelectorAll(".hero__shot, .final-title");
  var ticking = false;
  function parallax() {
    var vh = window.innerHeight;
    paraEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var prog = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
      var shift = prog * (el.classList.contains("final-title") ? -26 : 14);
      el.style.transform = "translateY(" + shift.toFixed(1) + "px)";
    });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { requestAnimationFrame(parallax); ticking = true; }
  }, { passive: true });
  parallax();

  /* ---------- lightbox zoom on filled figures ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbClose = document.getElementById("lbClose");

  function imgUrlOf(slot) {
    var im = slot.shadowRoot && slot.shadowRoot.querySelector(".frame img");
    var src = im && im.getAttribute("src");
    return src && /^data:image\//.test(src) ? src : (im && src ? src : null);
  }

  // Single choke point for the lightbox. Outside the omelette authoring
  // runtime there is no enlarged view at all, whatever calls this.
  function canEdit() { return !!(window.omelette && window.omelette.writeFile); }

  function openLB(url) {
    if (!url || !canEdit()) return;
    lbImg.src = url;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLB() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(function () { if (!lb.classList.contains("is-open")) lbImg.src = ""; }, 350);
  }
  lbClose.addEventListener("click", closeLB);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLB(); });

  /* ---------- double-click edit menu + lightbox zoom on figures ---------- */
  var menu = document.createElement("div");
  menu.className = "slot-menu";
  menu.setAttribute("role", "menu");
  document.body.appendChild(menu);
  var activeSlot = null, bypass = false;

  function closeMenu() { menu.classList.remove("is-open"); activeSlot = null; }
  function fileInput(slot) { return slot.shadowRoot && slot.shadowRoot.querySelector('input[type="file"]'); }
  function onCtl(e) {
    var path = e.composedPath ? e.composedPath() : [];
    for (var i = 0; i < path.length; i++) {
      var n = path[i];
      if (n && n.getAttribute && (n.getAttribute("data-act") || (n.classList && n.classList.contains("fig__zoom")))) return true;
    }
    return false;
  }
  function noExpand(slot) { try { return localStorage.getItem("noexpand:" + slot.id) === "1"; } catch (e) { return false; } }
  function setNoExpand(slot, off) { try { off ? localStorage.setItem("noexpand:" + slot.id, "1") : localStorage.removeItem("noexpand:" + slot.id); } catch (e) {} slot.closest(".fig").classList.toggle("no-expand", off); }
  function openMenu(slot, x, y) {
    activeSlot = slot;
    var filled = slot.hasAttribute("data-filled");
    var off = noExpand(slot);
    menu.innerHTML =
      '<button data-act="insert"><span class="i">+</span>' + (filled ? "Replace image" : "Insert image from file") + "</button>" +
      (filled ? '<button data-act="reframe">Reposition / zoom</button>' : "") +
      (filled && !off ? '<button data-act="expand">View large</button>' : "") +
      (filled ? '<button data-act="toggle-expand">' + (off ? "Enable enlarge" : "Disable enlarge") + "</button>" : "") +
      (filled ? '<button data-act="remove" class="danger">Remove image</button>' : "");
    menu.classList.add("is-open");
    var mw = menu.offsetWidth, mh = menu.offsetHeight;
    menu.style.left = Math.max(12, Math.min(x, window.innerWidth - mw - 12)) + "px";
    menu.style.top = Math.max(12, Math.min(y, window.innerHeight - mh - 12)) + "px";
  }
  menu.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b || !activeSlot) return;
    var act = b.getAttribute("data-act"), slot = activeSlot;
    if (act === "insert") { var inp = fileInput(slot); if (inp) inp.click(); }
    else if (act === "reframe") { bypass = true; slot.dispatchEvent(new MouseEvent("dblclick", { bubbles: true })); }
    else if (act === "expand") { openLB(imgUrlOf(slot)); }
    else if (act === "toggle-expand") { setNoExpand(slot, !noExpand(slot)); }
    else if (act === "remove") { var c = slot.shadowRoot && slot.shadowRoot.querySelector('[data-act="clear"]'); if (c) c.click(); }
    closeMenu();
  });
  document.addEventListener("pointerdown", function (e) { if (menu.classList.contains("is-open") && !menu.contains(e.target)) closeMenu(); });
  window.addEventListener("scroll", closeMenu, { passive: true });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  document.querySelectorAll(".fig").forEach(function (fig) {
    var slot = fig.querySelector("image-slot");
    if (!slot) return;

    // tidy empty state — route everything through the double-click menu
    if (slot.shadowRoot) {
      var st = document.createElement("style");
      st.textContent = ".sub{display:none!important}.empty{cursor:default!important}";
      slot.shadowRoot.appendChild(st);
    }

    // zoom button (lightbox) — only on filled figures
    var btn = document.createElement("button");
    btn.className = "fig__zoom";
    btn.setAttribute("aria-label", "Expand image");
    btn.innerHTML =
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>';
    fig.appendChild(btn);

    function sync() {
      fig.classList.toggle("is-filled", slot.hasAttribute("data-filled"));
      // Enlarging is an authoring affordance: on the published site the framed
      // image is the only one a visitor can see.
      fig.classList.toggle("is-editable", slot.hasAttribute("data-editable"));
    }
    sync();
    fig.classList.toggle("no-expand", noExpand(slot));
    new MutationObserver(sync).observe(slot, { attributes: true, attributeFilter: ["data-filled", "data-editable"] });
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!slot.hasAttribute("data-editable")) return;
      if (noExpand(slot)) return;
      openLB(imgUrlOf(slot));
    });

    // suppress single-click browse so double-click is the gesture
    fig.addEventListener("click", function (e) { if (!onCtl(e)) e.stopPropagation(); }, true);
    // double-click → edit menu
    fig.addEventListener("dblclick", function (e) {
      if (bypass) { bypass = false; return; }
      if (onCtl(e)) return;
      if (!slot.hasAttribute("data-editable")) return;
      e.preventDefault();
      e.stopPropagation();
      openMenu(slot, e.clientX, e.clientY);
    }, true);
  });

  /* ---------- Cursor-aware dot + heading highlight (matches landing page) ---------- */
  var dot = document.getElementById("cursorDot");
  var hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (hasFinePointer && dot) {
    var dx = 0, dy = 0, cx = 0, cy = 0, shown = false;
    window.addEventListener("mousemove", function (e) {
      dx = e.clientX; dy = e.clientY;
      if (!shown) { dot.style.opacity = "1"; shown = true; }
    });
    (function loop() {
      cx += (dx - cx) * 0.18; cy += (dy - cy) * 0.18;
      dot.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();
    // grow the dot over interactive targets
    document.querySelectorAll("a, button, .fig, .stat, .foot-link").forEach(function (el) {
      el.addEventListener("mouseenter", function () { dot.style.width = "44px"; dot.style.height = "44px"; });
      el.addEventListener("mouseleave", function () { dot.style.width = "8px"; dot.style.height = "8px"; });
    });
    // highlight headings with a small animation as the cursor passes over them
    document.querySelectorAll(".heading, .hero__title").forEach(function (h) {
      h.addEventListener("mouseenter", function () {
        h.classList.add("is-hot");
        dot.style.width = "30px"; dot.style.height = "30px";
      });
      h.addEventListener("mouseleave", function () {
        h.classList.remove("is-hot");
        dot.style.width = "8px"; dot.style.height = "8px";
      });
    });
  }


  /* let edit-clicks pass through: hide the dot while the pointer is down */
  (function dotBypass() {
    var d = document.getElementById("cursorDot");
    if (!d) return;
    d.style.pointerEvents = "none";
    d.setAttribute("aria-hidden", "true");
    document.addEventListener("pointerdown", function () { d.style.visibility = "hidden"; }, true);
    document.addEventListener("pointerup", function () { setTimeout(function () { d.style.visibility = ""; }, 80); }, true);
  })();
})();
