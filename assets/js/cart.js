(function () {
  "use strict";

  var KEY = "aggrandize-cart";
  var core = window.AggrandizeOrder;
  var form = document.querySelector("[data-cart]");
  if (!core || !form) return;
  var catalogue = JSON.parse(document.getElementById("cart-catalogue").textContent);
  var $ = function (sel) { return document.querySelector(sel); };
  var statusEl = $("[data-cart-status]");
  var submitBtn = $("[data-cart-submit]");
  var cart = load();
  var announceTimer;
  var returned = new URLSearchParams(location.search);

  function load() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    return core.clean(raw, catalogue, Date.now());
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
    document.dispatchEvent(new Event("cartchange"));
  }

  /* "Add to cart" links arrive as /cart?package=business, ?addon=logo or
     ?plan=basic. The address is cleaned afterwards so a refresh adds nothing. */
  function applyLink() {
    var params = new URLSearchParams(location.search);
    if (!["package", "addon", "plan"].some(function (k) { return params.has(k); })) return;
    var next = { package: cart.package, plan: cart.plan, billing: cart.billing, offer: cart.offer, addons: Object.assign({}, cart.addons) };
    catalogue.packages.forEach(function (p) { if (p.id === params.get("package")) next.package = p.id; });
    catalogue.plans.forEach(function (p) { if (p.id === params.get("plan")) next.plan = p.id; });
    var addon = params.get("addon");
    if (addon) next.addons[addon] = (next.addons[addon] || 0) + 1;
    cart = core.clean(next, catalogue, Date.now());
    save();
    history.replaceState(null, "", location.pathname + location.hash);
  }

  function readForm() {
    var data = new FormData(form);
    var addons = {};
    catalogue.addons.forEach(function (a) {
      var input = form.elements["addon-" + a.id];
      addons[a.id] = input.type === "checkbox" ? (input.checked ? 1 : 0) : Number(input.value);
    });
    cart = core.clean({
      package: data.get("package"),
      addons: addons,
      plan: data.get("plan"),
      billing: data.get("billing"),
      offer: data.get("offer"),
    }, catalogue, Date.now());
  }

  function check(name, value) {
    form.querySelectorAll('input[name="' + name + '"]').forEach(function (input) {
      input.checked = input.value === value;
    });
  }

  function writeForm() {
    check("package", cart.package);
    check("plan", cart.plan || "");
    check("billing", cart.billing);
    check("offer", cart.offer);
    catalogue.addons.forEach(function (a) {
      var input = form.elements["addon-" + a.id];
      var qty = cart.addons[a.id] || 0;
      if (input.type === "checkbox") input.checked = qty > 0;
      else input.value = qty;
    });
  }

  function row(name, amount) {
    var li = document.createElement("li");
    [name, core.money(amount)].forEach(function (text) {
      var span = document.createElement("span");
      span.textContent = text;
      li.append(span);
    });
    if (amount < 0) li.className = "accent";
    return li;
  }

  function render() {
    var priced = core.price(cart, catalogue);
    var hasItems = priced.lines.length > 0 || !!priced.plan;

    $("[data-cart-lines]").replaceChildren.apply($("[data-cart-lines]"), priced.lines.map(function (l) { return row(l.name, l.amount); }));
    $("[data-cart-empty]").hidden = hasItems;
    $("[data-cart-totals]").hidden = !hasItems;
    $("[data-cart-clear]").hidden = !hasItems;
    document.querySelectorAll("[data-cart-total]").forEach(function (el) { el.textContent = core.money(priced.total); });
    $("[data-cart-deposit]").textContent = core.money(priced.deposit);
    $("[data-cart-balance]").textContent = core.money(priced.total - priced.deposit);
    submitBtn.textContent = priced.package ? "Pay " + core.money(priced.deposit) + " deposit" : "Pay deposit";
    $("[data-cart-plan]").hidden = !priced.plan;
    if (priced.plan) {
      $("[data-cart-plan-name]").textContent = priced.plan.name;
      $("[data-cart-plan-price]").textContent = core.money(priced.plan.amount) + "/" + priced.plan.period;
    }
    $("[data-cart-need-package]").hidden = !hasItems || !!priced.package;

    var open = core.offerOpen(catalogue, Date.now());
    $("[data-cart-offer]").hidden = !open;
    $("[data-cart-offer-hint]").hidden = !(cart.offer === "addon" && !Object.keys(cart.addons).length);
    $("[data-cart-billing]").hidden = !cart.plan;
    form.querySelectorAll("[data-qty]").forEach(function (box) {
      var input = box.querySelector("input");
      box.querySelector('[data-step="-1"]').disabled = Number(input.value) <= 0;
      box.querySelector('[data-step="1"]').disabled = Number(input.value) >= Number(input.max);
    });

    $("[data-cart-bar]").hidden = !hasItems;
    $("[data-cart-whatsapp]").href = form.elements.consent.checked ? whatsappUrl(priced) : "#cart-consent";
  }

  function whatsappUrl(priced) {
    var name = form.elements.name.value.trim();
    var business = form.elements.business.value.trim();
    var notes = form.elements.notes.value.trim();
    var text = ["Hi Aggrandize, I'd like to order a website.", ""].concat(core.describe(priced));
    if (name || business || notes) text.push("");
    if (name) text.push("Name: " + name);
    if (business) text.push("Business: " + business);
    if (notes) text.push("Notes: " + notes);
    text.push("", "I accept the Terms, Refund Policy and Privacy Policy on " + location.host + ".");
    return "https://wa.me/" + catalogue.whatsapp + "?text=" + encodeURIComponent(text.join("\n"));
  }

  function announce() {
    clearTimeout(announceTimer);
    announceTimer = setTimeout(function () {
      $("[data-cart-live]").textContent = "Once-off total " + core.money(core.price(cart, catalogue).total);
    }, 600);
  }

  function changed() {
    readForm();
    save();
    render();
    announce();
    if (cart.package) hideStatus();
  }

  function showError(message) {
    statusEl.textContent = message;
    statusEl.hidden = false;
  }
  function hideStatus() { statusEl.hidden = true; }

  /* Paying and WhatsApp both need a package first. */
  function packageMissing() {
    if (cart.package) return false;
    showError("Please choose a package first.");
    var first = form.querySelector('input[name="package"]');
    first.focus({ preventScroll: true });
    $("#cart-package").scrollIntoView({ block: "start" });
    return true;
  }

  /* The browser enforces the tick when paying; the WhatsApp link needs its own check. */
  function termsMissing() {
    if (form.elements.consent.checked) return false;
    showError("Please agree to the Terms, Refund Policy and Privacy Policy first.");
    form.elements.consent.focus();
    return true;
  }

  form.addEventListener("change", function (e) {
    if (e.target.name === "consent" && e.target.checked) hideStatus();
    if (e.target.closest("[data-cart-options]")) changed();
    else render();
  });
  form.addEventListener("input", function (e) {
    if (!e.target.closest("[data-cart-options]")) render();
  });
  form.querySelectorAll("[data-qty]").forEach(function (box) {
    box.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-step]");
      if (!btn) return;
      var input = box.querySelector("input");
      input.value = Math.min(Number(input.max), Math.max(0, Number(input.value) + Number(btn.dataset.step)));
      changed();
      if (btn.disabled) box.querySelector("[data-step]:not(:disabled)").focus();
    });
  });

  $("[data-cart-clear]").addEventListener("click", function () {
    cart = core.clean(null, catalogue, Date.now());
    writeForm();
    save();
    render();
    announce();
    form.querySelector('input[name="package"]').focus();
  });

  $("[data-cart-whatsapp]").addEventListener("click", function (e) {
    if (packageMissing() || termsMissing()) e.preventDefault();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (submitBtn.disabled || packageMissing()) return;
    if (!form.reportValidity()) return;
    hideStatus();
    var fields = form.elements;
    submitBtn.disabled = true;
    submitBtn.textContent = "Opening PayFast…";

    fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cart: cart,
        total: core.price(cart, catalogue).total,
        name: fields.name.value,
        business: fields.business.value,
        email: fields.email.value,
        phone: fields.phone.value,
        notes: fields.notes.value,
        consent: fields.consent.checked,
        company: fields.company.value,
      }),
    })
      .then(function (res) {
        return res.json().then(function (data) {
          if (!res.ok) throw { message: data.error };
          return data;
        });
      })
      .then(goToPayfast)
      .catch(function (err) {
        var ours = err && !(err instanceof Error) && err.message;
        showError(ours || "PayFast didn't open. Your cart is saved, so please try again or use the WhatsApp button.");
        submitBtn.disabled = false;
        render();
      });
  });

  /* PayFast takes the payment on its own page, reached by posting a form. */
  function goToPayfast(payment) {
    var post = document.createElement("form");
    post.method = "post";
    post.action = payment.action;
    post.hidden = true;
    Object.keys(payment.fields).forEach(function (name) {
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = payment.fields[name];
      post.append(input);
    });
    document.body.append(post);
    post.submit();
  }

  /* Back from PayFast. Only its notification to the server proves a payment, so
     this page points to the confirmation email instead of claiming one. */
  function showReturn() {
    var reference = returned.get("paid");
    if (returned.has("cancelled")) {
      history.replaceState(null, "", location.pathname);
      showError("The payment was cancelled and nothing was charged. Your cart is still here.");
      statusEl.scrollIntoView({ block: "center" });
    }
    if (!/^AW-[0-9A-F]{10}$/.test(reference || "")) return;
    cart = core.clean(null, catalogue, Date.now());
    writeForm();
    save();
    render();
    $("[data-cart-reference]").textContent = reference;
    form.hidden = true;
    $("[data-cart-bar]").hidden = true;
    var done = $("[data-cart-done]");
    done.hidden = false;
    done.focus({ preventScroll: true });
  }

  function refresh() {
    submitBtn.disabled = false;
    cart = load();
    writeForm();
    render();
  }
  window.addEventListener("storage", function (e) { if (e.key === KEY) refresh(); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) refresh(); });

  /* Phone total bar: only while the summary itself is off screen. */
  if ("IntersectionObserver" in window) {
    var seen = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      $("[data-cart-bar]").classList.toggle("is-away", seen.size > 0);
    });
    io.observe($("[data-cart-summary]"));
    io.observe($("[data-cart-details]"));
    io.observe($(".site-footer"));
  }

  applyLink();
  writeForm();
  render();
  showReturn();
})();
