import { img, rand, slots } from "./_shell.mjs";
const SV = [["Minor service", 1450, "Oil, filter, 40-point check"], ["Major service", 2900, "Everything in minor, plus plugs, air and fuel filters"], ["Brake pads, front", 1200, "Pads fitted, discs measured"], ["Clutch replacement", 5800, "Kit and labour, most hatchbacks"], ["Diagnostics", 550, "Scan, road test, written report"], ["Pre-roadworthy check", 480, "Find the problems before the test does"]];
export default {
  biz: "Gearwick Motors",
  fonts: "family=Saira+Condensed:wght@500;700;800&family=Saira:wght@400;500;600",
  css: `
:root{--paper:#F2F5F4;--ink:#0C2A33;--acc:#0B5CAD;--acc-ink:#fff;--soft:#45606a;--fd:"Saira Condensed",sans-serif;--fb:Saira,sans-serif;--r:8px}
h1,h2,h3{font-weight:800}
.plate{display:inline-block;background:#fff;border:3px solid #0B5CAD;color:#0B5CAD;border-radius:8px;font:800 1.5rem/1 "Saira Condensed";padding:.45rem .9rem;letter-spacing:.04em;text-decoration:none}
.hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:0;align-items:stretch;background:#0C2A33;color:#fff;--focus:#fff}
.hero__txt{padding:clamp(3rem,8vw,8rem) var(--pad) clamp(3rem,8vw,8rem) max(var(--pad),calc((100vw - var(--w))/2));align-self:center}
.hero h1{font-size:clamp(3.2rem,7.6vw,7rem);line-height:.95;max-width:8ch}
.hero p{font-size:1.2rem;max-width:30rem;margin-block:1.25rem 2rem}
.hero__pic{min-height:20rem}
.sec h2{font-size:clamp(2.4rem,5vw,4rem)}
.pr{margin-top:2rem}.pr li{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,2fr) auto;gap:.25rem 2rem;align-items:baseline;padding-block:1.1rem;border-top:2px solid var(--ink)}
.pr h3{font-size:1.6rem}.pr .num{font:800 1.7rem/1 "Saira Condensed"}
.due{background:#0B5CAD;color:#fff;--focus:#fff}.due__g{display:grid;grid-template-columns:1fr 1.4fr;gap:clamp(2rem,5vw,5rem);align-items:center}
.due output{display:block;font:700 1.6rem/1.2 "Saira Condensed";margin-top:1.25rem;min-height:2.4em}
.due .btn{background:#fff;color:#0B5CAD;border-color:#fff}
.bk{display:grid;grid-template-columns:1.4fr 1fr;gap:clamp(2rem,5vw,5rem);align-items:start}.bk .f{margin-top:2rem;gap:1.75rem}
.bk figure{border-radius:8px;overflow:hidden;aspect-ratio:3/4}
.info{display:grid;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr));gap:2rem;border-top:2px solid;padding-block:2.5rem 4rem}.info h3{font-size:1.5rem;margin-bottom:.4rem}
@media(max-width:860px){.hero,.due__g,.bk{grid-template-columns:minmax(0,1fr)}.pr li{grid-template-columns:1fr auto}.pr p{grid-row:2;grid-column:1/3}}
`,
  body: `
  <header class="top w"><div class="top__in"><a class="plate" href="#main" data-biz>Gearwick Motors</a><nav aria-label="Demo site"><a href="#prices">Prices</a><a href="#due">Is my service due?</a><a class="btn" href="#book">Book my car in</a></nav></div></header>
  <main id="main">
    <section class="hero"><div class="hero__txt"><h1>We show you the old part.</h1><p>Servicing and repairs with the price agreed before a spanner comes out. If we find something else, we send a photo and wait for your yes.</p><a class="btn" href="#book">Book my car in</a></div><div class="hero__pic">${img("aut-hero", "Hands testing a car battery under the bonnet", { hero: true })}</div></section>
    <section class="sec w" id="prices"><h2>What it costs</h2><ul class="pr">${SV.map(([n, p, d]) => `<li><h3>${n}</h3><p>${d}</p><span class="num">from ${rand(p)}</span></li>`).join("")}</ul></section>
    <section class="due sec" id="due"><div class="w due__g"><div><h2>Is my service due?</h2><p style="margin-top:1rem">Read the numbers off your dashboard and the sticker on your windscreen.</p></div>
      <form class="f" data-service-due><div class="f__row"><div><label for="km">Reading now (km)</label><input id="km" name="km" inputmode="numeric" pattern="[0-9]{1,6}" title="Numbers only, for example 84200" required placeholder="84200"></div><div><label for="last">At last service (km)</label><input id="last" name="last" inputmode="numeric" pattern="[0-9]{1,6}" title="Numbers only, for example 71000" required placeholder="71000"></div><div><label for="every">Service every</label><select id="every" name="every"><option value="10000">10 000 km</option><option value="15000" selected>15 000 km</option><option value="20000">20 000 km</option></select></div></div><div><button class="btn" type="submit">Check</button><output data-due aria-live="polite"></output></div></form></div></section>
    <section class="sec w bk" id="book"><div><h2>Book my car in</h2><form class="f" data-demo-form="Car booked in" data-lead="This is the job card {biz} would receive before the car arrives:">
      <div class="f__row"><div><label for="mk">Make</label><input id="mk" name="make" list="makes" required data-l="Make" placeholder="Toyota"><datalist id="makes"><option>Toyota<option>Volkswagen<option>Ford<option>Suzuki<option>Hyundai<option>Isuzu<option>Nissan<option>Kia<option>Renault<option>Haval</datalist></div><div><label for="md">Model</label><input id="md" name="model" required data-l="Model" placeholder="Corolla Quest"></div><div><label for="yr">Year</label><input id="yr" name="year" inputmode="numeric" pattern="(19|20)[0-9]{2}" title="Four digits, for example 2018" required data-l="Year" placeholder="2018"></div></div>
      <div><label for="sv">What does it need?</label><select id="sv" name="service" data-l="Job">${SV.map(([n]) => `<option>${n}</option>`).join("")}<option>Something's wrong, not sure what</option></select></div>
      <div><label for="nt">Anything we should know?</label><textarea id="nt" name="notes" data-l="Notes" placeholder="It squeals when I brake downhill"></textarea></div>
      ${slots({ closed: "0,6", times: ["07:30", "08:30", "09:30", "11:00", "13:30"], label: "Drop-off day and time" })}
      <div class="f__row"><div><label for="n">Your name</label><input id="n" name="name" required autocomplete="name" data-l="Name"></div><div><label for="t">Phone number</label><input id="t" type="tel" name="tel" required autocomplete="tel" data-l="Phone"></div></div>
      <button class="btn" type="submit">Book my car in</button></form></div><figure>${img("aut-1", "Mechanic fitting brakes at the front wheel")}</figure></section>
    <section class="w info"><div><h3>Workshop hours</h3><p>Monday to Friday 07:30 to 17:00<br>Saturday 08:00 to 12:00, collections only</p></div><div><h3>After hours</h3><p>Drop your key in the night box and we'll phone you at 07:30.</p></div><div><h3>Makes we work on</h3><p>All common petrol and diesel cars and bakkies. Ask first about hybrids.</p></div></section>
  </main>`,
};
