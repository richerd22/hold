(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("hold-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["tr", "#tracks"], ["st", "#studies"], ["li", "#licensing"], ["mo", "#moments"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the desk phone: press Hold for original hold music; the phone-line key squeezes it to 300-3,400 Hz */
  var ph = $("ph");
  if (ph) {
    var hold = $("ph-hold"), line = $("ph-line"), l1 = $("ph-l1"), l2 = $("ph-l2"), cv = $("phc"), g = cv.getContext("2d");
    var ac = null, out = null, hp = null, lp = null, bus = null, next = 0, timers = [], t0 = 0, caller = 7, onLine = true, playing = false, tick = null;
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var W = cv.width, H = cv.height;
    function fx(f) { return 24 + (Math.log10(f) - Math.log10(20)) / (Math.log10(20000) - Math.log10(20)) * (W - 48); }
    function band() {
      g.clearRect(0, 0, W, H); g.fillStyle = "#2a2418"; g.fillRect(0, 0, W, H);
      var x0 = fx(onLine ? 300 : 20), x1 = fx(onLine ? 3400 : 20000);
      g.fillStyle = "rgba(184,212,138,.12)"; g.fillRect(x0, 18, x1 - x0, H - 50);
      var n = 64, ts = (performance.now() - t0) / 1000;
      for (var k = 0; k < n; k++) {
        var f = Math.pow(10, Math.log10(40) + k / n * (Math.log10(16000) - Math.log10(40))), x = fx(f);
        var e = playing ? (.35 + .35 * Math.abs(Math.sin(k * .7 + ts * (still ? 0 : 3.1))) * Math.exp(-Math.abs(Math.log2(f / 600)) / 2.4)) : .04;
        if (onLine && (f < 300 || f > 3400)) e *= .08;
        var h = e * (H - 56);
        g.fillStyle = (f < 300 || f > 3400) && onLine ? "rgba(173,159,132,.5)" : "#b8d48a";
        g.fillRect(x - 2, H - 34 - h, 4, h);
      }
      g.fillStyle = "#ad9f84"; g.font = "15px VT323, monospace"; g.textAlign = "center";
      [[100, "100 Hz"], [300, "300"], [1000, "1 kHz"], [3400, "3,400"], [10000, "10 kHz"]].forEach(function (m) { g.fillText(m[1], fx(m[0]), H - 12); });
      if (playing && !still) tick = requestAnimationFrame(band);
    }
    function graph() {
      if (!ac) return;
      hp.frequency.value = onLine ? 300 : 10; lp.frequency.value = onLine ? 3400 : 20000;
    }
    /* an original, public-domain-safe loop: a pentatonic tune over two chords */
    var MEL = [0, 4, 7, 9, 7, 4, 2, 4, 0, 2, 4, 7, 9, 12, 9, 7], BASS = [0, 0, -5, -5], BPM = 96;
    function note(freq, t, d, type, vol) {
      var o = ac.createOscillator(), e = ac.createGain();
      o.type = type; o.frequency.value = freq;
      e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(vol, t + .02); e.gain.exponentialRampToValueAtTime(.0008, t + d);
      o.connect(e); e.connect(bus); o.start(t); o.stop(t + d + .05);
    }
    function loop() {
      if (!playing || !bus) return;
      var beat = 60 / BPM / 2, len = MEL.length * beat, base = 392;
      if (next < ac.currentTime + .05) next = ac.currentTime + .05;
      var t = next;
      MEL.forEach(function (st, k) { note(base * Math.pow(2, st / 12), t + k * beat, beat * 1.1, "triangle", .18); });
      BASS.forEach(function (st, k) { note(98 * Math.pow(2, st / 12), t + k * beat * 4, beat * 4, "sine", .28); note(196 * Math.pow(2, (st + 4) / 12), t + k * beat * 4, beat * 4, "sine", .06); });
      next = t + len;
      timers.push(setTimeout(loop, Math.max(50, (next - ac.currentTime - .4) * 1000)));
    }
    function clock() {
      if (!playing) return;
      var s2 = Math.floor((performance.now() - t0) / 1000), m = Math.floor(s2 / 60), r = s2 % 60;
      l1.textContent = "ON HOLD " + (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
      if (s2 && s2 % 9 === 0 && caller > 1) caller--;
      l2.textContent = caller > 1 ? "You are caller " + caller : "Please continue to hold";
      timers.push(setTimeout(clock, 1000));
    }
    hold.addEventListener("click", function () {
      playing = !playing; hold.setAttribute("aria-pressed", playing ? "true" : "false");
      timers.forEach(clearTimeout); timers = []; if (tick) cancelAnimationFrame(tick);
      if (playing) {
        try {
          if (!ac) {
            ac = new (window.AudioContext || window.webkitAudioContext)();
            hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.Q.value = .9;
            lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.Q.value = .9;
            out = ac.createGain(); out.gain.value = .5;
            hp.connect(lp); lp.connect(out); out.connect(ac.destination);
          }
          if (ac.state === "suspended") ac.resume();
          if (bus) { try { bus.disconnect(); } catch (e) {} }
          bus = ac.createGain(); bus.gain.value = 1; bus.connect(hp); next = 0;
          graph(); loop();
        } catch (e) {}
        t0 = performance.now(); caller = 7; clock(); band();
      } else {
        if (bus) { var b = bus, now = ac.currentTime; b.gain.cancelScheduledValues(now); b.gain.setValueAtTime(b.gain.value, now); b.gain.linearRampToValueAtTime(0, now + .08); setTimeout(function () { try { b.disconnect(); } catch (e) {} }, 150); bus = null; }
        l1.textContent = "LINE 1"; l2.textContent = "Press hold"; band();
      }
    });
    line.addEventListener("click", function () { onLine = !onLine; line.setAttribute("aria-pressed", onLine ? "true" : "false"); graph(); band(); });
    band();
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
