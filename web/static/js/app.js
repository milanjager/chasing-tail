const $ = (id) => document.getElementById(id);
const fmtTime = (ts) => new Date(ts * 1000).toLocaleTimeString("cs-CZ", { hour: "2-digit", minute: "2-digit" });
const fmtDur = (mins) => mins < 60 ? `${Math.max(0, Math.round(mins))} min` : `${Math.floor(mins / 60)} h ${Math.round(mins % 60)} min`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------------------------------------------------------------- icons (Feather-style)
const PATHS = {
  wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  bt: '<polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/>',
  random: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
  alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  ban: '<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  eyeoff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  crosshair: '<circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/>',
  nav: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-9-1 2-2 3-3.5 3.5C11 7 11 4 9 2 8 6 5 8 5 13c0 5 3 9 7 9z"/>',
  dots: '<circle cx="6" cy="8" r="1.5"/><circle cx="14" cy="6" r="1.5"/><circle cx="10" cy="14" r="1.5"/><circle cx="18" cy="13" r="1.5"/><circle cx="7" cy="19" r="1.5"/><circle cx="16" cy="19" r="1.5"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  chevron: '<polyline points="6 9 12 15 18 9"/>',
  undo: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  signal: '<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
};
const icon = (name) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name] || ""}</svg>`;
function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon));
    el.removeAttribute("data-icon");
  });
}

function srcBadge(source, randomized) {
  let html = source === "bt"
    ? `<span class="src bt" title="Bluetooth LE">${icon("bt")}</span>`
    : `<span class="src wifi" title="Wi-Fi probe request">${icon("wifi")}</span>`;
  if (randomized) html += `<span class="src rnd" title="Náhodná (randomizovaná) MAC">${icon("random")}</span>`;
  return html;
}

// ---------------------------------------------------------------- theme & tiles
const theme = () => document.documentElement.dataset.theme === "dark" ? "dark" : "light";
// Tmavá mapa = OSM dlaždice s CSS filtrem (style.css), bez API klíče.
const makeTiles = () => L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
});
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("cyt-theme", t); } catch (e) { /* private mode */ }
  $("btn-theme").innerHTML = icon(t === "dark" ? "sun" : "moon");
}

const C = { track: "#06b6d4", solo: "#3b82f6", group: "#8b5cf6", warn: "#f43f5e" };
const entityColor = (p) => p.suspicious ? C.warn : p.cluster_id ? C.group : C.solo;
const HEAT_GRADIENT = { 0.2: "#3b82f6", 0.4: "#22d3ee", 0.6: "#facc15", 0.8: "#f97316", 1: "#ef4444" };

// ---------------------------------------------------------------- fetch helpers
async function getJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`chyba ${r.status}`);
  return r.json();
}
async function send(method, url, body) {
  const r = await fetch(url, {
    method, headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || `chyba ${r.status}`);
  return data;
}
const say = (msg) => { $("calib-msg").textContent = msg; };
const personKey = (p) => p.cluster_id ? `c${p.cluster_id}` : p.devices[0].mac;
const personLabel = (p) => p.cluster_id ? `Osoba #${p.cluster_id}` : p.devices[0].mac;

// ---------------------------------------------------------------- forensic math
const gpsOf = (pts) => pts.filter((r) => r.lat != null && r.lon != null);

function haversineKm(a, b) {
  const R = 6371, rad = (x) => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(x));
}

// Úseky mezi zachyceními ≥ 60 s od sebe; posuny < 50 m jsou šum GPS, ne pohyb.
function motionStats(gps) {
  const segs = [];
  let anchor = gps[0];
  for (let i = 1; i < gps.length; i++) {
    const dt = gps[i].ts - anchor.ts;
    if (dt < 60) continue;
    segs.push({ km: haversineKm(anchor, gps[i]), h: dt / 3600 });
    anchor = gps[i];
  }
  if (!segs.length) return null;
  const moving = segs.filter((s) => s.km > 0.05);
  if (!moving.length) return { km: 0, kmh: 0 };
  const speeds = moving.map((s) => s.km / s.h).sort((a, b) => a - b);
  return { km: moving.reduce((a, s) => a + s.km, 0), kmh: speeds[Math.floor(speeds.length / 2)] };
}

function hotspots(gps, grid = 0.0006) {
  const cells = new Map();
  for (const r of gps) {
    const k = `${Math.round(r.lat / grid)},${Math.round(r.lon / grid)}`;
    let c = cells.get(k);
    if (!c) cells.set(k, c = { lat: 0, lon: 0, n: 0, rssi: 0, rn: 0, t0: Infinity, t1: -Infinity });
    c.lat += r.lat; c.lon += r.lon; c.n++;
    if (r.rssi != null) { c.rssi += r.rssi; c.rn++; }
    c.t0 = Math.min(c.t0, r.ts); c.t1 = Math.max(c.t1, r.ts);
  }
  return [...cells.values()]
    .filter((c) => c.n >= 3)
    .map((c) => ({ lat: c.lat / c.n, lon: c.lon / c.n, n: c.n, rssi: c.rn ? Math.round(c.rssi / c.rn) : null, t0: c.t0, t1: c.t1 }))
    .sort((a, b) => b.n - a.n);
}

// Na kolika místech vaší trasy (od prvního zachycení) bylo zařízení také vidět.
function routeCoverage(gps, track) {
  if (!gps.length || !track.length) return null;
  const g = 0.001, cell = (r) => [Math.round(r.lat / g), Math.round(r.lon / g)];
  const t0 = Math.min(...gps.map((r) => r.ts)) - 60;
  const t1 = Math.max(...gps.map((r) => r.ts)) + 60;
  const seen = new Set(gps.map((r) => cell(r).join(",")));
  const visited = new Set(track.filter((r) => r.ts >= t0 && r.ts <= t1).map((r) => cell(r).join(",")));
  if (!visited.size) return null;
  let covered = 0;
  for (const k of visited) {
    const [a, b] = k.split(",").map(Number);
    let hit = false;
    for (let da = -1; da <= 1 && !hit; da++) for (let db = -1; db <= 1 && !hit; db++) hit = seen.has(`${a + da},${b + db}`);
    if (hit) covered++;
  }
  return { covered, total: visited.size, pct: Math.round(covered / visited.size * 100) };
}

function rssiHint(rssi) {
  if (rssi == null) return "bez údaje o signálu";
  if (rssi > -60) return "velmi blízko (do ~5 m)";
  if (rssi > -70) return "blízko (~5–15 m)";
  if (rssi > -80) return "střední vzdálenost (~15–40 m)";
  return "daleko (> 40 m)";
}

function fmtWigleDate(s) {
  if (!s) return "–";
  const m = /^(\d{4})(\d{2})(\d{2})$/.exec(s);
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(s);
  return isNaN(d) ? esc(s) : d.toLocaleDateString("cs-CZ");
}

// ---------------------------------------------------------------- main map
let map, trackLayer, entityLayer, hitLayer, didFit = false;
let selected = null;
let _lastPersons = [];
const layersOn = { track: true, entities: true, hits: true };

function initMap() {
  map = L.map("map").setView([50.0755, 14.4378], 13);
  makeTiles().addTo(map);
  trackLayer = L.layerGroup().addTo(map);
  entityLayer = L.layerGroup().addTo(map);
  hitLayer = L.layerGroup().addTo(map);
}

function toggleLayer(name) {
  layersOn[name] = !layersOn[name];
  const layer = { track: trackLayer, entities: entityLayer, hits: hitLayer }[name];
  layersOn[name] ? map.addLayer(layer) : map.removeLayer(layer);
  document.querySelectorAll(`[data-layer="${name}"]`).forEach((b) => b.classList.toggle("active", layersOn[name]));
}

function markerIcon(p) {
  const cls = p.suspicious ? "susp" : p.cluster_id ? "group" : "";
  const sel = personKey(p) === selected ? " sel" : "";
  const ic = p.cluster_id ? icon("users") : icon(p.devices[0].source === "bt" ? "bt" : "phone");
  const count = p.devices.length > 1 ? `<em>${p.devices.length}</em>` : "";
  return L.divIcon({
    className: "mk-wrap",
    html: `<div class="mk ${cls}${sel}">${ic}${count}</div>`,
    iconSize: [32, 32], iconAnchor: [16, 16], tooltipAnchor: [0, -16],
  });
}

// Entity se stejnou poslední polohou rozprostře do spirály, aby se nepřekrývaly.
function renderEntities(persons) {
  entityLayer.clearLayers();
  const buckets = new Map();
  const shown = persons.filter((p) => p.last_lat != null).slice(0, 80);
  for (const p of shown.slice().reverse()) {
    const k = `${p.last_lat.toFixed(4)},${p.last_lon.toFixed(4)}`;
    const i = buckets.get(k) || 0;
    buckets.set(k, i + 1);
    const r = 0.00013 * Math.sqrt(i), a = i * 2.39996;
    const mk = L.marker([p.last_lat + r * Math.sin(a), p.last_lon + r * Math.cos(a) * 1.5], {
      icon: markerIcon(p),
      zIndexOffset: p.suspicious ? 1000 : p.cluster_id ? 500 : 0,
    });
    mk.bindTooltip(`<b>${esc(personLabel(p))}</b><br>skóre ${p.score.toFixed(2)} · ${p.sightings}× · ${fmtTime(p.last_seen)}`, { direction: "top" });
    mk.on("click", () => openEntity(p));
    mk.addTo(entityLayer);
  }
}

function showHitsOnMainMap(p, gps) {
  hitLayer.clearLayers();
  if (!gps.length) return;
  const color = entityColor(p);
  if (gps.length > 1) L.polyline(gps.map((r) => [r.lat, r.lon]), { color, weight: 2, opacity: 0.6, dashArray: "4 6" }).addTo(hitLayer);
  for (const r of gps) {
    L.circleMarker([r.lat, r.lon], { radius: 3.5, color: "#fff", weight: 1, fillColor: color, fillOpacity: 0.9 }).addTo(hitLayer);
  }
  map.fitBounds(gps.map((r) => [r.lat, r.lon]), { padding: [40, 40], maxZoom: 16 });
}

async function refreshTrack() {
  const pts = await getJSON("/api/track?hours=3");
  trackLayer.clearLayers();
  if (!pts.length) return;
  const latlngs = pts.map((p) => [p.lat, p.lon]).reverse();
  L.polyline(latlngs, { color: C.track, weight: 4, opacity: 0.85, lineCap: "round", lineJoin: "round" }).addTo(trackLayer);
  L.marker(latlngs[latlngs.length - 1], {
    icon: L.divIcon({ className: "mk-wrap", html: '<div class="me-dot"></div>', iconSize: [16, 16], iconAnchor: [8, 8] }),
    zIndexOffset: 2000,
  }).bindTooltip("Vy · aktuální poloha", { direction: "top" }).addTo(trackLayer);
  if (!didFit) { map.fitBounds(latlngs, { padding: [30, 30], maxZoom: 16 }); didFit = true; }
}

// ---------------------------------------------------------------- persons table
function personRow(p) {
  const tr = document.createElement("tr");
  const key = personKey(p);
  if (p.suspicious) tr.classList.add("susp");
  if (key === selected) tr.classList.add("selected");

  const av = p.suspicious ? "susp" : p.cluster_id ? "group" : "";
  const meta = [];
  if (p.cluster_id) meta.push(`<span class="badge group">${icon("link")}${p.devices.length} zař.</span>`);
  if (p.suspicious) meta.push(`<span class="badge susp">${icon("alert")}podezřelé</span>`);
  if (p.follow_minutes >= 5) meta.push(`<span class="badge time${p.follow_minutes >= 60 ? " long" : ""}">${icon("clock")}${fmtDur(p.follow_minutes)}</span>`);

  const devs = p.devices.map((d) => `
    <div class="mac-line">${srcBadge(d.source, d.randomized)}<span class="mac">${esc(d.mac)}</span>
      <button class="icon-btn sm accent js-wigle" data-mac="${esc(d.mac)}" title="WiGLE OSINT">${icon("globe")}</button></div>`).join("");

  const pct = Math.round(p.score * 100);
  tr.innerHTML = `
    <td><div class="ent"><span class="avatar ${av}">${icon(p.cluster_id ? "users" : "user")}</span>
      <div><div class="ent-name">${p.cluster_id ? `Osoba #${p.cluster_id}` : "Samostatné"}</div>
      <div class="ent-meta">${meta.join("")}</div></div></div></td>
    <td>${devs}</td>
    <td><div class="score"><b>${p.score.toFixed(2)}</b><div class="bar"><i style="width:${pct}%"></i></div></div></td>
    <td class="num">${p.sightings}×</td>
    <td class="num">${fmtTime(p.last_seen)}</td>
    <td class="actions"><button class="icon-btn sm warn js-ignore" title="Ignorovat">${icon("ban")}</button></td>`;

  tr.addEventListener("click", () => openEntity(p));
  tr.querySelectorAll(".js-wigle").forEach((btn) => btn.addEventListener("click", (e) => {
    e.stopPropagation();
    openEntity(p, { mac: btn.dataset.mac });
  }));
  tr.querySelector(".js-ignore").addEventListener("click", (e) => { e.stopPropagation(); ignoreEntity(p, "z přehledu"); });
  return tr;
}

function renderPersons() {
  const only = $("only-susp").checked;
  const q = $("q").value.trim().toUpperCase().replaceAll("-", ":");
  const list = _lastPersons.filter((p) =>
    (!only || p.suspicious) &&
    (!q || p.devices.some((d) => d.mac.includes(q)) || personLabel(p).toUpperCase().includes(q)));
  const tbody = $("persons");
  const LIMIT = 80;
  tbody.replaceChildren(...list.slice(0, LIMIT).map(personRow));
  if (!list.length) tbody.innerHTML = '<tr><td colspan="6" class="muted">Nic neodpovídá filtru.</td></tr>';
  $("persons-count").textContent = list.length;
}

async function ignoreEntity(p, label) {
  const macs = p.devices.map((d) => d.mac);
  try {
    await send("POST", "/api/ignored", { macs, label });
    say(`Ignorováno: ${macs.join(", ")}`);
    if (selected === personKey(p)) closeDrawer();
    refreshAll();
  } catch (err) { say(err.message); }
}

// ---------------------------------------------------------------- forensic drawer
const D = {
  p: null, pts: [], track: [], filter: "all",
  layers: { heat: true, points: false, path: false, track: true },
  weight: "count", heatMap: null, heatGroup: null, miniMaps: [], wigleOpen: new Set(),
};

async function openEntity(p, opts = {}) {
  const key = personKey(p);
  selected = key;
  D.p = p;
  D.filter = opts.mac && p.devices.length > 1 ? opts.mac : "all";
  D.wigleOpen = new Set(opts.mac ? [opts.mac] : []);
  renderPersons();
  renderEntities(_lastPersons);
  $("map-hint").textContent = `Načítám výskyty ${personLabel(p)}…`;

  let pts, track;
  try {
    [pts, track] = await Promise.all([
      getJSON(`/api/entity/${encodeURIComponent(key)}/sightings`),
      getJSON("/api/track?hours=24"),
    ]);
  } catch (e) {
    $("map-hint").textContent = `Nepodařilo se načíst výskyty: ${e.message}`;
    return;
  }
  if (selected !== key) return;
  D.pts = pts;
  D.track = track.slice().reverse();
  const gps = gpsOf(pts);
  $("map-hint").textContent = `${personLabel(p)}: ${pts.length} zachycení, z toho ${gps.length} s GPS.`;
  showHitsOnMainMap(p, gps);
  renderDrawer();
  const drawer = $("drawer");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  setTimeout(() => D.heatMap && D.heatMap.invalidateSize(), 300);
}

function closeDrawer() {
  const drawer = $("drawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  selected = null;
  D.p = null;
  hitLayer.clearLayers();
  $("map-hint").textContent = "Klikněte na entitu v seznamu nebo na pin pro forenzní analýzu.";
  renderPersons();
  renderEntities(_lastPersons);
}

const filteredPts = () => D.filter === "all" ? D.pts : D.pts.filter((r) => r.mac === D.filter);

function destroyMaps() {
  if (D.heatMap) { D.heatMap.remove(); D.heatMap = null; D.heatGroup = null; }
  D.miniMaps.forEach((m) => m.remove());
  D.miniMaps = [];
}

function renderDrawer() {
  destroyMaps();
  const p = D.p;
  const pct = Math.round(p.score * 100);
  const av = p.suspicious ? "susp" : p.cluster_id ? "group" : "";
  const ringColor = p.suspicious ? "var(--warn)" : p.cluster_id ? "var(--group)" : "var(--accent)";
  const counts = {};
  for (const r of D.pts) counts[r.mac] = (counts[r.mac] || 0) + 1;

  const chips = p.devices.length > 1 ? `
    <div class="chips" id="dev-chips">
      <button class="fchip${D.filter === "all" ? " active" : ""}" data-f="all">Celá osoba <small>${D.pts.length}</small></button>
      ${p.devices.map((d) => `<button class="fchip${D.filter === d.mac ? " active" : ""}" data-f="${esc(d.mac)}">
        ${srcBadge(d.source, false)}<span class="mac">${esc(d.mac)}</span><small>${counts[d.mac] || 0}</small></button>`).join("")}
    </div>` : "";

  const body = $("drawer-body");
  body.innerHTML = `
    <div class="dr-head">
      <span class="avatar ${av}">${icon(p.cluster_id ? "users" : "user")}</span>
      <div class="dr-title">
        <div class="dr-name">${esc(personLabel(p))}${p.suspicious ? `<span class="badge susp">${icon("alert")}podezřelé</span>` : ""}</div>
        <div class="dr-sub">${p.cluster_id ? `${p.devices.length} zařízení se pohybuje spolu → pravděpodobně jedna osoba` : "Samostatné zařízení"}</div>
      </div>
      <div class="ring" title="Skóre sledování">
        <svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--bg-2)" stroke-width="3.2"/>
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="${ringColor}" stroke-width="3.2" stroke-linecap="round"
            stroke-dasharray="${pct} ${100 - pct}" pathLength="100"/></svg>
        <b>${p.score.toFixed(2)}</b>
      </div>
      <button class="icon-btn" id="dr-close" title="Zavřít (Esc)">${icon("x")}</button>
    </div>

    <div class="dr-body">
      <section class="dr-sec">
        <h3>${icon("flame")}Heatmapa výskytů</h3>
        ${chips}
        <div class="heat-box" style="margin-top:${chips ? 10 : 0}px">
          <div id="heat-map"></div>
          <div class="heat-bar">
            <div class="seg" id="heat-layers">
              <button class="seg-btn" data-l="heat">${icon("flame")}Heat</button>
              <button class="seg-btn" data-l="points">${icon("dots")}Body</button>
              <button class="seg-btn" data-l="path">${icon("route")}Pohyb</button>
              <button class="seg-btn" data-l="track">${icon("nav")}Vaše trasa</button>
            </div>
            <div class="seg" id="heat-weight" title="Co určuje intenzitu">
              <button class="seg-btn" data-w="count">Počet</button>
              <button class="seg-btn" data-w="rssi">${icon("signal")}Signál</button>
            </div>
          </div>
        </div>
        <p class="heat-note">Poloha výskytu = vaše GPS poloha v okamžiku zachycení. Váha „Signál“ zvýrazní místa, kde bylo zařízení nejblíž.</p>
      </section>

      <section class="dr-sec"><h3>${icon("activity")}Analýza</h3><div class="kpis" id="kpis"></div></section>
      <section class="dr-sec"><h3>${icon("target")}Hotspoty <span class="chip" id="hs-count"></span></h3><ul class="hotspots" id="hotspots"></ul></section>
      <section class="dr-sec"><h3>${icon("clock")}Časová osa</h3><div id="timeline"></div></section>

      <section class="dr-sec">
        <h3>${icon(p.cluster_id ? "link" : "phone")}Zařízení</h3>
        <div class="devs">${p.devices.map((d) => `
          <div class="dev" data-mac="${esc(d.mac)}">
            <div class="dev-row">${srcBadge(d.source, d.randomized)}<span class="mac">${esc(d.mac)}</span>
              <small>${d.sightings}× · od ${fmtTime(d.first_seen)}</small>
              <button class="btn small js-wigle">${icon("globe")}WiGLE</button>
            </div>
            <div class="wigle" hidden></div>
          </div>`).join("")}
        </div>
      </section>

      <div class="dr-actions">
        <button class="btn danger" id="dr-ignore">${icon("ban")}Ignorovat ${p.devices.length > 1 ? "osobu" : "zařízení"}</button>
        <button class="btn ghost" id="dr-close2">${icon("x")}Zavřít</button>
      </div>
    </div>`;

  body.querySelectorAll("#dev-chips .fchip").forEach((b) => b.addEventListener("click", () => {
    D.filter = b.dataset.f;
    body.querySelectorAll("#dev-chips .fchip").forEach((x) => x.classList.toggle("active", x === b));
    renderAnalysis();
    renderHeat(true);
  }));
  body.querySelectorAll("#heat-layers .seg-btn").forEach((b) => {
    b.classList.toggle("active", D.layers[b.dataset.l]);
    b.addEventListener("click", () => {
      D.layers[b.dataset.l] = !D.layers[b.dataset.l];
      b.classList.toggle("active", D.layers[b.dataset.l]);
      renderHeat(false);
    });
  });
  body.querySelectorAll("#heat-weight .seg-btn").forEach((b) => {
    b.classList.toggle("active", D.weight === b.dataset.w);
    b.addEventListener("click", () => {
      D.weight = b.dataset.w;
      body.querySelectorAll("#heat-weight .seg-btn").forEach((x) => x.classList.toggle("active", x === b));
      renderHeat(false);
    });
  });
  body.querySelectorAll(".dev").forEach((el) => {
    el.querySelector(".js-wigle").addEventListener("click", () => toggleWigle(el));
    if (D.wigleOpen.has(el.dataset.mac)) toggleWigle(el);
  });
  $("dr-close").addEventListener("click", closeDrawer);
  $("dr-close2").addEventListener("click", closeDrawer);
  $("dr-ignore").addEventListener("click", () => ignoreEntity(p, "z vyšetřování"));

  D.heatMap = L.map("heat-map", { zoomControl: true, attributionControl: true });
  makeTiles().addTo(D.heatMap);
  D.heatGroup = L.layerGroup().addTo(D.heatMap);
  renderAnalysis();
  renderHeat(true);
}

function renderHeat(fit) {
  if (!D.heatMap) return;
  const g = D.heatGroup;
  g.clearLayers();
  const gps = gpsOf(filteredPts());
  const color = entityColor(D.p);
  const hs = hotspots(gps);

  if (D.layers.track && D.track.length > 1) {
    L.polyline(D.track.map((r) => [r.lat, r.lon]), { color: C.track, weight: 3, opacity: 0.55, dashArray: "2 7", lineCap: "round" }).addTo(g);
  }
  if (D.layers.heat && gps.length) {
    const peak = hs.length ? hs[0].n : gps.length;
    const rssiW = (r) => r.rssi == null ? 0.4 : Math.min(1, Math.max(0.08, (r.rssi + 95) / 40));
    const data = gps.map((r) => [r.lat, r.lon, D.weight === "rssi" ? rssiW(r) : 1]);
    const max = Math.max(1, peak * (D.weight === "rssi" ? 0.35 : 0.55));
    L.heatLayer(data, { radius: 26, blur: 22, maxZoom: 17, minOpacity: 0.3, max, gradient: HEAT_GRADIENT }).addTo(g);
  }
  if (D.layers.path && gps.length > 1) {
    L.polyline(gps.map((r) => [r.lat, r.lon]), { color, weight: 2.5, opacity: 0.85 }).addTo(g);
  }
  if (D.layers.points) {
    for (const r of gps) {
      L.circleMarker([r.lat, r.lon], { radius: 4, color: "#fff", weight: 1, fillColor: color, fillOpacity: 0.95 })
        .bindTooltip(`${fmtTime(r.ts)}${r.rssi != null ? ` · ${r.rssi} dBm` : ""}<br><span class="mac">${esc(r.mac)}</span>`)
        .addTo(g);
    }
  }
  hs.slice(0, 5).forEach((h, i) => {
    L.marker([h.lat, h.lon], {
      icon: L.divIcon({ className: "mk-wrap", html: `<div class="hs-pin">${i + 1}</div>`, iconSize: [18, 18], iconAnchor: [-6, 24] }),
      zIndexOffset: 1000,
    }).bindTooltip(`Hotspot ${i + 1}: ${h.n}× · ${fmtTime(h.t0)}–${fmtTime(h.t1)}`, { direction: "top" }).addTo(g);
  });

  if (fit) {
    const pts = gps.length ? gps : D.track;
    if (pts.length) D.heatMap.fitBounds(pts.map((r) => [r.lat, r.lon]), { padding: [24, 24], maxZoom: 17 });
    else D.heatMap.setView([50.0755, 14.4378], 13);
  }
}

function renderAnalysis() {
  const pts = filteredPts();
  const gps = gpsOf(pts);
  const ts = pts.map((r) => r.ts);
  const t0 = ts.length ? Math.min(...ts) : null, t1 = ts.length ? Math.max(...ts) : null;
  const span = t0 != null ? (t1 - t0) / 60 : 0;
  const cov = routeCoverage(gps, D.track);
  const mo = gps.length > 2 ? motionStats(gps) : null;
  const v = mo ? mo.kmh : null;
  const rssis = pts.map((r) => r.rssi).filter((x) => x != null);
  const avgRssi = rssis.length ? Math.round(rssis.reduce((a, b) => a + b, 0) / rssis.length) : null;

  const covWarn = cov && cov.total >= 3 && cov.pct >= 50;
  const motion = mo == null ? ["–", "málo GPS dat"] :
    mo.km === 0 ? ["stojí", "zachyceno stále na stejném místě"] :
    [`~${Math.round(v)} km/h`, `${v > 25 ? "vozidlo" : "chůze"} · s vámi urazil ~${mo.km.toFixed(1)} km`];

  $("kpis").innerHTML = `
    <div class="kpi${covWarn ? " warn" : ""}">
      <label>${icon("route")}Pokrytí vaší trasy</label>
      <b>${cov ? cov.pct + " %" : "–"}</b>
      <small>${cov ? `${cov.covered} z ${cov.total} míst, kudy jste šli` : "bez GPS dat"}</small>
      ${cov ? `<div class="meter"><i style="width:${cov.pct}%"></i></div>` : ""}
    </div>
    <div class="kpi${span >= 60 ? " warn" : ""}">
      <label>${icon("clock")}Doba v blízkosti</label>
      <b>${t0 != null ? fmtDur(span) : "–"}</b>
      <small>${t0 != null ? `${fmtTime(t0)} – ${fmtTime(t1)}` : ""}</small>
    </div>
    <div class="kpi${v != null && v > 25 ? " warn" : ""}">
      <label>${icon("activity")}Pohyb</label>
      <b>${motion[0]}</b><small>${motion[1]}</small>
    </div>
    <div class="kpi">
      <label>${icon("signal")}Signál</label>
      <b>${avgRssi != null ? avgRssi + " dBm" : "–"}</b>
      <small>${pts.length}× zachyceno · ${rssiHint(avgRssi)}</small>
    </div>`;

  const hs = hotspots(gps);
  $("hs-count").textContent = hs.length ? `${hs.length} míst` : "";
  const list = $("hotspots");
  list.innerHTML = hs.length ? hs.slice(0, 5).map((h, i) => `
    <li data-i="${i}">
      <span class="rank">${i + 1}</span>
      <div><div class="hs-main">${fmtTime(h.t0)} – ${fmtTime(h.t1)} · ${fmtDur((h.t1 - h.t0) / 60)}</div>
        <div class="hs-sub">${h.lat.toFixed(5)}, ${h.lon.toFixed(5)}${h.rssi != null ? ` · ø ${h.rssi} dBm` : ""}</div></div>
      <span class="hs-n">${h.n}×</span>
    </li>`).join("") : '<li class="muted small" style="cursor:default">Žádné místo s ≥ 3 zachyceními.</li>';
  list.querySelectorAll("li[data-i]").forEach((li) => li.addEventListener("click", () => {
    const h = hs[+li.dataset.i];
    D.heatMap.flyTo([h.lat, h.lon], 18, { duration: 0.6 });
  }));

  $("timeline").innerHTML = timelineHTML(pts);
}

function timelineHTML(pts) {
  if (!pts.length) return '<p class="muted small">Žádná data.</p>';
  const now = Date.now() / 1000;
  const ts = pts.map((r) => r.ts);
  const start = Math.min(...ts);
  const last = Math.max(...ts);
  const end = now - last < 15 * 60 ? now : last;
  const N = 48, span = Math.max(60, end - start);
  const buckets = new Array(N).fill(0);
  for (const t of ts) buckets[Math.min(N - 1, Math.floor((t - start) / span * N))]++;
  const max = Math.max(...buckets);
  const bars = buckets.map((b, i) => {
    const a = start + span * i / N, z = start + span * (i + 1) / N;
    return `<i class="${b ? "" : "zero"}" style="height:${b ? Math.max(8, Math.round(b / max * 100)) : 4}%" title="${fmtTime(a)}–${fmtTime(z)}: ${b}×"></i>`;
  }).join("");
  return `<div class="tl${D.p.suspicious ? " susp" : ""}">${bars}</div>
    <div class="tl-labels"><span>${fmtTime(start)}</span><span>${fmtTime(start + span / 2)}</span><span>${end === now ? "nyní" : fmtTime(end)}</span></div>`;
}

async function toggleWigle(devEl) {
  const box = devEl.querySelector(".wigle");
  const mac = devEl.dataset.mac;
  if (!box.hidden) { box.hidden = true; D.wigleOpen.delete(mac); return; }
  box.hidden = false;
  D.wigleOpen.add(mac);
  if (box.dataset.loaded) return;
  box.innerHTML = '<span class="muted">Dotazuji WiGLE…</span>';
  try {
    const d = await getJSON(`/api/wigle/${encodeURIComponent(mac)}`);
    const rows = [
      ["Výrobce", `${esc(d.manufacturer || "neznámý")} <span class="badge ${d.wigle_simulated ? "sim" : "ok"}">${d.wigle_simulated ? "simulace" : "WiGLE live"}</span>`],
      d.bt_name ? ["BT název", esc(d.bt_name)] : null,
      d.ssids && d.ssids.length ? ["Hledané sítě", d.ssids.map(esc).join(", ")] : null,
      d.ssid ? ["SSID", esc(d.ssid)] : null,
      d.encryption ? ["Šifrování", esc(d.encryption)] : null,
      ["Záznamů ve WiGLE", (d.db_sightings || 0).toLocaleString("cs-CZ")],
      d.first_seen ? ["Poprvé ve WiGLE", fmtWigleDate(d.first_seen)] : null,
      d.location_label ? ["Známá poloha", esc(d.location_label)] : null,
    ].filter(Boolean);
    box.innerHTML = `<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
      ${d.lat != null ? '<div class="wigle-map"></div>' : '<p class="muted small" style="margin:8px 0 0">WiGLE pro toto zařízení neuvádí polohu.</p>'}`;
    box.dataset.loaded = "1";
    if (d.lat != null) {
      const m = L.map(box.querySelector(".wigle-map"), { zoomControl: false, attributionControl: false }).setView([d.lat, d.lon], 15);
      makeTiles().addTo(m);
      L.circleMarker([d.lat, d.lon], { radius: 9, color: "#fff", weight: 2, fillColor: C.warn, fillOpacity: 0.9 })
        .bindTooltip(esc(d.location_label || mac)).addTo(m);
      D.miniMaps.push(m);
    }
  } catch (e) {
    box.innerHTML = `<span class="err">WiGLE není dostupné: ${esc(e.message)}</span>`;
  }
}

// ---------------------------------------------------------------- other panels
async function refreshPersons() {
  _lastPersons = await getJSON("/api/persons");
  renderPersons();
  if (layersOn.entities) renderEntities(_lastPersons);
}

async function refreshStats() {
  const s = await getJSON("/api/stats");
  $("s-devices").textContent = s.devices;
  $("s-persons").textContent = s.persons;
  $("s-groups").textContent = s.groups;
  $("s-suspicious").textContent = s.suspicious;
  $("s-ignored").textContent = s.ignored;
  $("stat-susp").classList.toggle("hot", s.suspicious > 0);
}

let ambientCount = 0;
async function refreshAmbient() {
  const a = await getJSON(`/api/ambient?minutes=${$("amb-minutes").value}`);
  ambientCount = a.count;
  $("amb-count").innerHTML = `<b>${a.count}</b> zař. k odrušení`;
  $("amb-ignore").disabled = a.count === 0;
}

const SOURCE = { baseline: "odrušení", manual: "ručně" };
async function refreshIgnored() {
  const rows = await getJSON("/api/ignored");
  $("ign-count").textContent = rows.length;
  const tbody = $("ignored");
  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="5" class="muted">Seznam je prázdný.</td></tr>';
    return;
  }
  tbody.replaceChildren(...rows.map((r) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td><span class="mac">${esc(r.mac)}</span></td><td>${esc(r.label || "")}</td>
      <td><span class="chip">${SOURCE[r.source] || esc(r.source)}</span></td>
      <td class="muted small">${new Date(r.added_at * 1000).toLocaleString("cs-CZ", { dateStyle: "short", timeStyle: "short" })}</td>
      <td style="text-align:right"><button class="btn small">${icon("undo")}Vrátit</button></td>`;
    tr.querySelector("button").addEventListener("click", async () => {
      await send("DELETE", `/api/ignored/${encodeURIComponent(r.mac)}`);
      say(`${r.mac} se znovu vyhodnocuje.`);
      refreshAll();
    });
    return tr;
  }));
}

async function refreshAlerts() {
  const alerts = await getJSON("/api/alerts");
  $("alerts").innerHTML = alerts.length
    ? alerts.map((a) => `<li><span class="al-ic">${icon("alert")}</span>
        <time>${new Date(a.ts * 1000).toLocaleString("cs-CZ")}</time>
        <span class="al-msg">${esc(a.message).replace(/([0-9A-F]{2}(?::[0-9A-F]{2}){5})/g, '<span class="mac">$1</span>')}</span></li>`).join("")
    : '<li class="muted">Žádná upozornění.</li>';
}

async function downloadReport() {
  try {
    const data = await getJSON("/api/report");
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `chasing-tail-${new Date().toISOString().slice(0, 16).replace(/[T:]/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  } catch (e) { say("Export selhal: " + e.message); }
}

async function refreshAll() {
  try {
    await Promise.all([refreshStats(), refreshPersons(), refreshAlerts(), refreshTrack(), refreshAmbient(), refreshIgnored()]);
    $("updated").textContent = "živě · " + new Date().toLocaleTimeString("cs-CZ");
    $("live").classList.remove("err");
  } catch (e) {
    $("updated").textContent = "nelze načíst data";
    $("live").classList.add("err");
  }
}

// ---------------------------------------------------------------- init
hydrateIcons();
setTheme(theme());
initMap();
$("btn-theme").addEventListener("click", () => setTheme(theme() === "dark" ? "light" : "dark"));
$("only-susp").addEventListener("change", renderPersons);
$("q").addEventListener("input", renderPersons);
document.querySelectorAll("[data-layer]").forEach((btn) => btn.addEventListener("click", () => toggleLayer(btn.dataset.layer)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && D.p) closeDrawer(); });
$("btn-export").addEventListener("click", downloadReport);
$("amb-minutes").addEventListener("change", refreshAmbient);
$("amb-ignore").addEventListener("click", async () => {
  const sel = $("amb-minutes");
  const label = sel.options[sel.selectedIndex].text;
  if (!confirm(`Ignorovat ${ambientCount} zařízení viděných za ${label}?\n\nUdělejte to ve chvíli klidu.`)) return;
  try {
    const r = await send("POST", "/api/ambient/ignore", { minutes: Number(sel.value) });
    say(`Odrušeno ${r.added} zařízení.`);
    refreshAll();
  } catch (err) { say(err.message); }
});
$("amb-clear").addEventListener("click", async () => {
  if (!confirm("Zrušit odrušení? Zařízení přidaná ručně zůstanou.")) return;
  const r = await send("DELETE", "/api/ambient");
  say(`Vráceno ${r.removed} zařízení z odrušení.`);
  refreshAll();
});
$("ign-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await send("POST", "/api/ignored", { macs: [$("ign-mac").value], label: $("ign-label").value });
    say(`${$("ign-mac").value.trim().toUpperCase().replaceAll("-", ":")} přidáno.`);
    $("ign-mac").value = ""; $("ign-label").value = "";
    refreshAll();
  } catch (err) { say(err.message === "neplatná MAC adresa" ? "Neplatná MAC adresa, formát AA:BB:CC:DD:EE:FF." : err.message); }
});

refreshAll();
setInterval(refreshAll, 10000);
