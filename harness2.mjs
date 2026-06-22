// Harness a 2 client per il duello — pilota RoomCore direttamente (Node puro).
// Valida: macchina a stati, reveal solo-assi (niente leak roster), determinismo,
// enforcement token, effetto Piano Gara. Niente Miniflare: la logica è in RoomCore.
import { RoomCore, POOL } from "./roomcore.mjs";

let pass = 0, fail = 0;
const ok = (n, c, info = "") => { if (c) { pass++; console.log("✅ " + n); } else { fail++; console.log("❌ " + n + (info ? " · " + info : "")); } };

// costruisce un team valido: 5 titolari (uno per ruolo → quintetto legale) + 7 panca
const idxByPos = {};
["PG", "SG", "SF", "PF", "C"].forEach(p => { idxByPos[p] = POOL.map((pl, i) => [pl, i]).filter(([pl]) => pl.pos === p).map(([, i]) => i); });
function buildTeam(off, coaching) {
  const starters = ["PG", "SG", "SF", "PF", "C"].map((p, k) => idxByPos[p][(off + k) % idxByPos[p].length]);
  const roster = [...starters];
  let i = 0;
  while (roster.length < 12) { const cand = (off * 3 + i * 7) % POOL.length; if (!roster.includes(cand)) roster.push(cand); i++; }
  return { roster, starters, coaching };
}

function playMatch(seed, planA, planB, namesOff = 0) {
  const r = new RoomCore();
  const c1 = r.create({ diff: "All-Star", name: "ALFA", seed });
  const j = r.join({ name: "BETA" });
  const tA = buildTeam(0 + namesOff, "balanced"), tB = buildTeam(20 + namesOff, "defense");
  r.submitTeam({ token: c1.token, ...tA });
  r.submitTeam({ token: j.token, ...tB });
  const stA = r.getState({ token: c1.token });
  r.submitPlan({ token: c1.token, focus: planA });
  r.submitPlan({ token: j.token, focus: planB });
  const res = r.getResult({ token: c1.token });
  return { r, c1, j, stA, res };
}

// 1) flusso completo + transizioni
{
  const r = new RoomCore();
  const c1 = r.create({ diff: "All-Star", name: "ALFA", seed: 4242 });
  ok("1 · create → lobby + token", r.state.status === "lobby" && c1.token && c1.slot === "A");
  const j = r.join({ name: "BETA" });
  ok("2 · join → building", r.state.status === "building" && j.slot === "B" && j.seed === c1.seed);
  const tA = buildTeam(0, "balanced"), tB = buildTeam(20, "defense");
  const s1 = r.submitTeam({ token: c1.token, ...tA });
  ok("3 · submitTeam A ok, resta building", s1.ok && r.state.status === "building");
  const s2 = r.submitTeam({ token: j.token, ...tB });
  ok("4 · submitTeam B → armed", s2.ok && r.state.status === "armed");
  const st = r.getState({ token: c1.token });
  const axes = st.opponentAxes;
  ok("5 · reveal SOLO assi (4 bool)", axes && ["spacing", "ballhandler", "frontcourt", "targetScorer"].every(k => typeof axes[k] === "boolean"));
  ok("6 · NESSUN leak del roster avversario", !("roster" in st) && !("opponentRoster" in st) && JSON.stringify(st).indexOf("roster") === -1);
  r.submitPlan({ token: c1.token, focus: "frontcourt" });
  const p2 = r.submitPlan({ token: j.token, focus: "spacing" });
  ok("7 · entrambi i piani → resolved", r.state.status === "resolved");
  const res = r.getResult({ token: c1.token });
  ok("8 · risultato + cronaca", res.status === "resolved" && res.result && Array.isArray(res.result.games) && res.result.games.length >= 4);
  ok("9 · vincitore valido + serie a 4", ["ALFA", "BETA"].includes(res.result.winner) && Math.max(...res.result.seriesScore) === 4);
  ok("10 · reveal completo a fine match", res.teams && res.teams.A.roster && res.teams.B.roster);
}

// 2) enforcement token
{
  const r = new RoomCore(); const c1 = r.create({ seed: 1 }); r.join({});
  const bad = r.submitTeam({ token: "xxx", ...buildTeam(0, "balanced") });
  ok("11 · token errato rifiutato", !!bad.err);
}

// 3) validazione
{
  const r = new RoomCore(); const c1 = r.create({ seed: 1 }); const j = r.join({});
  const short = r.submitTeam({ token: c1.token, roster: [0, 1, 2], starters: [0, 1, 2, 3, 4], coaching: "balanced" });
  ok("12 · roster incompleto rifiutato", !!short.err);
  const t = buildTeam(0, "balanced");
  const badStart = r.submitTeam({ token: c1.token, roster: t.roster, starters: [t.roster[0]], coaching: "balanced" });
  ok("13 · titolari ≠5 rifiutati", !!badStart.err);
}

// 4) determinismo (stesso seed + stessi piani → stesso vincitore)
{
  const a = playMatch(777, "frontcourt", "spacing");
  const b = playMatch(777, "frontcourt", "spacing");
  ok("14 · determinismo esito", a.res.result.winner === b.res.result.winner && a.res.result.seriesScore.join() === b.res.result.seriesScore.join(),
    `${a.res.result.winner} ${a.res.result.seriesScore} vs ${b.res.result.winner} ${b.res.result.seriesScore}`);
}

// 5) Piano Gara: un focus che colpisce l'asse debole avversario deve poter spostare l'esito
{
  // misura su molti seed: P(ALFA vince) con focus mirato vs nessun focus
  let winWith = 0, winNo = 0, N = 400;
  for (let s = 1; s <= N; s++) {
    // ALFA attacca l'asse debole di BETA se esiste; BETA nessun piano
    const probe = new RoomCore(); const c = probe.create({ diff: "All-Star", name: "ALFA", seed: s }); const jj = probe.join({ name: "BETA" });
    const tA = buildTeam(0, "balanced"), tB = buildTeam(20, "defense");
    probe.submitTeam({ token: c.token, ...tA }); probe.submitTeam({ token: jj.token, ...tB });
    const bAxes = probe.getState({ token: c.token }).opponentAxes;
    const weakAxis = ["spacing", "ballhandler", "frontcourt", "targetScorer"].find(k => bAxes[k]) || null;
    probe.submitPlan({ token: c.token, focus: weakAxis }); probe.submitPlan({ token: jj.token, focus: null });
    if (probe.getResult({ token: c.token }).result.winner === "ALFA") winWith++;
    // controfattuale: stesso match, ALFA senza piano
    const p2 = new RoomCore(); const c2 = p2.create({ diff: "All-Star", name: "ALFA", seed: s }); const j2 = p2.join({ name: "BETA" });
    p2.submitTeam({ token: c2.token, ...tA }); p2.submitTeam({ token: j2.token, ...tB });
    p2.submitPlan({ token: c2.token, focus: null }); p2.submitPlan({ token: j2.token, focus: null });
    if (p2.getResult({ token: c2.token }).result.winner === "ALFA") winNo++;
  }
  console.log(`   Piano Gara: P(ALFA) con focus mirato = ${(winWith / N * 100).toFixed(1)}% · senza = ${(winNo / N * 100).toFixed(1)}%`);
  ok("15 · Piano Gara sposta l'esito (mirato ≥ senza)", winWith >= winNo);
}

console.log(`\nRISULTATO HARNESS: ${pass}/${pass + fail} ${fail === 0 ? "PASS ✅" : "FAIL ❌"}`);
process.exit(fail === 0 ? 0 : 1);
