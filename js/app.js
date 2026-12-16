/* ============================================================
   生日网页 · 交互逻辑
   依赖：content.js（内容）、landmarks.js（SVG）、style.css（样式）
   ============================================================ */
(function () {
  "use strict";

  var cfg = window.BIRTHDAY_CONFIG || {};
  var LANDMARKS = window.LANDMARKS || {};
  var reduced = !!(window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function $(sel, root) { return (root || document).querySelector(sel); }
  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && value != null) el.textContent = value;
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* data: URI → Blob URL：内嵌媒体在 iOS Safari 上更稳（可播放 / 可反复加载） */
  function mediaUrl(src) {
    if (typeof src !== "string" || src.indexOf("data:") !== 0) return src;
    try {
      var comma = src.indexOf(",");
      if (comma < 0) return src;
      var meta = src.slice(5, comma);
      var isBase64 = /;base64/i.test(meta);
      var type = meta.replace(/;base64/i, "").split(";")[0] || "application/octet-stream";
      var raw = isBase64 ? atob(src.slice(comma + 1)) : decodeURIComponent(src.slice(comma + 1));
      var bytes = new Uint8Array(raw.length);
      for (var i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i) & 0xff;
      return URL.createObjectURL(new Blob([bytes], { type: type }));
    } catch (e) {
      return src;
    }
  }

  /* ============================================================
     打字机
     el 用 textContent 逐字追加；换行交给 CSS white-space: pre-line。
     返回 { done: Promise, finish: () => void }，finish 可立即补完。
     ============================================================ */
  function typewriter(el, text, cps) {
    var chars = Array.from(String(text == null ? "" : text));
    var speed = Math.max(18, Math.min(90, 1000 / (cps || 20)));
    var i = 0, timer = null, resolveDone;
    var done = new Promise(function (r) { resolveDone = r; });

    el.classList.add("is-typing");

    function finish() {
      if (i >= chars.length) return;
      clearTimeout(timer);
      i = chars.length;
      el.textContent = chars.join("");
      el.classList.remove("is-typing");
      resolveDone();
    }

    function step() {
      if (i >= chars.length) {
        el.classList.remove("is-typing");
        resolveDone();
        return;
      }
      var ch = chars[i++];
      el.textContent += ch;
      var pause = 0;
      if (ch === "，" || ch === "、") pause = speed * 2;
      else if (ch === "。" || ch === "！" || ch === "？") pause = speed * 3;
      else if (ch === "\n") pause = speed * 2;
      timer = setTimeout(step, speed + pause);
    }

    step();
    return { done: done, finish: finish };
  }

  /* ============================================================
     星空背景（固定全屏 canvas）
     ============================================================ */
  function createSky(canvas) {
    if (!canvas) return { setFinale: function () {} };
    var ctx = canvas.getContext("2d");
    var w = 0, h = 0, dpr = 1;
    var stars = [], extra = [], meteors = [];
    var mix = 0, targetMix = 0;
    var rafId = 0, running = false, last = 0, nextMeteor = 2.5;

    var COLORS = [
      "255,255,255", "255,255,255", "255,255,255",
      "255,224,180", "255,190,214", "180,214,255", "200,190,255"
    ];

    function rand(a, b) { return a + Math.random() * (b - a); }
    function pickColor() { return COLORS[(Math.random() * COLORS.length) | 0]; }

    function makeStar() {
      var big = Math.random() < 0.12;
      return {
        x: Math.random(), y: Math.random(),
        r: big ? rand(1.1, 1.8) : rand(0.35, 1.05),
        a: big ? rand(0.55, 0.95) : rand(0.3, 0.8),
        sp: rand(0.4, 1.6),
        ph: rand(0, Math.PI * 2),
        color: pickColor()
      };
    }

    function populate() {
      var area = Math.max(1, w * h);
      var baseCount = Math.max(50, Math.min(210, Math.round(area / 9000)));
      stars = [];
      extra = [];
      for (var i = 0; i < baseCount; i++) stars.push(makeStar());
      for (var j = 0; j < baseCount * 2; j++)  extra.push(makeStar());
    }

    function resize() {
      w = window.innerWidth || 1;
      h = window.innerHeight || 1;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populate();
      if (reduced) { mix = targetMix; draw(0, 0); }
    }

    function drawStar(s, k, t) {
      var tw = 0.62 + 0.38 * Math.sin(t * s.sp + s.ph);
      var alpha = s.a * tw * k;
      if (alpha <= 0.012) return;
      ctx.fillStyle = "rgba(" + s.color + "," + alpha.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, 6.2832);
      ctx.fill();
    }

    function drawMeteors(dt) {
      if (!reduced) {
        nextMeteor -= dt / 60;
        if (nextMeteor <= 0) {
          nextMeteor = rand(3.5, 9);
          meteors.push({
            x: rand(0.15, 0.85) * w,
            y: rand(0.02, 0.28) * h,
            vx: -rand(4.5, 7.5),
            vy: rand(2.2, 3.8),
            len: rand(10, 16),
            life: 1
          });
        }
      }
      for (var i = meteors.length - 1; i >= 0; i--) {
        var m = meteors[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.life -= dt * 0.02;
        if (m.life <= 0 || m.x < -80 || m.y > h + 40) { meteors.splice(i, 1); continue; }
        var tx = m.x - m.vx * m.len, ty = m.y - m.vy * m.len;
        var g = ctx.createLinearGradient(m.x, m.y, tx, ty);
        g.addColorStop(0, "rgba(255,255,255," + (0.75 * m.life).toFixed(3) + ")");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      }
    }

    function draw(now, dt) {
      ctx.clearRect(0, 0, w, h);
      var t = now / 1000;
      var i;
      for (i = 0; i < stars.length; i++) drawStar(stars[i], 1, t);
      if (mix > 0.002) {
        for (i = 0; i < extra.length; i++) {
          var s = extra[i];
          s.x += 0.0008 * (dt || 1) * 0.5;
          if (s.x > 1) s.x -= 1;
          drawStar(s, mix, t);
        }
      }
      if (!reduced) drawMeteors(dt || 1);
    }

    function loop(now) {
      if (!running) return;
      var dt = last ? Math.min(3, (now - last) / 16.667) : 1;
      last = now;
      mix += (targetMix - mix) * Math.min(1, 0.05 * dt);
      draw(now, dt);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (reduced || running) return;
      running = true;
      last = 0;
      rafId = requestAnimationFrame(loop);
    }

    function setFinale(on) {
      targetMix = on ? 1 : 0;
      if (reduced) {
        mix = targetMix;
        draw(0, 1);
      } else {
        start();
      }
    }

    var resizeTimer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    });

    resize();
    if (reduced) { mix = 0; draw(0, 1); } else { start(); }

    return {
      setFinale: setFinale,
      destroy: function () { running = false; cancelAnimationFrame(rafId); }
    };
  }

  /* ============================================================
     烟花（#fireworks 画布，覆盖在 finale 上）
     ============================================================ */
  function createFireworks(canvas, finaleEl) {
    if (!canvas) return { start: function () {}, setActive: function () {}, celebrate: function () {} };
    var ctx = canvas.getContext("2d");
    var PALETTE = [
      "255,210,125", "255,154,134", "255,179,199", "195,166,255",
      "154,208,255", "142,227,193", "255,246,227", "255,143,177"
    ];
    var w = 1, h = 1, dpr = 1;
    var rockets = [], particles = [];
    var enabled = false, visible = false, running = false;
    var rafId = 0, last = 0, nextLaunch = 0;

    function rand(a, b) { return a + Math.random() * (b - a); }
    function pick() { return PALETTE[(Math.random() * PALETTE.length) | 0]; }
    function scale() { return Math.max(0.65, Math.min(1.6, Math.min(w, h) / 620)); }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width || (finaleEl ? finaleEl.clientWidth : 0) || window.innerWidth || 1);
      h = Math.max(1, rect.height || (finaleEl ? finaleEl.clientHeight : 0) || window.innerHeight || 1);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnRocket() {
      rockets.push({
        x: rand(w * 0.12, w * 0.88),
        y: h * rand(0.9, 0.98),
        targetY: h * rand(0.12, 0.45),
        vy: -rand(8, 12) * scale(),
        color: pick(),
        px: 0, py: 0
      });
    }

    function explode(x, y, color) {
      var sc = scale();
      var count = Math.round(rand(42, 66) * (w < 480 ? 0.72 : 1));
      for (var i = 0; i < count; i++) {
        var ang = rand(0, Math.PI * 2);
        var sp = rand(0.8, 4.8) * sc;
        var life = rand(55, 100);
        particles.push({
          x: x, y: y,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp,
          life: life, maxLife: life,
          size: rand(1.1, 2.1),
          color: Math.random() < 0.25 ? "255,246,227" : color
        });
      }
    }

    function spawnBurst() {
      var color = pick();
      var x = rand(w * 0.18, w * 0.82);
      var y = rand(h * 0.14, h * 0.42);
      explode(x, y, color);
      // 一闪而过的亮斑
      particles.push({
        x: x, y: y, vx: 0, vy: 0,
        life: 12, maxLife: 12, size: 26, color: "255,246,227"
      });
    }

    function updateRocket(r, dt) {
      r.px = r.x; r.py = r.y;
      r.y += r.vy * dt;
      r.vy += 0.14 * dt;
    }

    function step(dt) {
      var i;
      // 留轨迹 + 清场
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i];
        updateRocket(r, dt);
        if (r.y <= r.targetY || r.vy >= -0.4) {
          rockets.splice(i, 1);
          explode(r.x, r.y, r.color);
          continue;
        }
        var g = ctx.createLinearGradient(r.px, r.py, r.x, r.y);
        g.addColorStop(0, "rgba(" + r.color + ",0)");
        g.addColorStop(1, "rgba(" + r.color + ",0.9)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(r.px, r.py);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        ctx.fillStyle = "rgba(255,246,227,0.9)";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, 6.2832);
        ctx.fill();
      }

      for (i = particles.length - 1; i >= 0; i--) {
        var p = particles[i];
        p.life -= dt;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= Math.pow(0.985, dt);
        p.vy = p.vy * Math.pow(0.985, dt) + 0.045 * dt;
        var a = p.life / p.maxLife;
        var rad = p.size * (0.5 + a * 0.5);
        ctx.fillStyle = "rgba(" + p.color + "," + (a * 0.9).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, 6.2832);
        ctx.fill();
        if (p.size > 5) {
          ctx.fillStyle = "rgba(" + p.color + "," + (a * 0.12).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad * 2.6, 0, 6.2832);
          ctx.fill();
        }
      }
    }

    function loop(now) {
      if (!running) return;
      var dt = last ? Math.min(2.5, (now - last) / 16.667) : 1;
      last = now;

      if (now >= nextLaunch && rockets.length < 3 && particles.length < 460) {
        spawnRocket();
        nextLaunch = now + rand(420, 1050);
      }
      step(dt);
      rafId = requestAnimationFrame(loop);
    }

    function sync() {
      var should = enabled && visible && !reduced;
      if (should && !running) {
        resize();
        running = true;
        last = 0;
        nextLaunch = performance.now() + 150;
        if (!rockets.length && !particles.length) { spawnRocket(); spawnRocket(); }
        rafId = requestAnimationFrame(loop);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, w, h);
      }
    }

    function drawStatic() {
      resize();
      ctx.clearRect(0, 0, w, h);
      var spots = [
        [w * 0.24, h * 0.26], [w * 0.58, h * 0.18], [w * 0.8, h * 0.32], [w * 0.42, h * 0.42]
      ];
      for (var b = 0; b < spots.length; b++) {
        var color = PALETTE[b % PALETTE.length];
        for (var i = 0; i < 30; i++) {
          var ang = (Math.PI * 2 * i) / 30 + b * 0.35;
          var rad = 26 + (i % 4) * 9;
          ctx.fillStyle = "rgba(" + color + ",0.75)";
          ctx.beginPath();
          ctx.arc(spots[b][0] + Math.cos(ang) * rad, spots[b][1] + Math.sin(ang) * rad,
            1.6, 0, 6.2832);
          ctx.fill();
        }
      }
    }

    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(function () {
        if (reduced) drawStatic(); else resize();
      });
      ro.observe(canvas);
    } else {
      window.addEventListener("resize", function () { if (reduced) drawStatic(); else resize(); });
    }

    if (finaleEl && typeof IntersectionObserver !== "undefined") {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          visible = e.isIntersecting;
          if (!reduced) sync();
        });
      }, { threshold: 0.08 }).observe(finaleEl);
    } else {
      visible = true;
    }

    return {
      start: function () {
        enabled = true;
        if (reduced) drawStatic();
        sync();
      },
      setActive: function (on) { visible = !!on; sync(); },
      celebrate: function () {
        resize();
        for (var i = 0; i < 3; i++) {
          var x = rand(w * 0.2, w * 0.8);
          var y = rand(h * 0.15, h * 0.4);
          explode(x, y, pick());
        }
        if (reduced) drawStatic();
      }
    };
  }

  /* ============================================================
     内容填充：文案、日期、倒数天数
     ============================================================ */
  function initContent() {
    var name = cfg.name || "婷";
    document.title = "致" + name + " · 生日快乐";
    setText("hero-name", name);
    setText("hero-sub", cfg.heroLine || "");
    setText("start-btn-text", cfg.startButton || "开始这趟回忆之旅");
    setText("finale-title", cfg.finaleTitle || (name + "，生日快乐"));
    setText("finale-sign", cfg.signature || "");
    setText("photo-caption", cfg.photoCaption || "");
    setText("photo-fallback-text", cfg.photoPlaceholder || "这里会浮现我们的照片");
    setText("cake-hint", cfg.cakeHint || "点一下蜡烛，许个愿吧");

    var heroDays = $(".hero-days");
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(cfg.togetherSince || ""));
    if (!m) { if (heroDays) heroDays.hidden = true; return; }

    var since = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (isNaN(since.getTime())) { if (heroDays) heroDays.hidden = true; return; }

    setText("since-date",
      since.getFullYear() + "." + pad2(since.getMonth() + 1) + "." + pad2(since.getDate()));

    var today = new Date();
    var midnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    var days = Math.max(1, Math.floor((midnight - since) / 86400000) + 1);
    var countEl = document.getElementById("days-count");
    if (!countEl) return;
    if (reduced || days < 60) { countEl.textContent = String(days); return; }

    var dur = 1200, startTs = 0;
    function tick(now) {
      if (!startTs) startTs = now;
      var p = Math.min(1, (now - startTs) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      countEl.textContent = String(Math.round(days * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ============================================================
     背景音乐
     ============================================================ */
  function initMusic() {
    var audio = document.getElementById("bgm");
    var btn = document.getElementById("music-toggle");
    var api = { play: function () { return Promise.resolve(false); }, isReady: function () { return false; } };
    if (!audio || !btn) return api;

    if (!cfg.music) { btn.hidden = true; return api; }

    var icon = $(".music-icon", btn);
    var label = $(".music-text", btn);
    var ready = true;

    function ui(on) {
      btn.classList.toggle("is-playing", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", on ? "暂停背景音乐" : "播放背景音乐");
      if (icon) icon.textContent = "♪";
      if (label) label.textContent = on ? "暂停" : "音乐";
      document.body.classList.toggle("music-on", on);
    }

    audio.loop = true;
    audio.addEventListener("play", function () { ui(true); });
    audio.addEventListener("pause", function () { ui(false); });
    audio.addEventListener("error", function () {
      ready = false;
      btn.hidden = true;
      ui(false);
    });

    audio.src = mediaUrl(cfg.music);

    function play() {
      if (!ready) return Promise.resolve(false);
      return audio.play().then(function () { return true; }).catch(function () {
        ui(false);
        return false;
      });
    }

    btn.addEventListener("click", function () {
      if (audio.paused) play(); else audio.pause();
    });

    api.play = play;
    api.audio = audio;
    api.isReady = function () { return ready; };
    return api;
  }

  /* ============================================================
     足迹站点
     ============================================================ */
  function initJourney() {
    var track = document.getElementById("journey-track");
    if (!track) return;

    var places = Array.isArray(cfg.places) ? cfg.places : [];
    var supportsIO = typeof IntersectionObserver !== "undefined";

    places.forEach(function (place, index) {
      var article = document.createElement("article");
      article.className = "station";

      var visual = document.createElement("div");
      visual.className = "station-visual";
      visual.innerHTML = LANDMARKS[place.icon] || LANDMARKS.star || "";

      var panel = document.createElement("div");
      panel.className = "station-panel";

      var meta = document.createElement("div");
      meta.className = "station-meta";
      var no = document.createElement("span");
      no.className = "station-no";
      no.textContent = pad2(index + 1);
      var date = document.createElement("span");
      date.className = "station-date";
      date.textContent = place.date || "";
      meta.appendChild(no);
      meta.appendChild(date);

      var h3 = document.createElement("h3");
      h3.className = "station-name";
      h3.textContent = place.name || "";

      var wish = document.createElement("p");
      wish.className = "station-wish";
      var wishText = document.createElement("span");
      wishText.className = "wish-text";
      wish.appendChild(wishText);

      panel.appendChild(meta);
      panel.appendChild(h3);
      panel.appendChild(wish);
      article.appendChild(visual);
      article.appendChild(panel);
      track.appendChild(article);

      function reveal() {
        article.classList.add("is-in");
        var text = place.wish || "";
        if (reduced || !text) { wishText.textContent = text; return; }
        var delay = 480 + (index % 2) * 70;
        setTimeout(function () {
          var tw = typewriter(wishText, text, 22);
          tw.done.then(function () { article.classList.add("wish-done"); });
        }, delay);
      }

      if (supportsIO) {
        var io = new IntersectionObserver(function (entries, obs) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            obs.disconnect();
            reveal();
          });
        }, { threshold: 0.22, rootMargin: "0px 0px -5% 0px" });
        io.observe(article);
      } else {
        reveal();
      }
    });

    // 标题淡入
    Array.prototype.forEach.call(document.querySelectorAll(".section-head"), function (head) {
      if (!supportsIO) { head.classList.add("is-in"); return; }
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          obs.disconnect();
          head.classList.add("is-in");
        });
      }, { threshold: 0.3 });
      io.observe(head);
    });
  }

  /* ============================================================
     照片
     ============================================================ */
  function initPhoto() {
    var img = document.getElementById("photo");
    var frame = $(".photo-frame");
    var fallback = document.getElementById("photo-fallback");
    if (!img || !cfg.photo) return;

    img.addEventListener("load", function () {
      if (!img.naturalWidth) return;
      if (frame) {
        var ratio = img.naturalWidth / img.naturalHeight;
        frame.style.aspectRatio = String(Math.max(0.72, Math.min(1.6, ratio)));
      }
      img.hidden = false;
      if (fallback) fallback.hidden = true;
      if (frame) frame.classList.add("has-photo");
    });
    img.addEventListener("error", function () {
      img.hidden = true;
      if (fallback) fallback.hidden = false;
      if (frame) frame.classList.remove("has-photo");
    });
    img.src = mediaUrl(cfg.photo);
  }

  /* ============================================================
     压轴：最终祝福 → 照片 → 蛋糕 / 更多星星 / 烟花
     ============================================================ */
  function initFinale(sky, music) {
    var finale = document.getElementById("finale");
    if (!finale) return;

    var wishEl = document.getElementById("finale-wish");
    var polaroid = document.getElementById("polaroid");
    var cake = document.getElementById("cake");
    var hint = document.getElementById("cake-hint");
    var fw = createFireworks(document.getElementById("fireworks"), finale);

    var started = false, blown = false;

    async function run() {
      if (started) return;
      started = true;
      finale.classList.add("is-in");

      var text = cfg.finalWish || "";
      if (reduced || !text) {
        if (wishEl) wishEl.textContent = text;
      } else if (wishEl) {
        wishEl.textContent = "";
        var tw = typewriter(wishEl, text, 20);
        var skip = function () { tw.finish(); };
        wishEl.addEventListener("click", skip);
        await tw.done;
        wishEl.removeEventListener("click", skip);
      }

      await wait(reduced ? 0 : 650);
      if (polaroid) polaroid.classList.add("show");

      await wait(reduced ? 100 : 950);
      finale.classList.add("is-live");
      document.body.classList.add("finale-live");
      if (sky) sky.setFinale(true);

      await wait(reduced ? 0 : 600);
      fw.start();
    }

    if (typeof IntersectionObserver !== "undefined") {
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          obs.disconnect();
          run();
        });
      }, { threshold: 0.2 });
      io.observe(finale);
    } else {
      run();
    }

    function blowOut() {
      if (blown || !finale.classList.contains("is-live")) return;
      blown = true;
      if (!cake) return;
      cake.classList.add("is-blown");
      cake.setAttribute("aria-label", "蜡烛已吹灭");
      if (hint) {
        hint.textContent = cfg.blewOutMessage || "愿望一定会实现的 ♡";
        hint.classList.add("is-done");
      }
      fw.celebrate();
      if (music && music.isReady && music.isReady() && music.audio && music.audio.paused) {
        music.play();
      }
    }

    if (cake) {
      cake.addEventListener("click", blowOut);
      cake.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          blowOut();
        }
      });
    }

    // 开场按钮
    var startBtn = document.getElementById("start-btn");
    var hero = document.getElementById("hero");
    var journey = document.getElementById("journey");
    if (startBtn && journey) {
      startBtn.addEventListener("click", function () {
        if (hero) hero.classList.add("is-started");
        if (music && music.play) music.play();
        setTimeout(function () {
          journey.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        }, 100);
      });
    }
  }

  /* ============================================================
     启动
     ============================================================ */
  function init() {
    initContent();
    var sky = createSky(document.getElementById("sky"));
    var music = initMusic();
    initJourney();
    initPhoto();
    initFinale(sky, music);
    document.body.classList.add("is-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
