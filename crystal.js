/* 石谱 — 原创晶体示意图生成器
   全部图形由本文件用代码即时绘制，不使用任何第三方图片，版权完全自有。
   根据石种名称生成确定性种子：同一石种每次打开图形一致；依据 color 字段取主色调。*/
(function (global) {
  'use strict';

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var COLOR_MAP = [
    ['金|金黄|黄铜|黄金', '#e0b53f'],
    ['铜红| rose|鲜红|红宝|鸽血|红', '#c63b34'],
    ['玫瑰|粉', '#e58fae'], ['祖母绿|翠绿|绿', '#2f9560'],
    ['海蓝|天蓝|蓝', '#2f74c0'], ['紫|堇', '#8d5fbe'],
    ['青|蓝绿|孔雀', '#209f9a'], ['黄|蜜|橙', '#e3a02a'],
    ['黑|墨|煤|钢灰', '#2c313a'], ['银|铅灰|灰', '#97a3b2'],
    ['褐|棕|茶', '#8b5a34'], ['无色|透明|白|乳|月光', '#e8eef4']
  ];
  function pickColor(text) {
    text = text || '';
    // 去掉"XX光泽"等描述词，避免"金属光泽"里的"金"被误判为金色
    text = text.replace(/(半金属|金属|玻璃|油脂|金刚|珍珠|丝绢|土状|蜡状|树脂|沥青|钻石|亚金刚)光泽/g, '');
    for (var i = 0; i < COLOR_MAP.length; i++) {
      if (new RegExp(COLOR_MAP[i][0]).test(text)) return COLOR_MAP[i][1];
    }
    return '#9aa7b6';
  }
  function hex2rgb(h) {
    h = h.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function shade(rgb, k) {
    var f = function (v) {
      return Math.max(0, Math.min(255, Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k))));
    };
    return 'rgb(' + f(rgb[0]) + ',' + f(rgb[1]) + ',' + f(rgb[2]) + ')';
  }
  function poly(points, fill, extra) {
    return '<polygon points="' + points + '" fill="' + fill + '" ' + (extra || '') + '/>';
  }

  /* 柱状晶体簇（石英 / 绿柱石 / 电气石型） */
  function cluster(rnd, base, cx, cy) {
    var rgb = hex2rgb(base), out = '';
    var light = shade(rgb, .5), mid = shade(rgb, .05), dark = shade(rgb, -.38);
    var n = 3 + Math.floor(rnd() * 3);
    for (var i = 0; i < n; i++) {
      var x = cx + (i - (n - 1) / 2) * (26 + rnd() * 12) + (rnd() - .5) * 8;
      var w = 16 + rnd() * 12;
      var h = 70 + rnd() * 95;
      var top = cy - h;
      var tip = 14 + rnd() * 14;
      var body = poly(
        (x - w) + ',' + cy + ' ' + (x - w) + ',' + (top + tip) + ' ' + x + ',' + top + ' ' +
        (x + w) + ',' + (top + tip) + ' ' + (x + w) + ',' + cy,
        mid, 'stroke="' + shade(rgb, -.55) + '" stroke-width="1"');
      var faceL = poly(
        (x - w) + ',' + cy + ' ' + (x - w) + ',' + (top + tip) + ' ' + x + ',' + top + ' ' + x + ',' + cy,
        shade(rgb, .28), 'opacity=".85"');
      var tipFace = poly(x + ',' + top + ' ' + (x - w) + ',' + (top + tip) + ' ' + (x + w) + ',' + (top + tip),
        light, 'opacity=".9"');
      out += body + faceL + tipFace;
    }
    return out;
  }

  /* 立方体 / 八面体（萤石 / 尖晶石 / 黄铁矿型） */
  function cubes(rnd, base, cx, cy) {
    var rgb = hex2rgb(base), out = '';
    var light = shade(rgb, .5), dark = shade(rgb, -.4);
    var n = 3 + Math.floor(rnd() * 2);
    for (var i = 0; i < n; i++) {
      var s = 34 + rnd() * 26;
      var x = cx + (rnd() - .5) * 120, y = cy - s - rnd() * 46;
      var d = s * .32;
      out += poly((x - s) + ',' + (y + s) + ' ' + (x - s) + ',' + (y - s) + ' ' + (x + s) + ',' + (y - s) + ' ' + (x + s) + ',' + (y + s),
        shade(rgb, .05), 'stroke="' + shade(rgb, -.55) + '" stroke-width="1"');
      out += poly((x - s) + ',' + (y - s) + ' ' + (x - s + d) + ',' + (y - s - d) + ' ' + (x + s + d) + ',' + (y - s - d) + ' ' + (x + s) + ',' + (y - s),
        light, '');
      out += poly((x + s) + ',' + (y - s) + ' ' + (x + s + d) + ',' + (y - s - d) + ' ' + (x + s + d) + ',' + (y + s - d) + ' ' + (x + s) + ',' + (y + s),
        dark, '');
    }
    return out;
  }

  /* 菱面体集合（石榴石 / 方解石型） */
  function rhombs(rnd, base, cx, cy) {
    var rgb = hex2rgb(base), out = '';
    var n = 4 + Math.floor(rnd() * 3);
    for (var i = 0; i < n; i++) {
      var r = 22 + rnd() * 30;
      var x = cx + (rnd() - .5) * 190, y = cy - r - rnd() * 70;
      var pts = (x - r) + ',' + y + ' ' + x + ',' + (y - r * .8) + ' ' + (x + r) + ',' + y + ' ' + x + ',' + (y + r * .8);
      out += poly(pts, shade(rgb, rnd() * .4 - .2), 'stroke="' + shade(rgb, -.5) + '" stroke-width="1"');
      out += poly((x - r) + ',' + y + ' ' + x + ',' + (y - r * .8) + ' ' + x + ',' + (y + r * .8),
        shade(rgb, .38), 'opacity=".7"');
    }
    return out;
  }

  /* 板状 / 片状（云母 / 石膏 / 辉钼矿型） */
  function plates(rnd, base, cx, cy) {
    var rgb = hex2rgb(base), out = '';
    var n = 4 + Math.floor(rnd() * 3);
    for (var i = 0; i < n; i++) {
      var w = 48 + rnd() * 44, h = 12 + rnd() * 12;
      var x = cx + (rnd() - .5) * 100, y = cy - 20 - i * (16 + rnd() * 8);
      var sk = (rnd() - .5) * 26;
      out += poly((x - w) + ',' + y + ' ' + (x + w + sk) + ',' + (y - h) + ' ' + (x + w) + ',' + (y + h) + ' ' + (x - w + sk) + ',' + (y + h * 2),
        shade(rgb, rnd() * .35 - .15), 'stroke="' + shade(rgb, -.5) + '" stroke-width="1"');
    }
    return out;
  }

  /* 块状 / 粒状（玉石 / 石英岩 / 玛瑙型） */
  function massive(rnd, base, cx, cy) {
    var rgb = hex2rgb(base), out = '';
    for (var layer = 0; layer < 3; layer++) {
      var pts = [], n = 7 + Math.floor(rnd() * 3);
      var rx = 95 - layer * 14, ry = 55 - layer * 8;
      for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2;
        var r = .82 + rnd() * .3;
        pts.push((cx + Math.cos(a) * rx * r).toFixed(1) + ',' + (cy - 30 + Math.sin(a) * ry * r).toFixed(1));
      }
      out += poly(pts.join(' '), shade(rgb, .28 - layer * .22), 'stroke="' + shade(rgb, -.5) + '" stroke-width="1"');
    }
    for (var k = 0; k < 6; k++) {
      out += '<circle cx="' + (cx + (rnd() - .5) * 150).toFixed(0) + '" cy="' + (cy - 30 + (rnd() - .5) * 80).toFixed(0) +
        '" r="' + (2 + rnd() * 3).toFixed(0) + '" fill="' + shade(rgb, .6) + '" opacity=".55"/>';
    }
    return out;
  }

  var BUILDERS = [cluster, cubes, rhombs, plates, massive];

  function crystalSVG(stone, big) {
    var seed = hash(stone.name || '石');
    var rnd = rng(seed);
    var base = pickColor(stone.color || stone.name || '');
    var w = 400, h = big ? 300 : 300;
    var cx = w / 2, cy = h - 42;
    var builder = BUILDERS[seed % BUILDERS.length];
    var body = builder(rnd, base, cx, cy);
    var gid = 'g' + seed.toString(36);
    var bg = '<defs><radialGradient id="' + gid + '" cx="50%" cy="38%" r="72%">' +
      '<stop offset="0%" stop-color="#2b3440"/><stop offset="100%" stop-color="#11161d"/>' +
      '</radialGradient></defs>' +
      '<rect width="' + w + '" height="' + h + '" fill="url(#' + gid + ')"/>';
    var glow = '<ellipse cx="' + cx + '" cy="' + (cy + 6) + '" rx="130" ry="18" fill="#000" opacity=".35"/>';
    var stars = '';
    for (var i = 0; i < 14; i++) {
      stars += '<circle cx="' + (rnd() * w).toFixed(0) + '" cy="' + (rnd() * h * .8).toFixed(0) +
        '" r="' + (rnd() * 1.4 + .3).toFixed(1) + '" fill="#fff" opacity="' + (rnd() * .35 + .08).toFixed(2) + '"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h +
      '" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' +
      (stone.name || '') + '晶体示意图">' + bg + stars + glow + body + '</svg>';
  }

  global.crystalSVG = crystalSVG;
})(window);
