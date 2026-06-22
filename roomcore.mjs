// ============================================================================
// RoomCore — macchina a stati del duello 1v1, PURA e runtime-agnostica.
// Nessuna dipendenza dai Workers: tiene lo stato in un oggetto serializzabile
// (this.s) e implementa il protocollo. Il Durable Object la avvolge e persiste
// this.s; l'harness la testa direttamente in Node. Autorevole via engine.js:
// valida le scelte, calcola gli ASSI da rivelare, risolve con narrateSeries.
// Stati: lobby → building → armed → resolved.
// ============================================================================
import { TEAMS, COACHES, DIFFS, analyzeTeam, narrateSeries } from "./engine.mjs";

const POOL = TEAMS.flatMap(t => t.players);          // ordine canonico, indici condivisi client/server
const BUILD_ROUNDS = 12;                              // come la career
const COACH_KEYS = Object.keys(COACHES);
const AXES = ["spacing", "ballhandler", "frontcourt", "targetScorer"];
const DUEL_PLAN_BONUS = 2.5;                          // ⚠ DA CALIBRARE CON MC prima del rilascio
                                                     //   (+2.5 power ≈ qualche punto% di win-prob)
const DIFF_ARR = Array.isArray(DIFFS) ? DIFFS : Object.values(DIFFS);
const diffByKey = (k) => DIFF_ARR.find(d => d.key === k) || DIFF_ARR[1];

const err = (m) => ({ err: m });
const rnd32 = () => (Math.floor(Math.random() * 0x100000000) >>> 0);
const tok = () => rnd32().toString(36) + rnd32().toString(36);
const code = () => { const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; let s = ""; for (let i = 0; i < 5; i++) s += A[Math.floor(Math.random() * A.length)]; return s; };

function validateTeam(roster, starters, coaching) {
  if (!Array.isArray(roster) || roster.length !== BUILD_ROUNDS) return err("roster: servono " + BUILD_ROUNDS + " giocatori");
  if (roster.some(i => !Number.isInteger(i) || i < 0 || i >= POOL.length)) return err("roster: indice fuori range");
  if (new Set(roster).size !== roster.length) return err("roster: duplicati");
  if (!Array.isArray(starters) || starters.length !== 5) return err("titolari: servono 5");
  if (new Set(starters).size !== 5) return err("titolari: duplicati");
  if (starters.some(i => !roster.includes(i))) return err("titolari: fuori dal roster");
  if (!COACH_KEYS.includes(coaching)) return err("coaching non valido");
  const sp = starters.map(i => POOL[i]);
  if (!analyzeTeam(sp, sp, coaching).lineupLegal) return err("quintetto non legale (servono PG e C schierabili)");
  return { ok: true };
}

export class RoomCore {
  constructor(state) { this.s = state || { status: "empty" }; }
  get state() { return this.s; }                     // per la persistenza del DO

  create({ diff = "All-Star", name = "Giocatore 1", seed = null, roomCode = null } = {}) {
    const _code = roomCode || code();
    const _seed = seed != null ? (seed >>> 0) : rnd32();
    this.s = {
      status: "lobby", roomCode: _code, seed: _seed, diff,
      A: { name, token: tok(), team: null, plan: null, axes: null },
      B: null, result: null,
    };
    return { roomCode: _code, seed: _seed, slot: "A", token: this.s.A.token };
  }

  join({ name = "Giocatore 2" } = {}) {
    if (this.s.status !== "lobby") return err("stanza non disponibile");
    this.s.B = { name, token: tok(), team: null, plan: null, axes: null };
    this.s.status = "building";
    return { seed: this.s.seed, slot: "B", token: this.s.B.token, opponent: this.s.A.name, diff: this.s.diff };
  }

  _slot(token) { if (this.s.A && this.s.A.token === token) return "A"; if (this.s.B && this.s.B.token === token) return "B"; return null; }

  submitTeam({ token, roster, starters, coaching } = {}) {
    const slot = this._slot(token); if (!slot) return err("token non valido");
    if (this.s.status !== "building") return err("fase errata (" + this.s.status + ")");
    const v = validateTeam(roster, starters, coaching); if (v.err) return v;
    const rp = roster.map(i => POOL[i]), sp = starters.map(i => POOL[i]);
    const an = analyzeTeam(rp, sp, coaching);
    this.s[slot].team = { roster, starters, coaching };
    this.s[slot].axes = { spacing: an.weak.spacing, ballhandler: an.weak.ballhandler, frontcourt: an.weak.frontcourt, targetScorer: an.weak.targetScorer };
    if (this.s.A.team && this.s.B.team) this.s.status = "armed";
    return { ok: true, status: this.s.status };
  }

  // reveal: SOLO gli assi avversari (mai il roster) finché non si risolve
  getState({ token } = {}) {
    const slot = this._slot(token); if (!slot) return err("token non valido");
    const opp = slot === "A" ? "B" : "A";
    const out = { status: this.s.status, you: slot };
    if (this.s.status === "armed" || this.s.status === "resolved") out.opponentAxes = this.s[opp].axes;
    return out;
  }

  submitPlan({ token, focus = null } = {}) {
    const slot = this._slot(token); if (!slot) return err("token non valido");
    if (this.s.status !== "armed") return err("fase errata (" + this.s.status + ")");
    if (focus != null && !AXES.includes(focus)) return err("focus non valido");
    this.s[slot].plan = { focus };
    if (this.s.A.plan && this.s.B.plan) this._resolve();
    return { ok: true, status: this.s.status };
  }

  _resolve() {
    const an = (slot) => {
      const t = this.s[slot].team;
      const rp = t.roster.map(i => POOL[i]), sp = t.starters.map(i => POOL[i]);
      return analyzeTeam(rp, sp, t.coaching);
    };
    // Piano Gara: bonus se il TUO focus colpisce un asse DEBOLE dell'avversario
    const bonus = (att, def) => {
      const f = this.s[att].plan && this.s[att].plan.focus;
      return (f && this.s[def].axes[f]) ? DUEL_PLAN_BONUS : 0;
    };
    const anA = an("A"), anB = an("B");
    const tA = { name: this.s.A.name, an: { ...anA, power: anA.power + bonus("A", "B") } };
    const tB = { name: this.s.B.name, an: { ...anB, power: anB.power + bonus("B", "A") } };
    this.s.result = narrateSeries(tA, tB, diffByKey(this.s.diff), this.s.seed, { neutral: true });
    this.s.status = "resolved";
  }

  getResult({ token } = {}) {
    if (!this._slot(token)) return err("token non valido");
    if (this.s.status !== "resolved") return { status: this.s.status };
    // reveal completo a risoluzione avvenuta
    const reveal = (slot) => ({ name: this.s[slot].name, roster: this.s[slot].team.roster, starters: this.s[slot].team.starters, coaching: this.s[slot].team.coaching, plan: this.s[slot].plan });
    return { status: "resolved", result: this.s.result, teams: { A: reveal("A"), B: reveal("B") } };
  }
}

export { POOL, BUILD_ROUNDS, AXES, DUEL_PLAN_BONUS };
