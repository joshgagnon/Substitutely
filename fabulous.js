// Client for the Playing Fabulous backend. Works for any game: copy it next to index.html.
//   const online = fabulous("my-game");   // null where the backend isn't available
//   await online.join("Name");            // creates the guest player on first use
//   await online.submit("board-id", 7);
//   const entries = await online.top("board-id");
//   await online.save(0, data, version);  const {data, version} = await online.load(0);
// Failed calls throw an Error with .status (0 when the server can't be reached) and .code.
function fabulous(game) {
  const live = "https://playing-fabulous.fiddles.workers.dev";
  const base = { "fiddlestickery.com": live, "joshgagnon.github.io": live, localhost: "http://localhost:8787" }[location.hostname];
  if (!base) return null;

  // The token is shared by every game on this site, so a player is one guest across them all.
  const TOKEN = "playing-fabulous.token", PLAYER = "playing-fabulous.player." + game;
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const put = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
  const fail = (message, status, code) => Object.assign(new Error(message), { status, code });

  async function call(method, path, body) {
    let r;
    const token = get(TOKEN);
    try {
      r = await fetch(base + "/v1" + path, {
        method,
        headers: { ...(token && { Authorization: "Bearer " + token }), ...(body !== undefined && { "Content-Type": "application/json" }) },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(12000),
      });
    } catch { throw fail("Can't reach the server.", 0, "offline"); }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw fail(data.error?.message || "Server error.", r.status, data.error?.code || "error");
    return data;
  }

  const g = "/games/" + game, board = id => `${g}/leaderboards/${id}`;
  return {
    // {playerId, displayName} once joined, otherwise null
    get player() { try { return get(TOKEN) && JSON.parse(get(PLAYER)); } catch { return null; } },
    async join(displayName) {
      if (!get(TOKEN)) put(TOKEN, (await call("POST", "/auth/guest")).token);
      const p = await call("PUT", g + "/player", { displayName });
      put(PLAYER, JSON.stringify(p));
      return p;
    },
    // After a 401 the guest can't be recovered. Call this only once the player agrees to start a new one.
    forget() { put(TOKEN, null); put(PLAYER, null); },
    top: async (id, limit = 20) => (await call("GET", `${board(id)}?limit=${limit}`)).entries,
    // Starts and submits together, for boards with no minimum duration.
    async submit(id, score) {
      const { sessionId } = await call("POST", board(id) + "/sessions");
      return call("POST", board(id) + "/scores", { sessionId, score });
    },
    load: slot => call("GET", `${g}/saves/${slot}`),
    save: async (slot, data, expectedVersion) => (await call("PUT", `${g}/saves/${slot}`, { expectedVersion, data })).version,
  };
}
