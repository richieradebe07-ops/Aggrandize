import { img, rand } from "./_shell.mjs";
const R = [["The Loft", 1650, 2, "King bed, bath under the window, its own stairs", "bnb-1"], ["Garden Room", 1350, 2, "Queen bed, private patio, shower for two", "bnb-2"], ["Family Cottage", 2400, 5, "Two bedrooms, kitchen, braai and a fireplace", "bnb-3"]];
export default {
  biz: "Mistfold House",
  fonts: "family=Young+Serif&family=Mulish:wght@400;600;700",
  css: `
:root{--paper:#E6EDEB;--ink:#17332F;--acc:#17332F;--acc-ink:#fff;--soft:#46605b;--fd:"Young Serif",serif;--fb:Mulish,sans-serif;--r:14px}
.hero{position:relative;color:#fff;min-height:min(46rem,calc(100vh - 6rem));display:grid;align-items:end}
.hero__pic{position:absolute;inset:0}.hero__pic::after{content:"";position:absolute;inset:0;background:linear-gradient(rgb(12 28 26/.55),rgb(12 28 26/.12) 40%,rgb(12 28 26/.72))}
.hero .top{position:absolute;inset:0 0 auto;margin-inline:auto;--focus:#fff}
.hero .top .btn{background:#fff;color:#17332F;border-color:#fff}
.hero__t{position:relative;padding-block:9rem 7rem}
.hero h1{font-size:clamp(2.9rem,7.4vw,6.8rem);max-width:12ch}
.stay{position:relative;z-index:2;margin-top:-4rem;background:#fff;border-radius:20px;padding:1.5rem;box-shadow:0 20px 50px rgb(23 51 47/.18)}
.stay .f>*{min-width:0}.stay .f{grid-template-columns:repeat(3,minmax(0,1fr)) auto;align-items:end}.stay output{display:block;margin-top:1rem;font-weight:600}
.intro{display:grid;grid-template-columns:1fr 1fr;gap:clamp(2rem,6vw,6rem);align-items:start}.intro h2,.sec h2{font-size:clamp(2rem,4.4vw,3.5rem)}
.intro p{font-size:1.15rem}
.rooms{display:grid;gap:1.25rem;margin-top:2.5rem}
.room{display:grid;grid-template-columns:1.3fr 1fr;background:#fff;border-radius:20px;overflow:hidden}
.room:nth-child(even)>:first-child{order:2}
.room__p{aspect-ratio:16/10}.room__t{padding:clamp(1.5rem,4vw,3rem);align-self:center}.room h3{font-size:2rem;margin-bottom:.5rem}.room__t p{margin-bottom:.75rem}
.room [data-room-total]{font-weight:700;font-size:1.2rem}.is-off .room__p{filter:grayscale(1);opacity:.55}.room button:disabled{opacity:.45;cursor:not-allowed}
.direct{background:#17332F;color:#fff;--focus:#fff}.direct .w{display:grid;grid-template-columns:1fr 1fr;gap:2rem clamp(2rem,6vw,6rem);align-items:center}
.direct li{padding-block:.9rem;border-top:1px solid #58756f}
.own{background:#F2C063;border-radius:20px;padding:clamp(1.5rem,4vw,2.5rem);display:grid;gap:.75rem}.own input{width:100%;height:44px;accent-color:#17332F}.own strong{font:400 2.6rem/1 "Young Serif"}
.near{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:1.5rem 3rem;margin-top:2rem}.near h3{font-size:1.35rem}
@media(max-width:800px){.stay{padding:1.1rem}.stay .f{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.8rem}.stay .f input{padding-inline:.5rem!important}.stay .f .btn{grid-column:1/3}.stay .f>div:nth-child(3){grid-column:1/3}.intro,.room,.direct .w{grid-template-columns:minmax(0,1fr)}.room:nth-child(even)>:first-child{order:0}}
`,
  body: `
  <main id="main">
    <section class="hero"><div class="hero__pic">${img("bnb-hero", "Green valley with a stream beneath the mountains", { hero: true, sizes: "100vw" })}</div>
      <header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz>Mistfold House</a><nav aria-label="Demo site"><a href="#rooms">Rooms</a><a href="#near">Nearby</a><a class="btn" href="#stay">Check dates</a></nav></div></header>
      <div class="w hero__t"><h1>Wake up above the mist.</h1></div></section>
    <section class="w stay" id="stay" aria-label="Check dates"><form class="f" data-stay><div><label for="a">Arrive</label><input id="a" type="date" name="arrive" required></div><div><label for="d">Leave</label><input id="d" type="date" name="depart" required></div><div><label for="g">Guests</label><select id="g" name="guests"><option>1</option><option selected>2</option><option>3</option><option>4</option><option>5</option></select></div><button class="btn" type="submit">Show rooms</button></form><output data-stay-out aria-live="polite"></output></section>
    <section class="sec w intro"><h2>Three rooms, one long table, no rush.</h2><p>A farmhouse in the hills with thick walls, good beds and breakfast until ten. Walk straight out of the gate and onto the trail, or stay put with a book. We'll light the fire at five.</p></section>
    <section class="w" id="rooms"><h2 style="font-size:clamp(2rem,4.4vw,3.5rem)">Rooms</h2><div class="rooms">${R.map(([n, p, s, d, f]) => `<article class="room" data-room="${p}" data-sleeps="${s}"><div class="room__p">${img(f, n)}</div><div class="room__t"><h3>${n}</h3><p>${d}. Sleeps ${s}.</p><p>From ${rand(p)} a night, breakfast included</p><p data-room-total></p><button type="button" class="btn">Request ${n}</button></div></article>`).join("")}</div></section>
    <section class="sec w" id="near"><h2>Nearby</h2><div class="near"><div><h3>On foot</h3><p>The ridge walk starts at our gate. Two hours, one waterfall.</p></div><div><h3>Ten minutes</h3><p>Farm stall, cheese maker and a pub with a fire.</p></div><div><h3>Half an hour</h3><p>Trout dams, horse trails and the reserve.</p></div></div></section>
    <section class="direct sec"><div class="w"><div><h2>Book with us directly</h2><ul style="margin-top:1.5rem"><li>The best rate, always. No booking-site markup.</li><li>Talk to the people who live here.</li><li>Change your dates up to 7 days before, free.</li></ul></div>
      <div class="own" style="color:#17332F;--focus:#17332F"><p><b>For the owner:</b> this is what direct bookings are worth.</p><label for="com">Nights booked through a booking site each month: <b data-com-n class="num"></b></label><input id="com" type="range" min="5" max="80" value="25" data-commission><p>At 15% commission and R1,450 a night, that costs you</p><strong class="num" aria-live="polite"><span data-com-out></span> a month</strong><p style="font-size:.9rem">15% is an example. Check your own agreement.</p></div></div></section>
  </main>`,
};
