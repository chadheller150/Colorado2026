// Road trip schedule engine. Used by the main site (app.js) and the offline card (offline.html).
(function () {
  var TZ = { CT: 0, MT: -60 };

  function fmtDur(m) {
    m = Math.round(m);
    var h = Math.floor(m / 60), r = m % 60;
    return h ? h + "h " + (r < 10 ? "0" : "") + r + "m" : r + "m";
  }
  function fmtClock(min, tz) {
    var day = Math.floor(min / 1440), m = ((min % 1440) + 1440) % 1440, h = Math.floor(m / 60), mm = m % 60;
    return (h % 12 || 12) + ":" + (mm < 10 ? "0" : "") + mm + " " + (h < 12 ? "am" : "pm") + " " + tz +
      (day > 0 ? " (+1 day)" : day < 0 ? " (day before)" : "");
  }
  function parseHM(s) { var p = String(s || "0:0").split(":"); return (+p[0]) * 60 + (+p[1] || 0); }

  // R: { dir: "out"|"ret", out: "HH:MM", ret: "HH:MM", slack: percent, mode: "relaxed"|"quick", target: "HH:MM" }
  function computeRoad(T, R) {
    var out = R.dir !== "ret", quick = R.mode === "quick";
    var slack = 1 + (isFinite(+R.slack) ? +R.slack : 5) / 100;
    var base = T.road.stops, cum = [], c = 0;
    base.forEach(function (s, i) { c += i ? s.legMin : 0; cum.push(c); });

    var seq = base.map(function (s, i) { return { s: s, idx: i }; });
    if (!out) seq = seq.filter(function (x) { return !x.s.skipRet; }).reverse();

    function dur(s) {
      if (!out && s.rmin != null) return s.rmin;
      return quick && s.q != null ? s.q : s.min;
    }

    var startTz = seq[0].s.tz, dep = parseHM(out ? R.out : R.ret);
    var elapsed = 0, driveMin = 0, stopMin = 0, fuel = 0, legNo = 0, rows = [];
    seq.forEach(function (x, i) {
      var s = x.s, legMin = 0;
      if (i > 0) {
        var raw = out ? s.legMin : Math.abs(cum[seq[i - 1].idx] - cum[x.idx]);
        legMin = Math.round(raw * slack);
        elapsed += legMin; driveMin += legMin;
      }
      var isFirst = i === 0, isLast = i === seq.length - 1;
      var stay = isFirst || isLast ? 0 : dur(s);
      var tzShift = TZ[s.tz] - TZ[startTz];
      var arrive = dep + elapsed + tzShift;
      var row = {
        stop: s, i: i, isFirst: isFirst, isLast: isLast, legMin: legMin, stay: stay, tz: s.tz,
        elapsedArrive: elapsed, arrive: arrive, depart: arrive + stay,
        driver: isLast ? null : legNo % 2, note: out ? s.note : s.ret
      };
      if (!isLast) legNo++;
      if (s.kinds.indexOf("fuel") > -1) fuel++;
      elapsed += stay; stopMin += stay;
      rows.push(row);
    });

    var last = rows[rows.length - 1];
    var tgtRow = out ? rows.filter(function (r) { return r.stop.kinds.indexOf("license") > -1; })[0] || last : last;
    var reqDep = parseHM(R.target) - tgtRow.elapsedArrive - (TZ[tgtRow.tz] - TZ[startTz]);
    var norm = ((reqDep % 1440) + 1440) % 1440;
    return {
      out: out, quick: quick, rows: rows, startTz: startTz, dep: dep,
      driveMin: driveMin, stopMin: stopMin, fuel: fuel, last: last, clerk: out ? tgtRow : null, targetRow: tgtRow,
      reqDep: reqDep, reqVal: ("0" + Math.floor(norm / 60)).slice(-2) + ":" + ("0" + (norm % 60)).slice(-2)
    };
  }

  window.RoadTrip = { compute: computeRoad, fmtDur: fmtDur, fmtClock: fmtClock, TZ: TZ };
})();
