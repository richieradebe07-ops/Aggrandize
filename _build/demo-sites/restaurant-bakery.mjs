import { img, rand } from "./_shell.mjs";
const MENU = [
  ["Bread", "bread", [["Koppie sourdough", "24-hour ferment, dark crust", 65, ""], ["Seeded rye", "Sunflower, linseed, caraway", 72, ""], ["Farm rolls, six", "Soft, for boerewors or butter", 38, ""], ["Roosterkoek dough, 1 kg", "Ready for your own coals", 55, ""]]],
  ["Sweet", "sweet", [["Milk tart slice", "Cinnamon on top, always", 38, "veg"], ["Butter croissant", "Baked at 06:00 and 10:00", 34, "veg"], ["Koeksister", "Plaited, syruped, cold", 18, "veg"], ["Malva cup", "Warm, with custard", 48, "veg"]]],
  ["Plates", "plate", [["Braai-side breakfast", "Eggs, boerewors, tomato, toast", 98, ""], ["Mushroom on rye", "Thyme butter, poached egg", 86, "veg"], ["Curry bunny, quarter", "Bean or lamb, our own loaf", 92, ""], ["Soup and a roll", "Changes daily", 68, "veg"]]],
];
const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, "-");
export default {
  biz: "Koppie Crumb",
  fonts: "family=Caprasimo&family=Karla:wght@400;600;700",
  css: `
:root{--paper:#FFC93C;--ink:#3A0F14;--acc:#3A0F14;--acc-ink:#FFC93C;--card:#FFE08A;--soft:#5b2a27;--fd:Caprasimo,serif;--fb:Karla,sans-serif;--r:99px}
.hero{display:grid;grid-template-columns:1.15fr 1fr;align-items:end;gap:clamp(1.5rem,4vw,4rem);padding-block:clamp(1.5rem,4vw,3rem) 0}
.hero h1{font-size:clamp(3.2rem,9.2vw,8.4rem);line-height:.92}
.hero__txt{padding-bottom:clamp(2rem,5vw,4.5rem)}
.hero__txt p{font-size:1.25rem;max-width:28rem;margin-block:1.5rem}
.hero__pic{aspect-ratio:4/5;border-radius:999px 999px 0 0;overflow:hidden}
.open{display:inline-block;font-weight:700;background:#3A0F14;color:#FFE08A;padding:.35rem .9rem;border-radius:99px}
.menu{background:#3A0F14;color:#FFE9B0;--focus:#FFC93C}
.menu__grid{display:grid;grid-template-columns:minmax(0,1fr) 23rem;gap:clamp(2rem,5vw,5rem);align-items:start}
.menu h2{font-size:clamp(2.4rem,5vw,4rem);color:#FFC93C}
.menu .filters{margin-block:1.5rem 1rem;--acc:#FFC93C;--acc-ink:#3A0F14}
.menu h3{font-size:1.6rem;margin-top:2.25rem;color:#FFC93C}
.dish{display:grid;grid-template-columns:1fr auto auto;gap:.2rem 1.25rem;align-items:center;padding-block:.9rem;border-bottom:1px dashed #a2705c}
.dish b{font-size:1.15rem}.dish p{grid-row:2;color:#e6c08d}.dish .num{font-weight:700;font-size:1.15rem;grid-row:1/3}
.dish button{grid-row:1/3;min-height:46px;min-width:5.2rem;border:2px solid #FFC93C;background:none;color:#FFC93C;border-radius:99px;font-weight:700}
.dish button:hover{background:#FFC93C;color:#3A0F14}
.order{position:sticky;top:76px;background:#FFF4D6;color:#3A0F14;border-radius:22px;padding:1.5rem;--focus:#3A0F14}
.order h2{color:#3A0F14;font-size:1.7rem;margin-bottom:.75rem}
.order li{display:grid;grid-template-columns:1fr auto 4rem;gap:.6rem;align-items:center;padding-block:.35rem}.cart__p{text-align:right}
.order .tot{display:flex;justify-content:space-between;font-weight:700;font-size:1.2rem;border-top:2px solid;margin-block:.75rem;padding-top:.75rem}
.wa{background:#DDF6CB;border-radius:14px 14px 2px 14px;padding:.8rem 1rem;white-space:pre-line;margin-block:.9rem;font-size:.98rem;overflow-wrap:anywhere}
.order .btn{width:100%}
.day{display:grid;grid-template-columns:repeat(12,1fr);gap:1rem}
.day figure:nth-child(1){grid-column:1/6;aspect-ratio:3/4}.day figure:nth-child(2){grid-column:6/13;align-self:end;aspect-ratio:4/3}
.day figure{border-radius:22px;overflow:hidden}
.story{display:grid;grid-template-columns:1fr 1fr;gap:2rem 4rem;margin-bottom:3rem}.story h2{font-size:clamp(2.2rem,5vw,4rem)}
.find{border-top:3px solid;display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:2rem;padding-block:2.5rem 4rem}.find h3{font-size:1.4rem;margin-bottom:.5rem}
@media(max-width:900px){.hero,.menu__grid,.story{grid-template-columns:minmax(0,1fr)}.hero__txt{padding-bottom:0}.order{position:static}}
`,
  body: `
  <header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz>Koppie Crumb</a><nav aria-label="Demo site"><a href="#menu">Menu</a><a href="#story">The bakery</a><a href="#find">Find us</a><a class="btn" href="#order">Your order <span class="n" data-cart-count>0</span></a></nav></div></header>
  <main id="main">
    <section class="w hero">
      <div class="hero__txt"><span class="open" data-hours='[[7,13],null,[6.5,17],[6.5,17],[6.5,17],[6.5,17],[7,15]]'>Tuesday to Sunday</span>
        <h1>Bread worth getting up for.</h1>
        <p>A neighbourhood bakery and breakfast table. Pick your order here, send it on WhatsApp, collect it warm.</p>
        <a class="btn" href="#menu">See the menu</a></div>
      <div class="hero__pic">${img("bak-hero", "Flour-dusted loaves in a basket", { hero: true })}</div>
    </section>
    <section class="menu sec" id="menu"><div class="w menu__grid">
      <div><h2>Today's menu</h2>
        <div class="filters" data-filters=".dish" aria-label="Filter the menu"><button type="button" value="" aria-pressed="true">Everything</button><button type="button" value="bread" aria-pressed="false">Bread</button><button type="button" value="sweet" aria-pressed="false">Sweet</button><button type="button" value="plate" aria-pressed="false">Plates</button><button type="button" value="veg" aria-pressed="false">Vegetarian</button></div>
        <ul>${MENU.map(([, tag, items]) => items.map(([n, d, p, t]) => `<li class="dish" data-tags="${tag} ${t}${tag === "bread" ? "veg" : ""}"><b>${n}</b><p>${d}</p><span class="num">${rand(p)}</span><button type="button" data-add="${slug(n)}" data-n="${n}" data-p="${p}" aria-label="Add ${n}">Add</button></li>`).join("")).join("")}</ul>
      </div>
      <div class="order" id="order" data-cart data-done="Order sent" data-lead="This is the WhatsApp order {biz} would receive:"><h2>Your order</h2>
        <p data-cart-empty>Nothing here yet. Add a loaf to start.</p>
        <div data-cart-full hidden><ul data-cart-lines></ul><p class="tot"><span>Total</span><span class="num" data-cart-total></span></p>
          <div class="picks"><label class="pick"><input type="radio" name="how" value="I'll collect it." checked><span>Collect</span></label><label class="pick"><input type="radio" name="how" value="Please deliver."><span>Deliver</span></label></div>
          <p class="wa" data-cart-msg></p><button type="button" class="btn" data-cart-send>Send on WhatsApp</button></div>
        <p class="vh" aria-live="polite" data-cart-live></p></div>
    </div></section>
    <section class="sec w" id="story"><div class="story"><h2>The oven goes on at three.</h2><p>By the time the street wakes up, the first loaves are cooling and the coffee is on. We bake in small batches, so when something is finished, it's finished. Order the night before and we'll put yours aside.</p></div>
      <div class="day"><figure>${img("bak-2", "Coffee machine and grinders on the counter")}</figure><figure>${img("bak-3", "Golden rolls fresh from the oven")}</figure></div></section>
    <section class="w find" id="find"><div><h3>Find us</h3><p>12 Example Street<br>Your suburb</p></div><div><h3>Hours</h3><p>Tuesday to Friday 06:30 to 17:00<br>Saturday 07:00 to 15:00<br>Sunday 07:00 to 13:00</p></div><div><h3>Big orders</h3><p>Birthday cakes and platters need two days' notice.</p></div></section>
  </main>`,
};
