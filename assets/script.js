// Bintang-bintang kecil untuk hero (versi sederhana dari efek partikel referensi).
(function () {
  var canvas = document.getElementById("stars");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var stars = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    stars = [];
    var count = Math.min(160, Math.floor((canvas.width * canvas.height) / 12000));
    for (var i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        speed: Math.random() * 0.08 + 0.02,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function tick(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      s.y -= s.speed;
      if (s.y < -2) { s.y = canvas.height + 2; s.x = Math.random() * canvas.width; }
      var tw = 0.45 + 0.55 * Math.abs(Math.sin(t / 900 + s.phase));
      ctx.globalAlpha = tw * 0.55;
      ctx.fillStyle = "#8a7a52";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(tick);
})();

// Efek mengetik untuk teks berganti di hero.
(function () {
  var el = document.querySelector("[data-typing]");
  if (!el) return;
  var words = (el.getAttribute("data-typing") || "").split("|");
  var wi = 0, ci = 0, deleting = false;

  function step() {
    var word = words[wi];
    ci += deleting ? -1 : 1;
    el.textContent = word.slice(0, ci);
    var delay = deleting ? 45 : 95;
    if (!deleting && ci === word.length) { deleting = true; delay = 1600; }
    else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 350; }
    setTimeout(step, delay);
  }
  step();
})();
