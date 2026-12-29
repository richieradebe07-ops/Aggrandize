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

  /* ---- Floating WhatsApp button: steps aside wherever the page already
     offers WhatsApp or a form -------------------------------------------- */
  function initWhatsAppFloat() {
    var btn = document.querySelector("[data-whatsapp-float]");
    if (!btn || !("IntersectionObserver" in window)) return;
    var inView = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      });
      btn.classList.toggle("is-away", inView.size > 0);
    });
    document.querySelectorAll(".stage, #contact, main form, .site-footer").forEach(function (el) { io.observe(el); });
  }

  /* ---- Number on the header's cart button --------------------------------*/
  function initCartCount() {
    var link = document.querySelector("[data-cart-link]");
    if (!link) return;
    var badge = link.querySelector("[data-cart-count]");
    function render() {
      var count = 0;
      try {
        var cart = JSON.parse(localStorage.getItem("aggrandize-cart")) || {};
        count = (cart.package ? 1 : 0) + (cart.plan ? 1 : 0);
        Object.keys(cart.addons || {}).forEach(function (id) { count += Number(cart.addons[id]) || 0; });
      } catch (e) {}
      badge.textContent = count;
      badge.hidden = count === 0;
      link.setAttribute("aria-label", count ? "Your cart, " + count + (count === 1 ? " item" : " items") : "Your cart");
    }
    render();
    window.addEventListener("storage", render);
    window.addEventListener("pageshow", render);
    document.addEventListener("cartchange", render);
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

  /* ---- Glass tabs: slide the bright pill to the active or hovered tab ---*/
  function initGlassTabs() {
    document.querySelectorAll("[data-glass-tabs]").forEach(function (bar) {
      var pill = document.createElement("span");
      pill.className = "glass-tabs__pill";
      pill.setAttribute("aria-hidden", "true");
      bar.prepend(pill);
      bar.classList.add("has-pill");

      function moveTo(tab) {
        if (!tab || !tab.offsetWidth) { pill.style.opacity = "0"; return; }
        pill.style.opacity = "1";
        pill.style.width = tab.offsetWidth + "px";
        pill.style.transform = "translateX(" + tab.offsetLeft + "px)";
      }
      function rest() { moveTo(bar.querySelector(".is-active")); }

      if (window.matchMedia("(hover: hover)").matches && !bar.hasAttribute("data-tablist")) {
        bar.querySelectorAll(".glass-tabs__tab").forEach(function (tab) {
          tab.addEventListener("mouseenter", function () { moveTo(tab); });
        });
        bar.addEventListener("mouseleave", rest);
      }
      bar.addEventListener("tabchange", rest);
      if ("ResizeObserver" in window) new ResizeObserver(rest).observe(bar);
      rest();
    });
  }

  /* ---- Service tabs (all panels stay visible without JS) ----------------*/
  function initServiceTabs() {
    document.querySelectorAll("[data-service-tabs]").forEach(function (root) {
      var list = root.querySelector("[data-tablist]");
      var tabs = Array.prototype.slice.call(list.querySelectorAll("[data-panel]"));

      function select(tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab;
          var panel = document.getElementById(t.dataset.panel);
          t.classList.toggle("is-active", on);
          t.setAttribute("aria-selected", on ? "true" : "false");
          t.tabIndex = on ? 0 : -1;
          panel.hidden = !on;
          panel.classList.toggle("is-entering", on);
        });
        if (focus) {
          tab.focus({ preventScroll: true });
          list.scrollTo({ left: tab.offsetLeft - 24, behavior: reduceMotion ? "auto" : "smooth" });
        }
        list.dispatchEvent(new Event("tabchange"));
      }

      list.hidden = false;
      list.setAttribute("role", "tablist");
      list.setAttribute("aria-label", "Services");
      tabs.forEach(function (tab, i) {
        var panel = document.getElementById(tab.dataset.panel);
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-controls", panel.id);
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", tab.id);
        tab.addEventListener("click", function () { select(tab, true); });
        tab.addEventListener("keydown", function (e) {
          var next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
          if (next === undefined) return;
          e.preventDefault();
          select(tabs[(next + tabs.length) % tabs.length], true);
        });
      });
      select(tabs[0], false);
    });
  }

  /* ---- Featured project card ---------------------------------------------*/
  function initFeatured() {
    document.querySelectorAll("[data-featured]").forEach(function (card) {
      var slides = card.querySelectorAll("[data-slide]");
      var count = card.querySelector("[data-count]");
      var index = 0;
      function go(step) {
        slides[index].hidden = true;
        index = (index + step + slides.length) % slides.length;
        slides[index].hidden = false;
        count.textContent = index + 1 + " / " + slides.length;
      }
      card.querySelector("[data-prev]").addEventListener("click", function () { go(-1); });
      card.querySelector("[data-next]").addEventListener("click", function () { go(1); });
    });
  }

  /* ---- Light up "Work" in the nav while that section is on screen --------*/
  function initSectionSpy() {
    var work = document.getElementById("work");
    if (!work || !("IntersectionObserver" in window)) return;
    var bars = document.querySelectorAll(".main-nav, .dock");
    new IntersectionObserver(function (entries) {
      var on = entries[0].isIntersecting;
      bars.forEach(function (bar) {
        bar.querySelectorAll(".glass-tabs__tab").forEach(function (tab) {
          var href = tab.getAttribute("href");
          tab.classList.toggle("is-active", on ? href === "/#work" : href === "/");
        });
        bar.dispatchEvent(new Event("tabchange"));
      });
    }, { rootMargin: "-45% 0px -45% 0px" }).observe(work);
  }

  /* ---- FAQ accordion -------------------------------------------------------*/
  function initFaq() {
    document.querySelectorAll(".faq-item__head").forEach(function (head) {
      head.setAttribute("aria-expanded", "false");
      head.addEventListener("click", function () {
        var item = head.closest(".faq-item");
        if (!item) return;
        head.setAttribute("aria-expanded", String(item.classList.toggle("is-open")));
      });
    });
  }

  /* ---- Marquee: duplicate content for seamless loop ----------------------*/
  function initMarquee() {
    document.querySelectorAll(".marquee__track").forEach(function (track) {
      if (track.dataset.duplicated) return;
      /* Repeat until one half is wider than any screen, so the loop has no gap. */
      var once = track.innerHTML;
      var copies = Math.max(1, Math.ceil(3840 / track.offsetWidth));
      track.innerHTML = once.repeat(copies * 2);
      /* Same pace however many copies: about 70px a second. */
      track.style.animationDuration = Math.round(track.offsetWidth / 2 / 70) + "s";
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

  /* ---- Generic form handler (contact) ------------------------------------*/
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
        if (payload.hasOwnProperty("packageInterest")) {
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

  /* Demo links arrive as /contact?demo=<slug>&business=<name>. Both come from the
     address bar, so the slug must be a known demo and the name is length-limited. */
  function initDemoPrefill() {
    var field = document.querySelector("input[data-demo-names]");
    if (!field) return;
    var form = field.form;
    var params = new URLSearchParams(window.location.search);
    var names = JSON.parse(field.dataset.demoNames);
    var slug = params.get("demo");
    if (!slug || !Object.prototype.hasOwnProperty.call(names, slug)) return;
    field.value = slug;
    var details = form.elements.projectDetails;
    if (!details.value) details.value = "I'd like a site like the " + names[slug] + " demo.\n";
    var business = (params.get("business") || "").trim().slice(0, 40);
    if (business && !form.elements.business.value) form.elements.business.value = business;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initHeader();
    initWhatsAppFloat();
    initCartCount();
    initMobileNav();
    initReveal();
    initWordReveal();
    initMagnetic();
    initGlassTabs();
    initServiceTabs();
    initFeatured();
    initSectionSpy();
    initFaq();
    initMarquee();
    initCardGlow();
    initForms();
    initPackagePreselect();
    initDemoPrefill();
  });
})();
