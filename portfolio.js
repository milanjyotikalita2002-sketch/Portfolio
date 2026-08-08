/* ============================================================
   Milan Kalita — Portfolio interactions
   Smooth scroll · scroll reveal · sticky nav · cursor · form
   ============================================================ */
(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Smooth anchor navigation ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView ? window.scrollTo({
        top: target.getBoundingClientRect().top + window.pageYOffset,
        behavior: "smooth"
      }) : null;
    });
  });

  /* prevent placeholder links jumping */
  document.querySelectorAll('a[data-noop]').forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  revealEls.forEach(function (el) { io.observe(el); });

  /* timeline rows + process steps line-fill on view */
  var lineEls = document.querySelectorAll(".tl-row, .step");
  var io2 = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io2.unobserve(en.target); }
    });
  }, { threshold: 0.3 });
  lineEls.forEach(function (el) { io2.observe(el); });

  /* ---------- Sticky nav show/hide ---------- */
  var topnav = document.getElementById("topnav");
  var hero = document.getElementById("hero");
  var lastY = window.pageYOffset;
  function onScroll() {
    var y = window.pageYOffset;
    var pastHero = y > (hero.offsetHeight - 120);
    if (!pastHero) {
      topnav.classList.add("is-hidden");
    } else if (y > lastY && y - lastY > 4) {
      topnav.classList.add("is-hidden");   // scrolling down -> hide
    } else if (lastY - y > 4) {
      topnav.classList.remove("is-hidden"); // scrolling up -> show
    }
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Hero parallax (very subtle) ---------- */
  var heroName = document.querySelector(".hero__name");
  var heroStatement = document.querySelector(".hero__statement");
  var ticking = false;
  function parallax() {
    if (document.documentElement.getAttribute("data-motion") === "off") { ticking = false; return; }
    var y = window.pageYOffset;
    if (y < window.innerHeight) {
      if (heroName) heroName.style.transform = "translateY(" + (y * 0.12) + "px)";
      if (heroStatement) heroStatement.style.transform = "translateY(" + (y * -0.05) + "px)";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(parallax); ticking = true; }
  }, { passive: true });

  /* ---------- Cursor-aware dot ---------- */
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
    document.querySelectorAll("a, button, .project, .skill, .clink").forEach(function (el) {
      el.addEventListener("mouseenter", function () { dot.style.width = "44px"; dot.style.height = "44px"; });
      el.addEventListener("mouseleave", function () { dot.style.width = "8px"; dot.style.height = "8px"; });
    });
  }

  /* ---------- Fluid Glass cursor (hover over hero name) ---------- */
  (function fluidGlass() {
    var name = document.querySelector(".hero__name");
    var glass = document.getElementById("fluidGlass");
    if (!name || !glass || !hasFinePointer) return;

    var tx = 0, ty = 0, gx = 0, gy = 0, active = false, running = false;

    function track(e) { tx = e.clientX; ty = e.clientY; }
    window.addEventListener("mousemove", track, { passive: true });

    function loop() {
      // ease toward the cursor; faster when first appearing
      gx += (tx - gx) * 0.22;
      gy += (ty - gy) * 0.22;
      glass.style.left = gx + "px";
      glass.style.top = gy + "px";
      // drive the blue spotlight on the name (viewport coords; bg is fixed)
      if (active) {
        name.style.setProperty("--gx", gx + "px");
        name.style.setProperty("--gy", gy + "px");
      }
      if (active || Math.abs(tx - gx) > 0.5 || Math.abs(ty - gy) > 0.5) {
        requestAnimationFrame(loop);
      } else { running = false; }
    }
    function start() { if (!running) { running = true; requestAnimationFrame(loop); } }

    name.addEventListener("mouseenter", function (e) {
      tx = e.clientX; ty = e.clientY; gx = tx; gy = ty;
      active = true;
      glass.classList.add("is-on");
      if (dot) dot.style.opacity = "0";
      start();
    });
    name.addEventListener("mouseleave", function () {
      active = false;
      glass.classList.remove("is-on");
      // retract the spotlight → name returns to white
      name.style.setProperty("--gx", "-9999px");
      name.style.setProperty("--gy", "-9999px");
      if (dot && shown) dot.style.opacity = "1";
    });
  })();

  /* ---------- Double-click slot menu (insert / replace / remove) ---------- */
  (function slotMenu() {
    var frames = document.querySelectorAll(".project__frame");
    if (!frames.length) return;

    var menu = document.createElement("div");
    menu.className = "slot-menu";
    menu.setAttribute("role", "menu");
    document.body.appendChild(menu);
    var activeSlot = null;
    var bypass = false; // lets us re-dispatch a dblclick the component should handle

    function close() {
      menu.classList.remove("is-open");
      activeSlot = null;
    }

    function fileInput(slot) {
      return slot.shadowRoot && slot.shadowRoot.querySelector('input[type="file"]');
    }

    function onCtl(e) {
      // true if the click/dblclick targets one of the component's own controls
      var path = e.composedPath ? e.composedPath() : [];
      for (var i = 0; i < path.length; i++) {
        var n = path[i];
        if (n && n.getAttribute && n.getAttribute("data-act")) return true;
      }
      return false;
    }

    function open(slot, x, y) {
      activeSlot = slot;
      var filled = slot.hasAttribute("data-filled");
      menu.innerHTML =
        '<button data-act="insert"><span class="i">+</span>' +
          (filled ? "Insert a different image" : "Insert image from file") + "</button>" +
        (filled ? '<button data-act="reframe">Reposition / zoom</button>' : "") +
        (filled ? '<button data-act="remove" class="danger">Remove image</button>' : "");
      menu.classList.add("is-open");
      // position, kept within the viewport
      var mw = menu.offsetWidth, mh = menu.offsetHeight;
      var px = Math.min(x, window.innerWidth - mw - 12);
      var py = Math.min(y, window.innerHeight - mh - 12);
      menu.style.left = Math.max(12, px) + "px";
      menu.style.top = Math.max(12, py) + "px";
    }

    frames.forEach(function (frame) {
      var s = frame.querySelector("image-slot");
      // tidy the empty state for the double-click flow: drop the single-click
      // "browse files" hint (we route everything through the dbl-click menu)
      if (s && s.shadowRoot) {
        var st = document.createElement("style");
        st.textContent = ".sub{display:none!important}.empty{cursor:default!important}";
        s.shadowRoot.appendChild(st);
      }
      // suppress the component's single-click-to-browse so double-click is the
      // gesture (and the OS picker can't fire on the 1st click of a dbl-click)
      frame.addEventListener("click", function (e) {
        if (onCtl(e)) return;        // let Replace/Remove controls through
        if (e.target.closest && e.target.closest(".project__view")) return; // let the View-project link navigate
        e.stopPropagation();
      }, true);
      // capture phase so we can suppress the component's own dblclick (reframe)
      frame.addEventListener("dblclick", function (e) {
        if (bypass) { bypass = false; return; }   // a reframe we re-dispatched
        if (onCtl(e)) return;
        var slot = frame.querySelector("image-slot");
        if (!slot) return;
        if (!slot.hasAttribute("data-editable")) return;  // published: no edit menu
        e.preventDefault();
        e.stopPropagation();
        open(slot, e.clientX, e.clientY);
      }, true);
    });

    menu.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn || !activeSlot) return;
      var act = btn.getAttribute("data-act");
      var slot = activeSlot;
      if (act === "insert") {
        var inp = fileInput(slot);
        if (inp) inp.click();
      } else if (act === "reframe") {
        // re-dispatch a dblclick the component will handle (enters reframe mode)
        bypass = true;
        slot.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
      } else if (act === "remove") {
        var clr = slot.shadowRoot && slot.shadowRoot.querySelector('[data-act="clear"]');
        if (clr) clr.click();
      }
      close();
    });

    document.addEventListener("pointerdown", function (e) {
      if (menu.classList.contains("is-open") && !menu.contains(e.target)) close();
    });
    window.addEventListener("scroll", close, { passive: true });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  })();

  /* ---------- Project card → case study navigation ---------- */
  document.querySelectorAll(".project").forEach(function (card) {
    var link = card.querySelector("a.project__overlay");
    if (!link) return;
    var href = link.getAttribute("href");
    card.addEventListener("click", function (e) {
      // frame clicks (image editing) are stopped before they reach here;
      // clicks on the title / tags / card padding navigate to the case study
      if (e.target.closest(".project__frame")) return;
      window.location.href = href;
    });
  });

  /* ---------- Contact form (client-side only) ---------- */
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var msg = form.querySelector('[name="message"]');
      var ok = true;
      [name, email, msg].forEach(function (f) { f.parentElement.classList.remove("err"); });
      if (!name.value.trim()) { name.parentElement.classList.add("err"); ok = false; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) { email.parentElement.classList.add("err"); ok = false; }
      if (!msg.value.trim()) { msg.parentElement.classList.add("err"); ok = false; }
      if (!ok) { note.textContent = "Please complete the highlighted fields."; note.style.color = "#ff7a7a"; return; }
      note.style.color = "var(--accent)";
      note.textContent = "Thanks, " + name.value.trim().split(" ")[0] + " — your message is ready to send.";
      form.reset();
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
