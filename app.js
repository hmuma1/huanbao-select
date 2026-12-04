/* 环选 · 页面交互 */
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
        '<div class="ic">▣</div>' +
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

  function showLib(id) {
    var tabs = $('libTabs'), body = $('libBody');
    tabs.innerHTML = '';
    body.innerHTML = '';
    var cat = D.categories.filter(function (c) { return c.id === id; })[0] || D.categories[0];

    if (id === 'dust') {
      D.dust.series.forEach(function (s, idx) {
        var b = document.createElement('button');
        b.textContent = s.name;
        if (idx === 0) b.classList.add('on');
        b.onclick = function () {
          var bs = tabs.querySelectorAll('button');
          for (var i = 0; i < bs.length; i++) bs[i].classList.remove('on');
          b.classList.add('on');
          renderDustSeries(s);
        };
        tabs.appendChild(b);
      });
      renderDustSeries(D.dust.series[0]);

      // 过滤风速 + 滤料 另列
      var extra = document.createElement('div');
      extra.className = 'panel';
      extra.innerHTML = '<h3>过滤风速推荐（m/min）</h3>' +
        tableHtml(['粉尘类型', '风速区间', '说明'], D.dust.filterVelocity.map(function (f) {
          return [f.dust, f.v[0] + '-' + f.v[1], f.note];
        })) +
        '<h3 style="margin-top:18px">滤料选择</h3>' +
        tableHtml(['滤料', '耐温', '适用工况', '特点'], D.filterMedia ? D.filterMedia.map(function (m) {
          return [m.name, m.temp, m.suit, m.note];
        }) : D.dust.filterMedia.map(function (m) {
          return [m.name, m.temp, m.suit, m.note];
        }));
      body.appendChild(extra);

    } else if (id === 'desulfur' || id === 'denox' || id === 'water' || id === 'fan') {
      var data = D[id];
      var p = document.createElement('div');
      p.className = 'panel';
      var h = '<h3>' + esc(cat.name) + '关键参数</h3>' +
        tableHtml(['参数', '取值', '来源'], data.params.map(function (x) {
          return [x.name, x.value, x.source];
        }));
      if (data.types) {
        h += '<h3 style="margin-top:18px">类型选择</h3>' +
          tableHtml(['类型', '适用', '说明'], data.types.map(function (x) {
            return [x.name, x.suit, x.note];
          }));
      }
      h += '<div class="note">' + esc(data.note) + '</div>';
      p.innerHTML = h;
      body.appendChild(p);
    }
  }

  function renderDustSeries(s) {
    var body = $('libBody');
    // 清掉之前的型号表面板（保留 extra 参数面板）
    var olds = body.querySelectorAll('.series-panel');
    for (var i = 0; i < olds.length; i++) olds[i].remove();
    var p = document.createElement('div');
    p.className = 'panel series-panel';
    p.innerHTML = '<h3>' + esc(s.name) + '</h3>' +
      tableHtml(s.columns, s.rows) +
      '<div class="src">来源：' + esc(s.source) + ' · ' +
      '<a href="' + esc(s.sourceUrl) + '" target="_blank" rel="noopener">' + esc(s.sourceUrl) + '</a>' +
      '<br>说明：' + esc(s.note) + '</div>';
    body.insertBefore(p, body.firstChild);
  }

  // 初始化参数库首页
  showLib('dust');

  /* ---- 选型计算 ---- */
  (function initForm() {
    var sel = $('iDust');
    D.dust.filterVelocity.forEach(function (f) {
      var o = document.createElement('option');
      o.value = f.v[0] + '-' + f.v[1];
      o.textContent = f.dust + '（' + f.v[0] + '-' + f.v[1] + '）';
      sel.appendChild(o);
    });
    sel.onchange = function () {
      var v = this.value.split('-');
      $('iV').value = ((parseFloat(v[0]) + parseFloat(v[1])) / 2).toFixed(2);
    };
    // 默认取第一个粉尘类型中值
    var first = D.dust.filterVelocity[0];
    $('iV').value = ((first.v[0] + first.v[1]) / 2).toFixed(2);
  })();

  $('calcBtn').onclick = function () {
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

    // 在三组型号表里找候选
    var candidates = [];
    D.dust.series.forEach(function (s) {
      var picks = C.pickBaghouse(s, Q);
      picks.forEach(function (p) { p.series = s.name; p.sourceUrl = s.sourceUrl; });
      candidates = candidates.concat(picks);
    });

    var h = '<div class="panel"><h3>计算结果</h3><div class="metric">' +
      '<div class="m"><div class="v">' + area.toFixed(1) + '</div><div class="k">所需过滤面积 m²（含余量）</div></div>' +
      '<div class="m"><div class="v">' + fanQ.toFixed(0) + '</div><div class="k">风机风量 m³/h</div></div>' +
      '<div class="m"><div class="v">' + fanP.toFixed(0) + '</div><div class="k">风机全压 Pa</div></div>' +
      '<div class="m"><div class="v">' + (fanKw ? fanKw.toFixed(2) : '-') + '</div><div class="k">轴功率 kW（电机需向上选）</div></div>' +
      '</div>' +
      '<div class="kv">推荐风机类型：<b>' + esc(fanType) + '</b></div>' +
      '<div class="kv">计算依据：面积 A=Q/(60×v)×余量；风量含漏风系数；全压含余量；功率 P=Q×ΔP/(3600×1000×η₁×η₂)</div>' +
      '</div>';

    h += '<div class="panel"><h3>可选除尘器型号（按处理风量匹配）</h3>';
    if (!candidates.length) {
      h += '<div class="note">当前参数库无覆盖 ' + Q + ' m³/h 的型号。可能需要组合多台或选更大型号，请核对工况。</div>';
    } else {
      candidates.forEach(function (c) {
        h += '<div class="item' + (c.match === '直接覆盖' ? ' hit' : '') + '">' +
          '<span class="m">' + esc(c.model) + '</span>' +
          '<span class="badge">' + esc(c.match) + '</span>' +
          '<div class="kv">处理风量 <b>' + esc(c.range) + '</b> m³/h · 过滤面积 <b>' + esc(c.area) + '</b> m²</div>' +
          '<div class="src">' + esc(c.series) + ' · <a href="' + esc(c.sourceUrl) + '" target="_blank" rel="noopener">查看来源</a></div>' +
          '</div>';
      });
    }
    h += '</div>';
    h += '<div class="disc">' + esc(D.meta.disclaimer) + '</div>';
    $('result').innerHTML = h;
    $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ---- 数据来源 ---- */
  (function renderSrc() {
    var h = '';
    D.dust.series.forEach(function (s) {
      h += '<div class="panel"><h3>' + esc(s.name) + '</h3>' +
        '<div class="src"><a href="' + esc(s.sourceUrl) + '" target="_blank" rel="noopener">' + esc(s.sourceUrl) + '</a></div></div>';
    });
    var other = [
      ['过滤风速与滤料', 'https://www.ychyhbkj.com/news/1021.html'],
      ['风机风压功率计算', 'https://www.ychyhbkj.com/news/999.html'],
      ['脱硫脱硝工艺参数', 'https://www.gyfccl.com/new/2305.html'],
      ['系统阻力与引风机选型', 'http://www.yxhnhj.com/news/4_1664'],
      ['布袋除尘器风机选型', 'http://www.hbcfj.com/XYXX/993.html'],
      ['除尘系统设计风量计算', 'https://www.qifengepc.com/company/1245.html']
    ];
    h += '<div class="panel"><h3>公式与工艺来源</h3>';
    other.forEach(function (o) {
      h += '<div class="src">' + esc(o[0]) + '：<a href="' + esc(o[1]) + '" target="_blank" rel="noopener">' + esc(o[1]) + '</a></div>';
    });
    h += '</div>';
    $('srcBody').innerHTML = h;
    $('disclaimer').textContent = D.meta.disclaimer + ' 数据整理时间：' + D.meta.updated;
  })();
})();
