/* ============================================================
   AI Rendering — interactions
   reveal · sticky top bar · cursor dot · image edit menu
   ============================================================ */
(function () {
  "use strict";

  /* ---------- reveal ---------- */
  var revealEls = [].slice.call(document.querySelectorAll(".air-reveal"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
  setTimeout(function () { revealEls.forEach(function (el) { el.classList.add("in"); }); }, 900);

  /* ---------- top bar solidifies past hero ---------- */
  var top = document.getElementById("airTop");
  var hero = document.querySelector(".air-hero__media");
  function onScroll() {
    var h = hero ? hero.offsetHeight - 80 : 480;
    top.classList.toggle("is-solid", window.pageYOffset > h);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- cursor dot ---------- */
  var dot = document.getElementById("cursorDot");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (dot && fine) {
    var x = window.innerWidth / 2, y = window.innerHeight / 2, tx = x, ty = y, raf = null;
    function loop() { x += (tx - x) * 0.2; y += (ty - y) * 0.2; dot.style.transform = "translate(" + x + "px," + y + "px) translate(-50%,-50%)"; raf = requestAnimationFrame(loop); }
    window.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; dot.style.opacity = "1"; if (!raf) loop(); });
    window.addEventListener("mouseleave", function () { dot.style.opacity = "0"; });
    document.querySelectorAll("a, button, image-slot").forEach(function (el) {
      el.addEventListener("mouseenter", function () { dot.style.width = "30px"; dot.style.height = "30px"; });
      el.addEventListener("mouseleave", function () { dot.style.width = "8px"; dot.style.height = "8px"; });
    });
  }

  /* ---------- before / after slider ---------- */
  (function baSlider() {
    var ba = document.getElementById("baSlider");
    if (!ba) return;
    var dragging = false;
    function setPos(clientX) {
      var r = ba.getBoundingClientRect();
      var p = Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100));
      ba.style.setProperty("--ba", p + "%");
    }
    var handle = ba.querySelector(".ba-handle");
    handle.addEventListener("pointerdown", function (e) {
      dragging = true;
      handle.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    handle.addEventListener("pointermove", function (e) { if (dragging) setPos(e.clientX); });
    handle.addEventListener("pointerup", function () { dragging = false; });
    handle.addEventListener("pointercancel", function () { dragging = false; });
  })();

  /* ---------- double-click image edit menu (insert / reposition / remove) ---------- */
  (function slotMenu() {
    var figs = document.querySelectorAll(".air-fig, .air-hero__media");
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
      for (var i = 0; i < path.length; i++) { var n = path[i]; if (n && n.getAttribute && n.getAttribute("data-act")) return true; }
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
      var isBA = fig.classList.contains("air-ba");
      function pickSlot(e) {
        if (!isBA) return slot;
        // left of the divider edits the BEFORE image, right edits the AFTER
        var r = fig.getBoundingClientRect();
        var pos = parseFloat(getComputedStyle(fig).getPropertyValue("--ba")) || 50;
        var pct = ((e.clientX - r.left) / r.width) * 100;
        var before = fig.querySelector(".ba-before image-slot");
        return (pct < pos && before) ? before : slot;
      }
      fig.querySelectorAll("image-slot").forEach(function (s) {
        if (s.shadowRoot) {
          var st = document.createElement("style");
          st.textContent = ".sub{display:none!important}.empty{cursor:default!important}";
          s.shadowRoot.appendChild(st);
        }
      });
      fig.addEventListener("dblclick", function (e) {
        if (bypass) { bypass = false; return; }
        if (onCtl(e)) return;
        if (!slot.hasAttribute("data-editable")) return;
        e.preventDefault(); e.stopPropagation();
        openMenu(pickSlot(e), e.clientX, e.clientY);
      });
    });
  })();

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
