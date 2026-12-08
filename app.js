/* MITSUKI prototype */
const $ = s => document.querySelector(s);
const ic = p => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I = {
  home: ic('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  bus: ic('<path d="M8 6v6M15 6v6M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>'),
  park: ic('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>'),
  fuel: ic('<path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-7a2 2 0 0 0-.6-1.4L18 5"/><path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"/><path d="M2 21h13M3 9h11"/>'),
  user: ic('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  lock: ic('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
  search: ic('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
  pin: ic('<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'),
  car: ic('<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>'),
  back: ic('<path d="m15 18-6-6 6-6"/>'),
  next: ic('<path d="m9 18 6-6-6-6"/>'),
  check: ic('<path d="M20 6 9 17l-5-5"/>'),
  phone: ic('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  msg: ic('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  help: ic('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'),
  mail: ic('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
  eye: ic('<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),
  dot: ic('<circle cx="12" cy="12" r="4"/>')
};

/* ---------- DATA ---------- */
const STOPS = ['Place Audin', 'Square Port-Saïd', 'Sacré-Cœur', 'Champ de Manœuvres', "Jardin d'Essai"];
const WAIT = 2; // the passenger waits at stop index 2 (Sacré-Cœur)
const DESTS = [["Jardin d'Essai", 24], ['Grande Poste', 15], ['Place des Martyrs', 19]];
const LOTS = [['Parking Audin', '350 m'], ['Parking Didouche', '650 m'], ['Parking El Hamma', '1.8 km']];
const FUELS = ['Mazot', 'Sans plomb', 'Avec plomb'];
const LEVEL = ['Empty', 'Low', 'Medium', 'Full']; // 0..3
const STATIONS = [
  { n: 'Naftal El Hamma', d: 0.85, f: [3, 2, 0] },
  { n: 'Naftal Belcourt', d: 1.4, f: [2, 3, 2] },
  { n: 'Naftal Didouche', d: 1.4, f: [1, 0, 1] }
];
const PIN = '<svg viewBox="0 0 24 24"><path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0" fill="#FF8500"/><circle cx="12" cy="10" r="3" fill="#fff"/></svg>';
const OB = [
  { t: 'Transit', a: 'Live arrivals', b: 'Line 06, 4 min', c: 'var(--cyan)', i: () => I.bus, h: 'Know when<br>your bus is due.', p: 'See live arrivals, plan transfers, and find a taxi for the last stretch.' },
  { t: 'Parking', a: 'Slots 8 to 12 available', b: '16 spaces free', c: 'var(--blue)', i: () => 'P', h: 'Park without<br>the guesswork.', p: 'Pick a free space, get directions to it, and find your car when you return.' },
  { t: 'Fuel', a: '3 fuel types', b: 'Sans plomb in stock', c: 'var(--blue)', i: () => I.fuel, h: 'Check fuel stock<br>before you go.', p: 'Compare nearby stations by fuel availability and distance.' }
];
const TAXIS = [['Taxi near Place Audin', '250 m'], ['Taxi near Sacré-Cœur', '400 m']];

/* ---------- STATE ---------- */
// SHARED keys sync between browser tabs (driver tab + passenger tab demo)
const SHARED = ['stop', 'last', 'delay', 'trust', 'taken', 'parked', 'theme', 'user', 'role'];
let S = {
  screen: 'splash', stack: [], dest: 0, lot: 0, sel: null, sort: 'dist', st: 0,
  stop: 0, last: Date.now(), delay: 0, trust: 92, parked: null, theme: null, ob: 0, user: null, role: 'Passenger',
  taken: [[1, 2, 5, 6, 8, 10, 13, 15], [0, 3, 4, 7, 9, 11], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]]
};
const load = () => { try { Object.assign(S, JSON.parse(localStorage.mitsuki || '{}')); } catch (e) {} };
const save = () => { try { const o = {}; SHARED.forEach(k => o[k] = S[k]); localStorage.mitsuki = JSON.stringify(o); } catch (e) {} };
load();

/* ---------- HELPERS ---------- */
const slotName = i => 'B' + String(i + 1).padStart(2, '0');
const free = l => 16 - S.taken[l].length;
const cur = () => S.theme || (window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
const ago = () => { const m = Math.round((Date.now() - S.last) / 60000); return m < 1 ? 'just now' : m + ' min ago'; };
const etaTxt = () => S.stop < WAIT ? ((WAIT - S.stop) * 3 + S.delay) + ' min' : S.stop === WAIT ? 'Arriving' : 'Passed';
const score = s => s.f.reduce((a, b) => a + b, 0) - s.d * 1.5;
const toast = (m, undo) => { const t = document.createElement('div'); t.className = 'toast'; t.append(m); if (undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = () => { undo(); t.remove(); }; t.append(b); } $('#app').append(t); setTimeout(() => t.remove(), 3500); };
const head = (title, sub) => `<div class="top"><div class="row"><button class="back" data-a="back" aria-label="Back">${I.back}</button><h2>${title}</h2></div>${sub ? `<span class="tag">${sub}</span>` : ''}</div>`;
const map = () => `<svg class="map" viewBox="0 0 340 170"><path d="M0 120 C80 100 120 40 200 60 S300 30 340 20"/><path d="M60 170 C90 110 150 120 190 90"/><path d="M230 170 L250 60"/><circle cx="200" cy="60" r="7"/><circle cx="120" cy="105" r="5"/></svg>`;
const bars = l => `<span class="bars l${l}"><i></i><i></i><i></i></span>`;
const q = (v, i, t) => `<div class="q" data-a="go" data-v="${v}"><div class="ic">${i}</div>${t}</div>`;

const SECS = [['buses', I.bus, 'Buses and taxis', 'Live arrivals, routes and taxis'], ['parking', I.park, 'Parking', 'Free spaces and guidance'], ['fuel', I.fuel, 'Fuel stations', 'Mazot, sans plomb, avec plomb']];
const secs = q => { const r = SECS.filter(s => (s[2] + s[3]).toLowerCase().includes(q.trim().toLowerCase())); return r.length ? r.map(s => `<div class="card row" data-a="go" data-v="${s[0]}"><span class="ic">${s[1]}</span><div><b>${s[2]}</b><small>${s[3]}</small></div>${I.next}</div>`).join('') : '<small>No section matches your search.</small>'; };
const roles = () => ['Passenger', 'Driver'].map(r => `<button class="${S.role === r ? 'on' : ''}" data-a="role" data-v="${r}">${r === 'Passenger' ? I.user : I.bus}${r}</button>`).join('');
const lab = t => `<small class="lab">${t}</small>`;

/* real map (Leaflet + OpenStreetMap data, CARTO tiles). Approximate coordinates around Algiers centre. */
const GEO = {
  stops: [[36.7694, 3.0557], [36.7757, 3.058], [36.7645, 3.0505], [36.7525, 3.0675], [36.7469, 3.0757]],
  taxis: [[36.7699, 3.057], [36.765, 3.0495]],
  lots: [[36.7691, 3.0561], [36.7677, 3.0535], [36.749, 3.0715]],
  fuel: [[36.7465, 3.068], [36.7612, 3.0742], [36.7688, 3.052]]
};
const tileUrl = () => 'https://{s}.basemaps.cartocdn.com/' + (cur() === 'dark' ? 'dark_all' : 'light_all') + '/{z}/{x}/{y}{r}.png';
let LM, TL, LAYER, MAPEL, LKEY;
function marks(kind) {
  if (kind === 'buses') return [...GEO.stops.map((p, i) => [p[0], p[1], i === S.stop ? 'Line 06, ' + STOPS[i] : '', i === S.stop ? 'acc' : 'dot']), ...GEO.taxis.map(p => [p[0], p[1], 'Taxi', 'blue', () => toast('Pickup directions started')])];
  if (kind === 'parking') return GEO.lots.map((p, i) => [p[0], p[1], free(i) + ' free', S.lot === i ? 'acc' : '', () => A.lot(i)]);
  const b = STATIONS.reduce((a, s, i) => score(s) > score(STATIONS[a]) ? i : a, 0);
  return GEO.fuel.map((p, i) => [p[0], p[1], STATIONS[i].n.replace('Naftal ', ''), i === b ? 'acc' : '', () => A.station(i)]);
}
function placeMap() {
  const slot = $('#mapslot'), kind = { buses: 1, parking: 1, fuel: 1 }[S.screen] && S.screen;
  if (!slot || !window.L || !kind) return;
  if (!LM) {
    MAPEL = document.createElement('div'); MAPEL.className = 'lmap';
    LM = L.map(MAPEL, { zoomControl: false }).setView([36.766, 3.058], 13);
    TL = L.tileLayer(tileUrl(), { maxZoom: 19, subdomains: 'abcd', attribution: '© OpenStreetMap contributors © CARTO' }).addTo(LM);
    LAYER = L.layerGroup().addTo(LM);
  }
  slot.replaceWith(MAPEL); LM.invalidateSize();
  if (TL._url !== tileUrl()) TL.setUrl(tileUrl());
  LAYER.clearLayers();
  const pts = marks(kind).map(m => {
    const mk = L.marker([m[0], m[1]], { icon: L.divIcon({ className: 'mkw', html: `<span class="mk ${m[3]}">${m[2]}</span>`, iconSize: [0, 0] }) }).addTo(LAYER);
    if (m[4]) mk.on('click', m[4]);
    return [m[0], m[1]];
  });
  if (LKEY !== kind) { LM.fitBounds(pts, { padding: [30, 30], maxZoom: 15 }); LKEY = kind; }
}

/* ---------- SCREENS ---------- */
const V = {
  splash: () => `<div class="splash"><svg class="route" viewBox="0 0 200 433" preserveAspectRatio="xMidYMid slice"><path class="dashed" d="M0 296H30Q42 296 42 284V252Q42 242 52 242H108Q120 242 120 230V130Q120 118 132 118H200"/><path class="solid" pathLength="1" d="M0 320H38Q50 320 50 308V282Q50 270 62 270H150Q165 270 165 256V230"/><circle class="d1" cx="50" cy="304" r="3.5"/><circle class="d2" cx="165" cy="226" r="3.5"/></svg>
    <div class="mark"><div class="app-ic"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0" fill="#FF8500"/><circle cx="12" cy="10" r="3" fill="#fff"/></svg></div><div class="st">MITSUKI</div><div class="tg">Move smarter through Algiers.</div></div><div class="loc">ALGIERS, DZ</div></div>`,

  onb: () => { const o = OB[S.ob]; return `<div class="ob"><div class="top"><div class="row" style="gap:8px;flex:0"><span class="mini">${PIN}</span><b class="wm">MITSUKI</b></div><button class="skip" data-a="skip">Skip</button></div>
    <div class="art"><svg viewBox="0 0 320 320" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="var(--line)" opacity=".7"><circle cx="160" cy="160" r="60"/><circle cx="160" cy="160" r="100"/><circle cx="160" cy="160" r="140"/></g>
    <g fill="none" stroke="${o.c}" stroke-width="4"><path d="M0 226H34Q50 226 50 210V190Q50 174 66 174H110"/><path d="M210 146H240Q256 146 256 130V120Q256 104 272 104H320"/></g><g fill="${o.c}"><circle cx="50" cy="218" r="6"/><circle cx="256" cy="112" r="6"/></g></svg>
    <span class="pill tl">${o.a}</span><div class="tile">${o.i()}</div><span class="pill br">${o.b}</span></div>
    <small class="step">${S.ob + 1} of 3, ${o.t}</small><h2 class="oh">${o.h}</h2><p class="t2">${o.p}</p>
    <div class="dots">${OB.map((_, i) => `<button class="${i === S.ob ? 'on' : ''}" data-a="ob" data-v="${i}" aria-label="Page ${i + 1}"></button>`).join('')}</div>
    <button class="btn" data-a="next">${S.ob < 2 ? 'Continue' : 'Get started'}</button></div>`; },

  login: () => `<div class="center" style="padding-top:50px"><div class="logo">MITSUKI</div><h2 style="margin-top:30px">Welcome back</h2><small>Log in to plan your next trip.</small>
    <div class="seg" style="margin-top:16px">${roles()}</div>
    <label class="field">${I.user}<input id="un" placeholder="Username" autocomplete="username"></label><label class="field">${I.lock}<input id="pw" type="password" placeholder="Password" autocomplete="current-password"><button class="eye" data-a="eye" aria-label="Show password">${I.eye}</button></label>
    <button class="btn" data-a="login">Log In</button><small>or</small>
    <button class="btn alt" data-a="go" data-v="signup">Sign Up</button><button class="btn alt" data-a="guest">Continue as guest</button></div>`,

  signup: () => head('Create account', 'Algiers') + `<small class="step">Join MITSUKI</small><h2 class="oh">Travel your way</h2>
    <div class="card" style="cursor:default;padding:12px"><small>I am a:</small><div class="seg">${roles()}</div></div>
    ${lab('Full name')}<label class="field">${I.user}<input id="fn" placeholder="Amel Benali" autocomplete="name"></label>
    ${lab('Email address')}<label class="field">${I.mail}<input id="em" type="email" placeholder="you@example.com" autocomplete="email"></label>
    ${lab('Password')}<label class="field">${I.lock}<input id="pw" type="password" placeholder="At least 8 characters" autocomplete="new-password"><button class="eye" data-a="eye" aria-label="Show password">${I.eye}</button></label>
    <div id="drv" class="pair" ${S.role === 'Driver' ? '' : 'hidden'}><div>${lab('Line number')}<label class="field">${I.bus}<input id="ln" placeholder="e.g. 06"></label></div><div>${lab('Vehicle plate')}<label class="field">${I.car}<input id="pl" placeholder="Enter plate"></label></div></div>
    <button class="btn" data-a="signup">Create account</button><p style="text-align:center"><small>Already registered?</small> <button class="skip" data-a="back">Log in</button></p>`,

  home: () => `<div class="top"><div><span class="logo">MITSUKI</span><small>Algiers, Algeria</small></div></div>
    <label class="field">${I.search}<input id="sq" placeholder="Search a section" autocomplete="off"></label>
    <h3>Sections</h3><div id="secs">${secs('')}</div>
    <h3>Customer support</h3><div class="card" style="cursor:default;padding:4px 14px">
    <div class="srow" data-a="toast" data-v="Demo: this would start a call"><span class="ic">${I.phone}</span><div><b>Call us</b><small>Speak with our team</small></div>${I.next}</div>
    <div class="srow" data-a="go" data-v="support"><span class="ic">${I.msg}</span><div><b>Send a message</b><small>We reply within a day</small></div>${I.next}</div>
    <div class="srow" data-a="go" data-v="support"><span class="ic">${I.help}</span><div><b>Help center</b><small>Answers to common questions</small></div>${I.next}</div></div>`,

  support: () => head('Customer support', 'Algiers') + `<small>Tell us what went wrong and we will get back to you.</small>
    <label class="field"><select id="topic"><option>Buses and taxis</option><option>Parking</option><option>Fuel stations</option><option>My account</option><option>Other</option></select></label>
    <label class="field ta"><textarea id="msg" placeholder="Describe the problem"></textarea></label>
    <button class="btn" data-a="send">Send message</button>
    <h3>Common questions</h3>
    <div class="card" style="cursor:default"><b>A bus time looks wrong</b><small>Times come from driver check-ins. Use Bus passed or Bus late on the live screen to correct them.</small></div>
    <div class="card" style="cursor:default"><b>A parking space was taken</b><small>Spaces update every few seconds. Choose another free space and it will be saved for you.</small></div>
    <div class="card" style="cursor:default"><b>A station has no fuel</b><small>Levels are confirmed by the station. Send us a message and we will check.</small></div>`,

  buses: () => head('Where to?') + `<small>Find the best way across Algiers.</small>
    <div class="field">${I.pin} Place Audin, Alger Centre</div><div id="mapslot">${map()}</div>
    <h3>Popular destinations</h3>${DESTS.map((d, i) => `<div class="card row" data-a="dest" data-v="${i}"><span class="ic">${I.pin}</span><div><b>${d[0]}</b><small>from ${d[1]} min</small></div>${I.next}</div>`).join('')}
    <h3>Taxis nearby</h3>${TAXIS.map(t => `<div class="card row" data-a="toast" data-v="Pickup directions started"><span class="ic">${I.car}</span><div><b>${t[0]}</b><small>${t[1]} away</small></div><span class="tag ok">Available</span></div>`).join('')}
    <button class="btn alt" data-a="go" data-v="checkin">I am a driver</button>`,

  routes: () => { const [n, m] = DESTS[S.dest]; return head('Routes', 'Now') + `<h3 style="margin-top:0">To ${n}</h3><small>No direct bus. Compare routes with one change.</small>` +
    [['Fastest bus route', m, 'Line 06 to Line 14, 1 change'], ['Bus + taxi', m - 2, 'Line 06 to taxi, 1 change'], ['Next bus option', m + 12, 'Line 11 to Line 14, 1 change']]
      .map(r => `<div class="card" data-a="go" data-v="live"><div class="row"><b>${r[0]}</b><b class="r" style="flex:0">${r[1]} min</b></div><small>${r[2]}</small></div>`).join(''); },

  live: () => head('Live bus', 'Line 06') + `<small>Place Audin to Champ de Manœuvres</small><div class="big">${etaTxt()}</div>
    <small>to ${STOPS[WAIT]}, confirmed ${ago()} by driver check-in</small><span class="tag ok">High trust ${S.trust}%</span>
    <h3>Stop timeline</h3>${STOPS.map((s, i) => `<div class="stop ${i <= S.stop ? 'done' : ''}"><span>${i <= S.stop ? I.check : I.dot}</span><b>${s}</b></div>`).join('')}
    <h3>How is the bus running?</h3><div class="seg"><button data-a="passed">Bus passed</button><button data-a="late">Bus late</button></div>`,

  checkin: () => head('Driver check-in', 'Line 06') + `<small>Keep riders informed as you move along the route.</small>
    <div class="card"><small>Current stop</small><h2>${STOPS[S.stop]}</h2></div>
    <button class="btn" data-a="checkin">I arrived at this stop</button>
    <div class="card"><small>Next stop</small><b>${STOPS[(S.stop + 1) % 5]}</b></div>
    <h3>Report issue</h3><div class="seg"><button data-a="toast" data-v="Breakdown reported to riders">Breakdown</button><button data-a="toast" data-v="Road closure reported">Road closed</button></div>`,

  parking: () => head('Find a free space') + `<small>Check nearby lots before you drive.</small><div id="mapslot">${map()}</div>
    ${LOTS.map((l, i) => `<div class="card row" data-a="lot" data-v="${i}"><span class="ic">${I.park}</span><div><b>${l[0]}</b><small>${l[1]}, live</small></div><b class="r">${free(i)} free</b></div>`).join('')}
    ${S.parked ? `<button class="btn alt" data-a="go" data-v="car">Find my car</button>` : ''}`,

  lot: () => head('Lot plan', 'Level B') + `<h3 style="margin-top:0">Choose a space</h3><small>${LOTS[S.lot][0]}, ${free(S.lot)} free, updates live</small>
    <div class="slots">${Array.from({ length: 16 }, (_, i) => { const x = S.taken[S.lot].includes(i); return `<button class="slot ${x ? 'x' : ''} ${S.sel === i ? 's' : ''}" ${x ? '' : `data-a="slot" data-v="${i}"`}>${slotName(i)}</button>`; }).join('')}</div>
    <small>Green outline: free, Grey: taken, Blue: selected</small>
    ${S.sel !== null ? `<button class="btn" data-a="go" data-v="guide">Guide to ${slotName(S.sel)}</button>` : ''}`,

  guide: () => head('Guide to ' + slotName(S.sel), 'Level B') + `<div class="card"><b>Drive straight, then turn right</b><small>${slotName(S.sel)} is on the south side.</small></div>
    <div class="card"><b>Turn right in 25 m</b><small>Follow the one-way aisle.</small></div>
    <button class="btn" data-a="save">Save as my parked spot</button><button class="btn alt" data-a="back">Back to lot plan</button>`,

  car: () => head('Find my car', 'Saved') + (S.parked ? `<h2>Back to your car</h2><div class="card"><b>Space ${slotName(S.parked.slot)}</b><small>${LOTS[S.parked.lot][0]}, Level B</small></div>${map()}<button class="btn alt" data-a="clear">I found my car</button>` : '<small>No parked spot saved.</small>'),

  fuel: () => { const L = STATIONS.map((s, i) => ({ ...s, i })); const best = L.reduce((a, b) => score(b) > score(a) ? b : a);
    const sorted = [...L].sort((a, b) => S.sort === 'dist' ? a.d - b.d : score(b) - score(a));
    return head('Find fuel nearby') + `<small>Compare stations before heading to one.</small><div id="mapslot">${map()}</div>
    <div class="card sel" data-a="station" data-v="${best.i}"><span class="tag ok">Best station</span><h3 style="margin:8px 0 2px">${best.n}</h3><small>${best.d * 1000} m, ${best.f.filter(x => x > 0).length} of ${FUELS.length} fuels available</small></div>
    <div class="seg"><button class="${S.sort === 'dist' ? 'on' : ''}" data-a="sort" data-v="dist">Distance</button><button class="${S.sort === 'avail' ? 'on' : ''}" data-a="sort" data-v="avail">Availability</button></div>
    ${sorted.map(s => `<div class="card row" data-a="station" data-v="${s.i}"><span class="ic">${I.fuel}</span><div><b>${s.n}</b><small>${s.d} km, ${s.f.filter(x => x > 0).length}/${FUELS.length} fuels</small></div>${I.next}</div>`).join('')}`; },

  station: () => { const s = STATIONS[S.st]; return head('Station details', s.d * 1000 + ' m') + `<h3 style="margin-top:0">${s.n}</h3><span class="tag ok">Confirmed by the station</span>
    <h3>Fuel availability</h3>${FUELS.map((f, i) => `<div class="row card" style="cursor:default"><b>${f}</b>${bars(s.f[i])}<span class="tag ${['err', 'warn', '', 'ok'][s.f[i]]}">${LEVEL[s.f[i]]}</span></div>`).join('')}
    <h3>Also available</h3><div class="card" style="cursor:default"><b>Engine oil</b>, In stock<br><b>Accessories</b>, In stock</div>
    <button class="btn" data-a="toast" data-v="Directions opened">Get directions</button>`; },

  profile: () => head('Profile') + `<small>${S.user || 'Guest'}, ${S.role}</small>
    <div class="card" style="cursor:default"><small>Reliability score</small><div class="big">${S.trust}%</div><small>Rises when your reports are confirmed.</small></div>
    <h3>Theme</h3><div class="seg"><button class="${cur() === 'light' ? 'on' : ''}" data-a="theme" data-v="light">Light</button><button class="${cur() === 'dark' ? 'on' : ''}" data-a="theme" data-v="dark">Dark</button></div>
    <button class="btn alt" style="margin-top:24px" data-a="enter" data-v="login">Log out</button><button class="btn alt" data-a="reset">Reset demo data</button>`
};

/* ---------- ROUTING / RENDER ---------- */
const TAB = { home: 'home', buses: 'buses', routes: 'buses', live: 'buses', checkin: 'buses', parking: 'parking', lot: 'parking', guide: 'parking', car: 'parking', fuel: 'fuel', station: 'fuel', support: 'home', profile: 'profile' };
const TABS = [['home', I.home, 'Home'], ['buses', I.bus, 'Buses'], ['parking', I.park, 'Parking'], ['fuel', I.fuel, 'Fuel'], ['profile', I.user, 'Profile']];

const SK = ['routes', 'live', 'lot', 'station', 'fuel'];
const skel = () => head('') + '<div class="sk" style="height:90px"></div>'.repeat(4);

function render(vt) {
  const draw = () => {
    document.documentElement.dataset.theme = cur();
    $('#app').classList.toggle('bare', S.screen === 'splash');
    $('#screen').innerHTML = S.skel ? skel() : V[S.screen]();
    if (!S.skel) placeMap();
    $('#nav').style.display = TAB[S.screen] ? 'flex' : 'none';
    $('#nav').innerHTML = TABS.map(t => `<button class="${TAB[S.screen] === t[0] ? 'on' : ''}" data-a="tab" data-v="${t[0]}">${t[1]}${t[2]}</button>`).join('');
  };
  vt && document.startViewTransition ? document.startViewTransition(draw) : draw();
}
function go(s) {
  S.stack.push(S.screen); history.pushState({}, ''); S.screen = s;
  if (SK.includes(s)) { S.skel = true; setTimeout(() => { S.skel = false; render(); }, 350); }
  render(true);
}
window.addEventListener('popstate', () => { S.skel = false; S.screen = S.stack.pop() || 'home'; render(true); });

/* ---------- ACTIONS ---------- */
const A = {
  go: v => go(v),
  tab: v => { S.stack = v === 'home' ? [] : ['home']; S.screen = v; history.pushState({}, ''); render(true); },
  enter: v => { S.stack = []; S.screen = v; render(true); },
  back: () => history.back(),
  skip: () => A.enter('login'),
  next: () => { if (S.ob < 2) { S.ob++; render(true); } else A.enter('login'); },
  ob: v => { S.ob = +v; render(true); },
  role: v => { S.role = v; document.querySelectorAll('[data-a=role]').forEach(b => b.classList.toggle('on', b.dataset.v === v)); const d = $('#drv'); if (d) d.hidden = v !== 'Driver'; },
  eye: () => { const i = $('#pw'); i.type = i.type === 'password' ? 'text' : 'password'; },
  guest: () => { S.user = 'Guest'; S.role = 'Passenger'; save(); A.enter('home'); },
  login: () => { const u = $('#un').value.trim(); if (!u || !$('#pw').value) return toast('Enter your username and password'); S.user = u.split(' ')[0]; save(); A.enter('home'); },
  signup: () => {
    const n = $('#fn').value.trim(), em = $('#em').value.trim(), p = $('#pw').value;
    if (!n || !em.includes('@') || p.length < 8) return toast('Enter your name, a valid email and a password of at least 8 characters');
    if (S.role === 'Driver' && !($('#ln').value.trim() && $('#pl').value.trim())) return toast('Drivers need a line number and a vehicle plate');
    S.user = n.split(' ')[0]; save(); A.enter('home');
  },
  send: () => { if (!$('#msg').value.trim()) return toast('Write a message first'); toast('Message sent, we will reply soon'); A.back(); },
  dest: v => { S.dest = +v; go('routes'); },
  lot: v => { S.lot = +v; S.sel = null; go('lot'); },
  slot: v => { S.sel = +v; render(); },
  save: () => { S.parked = { lot: S.lot, slot: S.sel }; save(); toast('Parked spot saved', () => { S.parked = null; save(); render(); }); go('car'); },
  clear: () => { S.parked = null; save(); A.back(); },
  sort: v => { S.sort = v; render(); },
  station: v => { S.st = +v; go('station'); },
  // driver check-in updates the shared state, riders see the new ETA
  checkin: () => { S.stop = (S.stop + 1) % 5; S.last = Date.now(); if (S.stop === 0) S.delay = 0; save(); toast('Check-in sent to riders'); render(); },
  passed: () => { S.trust = Math.min(99, S.trust + 1); save(); toast('Thanks, confirmation recorded'); render(); },
  late: () => { S.delay += 2; save(); toast('Reported late, ETA updated', () => { S.delay = Math.max(0, S.delay - 2); save(); render(); }); render(); },
  theme: v => { S.theme = v; save(); render(); },
  toast: v => toast(v),
  reset: () => { try { localStorage.removeItem('mitsuki'); } catch (e) {} location.reload(); }
};
document.addEventListener('input', e => { if (e.target.id === 'sq') $('#secs').innerHTML = secs(e.target.value); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'sq') { const m = SECS.filter(s => (s[2] + s[3]).toLowerCase().includes(e.target.value.trim().toLowerCase()))[0]; if (m) go(m[0]); } });
document.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (t && A[t.dataset.a]) A[t.dataset.a](t.dataset.v); });

/* ---------- LIVE SIMULATION ---------- */
// Stands in for the parking camera: every 6 s a random slot changes state
setInterval(() => {
  const l = Math.floor(Math.random() * 2), i = Math.floor(Math.random() * 16), a = S.taken[l], k = a.indexOf(i);
  if (k >= 0) a.splice(k, 1); else a.push(i);
  if (S.sel === i && S.lot === l && a.includes(i)) S.sel = null;
  save();
  if (['parking', 'lot', 'home'].includes(S.screen)) render();
}, 6000);
// Another browser tab changed shared data (driver check-in, etc.)
window.addEventListener('storage', () => { load(); if (S.screen !== 'splash') render(); });

render();
if (S.screen === 'splash') {
  setTimeout(() => { const s = $('.splash'); if (s) s.classList.add('out'); }, 2700);
  setTimeout(() => { if (S.screen === 'splash') { S.ob = 0; A.enter('onb'); } }, 3150);
}
