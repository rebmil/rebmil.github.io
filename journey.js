/* About page: the illustrated backdrop that changes as you read.
   Chicago -> Colorado Springs -> Hermosa Beach -> Palo Alto.
   Scenes are drawn as SVG here (one copy for index.html and about.html);
   their colors are CSS custom properties in /styles.css. Each .cx-step
   names its scene in data-scene. */
(function () {
  var root = document.getElementById('journey');
  if (!root) return;
  var art = root.querySelector('.cx-journey-art');

  /* ---------- small drawing helpers ---------- */
  function cloud(x, y, s) {
    return '<path class="f-paper cx-drift" d="M' + x + ' ' + y +
      ' q' + 4 * s + ' ' + -16 * s + ' ' + 20 * s + ' ' + -12 * s +
      ' q' + 10 * s + ' ' + -18 * s + ' ' + 30 * s + ' ' + -6 * s +
      ' q' + 18 * s + ' ' + -4 * s + ' ' + 18 * s + ' ' + 18 * s + ' z"/>';
  }
  function gull(x, y) {
    return '<path class="n thin" d="M' + x + ' ' + y + ' q6 -6 12 0 q6 -6 12 0"/>';
  }
  function pine(x, y, h) {
    return '<rect class="f-wood" x="' + (x - 3) + '" y="' + (y - h * 0.12) + '" width="6" height="' + h * 0.12 + '"/>' +
      '<path class="f-pine" d="M' + x + ' ' + (y - h) + ' L' + (x + h * 0.22) + ' ' + (y - h * 0.55) + ' H' + (x + h * 0.12) +
      ' L' + (x + h * 0.32) + ' ' + (y - h * 0.12) + ' H' + (x - h * 0.32) + ' L' + (x - h * 0.12) + ' ' + (y - h * 0.55) +
      ' H' + (x - h * 0.22) + ' Z"/>';
  }
  function palm(x, y, h, lean) {
    var tx = x + lean, ty = y - h, s = h / 200, out = '';
    var trunk = 'M' + x + ' ' + y + ' Q' + (x + lean * 0.15) + ' ' + (y - h * 0.5) + ' ' + tx + ' ' + ty;
    out += '<path class="trunk-o" d="' + trunk + '"/><path class="trunk" d="' + trunk + '"/>';
    [[-70, 30], [-56, -12], [-16, -30], [28, -26], [62, -8], [74, 30]].forEach(function (f) {
      var dx = f[0] * s, dy = f[1] * s;
      out += '<path class="f-palm" d="M' + tx + ' ' + ty + ' Q' + (tx + dx * 0.5) + ' ' + (ty + dy * 0.5 - 20 * s) + ' ' + (tx + dx) + ' ' + (ty + dy) +
        ' Q' + (tx + dx * 0.5) + ' ' + (ty + dy * 0.5 - 4 * s) + ' ' + tx + ' ' + ty + ' Z"/>';
    });
    out += '<circle class="f-wood" cx="' + (tx - 4 * s) + '" cy="' + (ty + 6 * s) + '" r="' + 5 * s + '"/>' +
      '<circle class="f-wood" cx="' + (tx + 5 * s) + '" cy="' + (ty + 7 * s) + '" r="' + 5 * s + '"/>';
    return out;
  }
  function boat(x, y, s) {
    return '<path class="f-paper" d="M' + x + ' ' + y + ' h' + 60 * s + ' l' + -10 * s + ' ' + 12 * s + ' h' + -40 * s + ' z"/>' +
      '<path class="n" d="M' + (x + 28 * s) + ' ' + y + ' V' + (y - 60 * s) + '"/>' +
      '<path class="f-paper" d="M' + (x + 30 * s) + ' ' + (y - 58 * s) + ' L' + (x + 30 * s) + ' ' + (y - 6 * s) + ' L' + (x + 56 * s) + ' ' + (y - 6 * s) + ' Z"/>' +
      '<path class="f-ox" d="M' + (x + 26 * s) + ' ' + (y - 50 * s) + ' L' + (x + 26 * s) + ' ' + (y - 6 * s) + ' L' + (x + 6 * s) + ' ' + (y - 6 * s) + ' Z"/>';
  }
  function bike(x, y) {
    return '<circle class="n" cx="' + x + '" cy="' + y + '" r="14"/><circle class="n" cx="' + (x + 44) + '" cy="' + y + '" r="14"/>' +
      '<path class="frame" d="M' + x + ' ' + y + ' L' + (x + 16) + ' ' + (y - 22) + ' H' + (x + 36) + ' L' + (x + 44) + ' ' + y +
      ' M' + (x + 16) + ' ' + (y - 22) + ' L' + (x + 24) + ' ' + y + ' L' + (x + 36) + ' ' + (y - 22) + '"/>' +
      '<path class="n" d="M' + (x + 12) + ' ' + (y - 28) + ' h10 M' + (x + 36) + ' ' + (y - 22) + ' l-2 -8 h8"/>';
  }
  function windows(x, w, top, bottom, cls) {
    var d = '';
    for (var i = x + 10; i < x + w - 4; i += 12) d += 'M' + i + ' ' + (top + 12) + ' V' + (bottom - 8) + ' ';
    return '<path class="' + cls + '" d="' + d + '"/>';
  }
  function building(x, w, top, fill) {
    return '<rect class="' + fill + '" x="' + x + '" y="' + top + '" width="' + w + '" height="' + (540 - top) + '"/>' +
      windows(x, w, top, 540, 'win');
  }
  function svg(label, body) {
    return '<svg class="cx-land" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
      body + '</svg>';
  }

  /* ---------- Chicago: skyline, Lake Michigan, Navy Pier ---------- */
  function chicago() {
    var b = '<rect class="f-sky nos" width="1200" height="800"/>';
    b += cloud(110, 160, 2.2) + cloud(860, 110, 1.6) + cloud(1010, 230, 1.1) + gull(300, 150) + gull(330, 170) + gull(980, 330);
    [[180, 70, 430, 'f-sage'], [250, 70, 380, 'f-cream'], [320, 60, 300, 'f-rose'], [520, 40, 330, 'f-sage'],
     [650, 60, 290, 'f-cream'], [710, 50, 360, 'f-rose'], [840, 60, 330, 'f-sage'], [900, 50, 400, 'f-cream']]
      .forEach(function (d) { b += building(d[0], d[1], d[2], d[3]); });
    // Marina City
    [420, 466].forEach(function (x) {
      b += '<path class="f-cream" d="M' + x + ' 540 V352 q19 -16 38 0 V540 Z"/>';
      var d = '';
      for (var y = 362; y < 536; y += 12) d += 'M' + x + ' ' + y + ' q9.5 6 19 0 q9.5 6 19 0 ';
      b += '<path class="n thin" d="' + d + '"/>';
    });
    // Willis Tower
    b += '<path class="n thick" d="M596 152 V90 M612 152 V98"/>' +
      '<rect class="f-slate" x="588" y="150" width="30" height="52"/><rect class="f-slate" x="575" y="200" width="56" height="62"/>' +
      '<rect class="f-slate" x="560" y="260" width="80" height="280"/>';
    var wl = '';
    for (var y = 170; y < 536; y += 18) wl += 'M' + (y < 200 ? 590 : y < 262 ? 577 : 562) + ' ' + y + ' H' + (y < 200 ? 616 : y < 262 ? 629 : 638) + ' ';
    b += '<path class="lit" d="' + wl + '"/>';
    // John Hancock Center
    b += '<path class="n thick" d="M786 202 V138 M804 202 V146"/>' +
      '<path class="f-slate" d="M760 540 L772 200 H818 L830 540 Z"/>' +
      '<path class="lit" d="M772 210 L818 330 M818 210 L772 330 M769 330 L822 450 M822 330 L769 450 M766 450 L826 536 M826 450 L766 536"/>';
    // shoreline park
    b += '<rect class="f-sage" x="0" y="536" width="1200" height="22"/>';
    for (var t = 40; t < 1200; t += 70) b += '<circle class="f-green" cx="' + t + '" cy="' + (538 - (t % 3) * 3) + '" r="' + (12 + (t % 4)) + '"/>';
    // Lake Michigan
    b += '<rect class="f-sea" x="0" y="556" width="1200" height="244"/>' +
      '<path class="n thin" d="M120 610 q8 -5 16 0 M260 680 q8 -5 16 0 M520 620 q8 -5 16 0 M700 760 q8 -5 16 0 M880 650 q8 -5 16 0 M1100 720 q8 -5 16 0 M380 760 q8 -5 16 0"/>';
    // Navy Pier and its Ferris wheel
    b += '<path class="n thick" d="M1060 470 L1026 560 M1060 470 L1094 560"/><circle class="n thick" cx="1060" cy="470" r="80"/>';
    var spokes = '', cars = '';
    for (var a = 0; a < 360; a += 30) {
      var r = a * Math.PI / 180, cx = 1060 + 80 * Math.cos(r), cy = 470 + 80 * Math.sin(r);
      spokes += 'M1060 470 L' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ';
      cars += '<circle class="' + (a % 60 ? 'f-sun' : 'f-ox') + '" cx="' + cx.toFixed(1) + '" cy="' + (cy + 7).toFixed(1) + '" r="6"/>';
    }
    b += '<path class="n thin" d="' + spokes + '"/>' + cars + '<circle class="f-ox" cx="1060" cy="470" r="10"/>' +
      '<rect class="f-wood" x="930" y="558" width="270" height="14"/><path class="n" d="M950 572 V600 M1000 572 V600 M1050 572 V600 M1100 572 V600 M1150 572 V600"/>';
    b += boat(170, 660, 1.3) + boat(760, 720, 0.9) + boat(440, 735, 1.4);
    return svg('Chicago', b);
  }

  /* ---------- Colorado Springs: Air Force Academy Cadet Chapel, Pikes Peak ---------- */
  function colorado() {
    var b = '<rect class="f-sky nos" width="1200" height="800"/>' + cloud(140, 120, 1.8) + cloud(1000, 90, 1.4);
    b += '<path class="f-mount" d="M0 460 L140 300 L230 360 L380 200 L470 280 L560 230 L700 120 L820 260 L920 210 L1060 330 L1200 260 V540 H0 Z"/>' +
      '<path class="f-paper" d="M700 120 L740 167 L722 158 L706 172 L688 156 L668 164 L650 159 Z"/>' +
      '<path class="f-paper" d="M380 200 L410 227 L398 222 L386 234 L372 224 L360 231 L350 232 Z"/>' +
      '<path class="f-paper" d="M920 210 L955 240 L940 234 L926 244 L910 232 L895 238 L880 230 Z"/>';
    b += '<path class="f-sage" d="M0 520 L120 450 L260 490 L420 430 L600 480 L780 440 L960 490 L1100 450 L1200 480 V560 H0 Z"/>';
    b += '<rect class="f-meadow" x="0" y="548" width="1200" height="252"/>';
    // training jet with contrails
    b += '<g transform="translate(860 170) rotate(-10)"><path class="trail" d="M-6 -3 H-150 M-6 3 H-150"/>' +
      '<ellipse class="f-steel" cx="35" cy="0" rx="36" ry="5"/><path class="f-steel" d="M24 0 L42 -26 L48 -26 L44 0 L48 26 L42 26 Z"/>' +
      '<path class="f-steel" d="M2 0 L10 -11 L14 -11 L12 0 L14 11 L10 11 Z"/></g>';
    // Cadet Chapel: seventeen aluminum spires on a podium
    b += '<rect class="f-glass" x="384" y="430" width="432" height="92"/>';
    var w = 440 / 17;
    for (var i = 0; i < 17; i++) {
      var x = 380 + i * w, m = x + w / 2;
      b += '<path class="f-steel" d="M' + x.toFixed(1) + ' 520 L' + m.toFixed(1) + ' 320 L' + m.toFixed(1) + ' 520 Z"/>' +
        '<path class="f-steel-d" d="M' + m.toFixed(1) + ' 320 L' + (x + w).toFixed(1) + ' 520 L' + m.toFixed(1) + ' 520 Z"/>';
    }
    b += '<rect class="f-stone" x="350" y="520" width="500" height="36"/><path class="n thin" d="M350 532 H850 M350 544 H850"/>';
    // Garden of the Gods red rocks
    b += '<path class="f-rust" d="M20 600 L60 470 L92 436 L118 492 L140 600 Z"/><path class="f-rust" d="M130 600 L150 522 L176 504 L196 600 Z"/>' +
      '<path class="n thin" d="M70 520 L84 590 M100 470 L110 560"/>';
    [[240, 640, 110], [300, 610, 80], [210, 700, 140], [900, 620, 100], [980, 660, 130], [1060, 610, 90], [1130, 690, 150], [340, 720, 120], [840, 730, 130]]
      .forEach(function (p) { b += pine(p[0], p[1], p[2]); });
    return svg('Colorado Springs', b);
  }

  /* ---------- Hermosa Beach: pier at sunset, lifeguard tower, volleyball ---------- */
  function hermosa() {
    var b = '<rect class="f-warm nos" width="1200" height="800"/>';
    b += '<circle class="f-sun" cx="700" cy="470" r="66"/>' + cloud(130, 140, 1.6) + cloud(920, 190, 1.3) + gull(520, 220) + gull(548, 236);
    // satellite overhead (Space Force)
    b += '<g transform="translate(250 130) rotate(-14)"><path class="n thin" d="M-26 0 H66"/>' +
      '<rect class="f-glass" x="-60" y="-12" width="36" height="24"/><rect class="f-glass" x="44" y="-12" width="36" height="24"/>' +
      '<path class="n thin" d="M-48 -12 V12 M-36 -12 V12 M56 -12 V12 M68 -12 V12"/>' +
      '<rect class="f-steel" x="-8" y="-12" width="36" height="24" rx="3"/><path class="f-paper" d="M10 -12 L4 -26 Q10 -32 16 -26 Z"/></g>';
    b += '<rect class="f-sea" x="0" y="470" width="1200" height="200"/>' +
      '<path class="glint" d="M664 490 H736 M676 506 H724 M688 522 H712"/>' +
      '<path class="n thin" d="M90 520 q8 -5 16 0 M260 560 q8 -5 16 0 M980 540 q8 -5 16 0 M1120 590 q8 -5 16 0"/>';
    // Hermosa Beach Pier
    var pil = '', rail = '';
    for (var x = 440; x <= 1190; x += 36) pil += 'M' + x + ' 504 V640 ';
    for (var r = 420; r <= 1200; r += 30) rail += 'M' + r + ' 492 V480 ';
    b += '<path class="piling" d="' + pil + '"/><rect class="f-wood" x="400" y="492" width="800" height="12"/>' +
      '<path class="n thin" d="M400 480 H1200 ' + rail + '"/>';
    for (var l = 470; l < 1200; l += 110) b += '<path class="n" d="M' + l + ' 480 V452"/><circle class="f-sun" cx="' + l + '" cy="449" r="5"/>';
    // beach
    b += '<path class="f-sand" d="M0 640 Q600 610 1200 646 V800 H0 Z"/><path class="foam" d="M0 640 Q600 610 1200 646"/>';
    // lifeguard tower
    b += '<path class="n thick" d="M456 660 L470 600 M516 660 L502 600 M532 590 L600 668"/>' +
      '<rect class="f-sky" x="440" y="556" width="92" height="44"/><rect class="f-paper" x="452" y="566" width="30" height="18"/><rect class="f-paper" x="490" y="566" width="30" height="18"/>' +
      '<rect class="f-paper" x="432" y="546" width="108" height="12"/><path class="n" d="M526 546 V510"/><path class="f-ox" d="M526 510 l24 7 l-24 7 z"/>';
    // beach volleyball
    var net = '';
    for (var n = 652; n < 840; n += 12) net += 'M' + n + ' 616 V640 ';
    b += '<path class="n thin" d="' + net + 'M640 628 H840"/><rect class="f-paper" x="640" y="610" width="200" height="6"/>' +
      '<path class="n thick" d="M640 720 V606 M840 720 V606"/><circle class="f-paper" cx="736" cy="574" r="11"/><path class="n thin" d="M726 568 q10 6 20 0 M736 563 v22"/>';
    // umbrella and towel
    b += '<path class="f-sun" d="M930 744 L1010 734 L1022 752 L942 762 Z"/><path class="n" d="M996 740 L1010 620"/>' +
      '<path class="f-ox" d="M948 632 Q1004 572 1070 614 Z"/><path class="n thin" d="M988 598 L996 624 M1028 592 L1026 620"/>';
    b += palm(80, 720, 330, -20) + palm(170, 700, 260, 18) + palm(1130, 700, 300, -24);
    return svg('Hermosa Beach', b);
  }

  /* ---------- Palo Alto: Stanford's Hoover Tower, Memorial Church, Main Quad, the Dish ---------- */
  function paloalto() {
    var b = '<rect class="f-sky nos" width="1200" height="800"/>' + cloud(120, 130, 1.7) + cloud(960, 120, 1.3);
    b += '<path class="f-gold" d="M0 470 Q220 380 440 430 T880 405 T1200 420 V560 H0 Z"/>';
    [[110, 446], [150, 440], [330, 420], [660, 438], [760, 420], [1150, 424]].forEach(function (o) {
      b += '<circle class="f-oak" cx="' + o[0] + '" cy="' + o[1] + '" r="11"/>';
    });
    // the Dish
    b += '<path class="f-gold" d="M930 432 Q1000 392 1070 432 Z"/><path class="n" d="M988 414 L996 390 M1012 414 L1004 390"/>' +
      '<path class="f-paper" d="M964 372 Q996 412 1038 364 Z"/><path class="n thin" d="M1001 384 L1014 350"/><circle class="f-ink" cx="1014" cy="349" r="3"/>';
    // Hoover Tower
    b += '<rect class="f-stone" x="706" y="252" width="40" height="230"/><path class="win" d="M718 264 V470 M734 264 V470"/>' +
      '<rect class="f-stone" x="700" y="216" width="52" height="38"/>';
    [708, 721, 734].forEach(function (x) { b += '<path class="f-ink" d="M' + x + ' 248 V230 a5 5 0 0 1 10 0 V248 Z"/>'; });
    b += '<rect class="f-stone" x="696" y="210" width="60" height="8"/><path class="f-tile" d="M698 212 Q726 164 754 212 Z"/>' +
      '<rect class="f-stone" x="721" y="176" width="10" height="16"/><path class="n" d="M726 176 V160"/>';
    // Main Quad arcade
    var tiles = '';
    for (var t = 186; t < 1030; t += 20) tiles += 'M' + t + ' 470 V488 ';
    b += '<path class="f-tile" d="M150 490 L172 468 H1028 L1050 490 Z"/><path class="win" d="' + tiles + '"/>' +
      '<rect class="f-stone" x="150" y="490" width="900" height="70"/>';
    for (var a = 168; a < 1030; a += 38) b += '<path class="f-arch" d="M' + a + ' 560 V530 a13 13 0 0 1 26 0 V560 Z"/>';
    // Memorial Church facade and mosaic
    b += '<path class="f-stone" d="M520 560 V452 L600 406 L680 452 V560 Z"/>' +
      '<path class="f-tile" d="M510 452 L600 396 L690 452 L680 458 L600 408 L520 458 Z"/>' +
      '<rect class="f-gold-d" x="548" y="456" width="104" height="44"/>' +
      '<circle class="f-paper" cx="600" cy="468" r="6"/><path class="f-ox" d="M592 496 L600 474 L608 496 Z"/>' +
      '<circle class="f-paper" cx="570" cy="472" r="5"/><path class="f-sky" d="M563 496 L570 478 L577 496 Z"/>' +
      '<circle class="f-paper" cx="630" cy="472" r="5"/><path class="f-sky" d="M623 496 L630 478 L637 496 Z"/>';
    [548, 586, 624].forEach(function (x) { b += '<path class="f-arch" d="M' + x + ' 560 V528 a14 14 0 0 1 28 0 V560 Z"/>'; });
    // the Oval and Palm Drive
    b += '<rect class="f-meadow" x="0" y="560" width="1200" height="240"/><path class="f-cream" d="M560 560 H640 L860 800 H340 Z"/>';
    b += palm(120, 780, 340, 10) + palm(270, 700, 230, 8) + palm(1080, 780, 340, -10) + palm(930, 700, 230, -8);
    b += bike(410, 742) + bike(760, 762);
    return svg('Palo Alto', b);
  }

  var SCENES = { chicago: chicago, colorado: colorado, hermosa: hermosa, paloalto: paloalto };
  Object.keys(SCENES).forEach(function (key, i) {
    var div = document.createElement('div');
    div.className = 'cx-scene' + (i === 0 ? ' is-on' : '');
    div.setAttribute('data-scene', key);
    div.innerHTML = SCENES[key]();
    art.appendChild(div);
  });
  root.classList.add('has-art');

  var current = 'chicago';
  function show(key) {
    if (key === current || !SCENES[key]) return;
    current = key;
    art.querySelectorAll('.cx-scene').forEach(function (s) {
      s.classList.toggle('is-on', s.getAttribute('data-scene') === key);
    });
  }

  // The scene follows the last story box whose top has risen past 74% of the screen.
  var boxes = Array.prototype.slice.call(root.querySelectorAll('.cx-step'));
  var ticking = false;
  function update() {
    ticking = false;
    var line = window.innerHeight * 0.74, key = boxes[0].getAttribute('data-scene');
    boxes.forEach(function (s) {
      if (s.querySelector('.cx-step-box').getBoundingClientRect().top < line) key = s.getAttribute('data-scene');
    });
    show(key);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
