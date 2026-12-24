/* Cart rules and prices. Loaded by the cart page and by /api/checkout, so what the
   client sees and what gets emailed are worked out by the same code. */
(function (root) {
  "use strict";

  var DISCOUNT = 0.15;
  var MONTHS_PAID_PER_YEAR = 11; // prepay a year, get 1 month free

  function find(list, id) {
    return list.filter(function (item) { return item.id === id; })[0] || null;
  }

  function offerOpen(catalogue, now) {
    return !!catalogue.offerEndsAt && now <= catalogue.offerEndsAt;
  }

  /* Keeps only things that are really for sale, whatever was stored or posted. */
  function clean(raw, catalogue, now) {
    raw = raw && typeof raw === "object" ? raw : {};
    var chosen = raw.addons && typeof raw.addons === "object" ? raw.addons : {};
    var addons = {};
    catalogue.addons.forEach(function (a) {
      var qty = Math.min(a.max, Math.max(0, Math.floor(Number(chosen[a.id]) || 0)));
      if (qty) addons[a.id] = qty;
    });
    return {
      package: find(catalogue.packages, raw.package) ? raw.package : null,
      addons: addons,
      plan: find(catalogue.plans, raw.plan) ? raw.plan : null,
      billing: raw.billing === "yearly" ? "yearly" : "monthly",
      offer: !offerOpen(catalogue, now) ? "none"
        : raw.offer === "addon" || raw.offer === "none" ? raw.offer : "discount",
    };
  }

  /* Prices a cleaned cart. All amounts are in rand. */
  function price(cart, catalogue) {
    var pkg = find(catalogue.packages, cart.package);
    var plan = find(catalogue.plans, cart.plan);
    var lines = [];
    if (pkg) lines.push({ name: pkg.name, amount: pkg.price });

    var dearest = null;
    catalogue.addons.forEach(function (a) {
      var qty = cart.addons[a.id];
      if (!qty) return;
      lines.push({ name: a.name + (qty > 1 ? " × " + qty : ""), amount: a.price * qty });
      if (!dearest || a.price > dearest.price) dearest = a;
    });

    if (pkg && cart.offer === "discount") {
      lines.push({ name: "Founding offer: 15% off package", amount: -Math.round(pkg.price * DISCOUNT) });
    } else if (pkg && cart.offer === "addon" && dearest) {
      lines.push({ name: "Founding offer: free " + dearest.name, amount: -dearest.price });
    }

    var total = lines.reduce(function (sum, l) { return sum + l.amount; }, 0);
    return {
      package: pkg,
      lines: lines,
      total: total,
      deposit: total / 2,
      plan: plan && {
        name: plan.name + " care plan",
        amount: cart.billing === "yearly" ? plan.price * MONTHS_PAID_PER_YEAR : plan.price,
        period: cart.billing === "yearly" ? "year" : "month",
      },
    };
  }

  function money(amount) {
    var parts = Math.abs(amount).toFixed(amount % 1 ? 2 : 0).split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+$)/g, ",");
    return (amount < 0 ? "-" : "") + "R" + parts.join(".");
  }

  /* The order as plain text, for WhatsApp and for the emails. */
  function describe(priced) {
    var out = priced.lines.map(function (l) { return l.name + ": " + money(l.amount); });
    out.push("Once-off total: " + money(priced.total));
    out.push("Deposit to start (50%): " + money(priced.deposit));
    if (priced.plan) {
      out.push("After launch: " + priced.plan.name + ", " + money(priced.plan.amount) + " per " + priced.plan.period);
    }
    return out;
  }

  root.AggrandizeOrder = { clean: clean, price: price, money: money, describe: describe, offerOpen: offerOpen };
})(globalThis);
