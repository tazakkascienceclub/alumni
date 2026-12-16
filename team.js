/* Tim Peneliti: tampilan "starting line-up" (disamakan dengan aquaplant.scientaz.id).
   Tiap anggota tampil 6 detik di panggung malam. Bila video anggota sudah ada, isi `video: true`
   dan taruh file di video/<key>.mp4 (warna di setengah atas + mask di setengah bawah, 9:16 x2),
   video/<key>-poster.webp dan video/<key>-thumb.webp; tanpa video, siluet digambar otomatis. */
(function () {
  var MEMBERS = [
    { key: 'liwaul', first: 'Muhammad Liwaul Karamah', last: 'Budiman', ac: '#a78bfa', anim: 'e-rise', video: true },
    { key: 'naufal', first: 'Naufal Afkar', last: 'Ramadhan', ac: '#2dd4bf', anim: 'e-flip', video: true },
    { key: 'fadhil', first: 'Muhammad Fadhil', last: 'Widiansyah', ac: '#f0857a', anim: 'e-slide', video: true },
    { key: 'agung', first: 'Agung Putra', last: 'Edtri', ac: '#e8b73c', anim: 'e-wipe', video: true },
    { key: 'fikri', first: 'Fikri Fatih', last: 'Firdaus', ac: '#4fc88a', anim: 'e-blink' },
    { key: 'waif', first: 'Waif Zuhair', last: 'Yadera', ac: '#38bdf8', anim: 'e-drop' }
  ];
  var DUR = 6000;                   // lama tampil siluet; anggota bervideo tampil sampai videonya selesai
  var STAGE_PHOTO = null;          // isi path foto panggung (mis. 'img/stage.jpg') bila ada
  var S = null;

  function U() { return I18N[window.__lang || 'id']; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function isRTL() { return document.documentElement.dir === 'rtl'; }
  function hexRgb(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function initials(m) { return (m.first.split(' ')[0][0] + m.last[0]).toUpperCase(); }

  /* siluet anggota (dipakai selama video belum ada) */
  function silhouette(m, i) {
    var id = 'sg' + i;
    return '<svg class="p-sil" viewBox="0 0 270 480" aria-hidden="true" preserveAspectRatio="xMidYMax meet">' +
      '<defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="480"><stop offset="0" stop-color="' + m.ac + '" stop-opacity=".95"/><stop offset=".55" stop-color="#0b2a22"/><stop offset="1" stop-color="#04110c"/></linearGradient></defs>' +
      '<g fill="url(#' + id + ')" stroke="' + m.ac + '" stroke-width="2.5" stroke-opacity=".85">' +
        '<path d="M135 196c-20 0-34-6-40-12v20c0 6-4 10-12 13l-34 13C24 239 10 262 8 292L2 480h266l-6-188c-2-30-16-53-41-62l-34-13c-8-3-12-7-12-13v-20c-6 6-20 12-40 12z"/>' +
        '<ellipse cx="135" cy="128" rx="50" ry="60"/>' +
      '</g>' +
      '<path d="M86 104c0-22 22-34 49-34s49 12 49 34v8H86z" fill="#0a0f0c" stroke="' + m.ac + '" stroke-width="2" stroke-opacity=".6"/>' +
      '<text x="135" y="370" text-anchor="middle" fill="#fff" fill-opacity=".16" font-size="92" font-weight="800" font-family="Plus Jakarta Sans,system-ui,sans-serif">' + initials(m) + '</text>' +
      '</svg>';
  }

  /* ---------- WebGL: video transparan (warna atas + mask bawah) ---------- */
  function GL(canvas) {
    var gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }) || canvas.getContext('experimental-webgl');
    if (!gl) return null;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null; return s; }
    var vs = sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}');
    var fs = sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(v.x,v.y*.5)).rgb;float a=texture2D(t,vec2(v.x,.5+v.y*.5)).r;float f=smoothstep(1.,.88,v.y);a*=f;c*=f;gl_FragColor=vec4(c,a);}');
    if (!vs || !fs) return null;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.clearColor(0, 0, 0, 0);
    return {
      draw: function (video) {
        try {
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
          gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return true;
        } catch (e) { return false; }
      },
      clear: function () { gl.clear(gl.COLOR_BUFFER_BIT); }
    };
  }

  /* ---------- panggung malam (sorot lampu, lantai grid, partikel) ---------- */
  function Stage(cv) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1, ac = [79, 200, 138], dots = [], t0 = performance.now();
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (var i = 0; i < 46; i++) dots.push({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2, v: 0.01 + Math.random() * 0.03, p: Math.random() * 6 });
    var photo = null;
    if (STAGE_PHOTO) { photo = new Image(); photo.src = STAGE_PHOTO; }
    function resize() { var r = cv.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    function rgba(a) { return 'rgba(' + ac[0] + ',' + ac[1] + ',' + ac[2] + ',' + a + ')'; }
    function draw(t) {
      if (!W) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      if (photo && photo.complete && photo.naturalWidth) { ctx.drawImage(photo, 0, 0, W, H); ctx.fillStyle = 'rgba(2,12,8,.55)'; ctx.fillRect(0, 0, W, H); }
      else {
        var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#03100b'); g.addColorStop(.6, '#082a1c'); g.addColorStop(1, 'rgba(' + Math.round(ac[0] * .16 + 6) + ',' + Math.round(ac[1] * .16 + 18) + ',' + Math.round(ac[2] * .16 + 12) + ',1)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      ctx.save(); if (isRTL()) { ctx.translate(W, 0); ctx.scale(-1, 1); }
      var sw = Math.sin(t * 0.5) * 0.04;
      [0.18, 0.5, 0.82].forEach(function (bx, i) {
        var x0 = W * bx, tx = W * (0.62 + sw * (i === 1 ? -1 : 1)), len = H * 0.82;
        ctx.save(); ctx.translate(x0, -10); ctx.rotate(-Math.atan2(tx - x0, len));
        var gg = ctx.createLinearGradient(0, 0, 0, len * 1.05); gg.addColorStop(0, rgba(i === 1 ? .30 : .22)); gg.addColorStop(1, rgba(0));
        ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.lineTo(W * 0.14, len); ctx.lineTo(-W * 0.14, len); ctx.closePath(); ctx.fill(); ctx.restore();
      });
      var rg = ctx.createRadialGradient(W * 0.64, H * 0.62, 10, W * 0.64, H * 0.62, H * 0.62); rg.addColorStop(0, rgba(.38)); rg.addColorStop(1, rgba(0)); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      var hz = H * 0.70; ctx.lineWidth = 1;
      for (var k = 0; k < 11; k++) { var f = Math.pow(k / 10, 2.1), y = hz + (H - hz) * f; ctx.strokeStyle = rgba(.10 + .38 * f); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (var j = -14; j <= 14; j++) { ctx.strokeStyle = rgba(.2); ctx.beginPath(); ctx.moveTo(W * 0.64 + j * W * 0.02, hz); ctx.lineTo(W * 0.64 + j * W * 0.13, H); ctx.stroke(); }
      var fg = ctx.createLinearGradient(0, hz - 4, 0, hz + 40); fg.addColorStop(0, rgba(.5)); fg.addColorStop(1, rgba(0)); ctx.fillStyle = fg; ctx.fillRect(0, hz - 2, W, 40);
      ctx.restore();
      dots.forEach(function (d) {
        var y = (d.y - t * d.v) % 1; if (y < 0) y += 1; var x = d.x + Math.sin(t * 0.6 + d.p) * 0.01, a = 0.25 + 0.5 * Math.abs(Math.sin(t + d.p));
        ctx.beginPath(); ctx.arc(x * W, y * H, d.r, 0, 6.3); ctx.fillStyle = 'rgba(255,255,255,' + (a * 0.55) + ')'; ctx.fill();
        if (d.r > 2) { ctx.beginPath(); ctx.arc(x * W, y * H, d.r * 2.6, 0, 6.3); ctx.fillStyle = rgba(a * 0.12); ctx.fill(); }
      });
    }
    return {
      resize: function () { resize(); draw((performance.now() - t0) / 1000); },
      setAccent: function (hex) { ac = hexRgb(hex); },
      frame: function () { draw((performance.now() - t0) / 1000); },
      reduce: reduce
    };
  }

  function fitName(el) {
    if (!el) return;
    var box = el.parentNode, max = Math.min(box.clientWidth, 640), size = 112;
    if (innerWidth <= 760) size = 64;
    el.style.fontSize = size + 'px';
    var guard = 0; while (el.scrollWidth > max && size > 28 && guard++ < 60) { size -= 3; el.style.fontSize = size + 'px'; }
  }

  function thumb(m) {
    return m.video ? '<img src="video/' + m.key + '-thumb.webp" alt="">' : '<span class="tm-ini">' + initials(m) + '</span>';
  }

  /* HTML halaman (dipanggil dari app.js) */
  function html() {
    var u = U();
    return '<div class="tm" tabindex="0" aria-roledescription="carousel" aria-label="' + esc(u.teamTitle) + '">' +
      '<div class="tm-stage" id="tmStage">' +
        '<canvas class="stage-fx" aria-hidden="true"></canvas>' +
        '<div class="p-wrap"><div class="p-anim" id="pAnim"><div class="p-sil-box" id="pSil"></div><img class="p-poster" alt="" id="pPoster" hidden><canvas class="p-cv" width="540" height="960" hidden></canvas></div></div>' +
        '<div class="tm-info"><span class="tm-label" id="tmLabel"></span><div class="tm-first" id="tmFirst"></div><div class="tm-last" id="tmLast"></div></div>' +
        '<div class="tm-count" dir="ltr" id="tmCount" aria-live="polite"></div>' +
      '</div>' +
      '<div class="tm-card" id="tmCard"></div>' +
      '<div class="tm-ctrl">' +
        '<div class="tm-bar" id="tmBar" role="progressbar" aria-valuemin="0" aria-valuemax="100">' + MEMBERS.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
        '<div class="tm-btns"><button class="icon" id="tmPrev" aria-label="' + esc(u.tmPrev) + '"><span class="arr">‹</span></button><button class="icon" id="tmPlay"></button><button class="icon" id="tmNext" aria-label="' + esc(u.tmNext) + '"><span class="arr">›</span></button></div>' +
        '<div class="tm-thumbs" role="tablist">' + MEMBERS.map(function (m, i) {
          return '<button role="tab" data-tm="' + i + '" style="--ac:' + m.ac + '" aria-label="' + esc(u.tmPick + ' ' + (i + 1) + ': ' + m.first + ' ' + m.last) + '">' + thumb(m) + '</button>';
        }).join('') + '</div>' +
        '<p class="tm-hint">' + esc(u.tmHint) + '</p>' +
      '</div>' +
      '<div class="tm-videos" aria-hidden="true"></div>' +
    '</div>';
  }

  function mount(root) {
    stop();
    if (!root) return;
    var u = U(), N = MEMBERS.length;
    var stageEl = root.querySelector('#tmStage'), cv = root.querySelector('.p-cv'), poster = root.querySelector('#pPoster'), anim = root.querySelector('#pAnim'), sil = root.querySelector('#pSil');
    var vwrap = root.querySelector('.tm-videos'), stage = Stage(root.querySelector('.stage-fx'));
    var anyVideo = MEMBERS.some(function (m) { return m.video; });
    var gl = anyVideo ? GL(cv) : null, cur = -1, elapsed = 0, last = 0, paused = false, raf = 0, firstDrawn = false, vids = [];
    stageEl.style.setProperty('--sx', isRTL() ? '-1' : '1');

    MEMBERS.forEach(function (m, i) {
      if (!m.video || !gl) { vids.push(null); return; }
      var v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
      v.preload = i === 0 ? 'auto' : 'metadata'; v.loop = false; v.src = 'video/' + m.key + '.mp4'; vwrap.appendChild(v); vids.push(v);
      v.addEventListener('ended', function () { if (i === cur && !paused) go(cur + 1); });
    });
    function dur() { var v = vids[cur], d = v && v.duration; return v && isFinite(d) && d > 0 ? d * 1000 : DUR; }

    function drawFrame() { var v = vids[cur]; if (!gl || !v) return; if (v.readyState >= 2 && gl.draw(v) && !firstDrawn) { firstDrawn = true; poster.style.opacity = 0; } }
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (!last) last = now; var dt = now - last; last = now; if (dt > 200) dt = 16;
      var v = vids[cur], D = dur();
      if (!paused && !document.hidden) {
        elapsed = v && v.readyState >= 2 && !v.error ? v.currentTime * 1000 : elapsed + dt;
        if (elapsed >= D + 400) { go(cur + 1); return; }   // cadangan bila event "ended" tidak muncul
      }
      var p = Math.min(1, elapsed / D);
      root.querySelectorAll('#tmBar i b').forEach(function (b, i) { b.style.transform = 'scaleX(' + (i < cur ? 1 : i === cur ? p : 0) + ')'; });
      root.querySelector('#tmBar').setAttribute('aria-valuenow', Math.round(p * 100));
      drawFrame(); if (!stage.reduce) stage.frame();
    }
    function paint(i) {
      var m = MEMBERS[i], card = root.querySelector('#tmCard');
      stageEl.style.setProperty('--ac', m.ac); stage.setAccent(m.ac); if (stage.reduce) stage.frame();
      root.querySelector('#tmLabel').textContent = u.tmLabel;
      root.querySelector('#tmFirst').textContent = m.first; root.querySelector('#tmLast').textContent = m.last;
      root.querySelector('#tmCount').textContent = (i + 1) + ' / ' + N;
      card.style.setProperty('--ac', m.ac);
      card.innerHTML = '<div class="tm-card-h"><span class="dot"></span><b><bdi>' + esc(m.first + ' ' + m.last) + '</bdi></b></div>' +
        '<dl><div><dt>' + esc(u.tmRole) + '</dt><dd>' + esc(u.tmRoleV) + '</dd></div><div><dt>' + esc(u.tmInst) + '</dt><dd>' + esc(u.instSub + ', ' + u.instName) + '</dd></div>' +
        '<div><dt>' + esc(u.tmBio) + '</dt><dd><span class="tag">' + esc(u.tmPh) + '</span> ' + esc(u.tmBioV) + '</dd></div></dl>';
      root.querySelectorAll('.tm-thumbs button').forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      fitName(root.querySelector('#tmLast'));
    }
    function go(i) {
      i = (i + N) % N;
      if (cur >= 0 && vids[cur]) vids[cur].pause();
      cur = i; elapsed = 0; last = 0; firstDrawn = false;
      var m = MEMBERS[i], v = vids[i];
      if (v) {
        sil.hidden = true; poster.hidden = false; cv.hidden = false; poster.style.opacity = 1; poster.src = 'video/' + m.key + '-poster.webp'; gl.clear();
        try { v.currentTime = 0; } catch (e) {}
        v.onerror = function () { sil.hidden = false; sil.innerHTML = silhouette(m, i); poster.hidden = true; cv.hidden = true; };
        if (!paused) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
        var nx = vids[(i + 1) % N]; if (nx && nx.preload !== 'auto') nx.preload = 'auto';
      } else {
        poster.hidden = true; cv.hidden = true; sil.hidden = false; sil.innerHTML = silhouette(m, i);
      }
      anim.className = 'p-anim'; void anim.offsetWidth; anim.className = 'p-anim ' + m.anim;
      paint(i);
    }
    var playBtn = root.querySelector('#tmPlay');
    function setPlayIcon() {
      playBtn.innerHTML = paused ? '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
      playBtn.setAttribute('aria-label', paused ? u.tmPlay : u.tmPause);
    }
    function toggle() {
      paused = !paused; setPlayIcon();
      var v = vids[cur]; if (!v) return;
      if (paused) v.pause(); else { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }
    playBtn.onclick = toggle;
    root.querySelector('#tmNext').onclick = function () { go(cur + 1); };
    root.querySelector('#tmPrev').onclick = function () { go(cur - 1); };
    root.querySelectorAll('.tm-thumbs button').forEach(function (b) { b.onclick = function () { go(+b.getAttribute('data-tm')); }; });
    function onKey(e) {
      if (e.target && /input|select|textarea/i.test(e.target.tagName)) return;
      var lb = document.getElementById('lb'); if (lb && !lb.hidden) return;
      var rt = isRTL();
      if (e.key === 'ArrowRight') { go(cur + (rt ? -1 : 1)); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { go(cur + (rt ? 1 : -1)); e.preventDefault(); }
      else if (e.key === ' ' && e.target === root) { toggle(); e.preventDefault(); }
    }
    addEventListener('keydown', onKey);
    function onResize() { stage.resize(); fitName(root.querySelector('#tmLast')); }
    var ro = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null; if (ro) ro.observe(stageEl); else addEventListener('resize', onResize);
    function onVis() { var v = vids[cur]; if (!v) return; if (document.hidden) v.pause(); else if (!paused) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } }
    document.addEventListener('visibilitychange', onVis);
    setPlayIcon(); stage.resize(); go(0); raf = requestAnimationFrame(loop);
    S = { stop: function () {
      cancelAnimationFrame(raf); removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis);
      if (ro) ro.disconnect(); else removeEventListener('resize', onResize);
      vids.forEach(function (v) { if (v) { v.pause(); v.removeAttribute('src'); v.load(); } });
    } };
  }
  function stop() { if (S) { S.stop(); S = null; } }

  window.Team = { html: html, mount: mount, stop: stop };
})();
