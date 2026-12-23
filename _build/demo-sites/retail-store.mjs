import { img, rand } from "./_shell.mjs";
const P = [["Hillside mug", 185, "kitchen", "Stoneware, 350 ml", "ret-1"], ["Woven basket", 420, "home", "Bright handle, 30 cm", "ret-2"], ["Round vase", 360, "home", "Matte glaze, 14 cm", "ret-3"], ["Kitchen tool set", 245, "kitchen", "Carved wood, set of 4", "ret-4"], ["Slow candle", 210, "home gift", "Soy wax, 40 hours", "ret-5"], ["Sky teapot", 385, "kitchen gift", "Glazed, pours four", "ret-6"], ["Supper bowl", 240, "kitchen", "White glaze, 20 cm", "ret-7"], ["Potted agave", 120, "home gift", "Terracotta pot, care card", "ret-8"]];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
export default {
  biz: "Velwick Goods",
  fonts: "family=Familjen+Grotesk:wght@500;600;700&family=Albert+Sans:wght@400;500;600",
  css: `
:root{--paper:#DDEFE3;--ink:#0D2A1E;--acc:#0D2A1E;--acc-ink:#fff;--soft:#3f5a4d;--fd:"Familjen Grotesk",sans-serif;--fb:"Albert Sans",sans-serif;--r:10px;--w:1400px}
h1,h2,h3{font-weight:600;letter-spacing:-.025em}
.ship{background:#FF5B37;color:#210700;text-align:center;font-weight:600;padding:.6rem 1rem}
.hero{display:grid;grid-template-columns:repeat(12,1fr);gap:1rem;padding-block:1rem 0}
.hero h1{grid-column:1/9;font-size:clamp(3rem,8.6vw,8.4rem);line-height:.95;align-self:end;padding-bottom:.12em}
.hero>div:nth-of-type(1){grid-column:9/13;align-self:end;font-size:1.15rem;display:grid;gap:1rem;justify-items:start}
.hero__pic{grid-column:1/13;aspect-ratio:21/9;border-radius:18px;overflow:hidden}
.bar{display:flex;flex-wrap:wrap;gap:1rem 2rem;justify-content:space-between;align-items:center;margin-bottom:1.5rem}.sec h2{font-size:clamp(2.2rem,4.4vw,3.6rem)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,17rem),1fr));gap:2rem 1rem}
.p__pic{aspect-ratio:4/5;border-radius:14px;overflow:hidden;background:#c6decf}.p__pic img{transition:scale .5s}.p:hover img{scale:1.04}
.p__t{display:grid;grid-template-columns:1fr auto;gap:.1rem 1rem;margin-top:.8rem}.p h3{font-size:1.25rem}.p .num{font-weight:600;font-size:1.15rem}.p p{color:var(--soft)}
.p .btn{width:100%;margin-top:.75rem;background:#fff;color:#0D2A1E;border-color:#fff}.p .btn:hover{background:#0D2A1E;color:#fff;border-color:#0D2A1E;filter:none}
.cart{margin:0 0 0 auto;height:100dvh;max-height:none;width:min(100%,27rem);max-width:none;border:0;padding:1.5rem;background:#fff;color:#0D2A1E}
.cart[open]{display:flex;flex-direction:column;gap:1rem;animation:in .35s cubic-bezier(.2,.9,.3,1)}@keyframes in{from{translate:100% 0}}
.cart__top{display:flex;justify-content:space-between;align-items:center}.cart__top h1{font-size:1.9rem}
.cart ul{overflow:auto;flex:1}.cart li{display:grid;grid-template-columns:1fr auto 4.5rem;gap:.75rem;align-items:center;padding-block:.9rem;border-bottom:1px solid var(--line)}.cart__p{text-align:right;font-weight:600}
.cart>div[data-cart-full]{flex:1;display:flex;flex-direction:column;gap:.9rem;min-height:0}
.sum{display:flex;justify-content:space-between}.sum--t{font-weight:700;font-size:1.3rem}meter{width:100%;height:1rem}
.trust{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:2rem;background:#0D2A1E;color:#fff;border-radius:18px;padding:clamp(2rem,4vw,3.5rem);margin-bottom:5rem}.trust h3{font-size:1.4rem;margin-bottom:.35rem}
@media(max-width:800px){.hero h1,.hero>div:nth-of-type(1){grid-column:1/13}.hero__pic{aspect-ratio:4/3}}
@media(max-width:560px){.grid{grid-template-columns:1fr 1fr;gap:1.5rem .75rem}.p__t{grid-template-columns:1fr}}
`,
  body: `
  <p class="ship">Free delivery in South Africa over R600</p>
  <header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz style="font-weight:700">Velwick Goods</a><nav aria-label="Demo site"><a href="#shop">Shop</a><a href="#how">Delivery and returns</a><button type="button" class="btn" data-cart-open>Cart <span class="n" data-cart-count>0</span></button></nav></div></header>
  <main id="main">
    <section class="w hero"><h1>Things made by someone.</h1><div><p>Small-batch homeware from South African makers. Made slowly, sent quickly.</p><a class="btn" href="#shop">Shop everything</a></div><div class="hero__pic">${img("ret-hero", "Stacks of glazed terracotta bowls and dishes", { hero: true, sizes: "100vw" })}</div></section>
    <section class="sec w" id="shop"><div class="bar"><h2>The shop</h2><div class="filters" data-filters=".p"><button type="button" value="" aria-pressed="true">Everything</button><button type="button" value="kitchen" aria-pressed="false">Kitchen</button><button type="button" value="home" aria-pressed="false">Home</button><button type="button" value="gift" aria-pressed="false">Gifts</button></div></div>
      <div class="grid">${P.map(([n, p, t, d, f]) => `<article class="p" data-tags="${t}"><div class="p__pic">${img(f, n, { sizes: "(max-width: 560px) 50vw, 25vw" })}</div><div class="p__t"><h3>${n}</h3><span class="num">${rand(p)}</span><p>${d}</p></div><button type="button" class="btn" data-add="${slug(n)}" data-n="${n}" data-p="${p}" data-t="Add to cart" aria-label="Add ${n} to cart">Add to cart</button></article>`).join("")}</div></section>
    <section class="w" id="how"><div class="trust"><div><h3>Delivery</h3><p>R80 anywhere in South Africa, 2 to 5 working days. Free over R600.</p></div><div><h3>Returns</h3><p>Changed your mind? Send it back within 14 days.</p></div><div><h3>Paying</h3><p>Card, instant EFT or SnapScan at checkout.</p></div></div></section>
    <p class="vh" aria-live="polite" data-cart-live></p>
  </main>
  <dialog class="cart" data-cart closedby="any" aria-labelledby="cart-t" data-free-over="600" data-fee="80" data-done="Order placed" data-lead="This is the order {biz} would receive:"><div class="cart__top"><h1 id="cart-t">Your cart</h1><button type="button" class="btn btn--line" data-cart-close>Close</button></div>
    <p data-cart-empty>Your cart is empty. The mug is a good place to start.</p>
    <div data-cart-full hidden><div><p data-cart-free></p><meter min="0" max="600" value="0" data-cart-meter aria-label="Progress to free delivery"></meter></div><ul data-cart-lines></ul><p class="sum"><span>Delivery</span><span class="num" data-cart-ship></span></p><p class="sum sum--t"><span>Total</span><span class="num" data-cart-total></span></p><button type="button" class="btn" data-cart-send>Check out</button></div></dialog>`,
};
