// Worker (router). Indirizza il Durable Object Room per nome = room code.
// Il client (su Pages) chiama questo Worker via HTTP. CORS aperto sull'API.
import { Room } from "./room.mjs";
export { Room };

const CODE_ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const genCode = () => { let s = ""; for (let i = 0; i < 5; i++) s += CODE_ABC[Math.floor(Math.random() * CODE_ABC.length)]; return s; };

const cors = (resp) => {
  const h = new Headers(resp.headers);
  h.set("Access-Control-Allow-Origin", "*");
  h.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  h.set("Access-Control-Allow-Headers", "content-type");
  return new Response(resp.body, { status: resp.status, headers: h });
};
const json = (o, status = 200) => cors(new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } }));

async function callRoom(env, code, action, args) {
  const stub = env.ROOM.get(env.ROOM.idFromName(code));
  const r = await stub.fetch("https://do/", { method: "POST", body: JSON.stringify({ action, args }), headers: { "content-type": "application/json" } });
  return await r.json();
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return cors(new Response(null, { status: 204 }));
    if (url.pathname === "/health") return json({ ok: true });

    // POST /api/create  → il Worker genera il code e instrada il DO
    if (req.method === "POST" && url.pathname === "/api/create") {
      const body = await req.json().catch(() => ({}));
      const code = genCode();
      const out = await callRoom(env, code, "create", { ...body, roomCode: code });
      return json(out);
    }
    // POST /api/<CODE>/<action>
    const m = url.pathname.match(/^\/api\/([A-Z0-9]{4,8})\/(join|submitTeam|getState|submitPlan|getResult)$/);
    if (req.method === "POST" && m) {
      const code = m[1].toUpperCase(), action = m[2];
      const args = await req.json().catch(() => ({}));
      const out = await callRoom(env, code, action, args);
      return json(out);
    }
    return json({ err: "endpoint sconosciuto" }, 404);
  },
};
