/* The Hurdle Desk: FINAN IV Unit 11 (the cost of capital). Config for lib/coursedev/desk-engine.
   Names swept for reuse (case_reuse.py --course "FINAN IV"): Halfmoon Dumplings, Imogen Takeda (2026-11-04) and Saltbox Grill
   (2026-11-12), all clean.
   Version 3 (2026-11-12), rebuilt to the Unit 9 pattern (process/standards/interactive-assignments.md rules 25 to 39;
   u11/TEACHING-MAP.md; design/scope-2026-11-11.md):
   - The reading teaches; the desk has no walkthrough of its own (rule 32).
   - Two calculations, each as a faded step then the student's own: the hurdle rate in dollars (food trucks) and a company's
     hurdle rate with the owners' stake at today's share price (Saltbox Grill, then Halfmoon). Every task states the problem
     first, then shows a worked example drawn as the SAME table the student fills (h.ladder), with different numbers.
   - Cut from the desk: the walkthrough, the riskier-project task (delivery app), the "the loan is not the rate" check, the
     "who expects more" check, Vail Resorts and Chipotle (the reading covers Chipotle).
   The previous version is in v2-archive/. seedVersion 3 and version 3: progress and receipts from v2 do not carry over.
   2026-11-18 (Audrey's review, CLO-4): wording only. The hurdle rate is named the WACC in titles, prompts, labels, checks and
   the note; cost of debt, cost of equity and market value of equity are named where they appear. Steps and answer logic are
   unchanged, so version 3 stays. The 11-12 config is in v3-archive/config.v-2026-11-18.js.
   Version 4 (2026-12-07, the SME review, call A; design/ALEX-REVIEW-BRIEF-2026-12-07.md): the interest tax saving goes into the
   WACC, as the reading now teaches it. Every task carries a tax rate, and the lenders' line is "dollars a year, after the tax
   saving" = debt × loan rate × (1 − tax rate). New slips diagnosed: the tax saving left out, the saving itself typed in place of
   the after-tax dollars, the plain average of the after-tax rates. The exam-style question gains a 25% tax rate (8.4%). W11-2: in
   every student table the WACC line reads "total dollars a year ÷ ...", so the total blank can no longer be read off the line
   below it. version and seedVersion 4: v3 progress and receipts do not carry over. The v3 config is config.v-2026-12-07.js. */
(function (root) {
  'use strict';
  const QUIZ = [
    { title: 'Quick check: the owners’ stake',
      q: 'A company’s balance sheet says its owners’ equity is $30 million. Its shares are worth $120 million at today’s share price. Which number belongs in the owners’ stake line of the WACC table?',
      options: ['$120 million, what the shares are worth today', '$30 million, the balance sheet number', '$75 million, the average of the two', 'Neither. Use the number of shares'],
      answer: 0,
      why: ['Right. The owners could sell their shares today for $120 million and invest that money somewhere else. That is the money they leave in the company, its market value of equity, so it is the amount they expect a return on.',
        'The balance sheet number mostly records what owners paid in years ago. The owners could sell today for $120 million, so that is the money they leave in the company.',
        'Averaging two different measures gives a number nobody could sell for. Use what the shares are worth today.',
        'A share count is not an amount of money. Multiply the shares by today’s price to get the owners’ stake.'] },
    { title: 'Exam-style question',
      q: 'A company owes its lenders $40 million at 6% a year, and its tax rate is 25%. Its shares are worth $60 million at today’s price, and its owners expect 11% a year. What hurdle rate should it use for a new project as risky as its current business?',
      options: ['8.4%', '9.0%', '7.75%', '11.0%'],
      answer: 0,
      why: ['Right. Lenders cost $40 million × 6% × (1 − 0.25) = $1.8 million a year after the tax saving, and owners expect $60 million × 11% = $6.6 million. That is $8.4 million on $100 million, a WACC of 8.4%, and that is the hurdle rate. Exam questions look like this one.',
        '9.0% leaves out the tax saving. Interest lowers the tax bill, so lenders cost $40 million × 6% × (1 − 0.25) = $1.8 million a year, not $2.4 million. Then ($1.8 million + $6.6 million) ÷ $100 million = 8.4%.',
        '7.75% is the plain average of the lenders’ 4.5% after the tax saving and the owners’ 11%. The owners put in more money, so their 11% counts for more. Work in dollars: ($1.8 million + $6.6 million) ÷ $100 million = 8.4%.',
        '11.0% is what the owners alone expect. The lenders put in $40 million at a lower rate, so the WACC for the whole company is lower: 8.4%.'] },
  ];

  const STEPS = [
    { id: 'tr1', label: 'The first truck', kind: 'task' },
    { id: 'tr2', label: 'A friend’s truck', kind: 'task' },
    { id: 'co1', label: 'A rival chain', kind: 'task' },
    { id: 'q1', label: 'Quick check', kind: 'check', quiz: 0 },
    { id: 'co2', label: 'Halfmoon', kind: 'task' },
    { id: 'q2', label: 'Exam-style question', kind: 'check', quiz: 1 },
    { id: 'note', label: 'Your note', kind: 'note' },
  ];

  // Round seed sets (the tests read these). Trucks: whole dollars after the tax saving, whole-number rates, the bank's share in
  // tenths, and a hurdle rate with at most two decimals. Companies: $ millions, round shares and price, debt a round share of the
  // money put in. Tax rates: 20% or 25% for a truck, 21% (the US federal rate) or 25% for a company.
  const ROUND = {
    C: [100000, 120000, 150000, 200000, 250000], s: [0.3, 0.4, 0.6, 0.7], rd1: [5, 6, 7, 8], re1: [10, 11, 12, 13],
    N: [5, 6, 8, 10, 12, 15, 20], P: [10, 12, 15, 20, 25, 30, 40], ratio: [[1, 4], [1, 3], [3, 7], [2, 3]], rd2: [5, 6, 7], re2: [10, 11, 12],
    rel: ['aunt', 'uncle', 'grandmother', 'cousin'], tax1: [0.20, 0.25], tax2: [0.21, 0.25],
  };
  // Hurdle rates (in %) no student answer may equal: the reading's truck (7.15) and Mattel (6.2), each step's worked example
  // (6.25, 6.6, 8.464, 9.2375), and the exam-style question (8.4).
  const AVOID = { tr1: [7.15, 6.25], tr2: [7.15, 6.6], co1: [6.2, 8.464, 8.4], co2: [6.2, 9.2375, 8.4] };
  const near = (a, b) => Math.abs(a - b) < 0.05;

  function truck(rng, h, id, not) {
    for (let k = 0; k < 400; k++) {
      const C = h.pick(rng, ROUND.C), s = h.pick(rng, ROUND.s), rd = h.pick(rng, ROUND.rd1), re = h.pick(rng, ROUND.re1), tax = h.pick(rng, ROUND.tax1);
      const L = Math.round(C * s), E = C - L, dd = L * rd / 100 * (1 - tax), de = E * re / 100, hp = 100 * (dd + de) / C;
      if (Math.abs(dd - Math.round(dd)) > 1e-9 || Math.abs(hp * 100 - Math.round(hp * 100)) > 1e-6) continue;   // whole dollars, two decimals
      if (C === 100000 && L === 60000 && rd === 7 && re === 10) continue;   // the reading's truck, at any tax rate
      if (AVOID[id].some((x) => near(x, hp)) || (not && (not.C === C && not.L === L || Math.abs(100 * not.answer - hp) < 0.1))) continue;
      return { id, C, L, E, rd, re, tax, rel: h.pick(rng, ROUND.rel), dd: Math.round(dd), de, tot: Math.round(dd) + de, answer: (Math.round(dd) + de) / C };
    }
  }
  function company(rng, h, id, not) {
    for (let k = 0; k < 2000; k++) {
      const N = h.pick(rng, ROUND.N), P = h.pick(rng, ROUND.P), E = N * P; if (E < 150 || E > 600) continue;
      const [a, b] = h.pick(rng, ROUND.ratio); if (E % b) continue; const D = E * a / b; if (D % 5) continue;
      const rd = h.pick(rng, ROUND.rd2), re = h.pick(rng, ROUND.re2), tax = h.pick(rng, ROUND.tax2), B = h.round(E * (0.3 + 0.2 * rng()), 5);
      const dd = D * rd / 100 * (1 - tax), de = E * re / 100, hm = 100 * (dd + de) / (D + E), hb = 100 * (dd + B * re / 100) / (D + B);
      if (hm - hb < 0.15 || Math.abs(hm - (rd + re) / 2) < 0.1 || Math.abs(hm - (rd * (1 - tax) + re) / 2) < 0.1 || AVOID[id].some((x) => near(x, hm))) continue;
      if (not && (not.D === D && not.E === E || Math.abs(100 * not.answer - hm) < 0.1)) continue;   // Halfmoon's WACC differs from Saltbox's
      return { id, N, P, E, D, rd, re, tax, B, dd, de, tot: dd + de, answer: (dd + de) / (D + E) };
    }
  }
  function buildTasks(rng, h) {
    const T = [];
    T.push(truck(rng, h, 'tr1'));
    T.push(truck(rng, h, 'tr2', T[0]));
    T.push(company(rng, h, 'co1'));
    const c2 = company(rng, h, 'co2', T[2]);
    // The new restaurant's expected return sits 1 to 1.5 points from Halfmoon's hurdle rate, on a random side.
    const delta = h.pick(rng, [-0.015, -0.01, 0.01, 0.015]), X = Math.round((c2.answer + delta) * 1000) / 1000;
    T.push(Object.assign(c2, { X, decision: X > c2.answer ? 'build' : 'pass' }));
    return T;
  }

  const H = () => root.DeskEngine.h;
  const m = (x) => H().money(x);
  const fx = (x, dp) => (Math.round(x * Math.pow(10, dp)) / Math.pow(10, dp)).toLocaleString('en-US', { maximumFractionDigits: dp });
  const mn = (x) => '$' + fx(x, 2) + ' million';
  const price = (x) => H().money(x, x % 1 ? 2 : 0);
  const pc = (r) => fx(r * 100, 2) + '%';               // a decimal rate shown as a percent, up to two decimals
  const ip = (x) => x + '%';                            // a whole-number percent
  const tf = (tax) => `(1 − ${tax.toFixed(2)})`;        // the after-tax factor as the reading writes it, (1 − 0.25)
  // A rate typed as 7.15%, 7.15 or 0.0715 all mean 7.15%. Every rate on this desk is above 1%.
  const pctIn = (h, s) => { const v = h.parseMoney(s); if (!isFinite(v)) return v; return (!/%/.test(String(s)) && Math.abs(v) >= 1) ? v / 100 : v; };
  // Millions typed as 412.5 (or in full dollars, 412,500,000) both mean $412.5 million.
  const milIn = (h, s) => { const v = h.parseMoney(s); if (!isFinite(v)) return v; return Math.abs(v) >= 1e5 ? v / 1e6 : v; };

  // Lines for each task. The worked example uses the same function on other numbers, so the two tables always match.
  // Each line: key, label, calc, num (the right answer), shown (text in a filled cell), input, kind ('usd' | 'mil' | 'pct').
  const LINES = {
    // The WACC line in a student's table always reads "total dollars a year ÷ ...", never the total itself (W11-2).
    truck: (C, L, E, rd, re, tax, who, faded, filled) => {
      const dd = L * rd / 100 * (1 - tax), de = E * re / 100, open = !faded && !filled, Who = who[0].toUpperCase() + who.slice(1);
      return [
        { key: 'bank', label: 'Bank’s dollars a year, after the tax saving', calc: `${m(L)} × ${ip(rd)} × ${tf(tax)}`, num: dd, shown: m(dd), input: !faded, kind: 'usd' },
        { key: 'own', label: `${Who}’s dollars a year`, calc: `${m(E)} × ${ip(re)}`, num: de, shown: m(de), input: !faded, kind: 'usd' },
        { key: 'tot', label: 'Total dollars a year', calc: open ? `bank’s dollars + ${who}’s dollars` : `${m(dd)} + ${m(de)}`, num: dd + de, shown: m(dd + de), input: true, kind: 'usd' },
        { key: 'hr', label: 'WACC', calc: filled ? `${m(dd + de)} ÷ ${m(C)}` : `total dollars a year ÷ ${m(C)}`, num: (dd + de) / C, shown: pc((dd + de) / C), input: true, kind: 'pct' }];
    },
    company: (N, P, D, rd, re, tax, faded, filled) => {
      const E = N * P, dd = D * rd / 100 * (1 - tax), de = E * re / 100, open = !filled;
      return [
        { key: 'stake', label: 'Owners’ stake', calc: `${N} million shares × ${price(P)}`, num: E, shown: mn(E), input: true, kind: 'mil' },
        { key: 'lend', label: 'Lenders’ dollars a year, after the tax saving', calc: `${mn(D)} × ${ip(rd)} × ${tf(tax)}`, num: dd, shown: mn(dd), input: !faded, kind: 'mil' },
        { key: 'own', label: 'Owners’ dollars a year', calc: open ? `owners’ stake × ${ip(re)}` : `${mn(E)} × ${ip(re)}`, num: de, shown: mn(de), input: !faded, kind: 'mil' },
        { key: 'tot', label: 'Total dollars a year', calc: open ? 'lenders’ dollars + owners’ dollars' : `${mn(dd)} + ${mn(de)}`, num: dd + de, shown: mn(dd + de), input: !faded, kind: 'mil' },
        { key: 'hr', label: 'WACC', calc: open ? `total dollars a year ÷ (${mn(D)} + owners’ stake)` : `${mn(dd + de)} ÷ (${mn(D)} + ${mn(E)})`, num: (dd + de) / (D + E), shown: pc((dd + de) / (D + E)), input: true, kind: 'pct' }];
    },
  };
  // For h.ladder: a filled cell shows its text; an input gets the placeholder that fits its kind.
  const forLadder = (lines, filled) => lines.map((l) => (filled || !l.input
    ? { label: l.label, calc: l.calc, value: l.shown, fmt: 'text', input: l.input }
    : { label: l.label, calc: l.calc, value: l.num, fmt: l.kind === 'pct' ? 'pct' : l.kind === 'mil' ? 'num' : 'money', input: true }));

  function linesFor(t) {
    if (t.id === 'tr1' || t.id === 'tr2') return LINES.truck(t.C, t.L, t.E, t.rd, t.re, t.tax, t.rel, t.id === 'tr1', false);
    return LINES.company(t.N, t.P, t.D, t.rd, t.re, t.tax, t.id === 'co1', false);
  }
  // Worked examples: other numbers, other answers (the tests check that none equals a student's answer).
  const EXAMPLES = {
    tr1: { cap: 'A coffee cart costs $50,000. A bank lends $30,000 at 5%, and a partner puts in $20,000 expecting 10%. The tax rate is 25%.', lines: () => LINES.truck(50000, 30000, 20000, 5, 10, 0.25, 'partner', false, true) },
    tr2: { cap: 'A taco truck costs $120,000. A bank lends $90,000 at 6%, and a part owner puts in $30,000 expecting 12%. The tax rate is 20%.', lines: () => LINES.truck(120000, 90000, 30000, 6, 12, 0.20, 'part owner', false, true) },
    co1: { cap: 'A pizza chain owes lenders $200 million at 4%, and its tax rate is 21%. Its owners hold 10 million shares at $30 and expect 12%.', lines: () => LINES.company(10, 30, 200, 4, 12, 0.21, false, true) },
    co2: { cap: 'A burger chain owes lenders $150 million at 5%, and its tax rate is 21%. Its owners hold 15 million shares at $30 and expect 11%. Its balance sheet shows owners’ equity of $180 million.', lines: () => LINES.company(15, 30, 150, 5, 11, 0.21, false, true),
      after: 'Its WACC is 9.24%. A new burger restaurant expected to earn 10% a year clears it, so the chain should build. The $180 million balance sheet number is not used.' },
  };

  const PROBLEM = {
    tr1: (t) => ({ title: 'The WACC of Halfmoon’s first truck', place: 'Halfmoon began as one food truck. Imogen wants to show you what it had to earn.',
      body: `<p>The truck cost <b>${m(t.C)}</b>. A bank lent <b>${m(t.L)}</b> at <b>${ip(t.rd)}</b>, and Imogen’s ${t.rel} put in <b>${m(t.E)}</b> for part ownership, expecting <b>${ip(t.re)}</b> a year. The tax rate was <b>${pc(t.tax)}</b>. What was the truck’s WACC? The first two lines are done for you.</p>` }),
    tr2: (t) => ({ title: 'The WACC of a friend’s food truck', place: 'Imogen’s friend wants to start a food truck and asks what it must earn.',
      body: `<p>The truck costs <b>${m(t.C)}</b>. A bank lends <b>${m(t.L)}</b> at <b>${ip(t.rd)}</b>, and the friend’s ${t.rel} puts in <b>${m(t.E)}</b> for part ownership, expecting <b>${ip(t.re)}</b> a year. The tax rate is <b>${pc(t.tax)}</b>. What is the truck’s WACC?</p>` }),
    co1: (t) => ({ title: 'A rival chain’s WACC', place: 'Before Halfmoon’s own numbers, Imogen tries the table on a rival, Saltbox Grill.',
      body: `<p>Saltbox owes lenders <b>${mn(t.D)}</b>, and its cost of debt is <b>${ip(t.rd)}</b>. Its tax rate is <b>${pc(t.tax)}</b>. Its owners hold <b>${t.N} million</b> shares at <b>${price(t.P)}</b>, and its cost of equity is <b>${ip(t.re)}</b>. What is Saltbox’s WACC? The middle lines are done for you.</p>` }),
    co2: (t) => ({ title: 'Halfmoon’s WACC', place: 'Halfmoon wants to open a new restaurant, and Imogen needs the rate to judge it.',
      body: `<p>Halfmoon owes lenders <b>${mn(t.D)}</b> at <b>${ip(t.rd)}</b>, and its tax rate is <b>${pc(t.tax)}</b>. Its owners hold <b>${t.N} million</b> shares at <b>${price(t.P)}</b> and expect <b>${ip(t.re)}</b> a year. Its balance sheet shows owners’ equity of <b>${mn(t.B)}</b>. What is Halfmoon’s WACC?</p>`,
      choice: { legend: `The new restaurant is expected to earn ${pc(t.X)} a year. Should Halfmoon build it?`, options: [['build', 'Build: it earns more than the WACC'], ['pass', 'Pass: it earns less than the WACC']] } }),
  };

  function taskView(t, L, h) {
    const P = PROBLEM[t.id](t), E = EXAMPLES[t.id];
    const example = h.ladder(forLadder(E.lines(), true), { filled: true, caption: E.cap }) + (E.after ? `<p>${E.after}</p>` : '');
    const co = /^co/.test(t.id);
    const table = h.ladder(forLadder(linesFor(t), false), { rows: L.rows, caption: co ? 'Your turn (amounts in millions of dollars)' : 'Your turn' })
      + `<p class="small">${co ? 'Type amounts in millions, like 412.5, and the rate as a percentage, like 8.25%.' : 'Type the WACC as a percentage, like 8.5%.'}</p>`;
    const parts = [{ html: '', field: 'table' }];
    if (P.choice) parts.push({ html: '', field: 'choice' });
    return { title: P.title, place: P.place, body: P.body, example, table, parts, choice: P.choice,
      helpLabels: ['Show me the first blank', 'Show me every line'] };
  }

  // Common slips, per line, phrased with the student's own numbers.
  function diagFor(t, l) {
    const D = [];
    if (/^tr/.test(t.id)) {
      const way = `${m(t.tot)} ÷ ${m(t.C)}`, who = `the ${t.rel}`, k = 1 - t.tax, bankWay = `${m(t.L)} × ${ip(t.rd)} × ${tf(t.tax)}`;
      const pre = t.L * t.rd / 100;
      if (l.key === 'bank') D.push([pre, 'pretax', `That is the bank’s full interest. Interest lowers the tax bill, so take off the tax saving: ${bankWay}.`],
        [pre * t.tax, 'saving', `That is the tax saving itself. Take it off the interest: ${bankWay}.`],
        [t.L * t.re / 100 * k, 'rate', `The bank charges ${ip(t.rd)}, not ${ip(t.re)}: ${bankWay}.`],
        [t.C * t.rd / 100 * k, 'whole', `Use only the ${m(t.L)} the bank lent, not the whole ${m(t.C)}: ${bankWay}.`],
        [t.L * t.rd * k, 'pct', `Turn ${ip(t.rd)} into ${t.rd / 100} before multiplying: ${m(t.L)} × ${t.rd / 100} × ${tf(t.tax)}.`],
        [pre * (1 + t.tax), 'plus', `Take the tax saving off the interest, don’t add it: ${bankWay}.`]);
      if (l.key === 'own') D.push([t.E * t.rd / 100, 'rate', `The ${t.rel} expects ${ip(t.re)}, not the bank’s ${ip(t.rd)}: ${m(t.E)} × ${ip(t.re)}.`],
        [t.C * t.re / 100, 'whole', `Use only the ${m(t.E)} the ${t.rel} put in, not the whole ${m(t.C)}: ${m(t.E)} × ${ip(t.re)}.`],
        [t.E * t.re, 'pct', `Turn ${ip(t.re)} into ${t.re / 100} before multiplying: ${m(t.E)} × ${t.re / 100}.`]);
      if (l.key === 'tot') D.push([t.dd, 'onlybank', `That is the bank’s dollars alone. Add the ${t.rel}’s: ${m(t.dd)} + ${m(t.de)}.`],
        [t.de, 'onlyown', `That is the ${t.rel}’s dollars alone. Add the bank’s: ${m(t.dd)} + ${m(t.de)}.`],
        [t.C, 'cost', `That is the cost of the truck. Add the dollars a year: ${m(t.dd)} + ${m(t.de)}.`]);
      if (l.key === 'hr') D.push([(pre + t.de) / t.C, 'pretax', `That leaves out the tax saving. Use the bank’s dollars after the tax saving, ${m(t.dd)}: ${way}.`],
        [(t.rd * k + t.re) / 200, 'avg', `That is the plain average of the two rates. The bank put in ${m(t.L)} and the ${t.rel} ${m(t.E)}, so work in dollars: ${way}.`],
        [(t.rd + t.re) / 200, 'avg0', `That is the plain average of ${ip(t.rd)} and ${ip(t.re)}. Work in dollars, with the bank’s after the tax saving: ${way}.`],
        [(t.L * t.re + t.E * t.rd * k) / t.C / 100, 'swap', `That puts each rate on the other person’s money. The bank’s ${m(t.L)} goes with ${ip(t.rd)}, and the ${t.rel}’s ${m(t.E)} with ${ip(t.re)}.`],
        [t.re / 100, 'own', `That is what ${who} expects alone. The truck has to pay the bank too: ${way}.`],
        [t.rd / 100, 'bank', `That is the bank’s rate alone. The truck has to pay ${who} too: ${way}.`],
        [t.rd * k / 100, 'bankk', `That is the bank’s rate after the tax saving alone. The truck has to pay ${who} too: ${way}.`],
        [t.tot / t.L, 'base', `That divides by the bank’s ${m(t.L)}. Divide by the whole cost of the truck: ${way}.`],
        [t.tot / t.E, 'baseE', `That divides by the ${t.rel}’s ${m(t.E)}. Divide by the whole cost of the truck: ${way}.`]);
      return D;
    }
    const st = mn(t.E), way = `${mn(t.tot)} ÷ (${mn(t.D)} + ${st})`, k = 1 - t.tax, pre = t.D * t.rd / 100, lendWay = `${mn(t.D)} × ${ip(t.rd)} × ${tf(t.tax)}`;
    if (l.key === 'stake') D.push([t.P, 'price', `That is the price of one share. Multiply it by the number of shares: ${t.N} million × ${price(t.P)}.`],
      [t.B, 'book', `That is the balance sheet number. Owners could sell their shares today for shares × price: ${t.N} million × ${price(t.P)}.`],
      [t.N, 'shares', `That is the number of shares. Multiply it by the price: ${t.N} million × ${price(t.P)}.`]);
    if (l.key === 'lend') D.push([pre, 'pretax', `That is the lenders’ full interest. Interest lowers the tax bill, so take off the tax saving: ${lendWay}.`],
      [pre * t.tax, 'saving', `That is the tax saving itself. Take it off the interest: ${lendWay}.`],
      [pre * (1 + t.tax), 'plus', `Take the tax saving off the interest, don’t add it: ${lendWay}.`],
      [t.D * t.re / 100 * k, 'rate', `Lenders charge ${ip(t.rd)}: ${lendWay}.`],
      [t.D * t.rd * k, 'pct', `Turn ${ip(t.rd)} into ${t.rd / 100} before multiplying: ${mn(t.D)} × ${t.rd / 100} × ${tf(t.tax)}.`],
      [t.E * t.rd / 100 * k, 'stake', `That uses the owners’ stake. Lenders’ dollars come from what lenders put in: ${lendWay}.`]);
    if (l.key === 'own') D.push([t.B * t.re / 100, 'book', `That uses the balance sheet number. Use the owners’ stake at today’s price: ${st} × ${ip(t.re)}.`],
      [t.E * t.rd / 100, 'rate', `Owners expect ${ip(t.re)}, not the lenders’ rate: ${st} × ${ip(t.re)}.`],
      [t.E * t.re, 'pct', `Turn ${ip(t.re)} into ${t.re / 100} before multiplying: ${st} × ${t.re / 100}.`],
      [t.D * t.re / 100, 'debt', `That uses the lenders’ ${mn(t.D)}. Owners’ dollars come from the owners’ stake: ${st} × ${ip(t.re)}.`]);
    if (l.key === 'tot') D.push([t.dd, 'onlylend', `That is the lenders’ dollars alone. Add the owners’: ${mn(t.dd)} + ${mn(t.de)}.`],
      [t.de, 'onlyown', `That is the owners’ dollars alone. Add the lenders’: ${mn(t.dd)} + ${mn(t.de)}.`],
      [t.D + t.E, 'money', `That is all the money put in. Add the dollars a year: ${mn(t.dd)} + ${mn(t.de)}.`]);
    if (l.key === 'hr') D.push([(t.dd + t.B * t.re / 100) / (t.D + t.B), 'book', `That uses the balance sheet number for the owners. Use the owners’ stake at today’s price: ${way}.`],
      [(pre + t.de) / (t.D + t.E), 'pretax', `That leaves out the tax saving. Use the lenders’ dollars after the tax saving, ${mn(t.dd)}: ${way}.`],
      [(t.rd * k + t.re) / 200, 'avg', `That is the plain average of the two rates. The owners put in more money, so work in dollars: ${way}.`],
      [(t.rd + t.re) / 200, 'avg0', `That is the plain average of ${ip(t.rd)} and ${ip(t.re)}. Work in dollars, with the lenders’ after the tax saving: ${way}.`],
      [t.re / 100, 'own', `That is what owners expect alone. Lenders put in money too, at a lower rate: ${way}.`],
      [t.tot / t.E, 'base', `That divides by the owners’ stake alone. Divide by all the money put in, ${mn(t.D)} + ${st}: ${way}.`],
      [t.tot / t.D, 'baseD', `That divides by the lenders’ ${mn(t.D)} alone. Divide by all the money put in, ${mn(t.D)} + ${st}: ${way}.`]);
    return D;
  }

  const plain = (s) => String(s).replace(/<[^>]+>/g, '');
  function judgeTask(t, e, h) {
    const lines = linesFor(t), rows = e.rows || [], rowRes = [];
    lines.forEach((l, i) => {
      if (!l.input) return;
      const other = `${plain(l.calc)}.`;
      const opts = l.kind === 'pct' ? { tol: 0.0006, scale: l.num, unreadable: 'Type a percentage, like 8.25%.', closeMsg: 'Close. Keep two decimal places in the percentage.', otherMsg: other }
        : l.kind === 'mil' ? { tol: Math.max(0.05, 0.002 * Math.abs(l.num)), scale: l.num, unreadable: 'Type an amount in millions of dollars, like 412.5.', closeMsg: 'Close. Keep the decimals and round only at the end.', otherMsg: other }
          : { tol: 1, scale: l.num, otherMsg: other };
      const v = l.kind === 'pct' ? pctIn(h, rows[i]) : l.kind === 'mil' ? milIn(h, rows[i]) : h.parseMoney(rows[i]);
      rowRes[i] = h.judgeNumber(v, l.num, diagFor(t, l), opts);
    });
    const bad = rowRes.findIndex((x) => x && !x.ok);
    if (bad >= 0) return { ok: false, rowRes, msg: `${plain(lines[bad].label)}: ${rowRes[bad].msg}` };
    if (t.decision && e.choice !== t.decision) {
      if (!e.choice) return { ok: false, rowRes, msg: 'Now answer the question under the table.' };
      return { ok: false, rowRes, msg: `Compare the restaurant’s ${pc(t.X)} with Halfmoon’s WACC, ${pc(t.answer)}. Which is bigger?` };
    }
    return { ok: true, rowRes };
  }

  function helpText(t, lvl) {
    const lines = linesFor(t), blanks = lines.filter((l) => l.input);
    const say = (l) => `${l.label}: ${l.calc} = ${l.shown}`.replace(/owners’ stake × /, `${mn(t.E)} × `);
    const full = (l) => {   // every line with its numbers, as in the worked example
      const f = /^tr/.test(t.id) ? LINES.truck(t.C, t.L, t.E, t.rd, t.re, t.tax, t.rel, false, true) : LINES.company(t.N, t.P, t.D, t.rd, t.re, t.tax, false, true);
      return f.find((x) => x.key === l.key);
    };
    return lvl === 1 ? say(full(blanks[0])) : lines.map((l) => say(full(l))).join('<br>');
  }
  function praise(t) {
    if (t.id === 'tr1') return `The first truck had to earn ${m(t.tot)} a year on ${m(t.C)}, a WACC of ${pc(t.answer)}. Earning less, the ${t.rel} would have done better in an index fund.`;
    if (t.id === 'tr2') return `The truck must earn ${pc(t.answer)} a year. That is closer to ${t.L > t.E ? `the bank’s ${pc(t.rd * (1 - t.tax) / 100)} after the tax saving` : `the ${t.rel}’s ${ip(t.re)}`} than to ${t.L > t.E ? `the ${t.rel}’s ${ip(t.re)}` : `the bank’s ${pc(t.rd * (1 - t.tax) / 100)} after the tax saving`}, because the ${t.L > t.E ? 'bank' : t.rel} put in more money.`;
    if (t.id === 'co1') return `Saltbox’s WACC is ${pc(t.answer)}, so it must earn that much a year on the ${mn(t.D + t.E)} its lenders and owners have in it.`;
    if (t.id === 'co2') return `Halfmoon’s WACC is ${pc(t.answer)}. The new restaurant’s ${pc(t.X)} ${t.decision === 'build' ? 'clears it, so build' : 'falls short, so pass'}. The balance sheet number would have given ${pc((t.dd + t.B * t.re / 100) / (t.D + t.B))}, too low.`;
  }
  function selfAnswer(t) {
    const rows = []; linesFor(t).forEach((l, i) => { if (l.input) rows[i] = l.kind === 'pct' ? pc(l.num) : String(Math.round(l.num * 100) / 100); });
    return { rows, choice: t.decision || null };
  }
  function selfWrong(t) {
    const rows = []; linesFor(t).forEach((l, i) => { if (l.input) rows[i] = l.kind === 'pct' ? pc(l.num * 1.3) : String(Math.round(l.num * 1.3 * 100) / 100); });
    return { rows, choice: t.decision || null };
  }

  root.DESK = {
    app: 'finan4-u11-hurdle-desk', version: 4, seedVersion: 4, salt: 'rize-finan4-u11-hurdle:3c81d4', points: 20,
    storageKey: 'rize-finan4-u11-hurdle-v4', filePrefix: 'HurdleDesk',
    verifyUrl: 'https://rizecomputerscience.github.io/finan4-hurdle-desk/verify.html',
    calcPlaceholder: '(30000*0.05*0.75+20000*0.1)/50000',
    story: { title: 'The Hurdle Desk', kicker: 'Corporate Finance, Unit 11', company: 'Halfmoon Dumplings', team: 'Finance Team',
      from: 'Imogen Takeda', fromTitle: 'head of finance, Halfmoon Dumplings',
      dek: 'Halfmoon Dumplings began as one food truck and now runs a chain of restaurants. It wants to open another, and Imogen Takeda, its head of finance, must tell the board what return the new restaurant has to beat. You work out that hurdle rate, Halfmoon’s WACC, with her, starting with a food truck.',
      whatBox: '',
      stepsLine: 'The desk has seven short steps. Each WACC problem first shows a solved table for another business, then the same table with your own numbers to fill in.' },
    steps: STEPS, quiz: QUIZ, walk: null, buildTasks, taskView, judgeTask, helpText, praise, selfAnswer, selfWrong, ROUND,
    note: { title: 'A note for the board', label: 'Your note to Imogen', minWords: 30, receiptHeading: 'Note to the head of finance',
      prompt: 'Imogen presents to Halfmoon’s board next week. Give Halfmoon’s WACC and say whether the new restaurant clears it. Explain why the lenders’ dollars are counted after the tax saving, and why the owners’ stake, the market value of equity, uses today’s share price and not the balance sheet equity.' },
  };
})(typeof window !== 'undefined' ? window : globalThis);
