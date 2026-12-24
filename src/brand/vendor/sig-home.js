/* The portfolio's own favicon: a small window onto Cape Town, signed.
 *
 * Every project carries Roy Mootsana's signature on a black tile (engine.js).
 * The portfolio is where they all live, so its mark is the place itself: the
 * sky of the season the visitor has on, Table Mountain, and the signature.
 *
 *   On load   night; lightning strikes, the signature writes itself in the
 *             light it leaves, and the sun comes up on the season's sky.
 *   After     every so often a whole day passes: the sun goes down behind the
 *             mountain, the stars and the city come out, lightning strikes and
 *             runs through the signature, and it is morning again.
 *   Season    changing the season on the site changes the sky in the tab.
 *   Away      it is night while the visitor is in another tab, and the sun
 *             rises when they come back.
 *
 * Kind to the machine: a 64px canvas at about 15 frames a second, only while
 * something moves, for the first minute and a half; while the tab is hidden it
 * is one still picture; with prefers-reduced-motion nothing moves at all.
 * favicon.svg is the same picture and stays the fallback.
 *
 * The site says which look is on with
 *   document.dispatchEvent(new CustomEvent('sig:look', { detail: { season: 'autumn', light: 'night' } }))
 * and the classes on <body> give the first one. ?sigfav=loop keeps it going.
 *
 * Generated from brand/favicon/home.js by `node brand/favicon/build.mjs`; edit it there.
 */
(function () {
  'use strict';

  var GLYPH_D = 'M39.38 98.01L38.75 97.94L38.01 97.25L37.25 95.38L35.62 94.43L34.25 94.07L33.12 93.31L31.75 93.07L30.5 92.37L29.12 92.09L28 91.29L25.62 91.02L22.38 89.31L19 89.06L17.12 87.45L15.62 86.84L14.75 85.9L14.35 84.75L13.6 83.5L13.54 80.12L13.88 79.16L14.88 78.23L17.62 76.82L19.05 75.88L22.88 72.28L24.25 71.58L26 70.2L27.12 69.89L28.07 69.12L29.62 68.26L31.19 67.88L32.25 67.13L34 66.95L35.38 66.09L37 65.94L38.38 65.08L40.18 64.88L41.12 64.2L42.25 63.81L43.12 63.12L44.25 62.8L45.12 62.07L47 61.07L49.5 60.87L51.12 60.03L53 59.91L54.38 59.06L56.12 58.87L57.5 58.02L61.12 57.89L63 56.99L73.62 56.94L74.38 56.76L75.25 56.03L76.31 55.5L77.07 54.12L79.75 51.29L83.25 49.33L85.06 46L87.03 44.12L88.61 43.25L92 40.05L94.97 38.5L96.38 37.55L100.25 33.92L101.39 33.38L103.25 31.91L104.56 31.25L108.99 27L113.25 24.23L114.22 22.75L114.96 22L117.62 20.69L118.88 20.65L119.62 20.83L120.5 21.58L120.87 22.25L120.96 32.25L121.12 33.1L121.5 33.3L122.12 32.93L126.19 29L127.62 28.24L130.12 25.95L132.5 24.6L133.5 23.76L136.25 22.29L142.88 17.88L144.88 17.47L146 16.82L147.38 16.45L148.88 15.63L156.12 15.62L156.75 15.78L157.35 16.25L157.88 16.88L158.32 18.12L159.02 19.25L159.12 23.12L160.06 25.38L160.06 41.12L159.87 41.88L158.25 44.93L157.92 46.25L157.22 47.25L156.79 48.75L153.23 52.25L152.53 54.25L152.64 54.62L153 54.83L221.12 54.9L221.88 55.08L222.26 55.62L222.21 57.38L221.88 57.78L221.12 57.95L149 58.01L148.21 58.5L146.4 61.25L144.5 62.6L143.12 64.53L141.38 65.33L139 67.64L136.38 69.33L132.05 73.62L129.25 75.46L123.77 80.88L119 83.92L116.38 84.41L113.62 86.98L112.88 87.17L109.38 87.27L108.38 87.99L107.26 88.5L105.38 90.09L102.12 90.3L100.75 91.05L99.25 91.34L98.35 92L97 92.35L95.5 93.13L85.75 93.23L85.25 93.38L84.24 94.12L81.5 94.28L80.38 95.07L79.75 95.23L42.88 95.25L42 95.57L39.38 98.01ZM147.87 54.88L148.62 54.6L149.64 53.62L150.24 52.38L150.89 51.5L151.38 49.92L154.82 46.62L155.25 44.82L157.02 41.25L157.06 25.5L156.88 24.75L156.12 23.25L155.96 19.5L155.62 18.96L155 18.7L149.12 18.7L147.62 19.52L146.25 19.78L144.96 20.5L143.12 20.83L137.75 24.5L135.5 25.76L134.5 26.6L130.5 28.91L127.68 31.5L126.42 32.12L125.5 32.89L121.97 36.38L120.45 37.38L119.71 38.5L118.07 40.25L117.69 41.38L117.01 42.38L116.73 43.88L115.71 45.62L112.38 49.15L111.74 50.5L110.06 52.25L109.16 53.5L108.99 54L109.25 54.68L110.12 54.93L147.87 54.88ZM85.93 55.88L88.5 54.93L102 54.91L102.88 54.82L103.47 54.5L104.12 53.17L106.5 50.51L107.12 49.16L109.52 46.5L110.19 45.12L114.52 40.5L115.04 39.25L115.78 38.25L116.04 36.12L117.92 32.88L117.91 25.25L117.62 24.25L117.25 24.16L116.88 24.33L114.75 26.45L109.38 29.95L104.62 34.5L103.36 35.12L101.5 36.6L100.21 37.25L96.75 40.51L93.75 42.09L92.25 43.1L88.54 46.62L87.28 47.5L85.71 50.5L85.12 51.22L83 52.61L81.5 53.32L80.08 55.38L80.25 55.75L80.75 55.93L85.93 55.88ZM81.09 92.12L82.38 91.27L85 91.14L86.75 90.18L95.5 90.09L96.88 89.34L98.38 89.06L99.38 88.36L100.75 88L102 87.29L105.25 86.97L107.09 85.38L108.5 84.99L109.62 84.23L112.62 84.11L113.38 83.91L116.12 81.34L118.88 80.91L123.5 77.84L128.88 72.5L131.57 70.75L135.88 66.48L138.62 64.68L142.95 60.38L144.5 59.41L144.83 58.88L144.8 58.38L144.5 58.06L143.88 57.93L106.5 58.01L105.2 59.12L101.18 63.38L100.68 64.5L100.02 65.38L99.59 66.88L96.2 70.38L95.69 71.5L95 72.43L94.72 73.62L94.42 74.12L93.62 74.84L92.12 75.34L91.43 77.12L90.62 77.86L89.88 78.1L89 77.85L87.98 76.75L87.8 75.5L88 74.25L89 72.41L90.47 70.62L91.11 69.25L96.34 63.75L97.09 62.25L99.57 59.5L99.82 58.88L99.63 58.25L98.62 57.93L86.25 57.94L85.25 58.08L83.25 58.91L76.75 58.95L75.75 59.11L75.12 59.57L74.66 60.5L73.94 61.38L73.56 62.62L72.25 64.14L69.5 66.74L68.14 67.5L67.59 68.62L66.25 70.17L63.5 72.78L62.26 73.62L60.94 75.5L58.4 77.88L57.12 78.56L56.42 79.88L52.14 84.5L51.38 85.95L47.42 90.12L45.83 91.38L45.66 91.75L46 92.08L46.75 92.2L81.09 92.12ZM41.03 92.12L41.59 91.75L43.62 89.57L46.12 87.98L47.38 86.78L48.32 85.62L48.95 84.38L53.13 79.88L53.88 78.45L55.25 76.88L58 74.28L59.17 73.5L60.23 71.88L62.88 69.37L64.25 68.61L64.91 67.38L66.5 65.58L69 63.24L70.26 62.5L71.41 60.75L71.29 60.12L70.62 59.94L61.5 59.97L59.75 60.83L57.38 61.01L56 61.87L54.25 62.05L52.88 62.9L49.62 63.14L48.5 63.81L47.12 64.13L46.25 64.82L45.12 65.14L44.22 65.88L42.62 66.76L41.11 67.12L40 67.89L38.25 68.07L36.75 68.97L35.25 69.08L33.88 69.94L32.12 70.12L31.12 70.83L30 71.21L29.12 71.91L28 72.22L27.12 72.95L25.12 74.09L24.12 74.95L22.97 75.5L19.54 78.75L17.12 80.14L16.67 80.62L16.56 81.5L16.76 82.5L17.43 83.5L17.89 84.75L19.12 85.93L22.5 86.3L25.62 87.96L27.12 88.29L28.12 89.04L30.5 89.31L31.75 90.02L33.11 90.38L34.12 91.08L35.5 91.32L37 92.11L41.03 92.12Z';
  var TAU = Math.PI * 2;

  // The sky from top to horizon, the mountain, the ink, and what falls.
  var DAY = {
    spring: { sky: ['#84c0f2', '#e9f0fc', '#ffc6d8'], hill: '#6f62a0', ink: '#2c1f52', fleck: '#ff8fb4' },
    summer: { sky: ['#4eaef0', '#c9eafd', '#ffe9b8'], hill: '#2b6c98', ink: '#0b2f52', fleck: null },
    autumn: { sky: ['#ff9f5c', '#ffd9b0', '#fff6ea'], hill: '#a34c29', ink: '#451a08', fleck: '#e2662a' },
    winter: { sky: ['#7fb0ea', '#d6e8fb', '#ffffff'], hill: '#4b6f9f', ink: '#142c55', fleck: '#ffffff' }
  };
  var DUSK = { sky: ['#6c66ba', '#ff9a6c', '#ffdca8'], hill: '#3b2a63', ink: '#ffffff' };
  var DARK = { sky: ['#0a1545', '#273a86', '#7a6fb8'], hill: '#070c26', ink: '#ffffff' };
  var DAWN = { sky: ['#7d8fd8', '#ffc9ae', '#ffe9cc'], hill: '#4a3a78', ink: '#2c1f52' };
  var STARS = [[9, 9, 1.1], [21, 5, 0.8], [31, 11, 1], [57, 8, 0.9], [14, 19, 0.7], [59, 27, 0.8], [38, 5, 0.7], [6, 31, 0.8]];
  var LIGHTS = [6, 11, 17, 22, 28, 33, 39, 44, 50, 57];
  var BOLT = [[44, -2], [33, 15], [40, 17], [27, 33], [35, 34], [24, 50]];

  // ------------------------------------------------------------------ helpers
  function rgb(c) { var n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function mix(a, b, t) {
    if (t <= 0) return a; if (t >= 1) return b; var x = rgb(a), y = rgb(b), i, s = '#';
    for (i = 0; i < 3; i++) s += ('0' + Math.round(x[i] + (y[i] - x[i]) * t).toString(16)).slice(-2);
    return s;
  }
  function blend(a, b, t) { return { sky: [mix(a.sky[0], b.sky[0], t), mix(a.sky[1], b.sky[1], t), mix(a.sky[2], b.sky[2], t)], hill: mix(a.hill, b.hill, t), ink: mix(a.ink, b.ink, t) }; }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function seg(p, a, b) { return clamp((p - a) / (b - a)); }
  function ease(x) { return x * x * (3 - 2 * x); }
  function out(x) { return 1 - Math.pow(1 - x, 3); }

  // The colours at an hour of the turn: 0 is the season's day, 0.5 the middle of the night.
  function at(day, h) {
    var stops = [[0, day], [0.1, day], [0.24, DUSK], [0.36, DARK], [0.7, DARK], [0.82, DAWN], [0.96, day], [1, day]], i;
    for (i = 1; i < stops.length; i++) if (h <= stops[i][0]) {
      var c = blend(stops[i - 1][1], stops[i][1], ease((h - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0])));
      c.ink = mix(mix(day.ink, '#ffffff', seg(h, 0.155, 0.185)), day.ink, seg(h, 0.79, 0.82)); // never a grey in between for long
      return c;
    }
    return day;
  }
  // The sun and the moon share one path: up on the right, over, and down behind the flat top.
  function body(u) { return u < 0 ? [46 + 13 * -u, 17 + 42 * u * u] : [46 - 24 * u, 17 + 40 * u * u]; }

  function round(g, r) {
    g.beginPath(); g.moveTo(r, 0); g.lineTo(64 - r, 0); g.arc(64 - r, r, r, -TAU / 4, 0); g.lineTo(64, 64 - r); g.arc(64 - r, 64 - r, r, 0, TAU / 4);
    g.lineTo(r, 64); g.arc(r, 64 - r, r, TAU / 4, TAU / 2); g.lineTo(0, r); g.arc(r, r, r, TAU / 2, TAU * 0.75); g.closePath();
  }
  function disc(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  function glow(g, x, y, r, c, a) {
    var v = rgb(c), k = 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',', q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, k + a + ')'); q.addColorStop(1, k + '0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  }

  // ------------------------------------------------------------------ the picture
  function Painter(size, bleed) {
    this.cv = document.createElement('canvas'); this.cv.width = this.cv.height = size; this.g = this.cv.getContext('2d'); this.k = size / 64; this.bleed = bleed;
    var ink = this.ink = document.createElement('canvas'); ink.width = ink.height = size; this.tmp = document.createElement('canvas'); this.tmp.width = this.tmp.height = size;
    var g = ink.getContext('2d'), z = 1.3; g.setTransform(this.k, 0, 0, this.k, 0, 0); g.translate(4, 15.5); g.scale(52 / 212 * z, 21.09 / 86 * z); g.translate(-12, -14);
    var path = new Path2D(GLYPH_D); g.lineWidth = size < 40 ? 6.5 : 4.5; g.lineJoin = 'round'; g.fill(path, 'evenodd'); g.stroke(path);
  }
  Painter.prototype.sign = function (color, upTo, alpha) {
    var t = this.tmp, g = t.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, t.width, t.height);
    g.drawImage(this.ink, 0, 0, t.width * upTo, t.height, 0, 0, t.width * upTo, t.height); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, t.width, t.height);
    this.g.save(); this.g.globalAlpha *= alpha; this.g.drawImage(t, 0, 0, 64, 64); this.g.restore();
  };
  /* o: day (a DAY entry), h (hour 0..1), sun, moon (place on the path, or null), signed (0..1),
        bolt (0..1 through the strike, or null), charge (0..1: the current running through the ink), fall (0..1) */
  Painter.prototype.draw = function (o) {
    var g = this.g, k = this.k, c = at(o.day, o.h), i, p, dark = seg(o.h, 0.26, 0.38) * (1 - seg(o.h, 0.7, 0.8));
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.setTransform(k, 0, 0, k, 0, 0); g.save();
    if (this.bleed) { g.beginPath(); g.rect(0, 0, 64, 64); } else round(g, 15);
    g.clip();
    var sky = g.createLinearGradient(0, 0, 0, 52); sky.addColorStop(0, c.sky[0]); sky.addColorStop(0.58, c.sky[1]); sky.addColorStop(1, c.sky[2]); g.fillStyle = sky; g.fillRect(0, 0, 64, 64);
    if (dark > 0) for (i = 0; i < STARS.length; i++) disc(g, STARS[i][0], STARS[i][1], STARS[i][2], 'rgba(255,255,255,' + dark * (0.55 + 0.45 * Math.sin(o.h * 60 + i * 2)) + ')');
    if (o.sun != null && Math.abs(o.sun) < 1.05) { p = body(o.sun); glow(g, p[0], p[1], 22, '#fff0b8', 0.75); disc(g, p[0], p[1], 9, mix('#fff2ba', '#ffd27a', Math.abs(o.sun))); }
    if (o.moon != null && Math.abs(o.moon) < 1.05) { p = body(o.moon); glow(g, p[0], p[1], 18, '#b9c8ff', 0.5); disc(g, p[0], p[1], 8, '#f4f5ff'); disc(g, p[0] - 2.5, p[1] - 2, 1.7, '#d5daf4'); disc(g, p[0] + 2.4, p[1] + 2.2, 1.3, '#d5daf4'); }
    // Devil's Peak, the flat top, Lion's Head.
    g.fillStyle = c.hill; g.beginPath(); g.moveTo(-1, 60); g.lineTo(5, 57); g.lineTo(10, 51.5); g.lineTo(13, 54); g.lineTo(16, 48.6); g.lineTo(43, 48); g.lineTo(46, 51); g.lineTo(51, 57); g.lineTo(55, 53); g.lineTo(58, 57.5); g.lineTo(65, 60); g.lineTo(65, 65); g.lineTo(-1, 65); g.closePath(); g.fill();
    if (dark > 0) for (i = 0; i < LIGHTS.length; i++) disc(g, LIGHTS[i], 60.6 + (i % 3) * 0.9, 1.1, 'rgba(255,205,120,' + dark * seg(o.h, 0.3 + i * 0.012, 0.36 + i * 0.012) + ')');
    if (o.fall != null && o.day.fleck) for (i = 0; i < 6; i++) { p = (o.fall * 1.5 + i * 0.27) % 1; g.save(); g.globalAlpha = Math.sin(Math.PI * clamp(o.fall)); g.translate(6 + i * 10.5 + 5 * Math.sin(p * 7 + i), -4 + 60 * p); g.rotate(p * 6 + i); g.fillStyle = o.day.fleck; g.beginPath(); g.ellipse(0, 0, 2.6, o.day === DAY.winter ? 2.6 : 1.5, 0, 0, TAU); g.fill(); g.restore(); }
    // The strike: the sky goes white, the bolt stands, its light drains into the signature.
    var b = o.bolt;
    if (b != null && b < 1) {
      var stand = 1 - seg(b, 0.35, 0.8), flick = b < 0.12 || (b > 0.2 && b < 0.3) ? 1 : 0.55; g.fillStyle = 'rgba(214,232,255,' + 0.85 * flick * (1 - seg(b, 0, 0.55)) + ')'; g.fillRect(0, 0, 64, 64);
      g.save(); g.globalAlpha = stand; g.lineJoin = 'miter'; g.beginPath(); var n = 1 + Math.ceil(seg(b, 0, 0.1) * (BOLT.length - 1)); for (i = 0; i < n; i++) g[i ? 'lineTo' : 'moveTo'](BOLT[i][0], BOLT[i][1]);
      g.shadowColor = '#7db4ff'; g.shadowBlur = 9 * k; g.strokeStyle = '#8fc0ff'; g.lineWidth = 6; g.stroke(); g.shadowBlur = 0; g.strokeStyle = '#fff'; g.lineWidth = 2.8; g.stroke(); g.restore();
    }
    if (o.signed > 0) {
      var q = o.charge || 0;
      if (q > 0) { g.save(); g.shadowColor = '#9fd0ff'; g.shadowBlur = 7 * k * q; this.sign('#ffffff', o.signed, 1); g.restore(); } else this.sign(c.ink, o.signed, 1);
      if (q > 0 && q < 1) this.sign(c.ink, o.signed, 1 - q);
      if (o.signed < 1) { glow(g, 64 * o.signed, 29, 11, '#ffffff', 0.95); glow(g, 64 * o.signed, 29, 5, '#ffffff', 1); }
      if (o.spark != null && o.spark > 0 && o.spark < 1) { glow(g, 4 + 60 * o.spark, 35 - 14 * o.spark, 13, '#bfe0ff', 0.95); }
    }
    g.restore(); return this.cv;
  };

  // ------------------------------------------------------------------ what happens when
  var INTRO = 2700, TURN = 7600, EASE = 900;
  var night = function (cfg) { return cfg.light === 'night'; };
  var dayOf = function (cfg) { return DAY[cfg.season] || DAY.summer; };

  function moment(cfg, phase, t) {
    var day = dayOf(cfg), h, dark = night(cfg), o = { day: day, signed: 1 };
    if (phase === 'still') { o.h = dark ? 0.5 : 0; if (dark) o.moon = 0; else o.sun = 0; return o; }
    if (phase === 'away') { o.h = 0.5; o.moon = 0; return o; }
    if (phase === 'dawn') { h = ease(clamp(t)); if (dark) { o.h = 0.5; o.moon = 0; o.charge = Math.sin(Math.PI * h); o.spark = h; return o; } o.h = 0.7 + 0.3 * h; o.sun = -1 + out(seg(t, 0.1, 1)); o.moon = seg(t, 0, 0.4) * 1.05; return o; }
    if (phase === 'intro') {
      var s = t / INTRO; o.h = dark ? 0.5 : 0.7 + 0.3 * ease(seg(s, 0.48, 1)); if (dark) { if (s > 0.45) o.moon = -1 + out(seg(s, 0.45, 1)); } else if (s > 0.5) o.sun = -1 + out(seg(s, 0.5, 1));
      o.bolt = s < 0.1 ? null : seg(s, 0.1, 0.36); o.signed = ease(seg(s, 0.16, 0.52)); o.charge = 1 - seg(s, 0.55, 0.8); return o;
    }
    // A whole day. In a night look the turn starts and ends at midnight.
    // It lingers at night, so the strike has time to be seen.
    h = t < 0.36 ? 0.5 * ease(t / 0.36) : t < 0.7 ? 0.5 + 0.2 * (t - 0.36) / 0.34 : 0.7 + 0.3 * ease((t - 0.7) / 0.3);
    if (dark) h = t < 0.34 ? 0.5 + 0.2 * t / 0.34 : t < 0.64 ? 0.7 + 0.3 * ease((t - 0.34) / 0.3) : 0.5 * ease((t - 0.64) / 0.36);
    if (t >= 1) h = dark ? 0.5 : 0;
    o.h = h; if (h < 0.5) o.sun = h / 0.22; else o.sun = (h - 1) / 0.24;
    o.moon = h < 0.5 ? (h - 0.5) / 0.2 : (h - 0.5) / 0.26;
    var strike = seg(h, 0.55, 0.62); o.bolt = h < 0.55 ? null : strike; o.charge = h < 0.55 ? 0 : (1 - seg(h, 0.72, 0.84)); o.spark = seg(h, 0.57, 0.7);
    o.fall = dark ? null : h < 0.22 ? null : h > 0.8 ? seg(h, 0.8, 1) : null; return o;
  }

  function frame(canvas, cfg, phase, t, bleed) {
    var P = canvas.__sigPainter; if (!P || P.cv.width !== canvas.width) P = canvas.__sigPainter = new Painter(canvas.width, bleed);
    P.draw(moment(cfg, phase, t)); var c = canvas.getContext('2d'); c.clearRect(0, 0, canvas.width, canvas.height); c.drawImage(P.cv, 0, 0); return canvas;
  }
  var api = window.SigFavicon = { frame: frame, timing: { intro: INTRO, turn: TURN }, looks: DAY, night: DARK };

  // ------------------------------------------------------------------ the live icon
  var doc = document, me = doc.currentScript || doc.querySelector('script[data-sig-motif]');
  if (!me || !me.getAttribute('data-sig-motif') || !window.Path2D || !doc.createElement('canvas').getContext) return;
  var LOOP = /[?&]sigfav=loop\b/.test(location.search), LIFE = LOOP ? 1e12 : 90000, STEP = 66, EVERY = LOOP ? 9500 : 17000;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  var P = new Painter(64), mixer = doc.createElement('canvas'), last = '', timer = 0, act = null, next = 0, until = 0, hiddenAt = 0;
  mixer.width = mixer.height = 64;
  function look() { var c = doc.body ? doc.body.className : '', m = /season-(\w+)/.exec(c); return { season: m ? m[1] : 'summer', light: /is-night/.test(c) ? 'night' : 'day' }; }
  var cfg = look();
  function moving() { return !(reduce && reduce.matches); }
  function put(url) {
    if (url === last) return; last = url; var ls = [].slice.call(doc.querySelectorAll('link[rel~="icon"]'));
    if (!ls.length) { var l = doc.createElement('link'); l.rel = 'icon'; doc.head.appendChild(l); ls = [l]; }
    ls.forEach(function (x) { x.type = 'image/png'; x.removeAttribute('sizes'); x.href = url; });
  }
  function show(phase, t) { put(P.draw(moment(cfg, phase, t)).toDataURL('image/png')); }
  // Season to season: the old picture dissolves into the new one.
  function fade(t) {
    var g = mixer.getContext('2d'); g.globalAlpha = 1; g.clearRect(0, 0, 64, 64); g.drawImage(act.from, 0, 0); g.globalAlpha = ease(t); g.drawImage(P.draw(moment(cfg, 'still', 0)), 0, 0); put(mixer.toDataURL('image/png'));
  }
  function play(name, ms) { act = { name: name, ms: ms, at: performance.now() }; tick(); }
  function tick() {
    clearTimeout(timer); timer = 0; if (doc.hidden) return; var now = performance.now();
    if (act) {
      var t = (now - act.at) / act.ms;
      if (t < 1) { if (act.name === 'fade') fade(t); else show(act.name, act.name === 'intro' ? t * INTRO : t); timer = setTimeout(tick, STEP); return; }
      act = null; next = now + EVERY; show('still', 0);
    }
    if (now > until || !moving()) return;
    if (now >= next) { play('turn', TURN); return; }
    timer = setTimeout(tick, Math.min(1000, next - now));
  }
  doc.addEventListener('visibilitychange', function () {
    clearTimeout(timer); timer = 0; if (doc.hidden) { hiddenAt = performance.now(); act = null; show(moving() ? 'away' : 'still', 0); return; }
    until = Math.max(until, performance.now() + 30000); if (moving()) play('dawn', 1500); else show('still', 0);
  });
  doc.addEventListener('sig:look', function (e) {
    var d = e.detail || look(); if (d.season === cfg.season && d.light === cfg.light) return;
    var from = doc.createElement('canvas'); from.width = from.height = 64; from.getContext('2d').drawImage(P.draw(moment(cfg, 'still', 0)), 0, 0); cfg = { season: d.season, light: d.light };
    if (doc.hidden) return; if (!moving()) { show('still', 0); return; }
    if (act && act.name !== 'fade') return; // it is already on its way to the new sky
    act = { name: 'fade', ms: EASE, at: performance.now(), from: from }; until = Math.max(until, performance.now() + 30000); tick();
  });
  api.play = function () { until = performance.now() + 30000; play('turn', TURN); };
  until = performance.now() + LIFE;
  if (!moving() || doc.hidden) show('still', 0); else play('intro', INTRO);
})();
