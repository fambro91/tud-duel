// Durable Object: adattatore sottile. Persiste lo stato di RoomCore in storage
// (SQLite-backed → free tier) e instrada l'azione. Nessuna logica di gioco qui.
import { RoomCore } from "./roomcore.mjs";

export class Room {
  constructor(state, env) { this.state = state; this.env = env; this.core = null; }

  async _load() {
    if (this.core) return;
    const s = await this.state.storage.get("s");
    this.core = new RoomCore(s || undefined);
  }
  async _save() { await this.state.storage.put("s", this.core.state); }

  async fetch(req) {
    await this._load();
    let body = {};
    try { body = await req.json(); } catch { /* vuoto */ }
    const { action, args = {} } = body;
    const fn = {
      create: () => this.core.create(args),
      join: () => this.core.join(args),
      submitTeam: () => this.core.submitTeam(args),
      getState: () => this.core.getState(args),
      submitPlan: () => this.core.submitPlan(args),
      getResult: () => this.core.getResult(args),
    }[action];
    const out = fn ? fn() : { err: "azione sconosciuta: " + action };
    if (fn && !out.err) await this._save();
    // TTL: a risoluzione avvenuta, auto-pulizia dopo 30 min
    if (this.core.state.status === "resolved") this.state.storage.setAlarm(Date.now() + 30 * 60 * 1000);
    return new Response(JSON.stringify(out), { headers: { "content-type": "application/json" } });
  }

  async alarm() { await this.state.storage.deleteAll(); }   // stanza scaduta → storage a 0
}
