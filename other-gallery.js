/* ============================================================
   Other Projects — gallery index interactions.
   Fills tile labels from OTHER_PROJECTS, plus cursor dot + reveals.
   ============================================================ */
(function () {
  "use strict";

  var P = window.OTHER_PROJECTS || {};

  /* ---- fill tile labels from data; the hover overlay always MIRRORS the
     bottom caption, and direct edits to a caption are preserved + mirrored ---- */
  document.querySelectorAll(".gal-tile").forEach(function (tile) {
    var key = tile.getAttribute("data-p");
    var d = P[key] || {};
    var capName = tile.querySelector(".gal-cap__name");
    var capCat = tile.querySelector(".gal-cap__cat");
    var ovName = tile.querySelector(".gal-overlay__name");
    var ovCat = tile.querySelector(".gal-overlay__meta span");
    var yearEl = tile.querySelector('[data-f="year"]');

    // caption: fill from data only when empty, so direct (manual) edits survive
    if (capName && !capName.textContent.trim() && d.title != null) capName.textContent = d.title;
    if (capCat && !capCat.textContent.trim() && d.cat != null) capCat.textContent = d.cat;
    if (yearEl && d.year != null) yearEl.textContent = d.year;

    // overlay name/category always reflect whatever the caption says
    function syncOverlay() {
      if (ovName && capName) ovName.textContent = capName.textContent;
      if (ovCat && capCat) ovCat.textContent = capCat.textContent;
    }
    syncOverlay();
    if ("MutationObserver" in window) {
      var mo = new MutationObserver(syncOverlay);
      if (capName) mo.observe(capName, { childList: true, characterData: true, subtree: true });
      if (capCat) mo.observe(capCat, { childList: true, characterData: true, subtree: true });
    }
  });

  /* ---- year in footer ---- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- sticky topbar shadow ---- */
  var topbar = document.getElementById("topbar");
  var onScroll = function () {
    if (topbar) topbar.classList.toggle("is-stuck", window.scrollY > 10);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- scroll reveal (IO + immediate in-viewport fallback) ---- */
  var revealEls = [].slice.call(document.querySelectorAll(".reveal, .gal-tile"));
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
  // immediate pass so above-the-fold content is never stuck hidden
  showIfInView();
  window.addEventListener("scroll", showIfInView, { passive: true });
  window.addEventListener("load", showIfInView);
  // failsafe: never leave content hidden if IO / a stalled transition misses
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

  /* ---- double-click edit menu on gallery covers (insert / reposition / remove) ----
     The covers sit inside the project <a>, so we suppress link navigation on the
     image area; the caption below still navigates to the project. ---- */
  (function slotMenu() {
    var figs = document.querySelectorAll(".gal-figure");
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
      // Single click opens the project (mini-case); double-click edits the image.
      // A short timer distinguishes the two so a double-click doesn't also navigate.
      var navTimer = null;
      fig.addEventListener("click", function (e) {
        if (onCtl(e)) return;
        if (!e.isTrusted) return;                 // ignore synthetic clicks (insert dialog)
        var tile = fig.closest(".gal-tile");
        var href = tile && tile.getAttribute("data-href");
        if (!href) return;
        if (slot.hasAttribute("data-editable")) {
          // editor: defer navigation briefly so a double-click can cancel it (to edit)
          if (navTimer) clearTimeout(navTimer);
          navTimer = setTimeout(function () { location.href = href; }, 230);
          e.stopPropagation();
        } else {
          location.href = href;                   // published: navigate immediately
        }
      }, true);
      // double-click → edit menu (cancels the pending single-click navigation)
      fig.addEventListener("dblclick", function (e) {
        if (navTimer) { clearTimeout(navTimer); navTimer = null; }
        if (!slot.hasAttribute("data-editable")) return;
        if (bypass) { bypass = false; return; }
        if (onCtl(e)) return;
        e.preventDefault(); e.stopPropagation();
        openMenu(slot, e.clientX, e.clientY);
      }, true);
    });
  })();

  /* ---- cursor-aware dot (matches the rest of the site) ---- */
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
    document.querySelectorAll("a, button, .gal-tile, .foot-link").forEach(function (el) {
      el.addEventListener("mouseenter", function () { dot.style.width = "44px"; dot.style.height = "44px"; });
      el.addEventListener("mouseleave", function () { dot.style.width = "8px"; dot.style.height = "8px"; });
    });
    var galTitle = document.querySelector(".gal-hero__title");
    if (galTitle) {
      galTitle.addEventListener("mouseenter", function () { dot.style.width = "30px"; dot.style.height = "30px"; });
      galTitle.addEventListener("mouseleave", function () { dot.style.width = "8px"; dot.style.height = "8px"; });
    }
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
