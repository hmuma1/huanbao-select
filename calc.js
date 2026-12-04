/* 环保设备选型计算引擎 —— 纯函数，无 DOM 依赖，可单测
 * 所有公式来自公开行业资料，见 data.js 各来源
 */
(function () {
  'use strict';

  var C = {};

  C.num = function (v, dflt) {
    var n = parseFloat(v);
    return isFinite(n) ? n : (dflt === undefined ? 0 : dflt);
  };

  // 过滤面积 A = Q / (60 × v)，Q m³/h，v m/min
  // 加余量系数 k（1.0-1.3）
  C.filterArea = function (Q, v, k) {
    Q = C.num(Q); v = C.num(v); k = C.num(k, 1.15);
    if (Q <= 0 || v <= 0) return null;
    return Q / (60 * v) * k;
  };

  // 从型号表按"处理风量区间覆盖 Q"筛选候选
  // rows 中风量列形如 "1500-2100"，解析上下限
  function parseRange(s) {
    var m = String(s).match(/([\d.]+)\s*[-~～]\s*([\d.]+)/);
    if (m) return [parseFloat(m[1]), parseFloat(m[2])];
    var n = parseFloat(s);
    return isFinite(n) ? [n, n] : null;
  }
  C.parseRange = parseRange;

  // 找列名：不同厂家对同一字段叫法不同（处理风量 / 过滤风量）
  function findCol(columns, names) {
    for (var i = 0; i < names.length; i++) {
      var idx = columns.indexOf(names[i]);
      if (idx >= 0) return idx;
    }
    return -1;
  }

  // 在指定系列里选型号：优先风量区间直接覆盖 Q；否则给最接近的型号
  // match: '直接覆盖' | '上限余量' | '接近（偏小）'
  C.pickBaghouse = function (series, Q) {
    Q = C.num(Q);
    if (!series || !series.rows || Q <= 0) return [];
    var col = findCol(series.columns, ['处理风量m³/h', '过滤风量m³/h', '处理风量', '过滤风量']);
    var areaCol = findCol(series.columns, ['过滤面积m²', '过滤面积']);
    if (col < 0) return [];
    var out = [];
    for (var i = 0; i < series.rows.length; i++) {
      var r = series.rows[i];
      var rg = parseRange(r[col]);
      if (!rg) continue;
      var cover = Q >= rg[0] && Q <= rg[1];
      var upperOK = Q <= rg[1];
      if (cover || upperOK) {
        out.push({
          model: r[0],
          area: areaCol >= 0 ? r[areaCol] : '',
          range: r[col],
          full: r,
          match: cover ? '直接覆盖' : '上限余量'
        });
      }
    }
    // 结果去冗：只保留"直接覆盖"；若一组里有多个，仅取上限最接近 Q 的两个
    var covered = out.filter(function (x) { return x.match === '直接覆盖'; });
    if (covered.length > 2) {
      covered.sort(function (a, b) {
        return parseRange(a.range)[1] - parseRange(b.range)[1];
      });
      covered = covered.slice(0, 2);
    }
    // 备选：上限刚好覆盖 Q 的最小一个（比已列的直接覆盖更贴近上限）
    var upper = out.filter(function (x) { return x.match === '上限余量'; });
    upper.sort(function (a, b) { return parseRange(a.range)[1] - parseRange(b.range)[1]; });
    out = covered.concat(upper.slice(0, 1));

    // 若一个都没有，给风量最接近的（上限略小于 Q）作参考
    if (!out.length) {
      var best = null, gap = Infinity;
      for (var k = 0; k < series.rows.length; k++) {
        var rk = parseRange(series.rows[k][col]);
        if (!rk) continue;
        var d = Q - rk[1];
        if (d >= 0 && d < gap) { gap = d; best = series.rows[k]; }
      }
      if (best) out.push({
        model: best[0], area: areaCol >= 0 ? best[areaCol] : '',
        range: best[col], full: best, match: '接近（偏小）'
      });
    }
    // 直接覆盖 > 上限余量 > 接近
    var rank = { '直接覆盖': 0, '上限余量': 1, '接近（偏小）': 2 };
    out.sort(function (a, b) { return rank[a.match] - rank[b.match]; });
    return out;
  };

  /* 按 GB/T 35184-2017 精准选型
   * 所需过滤面积 S = Q/(60×v)×裕度；在全部型号表里取面积 ≥ S 且最接近的，最多 2 个。
   * 不再用各厂家口径不一的风量区间混排（DMC 按 v≈1.2、MC-Ⅱ 按 v≈2-4，不可比）。
   */
  C.recommend = function (D, Q, opts) {
    Q = C.num(Q); opts = opts || {};
    var v = C.num(opts.v, 1.2);       // 目标过滤风速 m/min
    var k = C.num(opts.margin, 1.10); // 过滤面积裕度
    if (Q <= 0 || v <= 0) return { need: null, v: v, margin: k, list: [] };
    var need = Q / (60 * v) * k;
    var list = [];
    (D.bag ? D.bag.series : []).forEach(function (s) {
      if (!s || !s.rows) return;
      var ai = findCol(s.columns, ['过滤面积m²', '过滤面积']);
      if (ai < 0) return;
      s.rows.forEach(function (r) {
        var a = C.num(r[ai]);
        if (a <= 0) return;
        list.push({
          model: String(r[0]), area: a, series: s.name, columns: s.columns, full: r,
          vActual: Q / (60 * a),
          need: need
        });
      });
    });
    var fit = list.filter(function (x) { return x.area >= need * 0.99; });
    fit.sort(function (a, b) { return a.area - b.area; });
    var picked, status;
    if (fit.length) { picked = fit.slice(0, 2); status = '面积匹配'; }
    else {
      var sorted = list.slice().sort(function (a, b) { return b.area - a.area; });
      picked = sorted.slice(0, 1); status = '能力不足';
    }
    picked.forEach(function (p) {
      p.match = status;
      p.surplus = (p.area - need) / need * 100;
    });
    return { need: need, v: v, margin: k, list: picked };
  };

  // 风机风量 = 工况风量 × 漏风系数
  C.fanFlow = function (Q, leak) {
    Q = C.num(Q); leak = C.num(leak, 1.15);
    if (Q <= 0) return null;
    return Q * leak;
  };

  // 风机全压 = 系统总阻力 × 余量系数
  // 系统总阻力 = 除尘器阻力 + 管道阻力 + 出口阻力
  C.fanPressure = function (bagRes, ductRes, outletRes, margin) {
    bagRes = C.num(bagRes); ductRes = C.num(ductRes);
    outletRes = C.num(outletRes, 100); margin = C.num(margin, 1.15);
    return (bagRes + ductRes + outletRes) * margin;
  };

  // 轴功率 P = Q×ΔP / (3600×1000×η1×η2)  → kW
  C.fanPower = function (Q, Pa, eff1, eff2) {
    Q = C.num(Q); Pa = C.num(Pa);
    eff1 = C.num(eff1, 0.78); eff2 = C.num(eff2, 1.0);
    if (Q <= 0 || Pa <= 0 || eff1 <= 0 || eff2 <= 0) return null;
    return Q * Pa / (3600 * 1000 * eff1 * eff2);
  };

  // 风机类型推荐（按温度与粉尘特性）
  C.pickFanType = function (temp, explosive) {
    if (explosive) return '防爆离心风机';
    if (temp >= 120) return 'Y 系列锅炉引风机（高温）';
    return '4-72 / 4-79 离心风机（常温）';
  };

  // 脱硫塔塔径 D = √(4Q/(3600×π×v))，Q m³/h，v m/s
  C.desulfurDiameter = function (Q, v) {
    Q = C.num(Q); v = C.num(v);
    if (Q <= 0 || v <= 0) return null;
    return Math.sqrt(4 * Q / (3600 * Math.PI * v));
  };

  // 脱硝催化剂体积 V = 烟气量 / 空速；再乘裕量
  C.catalystVolume = function (Q, sv, margin) {
    Q = C.num(Q); sv = C.num(sv); margin = C.num(margin, 1.2);
    if (Q <= 0 || sv <= 0) return null;
    return Q / sv * margin;
  };

  window.EPCALC = C;
})();
