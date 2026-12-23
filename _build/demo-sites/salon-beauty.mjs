import { img, rand, slots } from "./_shell.mjs";
const S = [
  ["Hair", [["Wash, cut and blow-dry", 60, 380], ["Knotless braids, medium", 240, 950], ["Silk press", 90, 520], ["Colour and gloss", 120, 890]]],
  ["Nails", [["Gel manicure", 60, 280], ["Full set, sculpted", 105, 450], ["Pedicure", 60, 320]]],
  ["Face", [["Brow shape and tint", 30, 180], ["Occasion make-up", 75, 650], ["Lash lift", 60, 420]]],
];
const time = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`);
export default {
  biz: "Fernveil Studio",
  fonts: "family=Gloock&family=Instrument+Sans:wght@400;500;600",
  css: `
:root{--paper:#F3DDE9;--ink:#360A2C;--acc:#360A2C;--acc-ink:#FFF3FA;--soft:#673a5b;--fd:Gloock,serif;--fb:"Instrument Sans",sans-serif;--r:6px}
.hero{display:grid;grid-template-columns:1fr 1fr;min-height:min(44rem,calc(100vh - 8rem))}
.hero__txt{padding:clamp(2rem,6vw,6rem) var(--pad) clamp(2rem,6vw,6rem) max(var(--pad),calc((100vw - var(--w))/2));align-self:center}
.hero h1{font-size:clamp(3rem,6.6vw,6.4rem);letter-spacing:-.02em}
.hero p{font-size:1.2rem;margin-block:1.5rem 2rem;max-width:26rem}
.hero__pic{min-height:22rem}
.list{background:#360A2C;color:#F9E8F2;--focus:#F3DDE9}
.list h2,.book h2,.work h2{font-size:clamp(2.3rem,5vw,4.2rem)}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:2.5rem 4rem;margin-top:2.5rem}
.cols h3{font-size:1.7rem;color:#F0A6CB;margin-bottom:.75rem}
.cols li{display:grid;grid-template-columns:1fr auto;padding-block:.8rem;border-top:1px solid #7a4a6d}.cols small{color:#dcb6cd;font-size:.95rem}.cols .num{grid-row:1/3;grid-column:2;align-self:center;font-size:1.2rem}
.work__g{display:grid;grid-template-columns:repeat(4,1fr);gap:.75rem;margin-top:2rem}
.work__g button{border:0;padding:0;background:none;aspect-ratio:3/4;overflow:hidden}.work__g button:nth-child(even){margin-top:3rem}
.work__g img{transition:scale .5s}.work__g button:hover img{scale:1.04}
.book{background:#fff;--paper:#fff}
.book__g{display:grid;grid-template-columns:1fr 1.5fr;gap:clamp(2rem,6vw,6rem)}
.book__g>div p{margin-top:1rem;max-width:24rem}
.book .f{gap:2rem}
.book .pick--row{display:block}.pick--row span{display:flex;justify-content:space-between;gap:1rem}
.svc{display:grid;gap:.4rem}
.visit{display:flex;flex-wrap:wrap;gap:1rem 4rem;padding-block:2.5rem}
@media(max-width:860px){.hero,.book__g{grid-template-columns:minmax(0,1fr)}.hero__pic{order:-1;max-height:60vh}.work__g{grid-template-columns:1fr 1fr}}
`,
  body: `
  <header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz>Fernveil Studio</a><nav aria-label="Demo site"><a href="#prices">Prices</a><a href="#work">Our work</a><a class="btn" href="#book">Book a chair</a></nav></div></header>
  <main id="main">
    <section class="hero"><div class="hero__txt"><h1>Walk out feeling like yourself.</h1><p>Hair, nails and face in one calm room. Choose your treatment, choose your person, and your time is held.</p><a class="btn" href="#book">Book a chair</a></div><div class="hero__pic">${img("sal-hero", "Hands pinning a braided updo in place", { hero: true })}</div></section>
    <section class="list sec" id="prices"><div class="w"><h2>Every price, up front</h2><div class="cols">${S.map(([c, items]) => `<div><h3>${c}</h3><ul>${items.map(([n, m, p]) => `<li><b>${n}</b><small>${time(m)}</small><span class="num">${rand(p)}</span></li>`).join("")}</ul></div>`).join("")}</div></div></section>
    <section class="work sec w" id="work"><h2>From the chair</h2><div class="work__g">${[["sal-1", "Sleek bun with a hair stick"], ["sal-2", "Pick your colour"], ["sal-3", "Make-up brushes"], ["sal-4", "Soft pinned updo"]].map(([f, a]) => `<button type="button" data-lb="/assets/demos/img/${f}.webp">${img(f, a, { sizes: "(max-width: 860px) 50vw, 25vw" })}</button>`).join("")}</div></section>
    <section class="book sec" id="book"><div class="w book__g"><div><h2>Book a chair</h2><p>No phone calls and no waiting for a reply. You'll get a reminder the day before, and you can move your booking up to 24 hours ahead.</p></div>
      <form class="f" data-demo-form="You're booked in" data-lead="This is the booking {biz} would receive:">
        <fieldset><legend>What are you coming in for?</legend><div class="svc">${S.flatMap(([, i]) => i).slice(0, 7).map(([n, m, p]) => `<label class="pick pick--row"><input type="radio" name="service" required value="${n}" data-l="Treatment"><span><b>${n}</b> <i class="num">${rand(p)}, ${time(m)}</i></span></label>`).join("")}</div></fieldset>
        <fieldset><legend>With whom?</legend><div class="picks">${["Anyone free", "Naledi", "Carmen", "Thuli"].map((n, i) => `<label class="pick"><input type="radio" name="who" value="${n}" data-l="With"${i ? "" : " checked"}><span>${n}</span></label>`).join("")}</div></fieldset>
        ${slots({ closed: "0,1", times: ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30"] })}
        <div class="f__row"><div><label for="n">Your name</label><input id="n" name="name" required autocomplete="name" data-l="Name"></div><div><label for="t">WhatsApp number</label><input id="t" name="tel" type="tel" required autocomplete="tel" data-l="WhatsApp"></div></div>
        <button class="btn" type="submit">Confirm my booking</button>
      </form></div></section>
    <section class="w visit"><p><b>Tuesday to Friday</b><br>09:00 to 18:00</p><p><b>Saturday</b><br>08:00 to 16:00</p><p><b>Where</b><br>4 Example Road, your suburb</p></section>
  </main>`,
};
