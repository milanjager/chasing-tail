const $ = (id) => document.getElementById(id);
const fmtTime = (ts) => new Date(ts * 1000).toLocaleTimeString("cs-CZ", { hour: "2-digit", minute: "2-digit" });
const fmtDur = (mins) => mins < 60 ? `${Math.round(mins)} min` : `${Math.floor(mins / 60)} h ${Math.round(mins % 60)} min`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---- SVG icon library ----
const IC = {
  wifi: `<svg class="src-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="20" r="2"/><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M6.3 15.3a8 8 0 0111.4 0"/><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M2 11a14 14 0 0120 0"/></svg>`,
  bt: `<svg class="src-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.71 7.71L12 2h-1v7.59L6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 11 14.41V22h1l5.71-5.71-4.3-4.29 4.3-4.29zM13 5.83l1.88 1.88L13 9.59V5.83zm1.88 10.46L13 18.17v-3.76l1.88 1.88z"/></svg>`,
  random: `<svg class="src-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
  susp: `<svg class="src-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L2 20h20L12 2zm0 3.5l7.5 13H4.5L12 5.5zM11 10v4h2v-4zm0 5v2h2v-2z"/></svg>`,
  speed: `<svg class="src-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.38 8.57l-1.23 1.85a8 8 0 01-.22 7.58H5.07A8 8 0 0115.58 6.85l1.85-1.23A10 10 0 003.35 19a2 2 0 001.72 1h13.85a2 2 0 001.74-1 10 10 0 00-.27-10.44z"/><path d="M10.59 15.41a2 2 0 002.83 0l5.66-8.49-8.49 5.66a2 2 0 000 2.83z"/></svg>`,
  dwell: `<svg class="src-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
  clock: `<svg class="src-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>`,
  export: `<svg class="src-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5v-2z"/></svg>`,
};

function personSVG(size) { return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="white" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M6 21v-2a6 6 0 0112 0v2"/></svg>`; }
function personsSVG(size) { return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="white" aria-hidden="true"><circle cx="9" cy="7" r="3"/><path d="M3 21v-2a5 5 0 0110 0v2"/><circle cx="17" cy="7" r="3" opacity=".6"/><path d="M13 21v-2a5 5 0 0110 0v2" opacity=".6"/></svg>`; }
function deviceSVG(size) { return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="17" r="1" fill="white"/></svg>`; }

// ---- Source icon helper ----
function srcIcon(source, randomized) {
  let html = "";
  if (source === "wifi") html += `<span class="tag src tag-wifi" title="Wi-Fi probe">${IC.wifi}</span>`;
  else if (source === "bt") html += `<span class="tag src tag-bt" title="Bluetooth">${IC.bt}</span>`;
  if (randomized) html += `<span class="tag src" title="Náhodná (randomizovaná) MAC">${IC.random}</span>`;
  return html;
}

// ---- WiGLE panel ----
let wiglePanel = null;
function ensureWiglePanel() {
  if (wiglePanel) return wiglePanel;
  wiglePanel = document.createElement("div");
  wiglePanel.id = "wigle-panel";
  wiglePanel.innerHTML = `<div class="wigle-head"><span id="wigle-title">WiGLE OSINT</span><button id="wigle-close">✕</button></div><div id="wigle-body"></div>`;
  document.body.appendChild(wiglePanel);
  wiglePanel.querySelector("#wigle-close").addEventListener("click", () => { wiglePanel.style.display = "none"; });
  return wiglePanel;
}

async function showWigle(mac, source) {
  const panel = ensureWiglePanel();
  panel.style.display = "block";
  const body = panel.querySelector("#wigle-body");
  const title = panel.querySelector("#wigle-title");
  title.textContent = `WiGLE · ${mac}`;
  body.innerHTML = '<p class="wigle-loading">Načítám…</p>';
  try {
    const d = await getJSON(`/api/wigle/${encodeURIComponent(mac)}`);
    const sim = d.wigle_simulated ? ' <span class="tag src">[sim]</span>' : ' <span class="tag group">[live]</span>';
    let html = `<table class="wigle-table">`;
    html += `<tr><th>Výrobce</th><td>${esc(d.manufacturer || "–")}${sim}</td></tr>`;
    if (d.bt_name) html += `<tr><th>BT název</th><td>${esc(d.bt_name)}</td></tr>`;
    if (d.ssids?.length) html += `<tr><th>Probe SSID</th><td>${d.ssids.map(esc).join(", ")}</td></tr>`;
    if (d.ssid) html += `<tr><th>SSID</th><td>${esc(d.ssid)}</td></tr>`;
    if (d.encryption) html += `<tr><th>Šifrování</th><td>${esc(d.encryption)}</td></tr>`;
    if (d.db_sightings) html += `<tr><th>Výskyty v DB</th><td>${d.db_sightings.toLocaleString("cs-CZ")}</td></tr>`;
    if (d.first_seen) html += `<tr><th>První výskyt</th><td>${esc(d.first_seen)}</td></tr>`;
    if (d.location_label) html += `<tr><th>Poloha v DB</th><td>${esc(d.location_label)}</td></tr>`;
    else if (d.lat) html += `<tr><th>GPS v DB</th><td>${d.lat.toFixed(4)}, ${d.lon.toFixed(4)}</td></tr>`;
    html += `</table>`;
    if (d.lat) html += `<div id="wigle-map"></div>`;
    body.innerHTML = html;
    if (d.lat) {
      const wm = L.map("wigle-map").setView([d.lat, d.lon], 15);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(wm);
      L.circleMarker([d.lat, d.lon], { radius: 10, color: "#dc2626", fillOpacity: 0.8 })
        .bindTooltip(d.location_label || mac).addTo(wm);
    }
  } catch (e) {
    body.innerHTML = `<p class="wigle-err">Nepodařilo se načíst data: ${esc(e.message)}</p>`;
  }
}

// ---- Map ----
let map, trackLayer, hitLayer, entityLayer, dwellLayer, selected = null;
let layersActive = { track: true, entities: true, hits: true };

function initMap() {
  map = L.map("map").setView([50.0755, 14.4378], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "© OpenStreetMap",
  }).addTo(map);
  trackLayer  = L.layerGroup().addTo(map);
  entityLayer = L.layerGroup().addTo(map);
  hitLayer    = L.layerGroup().addTo(map);
  dwellLayer  = L.layerGroup().addTo(map);
}

function toggleLayer(name) {
  layersActive[name] = !layersActive[name];
  const on = layersActive[name];
  if (name === "hits") {
    on ? (map.addLayer(hitLayer), map.addLayer(dwellLayer))
       : (map.removeLayer(hitLayer), map.removeLayer(dwellLayer));
  } else {
    const layer = name === "track" ? trackLayer : entityLayer;
    on ? map.addLayer(layer) : map.removeLayer(layer);
  }
  document.querySelectorAll(`[data-layer="${name}"]`).forEach(b => b.classList.toggle("active", on));
}

// ---- Entity markers ----
function createEntityMarker(p) {
  const susp = p.suspicious;
  const cluster = !!p.cluster_id;
  const cls = `entity-marker${susp ? " susp" : cluster ? " cluster" : " solo"}`;
  const pulse = susp ? `<div class="marker-pulse"></div>` : "";
  const icon = cluster ? personsSVG(18) : deviceSVG(18);
  return L.divIcon({
    className: "entity-dv",
    html: `<div class="${cls}">${pulse}<div class="marker-icon">${icon}</div></div>`,
    iconSize: [34, 42],
    iconAnchor: [17, 42],
    popupAnchor: [0, -44],
  });
}

function showAllEntities(persons) {
  entityLayer.clearLayers();
  for (const p of persons) {
    if (p.last_lat == null) continue;
    const mk = L.marker([p.last_lat, p.last_lon], { icon: createEntityMarker(p) });
    const lbl = p.cluster_id ? `Osoba #${p.cluster_id}` : p.devices[0].mac;
    mk.bindTooltip(`<b>${esc(lbl)}</b> · skóre ${p.score.toFixed(2)}`);
    mk.on("click", () => { selected = personKey(p); showPerson(p); refreshPersonsTable(_lastPersons); });
    mk.addTo(entityLayer);
  }
}

// ---- Forensic math ----
function haversineKm(a, b) {
  const R = 6371, rad = x => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(x));
}

function calcMaxSpeed(pts) {
  const gps = pts.filter(p => p.lat != null);
  if (gps.length < 2) return null;
  let maxKmh = 0;
  for (let i = 1; i < gps.length; i++) {
    const dt = (gps[i].ts - gps[i - 1].ts) / 3600;
    if (dt < 1 / 3600) continue;
    maxKmh = Math.max(maxKmh, haversineKm(gps[i - 1], gps[i]) / dt);
  }
  return Math.round(maxKmh);
}

function detectDwells(pts, gridDeg = 0.0004) {
  const gps = pts.filter(p => p.lat != null);
  const cells = {};
  for (const p of gps) {
    const key = `${Math.round(p.lat / gridDeg)},${Math.round(p.lon / gridDeg)}`;
    if (!cells[key]) cells[key] = { lats: [], lons: [], count: 0, tsMin: Infinity, tsMax: -Infinity };
    cells[key].lats.push(p.lat);
    cells[key].lons.push(p.lon);
    cells[key].count++;
    cells[key].tsMin = Math.min(cells[key].tsMin, p.ts);
    cells[key].tsMax = Math.max(cells[key].tsMax, p.ts);
  }
  return Object.values(cells)
    .filter(c => c.count >= 3)
    .map(c => ({
      lat: c.lats.reduce((a, b) => a + b) / c.lats.length,
      lon: c.lons.reduce((a, b) => a + b) / c.lons.length,
      count: c.count,
      duration: Math.round((c.tsMax - c.tsMin) / 60),
    }))
    .sort((a, b) => b.count - a.count);
}

function renderTimeline(pts, winStart, winEnd) {
  const span = winEnd - winStart;
  if (span <= 0) return "";
  const N = 60;
  const buckets = new Array(N).fill(0);
  for (const p of pts) {
    if (p.ts < winStart || p.ts > winEnd) continue;
    const idx = Math.min(N - 1, Math.floor((p.ts - winStart) / span * N));
    buckets[idx]++;
  }
  const max = Math.max(...buckets, 1);
  const bars = buckets.map(b => `<div class="tl-bar" style="height:${Math.round(b / max * 100)}%"></div>`).join("");
  const ft = ts => new Date(ts * 1000).toLocaleTimeString("cs-CZ", { hour: "2-digit", minute: "2-digit" });
  return `<div class="timeline-strip">
    <div class="tl-labels"><span>${ft(winStart)}</span><span>nyní</span></div>
    <div class="tl-bars">${bars}</div>
  </div>`;
}

// ---- Fetch helpers ----
async function getJSON(url) {
  const r = await fetch(url);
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
function say(msg) { $("calib-msg").textContent = msg; }
function personKey(p) { return p.cluster_id ? `c${p.cluster_id}` : p.devices[0].mac; }

// ---- Person row ----
let _lastPersons = [];

function personRow(p) {
  const tr = document.createElement("tr");
  if (p.suspicious) tr.classList.add("susp");
  const key = personKey(p);
  if (key === selected) tr.classList.add("selected");
  const isCluster = !!p.cluster_id;

  const entityLabel = isCluster
    ? `<span class="entity-label">${personsSVG(14)} Osoba #${p.cluster_id}<span class="tag group">${p.devices.length}×</span></span>`
    : `<span class="entity-label">${deviceSVG(14)} Solo</span>`;

  const suspBadge = p.suspicious ? `<span class="tag susp">⚠</span>` : "";
  const followBadge = p.follow_minutes > 5
    ? `<span class="follow-badge${p.follow_minutes > 60 ? " long" : ""}">${IC.clock}${fmtDur(p.follow_minutes)}</span>`
    : "";

  const devs = p.devices.map(d =>
    `<span class="mac">${esc(d.mac)}${srcIcon(d.source, d.randomized)}<button class="btn small wigle-btn" data-mac="${esc(d.mac)}" data-src="${esc(d.source)}" title="WiGLE OSINT">WiGLE</button></span>`
  ).join("");

  const pct = Math.round(p.score * 100);
  tr.innerHTML = `
    <td>${entityLabel}${suspBadge}${followBadge}</td>
    <td>${devs}</td>
    <td>${p.score.toFixed(2)}<div class="bar"><i style="width:${pct}%"></i></div></td>
    <td>${p.sightings}</td>
    <td>${fmtTime(p.last_seen)}</td>
    <td><button class="btn small btn-ignore" title="Ignorovat">🚫</button></td>`;

  tr.querySelectorAll(".wigle-btn").forEach(btn =>
    btn.addEventListener("click", (e) => { e.stopPropagation(); showWigle(btn.dataset.mac, btn.dataset.src); })
  );
  tr.addEventListener("click", () => { selected = key; showPerson(p); refreshPersonsTable(_lastPersons); });
  tr.querySelector(".btn-ignore").addEventListener("click", async (e) => {
    e.stopPropagation();
    const macs = p.devices.map(d => d.mac);
    try {
      await send("POST", "/api/ignored", { macs, label: "z přehledu" });
      say(`Ignorováno: ${macs.join(", ")}`);
      if (selected === key) {
        selected = null;
        hitLayer.clearLayers(); dwellLayer.clearLayers();
        $("forensic-panel").style.display = "none";
      }
      refreshAll();
    } catch (err) { say(err.message); }
  });
  return tr;
}

function refreshPersonsTable(persons) {
  const only = $("only-susp").checked;
  const filtered = only ? persons.filter(p => p.suspicious) : persons;
  const tbody = $("persons");
  tbody.replaceChildren(...filtered.slice(0, 60).map(personRow));
  if (!filtered.length) tbody.innerHTML = '<tr><td colspan="6" class="muted">Zatím nic.</td></tr>';
}

// ---- Forensic detail panel ----
async function showPerson(p) {
  hitLayer.clearLayers();
  dwellLayer.clearLayers();
  const color = p.suspicious ? "#dc2626" : "#7c3aed";
  const pts = [];

  for (const d of p.devices) {
    const rows = await getJSON(`/api/device/${encodeURIComponent(d.mac)}`);
    for (const r of rows) {
      if (r.lat == null) continue;
      pts.push({ ...r, mac: d.mac });
      L.circleMarker([r.lat, r.lon], { radius: 5, color, fillOpacity: 0.5, weight: 1 })
        .bindTooltip(`${esc(d.mac)} · ${fmtTime(r.ts)}${r.rssi != null ? ` · ${r.rssi} dBm` : ""}`)
        .addTo(hitLayer);
    }
  }

  const dwells = detectDwells(pts);
  for (const dw of dwells) {
    const radius = Math.min(70, 20 + dw.count * 3);
    L.circle([dw.lat, dw.lon], {
      radius, color, fillColor: color, fillOpacity: 0.12, weight: 2, dashArray: "5 4",
    }).bindTooltip(`Zastávka ${dw.duration} min (${dw.count}×)`).addTo(dwellLayer);
  }

  if (pts.length > 1) {
    L.polyline(pts.map(p => [p.lat, p.lon]), { color, weight: 2, opacity: 0.5, dashArray: "6 4" }).addTo(hitLayer);
  }

  const mapPts = pts.map(p => [p.lat, p.lon]);
  $("map-hint").textContent = pts.length
    ? `${p.cluster_id ? "Osoba #" + p.cluster_id : p.devices[0].mac}: ${pts.length} GPS výskytů`
    : "Žádné GPS záznamy.";
  if (pts.length) map.fitBounds(mapPts, { padding: [30, 30], maxZoom: 16 });

  renderForensicPanel(p, pts, dwells);
}

function renderForensicPanel(p, pts, dwells) {
  const panel = $("forensic-panel");
  const label = p.cluster_id ? `Osoba #${p.cluster_id}` : p.devices[0].mac;
  const pct = Math.round(p.score * 100);
  const isCluster = !!p.cluster_id;

  const maxSpeed = calcMaxSpeed(pts);
  const isVehicle = maxSpeed != null && maxSpeed > 25;
  const speedStr = maxSpeed != null
    ? `${maxSpeed} km/h — ${isVehicle ? "⚠ vozidlo" : "pěší"}`
    : "GPS data nedostupná";

  const followStr = p.follow_minutes > 0 ? fmtDur(p.follow_minutes) : "–";
  const firstSeenStr = p.first_seen_all ? fmtTime(p.first_seen_all) : "–";
  const now = Date.now() / 1000;
  const winStart = p.first_seen_all || (now - 7200);
  const timeline = pts.length ? renderTimeline(pts, winStart, now) : "";

  const devRows = p.devices.map(d => `
    <div class="fp-device">
      ${srcIcon(d.source, d.randomized)}
      <span class="mac">${esc(d.mac)}</span>
      <span class="muted small">${d.sightings}×</span>
      <button class="btn small wigle-btn" data-mac="${esc(d.mac)}" data-src="${esc(d.source)}">WiGLE</button>
    </div>`).join("");

  const dwellStr = dwells.length
    ? dwells.slice(0, 3).map(d => `${d.duration} min (${d.count}×)`).join(" · ")
    : "žádné zastávky";

  panel.style.display = "block";
  panel.innerHTML = `
    <div class="fp-header">
      <div class="fp-title">
        <div class="fp-entity-icon ${p.suspicious ? "susp" : isCluster ? "cluster" : ""}">
          ${isCluster ? personsSVG(22) : personSVG(22)}
        </div>
        <div>
          <div class="fp-name">${esc(label)}${p.suspicious ? ' <span class="tag susp">⚠ PODEZŘELÉ</span>' : ""}</div>
          <div class="fp-sub muted small">${isCluster ? p.devices.length + " zařízení ve skupině" : "Jednotlivé zařízení"}</div>
        </div>
      </div>
      <div class="fp-score-wrap">
        <svg class="fp-score-arc" viewBox="0 0 36 36">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--border)" stroke-width="3"/>
          <circle cx="18" cy="18" r="15.9" fill="none"
            stroke="${p.suspicious ? "var(--warn)" : "var(--accent)"}" stroke-width="3"
            stroke-dasharray="${pct} ${100 - pct}" stroke-dashoffset="25" stroke-linecap="round"/>
        </svg>
        <span class="fp-score-num">${p.score.toFixed(2)}</span>
      </div>
    </div>

    <div class="fp-grid">
      <div class="fp-section">
        <div class="fp-section-title">${IC.speed} Pohybová analýza</div>
        <div class="fp-row"><label>${IC.speed} Rychlost</label><span class="${isVehicle ? "fp-warn" : ""}">${speedStr}</span></div>
        <div class="fp-row"><label>${IC.clock} Sleduje od</label><span>${firstSeenStr}</span></div>
        <div class="fp-row"><label>${IC.clock} Celkem</label><span>${followStr}</span></div>
        <div class="fp-row"><label>${IC.dwell} Zastávky</label><span>${dwellStr}</span></div>
        <div class="fp-row"><label>Výskyty</label><span>${p.sightings}×</span></div>
        <div class="fp-row"><label>Naposledy</label><span>${fmtTime(p.last_seen)}</span></div>
      </div>
      <div class="fp-section">
        <div class="fp-section-title">Zařízení skupiny</div>
        ${devRows}
      </div>
    </div>

    ${timeline ? `<div class="fp-timeline">
      <div class="fp-section-title">${IC.clock} Časová osa výskytů</div>
      ${timeline}
    </div>` : ""}

    <div class="fp-actions">
      <button class="btn" id="fp-ignore">🚫 Ignorovat ${p.devices.length > 1 ? "skupinu" : "zařízení"}</button>
      <button class="btn ghost" id="fp-close">✕ Zavřít</button>
    </div>`;

  panel.querySelectorAll(".wigle-btn").forEach(btn =>
    btn.addEventListener("click", () => showWigle(btn.dataset.mac, btn.dataset.src))
  );
  $("fp-ignore").addEventListener("click", async () => {
    const macs = p.devices.map(d => d.mac);
    await send("POST", "/api/ignored", { macs, label: "z vyšetřování" });
    selected = null; panel.style.display = "none";
    hitLayer.clearLayers(); dwellLayer.clearLayers();
    refreshAll();
  });
  $("fp-close").addEventListener("click", () => {
    selected = null; panel.style.display = "none";
    hitLayer.clearLayers(); dwellLayer.clearLayers();
    refreshPersonsTable(_lastPersons);
  });
}

// ---- Refresh ----
async function refreshPersons() {
  const persons = await getJSON("/api/persons");
  _lastPersons = persons;
  refreshPersonsTable(persons);
  if (layersActive.entities) showAllEntities(persons);
}

async function refreshTrack() {
  const pts = await getJSON("/api/track?hours=2");
  trackLayer.clearLayers();
  if (!pts.length) return;
  const latlngs = pts.map(p => [p.lat, p.lon]).reverse();
  L.polyline(latlngs, { color: "#2563eb", weight: 3, opacity: 0.7 }).addTo(trackLayer);
  L.circleMarker(latlngs[latlngs.length - 1], { radius: 8, color: "#2563eb", fillOpacity: 1 })
    .bindTooltip("Vy (aktuální poloha)").addTo(trackLayer);
  if (!selected) map.fitBounds(latlngs, { padding: [30, 30], maxZoom: 16 });
}

async function refreshStats() {
  const s = await getJSON("/api/stats");
  $("s-devices").textContent = s.devices;
  $("s-persons").textContent = s.persons;
  $("s-groups").textContent = s.groups;
  $("s-suspicious").textContent = s.suspicious;
  $("s-ignored").textContent = s.ignored;
}

let ambientCount = 0;
async function refreshAmbient() {
  const m = $("amb-minutes").value;
  const a = await getJSON(`/api/ambient?minutes=${m}`);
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
  tbody.replaceChildren(...rows.map(r => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td><span class="mac">${esc(r.mac)}</span></td><td>${esc(r.label || "")}</td>
      <td>${SOURCE[r.source] || esc(r.source)}</td>
      <td>${new Date(r.added_at * 1000).toLocaleString("cs-CZ", { dateStyle: "short", timeStyle: "short" })}</td>
      <td><button class="btn small">↩ Vrátit</button></td>`;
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
    ? alerts.map(a => `<li><time>${new Date(a.ts * 1000).toLocaleString("cs-CZ")}</time>${esc(a.message)}</li>`).join("")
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
  } catch (e) { say("Export selhal: " + e.message); }
}

async function refreshAll() {
  try {
    await Promise.all([refreshStats(), refreshPersons(), refreshAlerts(), refreshTrack(), refreshAmbient(), refreshIgnored()]);
    $("updated").textContent = "aktualizováno " + new Date().toLocaleTimeString("cs-CZ");
  } catch (e) {
    $("updated").textContent = "nelze načíst data";
  }
}

// ---- Init ----
initMap();
$("only-susp").addEventListener("change", () => refreshPersonsTable(_lastPersons));
document.querySelectorAll("[data-layer]").forEach(btn =>
  btn.addEventListener("click", () => toggleLayer(btn.dataset.layer))
);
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
