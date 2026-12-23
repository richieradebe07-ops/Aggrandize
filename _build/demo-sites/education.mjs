import { img } from "./_shell.mjs";
const C = [["the Hatchlings", 12, 24, "1 to 2 years", "Naps on their own clock, songs, sand and lots of laps.", "#FFD84D"], ["the Fledglings", 24, 36, "2 to 3 years", "First friends, first paintings, potty training together.", "#FF9E7A"], ["the Wrens", 36, 54, "3 to 4½ years", "Stories, counting, cutting, gardening and big questions.", "#8FD19E"], ["the High Flyers", 54, 72, "4½ to 6 years", "Letters, numbers and confidence for Grade R and Grade 1.", "#B9A6F2"]];
const D = [["07:00", "Hello!", "Breakfast porridge and free play while everyone arrives."], ["08:30", "Morning ring", "Weather, birthdays, a song and what we're doing today."], ["09:00", "Making and finding out", "Paint, clay, blocks or a science tray, in small groups."], ["10:30", "Outside", "Climbing frame, sandpit, bikes and the vegetable patch."], ["12:00", "Lunch and a story", "A cooked lunch, then a book on the big cushion."], ["12:45", "Rest", "A nap for the little ones, quiet puzzles for the big ones."], ["14:30", "Afternoon play", "Dress-up, music and more outside until home time at 17:30."]];
export default {
  biz: "Pebblewren Preschool",
  fonts: "family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;800",
  css: `
:root{--paper:#fff;--ink:#17375E;--acc:#17375E;--acc-ink:#fff;--soft:#3f5a7c;--fd:"Baloo 2",sans-serif;--fb:Nunito,sans-serif;--r:99px}
h1,h2,h3{font-weight:800;line-height:1.02}
.sky{background:#BFE8F7;overflow:clip}
.hero{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(1.5rem,5vw,4rem);align-items:center;padding-block:clamp(1.5rem,4vw,3rem) clamp(4rem,9vw,8rem)}
.hero h1{font-size:clamp(3rem,7.6vw,6.6rem)}.hero p{font-size:1.3rem;margin-block:1rem 1.75rem;max-width:27rem}
.blob{aspect-ratio:1;border-radius:58% 42% 46% 54%/52% 56% 44% 48%;overflow:hidden;animation:bl 14s ease-in-out infinite alternate}
@keyframes bl{to{border-radius:44% 56% 57% 43%/58% 44% 56% 42%}}
.wave{display:block;width:100%;height:60px;margin-bottom:-1px}
.sec h2{font-size:clamp(2.4rem,5vw,4.2rem)}
.find{display:flex;flex-wrap:wrap;gap:1rem;align-items:end;margin-block:1.5rem 2rem}.find div{flex:0 1 17rem}.find output{flex:1 1 100%;font-weight:800;font-size:1.3rem;min-height:1.6em}
.cls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:1rem}
.cls article{background:var(--c);border-radius:32px;padding:2rem 1.5rem 2.25rem;transition:translate .35s,rotate .35s;border:5px solid transparent}
.cls article.is-match{border-color:#17375E;translate:0 -12px;rotate:-1.5deg}
.cls h3{font-size:1.9rem;margin-bottom:.25rem}.cls h3::first-letter{text-transform:uppercase}.cls b{display:block;margin-bottom:.6rem}
.dayx{background:#FFD84D}.dayx__g{display:grid;grid-template-columns:1fr 1fr;gap:clamp(2rem,5vw,5rem);align-items:center}
.dayx input{width:100%;height:48px;accent-color:#17375E;margin-top:1.5rem}.dayx label{display:block;margin-top:1rem;font-weight:800}
.stepx{background:#fff;border-radius:32px;padding:2rem;min-height:13.5rem}.stepx b{font:800 3.2rem/1 "Baloo 2"}.stepx h3{font-size:1.8rem}
.pic{border-radius:32px;overflow:hidden;aspect-ratio:4/3}
.enr{display:grid;grid-template-columns:1fr 1.3fr;gap:clamp(2rem,5vw,5rem)}.enr li{padding:.6rem 0 .6rem 2rem;position:relative}.enr li::before{content:"";position:absolute;left:0;top:1.05rem;width:1rem;height:1rem;border-radius:50%;background:#FF9E7A}
@media(max-width:820px){.hero,.dayx__g,.enr{grid-template-columns:minmax(0,1fr)}.blob{max-width:26rem}}
`,
  body: `
  <main id="main"><div class="sky"><header class="top w"><div class="top__in"><a class="top__name" href="#main" data-biz style="font-weight:800">Pebblewren Preschool</a><nav aria-label="Demo site"><a href="#classes">Classes</a><a href="#day">A day here</a><a class="btn" href="#visit">Come and visit</a></nav></div></header>
    <section class="w hero"><div><h1>Muddy knees, busy minds.</h1><p>A small preschool for children from 1 to 6, with a big garden and teachers who stay.</p><a class="btn" href="#visit">Come and visit</a></div><div class="blob">${img("edu-hero", "Coloured pencils in rainbow-striped pots", { hero: true })}</div></section>
    <svg class="wave" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" d="M0 30C150 0 300 0 450 30s300 30 450 0 200-30 300 0v30H0z"/></svg></div>
    <section class="sec w" id="classes" style="padding-top:2rem"><h2>Which class is ours?</h2><form class="f find" data-class-finder><div><label for="dob">Your child's birthday</label><input id="dob" type="date" name="dob" data-past required></div><button class="btn" type="submit">Find our class</button><output data-class-out aria-live="polite"></output></form>
      <div class="cls">${C.map(([n, a, b, l, t, c]) => `<article data-from="${a}" data-to="${b}" style="--c:${c}"><h3>${n}</h3><b>${l}</b><p>${t}</p></article>`).join("")}</div></section>
    <section class="dayx sec" id="day"><div class="w dayx__g"><div><h2>A day here</h2><label for="dayr">Slide through the day</label><input id="dayr" type="range" min="0" max="${D.length - 1}" value="0" data-day></div><div aria-live="polite">${D.map(([t, h, p]) => `<div class="stepx" data-day-step><b class="num">${t}</b><h3>${h}</h3><p>${p}</p></div>`).join("")}</div></div></section>
    <section class="sec w enr" id="visit"><div><h2>Come and visit</h2><p style="margin-block:1rem">Bring your child along. Mornings are best, when everyone's busy.</p><ul><li>Open 07:00 to 17:30, Monday to Friday</li><li>Gate locked, sign-in and sign-out every day</li><li>Meals cooked here, allergies on the fridge door</li></ul><div class="pic" style="margin-top:1.5rem">${img("edu-1", "Painted wooden building blocks")}</div></div>
      <form class="f" data-demo-form="Visit requested" data-lead="This is the enquiry {biz} would receive:"><div class="f__row"><div><label for="p">Your name</label><input id="p" name="parent" required autocomplete="name" data-l="Parent"></div><div><label for="t">Phone number</label><input id="t" type="tel" name="tel" required autocomplete="tel" data-l="Phone"></div></div>
        <div class="f__row"><div><label for="ag">Child's age</label><select id="ag" name="age" data-l="Child's age">${C.map(([, , , l]) => `<option>${l}</option>`).join("")}</select></div><div><label for="st">Start month</label><select id="st" name="start" data-l="Start"><option>As soon as possible</option><option>January</option><option>April</option><option>July</option><option>October</option></select></div></div>
        <div><label for="dt">A day that suits you</label><input id="dt" type="date" name="date" required data-l="Visit day"></div>
        <div><label for="nt">Anything we should know?</label><textarea id="nt" name="notes" data-l="Notes" placeholder="Allergies, routines, favourite dinosaur"></textarea></div>
        <button class="btn" type="submit">Ask for a visit</button></form></section>
  </main>`,
};
