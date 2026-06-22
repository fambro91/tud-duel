# TUD · Duello online 1v1 — backend (Cloudflare Worker + Durable Object)

Server **autorevole** e deterministico per il duello Cup Final 1v1. Modello:
**si sincronizzano input, non stato**; il server valida, calcola gli assi da
rivelare e risolve con `narrateSeries` (cronaca a quarti). Campo neutro.

## File
- `worker.mjs` — router. Indirizza il DO per `room code`. CORS aperto.
- `room.mjs` — Durable Object: persiste lo stato (SQLite → free tier), instrada.
- `roomcore.mjs` — **macchina a stati PURA** (lobby→building→armed→resolved). Tutta la logica è qui.
- `engine.mjs` — bundle ESM di `engine.js` (validazioni, assi, `narrateSeries`).
- `harness2.mjs` — test a 2 client in Node puro (15 asserzioni). Non si deploya.
- `wrangler.toml` — binding DO + migrazione SQLite (piano FREE).

## Test locale (no Cloudflare)
```
node harness2.mjs        # → 15/15 PASS
```

## Deploy
```
# 1) rigenera engine.mjs da engine.js SE engine.js è cambiato (evita drift):
esbuild ../engine.js --bundle --format=esm --outfile=engine.mjs
# 2) login + deploy:
npx wrangler login
npx wrangler deploy
```
URL risultante: `https://tud-duel.<tuo-subdominio>.workers.dev`

## API (HTTP, JSON)
- `POST /api/create` `{diff,name}` → `{roomCode, seed, slot:"A", token}`
- `POST /api/<CODE>/join` `{name}` → `{seed, slot:"B", token, opponent}`
- `POST /api/<CODE>/submitTeam` `{token, roster:[12 idx], starters:[5 idx], coaching}` → `{ok,status}`
- `POST /api/<CODE>/getState` `{token}` → `{status, [opponentAxes]}`  (assi soli)
- `POST /api/<CODE>/submitPlan` `{token, focus}` → `{ok,status}`
- `POST /api/<CODE>/getResult` `{token}` → `{status, result, teams}`  (reveal completo)

`roster`/`starters` sono **indici** nel pool canonico `TEAMS.flatMap(t=>t.players)`
(stesso ordine client/server → indici condivisi, payload minuscolo, anti-tamper).

## Stato e prossimi passi
- ✅ Backend + protocollo + determinismo + reveal-assi + validazioni: fatti e testati.
- ⏳ **Client UI** in `ud14` (crea/entra, build, reveal assi, Piano Gara, playback cronaca): non ancora cablato → l'online non è ancora giocabile end-to-end.
- ⚠ **Calibrazione**: `DUEL_PLAN_BONUS = 2.5` in `roomcore.mjs` (un counter mirato sposta ~+11pp). Da fissare con un MC dedicato prima del rilascio.
- 🔧 Solo HTTP-poll (`getState`) nell'MVP. WebSocket *hibernatable* per il push "avversario pronto" = ottimizzazione successiva (resta gratis).
