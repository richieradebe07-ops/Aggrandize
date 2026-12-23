import { img } from "./_shell.mjs";
const EV = [["Soup kitchen cook-up", 4, 0, "serve", "15:00, church kitchen", "Peel, stir, pack. Aprons are here."], ["Youth night", 5, 0, "youth", "18:30, the hall", "Games, food and a short talk. Grades 8 to 12."], ["Garden Saturday", 6, 0, "serve family", "08:00, back garden", "We're planting spinach for the food parcels."], ["Family picnic", 0, 1, "family", "12:00, the park", "Straight after the service. Bring a dish to share."], ["Choir practice", 3, 0, "music", "18:00, the chapel", "No audition. Just come and sing."], ["Homework club", 2, 0, "youth serve", "14:30, the hall", "Tutors needed for maths and English."]];
export default {
  biz: "Kindlebrook Community Church",
  fonts: "family=DM+Serif+Display&family=DM+Sans:wght@400;500;700",
  css: `
:root{--paper:#FBEFE6;--ink:#2E1335;--acc:#5B2369;--acc-ink:#fff;--soft:#624a68;--fd:"DM Serif Display",serif;--fb:"DM Sans",sans-serif;--r:12px}
.hero{background:#5B2369;color:#fff;--focus:#fff}
.hero .top .btn,.hero .btn{background:#FFB454;color:#2E1335;border-color:#FFB454}
.hero__g{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(1.5rem,4vw,4rem);padding-block:clamp(2rem,5vw,4rem) 0;align-items:end}
.hero h1{font-size:clamp(3.2rem,8vw,7.4rem);line-height:.96}
.hero__g>div:first-child{padding-bottom:clamp(2rem,5vw,5rem)}
.hero p{font-size:1.2rem;margin-block:1.25rem 1.75rem;max-width:30rem}
.arch{border-radius:50% 50% 0 0/38% 38% 0 0;overflow:hidden;aspect-ratio:4/5}
.next{background:#FFB454}.next .w{display:flex;flex-wrap:wrap;gap:.5rem 3rem;align-items:baseline;padding-block:1.5rem}.next strong{font:400 clamp(1.6rem,3.4vw,2.6rem)/1.1 "DM Serif Display";font-variant-numeric:tabular-nums}
.sec h2{font-size:clamp(2.3rem,5vw,4rem)}
.sun{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:2rem 3rem;margin-top:2rem}.sun h3{font-size:1.6rem;margin-bottom:.4rem}
.ev{background:#fff}.ev .filters{margin-block:1.5rem}
.ev li{display:grid;grid-template-columns:5rem 1fr auto;gap:.5rem 1.75rem;align-items:center;padding-block:1.25rem;border-top:1px solid var(--line)}
.ev li>span{text-align:center;line-height:1.2;color:#5B2369}.ev li>span b{display:block;font:400 2.6rem/1 "DM Serif Display"}
.ev h3{font-size:1.5rem}
.help{display:grid;grid-template-columns:1fr 1.2fr;gap:clamp(2rem,6vw,6rem);align-items:start}.help figure{border-radius:12px;overflow:hidden;aspect-ratio:4/3;margin-top:1.5rem}
.news{background:#2E1335;color:#fff;--focus:#FFB454;--soft:#d9c9de}.news .w{display:grid;grid-template-columns:1fr 1fr;gap:2rem;align-items:center;padding-block:3rem}.news form{display:flex;flex-wrap:wrap;gap:.75rem;align-items:end}.news form div{flex:1 1 14rem}.news .btn{background:#FFB454;color:#2E1335;border-color:#FFB454}
@media(max-width:800px){.hero__g,.help,.news .w{grid-template-columns:minmax(0,1fr)}.hero__g>div:first-child{padding-bottom:0}.ev li{grid-template-columns:4rem 1fr}.ev li .btn{grid-column:2;justify-self:start}}
`,
  body: `
  <main id="main"><div class="hero"><header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz>Kindlebrook Community Church</a><nav aria-label="Demo site"><a href="#sunday">Sundays</a><a href="#events">What's on</a><a class="btn" href="#help">Lend a hand</a></nav></div></header>
    <section class="w hero__g"><div><h1>Come as you are. Stay for tea.</h1><p>A church and community centre for the whole neighbourhood, whether you've been coming for years or have never been inside.</p><a class="btn" href="#sunday">Plan your first visit</a></div><div class="arch">${img("chu-hero", "Wooden pews and a high timber roof inside the church", { hero: true })}</div></section></div>
    <section class="next"><div class="w"><span>Next Sunday service starts in</span><strong data-countdown></strong><span>Sunday at 09:00</span></div></section>
    <section class="sec w" id="sunday"><h2>Your first Sunday</h2><div class="sun"><div><h3>When you arrive</h3><p>Park on the grass. Someone at the door will say hello and show you where to sit.</p></div><div><h3>The service</h3><p>About 75 minutes, with singing in English, isiZulu and Sesotho. Wear what you like.</p></div><div><h3>Your children</h3><p>They start with us, then go to their own classes. You collect them from the same door.</p></div><div><h3>Afterwards</h3><p>Tea, coffee and somebody's baking in the hall.</p></div></div></section>
    <section class="ev sec" id="events"><div class="w"><h2>What's on</h2><div class="filters" data-filters=".ev li"><button type="button" value="" aria-pressed="true">Everything</button><button type="button" value="family" aria-pressed="false">Families</button><button type="button" value="youth" aria-pressed="false">Youth</button><button type="button" value="serve" aria-pressed="false">Helping out</button><button type="button" value="music" aria-pressed="false">Music</button></div>
      <ul>${EV.map(([n, wd, wk, t, w, d]) => `<li data-tags="${t}"><span data-in-days="${wk}" data-weekday="${wd}"></span><div><h3>${n}</h3><p>${w}. ${d}</p></div><button type="button" class="btn btn--line" data-rsvp="${n}">I'm coming</button></li>`).join("")}</ul></div></section>
    <section class="sec w help" id="help"><div><h2>Lend a hand</h2><p style="margin-top:1rem">Two hours a month makes a difference. Tell us what you enjoy and we'll find the right spot.</p><figure>${img("chu-1", "Crates of fresh cabbages, onions and carrots")}</figure></div>
      <form class="f" data-demo-form="Thank you for offering" data-lead="This is the volunteer sign-up {biz} would receive:"><fieldset><legend>I'd like to help with</legend><div class="picks">${["Cooking", "Garden", "Tutoring", "Music", "Lifts for elderly members", "Sound and screens"].map((x) => `<label class="pick"><input type="checkbox" name="do" value="${x}" data-l="Helping with"><span>${x}</span></label>`).join("")}</div></fieldset><fieldset><legend>I'm free</legend><div class="picks">${["Weekdays", "Evenings", "Saturdays", "Sundays"].map((x) => `<label class="pick"><input type="checkbox" name="free" value="${x}" data-l="Free on"><span>${x}</span></label>`).join("")}</div></fieldset><div class="f__row"><div><label for="n">Your name</label><input id="n" name="name" required autocomplete="name" data-l="Name"></div><div><label for="t">Phone number</label><input id="t" type="tel" name="tel" required autocomplete="tel" data-l="Phone"></div></div><button class="btn" type="submit">Count me in</button></form></section>
    <section class="news"><div class="w"><h2 style="font-size:2.2rem">One email a week. What's on, who needs help.</h2><form class="f" data-demo-form="You're on the list" data-lead="{biz} would get this new subscriber:"><div><label for="e">Email</label><input id="e" type="email" name="email" required autocomplete="email" data-l="Email"></div><button class="btn" type="submit">Sign me up</button></form></div></section>
  </main>`,
};
