import { img, slots } from "./_shell.mjs";
const LAW = [["Property transfers", "Buying, selling, bonds and transfers."], ["Family law", "Divorce, maintenance and care of children."], ["Wills and estates", "Drafting a will, winding up an estate."], ["Labour disputes", "Dismissals, contracts and the CCMA."], ["Business contracts", "Agreements, leases and collections."], ["Road accidents and injury", "Claims after an accident."]];
const ACC = [["Tax returns", "Individuals, provisional taxpayers and companies."], ["Monthly bookkeeping", "Your books kept up to date, every month."], ["Payroll", "Payslips, UIF and PAYE."], ["Annual financial statements", "Prepared for your bank, SARS and CIPC."], ["Company registration", "New companies and annual returns."], ["VAT", "Registration and returns."]];
const guide = (id, q, opts) => `<div class="g f"><div><label for="g-${id}">${q}</label><select id="g-${id}" data-guide="${id}"><option value="">Choose the closest one</option>${opts.map(([t, a, b]) => `<option data-area="${a}" data-bring="${b}">${t}</option>`).join("")}</select></div>
  <div class="g__out" id="${id}" hidden aria-live="polite"><p>You need: <b data-g-area></b></p><p>Bring with you: <span data-g-bring></span></p><a href="#consult">Book a first meeting</a></div></div>`;
export default {
  biz: "Quillstone",
  fonts: "family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Public+Sans:wght@400;600",
  css: `
:root{--paper:#fff;--ink:#14213A;--acc:#14213A;--acc-ink:#fff;--soft:#4a566d;--fd:Newsreader,serif;--fb:"Public Sans",sans-serif;--r:2px;--w:1120px}
.top__in{border-bottom:1px solid}
.sw{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1rem;padding-block:1rem;font-size:.95rem}
.hero{padding-block:clamp(2.5rem,6vw,5rem) clamp(2.5rem,5vw,4rem);display:grid;grid-template-columns:1.5fr 1fr;gap:clamp(2rem,6vw,6rem);align-items:end}
.hero h1{font-size:clamp(2.8rem,6.4vw,5.6rem);letter-spacing:-.025em;line-height:1.02}
.hero p{font-size:1.15rem;margin-bottom:1.5rem}
.ph{height:clamp(14rem,34vw,27rem)}
.areas{display:grid;grid-template-columns:1fr 2fr;gap:2rem clamp(2rem,6vw,6rem)}
.sec h2{font-size:clamp(2rem,4vw,3.1rem);letter-spacing:-.015em}
.areas ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:0 3rem}
.areas li{border-top:1px solid;padding-block:1.1rem 1.75rem}.areas h3{font-size:1.45rem;margin-bottom:.35rem}.areas li p{color:var(--soft)}
.guide{background:#E8ECF3}.guide .w{display:grid;grid-template-columns:1fr 1.4fr;gap:2rem clamp(2rem,6vw,6rem)}
.g__out{background:#fff;padding:1.5rem;display:grid;gap:.75rem}.g__out b{font:500 1.4rem Newsreader}
.team{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:2.5rem;margin-top:2.5rem}
.team h3{font-size:1.5rem;border-top:3px solid #7A1F2B;padding-top:1rem}.team i{display:block;color:#7A1F2B;font-style:normal;margin-block:.25rem .6rem}
.con{background:#14213A;color:#fff;--ink:#fff;--soft:#c5cddd;--acc:#fff;--acc-ink:#14213A;--focus:#fff}
.con__g{display:grid;grid-template-columns:1fr 1.4fr;gap:2.5rem clamp(2rem,6vw,6rem)}.con__g>div p{margin-top:1rem;color:#c5cddd}
.con .f{gap:1.75rem}
@media(max-width:800px){.hero,.areas,.guide .w,.con__g{grid-template-columns:minmax(0,1fr)}}
`,
  body: `
  <header class="top w"><div class="top__in"><a class="top__name" href="#main"><span data-biz>Quillstone</span></a><nav aria-label="Demo site"><a href="#areas">What we do</a><a href="#team">Who you'll see</a><a class="btn" href="#consult">Book a meeting</a></nav></div>
    <fieldset class="sw f" data-modes style="border:0;margin:0"><legend class="vh">Show this demo as</legend><span>Show this demo as</span><label class="pick"><input type="radio" name="mode" value="law" checked><span>A law firm</span></label><label class="pick"><input type="radio" name="mode" value="acc"><span>An accounting practice</span></label></fieldset></header>
  <main id="main">
    <section class="w hero"><h1><span data-mode="law">Clear advice when it matters most.</span><span data-mode="acc">Your books in order, all year.</span></h1><div><p><span data-mode="law">We explain where you stand, what it will cost and what happens next, before you decide anything.</span><span data-mode="acc">We keep the numbers straight, meet the deadlines and tell you what they mean in plain language.</span></p><a class="btn" href="#consult">Book a first meeting</a></div></section>
    <div class="ph"><div data-mode="law" style="height:100%">${img("law-hero", "Tall wooden shelves of bound reference books", { hero: true, sizes: "100vw" })}</div><div data-mode="acc" style="height:100%">${img("law-1", "Pencil resting on a squared notebook", { sizes: "100vw" })}</div></div>
    <section class="sec w areas" id="areas"><h2>What we help with</h2><div>${[["law", LAW], ["acc", ACC]].map(([m, l]) => `<ul data-mode="${m}">${l.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ul>`).join("")}</div></section>
    <section class="sec guide"><div class="w"><h2>Not sure what you need?</h2><div>
      <div data-mode="law">${guide("gl", "What's happened?", [["I'm buying or selling a house", "Property transfers", "the offer to purchase, your ID and proof of address"], ["Someone in the family has died", "Wills and estates", "the death certificate, the will if there is one, and a list of what they owned"], ["I've been dismissed from work", "Labour disputes", "your contract, the dismissal letter and your last payslips. Come soon, because time limits are short"], ["I want to separate from my partner", "Family law", "your marriage certificate and a rough list of income, debts and assets"], ["Someone owes my business money", "Business contracts", "the agreement, invoices and any messages about payment"]])}</div>
      <div data-mode="acc">${guide("ga", "What's going on?", [["I got a letter from SARS", "Tax returns", "the letter, your tax number and your latest IRP5 or income statement"], ["I'm starting a company", "Company registration", "ID copies for each director and up to four possible names"], ["The bank wants financials", "Annual financial statements", "12 months of bank statements, a list of what you own and what you owe"], ["I'm hiring my first person", "Payroll", "the signed contract, their ID and tax number"], ["My receipts are in a shoebox", "Monthly bookkeeping", "the shoebox. Really. And your bank statements"]])}</div>
    </div></div></section>
    <section class="sec w" id="team"><h2>Who you'll see</h2><div class="team"><div><h3>N. Marlowe</h3><i><span data-mode="law">Director, property and estates</span><span data-mode="acc">Partner, tax</span></i><p>You'll meet the person who does your work, not a salesperson.</p></div><div><h3>T. Hadebe</h3><i><span data-mode="law">Senior associate, family and labour</span><span data-mode="acc">Partner, financial statements</span></i><p>Speaks English, isiZulu and isiXhosa.</p></div><div><h3>R. Pillay</h3><i><span data-mode="law">Associate, contracts</span><span data-mode="acc">Manager, bookkeeping and payroll</span></i><p>Answers email the same working day.</p></div></div></section>
    <section class="con sec" id="consult"><div class="w con__g"><div><h2>Book a first meeting</h2><p>45 minutes, in person or by video call. We'll confirm the fee in writing before you come.</p></div><form class="f" data-demo-form="Meeting requested" data-lead="This is the request {biz} would receive:">
      ${[["law", LAW, "gl"], ["acc", ACC, "ga"]].map(([m, l, id]) => `<div data-mode="${m}"><label for="matter-${id}">What is it about?</label><select id="matter-${id}" name="matter-${m}" data-l="About">${l.map(([a]) => `<option>${a}</option>`).join("")}</select></div>`).join("")}
      <fieldset><legend>How would you like to meet?</legend><div class="picks"><label class="pick"><input type="radio" name="how" value="At the office" data-l="Meet" checked><span>At the office</span></label><label class="pick"><input type="radio" name="how" value="Video call" data-l="Meet"><span>Video call</span></label></div></fieldset>
      ${slots({ closed: "0,6", times: ["09:00", "10:00", "11:30", "14:00", "15:30"] })}
      <div class="f__row"><div><label for="n">Your name</label><input id="n" name="name" required autocomplete="name" data-l="Name"></div><div><label for="e">Email</label><input id="e" type="email" name="email" required autocomplete="email" data-l="Email"></div></div>
      <button class="btn" type="submit">Request this meeting</button><p class="f__fine">Please don't send confidential details in this form. We'll talk about those when we meet.</p></form></div></section>
  </main>`,
};
