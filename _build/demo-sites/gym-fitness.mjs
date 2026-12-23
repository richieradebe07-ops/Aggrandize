import { img, rand } from "./_shell.mjs";
const T = [["05:30", "Barbell Basics", "strength", "Zanele", 60, "1,3,5"], ["05:30", "Engine Room", "cardio", "Dirk", 45, "2,4"], ["09:00", "Slow Flow", "mobility", "Aisha", 60, "1,3,5,6"], ["10:30", "Saturday Grinder", "cardio", "Everyone", 60, "6"], ["12:15", "Lunch Lift", "strength", "Dirk", 40, "1,2,3,4,5"], ["17:15", "Engine Room", "cardio", "Zanele", 45, "1,2,3,4,5"], ["18:15", "Bag Work", "boxing", "Sipho", 60, "1,3"], ["18:15", "Barbell Basics", "strength", "Zanele", 60, "2,4"], ["08:00", "Sunday Stretch", "mobility", "Aisha", 60, "0"]].sort((a, b) => a[0].localeCompare(b[0]));
const DAYS = [["1", "Mon"], ["2", "Tue"], ["3", "Wed"], ["4", "Thu"], ["5", "Fri"], ["6", "Sat"], ["0", "Sun"]];
export default {
  biz: "Thornback Strength",
  fonts: "family=Anton&family=Archivo:wght@400;600;700",
  css: `
:root{--paper:#fff;--ink:#0F0F10;--acc:#D3121F;--acc-ink:#fff;--soft:#55565a;--fd:Anton,sans-serif;--fb:Archivo,sans-serif;--r:0}
h1,h2,h3{text-transform:uppercase;letter-spacing:.005em}
.hero{background:#D3121F;color:#fff;--focus:#fff;position:relative;overflow:hidden}
.hero__g{display:grid;grid-template-columns:1fr 1fr;align-items:stretch}
.hero h1{font-size:clamp(4.2rem,13.2vw,13.5rem);line-height:.88;padding-block:clamp(1.5rem,3vw,2.5rem);grid-column:1/3}
.hero__pic{aspect-ratio:16/10}.hero__t{padding:clamp(1.5rem,4vw,3.5rem);background:#0F0F10;display:flex;flex-direction:column;justify-content:center;align-items:start;gap:1.5rem;font-size:1.2rem}
.sec h2{font-size:clamp(2.6rem,6.5vw,5.6rem);line-height:.95}
.ctl{display:flex;flex-wrap:wrap;gap:1rem 2rem;align-items:end;justify-content:space-between;margin-block:2rem 1rem}.ctl select{min-width:12rem}
.tt li{display:grid;grid-template-columns:7rem 1.4fr 1fr auto;gap:.25rem 1.5rem;align-items:center;border-top:3px solid;padding-block:1rem}
.tt b{font:400 2.4rem/1 Anton}.tt h3{font-size:1.7rem}
.mem{background:#0F0F10;color:#fff;--ink:#fff;--soft:#c1c2c6;--focus:#fff}
.mem__h{display:flex;flex-wrap:wrap;gap:1.5rem;justify-content:space-between;align-items:end;margin-bottom:2.5rem}
.plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:0}
.plans article{padding:2rem 1.75rem;border:1px solid #4a4b50;display:flex;flex-direction:column;gap:1rem;align-items:start;margin:-.5px}.plans article:nth-child(2){background:#D3121F;border-color:#D3121F;--acc:#fff;--acc-ink:#D3121F}
.plans h3{font-size:1.8rem}.plans strong{font:400 4rem/1 Anton}.plans .btn{margin-top:auto}.plans li{padding-block:.2rem}
.try{display:grid;grid-template-columns:1fr 1fr;gap:clamp(2rem,5vw,5rem);align-items:start}.try figure{aspect-ratio:4/3;overflow:hidden;margin-top:1.5rem}
@media(max-width:800px){.hero__g,.try{grid-template-columns:minmax(0,1fr)}.hero h1{grid-column:auto}.tt li{grid-template-columns:5.5rem 1fr}.tt p{grid-column:2}.tt .btn{grid-column:2;justify-self:start}.tt b{font-size:1.9rem;align-self:start}}
`,
  body: `
  <main id="main"><div class="hero"><header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz>Thornback Strength</a><nav aria-label="Demo site"><a href="#classes">Classes</a><a href="#join">Membership</a><a class="btn btn--line" style="color:#fff" href="#try">Free week</a></nav></div></header>
    <section class="w hero__g"><h1>Start weak.<br>Leave strong.</h1><div class="hero__pic">${img("gym-hero", "A long rack of steel dumbbells", { hero: true })}</div><div class="hero__t"><p>Proper coaching, small classes and nobody filming themselves. Your first week is free, and we'll show you every lift.</p><a class="btn" href="#try">Take my free week</a></div></section></div>
    <section class="sec w" id="classes"><h2>Pick a class</h2><div class="ctl f"><div class="filters" data-daybar aria-label="Day">${DAYS.map(([v, n]) => `<button type="button" value="${v}" aria-pressed="false">${n}</button>`).join("")}</div><div><label for="class-type">Type of class</label><select id="class-type"><option value="">All classes</option><option value="strength">Strength</option><option value="cardio">Cardio</option><option value="boxing">Boxing</option><option value="mobility">Mobility</option></select></div></div>
      <ul class="tt" data-timetable aria-live="polite">${T.map(([t, n, k, c, m, d]) => `<li data-d="${d}" data-type="${k}"><b class="num">${t}</b><h3>${n}</h3><p>${m} min with ${c}</p><button type="button" class="btn" data-spot="${n}" data-time="${t}" aria-label="Save my spot in ${n} at ${t}">Save my spot</button></li>`).join("")}</ul><p data-no-class hidden>No classes of that type on this day. Try another day.</p></section>
    <section class="mem sec" id="join"><div class="w"><div class="mem__h"><h2>Membership</h2><fieldset class="f" style="border:0;padding:0"><legend class="vh">Billing</legend><div class="picks"><label class="pick"><input type="radio" name="billing" value="month" checked><span>Pay monthly</span></label><label class="pick"><input type="radio" name="billing" value="year"><span>Pay yearly</span></label></div></fieldset></div>
      <div class="plans">${[["Off-peak", 299, ["Open gym 09:00 to 15:00", "Two classes a week"]], ["All in", 499, ["Open gym, all hours", "Every class", "A new programme every 8 weeks"]], ["Coached", 1150, ["Everything in All in", "One-on-one session each week", "Progress check every month"]]].map(([n, p, l]) => `<article><h3>${n}</h3><strong class="num" data-month="${p}">${rand(p)}</strong><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul><a class="btn" href="#try">Start with a free week</a></article>`).join("")}</div><p style="margin-top:1rem" data-bill-note aria-live="polite">Per month, cancel with 30 days' notice.</p></div></section>
    <section class="sec w try" id="try"><div><h2>Your free week</h2><p style="margin-top:1rem;font-size:1.15rem">No card details. Come in, meet a coach, train as much as you like for seven days.</p><figure>${img("gym-1", "Racked weights ready for a session")}</figure></div>
      <form class="f" data-demo-form="Free week claimed" data-lead="This is the new lead {biz} would receive:"><fieldset><legend>What do you want most?</legend><div class="picks">${["Get stronger", "Lose weight", "Move without pain", "Learn to box"].map((x, i) => `<label class="pick"><input type="radio" name="goal" value="${x}" data-l="Goal"${i ? "" : " checked"}><span>${x}</span></label>`).join("")}</div></fieldset><fieldset><legend>Have you trained before?</legend><div class="picks">${["Never", "A long time ago", "I train now"].map((x) => `<label class="pick"><input type="radio" name="exp" value="${x}" required data-l="Experience"><span>${x}</span></label>`).join("")}</div></fieldset><div><label for="n">Your name</label><input id="n" name="name" required autocomplete="name" data-l="Name"></div><div><label for="t">WhatsApp number</label><input id="t" type="tel" name="tel" required autocomplete="tel" data-l="WhatsApp"></div><div><label for="dt">First day</label><input id="dt" type="date" name="date" required data-l="First day"></div><button class="btn" type="submit">Claim my free week</button></form></section>
  </main>`,
};
