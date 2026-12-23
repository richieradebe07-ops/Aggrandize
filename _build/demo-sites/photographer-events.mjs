import { img } from "./_shell.mjs";
const P = [["pho-1", "Rings on the morning", "wedding"], ["pho-2", "Hands and flowers", "wedding"], ["pho-3", "Lights go down", "event"], ["pho-4", "The table, before anyone sits", "event"], ["pho-5", "One wish, last light", "portrait"], ["pho-6", "Sparklers at the exit", "wedding"]];
export default {
  biz: "Saffronlight Studio",
  fonts: "family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Hanken+Grotesk:wght@400;500;600",
  css: `
:root{--paper:#121110;--ink:#F4EFE8;--acc:#F3A712;--acc-ink:#121110;--soft:#bdb5aa;--field:#1f1d1b;--field-ink:#F4EFE8;--fd:"Bodoni Moda",serif;--fb:"Hanken Grotesk",sans-serif;--r:0;--w:1500px}
body{color-scheme:dark}
.hero{position:relative;height:min(52rem,calc(100vh - 5rem));min-height:30rem;overflow:hidden}
.hero img{position:absolute;inset:0}.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 35%,rgb(18 17 16/.88))}
.hero h1{position:absolute;z-index:1;left:max(var(--pad),calc((100vw - var(--w))/2));right:var(--pad);bottom:clamp(1.5rem,4vw,3.5rem);font-size:clamp(3rem,10.5vw,10.5rem);line-height:.9;letter-spacing:-.03em}.hero h1 em{color:#F3A712}
.lead{display:flex;flex-wrap:wrap;gap:1.5rem 4rem;justify-content:space-between;align-items:center;padding-block:2.5rem}.lead p{max-width:36rem;font-size:1.2rem}
.bar{display:flex;flex-wrap:wrap;gap:1rem 2rem;justify-content:space-between;align-items:end;margin-bottom:1.5rem}.bar h2,.sec h2{font-size:clamp(2.4rem,6vw,5rem);letter-spacing:-.02em}
.wall{columns:3;column-gap:.75rem}.wall button{display:block;width:100%;border:0;background:none;padding:0;margin-bottom:.75rem;position:relative;break-inside:avoid;overflow:hidden}
.wall img{height:auto;transition:scale .7s}.wall button:hover img{scale:1.03}
.wall span{position:absolute;inset:auto 0 0;padding:2.5rem 1rem .8rem;text-align:left;font:italic 400 1.35rem/1.2 "Bodoni Moda";background:linear-gradient(transparent,rgb(18 17 16/.8))}
.pk{background:#F3A712;color:#121110;--ink:#121110;--acc:#121110;--acc-ink:#F3A712;--soft:#3b2b08;--field:#FFD98A;--field-ink:#121110;--focus:#121110;color-scheme:light}
.pk form{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(2rem,6vw,6rem);margin-top:2.5rem}
.pk input[type=range]{width:100%;height:44px;accent-color:#121110}
.pk strong{display:block;font:400 clamp(3.4rem,8vw,6.5rem)/1 "Bodoni Moda";font-variant-numeric:lining-nums tabular-nums}
.opt{display:grid;gap:.5rem}.opt .pick{display:block}.opt span{display:flex;justify-content:space-between;gap:1rem}
@media(max-width:900px){.wall{columns:2}.pk form{grid-template-columns:minmax(0,1fr)}}@media(max-width:520px){.wall{columns:1}}
`,
  body: `
  <header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz>Saffronlight Studio</a><nav aria-label="Demo site"><a href="#work">Work</a><a href="#price">Packages</a><a class="btn" href="#price">Check my date</a></nav></div></header>
  <main id="main">
    <section class="hero">${img("pho-hero", "Sparks and warm light against the dark", { hero: true, sizes: "100vw" })}<h1>The bit <em>between</em> the poses.</h1></section>
    <section class="w lead"><p>Weddings, events and portraits, photographed quietly. You get the day back the way it felt, in an online gallery you can share with everyone who was there.</p><a class="btn" href="#price">Build your package</a></section>
    <section class="w" id="work" style="padding-bottom:clamp(3.5rem,8vw,7rem)"><div class="bar"><h2>Work</h2><div class="filters" data-filters=".wall button"><button type="button" value="" aria-pressed="true">All</button><button type="button" value="wedding" aria-pressed="false">Weddings</button><button type="button" value="event" aria-pressed="false">Events</button><button type="button" value="portrait" aria-pressed="false">Portraits</button></div></div>
      <div class="wall">${P.map(([f, c, t]) => `<button type="button" data-tags="${t}" data-lb="/assets/demos/img/${f}.webp">${img(f, c, { sizes: "(max-width: 520px) 100vw, (max-width: 900px) 50vw, 33vw" })}<span>${c}</span></button>`).join("")}</div></section>
    <section class="pk sec" id="price"><div class="w"><h2>Build your package</h2><form class="f" data-package data-demo-form="Enquiry sent" data-lead="This is the enquiry {biz} would receive:">
      <div class="f"><div><label for="hrs">How long do you need me? <span data-hours-out class="num"></span></label><input id="hrs" type="range" name="hours" min="2" max="12" value="6" data-price="1500" data-l="Hours"></div>
        <fieldset><legend>Add to it</legend><div class="opt">${[["Second photographer", 3500], ["Drone photos", 1800], ["Printed album, 40 pages", 4200], ["Engagement shoot", 2500]].map(([n, p]) => `<label class="pick"><input type="checkbox" name="extra" value="${n}" data-price="${p}" data-l="Extras"><span>${n}<i class="num">R${p.toLocaleString("en-US")}</i></span></label>`).join("")}</div></fieldset>
        <p>Every package includes edited full-size photos, an online gallery and a sneak peek within 48 hours.</p></div>
      <div class="f"><div><p>Your package</p><strong data-pack-total aria-live="polite"></strong><input type="hidden" name="total" data-l="Package total"></div><div><label for="dt">Your date</label><input id="dt" type="date" name="date" required data-l="Date"></div><div><label for="n">Your name</label><input id="n" name="name" required autocomplete="name" data-l="Name"></div><div><label for="e">Email</label><input id="e" type="email" name="email" required autocomplete="email" data-l="Email"></div><button class="btn" type="submit">Ask if you're free</button></div>
    </form></div></section>
  </main>`,
};
