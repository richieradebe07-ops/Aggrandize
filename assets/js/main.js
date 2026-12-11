(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Theme toggle ---------------------------------------------------- */
  function initTheme() {
    var KEY = "aggrandize-theme";
    var toggles = document.querySelectorAll("[data-theme-toggle]");
    function apply(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      try { localStorage.setItem(KEY, theme); } catch (e) {}
      toggles.forEach(function (btn) {
        btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      });
    }
    toggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme") || "light";
        apply(current === "dark" ? "light" : "dark");
      });
    });
  }

  /* ---- Header scroll state --------------------------------------------- */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Mobile nav -------------------------------------------------------*/
  function initMobileNav() {
    var openBtn = document.querySelector(".header-actions .menu-toggle");
    var closeBtn = document.querySelector(".mobile-nav .menu-toggle");
    var nav = document.querySelector(".mobile-nav");
    var header = document.querySelector(".site-header");
    if (!openBtn || !nav) return;
    function setOpen(isOpen) {
      nav.classList.toggle("is-open", isOpen);
      openBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
      if (header) header.classList.toggle("mobile-nav-open", isOpen);
    }
    function close() { setOpen(false); }
    openBtn.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
    if (closeBtn) closeBtn.addEventListener("click", close);
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---- Scroll reveal ------------------------------------------------------*/
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { observer.observe(el); });
  }

  /* ---- Word-by-word headline reveal --------------------------------------*/
  function initWordReveal() {
    var targets = document.querySelectorAll("[data-word-reveal]");
    targets.forEach(function (el) {
      if (el.dataset.wordSplit) return;
      var text = el.textContent;
      var words = text.split(/\s+/).filter(Boolean);
      el.innerHTML = words
        .map(function (w, i) {
          return '<span class="reveal-word" style="transition-delay:' + (i * 45) + 'ms">' + w + "</span>";
        })
        .join(" ");
      el.dataset.wordSplit = "true";
    });
    if (reduceMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal-word").forEach(function (w) { w.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll(".reveal-word").forEach(function (w) {
            w.classList.add("is-visible");
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    targets.forEach(function (el) { observer.observe(el); });
  }

  /* ---- Magnetic buttons (desktop only) -----------------------------------*/
  function initMagnetic() {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    var buttons = document.querySelectorAll("[data-magnetic]");
    buttons.forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = "translate(" + x * 0.18 + "px," + y * 0.3 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ---- Numbered-row accordion (hero strip / services list) --------------*/
  function initNumberedRows() {
    document.querySelectorAll(".numbered-row__head").forEach(function (head) {
      head.addEventListener("click", function () {
        var row = head.closest(".numbered-row");
        if (!row) return;
        var wasOpen = row.classList.contains("is-open");
        row.parentElement.querySelectorAll(".numbered-row.is-open").forEach(function (r) {
          r.classList.remove("is-open");
        });
        if (!wasOpen) row.classList.add("is-open");
      });
    });
  }

  /* ---- FAQ accordion -------------------------------------------------------*/
  function initFaq() {
    document.querySelectorAll(".faq-item__head").forEach(function (head) {
      head.addEventListener("click", function () {
        var item = head.closest(".faq-item");
        if (!item) return;
        item.classList.toggle("is-open");
      });
    });
  }

  /* ---- Marquee: duplicate content for seamless loop ----------------------*/
  function initMarquee() {
    document.querySelectorAll(".marquee__track").forEach(function (track) {
      if (track.dataset.duplicated) return;
      track.innerHTML += track.innerHTML;
      track.dataset.duplicated = "true";
    });
  }

  /* ---- Card cursor-glow ----------------------------------------------------*/
  function initCardGlow() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.querySelectorAll(".card--glow").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - rect.left + "px");
        card.style.setProperty("--my", e.clientY - rect.top + "px");
      });
    });
  }

  /* ---- Generic form handler (contact + audit) ----------------------------*/
  function initForms() {
    document.querySelectorAll("[data-ajax-form]").forEach(function (form) {
      var statusEl = form.querySelector("[data-form-status]");
      var submitBtn = form.querySelector('button[type="submit"]');

      function setStatus(kind, message) {
        if (!statusEl) return;
        statusEl.hidden = false;
        statusEl.textContent = message;
        statusEl.className = "form-status form-status--" + kind;
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (form.querySelector(".hp-field input")?.value) {
          return;
        }

        var endpoint = form.getAttribute("action");
        var formData = new FormData(form);
        var payload = {};
        formData.forEach(function (value, key) {
          payload[key] = value;
        });
        payload.consent = form.querySelector('[name="consent"]')?.checked === true;
        if (payload.packageInterest === "mockup") {
          payload.requestType = "mockup";
          payload.packageInterest = "unsure";
        } else if (payload.hasOwnProperty("packageInterest")) {
          payload.requestType = "quote";
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.dataset.originalText = submitBtn.textContent;
          submitBtn.textContent = "Sending…";
        }

        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
          .then(function (res) {
            return res.json().then(function (data) {
              return { ok: res.ok, data: data };
            });
          })
          .then(function (result) {
            if (result.ok) {
              setStatus("success", form.dataset.successMessage || "Thanks — that's sent. I'll get back to you soon.");
              form.reset();
            } else {
              setStatus("error", result.data.error || "Something went wrong. Please try again, or email us directly.");
            }
          })
          .catch(function () {
            setStatus("error", "Something went wrong. Please try again, or email us directly.");
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = submitBtn.dataset.originalText;
            }
          });
      });
    });
  }

  /* ---- Pre-select package from ?package= query param ----------------------*/
  function initPackagePreselect() {
    var select = document.querySelector('select[name="packageInterest"]');
    if (!select) return;
    var params = new URLSearchParams(window.location.search);
    var pkg = params.get("package");
    var match = pkg && Array.prototype.find.call(select.options, function (opt) {
      return opt.value === pkg;
    });
    if (match) select.value = pkg;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initHeader();
    initMobileNav();
    initReveal();
    initWordReveal();
    initMagnetic();
    initNumberedRows();
    initFaq();
    initMarquee();
    initCardGlow();
    initForms();
    initPackagePreselect();
  });
})();
