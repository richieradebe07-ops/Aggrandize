import { img } from "./_shell.mjs";
export default {
  biz: "Bricklark Builders",
  fonts: "family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;700",
  css: `
:root{--paper:#E3E4E1;--ink:#15191C;--acc:#FF6A13;--acc-ink:#15191C;--soft:#454b4f;--fd:"Barlow Condensed",sans-serif;--fb:Barlow,sans-serif;--r:0;--focus:#15191C}
h1,h2,h3{font-weight:700;line-height:.95}
.urgent{background:#FF6A13}.urgent div{display:flex;flex-wrap:wrap;gap:.25rem 1.5rem;align-items:center;justify-content:space-between;padding-block:.6rem;font-weight:700}.urgent a{padding-block:.5rem}
.hero{position:relative;color:#fff;background:#15191C}
.hero__pic{position:absolute;inset:0}.hero__pic img{object-position:50% 25%}.hero__pic::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgb(21 25 28/.92) 15%,rgb(21 25 28/.35) 75%)}
.hero .w{position:relative;padding-block:clamp(5rem,13vw,11rem);--focus:#fff}
.hero h1{font-size:clamp(3.6rem,10vw,9rem);max-width:9ch}
.hero p{font-size:1.25rem;max-width:32rem;margin-block:1.5rem 2rem}
.do{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));border-top:4px solid}
.do li{padding:1.5rem 1.5rem 2rem 0;border-bottom:1px solid var(--line)}
.do h3{font-size:2rem;margin-bottom:.5rem}
.sec h2{font-size:clamp(2.8rem,6vw,5rem);margin-bottom:2rem}
.est{background:#15191C;color:#fff;--focus:#FF6A13;--soft:#c3c8cb}
.est__g{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(2rem,5vw,5rem);align-items:start}
.est input[type=range]{width:100%;accent-color:#FF6A13;height:44px}
.est__out{border:4px solid #FF6A13;padding:clamp(1.5rem,3vw,2.5rem)}
.est__out strong{display:block;font:700 clamp(2.4rem,4.6vw,4rem)/1 "Barlow Condensed",sans-serif;margin-block:.5rem;font-variant-numeric:tabular-nums}
.est__out .f{margin-top:1.5rem}
.jobs{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:auto auto;gap:1rem}
.jobs button{border:0;padding:0;background:#15191C;color:#fff;text-align:left;display:grid;grid-template-rows:1fr auto;overflow:hidden}
.jobs button:first-child{grid-row:1/3}.jobs img{aspect-ratio:4/3}.jobs span{padding:.8rem 1rem;font-weight:500}
.how{display:grid;grid-template-columns:repeat(auto-fit,minmax(13rem,1fr));gap:2rem;counter-reset:s}.how li{counter-increment:s}.how li::before{content:counter(s);font:700 4rem/1 "Barlow Condensed";color:#B84300}
@media(max-width:860px){.est__g,.jobs{grid-template-columns:minmax(0,1fr)}.jobs button:first-child{grid-row:auto}}
`,
  body: `
  <div class="urgent"><div class="w"><span>Burst pipe or storm damage? We come out day and night.</span><a href="#quote">Emergency call-out</a></div></div>
  <header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz>Bricklark Builders</a><nav aria-label="Demo site"><a href="#do">What we do</a><a href="#jobs">Jobs</a><a class="btn" href="#quote">Get a price</a></nav></div></header>
  <main id="main">
    <section class="hero"><div class="hero__pic">${img("tra-hero", "Builder on scaffolding above a new timber roof edge", { hero: true, sizes: "100vw" })}</div><div class="w"><h1>Built once. Built right.</h1><p>Extensions, kitchens, roofs and paving. Written quotes, a start date you can plan around, and a site that's swept every evening.</p><a class="btn" href="#quote">Price my job in a minute</a></div></section>
    <section class="sec w" id="do"><h2>What we do</h2><ul class="do"><li><h3>Extensions</h3><p>Extra rooms, garden flats and garages, plans included.</p></li><li><h3>Kitchens and bathrooms</h3><p>Strip out, plumb, tile, fit. One team from start to finish.</p></li><li><h3>Roofing</h3><p>Leaks, re-roofs, gutters and waterproofing.</p></li><li><h3>Paving and walls</h3><p>Driveways, patios, boundary and retaining walls.</p></li></ul></section>
    <section class="est sec" id="quote"><div class="w"><h2>Price my job</h2><form class="est__g" data-estimate data-demo-form="Quote request sent" data-lead="This is the lead {biz} would receive, details included:">
      <div class="f"><div><label for="job">What needs doing?</label><select id="job" name="job" data-l="Job"><option data-base="25000" data-rate="8200" data-days=".9">Room extension</option><option data-base="30000" data-rate="6400" data-days="1">Kitchen</option><option data-base="18000" data-rate="7200" data-days="1.4">Bathroom</option><option data-base="8000" data-rate="780" data-days=".1">Roof</option><option data-base="4000" data-rate="420" data-days=".12">Paving</option></select></div>
        <div><label for="size">How big is it? <span data-size-out class="num"></span></label><input id="size" type="range" name="size" min="5" max="120" value="24" data-l="Size in m²"></div>
        <fieldset><legend>Finish</legend><div class="picks"><label class="pick"><input type="radio" name="finish" value="Simple" data-k=".85" data-l="Finish"><span>Simple</span></label><label class="pick"><input type="radio" name="finish" value="Standard" data-k="1" checked data-l="Finish"><span>Standard</span></label><label class="pick"><input type="radio" name="finish" value="High-end" data-k="1.4" data-l="Finish"><span>High-end</span></label></div></fieldset>
        <fieldset><legend>When?</legend><div class="picks"><label class="pick"><input type="radio" name="when" value="Emergency" data-l="When"><span>Emergency</span></label><label class="pick"><input type="radio" name="when" value="This month" data-l="When" checked><span>This month</span></label><label class="pick"><input type="radio" name="when" value="Just planning" data-l="When"><span>Just planning</span></label></div></fieldset></div>
      <div class="est__out"><p>Rough guide</p><strong data-est aria-live="polite"></strong><p data-est-days></p>
        <div class="f"><input type="hidden" name="guide" data-l="Guide price shown"><div><label for="n">Your name</label><input id="n" name="name" required autocomplete="name" data-l="Name"></div><div><label for="t">Phone number</label><input id="t" type="tel" name="tel" required autocomplete="tel" data-l="Phone"></div><div><label for="s">Suburb</label><input id="s" name="suburb" required autocomplete="address-level3" data-l="Suburb"></div><button class="btn" type="submit">Book a site visit</button><p class="f__fine">The guide uses example rates. On your site it would use yours.</p></div></div>
    </form></div></section>
    <section class="sec w" id="jobs"><h2>Recent jobs</h2><div class="jobs">${[["tra-1", "Fitted kitchen"], ["tra-2", "Guest bathroom"], ["tra-3", "Boundary wall, laid by hand"]].map(([f, a]) => `<button type="button" data-lb="/assets/demos/img/${f}.webp">${img(f, a)}<span>${a}</span></button>`).join("")}</div></section>
    <section class="sec w" style="padding-top:0"><h2>How it goes</h2><ol class="how"><li><h3>We visit</h3><p>We measure, look at access and ask what you want.</p></li><li><h3>You get it in writing</h3><p>Price, materials, start date and finish date.</p></li><li><h3>We build</h3><p>One foreman, and a photo update every Friday.</p></li><li><h3>We walk it together</h3><p>Nothing is finished until you've checked it.</p></li></ol></section>
  </main>`,
};
