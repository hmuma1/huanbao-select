/* 环选 · 整机配件配套匹配引擎 v2.0 —— 纯函数，无 DOM 依赖，可单测
 * 核心：点选一个主机型号 → 展开这台设备里装的全套配件，一一对应。
 * 尺寸匹配原则：骨架直径略小于滤袋、长度略短于滤袋才能装进去。
 *   优先用配件库「配套滤袋」字段的明确对应关系（数据里已标注）；
 *   无明确标注时按尺寸规则匹配（直径 -3~13mm、长度 -20~80mm），并标注需核对。
 * 所有型号均来自 data.js 配件库现有型号，不臆造型号；匹配不到的明确说明。
 */
(function () {
  'use strict';
  var M = {};

  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : null; }
  // 解析滤袋/骨架规格 "Φ133×2000" / "Φ155×8000（二节）" → {d:133, len:2000}
  function parseSpec(s) {
    var m = String(s == null ? '' : s).match(/[Φφ]?\s*(\d+)\s*[×xX]\s*(\d+)/);
    if (!m) return null;
    return { d: parseFloat(m[1]), len: parseFloat(m[2]) };
  }
  M.parseSpec = parseSpec;

  function parseNums(s) {
    s = String(s == null ? '' : s);
    var range = s.match(/([\d.]+)\s*[-~～]\s*([\d.]+)/);
    if (range) { var a = parseFloat(range[1]), b = parseFloat(range[2]); return [Math.min(a, b), Math.max(a, b)]; }
    var all = s.match(/\d+\.?\d*/g);
    if (all && all.length) return [parseFloat(all[0]), parseFloat(all[all.length - 1])];
    return null;
  }
  M.parseNums = parseNums;

  function groupByName(D, keyword) {
    var gs = D.parts.groups;
    for (var i = 0; i < gs.length; i++) if (gs[i].name.indexOf(keyword) >= 0) return gs[i];
    return null;
  }

  /* ---- ① 确定滤袋规格（主机型号 → 滤袋） ----
   * 数据来源：配件库滤袋表的「典型工况/备注」里标注了 MC-60/80 等常用规格。
   * 数量来自主机型号表的滤袋数/布袋数量列。
   */
  M.matchBags = function (D, cand) {
    var full = cand.full || [], cols = cand.columns || [];
    var qty = '', qtySource = '';
    // ① 型号表明确列出滤袋数（DMC 组为「滤袋条」，博辉组为「滤袋数」，箱喷组为「布袋数量条」）
    var qtyNames = ['滤袋数', '滤袋条', '布袋数量条'];
    for (var i = 0; i < qtyNames.length; i++) {
      var idx = cols.indexOf(qtyNames[i]);
      if (idx >= 0 && full[idx] != null && String(full[idx]).trim() !== '') {
        qty = String(full[idx]).trim(); qtySource = '型号表滤袋数列'; break;
      }
    }
    // ② 型号名规律：DMC-80 / MC-112 / MC24-Ⅱ 的后缀就是滤袋条数（行业惯例）
    if (!qty) {
      var m = String(cand.model || '').match(/(?:DMC|MC)[-\s]?(\d+)/i);
      if (m && parseInt(m[1], 10) >= 8) { qty = m[1]; qtySource = '型号名后缀（即袋数）'; }
    }
    // ③ 国标推算：n = S/(πdL)，按 Φ130×2000（单袋约 0.817 m²）估算
    if (!qty && cand.area) {
      var areaVal = num(cand.area);
      if (areaVal > 0) { qty = String(Math.round(areaVal / 0.817)); qtySource = '按面积÷单袋面积推算（Φ130×2000）'; }
    }
    var g = groupByName(D, '滤袋');
    var primary = [], fallback = [];
    if (g) {
      g.rows.forEach(function (r) {
        var note = r[3] || '';
        if (/MC-60|MC-80|常用/.test(note)) primary.push(r);       // 数据明确标注配套
        else if (/仓顶|单机|脉冲/.test(note)) fallback.push(r);   // 中小型通用
      });
    }
    var chosen = primary.length ? primary : (fallback.length ? fallback : (g ? g.rows.slice(0, 2) : []));
    return {
      qty: qty,
      qtySource: qtySource || '数量待核对',
      specs: chosen.map(function (r) {
        return { spec: r[0], material: r[1], temp: r[2], note: r[3] };
      }),
      note: primary.length ? '滤袋规格按配件库标注的主机配套选定' : '中小型常用规格，具体袋长按花板与箱体高度核对'
    };
  };

  /* ---- ② 骨架：与滤袋一一对应（能装进去） ----
   * 优先：骨架表「配套滤袋」字段明确标注的对应；
   * 其次：尺寸规则——骨架直径 < 滤袋直径（差 0~15mm）、骨架长度 ≤ 滤袋长度（差 0~80mm）。
   */
  M.matchCages = function (D, bagSpecs) {
    var g = groupByName(D, '骨架');
    if (!g) return [];
    var ci = g.columns.indexOf('配套滤袋');
    var out = [], seen = {};
    (bagSpecs || []).forEach(function (b) {
      var bs = parseSpec(b.spec);
      if (!bs) return;
      g.rows.forEach(function (r) {
        var declared = ci >= 0 ? String(r[ci] || '') : '';
        var rs = parseSpec(r[0]);
        // 声明配套：必须规格字符串完整对应（含长度），不能只凭直径命中
        var declaredMatch = false;
        if (declared && rs) {
          var ds = parseSpec(declared); // 从"D120×L3060"这类文字里提取直径×长度
          var dtxt = declared.replace(/[Φφ]/g, '').replace(/\s/g, '');
          declaredMatch = declared.indexOf(b.spec) >= 0 ||
            (ds && Math.abs(ds.d - bs.d) <= 3 && Math.abs(ds.len - bs.len) <= 60);
          // 附注里的 D120×L3060：提取 D 后数字与 L 后数字
          var dm = declared.match(/D\s*(\d+)\s*[×xX]?\s*L?\s*(\d+)/i);
          if (dm && Math.abs(parseFloat(dm[1]) - bs.d) <= 3 && Math.abs(parseFloat(dm[2]) - bs.len) <= 60) declaredMatch = true;
        }
        // 尺寸规则：骨架直径略小、长度略短，且长度必须接近（防 Φ120×1000 错配 Φ115×3020）
        var ruleMatch = false;
        if (rs) {
          var dDiff = bs.d - rs.d;          // 骨架直径应略小
          var lDiff = bs.len - rs.len;      // 骨架长度应略短
          var isMulti = /节/.test(r[0]);    // 三节/二节骨架用于超长袋，不配短袋
          ruleMatch = dDiff >= 0 && dDiff <= 15 && lDiff >= 0 && lDiff <= 90 && !(isMulti && bs.len < 4000);
        }
        if (declaredMatch || ruleMatch) {
          var key = r[0];
          if (!seen[key]) {
            seen[key] = 1;
            out.push({
              spec: r[0], forBag: declared || (b.spec + '（尺寸推算）'),
              structure: r[4] || '', wire: r[3] || '', ribs: r[2] || '',
              material: [r[4], r[3] && r[3] !== '—' ? '丝径φ' + String(r[3]).replace(/^φ/, '') : '', r[2] && r[2] !== '—' ? r[2] : ''].filter(Boolean).join(' · '),
              note: r[r.length - 1] || '',
              matchType: declaredMatch ? '数据标注' : '尺寸推算',
              fits: declaredMatch ? '' : (ruleMatch ? '直径小' + (bs.d - (rs ? rs.d : 0)) + 'mm/长度短' + (bs.len - (rs ? rs.len : 0)) + 'mm' : '')
            });
          }
        }
      });
    });
    return out;
  };

  /* ---- ③ 风机：按计算风量+全压从 4-72 表匹配 ---- */
  M.matchFan = function (D, fanQ, fanP) {
    var g = groupByName(D, '离心通风机');
    if (!g) return null;
    var qi = g.columns.indexOf('流量m³/h'), pi = g.columns.indexOf('全压Pa');
    if (qi < 0 || pi < 0) return null;
    fanQ = num(fanQ); fanP = num(fanP);
    if (fanQ == null || fanP == null) return null;
    var inside = [], pressureOK = [], flowOK = [];
    g.rows.forEach(function (r) {
      var q = parseNums(r[qi]), p = parseNums(r[pi]);
      if (!q || !p) return;
      var qCover = fanQ >= q[0] && fanQ <= q[1];
      var pCover = fanP >= p[0] && fanP <= p[1];
      if (qCover && pCover) inside.push({ row: r, q: q, p: p });
      else if (qCover) flowOK.push({ row: r, q: q, p: p });
      if (p[1] >= fanP) pressureOK.push({ row: r, q: q, p: p });
    });
    var pick, note;
    if (inside.length) {
      pick = inside[0]; note = '风量与全压均落在标称区间内';
    } else if (pressureOK.length) {
      pressureOK.sort(function (a, b) { return a.q[1] - b.q[1]; });
      pick = pressureOK[0];
      note = '按全压 ' + fanP.toFixed(0) + ' Pa 选档' + (fanQ > pick.q[1] ? '；风量超该型上限，需并列或选更大机号' : '');
    } else if (flowOK.length) {
      flowOK.sort(function (a, b) { return b.p[1] - a.p[1]; });
      pick = flowOK[0];
      note = '⚠ 计算全压 ' + fanP.toFixed(0) + ' Pa 超常规型号，需提高转速或选高压风机，按样本核对';
    } else return null;
    return {
      model: pick.row[0], power: pick.row[1], speed: pick.row[2],
      flow: pick.row[3], pressure: pick.row[4], note: note
    };
  };

  /* ---- ④ 脉冲阀：每排滤袋配一个阀（GB/T 35184-2017 §5.5）
   * 型号表有「脉冲阀数」直接用；没有则按每阀带 8 条推算（与 DMC 表 80袋/10阀 一致）。
   */
  M.matchValves = function (D, cand, bagQty) {
    var full = cand.full || [], cols = cand.columns || [];
    var idx = cols.indexOf('脉冲阀数');
    var qty = idx >= 0 && full[idx] != null && String(full[idx]).trim() !== '' ? String(full[idx]).trim() : '';
    var qtySource = qty ? '型号表脉冲阀数' : '';
    if (!qty) {
      var bq = parseInt(bagQty, 10);
      if (isFinite(bq) && bq > 0) {
        qty = String(Math.ceil(bq / 8));
        qtySource = '按每阀带 8 条滤袋推算（每排一阀）';
      }
    }
    var g = groupByName(D, '脉冲阀');
    var models = [];
    if (g) g.rows.forEach(function (r) {
      if (r[0] === 'DMF-Z-25' || r[0] === 'DMF-Z-40') {
        models.push({ model: r[0], size: r[1], area: r[5], note: r[0] === 'DMF-Z-25' ? '每阀约带 8~12 条，最常用' : '每阀喷吹面积更大，大气量用' });
      }
    });
    return {
      qty: qty, qtySource: qtySource || '需按排数核对', models: models,
      note: qtySource ? '每排滤袋配一个脉冲阀；口径按喷吹面积/耗气量核对' : '需按滤袋排数确定'
    };
  };

  /* ---- ⑤ 控制仪：按脉冲阀路数 ---- */
  M.matchController = function (D, valveQty) {
    var g = groupByName(D, '控制仪');
    if (!g) return null;
    var n = parseInt(valveQty, 10);
    if (!isFinite(n)) return null;
    var want = n <= 10 ? '10D' : (n <= 20 ? '20D' : '30D');
    for (var i = 0; i < g.rows.length; i++) {
      if (g.rows[i][0].indexOf(want) >= 0) {
        return { model: g.rows[i][0], type: g.rows[i][1], lines: g.rows[i][2], note: '按脉冲阀 ' + n + ' 路选配' };
      }
    }
    return null;
  };

  /* ---- ⑥ 卸料器：按风量估算（参考） ---- */
  M.matchDischarger = function (D, Q) {
    var g = groupByName(D, '卸料器');
    if (!g) return null;
    Q = num(Q);
    if (Q == null) return null;
    var want = Q < 5000 ? 'YJD-4' : (Q < 10000 ? 'YJD-6' : (Q < 20000 ? 'YJD-10' : 'YJD-16'));
    for (var i = 0; i < g.rows.length; i++) {
      if (g.rows[i][0] === want) {
        return { model: g.rows[i][0], cap: g.rows[i][3], power: g.rows[i][2],
          note: '按风量 ' + Q.toFixed(0) + ' 估算，按灰量核对' };
      }
    }
    return null;
  };

  /* ---- 总入口：每个配件带 型号 + 数量 + 材质 ---- */
  M.buildKit = function (D, cand, fanQ, fanP, Q) {
    var bags = M.matchBags(D, cand);
    var bagQty = parseInt(bags.qty, 10);
    var cages = M.matchCages(D, bags.specs);
    // 骨架数量 = 滤袋数量（一一对应，每条袋子一根骨架）
    cages.forEach(function (c) { c.qty = isFinite(bagQty) ? String(bagQty) + ' 根（与滤袋一一对应）' : '与滤袋数相同'; });
    var valves = M.matchValves(D, cand, bags.qty);
    var fan = M.matchFan(D, fanQ, fanP);
    var controller = M.matchController(D, valves.qty);
    var discharger = M.matchDischarger(D, Q);
    // 数量对应关系：骨架=滤袋（一一对应）；脉冲阀=排数；控制仪=脉冲阀路数；风机=1台；卸料器=灰斗数
    if (fan) fan.qty = '1 台';
    if (controller) controller.qty = '1 台（' + (valves.qty || '?') + ' 路，对应脉冲阀数）';
    if (discharger) discharger.qty = '1 台（单灰斗；多灰斗按灰斗数增加）';
    return {
      bags: bags, cages: cages, fan: fan, valves: valves,
      controller: controller, discharger: discharger,
      relations: '滤袋数=骨架数（一一对应）；脉冲阀数=滤袋排数（每排一阀）；控制仪路数=脉冲阀数；卸料器=灰斗数'
    };
  };

  window.EPMATCH = M;
})();
