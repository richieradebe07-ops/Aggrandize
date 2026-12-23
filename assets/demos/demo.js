/* Behaviour for the 12 industry demos. Each block runs only if its markup is
   on the page. Nothing here sends or stores what a visitor types, apart from
   the business name, which stays in this browser tab. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var rand = function (n) { return "R" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
  var DAY = 864e5;
  var dfmt = function (d, o) { return d.toLocaleDateString("en-ZA", o || { weekday: "long", day: "numeric", month: "long" }); };
  var iso = function (d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
  var fromIso = function (s) { var p = s.split("-"); return new Date(+p[0], p[1] - 1, +p[2]); };
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var addDays = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
  /* South African public holidays that fall on the same date every year */
  var closedDay = function (d) { return [101, 321, 427, 501, 616, 809, 924, 1216, 1225, 1226].indexOf((d.getMonth() + 1) * 100 + d.getDate()) > -1; };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* ---- Visitor's own business name ---- */
  var biz = document.body.dataset.bizDefault;
  (function () {
    var form = $("[data-name-form]"), input = form.elements.name, share = $("[data-name-share]");
    var baseTitle = document.title;
    function set(name) {
      name = (name || "").replace(/\s+/g, " ").trim().slice(0, 40);
      biz = name || document.body.dataset.bizDefault;
      $$("[data-biz]").forEach(function (n) { n.textContent = biz; });
      $$("[data-biz-or]").forEach(function (n) { n.textContent = name || n.dataset.bizOr; });
      $$("[data-contact]").forEach(function (a) {
        var u = new URL(a.getAttribute("href"), location.href);
        if (name) u.searchParams.set("business", name); else u.searchParams.delete("business");
        a.setAttribute("href", u.pathname + u.search + u.hash);
      });
      $$("[data-wa]").forEach(function (a) {
        var u = new URL(a.href);
        u.searchParams.set("text", a.dataset.wa + (name ? " My business is " + name + "." : ""));
        a.href = u.href.replace(/\+/g, "%20");
      });
      document.title = name ? name + " (website demo)" : baseTitle;
      share.hidden = !name;
      try { name ? sessionStorage.setItem("demo-name", name) : sessionStorage.removeItem("demo-name"); } catch (e) {}
    }
    var saved = null;
    try { saved = sessionStorage.getItem("demo-name"); } catch (e) {}
    var first = new URLSearchParams(location.search).get("name") || saved;
    if (first) { input.value = first.slice(0, 40); set(first); }
    form.addEventListener("submit", function (e) { e.preventDefault(); set(input.value); window.scrollTo({ top: 0 }); });
    share.addEventListener("click", function () {
      var link = location.origin + location.pathname + "?name=" + encodeURIComponent(biz);
      var done = function (t) { share.textContent = t; setTimeout(function () { share.textContent = "Copy link"; }, 2500); };
      if (navigator.clipboard) navigator.clipboard.writeText(link).then(function () { done("Copied"); }, function () { done("Couldn't copy"); });
      else done("Couldn't copy");
    });
  })();

  /* ---- Dialogs: click outside to close where closedby isn't supported ---- */
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    $$('dialog[closedby="any"]').forEach(function (d) {
      var out = function (e) { var r = d.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
      var down = false;
      d.addEventListener("pointerdown", function (e) { down = out(e); });
      d.addEventListener("pointerup", function (e) { if (down && out(e)) d.close(); });
    });
  }
  function showResult(title, lead, rows) {
    var d = $("#result"), list = $("[data-result-list]");
    $("[data-result-title]").textContent = title;
    $("[data-result-lead]").textContent = lead.replace("{biz}", biz);
    list.textContent = "";
    rows.forEach(function (r) { list.append(el("dt", "", r[0]), el("dd", "", r[1])); });
    list.hidden = !rows.length;
    d.showModal();
  }

  /* ---- Forms: show the owner the message they would receive ---- */
  function readForm(form) {
    var rows = [];
    $$("[data-l]", form).forEach(function (f) {
      if ((f.type === "radio" || f.type === "checkbox") && !f.checked) return;
      if (!f.value || f.disabled) return;
      var v = f.dataset.v || f.value;
      if (f.type === "date") v = dfmt(fromIso(f.value));
      if (f.tagName === "SELECT") v = f.selectedOptions[0].textContent;
      var prev = rows.filter(function (r) { return r[0] === f.dataset.l; })[0];
      if (prev) prev[1] += ", " + v; else rows.push([f.dataset.l, v]);
    });
    return rows;
  }
  $$("form[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      showResult(form.dataset.demoForm, form.dataset.lead || "This is the message {biz} would receive:", readForm(form));
    });
  });
  $$("input[type=date]").forEach(function (i) { if (!i.hasAttribute("data-past")) i.min = iso(today); else i.max = iso(today); });

  /* ---- Day and time picker ---- */
  $$("[data-slots]").forEach(function (box, bi) {
    var closed = box.dataset.closed.split(",").map(Number), times = box.dataset.times.split(",");
    var days = $("[data-days]", box), out = $("[data-times-out]", box), hint = $("[data-slot-hint]", box);
    var d = addDays(today, 1), n = 0;
    while (n < 7) {
      if (closed.indexOf(d.getDay()) < 0 && !closedDay(d)) {
        var l = el("label", "pick"), i = el("input"), s = el("span");
        i.type = "radio"; i.name = "day" + bi; i.required = true; i.value = iso(d); i.dataset.l = "Day"; i.dataset.v = dfmt(d);
        i.setAttribute("aria-label", dfmt(d));
        s.append(dfmt(d, { weekday: "short" }), el("b", "", d.getDate()), dfmt(d, { month: "short" }));
        l.append(i, s); days.append(l); n++;
      }
      d = addDays(d, 1);
    }
    days.addEventListener("change", function (e) {
      var seed = fromIso(e.target.value).getDate();
      out.textContent = "";
      times.forEach(function (t, k) {
        var l = el("label", "pick"), i = el("input");
        i.type = "radio"; i.name = "time" + bi; i.required = true; i.value = t; i.dataset.l = "Time";
        i.disabled = (seed * 7 + k * 5) % 4 === 0;
        l.append(i, el("span", "", t)); out.append(l);
      });
      hint.textContent = "Open times on " + e.target.dataset.v + ". Crossed-out times are taken.";
    });
  });

  /* ---- Filter buttons ---- */
  $$("[data-filters]").forEach(function (bar) {
    var items = $$(bar.dataset.filters), count = $("[data-filter-count]");
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", bar).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      var shown = 0;
      items.forEach(function (it) {
        var on = !b.value || it.dataset.tags.split(" ").indexOf(b.value) > -1;
        it.hidden = !on; if (on) shown++;
      });
      if (count) count.textContent = shown + " showing";
    });
  });

  /* ---- Photo viewer ---- */
  (function () {
    var links = $$("[data-lb]"); if (!links.length) return;
    var d = el("dialog", "lb"); d.setAttribute("closedby", "any"); d.setAttribute("aria-label", "Photo viewer");
    d.innerHTML = '<img alt=""><div class="lb__bar"><p aria-live="polite"></p><button type="button" data-p>Previous</button><button type="button" data-n>Next</button><button type="button" data-x>Close</button></div>';
    document.body.append(d);
    var at = 0, open = [];
    function show(i) {
      at = (i + open.length) % open.length;
      var im = $("img", open[at]), big = $("img", d);
      big.src = open[at].dataset.lb; big.alt = im.alt; $("p", d).textContent = im.alt + " (" + (at + 1) + " of " + open.length + ")";
    }
    links.forEach(function (b) { b.addEventListener("click", function () { open = links.filter(function (x) { return !x.closest("[hidden]"); }); show(open.indexOf(b)); d.showModal(); }); });
    $("[data-p]", d).addEventListener("click", function () { show(at - 1); });
    $("[data-n]", d).addEventListener("click", function () { show(at + 1); });
    $("[data-x]", d).addEventListener("click", function () { d.close(); });
    d.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
  })();

  /* ---- Open or closed right now, in South African time ---- */
  $$("[data-hours]").forEach(function (n) {
    var h = JSON.parse(n.dataset.hours), sa = new Date(Date.now() + new Date().getTimezoneOffset() * 6e4 + 72e5);
    var now = sa.getHours() + sa.getMinutes() / 60, t = h[sa.getDay()];
    var hh = function (x) { return ("0" + Math.floor(x)).slice(-2) + ":" + ("0" + Math.round(x % 1 * 60)).slice(-2); };
    if (t && now >= t[0] && now < t[1]) { n.textContent = "Open now until " + hh(t[1]); return; }
    for (var i = 0; i < 8; i++) {
      var o = h[(sa.getDay() + i) % 7];
      if (o && (i > 0 || now < o[0])) { n.textContent = "Closed now. Opens " + (i === 0 ? "today" : i === 1 ? "tomorrow" : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][(sa.getDay() + i) % 7]) + " at " + hh(o[0]); return; }
    }
  });

  /* ---- Basket: bakery order and online store ---- */
  (function () {
    var box = $("[data-cart]"); if (!box) return;
    var items = {}, freeOver = +box.dataset.freeOver || 0, fee = +box.dataset.fee || 0;
    var lines = $("[data-cart-lines]", box), msg = $("[data-cart-msg]"), live = $("[data-cart-live]");
    function subtotal() { return Object.keys(items).reduce(function (s, k) { return s + items[k].q * items[k].p; }, 0); }
    function draw() {
      var keys = Object.keys(items), sub = subtotal(), n = keys.reduce(function (s, k) { return s + items[k].q; }, 0);
      lines.textContent = "";
      keys.forEach(function (k) {
        var it = items[k], li = el("li"), q = el("div", "qty"), m = el("button", "", "\u2212"), p = el("button", "", "+");
        m.type = p.type = "button"; m.dataset.step = -1; p.dataset.step = 1; m.dataset.id = p.dataset.id = k;
        m.setAttribute("aria-label", "One less " + it.n); p.setAttribute("aria-label", "One more " + it.n);
        q.append(m, el("output", "", it.q), p);
        li.append(el("span", "cart__n", it.n), q, el("span", "cart__p num", rand(it.q * it.p))); lines.append(li);
      });
      var ship = !n || (freeOver && sub >= freeOver) ? 0 : fee;
      $$("[data-cart-count]").forEach(function (x) { x.textContent = n; });
      $$("[data-cart-total]").forEach(function (x) { x.textContent = rand(sub + ship); });
      $$("[data-cart-ship]").forEach(function (x) { x.textContent = ship ? rand(ship) : "Free"; });
      $$("[data-cart-empty]").forEach(function (x) { x.hidden = n > 0; });
      $$("[data-cart-full]").forEach(function (x) { x.hidden = !n; });
      var bar = $("[data-cart-free]");
      if (bar) { bar.textContent = sub >= freeOver ? "You have free delivery." : "Add " + rand(freeOver - sub) + " more for free delivery."; $("[data-cart-meter]").value = Math.min(sub, freeOver); }
      if (msg) msg.textContent = "Hi " + biz + "! I'd like to order:\n" + keys.map(function (k) { return items[k].q + " x " + items[k].n; }).join("\n") + "\nTotal: " + rand(sub) + "\n" + (($("[name=how]:checked") || {}).value || "");
    }
    document.addEventListener("click", function (e) {
      var a = e.target.closest("[data-add]"), s = e.target.closest("[data-step]");
      if (a) {
        var id = a.dataset.add;
        items[id] = items[id] || { n: a.dataset.n, p: +a.dataset.p, q: 0 }; items[id].q++; draw();
        if (live) live.textContent = a.dataset.n + " added. " + rand(subtotal()) + " so far.";
        var t = a.textContent; a.textContent = "Added"; setTimeout(function () { a.textContent = t === "Added" ? a.dataset.t || "Add" : t; }, 900);
      }
      if (s && items[s.dataset.id]) {
        var sid = s.dataset.id, dir = s.dataset.step;
        items[sid].q += +dir; if (items[sid].q < 1) delete items[sid]; draw();
        var again = $('[data-id="' + sid + '"][data-step="' + dir + '"]'); if (again) again.focus(); else { box.tabIndex = -1; box.focus(); }
      }
      if (e.target.closest("[data-cart-open]")) box.showModal();
      if (e.target.closest("[data-cart-close]")) box.close();
      if (e.target.closest("[data-cart-send]")) {
        if (box.close) box.close();
        var rows = Object.keys(items).map(function (k) { return [items[k].q + " x", items[k].n + ", " + rand(items[k].q * items[k].p)]; });
        rows.push(["Total", $("[data-cart-total]").textContent]);
        showResult(box.dataset.done, box.dataset.lead, rows);
      }
    });
    document.addEventListener("change", function (e) { if (e.target.name === "how") draw(); });
    $("[data-name-form]").addEventListener("submit", function () { setTimeout(draw); });
    draw();
  })();

  /* ---- Trades: rough estimate ---- */
  (function () {
    var f = $("[data-estimate]"); if (!f) return;
    function calc() {
      var o = f.elements.job.selectedOptions[0], size = +f.elements.size.value, k = +$("[name=finish]:checked", f).dataset.k;
      var mid = (+o.dataset.base + size * o.dataset.rate) * k;
      var r = function (x) { return Math.round(x / 500) * 500; };
      $("[data-size-out]").textContent = size + " m\u00B2";
      $("[data-est]").textContent = rand(r(mid * .88)) + " to " + rand(r(mid * 1.15));
      $("[data-est-days]").textContent = "About " + Math.max(2, Math.round(size * o.dataset.days)) + " working days on site";
      f.elements.guide.value = $("[data-est]").textContent;
    }
    f.addEventListener("input", calc); calc();
  })();

  /* ---- Auto: when is the next service due ---- */
  (function () {
    var f = $("[data-service-due]"); if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var now = +f.elements.km.value, last = +f.elements.last.value, every = +f.elements.every.value, out = $("[data-due]");
      if (last > now) { out.textContent = "Your last service can't be at a higher reading than today. Please check the two numbers."; return; }
      var left = last + every - now, km = function (n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " km"; };
      out.textContent = left <= 0 ? "Your service is overdue by " + km(-left) + ". Book it in below." : left < 1500 ? "Your service is due in " + km(left) + ". Now is a good time to book." : "You have " + km(left) + " to go. Next service at " + km(last + every) + ".";
    });
  })();

  /* ---- Law or accounting switch, and the short guide ---- */
  (function () {
    var root = $("[data-modes]"); if (!root) return;
    function mode(m) {
      $$("[data-mode]").forEach(function (n) { n.hidden = n.dataset.mode !== m; $$("select, input", n).forEach(function (c) { c.disabled = n.hidden; }); });
    }
    root.addEventListener("change", function (e) { mode(e.target.value); });
    mode("law");
    $$("[data-guide]").forEach(function (g) {
      g.addEventListener("change", function () {
        var o = g.selectedOptions[0], box = $("#" + g.dataset.guide);
        box.hidden = !g.value;
        $("[data-g-area]", box).textContent = o.dataset.area; $("[data-g-bring]", box).textContent = o.dataset.bring;
        var s = $("#matter-" + g.dataset.guide); if (s) s.value = o.dataset.area;
      });
    });
  })();

  /* ---- Guesthouse: price a stay ---- */
  (function () {
    var f = $("[data-stay]"); if (!f) return;
    var a = f.elements.arrive, d = f.elements.depart, out = $("[data-stay-out]"), rooms = $$("[data-room]");
    a.value = iso(addDays(today, 14)); d.value = iso(addDays(today, 16));
    function draw() {
      if (!a.value || !d.value) return;
      var A = fromIso(a.value), D = fromIso(d.value);
      d.min = iso(addDays(A, 1));
      if (D <= A) { D = addDays(A, 1); d.value = iso(D); }
      var nights = Math.round((D - A) / DAY), g = +f.elements.guests.value, free = 0;
      rooms.forEach(function (r, i) {
        var total = 0;
        for (var n = 0; n < nights; n++) { var w = addDays(A, n).getDay(); total += +r.dataset.room * (w === 5 || w === 6 ? 1.15 : 1); }
        var small = g > +r.dataset.sleeps, full = (A.getDate() + i * 3) % 5 === 0, ok = !small && !full, b = $("button", r);
        if (ok) free++;
        $("[data-room-total]", r).textContent = small ? "Too small for " + g + " guests" : full ? "Booked for these dates" : rand(total) + " for " + nights + (nights === 1 ? " night" : " nights");
        r.classList.toggle("is-off", !ok); b.disabled = !ok; b.dataset.total = rand(total);
      });
      out.textContent = free + (free === 1 ? " room is" : " rooms are") + " open from " + dfmt(A, { day: "numeric", month: "long" }) + " to " + dfmt(D, { day: "numeric", month: "long" }) + ".";
    }
    f.addEventListener("change", draw);
    f.addEventListener("submit", function (e) { e.preventDefault(); draw(); $("#rooms").scrollIntoView(); });
    rooms.forEach(function (r) {
      $("button", r).addEventListener("click", function () {
        showResult("Booking request", "This is the request {biz} would receive:", [["Room", $("h3", r).textContent], ["Arrive", dfmt(fromIso(a.value))], ["Leave", dfmt(fromIso(d.value))], ["Guests", f.elements.guests.value], ["Total", this.dataset.total]]);
      });
    });
    var s = $("[data-commission]");
    if (s) { var c = function () { var n = +s.value; $("[data-com-n]").textContent = n; $("[data-com-out]").textContent = rand(n * 1450 * .15); }; s.addEventListener("input", c); c(); }
    draw();
  })();

  /* ---- Preschool: find the class, walk through the day ---- */
  (function () {
    var f = $("[data-class-finder]"); if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var b = fromIso(f.elements.dob.value), m = (today.getFullYear() - b.getFullYear()) * 12 + today.getMonth() - b.getMonth() - (today.getDate() < b.getDate() ? 1 : 0), hit = null;
      $$("[data-from]").forEach(function (c) { var on = m >= +c.dataset.from && m < +c.dataset.to; c.classList.toggle("is-match", on); if (on) hit = $("h3", c).textContent; });
      var age = m < 24 ? m + " months" : Math.floor(m / 12) + " years";
      $("[data-class-out]").textContent = hit ? "At " + age + " old, your child would join " + hit + "." : m < 12 ? "We take children from 12 months. You're welcome to join the waiting list." : "Your child is ready for big school. We take children up to 6 years.";
    });
    var r = $("[data-day]"), steps = $$("[data-day-step]");
    var go = function () { steps.forEach(function (s, i) { s.hidden = i !== +r.value; }); r.setAttribute("aria-valuetext", $("h3", steps[+r.value]).textContent); };
    r.addEventListener("input", go); go();
  })();

  /* ---- Church: countdown to Sunday, event sign-up ---- */
  (function () {
    var c = $("[data-countdown]"); if (!c) return;
    function tick() {
      var sa = new Date(Date.now() + new Date().getTimezoneOffset() * 6e4 + 72e5), t = new Date(sa);
      t.setDate(sa.getDate() + (7 - sa.getDay()) % 7); t.setHours(9, 0, 0, 0); if (t <= sa) t.setDate(t.getDate() + 7);
      var m = Math.floor((t - sa) / 6e4), D = Math.floor(m / 1440), H = Math.floor(m % 1440 / 60), M = m % 60;
      var u = function (n, w) { return n + " " + w + (n === 1 ? "" : "s"); };
      c.textContent = (D ? u(D, "day") + ", " : "") + u(H, "hour") + " and " + u(M, "minute");
    }
    tick(); setInterval(tick, 3e4);
    $$("[data-in-days]").forEach(function (n) {
      var d = addDays(today, 1); while (d.getDay() !== +n.dataset.weekday) d = addDays(d, 1); d = addDays(d, 7 * n.dataset.inDays); while (closedDay(d)) d = addDays(d, 7);
      n.textContent = ""; n.append(el("b", "", d.getDate()), dfmt(d, { month: "short" })); n.dataset.full = dfmt(d); n.closest("li").dataset.when = +d;
    });
    var list = $("[data-in-days]").closest("ul");
    $$("li", list).sort(function (a, b) { return a.dataset.when - b.dataset.when; }).forEach(function (li) { list.append(li); });
    $$("[data-rsvp]").forEach(function (b) {
      b.addEventListener("click", function () { showResult("You're on the list", "{biz} would see this sign-up:", [["Event", b.dataset.rsvp], ["Date", $("[data-in-days]", b.closest("li")).dataset.full]]); });
    });
  })();

  /* ---- Photographer: build a package ---- */
  (function () {
    var f = $("[data-package]"); if (!f) return;
    function sum() {
      var t = 0; $$("[data-price]", f).forEach(function (i) { if (i.type === "range") t += i.value * i.dataset.price; else if (i.checked) t += +i.dataset.price; });
      $("[data-hours-out]").textContent = f.elements.hours.value + " hours"; $("[data-pack-total]").textContent = rand(t); f.elements.total.value = rand(t);
    }
    f.addEventListener("input", sum); sum();
  })();

  /* ---- Gym: timetable by day, monthly or yearly price ---- */
  (function () {
    var t = $("[data-timetable]"); if (!t) return;
    var rows = $$("[data-d]", t), type = $("#class-type"), bar = $("[data-daybar]");
    function draw(day) {
      var n = 0;
      $$("button", bar).forEach(function (b) { b.setAttribute("aria-pressed", b.value === String(day)); });
      rows.forEach(function (r) { var on = r.dataset.d.indexOf(day) > -1 && (!type.value || r.dataset.type === type.value); r.hidden = !on; if (on) n++; });
      $("[data-no-class]").hidden = n > 0; bar.dataset.day = day;
    }
    bar.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) draw(b.value); });
    type.addEventListener("change", function () { draw(bar.dataset.day); });
    draw(today.getDay());
    $$("[data-spot]").forEach(function (b) { b.addEventListener("click", function () { showResult("Spot booked", "{biz} would see this booking:", [["Class", b.dataset.spot], ["Day", $('button[value="' + bar.dataset.day + '"]', bar).textContent], ["Time", b.dataset.time]]); }); });
    $$("[name=billing]").forEach(function (i) {
      i.addEventListener("change", function () {
        $$("[data-month]").forEach(function (p) { p.textContent = rand(i.value === "year" ? p.dataset.month * 10 / 12 : p.dataset.month); });
        $("[data-bill-note]").textContent = i.value === "year" ? "Per month, paid once a year. Two months are free." : "Per month, cancel with 30 days' notice.";
      });
    });
  })();

  /* ---- Physio: where does it hurt ---- */
  (function () {
    var m = $("[data-bodymap]"); if (!m) return;
    m.addEventListener("change", function (e) {
      var i = e.target; if (i.name !== "area") return;
      $$("[data-spot-for]").forEach(function (s) { s.classList.toggle("is-on", s.dataset.spotFor === i.value); });
      $("[data-area-title]").textContent = i.value; $("[data-area-text]").textContent = i.dataset.text;
      var a = $("#appt-area"); if (a) a.value = i.value;
    });
    $$("[data-spot-for]", m).forEach(function (s) { s.addEventListener("click", function () { var i = $('input[value="' + s.dataset.spotFor + '"]', m); i.checked = true; i.dispatchEvent(new Event("change", { bubbles: true })); }); });
  })();
})();
