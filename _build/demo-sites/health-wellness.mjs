import { img, slots } from "./_shell.mjs";
const A = [["Neck and shoulders", "We'll look at how you sit, sleep and lift, and test your range of movement. Wear a vest or loose top.", [[100, 62]]], ["Back", "We'll check how you bend, twist and walk. Bring any scans or X-rays you already have.", [[100, 128]]], ["Arms and hands", "We'll test grip and movement from the elbow down. Tell us what work or sport you do.", [[52, 150], [148, 150]]], ["Hips and knees", "We'll watch you stand, step and squat as far as is comfortable. Bring shorts.", [[82, 262], [118, 262]]], ["Ankles and feet", "We'll look at how your foot lands. Bring the shoes you wear most.", [[80, 352], [120, 352]]]];
export default {
  biz: "Fynmoor Physio",
  fonts: "family=Lexend:wght@400;500;600",
  css: `
:root{--paper:#F1F8FA;--ink:#0E3440;--acc:#0B6374;--acc-ink:#fff;--soft:#426069;--fd:Lexend,sans-serif;--fb:Lexend,sans-serif;--r:18px}
body{font-size:1.03rem}h1,h2,h3{font-weight:500;letter-spacing:-.03em}
.hero{display:grid;grid-template-columns:1fr 1.05fr;gap:clamp(1.5rem,4vw,4rem);align-items:center;padding-block:clamp(1rem,3vw,2rem) clamp(3rem,7vw,6rem)}
.hero h1{font-size:clamp(2.7rem,6vw,5.4rem)}.hero p{font-size:1.15rem;margin-block:1.25rem 2rem;max-width:28rem}
.hero__pic{aspect-ratio:5/5.4;border-radius:200px 28px 200px 28px;overflow:hidden}
.sec h2{font-size:clamp(2rem,4.2vw,3.4rem)}
.map{background:#CFE9EE}.map__g{display:grid;grid-template-columns:minmax(12rem,17rem) 1fr 1.2fr;gap:clamp(1.5rem,4vw,4rem);align-items:center;margin-top:2rem}
.map svg{height:min(27rem,70vh);margin-inline:auto}.map circle{fill:#fff;stroke:#0B6374;stroke-width:3;cursor:pointer;transition:r .25s,fill .25s}.map circle.is-on{fill:#FF7A59;r:15}
.map .opts{display:grid;gap:.5rem}.map .opts .pick{display:block}
.ans{background:#fff;border-radius:28px;padding:clamp(1.5rem,3vw,2.5rem);display:grid;gap:1rem;justify-items:start}.ans h3{font-size:1.7rem}
.svc{display:grid;grid-template-columns:1fr 2fr;gap:2rem clamp(2rem,6vw,6rem)}.svc li{display:grid;grid-template-columns:1fr 1.6fr;gap:.25rem 2rem;padding-block:1.25rem;border-top:1px solid var(--line)}.svc h3{font-size:1.25rem}
.who{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:1rem;align-items:stretch}.who figure{border-radius:28px;overflow:hidden;min-height:16rem}.who article{background:#fff;border-radius:28px;padding:2rem}.who h3{font-size:1.4rem;margin-block:.25rem .75rem}.who article>p:first-child{color:#0B6374}
.appt{display:grid;grid-template-columns:1fr 1.5fr;gap:clamp(2rem,6vw,6rem)}.appt .f{background:#fff;border-radius:28px;padding:clamp(1.25rem,3vw,2.5rem);gap:1.75rem}
.now{border-left:0;background:#FFE1D8;border-radius:18px;padding:1.1rem 1.25rem;margin-top:1.5rem}
@media(max-width:900px){.hero,.svc,.appt,.who{grid-template-columns:minmax(0,1fr)}.map__g{grid-template-columns:8.5rem 1fr}.map .ans{grid-column:1/3}.map svg{height:auto;width:100%}.svc li{grid-template-columns:1fr}}
`,
  body: `
  <header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz style="font-weight:600">Fynmoor Physio</a><nav aria-label="Demo site"><a href="#where">Where does it hurt?</a><a href="#team">Our team</a><a class="btn" href="#appt">Book a visit</a></nav></div></header>
  <main id="main">
    <section class="w hero"><div><h1>Move a little easier.</h1><p>Physiotherapy that starts with listening. We find out what you want to get back to, then make a plan you can manage.</p><a class="btn" href="#appt">Book a visit</a></div><div class="hero__pic">${img("hea-hero", "Stretching both arms overhead in morning light", { hero: true })}</div></section>
    <section class="map sec" id="where"><div class="w" data-bodymap><h2>Where does it hurt?</h2><div class="map__g">
      <svg viewBox="0 0 200 380" aria-hidden="true"><g fill="none" stroke="#0B6374" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"><path d="M100 78v110M100 82 62 92 50 175M100 82l38 10 12 83M92 190 82 262 80 345M108 190l10 72 2 83"/><path d="M100 90v96" stroke-width="54"/></g><circle cx="100" cy="30" r="22" style="fill:#0B6374;stroke:none;cursor:default"/>${A.flatMap(([n, , c]) => c.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" data-spot-for="${n}"/>`)).join("")}</svg>
      <fieldset class="f" style="border:0;padding:0;margin:0"><legend class="vh">Area</legend><div class="opts">${A.map(([n, t]) => `<label class="pick"><input type="radio" name="area" value="${n}" data-text="${t}"><span>${n}</span></label>`).join("")}</div></fieldset>
      <div class="ans" aria-live="polite"><h3 data-area-title>Tap a spot</h3><p data-area-text>We'll tell you what happens at a first visit and what to bring.</p><a class="btn" href="#appt">Book a visit</a><p class="f__fine">This helps us prepare for you. It isn't a diagnosis.</p></div></div></div></section>
    <section class="sec w svc"><h2>What we do</h2><ul><li><h3>First assessment</h3><p>50 minutes to talk, test and plan.</p></li><li><h3>Sports injuries</h3><p>From the first week to your first game back.</p></li><li><h3>After an operation</h3><p>Rehab in step with your surgeon's instructions.</p></li><li><h3>Pregnancy and after</h3><p>Back, hips and pelvic floor.</p></li><li><h3>Home visits</h3><p>For patients who can't travel to us.</p></li></ul></section>
    <section class="w" id="team"><h2 style="font-size:clamp(2rem,4.2vw,3.4rem);margin-bottom:1.5rem">Our team</h2><div class="who"><figure>${img("hea-1", "Hands working on a lower back")}</figure><article><p>Physiotherapist</p><h3>L. Moodley</h3><p>Backs, necks and people who sit all day. Speaks English and Afrikaans.</p></article><article><p>Physiotherapist</p><h3>S. Khumalo</h3><p>Runners, footballers and new parents. Speaks English and isiZulu.</p></article></div></section>
    <section class="sec w appt" id="appt"><div><h2>Book a visit</h2><p style="margin-top:1rem">Reception confirms by WhatsApp during working hours. We'll check your medical aid details when we confirm.</p><p class="now">In an emergency, phone 10177 or go to your nearest hospital. Please don't use this form.</p></div>
      <form class="f" data-demo-form="Visit requested" data-lead="This is the request {biz} would receive:"><div><label for="appt-area">Area to look at</label><select id="appt-area" name="where" data-l="Area">${A.map(([n]) => `<option value="${n}">${n}</option>`).join("")}<option value="Something else">Something else</option></select></div>
        <fieldset><legend>Have you been here before?</legend><div class="picks"><label class="pick"><input type="radio" name="new" value="First visit" data-l="Patient" checked><span>First visit</span></label><label class="pick"><input type="radio" name="new" value="Coming back" data-l="Patient"><span>Coming back</span></label></div></fieldset>
        ${slots({ closed: "0,6", times: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00"] })}
        <div class="f__row"><div><label for="n">Your name</label><input id="n" name="name" required autocomplete="name" data-l="Name"></div><div><label for="t">WhatsApp number</label><input id="t" type="tel" name="tel" required autocomplete="tel" data-l="WhatsApp"></div></div>
        <div><label for="pay">How will you pay?</label><select id="pay" name="pay" data-l="Paying with"><option>Medical aid</option><option>Cash or card</option></select></div>
        <button class="btn" type="submit">Request this visit</button></form></section>
  </main>`,
};
