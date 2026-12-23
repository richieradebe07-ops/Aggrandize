/* Living contour lines.
   A coarse grid of points, each slowly rising and falling at its own pace,
   is smoothed into a surface; lines are drawn where it crosses set heights.
   The static /assets/img/contours.svg shows instead when there is no JS,
   the visitor prefers reduced motion, or motion is paused in the footer. */
(function () {
  "use strict";

  var KEY = "aggrandize-motion";
  var FRAME_MS = 1000 / 24;
  var CELL = 12;
  var LEVELS = [];
  for (var l = -0.78; l < 0.8; l += 0.13) LEVELS.push(l);

  var layers = [];
  var paused = false;
  var raf = 0;
  var last = 0;
  var clock = 40;
  var button = document.querySelector("[data-motion-toggle]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Cubic B-spline weights for every sample along one axis. */
  function axis(count, spacing) {
    var w = new Float32Array(count * 4), at = new Int16Array(count);
    for (var i = 0; i < count; i++) {
      var p = (i * CELL) / spacing, k = Math.floor(p), t = p - k, u = 1 - t;
      at[i] = k;
      w[i * 4] = (u * u * u) / 6;
      w[i * 4 + 1] = (3 * t * t * t - 6 * t * t + 4) / 6;
      w[i * 4 + 2] = (-3 * t * t * t + 3 * t * t + 3 * t + 1) / 6;
      w[i * 4 + 3] = (t * t * t) / 6;
    }
    return { w: w, at: at };
  }

  function Layer(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.visible = false;
  }

  Layer.prototype.resize = function () {
    var w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) { this.cols = 0; return; }
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.strokeStyle = getComputedStyle(this.canvas).color;
    this.ctx.lineWidth = 1.25;
    this.w = w;
    this.h = h;
    this.cols = Math.ceil(w / CELL) + 1;
    this.rows = Math.ceil(h / CELL) + 1;
    this.field = new Float32Array(this.cols * this.rows);
    var self = this;
    this.octaves = [[190, 2.1, 0.32], [105, 0.6, 0.45]].map(function (o) {
      var nx = Math.ceil(w / o[0]) + 5, ny = Math.ceil(h / o[0]) + 5;
      return {
        nx: nx, ny: ny, amp: o[1], speed: o[2],
        x: axis(self.cols, o[0]), y: axis(self.rows, o[0]),
        rowsBuf: new Float32Array(ny * self.cols),
      };
    });
  };

  /* Stable pseudo-random phase per grid point, so resizing doesn't reshuffle. */
  function hash(x, y) {
    var s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  }

  Layer.prototype.draw = function (time) {
    if (!this.cols) return;
    var cols = this.cols, rows = this.rows, f = this.field, x, y, k;
    f.fill(0);
    this.octaves.forEach(function (o) {
      var buf = o.rowsBuf, node = new Float32Array(o.nx), wx = o.x.w, wy = o.y.w;
      for (y = 0; y < o.ny; y++) {
        for (x = 0; x < o.nx; x++) {
          var r = hash(x, y);
          node[x] = o.amp * Math.sin(r * 6.283 + time * o.speed * (0.6 + 0.8 * hash(y, x + 9)));
        }
        for (x = 0; x < cols; x++) {
          k = o.x.at[x];
          buf[y * cols + x] = node[k] * wx[x * 4] + node[k + 1] * wx[x * 4 + 1] + node[k + 2] * wx[x * 4 + 2] + node[k + 3] * wx[x * 4 + 3];
        }
      }
      for (y = 0; y < rows; y++) {
        k = o.y.at[y] * cols;
        for (x = 0; x < cols; x++) {
          f[y * cols + x] += buf[k + x] * wy[y * 4] + buf[k + cols + x] * wy[y * 4 + 1] + buf[k + 2 * cols + x] * wy[y * 4 + 2] + buf[k + 3 * cols + x] * wy[y * 4 + 3];
        }
      }
    });

    /* Marching squares: join the points where each cell edge crosses a level. */
    var c = this.ctx, pts = [0, 0, 0, 0, 0, 0, 0, 0];
    c.clearRect(0, 0, this.w, this.h);
    c.beginPath();
    for (y = 0; y < rows - 1; y++) {
      for (x = 0; x < cols - 1; x++) {
        var i = y * cols + x;
        var a = f[i], b = f[i + 1], d = f[i + cols], e = f[i + cols + 1];
        var lo = Math.min(a, b, d, e), hi = Math.max(a, b, d, e);
        for (var n = 0; n < LEVELS.length; n++) {
          var v = LEVELS[n];
          if (v <= lo) continue;
          if (v > hi) break;
          var m = 0;
          if ((a < v) !== (b < v)) { pts[m++] = x + (v - a) / (b - a); pts[m++] = y; }
          if ((b < v) !== (e < v)) { pts[m++] = x + 1; pts[m++] = y + (v - b) / (e - b); }
          if ((d < v) !== (e < v)) { pts[m++] = x + (v - d) / (e - d); pts[m++] = y + 1; }
          if ((a < v) !== (d < v)) { pts[m++] = x; pts[m++] = y + (v - a) / (d - a); }
          for (var q = 0; q + 3 < m; q += 4) {
            c.moveTo(pts[q] * CELL, pts[q + 1] * CELL);
            c.lineTo(pts[q + 2] * CELL, pts[q + 3] * CELL);
          }
        }
      }
    }
    c.stroke();
  };

  function running() { return !paused && !document.hidden; }

  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (now - last < FRAME_MS - 2) return;
    clock += Math.min(now - last, 100) / 1000;
    last = now;
    layers.forEach(function (layer) { if (layer.visible) layer.draw(clock); });
  }

  function update() {
    cancelAnimationFrame(raf);
    document.documentElement.classList.toggle("motion-on", !paused);
    if (button) {
      button.hidden = false;
      button.textContent = paused ? "Play background motion" : "Pause background motion";
    }
    if (running()) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }

  try { paused = localStorage.getItem(KEY) === "off" || (reduce.matches && localStorage.getItem(KEY) !== "on"); }
  catch (e) { paused = reduce.matches; }

  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      layers.forEach(function (layer) {
        if (layer.canvas === entry.target) layer.visible = entry.isIntersecting;
      });
    });
  });
  var sized = new ResizeObserver(function (entries) {
    entries.forEach(function (entry) {
      layers.forEach(function (layer) {
        if (layer.canvas === entry.target) { layer.resize(); layer.draw(clock); }
      });
    });
  });

  document.querySelectorAll("canvas[data-contours]").forEach(function (canvas) {
    layers.push(new Layer(canvas));
    seen.observe(canvas);
    sized.observe(canvas);
  });

  /* Line colour follows the light/dark theme. */
  new MutationObserver(function () {
    layers.forEach(function (layer) { layer.resize(); layer.draw(clock); });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  document.addEventListener("visibilitychange", update);
  if (button) {
    button.addEventListener("click", function () {
      paused = !paused;
      try { localStorage.setItem(KEY, paused ? "off" : "on"); } catch (e) {}
      update();
    });
  }
  update();
})();
