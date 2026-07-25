/* ============================================================
   Mini Case — condensed project page interactions.
   Fills [data-cs] slots from OTHER_PROJECTS[?p=], cyclic footer nav,
   progress bar, cursor dot, reveals, heading highlight.
   ============================================================ */
(function () {
  "use strict";

  var ORDER = window.OTHER_ORDER || [];
  var P = window.OTHER_PROJECTS || {};
  var pq = new URLSearchParams(location.search).get("p");
  // each case-*.html declares its own project (window.MINI_PROJECT) so the page
  // still shows the right project when opened without ?p=
  var fallback = window.MINI_PROJECT || ORDER[0] || "aeris";
  var key = (pq && P[pq]) ? pq : fallback;
  var d = P[key] || {};

  // derived field: "Category — Year"
  if (d.cat && d.year && d.catline == null) d.catline = d.cat + " — " + d.year;

  document.querySelectorAll("[data-cs]").forEach(function (el) {
    var k = el.getAttribute("data-cs");
    if (d[k] != null) el.innerHTML = d[k];
  });

  var bar = document.getElementById("barTitle");
  if (bar && d.title) bar.textContent = d.title;
  if (d.title) document.title = d.title + " — Milan Kalita";

  // cyclic prev / next within the selected-works set
  (function nav() {
    var i = ORDER.indexOf(key);
    if (i < 0) return;
    var prev = ORDER[(i - 1 + ORDER.length) % ORDER.length];
    var next = ORDER[(i + 1) % ORDER.length];
    function fileFor(k) {
      if (k === "numa") return "ai-rendering.html";
      return "case-" + k + ".html?p=" + k;
    }
    function set(id, k) {
      var a = document.getElementById(id);
      if (!a || !P[k]) return;
      a.href = fileFor(k);
      var v = a.querySelector(".v");
      if (v) v.textContent = P[k].title;
    }
    set("footPrev", prev);
    set("footNext", next);
  })();

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- progress bar + sticky topbar ---- */
  var progress = document.getElementById("progress");
  var topbar = document.getElementById("topbar");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (progress) progress.style.width = pct + "%";
    if (topbar) topbar.classList.toggle("is-stuck", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- reveals (IO + immediate in-view fallback) ---- */
  var revealEls = [].slice.call(document.querySelectorAll(".reveal"));
  function showIfInView() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(function (el) {
      if (el.classList.contains("in")) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add("in");
    });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }
  showIfInView();
  window.addEventListener("scroll", showIfInView, { passive: true });
  window.addEventListener("load", showIfInView);
  // failsafe: never leave content hidden if IO / a stalled transition misses.
  // First pass adds .in (lets the entrance animation play on a healthy load);
  // second pass hard-forces the end-state inline so a stuck 0.9s opacity
  // transition can never leave the page blank.
  setTimeout(function () { revealEls.forEach(function (el) { el.classList.add("in"); }); }, 700);
  setTimeout(function () {
    revealEls.forEach(function (el) {
      if (getComputedStyle(el).opacity !== "1") {
        el.classList.add("in");
        el.style.transition = "none";
        el.style.opacity = "1";
        el.style.transform = "none";
      }
    });
  }, 1500);

  /* ---- cursor dot + heading highlight (matches case study) ---- */
  /* ---- double-click edit menu on figures (insert / reposition / remove) ---- */
  (function slotMenu() {
    var figs = document.querySelectorAll(".fig, .mini-cover");
    if (!figs.length) return;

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
        if (n && n.getAttribute && n.getAttribute("data-act")) return true;
      }
      return false;
    }
    function openMenu(slot, x, y) {
      activeSlot = slot;
      var filled = slot.hasAttribute("data-filled");
      menu.innerHTML =
        '<button data-act="insert"><span class="i">+</span>' + (filled ? "Replace image" : "Insert image from file") + "</button>" +
        (filled ? '<button data-act="reframe">Reposition / zoom</button>' : "") +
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
      else if (act === "remove") { var c = slot.shadowRoot && slot.shadowRoot.querySelector('[data-act="clear"]'); if (c) c.click(); }
      closeMenu();
    });
    document.addEventListener("pointerdown", function (e) { if (menu.classList.contains("is-open") && !menu.contains(e.target)) closeMenu(); });
    window.addEventListener("scroll", closeMenu, { passive: true });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

    figs.forEach(function (fig) {
      var slot = fig.querySelector("image-slot");
      if (!slot) return;
      if (slot.shadowRoot) {
        var st = document.createElement("style");
        st.textContent = ".sub{display:none!important}.empty{cursor:default!important}";
        slot.shadowRoot.appendChild(st);
      }
      fig.addEventListener("click", function (e) {
        if (!slot.hasAttribute("data-editable")) return;
        if (onCtl(e)) return;
        e.stopPropagation();
      }, true);
      fig.addEventListener("dblclick", function (e) {
        if (!slot.hasAttribute("data-editable")) return;
        if (bypass) { bypass = false; return; }
        if (onCtl(e)) return;
        e.preventDefault(); e.stopPropagation();
        openMenu(slot, e.clientX, e.clientY);
      }, true);
    });
  })();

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
    document.querySelectorAll("a, button, .fig, .mini-sum").forEach(function (el) {
      el.addEventListener("mouseenter", function () { dot.style.width = "44px"; dot.style.height = "44px"; });
      el.addEventListener("mouseleave", function () { dot.style.width = "8px"; dot.style.height = "8px"; });
    });
    document.querySelectorAll(".heading, .mini-hero__title").forEach(function (h) {
      h.addEventListener("mouseenter", function () { h.classList.add("is-hot"); dot.style.width = "30px"; dot.style.height = "30px"; });
      h.addEventListener("mouseleave", function () { h.classList.remove("is-hot"); dot.style.width = "8px"; dot.style.height = "8px"; });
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
