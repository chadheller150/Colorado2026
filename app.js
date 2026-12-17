(function () {
  var T = window.TRIP;
  // Derive weekday labels from the dates so they can never drift out of sync.
  T.days.forEach(function (d) {
    var dt = new Date(d.date + "T12:00:00");
    d.short = dt.toLocaleDateString("en-US", { weekday: "short" }) + " " + (dt.getMonth() + 1) + "/" + dt.getDate();
  });
  var STORE = "colorado2026:v1";
  var state = load();
  var mapInst = null;

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return "$" + Math.round(n).toLocaleString(); }
  function mapsUrl(p) {
    if (p.q) return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.q);
    return p.lat == null ? "#" : "https://www.google.com/maps/search/?api=1&query=" + p.lat + "," + p.lng;
  }

  /* ---------- Tabs ---------- */
  var TABS = [
    { id: "overview", label: "Overview" },
    { id: "itinerary", label: "Itinerary" },
    { id: "road", label: "Road Trip" },
    { id: "cozy", label: "Cozy" },
    { id: "shop", label: "Shopping" },
    { id: "places", label: "Map & Ideas" },
    { id: "looks", label: "Outfits & Packing" },
    { id: "budget", label: "Budget" }
  ];
  var tabsEl = document.getElementById("tabs");
  var content = document.getElementById("content");

  TABS.forEach(function (t) {
    var b = document.createElement("button");
    b.className = "tab"; b.textContent = t.label; b.dataset.id = t.id;
    b.addEventListener("click", function () { show(t.id); });
    tabsEl.appendChild(b);
    var p = document.createElement("section");
    p.className = "panel"; p.id = "p-" + t.id;
    content.appendChild(p);
  });

  function show(id, noScroll) {
    TABS.forEach(function (t) {
      document.getElementById("p-" + t.id).classList.toggle("active", t.id === id);
    });
    Array.prototype.forEach.call(tabsEl.children, function (b) {
      b.classList.toggle("active", b.dataset.id === id);
      if (b.dataset.id === id && b.scrollIntoView) b.scrollIntoView({ inline: "center", block: "nearest" });
    });
    if (id === "places") initMap();
    state.tab = id; save();
    if (!noScroll) window.scrollTo({ top: document.getElementById("tabs").offsetTop - 1 });
  }

  /* ---------- Hero + countdown ---------- */
  document.getElementById("hero-dates").textContent = T.dateLabel;
  document.getElementById("hero-sub").textContent = T.base + " · " + T.tagline;

  function tick() {
    var el = document.getElementById("countdown");
    var now = new Date(), start = new Date(T.start), end = new Date(T.end);
    if (now > end) { el.innerHTML = '<span class="cd-msg">Welcome home.</span>'; return; }
    if (now >= start) { el.innerHTML = '<span class="cd-msg">You\'re here. Enjoy it.</span>'; return; }
    var s = Math.floor((start - now) / 1000);
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    el.innerHTML = [[d, "days"], [h, "hrs"], [m, "min"]].map(function (x) {
      return '<div class="cd"><b>' + x[0] + "</b><span>" + x[1] + "</span></div>";
    }).join("");
  }
  tick(); setInterval(tick, 30000);

  /* ---------- Overview ---------- */
  function renderOverview() {
    var el = document.getElementById("p-overview");
    var days = T.days.map(function (d) {
      return '<button class="day-link' + (d.highlight ? " highlight" : "") + '" data-day="' + d.id + '">' +
        '<i class="bi ' + d.icon + '"></i><div><b>' + esc(d.short) + " · " + esc(d.name) + "</b><small>" + esc(d.blurb) + "</small></div></button>";
    }).join("");
    el.innerHTML =
      "<h2>Welcome</h2><p class=\"lede\">Five slow, cozy days in the mountains, with one very important one in the middle: hot tub, movies, good food, and a couple of scenic outings.</p>" +
      '<div class="grid" style="margin-bottom:22px">' +
        '<div class="card stat"><i class="bi bi-geo-alt"></i><div><b>' + esc(T.base) + '</b><span>' + esc(T.elevation) + ' · near Pikes Peak</span></div></div>' +
        '<div class="card stat"><i class="bi bi-heart"></i><div><b>Mon, Dec 21</b><span>Elopement day (winter solstice)</span></div></div>' +
        '<div class="card stat"><i class="bi bi-thermometer-snow"></i><div><b>Plan for 10–35°F</b><span>Dress in layers; nights drop below 10°</span></div></div>' +
      "</div>" +
      '<h3>Where we\'re staying</h3><div class="card stat"><i class="bi bi-house-heart"></i><div><b>' + esc(T.lodging.address) + '</b><span>Check-in ' + esc(T.lodging.checkin.toLowerCase()) + ' · driving from ' + esc(T.lodging.from) + ' · <a class="maplink" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(T.lodging.from) + '&destination=' + encodeURIComponent(T.lodging.address) + '">Directions</a></span></div></div>' +
      '<h3 style="margin-top:22px">Forecast</h3><div class="card" id="wx"><p class="muted" style="margin:0">Loading forecast…</p></div>' +
      '<h3 style="margin-top:22px">The days</h3>' + days +
      '<h3 style="margin-top:22px">Good to know</h3><div class="card"><ul style="margin:0;padding-left:18px;color:var(--muted)">' +
        "<li>Altitude is 8,000+ ft: hydrate, go easy the first evening.</li>" +
        "<li>Driving the Volvo XC60 from Round Rock (~950 mi, ~15 hrs; see the Road Trip tab). Leave early, and check cotrip.org and tires before the final climb over Ute Pass.</li>" +
        "<li>Closest big grocery stores are in Woodland Park (~20 min). Shop for the whole stay on arrival day.</li>" +
        "<li>Cell service is patchy; save directions offline.</li>" +
        "<li>Winter hours vary for parks and restaurants. Confirm before you go.</li>" +
      "</ul></div>";
    el.querySelectorAll("[data-day]").forEach(function (b) {
      b.addEventListener("click", function () { state.day = b.dataset.day; save(); renderItinerary(); show("itinerary"); });
    });
    loadWeather();
  }

  /* ---------- Weather (Open-Meteo, no key) ---------- */
  var WX = {
    0: ["Clear", "bi-sun"], 1: ["Mostly clear", "bi-sun"], 2: ["Partly cloudy", "bi-cloud-sun"], 3: ["Overcast", "bi-cloud"],
    45: ["Fog", "bi-cloud-fog"], 48: ["Fog", "bi-cloud-fog"], 51: ["Drizzle", "bi-cloud-drizzle"], 61: ["Rain", "bi-cloud-rain"],
    63: ["Rain", "bi-cloud-rain"], 65: ["Heavy rain", "bi-cloud-rain-heavy"], 71: ["Light snow", "bi-cloud-snow"],
    73: ["Snow", "bi-cloud-snow"], 75: ["Heavy snow", "bi-snow2"], 77: ["Snow grains", "bi-cloud-snow"],
    80: ["Showers", "bi-cloud-rain"], 85: ["Snow showers", "bi-cloud-snow"], 86: ["Snow showers", "bi-snow2"], 95: ["Storms", "bi-cloud-lightning"]
  };
  function wxInfo(c) { return WX[c] || (c >= 71 && c <= 77 ? WX[73] : c >= 80 ? WX[80] : ["—", "bi-cloud"]); }

  var wxLast = 0;
  function drawWeather(box, j, t, stale) {
    var d = j.daily, c = j.current_weather, now = "";
    if (c) {
      var cw = wxInfo(c.weathercode);
      now = '<div class="wx-now"><i class="bi ' + cw[1] + '"></i><div><b>' + (stale ? "Last seen" : "Now") + " in Florissant: " + Math.round(c.temperature) + "°F, " + cw[0] + "</b><small>Wind " + Math.round(c.windspeed) + " mph</small></div></div>";
    }
    box.innerHTML = now + '<div class="wx">' + d.time.map(function (tm, i) {
      var w = wxInfo(d.weathercode[i]), dt = new Date(tm + "T12:00:00");
      var snow = d.snowfall_sum[i] > 0 ? "<small>" + (d.snowfall_sum[i] / 2.54).toFixed(1) + '" snow</small>' : "";
      var pp = d.precipitation_probability_max && d.precipitation_probability_max[i] != null ? "<small>" + d.precipitation_probability_max[i] + "% precip</small>" : "";
      return '<div class="wx-day"><small>' + dt.toLocaleDateString("en-US", { weekday: "short", month: "numeric", day: "numeric" }) +
        '</small><i class="bi ' + w[1] + '"></i><b>' + Math.round(d.temperature_2m_max[i]) + "° / " + Math.round(d.temperature_2m_min[i]) + "°</b><small>" + w[0] + "</small>" + snow + pp + "</div>";
    }).join("") + '</div><div class="wx-meta"><span>' + (stale ? "Offline: saved forecast from " : "Updated ") + new Date(t).toLocaleString("en-US", stale ? { weekday: "short", hour: "numeric", minute: "2-digit" } : { hour: "numeric", minute: "2-digit" }) +
      (stale ? "" : " · refreshes automatically") + '</span><button class="btn sm" id="wx-refresh"><i class="bi bi-arrow-clockwise"></i> Refresh</button></div>';
    var rb = document.getElementById("wx-refresh");
    if (rb) rb.addEventListener("click", function () { rb.disabled = true; loadWeather(); });
  }
  function loadWeather() {
    var box = document.getElementById("wx");
    if (!box) return;
    var a = T.start.slice(0, 10), b = T.end.slice(0, 10);
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + T.home.lat + "&longitude=" + T.home.lng +
      "&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_probability_max" +
      "&temperature_unit=fahrenheit&windspeed_unit=mph&timezone=America%2FDenver&start_date=" + a + "&end_date=" + b + "&_=" + Date.now();
    fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) {
      wxLast = Date.now();
      try { localStorage.setItem("colorado2026:wx", JSON.stringify({ t: wxLast, j: j })); } catch (e) {}
      drawWeather(box, j, wxLast, false);
    }).catch(function () {
      var saved = null;
      try { saved = JSON.parse(localStorage.getItem("colorado2026:wx")); } catch (e) {}
      if (saved && saved.j) { drawWeather(box, saved.j, saved.t, true); return; }
      if (!wxLast) box.innerHTML = '<p class="muted" style="margin:0">Forecast appears about 16 days before the trip (around Dec 3), or when you are online. <button class="btn sm" id="wx-refresh">Try again</button></p>';
      var rb = document.getElementById("wx-refresh");
      if (rb) rb.addEventListener("click", function () { loadWeather(); });
    });
  }
  setInterval(loadWeather, 15 * 60 * 1000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden && Date.now() - wxLast > 2 * 60 * 1000) loadWeather(); });
  window.addEventListener("online", loadWeather);

  /* ---------- Itinerary ---------- */
  function renderItinerary() {
    var el = document.getElementById("p-itinerary");
    var id = state.day || T.days[0].id;
    var idx = Math.max(0, T.days.findIndex(function (d) { return d.id === id; }));
    var d = T.days[idx];
    var chips = T.days.map(function (x, i) {
      return '<button class="tab' + (i === idx ? " active" : "") + '" data-i="' + i + '">' + esc(x.short) + "</button>";
    }).join("");
    var items = d.items.map(function (it) {
      var p = it.place && T.places[it.place];
      var link = p && p.lat != null ? ' <a class="maplink" target="_blank" rel="noopener" href="' + mapsUrl(p) + '"><i class="bi bi-geo-alt"></i> ' + esc(p.name) + "</a>" : "";
      if (it.link) link += ' <a class="maplink" target="_blank" rel="noopener" href="' + esc(it.link) + '"><i class="bi bi-box-arrow-up-right"></i> ' + esc(it.linkLabel || "Road conditions") + '</a>';
      return '<li><div class="t">' + esc(it.time) + "</div><h4>" + esc(it.title) + link + "</h4><p>" + esc(it.note) + "</p></li>";
    }).join("");
    el.innerHTML =
      '<div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:18px">' + chips + "</div>" +
      '<div class="card"><div class="day-head"><h2>' + esc(d.name) + "</h2>" +
      (d.highlight ? '<span class="pill ember">The big day</span>' : '<span class="pill">' + esc(d.short) + "</span>") + "</div>" +
      '<p class="lede" style="margin-bottom:0">' + esc(d.blurb) + "</p>" +
      '<ul class="timeline' + (d.highlight ? " highlight" : "") + '">' + items + "</ul></div>" +
      '<div class="day-nav">' +
        (idx > 0 ? '<button class="btn" data-i="' + (idx - 1) + '">← ' + esc(T.days[idx - 1].name) + "</button>" : "<span></span>") +
        (idx < T.days.length - 1 ? '<button class="btn primary" data-i="' + (idx + 1) + '">' + esc(T.days[idx + 1].name) + " →</button>" : "<span></span>") +
      "</div>";
    el.querySelectorAll("[data-i]").forEach(function (b) {
      b.addEventListener("click", function () { state.day = T.days[+b.dataset.i].id; save(); renderItinerary(); window.scrollTo({ top: document.getElementById("tabs").offsetTop - 1 }); });
    });
  }

  /* ---------- Map & ideas ---------- */
  var filter = "All";
  function renderPlaces() {
    var el = document.getElementById("p-places");
    var cats = ["All", "Do", "Eat", "Stay"];
    var list = T.ideas.filter(function (i) { return filter === "All" || i.cat === filter; }).map(function (i) {
      var p = T.places[i.where];
      var cls = i.cat === "Eat" ? "ember" : i.cat === "Stay" ? "spruce" : "";
      return '<div class="card idea"><div><span class="pill ' + cls + '">' + i.cat + "</span><h4>" + esc(i.name) + "</h4><p>" + esc(i.detail) + "</p></div>" +
        (p && p.lat != null ? '<a class="btn sm" target="_blank" rel="noopener" href="' + mapsUrl(p) + '">Map</a>' : "") + "</div>";
    }).join("");
    el.innerHTML = "<h2>Map &amp; Ideas</h2><p class=\"lede\">Nothing here is booked. These are ideas to pick from.</p>" +
      '<div id="map"></div><div class="filters">' + cats.map(function (c) {
        return '<button class="btn sm' + (c === filter ? " on" : "") + '" data-f="' + c + '">' + c + "</button>";
      }).join("") + "</div>" + list;
    el.querySelectorAll("[data-f]").forEach(function (b) {
      b.addEventListener("click", function () { filter = b.dataset.f; mapInst = null; renderPlaces(); initMap(); });
    });
  }
  function initMap() {
    if (!window.L || mapInst) return;
    var el = document.getElementById("map"); if (!el) return;
    mapInst = L.map(el, { scrollWheelZoom: false }).setView([T.home.lat, T.home.lng], 9);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }).addTo(mapInst);
    var pts = [];
    Object.keys(T.places).forEach(function (k) {
      var p = T.places[k]; if (p.lat == null) return;
      var home = k === "home";
      var icon = L.divIcon({ className: "", html: '<div style="width:' + (home ? 18 : 12) + "px;height:" + (home ? 18 : 12) + "px;border-radius:50%;background:" + (home ? "#c4703a" : "#4b7ba7") + ';border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)"></div>', iconSize: [18, 18], iconAnchor: [9, 9] });
      L.marker([p.lat, p.lng], { icon: icon }).addTo(mapInst).bindPopup("<b>" + esc(p.name) + "</b><br>" + esc(p.note) + '<br><a target="_blank" rel="noopener" href="' + mapsUrl(p) + '">Open in Maps</a>');
      if (p.type !== "airport") pts.push([p.lat, p.lng]);
    });
    if (pts.length) mapInst.fitBounds(pts, { padding: [30, 30] });
    setTimeout(function () { mapInst.invalidateSize(); }, 50);
  }

  /* ---------- Road trip ---------- */
  function renderRoad() {
    var el = document.getElementById("p-road"), RT = window.RoadTrip;
    var R = state.road = Object.assign({ dir: "out", out: "21:00", ret: "05:00", slack: 5, mode: "quick", target: "11:30", rtarget: "21:00", d1: "Driver 1", d2: "Driver 2" }, state.road || {});
    var out = R.dir !== "ret";
    var M = RT.compute(T, { dir: R.dir, out: R.out, ret: R.ret, slack: R.slack, mode: R.mode, target: out ? R.target : R.rtarget });
    var first = M.rows[0], last = M.last;
    var CLOSE = 13 * 60; // clerk closes 1:00 pm Mountain
    var margin = M.clerk ? CLOSE - (((M.clerk.arrive % 1440) + 1440) % 1440) : null;
    var rows = M.rows.map(function (r) {
      var s = r.stop, badges = "";
      if (s.kinds.indexOf("fuel") > -1) badges += '<span class="pill ember"><i class="bi bi-fuel-pump"></i> Fuel</span> ';
      if (s.kinds.indexOf("fuel?") > -1) badges += '<span class="pill ember"><i class="bi bi-fuel-pump"></i> Fuel if &lt; ½ tank</span> ';
      if (s.kinds.indexOf("meal") > -1) badges += '<span class="pill spruce"><i class="bi bi-cup-hot"></i> Meal</span> ';
      if (out && s.kinds.indexOf("license") > -1) badges += '<span class="pill ember"><i class="bi bi-file-earmark-heart"></i> License</span> ';
      if (out && s.kinds.indexOf("flowers") > -1) badges += '<span class="pill spruce"><i class="bi bi-flower1"></i> Flowers</span> ';
      if (s.kinds.indexOf("grocery") > -1) badges += '<span class="pill spruce"><i class="bi bi-basket"></i> Groceries</span> ';
      var when = r.isFirst ? "Depart " + RT.fmtClock(M.dep, M.startTz) : r.isLast ? "Arrive " + RT.fmtClock(r.arrive, r.tz) : RT.fmtClock(r.arrive, r.tz) + " – " + RT.fmtClock(r.depart, r.tz);
      var driver = "";
      if (r.driver != null) driver = (r.isFirst ? "Starts driving: " : "Switch: ") + (r.driver === 0 ? R.d1 : R.d2) + (r.isFirst ? "" : " takes the wheel");
      var q = s.nolink ? "" : encodeURIComponent(s.q2 || (s.name + (s.where ? " " + s.where : "")));
      var long = r.legMin >= 150 ? '<p style="margin:2px 0;color:var(--ember)"><i class="bi bi-exclamation-triangle"></i> Long leg (' + RT.fmtDur(r.legMin) + '). Plan a driver swap at a rest stop around the 2-hour mark.</p>' : "";
      var letter = s.id ? '<span class="stop-id">' + esc(s.id) + "</span> " : "";
      return '<li><div class="t">' + when + "</div><h4>" + letter + esc(s.name) + (s.where ? ' <span class="muted" style="font-weight:400">· ' + esc(s.where) + "</span>" : "") +
        (q ? ' <a class="maplink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + q + '"><i class="bi bi-geo-alt"></i> Find stop</a>' : "") + "</h4>" +
        (r.legMin ? '<p class="muted" style="margin-bottom:4px">' + RT.fmtDur(r.legMin) + " drive from the previous stop</p>" : "") + long +
        (badges ? '<div style="margin:4px 0">' + badges + "</div>" : "") +
        "<p>" + esc(r.note || "") + (r.stay ? ' <span class="muted">(~' + r.stay + " min stop)</span>" : "") + "</p>" +
        (driver ? '<p style="margin-top:4px;color:var(--spruce);font-weight:500"><i class="bi bi-arrow-left-right"></i> ' + esc(driver) + "</p>" : "") + "</li>";
    }).join("");
    var clerkCard = "";
    if (M.clerk) {
      var ok = margin >= 45, tight = margin >= 0 && margin < 45;
      clerkCard = '<div class="card" style="border-color:' + (ok ? "var(--line)" : "var(--ember)") + '"><div class="muted" style="font-size:.85rem">At the clerk (North Office, closes 1:00 pm MT)</div>' +
        '<b style="font-family:var(--serif);font-size:1.5rem">' + RT.fmtClock(M.clerk.arrive, "MT").replace(" (+1 day)", "") + "</b>" +
        '<p style="margin:6px 0 0;color:' + (ok ? "var(--spruce)" : "var(--ember)") + '">' + (margin < 0 ? '<i class="bi bi-x-octagon"></i> You would miss the 1:00 pm close. Leave earlier.' :
          (ok ? '<i class="bi bi-check-circle"></i> ' : '<i class="bi bi-exclamation-triangle"></i> Tight: ') + RT.fmtDur(margin) + " cushion before closing" + (tight ? ". Consider leaving earlier or using Quick stops." : ".")) + "</p></div>";
    }
    var tg = out ? "Arrive at the clerk by (MT)" : "Arrive home by (CT)";
    el.innerHTML = '<h2>Road Trip</h2><p class="lede">' + esc(out ? T.road.from + " → " + T.road.to : T.road.to + " → " + T.road.from) +
      ". Your Google Maps stops, with driver swaps and fuel marked. Drive times are Google's; stop lengths are adjustable.</p>" +
      '<div class="filters"><button class="btn sm' + (out ? " on" : "") + '" data-dir="out">Outbound · leave Fri 12/18 night</button><button class="btn sm' + (!out ? " on" : "") + '" data-dir="ret">Return · Wed 12/23</button></div>' +
      '<div class="filters"><button class="btn sm' + (!M.quick ? " on" : "") + '" data-mode="relaxed">Relaxed stops</button><button class="btn sm' + (M.quick ? " on" : "") + '" data-mode="quick">Quick stops</button></div>' +
      '<div class="card"><div class="grid" style="gap:10px">' +
        '<label>Depart (' + M.startTz + ')<input type="time" id="rd-time" value="' + (out ? R.out : R.ret) + '"></label>' +
        '<label>Extra time on Google\'s drive times (%)<input type="number" id="rd-slack" min="0" max="40" value="' + (+R.slack) + '"></label>' +
        '<label>First driver<input type="text" id="rd-d1" value="' + esc(R.d1) + '"></label>' +
        '<label>Second driver<input type="text" id="rd-d2" value="' + esc(R.d2) + '"></label></div>' +
        '<div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line)"><div class="grid" style="gap:10px;align-items:end"><label>' + tg + '<input type="time" id="rd-target" value="' + (out ? R.target : R.rtarget) + '"></label>' +
        '<div><b>Depart at ' + RT.fmtClock(M.reqDep, M.startTz) + '</b><div class="muted" style="font-size:.85rem">to hit that arrival time with the settings above</div></div></div>' +
        '<button class="btn sm" id="rd-use" style="margin-top:10px">Use this departure time</button></div></div>' +
      clerkCard +
      '<div class="sum"><div class="card"><b>' + RT.fmtDur(M.driveMin) + '</b><span>Driving</span></div><div class="card"><b>' + RT.fmtDur(M.stopMin) + '</b><span>Stops</span></div><div class="card"><b>' + M.fuel + '</b><span>Fuel stops</span></div></div>' +
      '<div class="card"><div class="muted" style="font-size:.85rem">' + (out ? "Estimated arrival at the Airbnb" : "Estimated arrival home") + '</div><b style="font-family:var(--serif);font-size:1.6rem">' + RT.fmtClock(last.arrive, last.tz).replace(" (+1 day)", "") + "</b></div>" +
      '<div class="card"><ul class="timeline">' + rows + "</ul></div>" +
      '<div class="card"><h3>Fuel plan</h3><ul style="margin:0;padding-left:18px;color:var(--muted)"><li>Start with a full tank. Fuel is marked at Casey\'s (B), Buc-ee\'s (D) and the Safeway Fuel Station (F).</li><li>Never let it drop below ¼ tank between Amarillo and Trinidad (long, sparse stretch). Top off at E if you are under half.</li><li>Check the Volvo\'s range display, and keep a buffer in winter. Cold cuts range.</li><li>Fill up before Ute Pass if the Safeway in Woodland Park has no fuel.</li></ul></div>' +
      (out ? '<div class="card"><h3>Night-drive tips</h3><ul style="margin:0;padding-left:18px;color:var(--muted)"><li>Both drivers rest Friday afternoon. Swap every ~2 hours, sooner if drowsy. Pull over for a real nap if needed.</li><li>The dark hours are the flat Texas stretches. Raton Pass should be mid-morning in daylight; check cotrip.org and nmroads.com at stops E and F.</li><li>The clerk closes at 1:00 pm Mountain. If you are running late, stay safe instead of rushing; the fallback is the main office Monday 12/21 morning.</li></ul></div>' : "") +
      '<div class="card"><h3>If there is no signal</h3><p class="muted" style="margin:0 0 8px">Save these before you leave, while you have data and Wi-Fi:</p><ul style="margin:0;padding-left:18px;color:var(--muted)"><li><b>This site:</b> open it twice with signal, then Add to Home Screen. It then works offline: itinerary, stops, lists and budget.</li><li><b>Offline route card:</b> <a class="maplink" href="./offline.html">open it</a> and save the image/page to your Photos or Files.</li><li><b>Google Maps:</b> profile picture → Offline maps → Select your own map. Download a few regions covering central Texas, the Texas Panhandle, northeast New Mexico, and southern Colorado. Offline maps support turn-by-turn driving.</li><li><b>Apple Maps (iOS 17+):</b> profile → Offline Maps → Download New Map. Pick the same regions.</li></ul></div>' +
      '<div class="card"><h3>Plan B: bad weather</h3><p class="muted" style="margin:0">If Raton Pass or I-25 is closed or icy, overnight in Trinidad, CO (or Raton, NM) and finish in the morning. If you miss the Saturday clerk window, the main office is open Monday 12/21 from 8:00 am; plan the ceremony for that afternoon. The Airbnb allows check-in after 11:00 am, so a late arrival is fine; tell the host.</p></div>';
    el.querySelectorAll("[data-dir]").forEach(function (b) { b.addEventListener("click", function () { state.road.dir = b.dataset.dir; save(); renderRoad(); }); });
    el.querySelectorAll("[data-mode]").forEach(function (b) { b.addEventListener("click", function () { state.road.mode = b.dataset.mode; save(); renderRoad(); }); });
    el.querySelector("#rd-time").addEventListener("change", function (e) { if (e.target.value) state.road[out ? "out" : "ret"] = e.target.value; save(); renderRoad(); });
    el.querySelector("#rd-slack").addEventListener("change", function (e) { state.road.slack = Math.max(0, Math.min(40, +e.target.value || 0)); save(); renderRoad(); });
    el.querySelector("#rd-target").addEventListener("change", function (e) { if (e.target.value) state.road[out ? "target" : "rtarget"] = e.target.value; save(); renderRoad(); });
    el.querySelector("#rd-use").addEventListener("click", function () { state.road[out ? "out" : "ret"] = M.reqVal; save(); renderRoad(); });
    el.querySelector("#rd-d1").addEventListener("change", function (e) { state.road.d1 = e.target.value.trim() || "Driver 1"; save(); renderRoad(); });
    el.querySelector("#rd-d2").addEventListener("change", function (e) { state.road.d2 = e.target.value.trim() || "Driver 2"; save(); renderRoad(); });
  }

  /* ---------- Cozy ---------- */
  function renderCozy() {
    var el = document.getElementById("p-cozy");
    state.meals = state.meals || {}; state.movies = state.movies || T.cozy.movies.slice(); state.seen = state.seen || {};
    var meals = T.cozy.meals.map(function (m) {
      var v = state.meals[m.id] != null ? state.meals[m.id] : m.note;
      return '<div class="card"><h3>' + esc(m.day) + '</h3><textarea data-m="' + m.id + '" placeholder="What is cooking?">' + esc(v) + "</textarea></div>";
    }).join("");
    var movies = state.movies.map(function (m, i) {
      var on = !!state.seen[m];
      return '<div class="row' + (on ? " paid" : "") + '" style="grid-template-columns:24px 1fr 30px"><input type="checkbox" data-s="' + i + '"' + (on ? " checked" : "") + ' title="Watched"><div class="nm">' + esc(m) + '</div><button class="x" data-r="' + i + '" title="Remove"><i class="bi bi-x-lg"></i></button></div>';
    }).join("");
    el.innerHTML = '<h2>Cozy</h2><p class="lede">The point of the trip: warm, quiet, and unhurried.</p>' +
      '<div class="grid" style="margin-bottom:22px">' +
        '<div class="card stat"><i class="bi bi-droplet-half"></i><div><b>Hot tub</b><span>Every evening; check temp + cover rules</span></div></div>' +
        '<div class="card stat"><i class="bi bi-fire"></i><div><b>Fire + blankets</b><span>Confirm firewood and fireplace rules</span></div></div>' +
      "</div><h3>Menu plan</h3>" + meals +
      '<h3 style="margin-top:22px">Movie watchlist</h3><div class="card">' + (movies || '<p class="muted">Nothing yet.</p>') +
      '<div class="add" style="grid-template-columns:1fr auto"><input type="text" id="mv-name" placeholder="Add a movie"><button class="btn primary" id="mv-add">Add</button></div></div>';
    el.querySelectorAll("[data-m]").forEach(function (t) { t.addEventListener("input", function () { state.meals[t.dataset.m] = t.value; save(); }); });
    el.querySelectorAll("[data-s]").forEach(function (c) { c.addEventListener("change", function () { state.seen[state.movies[+c.dataset.s]] = c.checked; save(); renderCozy(); }); });
    el.querySelectorAll("[data-r]").forEach(function (c) { c.addEventListener("click", function () { state.movies.splice(+c.dataset.r, 1); save(); renderCozy(); }); });
    document.getElementById("mv-add").addEventListener("click", function () {
      var v = document.getElementById("mv-name").value.trim(); if (!v) return;
      state.movies.push(v); save(); renderCozy();
    });
  }

  /* ---------- Shopping list ---------- */
  function shopItems() {
    var S = T.shopping;
    if (!state.shop) { state.shop = S.items.map(function (i) { return { id: i.id, name: i.name, cat: i.cat, store: i.store, done: false }; }); state.shopSeen = S.items.map(function (i) { return i.id; }); save(); return state.shop; }
    var seen = state.shopSeen || state.shop.map(function (i) { return i.id; });
    S.items.forEach(function (i) {
      var mine = state.shop.filter(function (x) { return x.id === i.id; })[0];
      if (mine) { mine.name = i.name; mine.cat = i.cat; mine.store = i.store; }
      else if (seen.indexOf(i.id) === -1) state.shop.push({ id: i.id, name: i.name, cat: i.cat, store: i.store, done: false });
      if (seen.indexOf(i.id) === -1) seen.push(i.id);
    });
    state.shopSeen = seen; save();
    return state.shop;
  }
  function renderShop() {
    var el = document.getElementById("p-shop"), S = T.shopping, items = shopItems();
    var view = state.shopView || "cat", byStore = view === "store";
    var groups = byStore ? S.stores : S.cats, key = byStore ? "store" : "cat";
    var done = items.filter(function (i) { return i.done; }).length;
    var cards = groups.map(function (g) {
      var list = items.map(function (it, n) { return { it: it, n: n }; }).filter(function (x) { return x.it[key] === g; });
      if (!list.length) return "";
      var dn = list.filter(function (x) { return x.it.done; }).length;
      var rows = list.map(function (x) {
        var tag = byStore ? x.it.cat : x.it.store;
        return '<div class="row shop' + (x.it.done ? " paid" : "") + '"><input type="checkbox" data-c="' + x.n + '"' + (x.it.done ? " checked" : "") + '><div class="nm">' + esc(x.it.name) + '</div><span class="pill' + (!byStore && x.it.store === "Trader Joe\'s" ? " ember" : "") + '">' + esc(tag) + '</span><button class="x" data-d="' + x.n + '" title="Remove"><i class="bi bi-x-lg"></i></button></div>';
      }).join("");
      return '<div class="card"><h3>' + esc(g) + ' <span class="muted" style="font-family:var(--sans);font-size:.85rem;font-weight:400">' + dn + " / " + list.length + "</span></h3>" + rows + "</div>";
    }).join("");
    var opt = function (arr, sel) { return arr.map(function (v) { return '<option' + (v === sel ? " selected" : "") + ">" + esc(v) + "</option>"; }).join(""); };
    el.innerHTML = '<h2>Shopping</h2><p class="lede">Tap to check things off as you shop. Flowers are the Trader Joe\'s stop on Sat 12/19, and the big grocery run is on the way to the Airbnb.</p>' +
      '<div class="progress"><div id="sh-bar" style="width:' + (items.length ? done / items.length * 100 : 0) + '%"></div></div>' +
      '<div class="filters"><button class="btn sm' + (!byStore ? " on" : "") + '" data-v="cat">By category</button><button class="btn sm' + (byStore ? " on" : "") + '" data-v="store">By store</button>' +
      '<span class="muted" style="margin-left:auto;align-self:center;font-size:.85rem">' + done + " / " + items.length + ' done</span></div>' +
      cards +
      '<div class="card"><h3>Add an item</h3><div class="add shop-add"><input type="text" id="sh-name" placeholder="Item"><select id="sh-cat">' + opt(S.cats, S.cats[0]) + '</select><select id="sh-store">' + opt(S.stores, "Grocery store") + '</select><button class="btn primary" id="sh-add">Add</button></div></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" id="sh-copy"><i class="bi bi-clipboard"></i> Copy what\'s left</button><button class="btn sm" id="sh-reset">Uncheck all</button></div><p class="muted" id="sh-msg" style="font-size:.85rem;margin-top:8px"></p>';
    el.querySelectorAll("[data-c]").forEach(function (c) { c.addEventListener("change", function () { items[+c.dataset.c].done = c.checked; save(); renderShop(); }); });
    el.querySelectorAll("[data-d]").forEach(function (c) { c.addEventListener("click", function () { items.splice(+c.dataset.d, 1); save(); renderShop(); }); });
    el.querySelectorAll("[data-v]").forEach(function (c) { c.addEventListener("click", function () { state.shopView = c.dataset.v; save(); renderShop(); }); });
    document.getElementById("sh-add").addEventListener("click", function () {
      var nm = document.getElementById("sh-name").value.trim(); if (!nm) return;
      items.push({ id: "c" + Date.now(), name: nm, cat: document.getElementById("sh-cat").value, store: document.getElementById("sh-store").value, done: false }); save(); renderShop();
    });
    document.getElementById("sh-reset").addEventListener("click", function () { items.forEach(function (i) { i.done = false; }); save(); renderShop(); });
    document.getElementById("sh-copy").addEventListener("click", function () {
      var out = S.stores.map(function (st) {
        var l = items.filter(function (i) { return !i.done && i.store === st; }).map(function (i) { return "- " + i.name; });
        return l.length ? st + "\n" + l.join("\n") : "";
      }).filter(Boolean).join("\n\n");
      var msg = document.getElementById("sh-msg");
      (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(out) : Promise.reject()).then(function () { msg.textContent = "Copied. Paste it into Notes or a message."; }, function () { msg.textContent = "Couldn't copy automatically."; });
    });
  }

  /* ---------- Outfits & Packing ---------- */
  function renderLooks() {
    var el = document.getElementById("p-looks");
    state.packed = state.packed || {}; state.looks = state.looks || {};
    var total = 0, done = 0;
    var cats = Object.keys(T.packing).map(function (cat) {
      var rows = T.packing[cat].map(function (item, i) {
        var key = cat + "|" + item; total++; var on = !!state.packed[key]; if (on) done++;
        return '<label class="check' + (on ? " done" : "") + '"><input type="checkbox" data-k="' + esc(key) + '"' + (on ? " checked" : "") + "><span>" + esc(item) + "</span></label>";
      }).join("");
      return '<div class="card"><h3>' + esc(cat) + "</h3>" + rows + "</div>";
    }).join("");
    var looks = T.looks.map(function (l) {
      var v = state.looks[l.id] != null ? state.looks[l.id] : l.note;
      return '<div class="card"><h3>' + esc(l.title) + '</h3><textarea data-l="' + l.id + '" placeholder="Notes, links, who\'s wearing what…">' + esc(v) + "</textarea></div>";
    }).join("");
    el.innerHTML = "<h2>Outfits &amp; Packing</h2><p class=\"lede\">Layers are the whole game: cold mornings, sunny afternoons, freezing nights.</p>" +
      "<h3>Looks</h3>" + looks +
      '<h3 style="margin-top:22px">Packing list <span class="muted" style="font-family:var(--sans);font-size:.9rem" id="pk-count"></span></h3><div class="progress"><div id="pk-bar"></div></div>' + cats;
    function upd() {
      var t = 0, d = 0;
      el.querySelectorAll("[data-k]").forEach(function (c) { t++; if (c.checked) d++; });
      document.getElementById("pk-count").textContent = d + " / " + t;
      document.getElementById("pk-bar").style.width = (t ? d / t * 100 : 0) + "%";
    }
    upd();
    el.querySelectorAll("[data-k]").forEach(function (c) {
      c.addEventListener("change", function () {
        state.packed[c.dataset.k] = c.checked; save();
        c.parentNode.classList.toggle("done", c.checked); upd();
      });
    });
    el.querySelectorAll("[data-l]").forEach(function (t) {
      t.addEventListener("input", function () { state.looks[t.dataset.l] = t.value; save(); });
    });
  }

  /* ---------- Budget ---------- */
  function budgetItems() {
    if (!state.budget) {
      state.budget = T.budget.map(function (b) { return { id: b.id, name: b.name, amount: b.amount, paid: b.paid, note: b.note }; });
      state.budgetSeen = T.budget.map(function (b) { return b.id; });
      save();
      return state.budget;
    }
    // Keep saved amounts and paid checkboxes, but pick up edits made to names/notes in data.js,
    // and add any new default items that were introduced after this device first saved its list.
    var seen = state.budgetSeen || state.budget.map(function (b) { return b.id; });
    T.budget.forEach(function (b) {
      var mine = state.budget.filter(function (x) { return x.id === b.id; })[0];
      if (mine) { mine.name = b.name; mine.note = b.note; if (!mine.amount && b.amount) mine.amount = b.amount; }
      else if (seen.indexOf(b.id) === -1) { state.budget.push({ id: b.id, name: b.name, amount: b.amount, paid: b.paid, note: b.note }); }
      if (seen.indexOf(b.id) === -1) seen.push(b.id);
    });
    state.budgetSeen = seen; save();
    return state.budget;
  }
  function renderBudget() {
    var el = document.getElementById("p-budget");
    var items = budgetItems();
    var total = items.reduce(function (s, i) { return s + (+i.amount || 0); }, 0);
    var paid = items.reduce(function (s, i) { return s + (i.paid ? (+i.amount || 0) : 0); }, 0);
    var rows = items.map(function (i, n) {
      return '<div class="row' + (i.paid ? " paid" : "") + '"><input type="checkbox" data-p="' + n + '"' + (i.paid ? " checked" : "") + ' title="Paid">' +
        '<div class="nm">' + esc(i.name) + (i.note ? "<small>" + esc(i.note) + "</small>" : "") + "</div>" +
        '<input type="number" min="0" step="1" inputmode="decimal" data-a="' + n + '" value="' + (+i.amount || "") + '" placeholder="$0">' +
        '<button class="x" data-d="' + n + '" title="Remove"><i class="bi bi-x-lg"></i></button></div>';
    }).join("");
    el.innerHTML = "<h2>Budget</h2><p class=\"lede\">Add amounts as you book. Check the box once an item is paid.</p>" +
      '<div class="sum"><div class="card"><b>' + money(total) + "</b><span>Total</span></div>" +
      '<div class="card"><b>' + money(paid) + "</b><span>Paid</span></div>" +
      '<div class="card"><b>' + money(total - paid) + "</b><span>Remaining</span></div></div>" +
      '<div class="card">' + (rows || '<p class="muted">No items yet.</p>') +
      '<div class="add"><input type="text" id="b-name" placeholder="Add an item"><input type="number" id="b-amt" min="0" inputmode="decimal" placeholder="$"><button class="btn primary" id="b-add">Add</button></div></div>' +
      '<div class="share-line"><span>Split evenly by <input type="number" id="split" min="1" value="' + (state.split || 2) + '" style="width:64px;display:inline-block;padding:4px 8px"></span><b id="split-out">' + money(total / (state.split || 2)) + " each</b></div>";
    el.querySelectorAll("[data-p]").forEach(function (c) { c.addEventListener("change", function () { items[+c.dataset.p].paid = c.checked; save(); renderBudget(); }); });
    el.querySelectorAll("[data-a]").forEach(function (c) { c.addEventListener("change", function () { items[+c.dataset.a].amount = +c.value || 0; save(); renderBudget(); }); });
    el.querySelectorAll("[data-d]").forEach(function (c) { c.addEventListener("click", function () { items.splice(+c.dataset.d, 1); save(); renderBudget(); }); });
    document.getElementById("b-add").addEventListener("click", function () {
      var nm = document.getElementById("b-name").value.trim();
      if (!nm) return;
      items.push({ id: "c" + Date.now(), name: nm, amount: +document.getElementById("b-amt").value || 0, paid: false, note: "" });
      save(); renderBudget();
    });
    document.getElementById("split").addEventListener("input", function (e) {
      state.split = Math.max(1, +e.target.value || 1); save();
      document.getElementById("split-out").textContent = money(total / state.split) + " each";
    });
  }

  /* ---------- Snow ---------- */
  (function snow() {
    var c = document.getElementById("snow"), x = c.getContext("2d");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var W, H, flakes = [], on = true, color = "rgba(120,150,180,.38)", frame = 0;
    function readColor() { color = getComputedStyle(document.documentElement).getPropertyValue("--snow").trim() || color; }
    window.__snowRefresh = function (v) {
      if (typeof v === "boolean") on = v;
      c.style.display = on && !reduce ? "block" : "none";
      readColor();
    };
    if (reduce) { c.style.display = "none"; return; }
    function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
    size(); addEventListener("resize", size);
    var n = innerWidth < 600 ? 40 : 80;
    for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + .6, v: Math.random() * .6 + .3, p: Math.random() * 6 });
    (function loop() {
      if (on) {
        if (frame++ % 60 === 0) readColor();
        x.clearRect(0, 0, W, H);
        x.fillStyle = color;
        flakes.forEach(function (f) {
          f.y += f.v; f.p += .01; f.x += Math.sin(f.p) * .3;
          if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
          x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill();
        });
      }
      requestAnimationFrame(loop);
    })();
  })();

  /* ---------- Hero scene: topo lines + mountains + pine forest ---------- */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function treePath(x, base, h) {
    var w = h * .42, R = [], t, top, hw;
    for (t = 0; t < 3; t++) {
      top = base - h + t * h * .27; hw = w * (.34 + .26 * t) / 1.2;
      R.push([x + hw, top + h * .33]);
      if (t < 2) R.push([x + hw * .4, top + h * .33]);
    }
    var pts = ["M" + x + " " + (base - h)];
    R.forEach(function (p) { pts.push("L" + p[0].toFixed(1) + " " + p[1].toFixed(1)); });
    pts.push("L" + (x + w * .05) + " " + base, "L" + (x - w * .05) + " " + base);
    R.slice().reverse().forEach(function (p) { pts.push("L" + (2 * x - p[0]).toFixed(1) + " " + p[1].toFixed(1)); });
    return pts.join("") + "Z";
  }
  function treeRow(cls, count, base, hMin, hMax, seed) {
    var r = rng(seed), d = "";
    for (var i = 0; i < count; i++) d += treePath(Math.round(r() * 1240 - 20), base, hMin + r() * (hMax - hMin));
    return '<path class="' + cls + '" d="' + d + '"/>';
  }
  function topoSvg() {
    var cs = [[260, 150, 190], [760, 120, 230], [1080, 190, 170]], d = "";
    cs.forEach(function (c, ci) {
      for (var k = 1; k <= 8; k++) {
        var r = c[2] * k / 8, pts = [];
        for (var a = 0; a <= 72; a++) {
          var th = a / 72 * 6.2832, rr = r * (1 + .13 * Math.sin(3 * th + k * .6 + ci) + .08 * Math.sin(5 * th + ci * 2));
          pts.push((c[0] + Math.cos(th) * rr * 1.9).toFixed(1) + " " + (c[1] + Math.sin(th) * rr * .8).toFixed(1));
        }
        d += '<path d="M' + pts.join("L") + 'Z"/>';
      }
    });
    return '<svg class="topo" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMid slice">' + d + "</svg>";
  }
  function ridge(W, H, base, amp, step, seed) {
    var r = rng(seed), pts = [[0, base - amp * (.15 + .3 * r())]], x = 0, up = true;
    while (x < W) {
      x += step * (.6 + .8 * r());
      pts.push([Math.min(x, W), base - amp * (up ? .45 + .55 * r() : .02 + .28 * r())]);
      up = !up;
    }
    return pts;
  }
  function ridgePath(pts, H) {
    return "M0 " + H + pts.map(function (p) { return "L" + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("") + "L" + pts[pts.length - 1][0] + " " + H + "Z";
  }
  function snowCaps(pts, thresh) {
    var d = "";
    for (var i = 1; i < pts.length - 1; i++) {
      var p = pts[i], l = pts[i - 1], n = pts[i + 1];
      if (p[1] < l[1] && p[1] < n[1] && p[1] < thresh) {
        var t = .26, lx = p[0] + (l[0] - p[0]) * t, ly = p[1] + (l[1] - p[1]) * t, rx = p[0] + (n[0] - p[0]) * t, ry = p[1] + (n[1] - p[1]) * t;
        d += "M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + "L" + rx.toFixed(1) + " " + ry.toFixed(1) +
          "L" + (p[0] + (rx - p[0]) * .35).toFixed(1) + " " + (ry + 7).toFixed(1) +
          "L" + (p[0] - (p[0] - lx) * .1).toFixed(1) + " " + (Math.max(ly, ry) + 12).toFixed(1) +
          "L" + (p[0] - (p[0] - lx) * .55).toFixed(1) + " " + (ly + 6).toFixed(1) + "L" + lx.toFixed(1) + " " + ly.toFixed(1) + "Z";
      }
    }
    return '<path class="cap" d="' + d + '"/>';
  }
  function treeLine(cls, W, base, hMin, hMax, gap, seed) {
    var r = rng(seed), d = "", x = -10;
    while (x < W + 10) { d += treePath(Math.round(x), base, hMin + r() * (hMax - hMin)); x += gap * (.55 + .9 * r()); }
    return '<path class="' + cls + '" d="' + d + '"/>';
  }
  function buildScene() {
    var W = Math.max(320, document.documentElement.clientWidth), H = W < 600 ? 170 : W < 1100 ? 210 : 250, k = H / 250;
    var far = ridge(W, H, H - 40 * k, 150 * k, 150 * k, 5), mid = ridge(W, H, H - 20 * k, 85 * k, 120 * k, 9);
    var svg = '<svg class="mountains" style="height:' + H + 'px" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '">' +
      '<path class="m3" d="' + ridgePath(far, H) + '"/>' + snowCaps(far, H - 95 * k) +
      '<path class="m2" d="' + ridgePath(mid, H) + '"/>' +
      treeLine("tree-back", W, H - 22 * k, 34 * k, 62 * k, 26 * k, 11) +
      treeLine("tree-mid", W, H - 11 * k, 44 * k, 78 * k, 38 * k, 23) +
      treeLine("tree-front", W, H + 2, 56 * k, 98 * k, 62 * k, 37) +
      '<rect class="ground" x="0" y="' + (H - 6) + '" width="' + W + '" height="8"/></svg>';
    return topoSvg() + svg;
  }
  document.getElementById("scene").innerHTML = buildScene();
  var lastW = document.documentElement.clientWidth, rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      var w = document.documentElement.clientWidth;
      if (Math.abs(w - lastW) > 40) { lastW = w; document.getElementById("scene").innerHTML = buildScene(); }
    }, 200);
  });
  if (window.__snowRefresh) window.__snowRefresh(true);

  /* ---------- Init ---------- */
  var banner = document.createElement("div");
  banner.className = "offline-banner"; banner.style.display = "none";
  banner.innerHTML = '<i class="bi bi-wifi-off"></i> You are offline. The itinerary, stops, lists and budget still work, and weather shows the last saved forecast. For navigation, use your downloaded offline map.';
  content.parentNode.insertBefore(banner, content);
  function netState() { banner.style.display = navigator.onLine === false ? "block" : "none"; }
  window.addEventListener("online", netState); window.addEventListener("offline", netState); netState();
  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.register("./sw.js").then(function () { return navigator.serviceWorker.ready; }).then(function () {
      // fetch once more through the service worker so fonts, icons and libraries are saved too
      (performance.getEntriesByType("resource") || []).forEach(function (r) {
        if (/^https:/.test(r.name) && !/open-meteo|tile\.openstreetmap/.test(r.name)) fetch(r.name, { mode: "no-cors" }).catch(function () {});
      });
      var f = document.getElementById("offline-ready"); if (f) f.textContent = "Saved for offline use on this device.";
    }).catch(function () {});
  }
  renderOverview(); renderItinerary(); renderRoad(); renderCozy(); renderShop(); renderPlaces(); renderLooks(); renderBudget();
  show(state.tab || "overview", true);
})();
