/* 环选 · 页面交互 v2.0 */
(function () {
  'use strict';
  var D = window.EPDATA, C = window.EPCALC;
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ---- 导航 ---- */
  function switchTab(t) {
    var tabs = document.querySelectorAll('#nav button');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('on', tabs[i].dataset.t === t);
    var secs = document.querySelectorAll('section');
    for (var j = 0; j < secs.length; j++) secs[j].classList.toggle('on', secs[j].id === t);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  $('nav').addEventListener('click', function (e) {
    if (e.target.tagName === 'BUTTON') switchTab(e.target.dataset.t);
  });

  /* ---- 首页分类卡 ---- */
  (function renderCards() {
    var html = '';
    D.categories.forEach(function (c) {
      html += '<div class="card" data-id="' + c.id + '">' +
        '<div class="ic">' + (c.ic || '▣') + '</div>' +
        '<h3>' + esc(c.name) + '</h3>' +
        '<div class="s">' + esc(c.sub) + '</div>' +
        '<div class="d">' + esc(c.desc) + '</div>' +
        '</div>';
    });
    $('cards').innerHTML = html;
    $('cards').addEventListener('click', function (e) {
      var card = e.target.closest('.card');
      if (card) { showLib(card.dataset.id); switchTab('lib'); }
    });
  })();

  /* ---- 参数库 ---- */
  function tableHtml(cols, rows) {
    var h = '<div class="tw"><table><thead><tr>';
    cols.forEach(function (c) { h += '<th>' + esc(c) + '</th>'; });
    h += '</tr></thead><tbody>';
    rows.forEach(function (r) {
      h += '<tr>';
      r.forEach(function (c) { h += '<td>' + esc(c) + '</td>'; });
      h += '</tr>';
    });
    return h + '</tbody></table></div>';
  }
  function panel(title, inner) {
    return '<div class="panel"><h3>' + esc(title) + '</h3>' + inner + '</div>';
  }

  function showLib(id) {
    var tabs = $('libTabs'), body = $('libBody');
    tabs.innerHTML = ''; body.innerHTML = '';

    if (id === 'tender') { renderTender(tabs, body); return; }
    if (id === 'parts') { renderParts(tabs, body); return; }

    var cat = D.categories.filter(function (c) { return c.id === id; })[0] || D.categories[0];
    var data = D[id];
    if (!data) { body.innerHTML = '<div class="panel">暂无数据</div>'; return; }

    // 有 series 表 -> 用 tab 切换
    if (data.series && data.series.length) {
      data.series.forEach(function (s, idx) {
        var b = document.createElement('button');
        b.textContent = s.name.length > 22 ? s.name.slice(0, 22) + '…' : s.name;
        if (idx === 0) b.classList.add('on');
        b.title = s.name;
        b.onclick = function () {
          var bs = tabs.querySelectorAll('button');
          for (var i = 0; i < bs.length; i++) bs[i].classList.remove('on');
          b.classList.add('on');
          renderSeries(body, s);
        };
        tabs.appendChild(b);
      });
      renderSeries(body, data.series[0]);
    }

    // 过滤风速（布袋/滤筒）
    var vel = id === 'bag' ? data.velocity : (id === 'cartridge' ? data.velocity : null);
    if (vel) {
      body.appendChild(document.createElement('div'));
      var vp = document.createElement('div');
      vp.className = 'panel';
      vp.innerHTML = '<h3>过滤风速推荐（m/min）</h3>' + tableHtml(
        ['工况/粉尘', '风速区间', '说明'],
        vel.map(function (f) { return [f.dust, f.v[0] + '-' + f.v[1], f.note]; }));
      body.appendChild(vp);
    }
    // 滤料
    if (id === 'bag' && data.media) {
      var mp = document.createElement('div');
      mp.className = 'panel';
      mp.innerHTML = '<h3>滤料选择</h3>' + tableHtml(
        ['滤料', '耐温', '适用工况', '特点'],
        data.media.map(function (m) { return [m.name, m.temp, m.suit, m.note]; }));
      body.appendChild(mp);
    }
    // 关键参数 params
    if (data.params) {
      var pp = document.createElement('div');
      pp.className = 'panel';
      pp.innerHTML = '<h3>关键设计参数</h3>' + tableHtml(
        ['参数', '取值'], data.params.map(function (x) { return [x.name, x.value]; }));
      body.appendChild(pp);
    }
    // 类型 types (老结构兼容)
    if (data.types) {
      var tpp = document.createElement('div');
      tpp.className = 'panel';
      tpp.innerHTML = '<h3>类型选择</h3>' + tableHtml(
        ['类型', '适用', '说明'], data.types.map(function (x) { return [x.name, x.suit, x.note]; }));
      body.appendChild(tpp);
    }
    if (data.note) {
      var np = document.createElement('div');
      np.className = 'note';
      np.textContent = data.note;
      body.appendChild(np);
    }
  }

  function renderSeries(body, s) {
    var olds = body.querySelectorAll('.series-panel');
    for (var i = 0; i < olds.length; i++) olds[i].remove();
    var p = document.createElement('div');
    p.className = 'panel series-panel';
    p.innerHTML = '<h3>' + esc(s.name) + '</h3>' + tableHtml(s.columns, s.rows) +
      (s.note ? '<div class="src">说明：' + esc(s.note) + '</div>' : '');
    body.insertBefore(p, body.firstChild);
  }

  /* ---- 配件库 ---- */
  function renderParts(tabs, body) {
    D.parts.groups.forEach(function (g, idx) {
      var b = document.createElement('button');
      b.textContent = g.name.length > 16 ? g.name.slice(0, 16) + '…' : g.name;
      b.title = g.name;
      if (idx === 0) b.classList.add('on');
      b.onclick = function () {
        var bs = tabs.querySelectorAll('button');
        for (var i = 0; i < bs.length; i++) bs[i].classList.remove('on');
        b.classList.add('on');
        body.innerHTML = panel(g.name, tableHtml(g.columns, g.rows) +
          '<div class="src">说明：' + esc(g.note) + '</div>');
      };
      tabs.appendChild(b);
    });
    var g0 = D.parts.groups[0];
    body.innerHTML = panel(g0.name, tableHtml(g0.columns, g0.rows) +
      '<div class="src">说明：' + esc(g0.note) + '</div>');
    var np = document.createElement('div');
    np.className = 'note'; np.textContent = D.parts.note;
    body.appendChild(np);
  }

  /* ---- 标书指南 ---- */
  function renderTender(tabs, body) {
    var T = D.tender;
    var tabsData = [
      { k: 'struct', n: '标书构成' },
      { k: 'steps', n: '制作流程' },
      { k: 'avoid', n: '避坑清单' },
      { k: 'notes', n: '核心要点' }
    ];
    function show(k) {
      var bs = tabs.querySelectorAll('button');
      for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('on', bs[i].dataset.k === k);
      var h = '';
      if (k === 'struct') {
        T.structure.forEach(function (s) {
          h += panel(s.name, '<div class="lead" style="margin-bottom:10px">' + esc(s.desc) + '</div>' +
            '<div class="note" style="margin-top:0">要点：' + esc(s.tip) + '</div>');
        });
      } else if (k === 'steps') {
        h += '<div class="panel">';
        T.steps.forEach(function (s) {
          h += '<div style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)">' +
            '<div style="flex:none;width:28px;height:28px;border-radius:50%;background:var(--green);color:var(--bg);' +
            'display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px">' + s.n + '</div>' +
            '<div><div style="color:var(--gold);font-weight:600;margin-bottom:4px">' + esc(s.t) + '</div>' +
            '<div style="color:var(--dim);font-size:13px;line-height:1.7">' + esc(s.d) + '</div></div></div>';
        });
        h += '</div>';
      } else if (k === 'avoid') {
        h += panel('常见废标/扣分点', '<ol style="padding-left:20px;color:var(--txt);font-size:14px;line-height:2">' +
          T.avoid.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ol>');
      } else {
        h += panel('核心要点', '<ul style="padding-left:20px;color:var(--txt);font-size:14px;line-height:2">' +
          T.notes.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>');
      }
      body.innerHTML = h;
    }
    tabsData.forEach(function (t, idx) {
      var b = document.createElement('button');
      b.textContent = t.n; b.dataset.k = t.k;
      if (idx === 0) b.classList.add('on');
      b.onclick = function () { show(t.k); };
      tabs.appendChild(b);
    });
    show('struct');
  }

  // 初始化参数库首页
  showLib('bag');

  /* ---- 选型计算 ---- */
  (function initForm() {
    var sel = $('iDust');
    if (!sel) return;
    D.bag.velocity.forEach(function (f) {
      var o = document.createElement('option');
      o.value = f.v[0] + '-' + f.v[1];
      o.textContent = f.dust + '（' + f.v[0] + '-' + f.v[1] + '）';
      sel.appendChild(o);
    });
    sel.onchange = function () {
      var v = this.value.split('-');
      $('iV').value = ((parseFloat(v[0]) + parseFloat(v[1])) / 2).toFixed(2);
    };
    var first = D.bag.velocity[0];
    $('iV').value = ((first.v[0] + first.v[1]) / 2).toFixed(2);
  })();

  if ($('calcBtn')) $('calcBtn').onclick = function () {
    var Q = C.num($('iQ').value);
    var v = C.num($('iV').value);
    var k = C.num($('iK').value, 1.15);
    var temp = C.num($('iTemp').value);
    var exp = $('iExp').value === '1';
    if (Q <= 0 || v <= 0) { $('result').innerHTML = '<div class="note">请填写有效的风量与过滤风速。</div>'; return; }

    var area = C.filterArea(Q, v, k);
    var bagRes = C.num($('iBag').value);
    var ductRes = C.num($('iDuct').value);
    var outRes = C.num($('iOut').value);
    var margin = C.num($('iMargin').value, 1.15);
    var leak = C.num($('iLeak').value, 1.15);
    var eff1 = C.num($('iEff').value, 0.78);
    var eff2 = C.num($('iEff2').value, 1.0);

    var fanQ = C.fanFlow(Q, leak);
    var fanP = C.fanPressure(bagRes, ductRes, outRes, margin);
    var fanKw = C.fanPower(fanQ, fanP, eff1, eff2);
    var fanType = C.pickFanType(temp, exp);

    // 按国标精准选型：先算所需过滤面积，再在全系列按面积匹配，只留最贴近的 1-2 个
    var rec = C.recommend(D, Q, { v: v, margin: k });
    var candidates = rec.list;

    var h = '<div class="panel"><h3>计算结果</h3><div class="metric">' +
      '<div class="m"><div class="v">' + area.toFixed(1) + '</div><div class="k">所需过滤面积 m²（含余量）</div></div>' +
      '<div class="m"><div class="v">' + fanQ.toFixed(0) + '</div><div class="k">风机风量 m³/h</div></div>' +
      '<div class="m"><div class="v">' + fanP.toFixed(0) + '</div><div class="k">风机全压 Pa</div></div>' +
      '<div class="m"><div class="v">' + (fanKw ? fanKw.toFixed(2) : '-') + '</div><div class="k">轴功率 kW（电机需向上选）</div></div>' +
      '</div>' +
      '<div class="kv">推荐风机类型：<b>' + esc(fanType) + '</b></div>' +
      '<div class="kv">计算依据：面积 A=Q/(60×v)×余量；风量含漏风系数；全压含余量；功率 P=Q×ΔP/(3600×1000×η₁×η₂)</div>' +
      '</div>';

    h += '<div class="panel"><h3>推荐除尘器型号（按所需过滤面积精准匹配）</h3>' +
      '<div class="lead" style="margin-bottom:12px">先按 A=Q/(60×v)×余量 算出所需过滤面积 <b>' + (rec.need ? rec.need.toFixed(1) : '-') + ' m²</b>，再全系列按面积挑选最贴近的型号（最多 2 个）。点击型号展开这台设备的全套配件。</div>';
    if (!candidates.length) {
      h += '<div class="note">当前参数库无覆盖 ' + Q + ' m³/h 的型号。可能需要组合多台或选更大型号，请核对工况。</div>';
    } else {
      candidates.forEach(function (c, idx2) {
        var warn = c.match === '能力不足';
        var badgeTxt = warn ? '能力不足' : (c.surplus < 0 ? '接近需求' : '面积匹配');
        h += '<div class="item' + (!warn ? ' hit' : '') + ' model-card" data-ci="' + idx2 + '" style="cursor:pointer">' +
          '<span class="m">' + esc(c.model) + '</span>' +
          '<span class="badge"' + (warn ? ' style="background:rgba(226,160,122,.18);color:#e2a07a"' : '') + '>' + esc(badgeTxt) + '</span>' +
          '<span class="badge" style="background:rgba(127,182,214,.18);color:var(--blue)">点开看配件 ▾</span>' +
          '<div class="kv">过滤面积 <b>' + esc(c.area) + '</b> m² · 实际过滤风速 <b>' + c.vActual.toFixed(2) + '</b> m/min' +
          '（' + (c.surplus >= 0 ? '面积余量 ' + c.surplus.toFixed(0) + '%' : '面积略小，需核对') + '）</div>' +
          '<div class="src">' + esc(c.series) + '</div>' +
          '<div class="kit-slot" id="kit' + idx2 + '"></div>' +
          '</div>';
      });
    }
    h += '</div>';
    h += '<div class="disc">' + esc(D.meta.disclaimer) + '</div>';
    $('result').innerHTML = h;

    // 点型号 → 展开该型号整机配套配件
    var MM = window.EPMATCH;
    function kitHtml(c, fq, fp, q) {
      if (!MM) return '<div class="note">配件匹配模块未加载</div>';
      var k = MM.buildKit(D, c, fq, fp, q);
      function row(label, main, sub, warn) {
        return '<div class="krow"><span class="kk">' + label + '</span><span class="kv2' + (warn ? ' kwarn' : '') + '">' +
          main + (sub ? '<span class="sm2">' + sub + '</span>' : '') + '</span></div>';
      }
      var s = '<div class="kit"><div class="kh">▧ ' + esc(c.model) + ' 整机配套清单 · 型号 / 数量 / 材质一一对应</div>';
      // 滤袋：型号 + 数量 + 材质
      var b0 = k.bags.specs[0] || {};
      s += row('滤袋', esc(k.bags.qty || '—') + ' 条 · ' + esc(b0.spec || '按工况选'),
        '材质：' + esc(b0.material || '按温度选') + ' · 耐温 ' + esc(b0.temp || '—') +
        '（' + k.bags.qtySource + '；' + k.bags.note + '）');
      // 骨架：型号 + 数量 + 材质 + 尺寸依据
      if (k.cages.length) {
        var cageHtml = k.cages.map(function (cg) {
          return esc(cg.qty) + ' · ' + esc(cg.spec) +
            '<span class="sm2">材质：' + esc(cg.material || '按样本') + ' · 配 ' + esc(cg.forBag) +
            ' · ' + esc(cg.matchType) + (cg.fits && cg.fits !== 'true' ? ' · ' + esc(cg.fits) : '') + '</span>';
        }).join('');
        s += row('骨架袋笼', cageHtml, '每条滤袋配一根骨架，直径略小、长度略短才能装入');
      } else {
        s += row('骨架袋笼', '需按滤袋尺寸配非标骨架', '数量同滤袋数；配件库无对应规格，按花板与袋笼厂家核对', true);
      }
      // 风机：型号 + 数量 + 功率
      s += row('引风机', (k.fan ? esc(k.fan.qty) + ' · ' + esc(k.fan.model) + ' · ' + esc(k.fan.power) + 'kW' : '按风量全压另选'),
        k.fan ? ('流量 ' + esc(k.fan.flow) + ' · 全压 ' + esc(k.fan.pressure) + 'Pa · ' + esc(k.fan.note)) : '',
        k.fan && k.fan.note.indexOf('⚠') >= 0);
      // 脉冲阀：型号 + 数量
      s += row('脉冲阀', esc(k.valves.qty || '—') + ' 只 · ' + esc(k.valves.models.map(function (m) { return m.model; }).join(' / ')),
        esc(k.valves.qtySource) + '；' + k.valves.note + '；材质按厂家样本（膜片寿命 300 万次）');
      // 控制仪：型号 + 数量
      s += row('控制仪', k.controller ? esc(k.controller.qty) + ' · ' + esc(k.controller.model) : '按脉冲阀路数选',
        k.controller ? (esc(k.controller.type) + ' · ' + esc(k.controller.lines) + ' · ' + esc(k.controller.note)) : '');
      // 卸料器：型号 + 数量
      s += row('卸料器', k.discharger ? esc(k.discharger.qty) + ' · ' + esc(k.discharger.model) : '按灰量选',
        k.discharger ? (esc(k.discharger.cap) + ' · ' + esc(k.discharger.note)) : '');
      s += '<div class="src" style="margin-top:8px">数量对应（GB/T 35184-2017）：滤袋数=骨架数（一一对应）；脉冲阀数=滤袋排数（每排一阀，每阀带 8~16 条）；控制仪路数=脉冲阀数；卸料器=灰斗数（单灰斗 1 台）；风机 1 台。骨架按配件库标注的配套关系或尺寸差（直径小 0–15mm、长度短 0–50mm）匹配。材质取配件库标注，非标与特殊工况以厂家样本与装配图为准。</div>';
      s += '</div>';
      return s;
    }
    var cards = $('result').querySelectorAll('.model-card');
    Array.prototype.forEach.call(cards, function (card) {
      card.onclick = function () {
        var idx = parseInt(card.dataset.ci, 10);
        var slot = document.getElementById('kit' + idx);
        if (!slot) return;
        if (slot.innerHTML) { slot.innerHTML = ''; return; } // 再点收起
        slot.innerHTML = kitHtml(candidates[idx], fanQ, fanP, Q);
      };
    });
    $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ---- 数据来源 ---- */
  (function renderSrc() {
    var h = '';
    h += panel('排放标准对照（mg/m³）', tableHtml(
      ['标准', '颗粒物', 'SO₂', 'NOx'],
      D.standards.map(function (s) { return [s.name, s.pm, s.so2, s.nox]; })));
    h += '<div class="note">' + esc(D.meta.disclaimer) + ' 数据整理时间：' + esc(D.meta.updated) + '</div>';
    $('srcBody').innerHTML = h;
    $('disclaimer').textContent = D.meta.disclaimer;
  })();

  /* ==================== v3.0 增值服务 ==================== */
  var SV = window.EPSERVICE;
  var LEAD_KEY = 'huanxuan_lead_v1';

  function hasLead() {
    try { return !!(window.localStorage && localStorage.getItem(LEAD_KEY)); } catch (e) { return false; }
  }
  function fillDevSelect(sel) {
    if (!sel) return;
    D.categories.filter(function (c) { return c.id !== 'parts' && c.id !== 'tender'; })
      .forEach(function (c) {
        var o = document.createElement('option');
        o.value = c.id; o.textContent = c.name; sel.appendChild(o);
      });
  }
  fillDevSelect($('qDev'));

  /* ---- 留资弹层 ---- */
  var pendingUnlock = null; // 解锁后执行的回调
  function openLead(cb) {
    pendingUnlock = cb;
    $('leadMask').classList.add('on');
    setTimeout(function () { if ($('ldName')) $('ldName').focus(); }, 50);
  }
  function closeLead() {
    $('leadMask').classList.remove('on');
    pendingUnlock = null;
  }
  if ($('ldCancel')) $('ldCancel').onclick = closeLead;
  if ($('ldOk')) $('ldOk').onclick = function () {
    var name = ($('ldName').value || '').trim();
    var phone = ($('ldPhone').value || '').trim();
    var intent = ($('ldIntent').value || '').trim();
    if (!name || !phone) { alert('请填写称呼和联系电话'); return; }
    if (!/^[\d+\-\s]{6,}$/.test(phone)) { alert('请填写有效的联系电话'); return; }
    try {
      localStorage.setItem(LEAD_KEY, JSON.stringify({
        name: name, phone: phone, intent: intent, time: new Date().toISOString()
      }));
    } catch (e) { /* 隐私模式下无法存则仅本次解锁 */ }
    var cb = pendingUnlock;
    closeLead();
    if (cb) cb();
  };
  if ($('leadMask')) $('leadMask').addEventListener('click', function (e) {
    if (e.target === $('leadMask')) closeLead();
  });

  // 统一的「内容 + 门槛」渲染：未留资时上方给预览、下方遮罩；留资后完整显示+复制按钮
  function gatedResult(container, previewHtml, fullHtml, fullText) {
    if (hasLead()) {
      container.innerHTML = fullHtml +
        '<div class="unlocked-note">✓ 已解锁完整内容（信息仅存本地浏览器）</div>' +
        '<button class="btn sm" id="cpBtn" style="margin-top:10px">复制文本</button>';
      $('cpBtn').onclick = function () { copyText(fullText, this); };
    } else {
      container.innerHTML =
        '<div class="lockbox">' +
          '<div class="blur">' + previewHtml + '</div>' +
          '<div class="gate">' +
            '<div class="lk">🔒</div>' +
            '<div class="t">完整清单 / 可复制文本</div>' +
            '<div class="d">留电话后本地解锁，可查看完整内容并一键复制。</div>' +
            '<button class="btn" id="unlockBtn">留电话解锁</button>' +
          '</div>' +
        '</div>';
      $('unlockBtn').onclick = function () {
        openLead(function () { gatedResult(container, previewHtml, fullHtml, fullText); });
      };
    }
  }
  function copyText(text, btn) {
    var done = function () { var o = btn.textContent; btn.textContent = '✓ 已复制'; setTimeout(function () { btn.textContent = o; }, 1500); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else { fallbackCopy(text, done); }
  }
  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ---- 报价构成器 ---- */
  if ($('qGen')) $('qGen').onclick = function () {
    var dev = $('qDev').value;
    var devName = (D.categories.filter(function (c) { return c.id === dev; })[0] || {}).name || '设备';
    var items = SV.quote.common.slice();
    (SV.quote.byDevice[dev] || []).forEach(function (x) { items.push(x); });

    var previewRows = items.slice(0, 4).map(function (x) {
      return '<div class="itemline"><span class="nm">' + esc(x.item) + '</span>' +
        '<span class="mt">' + esc(x.desc) + '</span></div>';
    }).join('');
    var fullRows = items.map(function (x, i) {
      return '<div class="itemline"><span class="nm">' + (i + 1) + '. ' + esc(x.item) + '</span>' +
        '<span class="mt">金额：【自行填写】 · ' + esc(x.desc) + ' · ' + esc(x.note) + '</span></div>';
    }).join('');
    var fullHtml = panel('报价构成清单 · ' + esc(devName) + '（共 ' + items.length + ' 项）',
      '<div class="note" style="margin-top:0">' + esc(SV.quote.disclaimer) + '</div>' + fullRows +
      '<div class="src">' + esc(SV.quote.tips.join(' ')) + '</div>');
    var fullText = '【报价构成参考 · ' + devName + '】\n' + SV.quote.disclaimer + '\n\n' +
      items.map(function (x, i) {
        return (i + 1) + '. ' + x.item + '｜金额：【自行填写】｜' + x.desc + '｜' + x.note;
      }).join('\n') + '\n\n提示：\n' + SV.quote.tips.map(function (t, i) { return (i + 1) + '. ' + t; }).join('\n');
    gatedResult($('qResult'), previewRows, fullHtml, fullText);
  };
})();
